"""Quét cây thư mục RAZ trên Drive (thư mục chia sẻ công khai) – không cần khoá API.
Ghi tools/raz/scan.json: cấp → sách → {pdf, audio[], cover, kích thước}, kèm số trang + chữ từng trang PDF.
Chạy bằng GitHub Actions (.github/workflows/raz-scan.yml)."""
import json, os, re, sys, time, html, urllib.request, concurrent.futures as cf
ROOT = "1Dr1Qtp5sNx7ayCGF7x1NXVXfHTwc3Q_P"
UA = {"User-Agent": "Mozilla/5.0"}
def fetch(url, headers=None, tries=4):
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={**UA, **(headers or {})})
            with urllib.request.urlopen(req, timeout=90) as r:
                return r.read(), dict(r.headers)
        except Exception as e:
            time.sleep(2 * (k + 1)); err = e
    print("  lỗi", url, err, flush=True); return None, {}
ENTRY = re.compile(r'<div class="flip-entry" id="entry-([\w-]+)".*?<a href="([^"]+)".*?<div class="flip-entry-title">(.*?)</div>', re.S)
def ls(fid):
    body, _ = fetch(f"https://drive.google.com/embeddedfolderview?id={fid}#list")
    out = []
    for i, href, name in ENTRY.findall((body or b"").decode("utf8", "replace")):
        out.append({"id": i, "name": html.unescape(name).strip(), "dir": "/folders/" in href})
    return out
def size(fid):
    _, h = fetch(f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t", {"Range": "bytes=0-0"})
    m = re.search(r"/(\d+)", h.get("Content-Range", "") or h.get("content-range", ""))
    return int(m.group(1)) if m else int(h.get("Content-Length", 0) or 0)
def walk(fid, depth=0):
    items = ls(fid)
    for it in items:
        if it["dir"] and depth < 4: it["kids"] = walk(it["id"], depth + 1)
    return items
tree = walk(ROOT)
levels = {}
for lv in tree:
    m = re.match(r"RAZ\s+(\w+)", lv["name"])
    if not m or not lv["dir"]: continue
    L = m.group(1).upper(); levels[L] = {"folder": lv["id"], "sub": {}}
    for sub in lv.get("kids", []):
        levels[L]["sub"][sub["name"]] = sub.get("kids", [])
    print(L, {k: len(v) for k, v in levels[L]["sub"].items()}, flush=True)
# kích thước mọi tệp (song song)
files = []
def collect(items):
    for it in items:
        if it.get("dir"): collect(it.get("kids", []))
        else: files.append(it)
for L in levels.values():
    for v in L["sub"].values(): collect(v)
print("Tổng số tệp:", len(files), flush=True)
with cf.ThreadPoolExecutor(16) as ex:
    for it, s in zip(files, ex.map(lambda f: size(f["id"]), files)): it["size"] = s
# PDF: số trang + chữ từng trang
import fitz
pdfs = [f for f in files if f["name"].lower().endswith(".pdf")]
def pdfinfo(f):
    body, _ = fetch(f"https://drive.usercontent.google.com/download?id={f['id']}&export=download&confirm=t")
    try:
        d = fitz.open(stream=body, filetype="pdf")
        f["npages"] = d.page_count; f["text"] = [p.get_text() for p in d]
        r = d[0].rect; f["wh"] = [round(r.width), round(r.height)]
    except Exception as e:
        f["err"] = str(e)
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(pdfinfo, pdfs))
os.makedirs("tools/raz", exist_ok=True)
json.dump(levels, open("tools/raz/scan.json", "w"), ensure_ascii=False)
tot = {}
for f in files:
    ext = f["name"].rsplit(".", 1)[-1].lower(); tot[ext] = tot.get(ext, 0) + f.get("size", 0)
print("Dung lượng theo loại (MB):", {k: round(v / 1e6) for k, v in tot.items()})
