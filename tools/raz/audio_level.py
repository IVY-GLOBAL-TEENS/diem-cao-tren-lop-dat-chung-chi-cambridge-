"""Chép audio mẫu của 1 level RAZ từ Drive về, nén lại (mono 22 kHz, 40 kbps CBR – nhẹ, tua chính xác) → out/aud/<driveId>.mp3.
Web phát từ nhánh raz-audio-<level> (raw.githubusercontent.com) thay vì Drive (Drive chặn phát nhúng)."""
import json, os, sys, time, subprocess, urllib.request, concurrent.futures as cf
L = sys.argv[1]
d = json.load(open(f"phong-thi/shadowing/levels/{L}.json"))
ids = sorted({p["a"] for b in d["books"] for p in b["pages"] if p.get("a")})
os.makedirs("out/aud", exist_ok=True); os.makedirs("/tmp/src", exist_ok=True)
def one(fid):
    out = f"out/aud/{fid}.mp3"
    if os.path.exists(out): return True
    src = f"/tmp/src/{fid}.mp3"
    for k in range(5):
        try:
            req = urllib.request.Request(f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t", headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=120) as r: b = r.read()
            if len(b) > 500 and not b[:15].lower().startswith(b"<!doctype"): open(src, "wb").write(b); break
        except Exception: pass
        time.sleep(3 * (k + 1))
    else:
        print("  không tải được", fid, flush=True); return False
    r = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", src, "-ac", "1", "-ar", "22050", "-b:a", "40k", "-map_metadata", "-1", out])
    os.remove(src)
    return r.returncode == 0
with cf.ThreadPoolExecutor(8) as ex: ok = sum(ex.map(one, ids))
size = sum(os.path.getsize(f"out/aud/{f}") for f in os.listdir("out/aud"))
print(L, "audio:", ok, "/", len(ids), "tệp,", round(size / 1e6), "MB")
