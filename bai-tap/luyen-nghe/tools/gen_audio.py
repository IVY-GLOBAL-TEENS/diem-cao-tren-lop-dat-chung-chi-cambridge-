# -*- coding: utf-8 -*-
"""Sinh audio Gemini Flash TTS cho trang Luyện nghe Bridge-up (bai-tap/luyen-nghe).

1) node bai-tap/luyen-nghe/tools/build.js   → audio/list.json (mỗi câu thoại một id = giọng_hash)
2) GEMINI_API_KEY=... python3 bai-tap/luyen-nghe/tools/gen_audio.py
   → audio/<id>.mp3 + audio/manifest.json
Trang bài tập đọc manifest.json: câu nào có file thì phát giọng Gemini, chưa có thì dùng giọng trình duyệt.
Chạy lại an toàn: câu đã có file sẽ bỏ qua. Sửa lời thoại → id mới → tự sinh lại câu đó.
GitHub Actions (.github/workflows/ln-gemini-audio.yml) tự chạy khi đẩy dữ liệu mới, cần secret GEMINI_API_KEY.
"""
import json, os, shutil, subprocess, sys, time, wave

from google import genai
from google.genai import types

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "audio")
KEY = os.environ.get("GEMINI_API_KEY", "").strip()
if not KEY:
    sys.exit("Thiếu GEMINI_API_KEY trong Settings → Secrets → Actions.")
MODELS = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts", "gemini-2.5-flash-tts"]
STYLE = "Read this line in clear, natural British English for 11–14 year-old learners of English, at a moderate pace, like a friendly character in a listening exercise. Read exactly this text:"
LIMIT = int(os.environ.get("WB_TTS_LIMIT", "0"))

client = genai.Client(api_key=KEY, http_options=types.HttpOptions(api_version="v1beta"))
items = json.load(open(os.path.join(DIR, "list.json"), encoding="utf-8"))
man_path = os.path.join(DIR, "manifest.json")
manifest = json.load(open(man_path)) if os.path.exists(man_path) else {}
FF = shutil.which("ffmpeg")
models = list(MODELS)


def tts(text, voice):
    last = ""
    for _ in range(8):
        if not models:
            raise RuntimeError("hết lượt Gemini hôm nay: " + last)
        m = models[0]
        try:
            r = client.models.generate_content(
                model=m, contents=f"{STYLE}\n{text}",
                config=types.GenerateContentConfig(response_modalities=["AUDIO"], speech_config=types.SpeechConfig(
                    voice_config=types.VoiceConfig(prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=voice)))))
            return b"".join(p.inline_data.data for p in r.candidates[0].content.parts if getattr(p, "inline_data", None))
        except Exception as e:
            last = str(e); print("  …", m, last[:300])
            if "404" in last or "NOT_FOUND" in last or ("429" in last and ("PerDay" in last or "per day" in last.lower())):
                models.pop(0); continue
            time.sleep(65 if "429" in last else 5)
    raise RuntimeError(last)


def save():
    json.dump(manifest, open(man_path, "w"), indent=0, sort_keys=True)


todo = [it for it in items if it["id"] not in manifest]
if LIMIT:
    todo = todo[:LIMIT]
print(f"Cần sinh {len(todo)} / {len(items)} câu thoại")
for n, it in enumerate(todo, 1):
    try:
        pcm = tts(it["text"], it["voice"])
    except RuntimeError as e:
        print("Dừng:", e); break
    wav = os.path.join(DIR, it["id"] + ".wav")
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
    name = it["id"] + ".wav"
    if FF:
        mp3 = os.path.join(DIR, it["id"] + ".mp3")
        trim = "silenceremove=start_periods=1:start_threshold=-45dB"
        subprocess.run([FF, "-y", "-loglevel", "error", "-i", wav, "-af", f"{trim},areverse,{trim},areverse,loudnorm=I=-16",
                        "-ac", "1", "-b:a", "64k", mp3], check=True)
        os.remove(wav); name = it["id"] + ".mp3"
    manifest[it["id"]] = name
    save()
    print(f"{n}/{len(todo)} [{it['voice']}] {it['text'][:60]}")
save()
