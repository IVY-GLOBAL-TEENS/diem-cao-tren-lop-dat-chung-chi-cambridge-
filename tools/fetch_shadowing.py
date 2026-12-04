"""Tải toàn bộ audio mẫu (và ảnh bìa) của kho Shadowing từ Google Drive về repo.
Đọc phong-thi/shadowing/books.json → phong-thi/shadowing/audio/<sách>/<trang>.mp3, img/<sách>.jpg
Chạy bằng GitHub Actions (.github/workflows/shadowing-audio.yml). Tệp đã có thì bỏ qua."""
import json, os, sys, time, urllib.request
BASE = "phong-thi/shadowing"
data = json.load(open(f"{BASE}/books.json"))
def get(url):
    for k in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(), r.headers.get("Content-Type", "")
        except Exception as e:
            print("  thử lại", k + 1, e, flush=True); time.sleep(3 * (k + 1))
    return None, ""
ok = bad = 0
for b in data["books"]:
    jobs = [(p["a"], f"{BASE}/audio/{b['id']}/{p['n']}.mp3", "audio") for p in b["pages"]]
    if b.get("cover"): jobs.append((b["cover"], f"{BASE}/img/{b['id']}.jpg", "image"))
    for fid, path, kind in jobs:
        if os.path.exists(path) and os.path.getsize(path) > 1000: ok += 1; continue
        os.makedirs(os.path.dirname(path), exist_ok=True)
        body, ct = get(f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t")
        if not body or "text/html" in ct or len(body) < 1000:
            print("LỖI", b["id"], path, ct, flush=True); bad += 1; continue
        open(path, "wb").write(body); ok += 1
    print("xong", b["id"], flush=True)
print(f"Tổng: {ok} tệp có sẵn/đã tải, {bad} lỗi")
sys.exit(1 if bad else 0)
