"""Cắt ảnh từng trang sách (PDF Reading A–Z trên Drive) cho kho Shadowing.
PDF có thể là trang đơn hoặc in gấp (2 trang sách / 1 mặt giấy, có cả dải thừa của trang bên cạnh).
Cách làm: với mỗi trang sách n, tìm nửa tờ giấy có số trang n ở chân trang và chứa câu của trang đó,
rồi cắt nửa tờ ấy → phong-thi/shadowing/pages/<sách>/<n>.jpg. Ghi báo cáo pages/_report.json."""
import json, os, re, io, urllib.request, time
import fitz  # PyMuPDF
from PIL import Image
BASE = "phong-thi/shadowing"
data = json.load(open(f"{BASE}/books.json"))
def get(url):
    for k in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=90) as r: return r.read()
        except Exception as e: print("retry", e); time.sleep(4)
norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower().replace("’", "'"))
report = {}
for b in data["books"]:
    out = f"{BASE}/pages/{b['id']}"
    want = [p for p in b["pages"] if p["n"]]
    if all(os.path.exists(f"{out}/{p['n']}.jpg") for p in want): continue
    pdf = get(f"https://drive.usercontent.google.com/download?id={b['pdf']}&export=download&confirm=t")
    doc = fitz.open(stream=pdf, filetype="pdf"); os.makedirs(out, exist_ok=True)
    # các "ô" ứng viên: cả trang (dọc) hoặc 2 nửa (ngang)
    cells = []
    for pi, pg in enumerate(doc):
        R = pg.rect; parts = [R]  # mỗi trang PDF = 1 trang sách (dọc hoặc ngang)
        words = pg.get_text("words")
        for ci, rc in enumerate(parts):
            ws = [w for w in words if rc.contains(fitz.Point((w[0] + w[2]) / 2, (w[1] + w[3]) / 2))]
            cells.append({"pi": pi, "ci": ci, "rect": rc, "words": ws, "h": rc.height, "y0": rc.y0})
    rep = {}
    for p in want:
        target = [norm(w) for w in p["t"].split() if norm(w)]
        best = None
        for c in cells:
            toks = [norm(w[4]) for w in c["words"]]
            # số trang ở 22% dưới cùng
            num = any(norm(w[4]) == str(p["n"]) and (w[1] - c["y0"]) > c["h"] * 0.78 for w in c["words"])
            hit = sum(1 for t in target if t in toks) / max(1, len(target))
            # câu liền mạch: dãy từ đầu tiên có trong ô
            joined = "".join(toks); seq = "".join(target) in joined
            score = hit + (1.0 if num else 0) + (0.5 if seq else 0) + (0.6 if c["pi"] == p["n"] - 1 else 0)  # sách RAZ: trang PDF thứ n = trang sách n
            if not best or score > best[0]: best = (score, c, num, hit, seq)
        score, c, num, hit, seq = best
        pix = doc[c["pi"]].get_pixmap(clip=c["rect"], matrix=fitz.Matrix(2, 2))
        im = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
        W = 900 if im.width > im.height else 720
        if im.width > W: im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        im.save(f"{out}/{p['n']}.jpg", "JPEG", quality=78, optimize=True)
        rep[p["n"]] = {"sheet": c["pi"], "half": c["ci"], "num": num, "hit": round(hit, 2), "seq": seq, "pdfpages": len(doc), "size": [round(doc[0].rect.width), round(doc[0].rect.height)]}
    report[b["id"]] = rep; print("ok", b["id"], {k: (v["sheet"], v["half"], v["num"], v["hit"]) for k, v in rep.items()}, flush=True)
old = json.load(open(f"{BASE}/pages/_report.json")) if os.path.exists(f"{BASE}/pages/_report.json") else {}
old.update(report); json.dump(old, open(f"{BASE}/pages/_report.json", "w"), indent=0)
