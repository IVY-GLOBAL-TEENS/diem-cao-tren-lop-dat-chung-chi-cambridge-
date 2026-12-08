"""Dựng dữ liệu Shadowing cho 1 level RAZ: ghép audio ↔ PDF, nhận dạng giọng đọc mẫu (Whisper) để lấy đúng chữ được đọc
+ mốc thời gian từng câu (chia trang dài thành đoạn ngắn), vẽ ảnh trang (1 ảnh dọc/sách) và ảnh bìa.
Kết quả: out/<L>.json, out/img/<id>.jpg (bìa), out/spr/<id>.jpg (ảnh trang ghép dọc – đưa lên GitHub Release)."""
import json, re, sys, os, difflib, time, urllib.request, concurrent.futures as cf
import fitz
from PIL import Image
L = sys.argv[1]; LO = L.lower()
scan = json.load(open("tools/raz/scan.json"))[L]
OUT = "out"; os.makedirs(f"{OUT}/img", exist_ok=True); os.makedirs(f"{OUT}/spr", exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0"}
def get(fid, path):
    if os.path.exists(path) and os.path.getsize(path) > 500: return path
    for k in range(5):
        try:
            req = urllib.request.Request(f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t", headers=UA)
            with urllib.request.urlopen(req, timeout=120) as r: b = r.read()
            if len(b) > 500 and not b[:15].lower().startswith(b"<!doctype"): open(path, "wb").write(b); return path
        except Exception as e: pass
        time.sleep(3 * (k + 1))
    print("  không tải được", fid, path, flush=True); return None
MP3 = re.compile(r"^raz_(.+?)_(?:[a-z]{1,3}\d+[a-z]?_)?(p\d+|title)_([a-z]+)(\d*)\.mp3$", re.I)
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
# ---------- ghép thư mục audio với PDF ----------
pdfs = [p for p in scan["sub"].get("PDF", []) if p["name"].lower().endswith(".pdf") and p.get("text")]
def pslug(n): return norm(re.sub(r"^raz_l?[a-z]{1,3}\d+[a-z]?_", "", n[:-4], flags=re.I))
cands = []
for ai, a in enumerate(d for d in scan["sub"].get("Audio", []) if d.get("dir")):
    pass
auds = [d for d in scan["sub"].get("Audio", []) if d.get("dir")]
for ai, a in enumerate(auds):
    sl = [MP3.match(k["name"]) for k in a.get("kids", [])]; sl = [m.group(1) for m in sl if m]
    aslug = norm(sl[0]) if sl else norm(a["name"]); tslug = norm(a["name"])
    for pi, p in enumerate(pdfs):
        ps = pslug(p["name"]); first = norm(" ".join(p["text"][:1]))
        sc = max(difflib.SequenceMatcher(None, aslug, ps).ratio(), difflib.SequenceMatcher(None, tslug, ps).ratio(),
                 0.95 if tslug and tslug in first else 0)
        cands.append((sc, ai, pi))
cands.sort(reverse=True); usedA, usedP, pairs = set(), set(), []
for sc, ai, pi in cands:
    if sc < 0.55 or ai in usedA or pi in usedP: continue
    usedA.add(ai); usedP.add(pi); pairs.append((auds[ai], pdfs[pi], round(sc, 2)))
for a, p, sc in pairs[:5]: print("  ghép:", a["name"], "<->", p["name"], sc, flush=True)
print(L, "ghép được", len(pairs), "/", len(auds), "thư mục audio;", len(pdfs), "PDF", flush=True)
noaudio = [{"file": p["name"], "pdf": p["id"]} for i, p in enumerate(pdfs) if i not in usedP]
# ---------- Whisper ----------
from faster_whisper import WhisperModel
model = WhisperModel("base.en", device="cpu", compute_type="int8", cpu_threads=4)
import subprocess, numpy as np
def asr(path):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.float32)
    if audio.size < 1600: return []
    segs, _ = model.transcribe(audio, language="en", beam_size=1, word_timestamps=True, vad_filter=True, condition_on_previous_text=False, hallucination_silence_threshold=1.0)
    return [(w.word.strip(), w.start, w.end, w.probability) for s in segs for w in (s.words or []) if w.word.strip()]
# ---------- chữ trang PDF ----------
JUNK = re.compile(r"(readinga-z|LEVELED BOOK|BENCHMARK|•\s*Level\s|Level\s+\w+\s*$|^\s*\d+\s*$)", re.I)
def page_idx(p, n):
    t = p["text"]; i = n - 1
    if 0 <= i < len(t) and re.search(rf"(^|\n)\s*{n}\s*(\n|$)", t[i]): return i
    for j, x in enumerate(t):
        if re.search(rf"(^|\n)\s*{n}\s*(\n|$)", x) and abs(j - i) <= 2: return j
    return min(max(i, 0), len(t) - 1)
def page_tokens(p, n):
    t = p["text"][page_idx(p, n)] if n else p["text"][0]
    t = t.replace("-\n", "").replace(" ", " ").replace("­", "")
    lines = [ln for ln in t.split("\n") if ln.strip() and not JUNK.search(ln)]
    return " ".join(lines).split()
def chunks(words):
    """Chia lời đọc dài thành đoạn ngắn theo câu (≤ ~24 từ, ≤ ~13 giây) để em nhại dễ và AI chấm chính xác."""
    if len(words) <= 26: return [words]
    sents, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[.!?…][\"'”’)]*$", w[0]): sents.append(cur); cur = []
    if cur: sents.append(cur)
    out, acc = [], []
    for s_ in sents:
        if acc and (len(acc) + len(s_) > 24 or s_[-1][2] - acc[0][1] > 13): out.append(acc); acc = []
        acc = acc + s_
    if acc:
        if out and len(acc) <= 4: out[-1] = out[-1] + acc
        else: out.append(acc)
    return out
def clip_items(words, ptoks):
    """Ghép lời đọc mẫu (Whisper) với chữ trang PDF.
    Trả về các đoạn [(chữ hiển thị, s, e)] – chữ lấy nguyên văn PDF (đúng chính tả, dấu câu); bỏ phần Whisper 'bịa' ở cuối/đầu (nhạc, im lặng)."""
    a = [norm(w) for w, *_ in words]; b = [norm(x) for x in ptoks]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    amap = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            if a[blk.a + k]: amap[blk.a + k] = blk.b + k
    real = [i for i, x in enumerate(a) if x]
    ok = len(amap) >= max(2, 0.5 * len(real))
    if ok:  # cắt phần ngoài khoảng khớp
        i0, i1 = min(amap), max(amap) + 1
        words = words[i0:i1]; amap = {i - i0: j for i, j in amap.items() if i0 <= i < i1}
    else:  # không khớp PDF
        if 0 < len(ptoks) <= 20 and words:  # trang ngắn: tin chữ trong sách
            return [(" ".join(ptoks), words[0][1], words[-1][2])]
        words = [w for w in words if w[3] >= 0.55]  # giữ từ Whisper chắc chắn
        if len(words) < 2: return []
    parts = chunks(words); out = []; pos = 0; start = 0
    for ci, ws in enumerate(parts):
        i_end = pos + len(ws)
        if ok:
            idx = [amap[i] for i in range(pos, i_end) if i in amap]
            if ci == len(parts) - 1: end = max(amap.values()) + 1
            else:
                nxt = [amap[i] for i in range(i_end, i_end + len(parts[ci + 1])) if i in amap]
                lead = next((k for k in range(i_end, i_end + len(parts[ci + 1])) if k in amap), i_end) - i_end
                end = (nxt[0] - lead) if nxt else (max(idx) + 1 if idx else start)
                end = max(end, start)
            if ci == 0: start = min(amap.values())
            t = " ".join(ptoks[start:end]).strip(); start = end
        else:
            t = " ".join(w for w, *_ in ws).strip(); t = t[:1].upper() + t[1:]
        if t: out.append((t, ws[0][1], ws[-1][2]))
        pos = i_end
    return out
# ---------- dựng từng sách ----------
books, seen = [], set()
KORD = {"text": 0, "capt": 1, "side": 2}
MAXB = int(os.environ.get('MAXB') or 0)
for a, p, sc in (pairs[:MAXB] if MAXB else pairs):
    bid = f"{LO}-{pslug(p['name'])}"[:60]
    while bid in seen: bid += "x"
    seen.add(bid); os.makedirs(f"/tmp/a/{bid}", exist_ok=True)
    clips = []
    for k in a.get("kids", []):
        m = MP3.match(k["name"])
        if not m: continue
        n = 0 if m.group(2).lower() == "title" else int(m.group(2)[1:])
        clips.append((n, KORD.get(m.group(3).lower(), 3), int(m.group(4) or 0), m.group(3).lower(), k))
    clips.sort(key=lambda c: c[:3])
    with cf.ThreadPoolExecutor(8) as ex:
        paths = list(ex.map(lambda c: get(c[4]["id"], f"/tmp/a/{bid}/{c[4]['name']}"), clips))
    first = p["text"][0]
    au = re.search(r"Written by ([^\n•]+)", first); il = re.search(r"Illustrated by ([^\n•]+)", first)
    pages = []
    for c, path in zip(clips, paths):
        if not path: continue
        n, _, _, kind, k = c
        try: words = asr(path)
        except Exception as e:
            import traceback; traceback.print_exc(); print("  lỗi nhận dạng", path, e, flush=True); continue
        if not words: continue
        ptoks = page_tokens(p, n)
        base = "Bìa" if n == 0 else f"Trang {n}" + (" · khung phụ" if kind in ("side", "capt") else "")
        parts = clip_items(words, ptoks)
        for j, (t, s0, e0) in enumerate(parts):
            it = {"n": n, "label": base + (f" ({j + 1}/{len(parts)})" if len(parts) > 1 else ""), "t": t, "a": k["id"]}
            if len(parts) > 1:
                it["s"] = round(max(0, s0 - 0.15), 2); it["e"] = round(e0 + 0.3, 2)
            pages.append(it)
    if pages and pages[0]["n"] == 0:  # bìa: tên sách + tác giả đầy đủ
        t0 = pages[0]["t"]; m0 = re.search(r"\b(Written|Illustrated) by\b", t0)
        if m0:
            T = a["name"].strip(); T += "" if T.endswith(("?", "!", ".")) else "."
            pages[0]["t"] = " ".join([T] + ([f"Written by {au.group(1).strip().rstrip('.')}."] if "Written by" in t0 and au else []) + ([f"Illustrated by {il.group(1).strip().rstrip('.')}."] if "Illustrated by" in t0 and il else []))
    if len(pages) < 2: print("  bỏ (không đủ đoạn)", bid, len(clips), "clip,", sum(1 for x in paths if x), "tải được", flush=True); continue
    # ảnh: bìa (repo) + ảnh trang ghép dọc (Release)
    body = open(get(p["id"], f"/tmp/a/{bid}.pdf") or "/dev/null", "rb").read()
    try: doc = fitz.open(stream=body, filetype="pdf")
    except Exception as e: print("  lỗi PDF", bid, e, flush=True); continue
    W = 720; need = sorted({1} | {q["n"] for q in pages if q["n"]}); ims, spr = [], {}
    for n in need:
        pg = doc[page_idx(p, n) if n > 1 else 0]
        pm = pg.get_pixmap(matrix=fitz.Matrix(W / pg.rect.width, W / pg.rect.width))
        ims.append((n, Image.frombytes("RGB", (pm.width, pm.height), pm.samples)))
    H = sum(im.height for _, im in ims); sheet = Image.new("RGB", (W, H), "white"); y = 0
    for n, im in ims: sheet.paste(im, (0, y)); spr[str(n)] = [y, im.height]; y += im.height
    sheet.save(f"{OUT}/spr/{bid}.jpg", quality=68, optimize=True, progressive=True)
    cov = ims[0][1].copy(); cov.thumbnail((320, 420)); cov.save(f"{OUT}/img/{bid}.jpg", quality=72, optimize=True)
    books.append({"id": bid, "title": a["name"].strip(), "level": L, "author": au.group(1).strip() if au else "",
                  "illus": il.group(1).strip() if il else "", "pdf": p["id"], "file": p["name"], "match": sc,
                  "spr": {"w": W, "h": H, "p": spr}, "pages": pages, "words": sum(len(q["t"].split()) for q in pages if q["n"])})
    print("xong", bid, len(pages), "đoạn", flush=True)
books.sort(key=lambda b: b["title"].lower())
json.dump({"level": L, "books": books, "noAudio": noaudio}, open(f"{OUT}/{L}.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(L, "TỔNG", len(books), "sách,", sum(len(b["pages"]) for b in books), "đoạn; PDF chưa có audio:", len(noaudio))
