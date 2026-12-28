"""Sinh dữ liệu Kho đề KET theo sách: phong-thi/ket-sach/books.json + tests/<mã đề>.json
Mỗi sách = 1 mục trong BOOKS. Đề (PDF đã tách từng test, KHÔNG có đáp án) và audio để trên Drive, repo chỉ giữ mã file + đáp án.
Thêm sách: tách PDF từng test (bỏ trang đáp án), tải lên thư mục Drive chung, thêm 1 mục vào BOOKS rồi chạy lại:
    python3 tools/build_ket_sach.py
Đáp án: chữ cái viết liền ("HAGEC"); câu điền từ là danh sách, nhiều cách viết đúng ngăn bằng "|".
Giờ, ngày, thứ, số được tự thêm cách viết khác (8.30 = half past eight...), xem hàm more()."""
import json, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "phong-thi", "ket-sach")
MO = {m: str(i) for i, m in enumerate("january february march april may june july august september october november december".split(), 1)}
def date(d, m):
    n = MO[m]; o = {1: "st", 2: "nd", 3: "rd"}.get(d if d < 20 else d % 10, "th")
    return "|".join([f"{d} {m}", f"{m} {d}", f"{d}{o} {m}", f"{m} {d}{o}", f"{d}{o} of {m}", f"the {d}{o} of {m}", f"{m} the {d}{o}", f"{d}/{n}", f"{d}/0{n}" if len(n) == 1 else f"{d}/{n}", f"{d}.{n}"])
OLD = "Format KET trước 2020 (Reading & Writing 9 part, 56 câu). Dùng để luyện thêm kỹ năng, không giống hệt đề A2 Key hiện nay."
# rw: [P1 A–H, P2, P3a, P3b A–H, P4, P5, P6, P7, P8]; l: [P1, P2 A–H, P3, P4, P5]
BOOKS = [{
  "id": "trainer-schools", "title": "KET for Schools Trainer", "pub": "Cambridge · 6 practice tests", "icon": "📘", "fmt": "old", "note": OLD,
  "tests": [
    {"pdf": {"rw": "12qLifA6UMRVKEIVN7w7YGRYQcpKgZ__v", "l": "1DRDxDVhnCGJjWnnTf8Aqcfn1dlBYaqo6", "s": "16vRQgFMTpCllozbint-vMHfuLzt-nmAA"},
     "rw": ["HAGEC", "CCABB", "BACCA", "HAGCF", "ACBACBA", "BCAACBAB", ["sandwich", "glasses", "camera", "towel", "shorts"],
            ["on", "more", "a", "do", "take|drive", "call|phone|ring|text", "number", "for", "having", "are"], [date(11, "april"), "drink|a drink", "coach|by coach", "playground|the playground|school playground|the school playground", "4.30"]],
     "l": ["BCAAB", "DBHEC", "BCACA", ["wednesday", "6.15", "7", "science", "coastley"], ["120", "silver and gold|gold and silver", "7.30", "argyll", "052214"]]},
    {"pdf": {"rw": "1PJ-LJZtqok23_ar3W1-8l0MhGVtxU8Pg", "l": "11tWKTIor9wY84IhpQiY_Jj12N0ilLcjo", "s": "1Y2rQgesCg7_91PwDDDk9YpiEEoYVv8ij"},
     "rw": ["BCHAF", "BACCB", "ACABA", "BAHFD", "CBCBABA", "ABBCACBC", ["tourists", "museum", "church", "bridge", "flats"],
            ["passed", "me", "because", "you", "and", "play", "at", "to", "but", "about"], [date(14, "october"), "bread|some bread", "15", "8.45", "094577"]],
     "l": ["BBACA", "EFDGC", "BACAB", ["canada", "stadium", "january", "12", "1.30"], ["17", date(20, "august"), "crystal", "bus|buses|special bus|special buses|by bus|by special bus", "212699"]]},
    {"pdf": {"rw": "1YAZLtXvT7BFFN9nXLu8fWOapO1w0V57b", "l": "14V1FAYtHIGSDQw2rVUSQO4MbLVIAwDJ3", "s": "16TAL2nUvRWw2Y4ZLL--lc4JLWxxtX9Ts"},
     "rw": ["CFDHA", "ABBAC", "ACCBB", "GDBEA", "ABCBBAA", "ABCBBAAC", ["farm", "river", "forest", "hills", "village"],
            ["to", "it", "at", "of", "on", "last", "do", "playing", "cook|fry|roast", "and"], ["cassie", "7.50", "6", "thursdays|thursday", "beginners"]],
     "l": ["ABAAC", "EFBDH", "ABCCA", ["monday", "dance", "bird", "625", "42"], ["17|17th", "hall", "7.30", "helicopter", "boyle"]]},
    {"pdf": {"rw": "1Y8uBXhNaPX-w1D1DQNXyOI8YoW3N8E9s", "l": "1GcHjKnNEClAWYW6vua6v1t3TqgswsetE", "s": "17IKgVjUUjN4XmdUD8kf8eKNT_U13-_vT"},
     "rw": ["DAGCF", "ACBCA", "CBAAB", "EGDAF", "BCABBAC", "BBACAABC", ["sofa", "curtains", "mirror", "shelf", "television"],
            ["on", "it", "a", "and", "to", "because|as", "would", "and", "about", "if|when"], ["sunday", "2.50", "car|by car|linda's mum's car|linda's mum's car", "3.30", "078112"]],
     "l": ["BABCB", "CEAHB", "BCAAB", ["1½|1 1/2|1.5|one and a half", "35", "fruit", "music", "gainly"], ["7.45", "coach|by coach", "uniform|school uniform", "videos", "water|some water"]]},
    {"pdf": {"rw": "1aABBjKA1_ELyhXta22DtE1ReBf4SaltT", "l": "1oPS5WYV5KvUJyGYg4e_DcR12UeYf93xo", "s": "1Au5zJqvIf6yIm48atkqGTIgAoUBrs8r-"},
     "rw": ["HACGE", "BBACA", "ACBAB", "CFADB", "ABCCABA", "CCBABAAB", ["sugar", "coffee", "potatoes", "juice", "burger"],
            ["we", "any", "of", "how", "have", "saw|watched|heard", "was", "who|that", "to", "they"], ["saturday", "3.50", "7.30", "013338", "bus|by bus"]],
     "l": ["ACCAB", "AEDBF", "BCBAC", ["1994", "boats", "purple", "starwick", "350"], ["51", "578610", "3.45|quarter to four|a quarter to four", "warm clothes", "car|by car"]]},
    {"pdf": {"rw": "1ocoIcWjlOyRtsKpNbzJ_412GmQr0Ah51", "l": "1PADN9KGZDweHv8QoS-hjscqnxrSNdzHp", "s": "1Vr-NCRIo3qi0r9T91a7YHb8kKizY0YhW"},
     "rw": ["CHAFE", "CBABA", "ACBAC", "DHECB", "BCACACB", "CBACBABC", ["menu", "postcards", "diary", "text", "letter"],
            ["a", "are|were", "have", "write", "at", "last", "who|that", "in", "would", "an"], ["598077", "tuesday", "marly park", "white", "10.30"]],
     "l": ["ABBCA", "HAEDG", "CACAB", ["19.99", "pounder", "petrol station", "left", "7.30"], ["17", "monday", "bridge", "gloves", "536621"]]},
  ]}]
# ---- Các sách còn lại: đáp án ở ket_sach_dap_an.txt, mã file Drive ở ket_sach_drive.json ({sách: {"s": Speaking cả sách, "1": {"rw","l","a": [[nhãn, mã audio]]}}}) ----
HERE = os.path.dirname(os.path.abspath(__file__))
NEW = "Đúng format A2 Key hiện nay (từ 2020): Reading & Writing 7 part, Listening 5 part."
CAM = "Cambridge · 4 practice tests"
MORE = [("trainer-1", "KET Trainer 1 (2020)", "Cambridge · 6 practice tests · format mới", "🌟", "new", NEW)] \
     + [(f"ket-{i}", f"KET {i}", CAM, "📗", "old", OLD) for i in range(1, 8)] + [("ket-extra", "KET Extra", CAM + " · có trang gợi ý cách làm", "📙", "old", OLD),
          ("target-ket", "Target KET for Schools", "Richmond · 1 practice test (trong Workbook)", "📕", "old", OLD)]
def parts(line):
    return [p[1:-1].split(",") if p.startswith("[") else p for p in line.strip().split(";")]
KEYS = {}
for ln in open(os.path.join(HERE, "ket_sach_dap_an.txt"), encoding="utf-8"):
    if ln.strip() and not ln.startswith("#"):
        head, body = ln.split(":", 1); KEYS[tuple(head.split())] = parts(body)
DRV = json.load(open(os.path.join(HERE, "ket_sach_drive.json"), encoding="utf-8"))
for bid, title, pub, icon, fmt, note in MORE:
    D = DRV[bid]; ns = sorted(k for k in D if k != "s")
    BOOKS.append({"id": bid, "title": title, "pub": pub, "icon": icon, "fmt": fmt, "note": note, "tests": [
        {"pdf": {"rw": D[n]["rw"], "l": D[n]["l"], "s": D["s"]}, "sAll": len(ns) > 1, "rw": KEYS[bid, n, "rw"], "l": KEYS[bid, n, "l"], "audio": D[n].get("a", [])} for n in ns]})
BOOKS.sort(key=lambda b: b["fmt"] != "new")   # sách đúng format hiện nay đứng đầu

# ---- Mở rộng cách viết được chấp nhận ----
MN = "january february march april may june july august september october november december".split()
DAYS = {"monday": ["mon"], "tuesday": ["tue", "tues"], "wednesday": ["wed"], "thursday": ["thu", "thur", "thurs"], "friday": ["fri"], "saturday": ["sat"], "sunday": ["sun"]}
NUM = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
def word(n):
    if n < 20: return NUM[n]
    t = {2: "twenty", 3: "thirty", 4: "forty", 5: "fifty"}[n // 10]; return t + (" " + NUM[n % 10] if n % 10 else "")
def opt(s):   # "coat(s)" -> coats, coat; "(the) city" -> the city, city
    m = re.search(r"\(([^()]*)\)", s)
    if not m: return [re.sub(r"\s+", " ", s).strip()]
    return opt(s[:m.start()] + m[1] + s[m.end():]) + opt(s[:m.start()] + s[m.end():])
def clock(h, m):
    h12 = (h - 1) % 12 + 1; nx = word(h12 % 12 + 1); H = word(h12); out = [f"{h12}.{m:02d}"]
    if m == 0: return out + [str(h12), H]
    out.append(f"{H} {word(m)}")
    if m == 15: out += [f"quarter past {H}", f"a quarter past {H}"]
    elif m == 30: out.append(f"half past {H}")
    elif m == 45: out += [f"quarter to {nx}", f"a quarter to {nx}"]
    elif m % 5 == 0: out.append(f"{word(m)} past {H}" if m < 30 else f"{word(60 - m)} to {nx}")
    return out
def more(raw):
    out = []
    for alt in raw.split("|"):
        for s in opt(alt):
            l = s.lower(); out.append(s); d = re.fullmatch(r"(\d{1,2}) ([a-z]+)", l); t = re.fullmatch(r"(\d{1,2})\.(\d\d)", l)
            if d and d[2] in MN:
                x = date(int(d[1]), d[2]).split("|"); out += x + [y.replace(d[2], d[2][:3]) for y in x if d[2] in y and len(d[2]) > 4]
            elif t and 1 <= int(t[1]) <= 24 and int(t[2]) < 60: out += clock(int(t[1]), int(t[2]))
            elif re.fullmatch(r"\d{1,2}", l) and int(l) < 60: out.append(word(int(l)))
            elif re.fullmatch(r"\d{1,2} [ap]m", l): out.append(word(int(l.split()[0])))
            elif l in DAYS: out += DAYS[l] + [l + "s"]
            elif l in MN and l != "may": out.append(l[:3])
    return list(dict.fromkeys(x.lower() for x in out))
def show(raw):   # đáp án hiện cho học sinh xem
    alts = [re.sub(r"\s+", " ", a).strip() for a in raw.split("|")][:4]
    return " / ".join(alts)

LAY = {"old": {"rw": [("Part 1", "ABCDEFGH", 5), ("Part 2", "ABC", 5), ("Part 3a", "ABC", 5), ("Part 3b", "ABCDEFGH", 5), ("Part 4", "ABC", 7), ("Part 5", "ABC", 8), ("Part 6", "", 5), ("Part 7", "", 10), ("Part 8", "", 5)],
               "l": [("Part 1", "ABC", 5), ("Part 2", "ABCDEFGH", 5), ("Part 3", "ABC", 5), ("Part 4", "", 5), ("Part 5", "", 5)]},
       "new": {"rw": [("Part 1", "ABC", 6), ("Part 2", "ABC", 7), ("Part 3", "ABC", 5), ("Part 4", "ABC", 6), ("Part 5", "", 6)],
               "l": [("Part 1", "ABC", 5), ("Part 2", "", 5), ("Part 3", "ABC", 5), ("Part 4", "ABC", 5), ("Part 5", "ABCDEFGH", 5)]}}
WR = {"old": [{"n": 56, "label": "Part 9 · Viết tin nhắn", "len": "25–35 từ"}],
      "new": [{"n": 31, "label": "Part 6 · Viết email", "len": "từ 25 từ trở lên"}, {"n": 32, "label": "Part 7 · Viết truyện theo tranh", "len": "từ 35 từ trở lên"}]}
os.makedirs(os.path.join(ROOT, "tests"), exist_ok=True)
idx = []; AIDS = set()
for b in BOOKS:
    row = {k: b[k] for k in ("id", "title", "pub", "icon", "note")}; row["tests"] = []
    for i, t in enumerate(b["tests"], 1):
        papers = {}
        for sk in ("rw", "l"):
            gs, n = [], 1; assert len(t[sk]) == len(LAY[b["fmt"]][sk])
            for (lab, opts, cnt), a in zip(LAY[b["fmt"]][sk], t[sk]):
                assert len(a) == cnt, (b["id"], i, sk, lab)
                if opts: assert all(c in opts for c in a), (b["id"], i, lab)
                gs.append({"label": lab, "from": n, "opts": opts, "answers": list(a) if opts else [more(x) for x in a], **({} if opts else {"show": [show(x) for x in a]})}); n += cnt
            papers[sk] = {"pdf": t["pdf"][sk], "groups": gs}
        papers["rw"]["write"] = WR[b["fmt"]]
        papers["l"]["audio"] = t.get("audio", [])
        AIDS.update(a[1] for a in papers["l"]["audio"])
        papers["s"] = {"pdf": t["pdf"]["s"], **({"all": 1} if t.get("sAll") else {})}
        cf = os.path.join(HERE, "ket_sach_content", f"{b['id']}-{i}.json")   # đề dạng tương tác (gõ lại từ sách, bỏ phần hướng dẫn)
        if os.path.exists(cf):
            C = json.load(open(cf, encoding="utf-8"))
            for k in ("rw", "l"):
                if C.get(k): papers[k]["content"] = C[k]
        tid = f'{b["id"]}-{i}'
        json.dump({"id": tid, "book": b["id"], "bookTitle": b["title"], "n": i, "note": b["note"], "papers": papers}, open(os.path.join(ROOT, "tests", tid + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        row["tests"].append({"id": tid, "n": i, "sk": [s for s in ("rw", "l", "s") if s != "l" or papers["l"]["audio"]]})
    idx.append(row)
# Danh sách mã audio được phép phát qua máy chủ (server/Code.gs, thao tác kbAudio)
json.dump(sorted(AIDS), open(os.path.join(ROOT, "audio-ids.json"), "w"), indent=0)
json.dump(idx, open(os.path.join(ROOT, "books.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(idx), "sách,", sum(len(b["tests"]) for b in idx), "đề")
