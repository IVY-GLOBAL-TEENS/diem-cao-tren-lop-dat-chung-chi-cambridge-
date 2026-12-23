"""Sinh dữ liệu Kho đề KET theo sách: phong-thi/ket-sach/books.json + tests/<mã đề>.json
Mỗi sách = 1 mục trong BOOKS. Đề (PDF đã tách từng test, KHÔNG có đáp án) và audio để trên Drive, repo chỉ giữ mã file + đáp án.
Thêm sách: tách PDF từng test (bỏ trang đáp án), tải lên thư mục Drive chung, thêm 1 mục vào BOOKS rồi chạy lại:
    python3 tools/build_ket_sach.py
Đáp án: chữ cái viết liền ("HAGEC"); câu điền từ là danh sách, nhiều cách viết đúng ngăn bằng "|"."""
import json, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "phong-thi", "ket-sach")
MO = {"april": "4", "august": "8", "october": "10"}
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
LAY = {"old": {"rw": [("Part 1", "ABCDEFGH", 5), ("Part 2", "ABC", 5), ("Part 3a", "ABC", 5), ("Part 3b", "ABCDEFGH", 5), ("Part 4", "ABC", 7), ("Part 5", "ABC", 8), ("Part 6", "", 5), ("Part 7", "", 10), ("Part 8", "", 5)],
               "l": [("Part 1", "ABC", 5), ("Part 2", "ABCDEFGH", 5), ("Part 3", "ABC", 5), ("Part 4", "", 5), ("Part 5", "", 5)]}}
WR = {"old": {"n": 56, "label": "Part 9 · Viết tin nhắn", "min": 25}}
os.makedirs(os.path.join(ROOT, "tests"), exist_ok=True)
idx = []
for b in BOOKS:
    row = {k: b[k] for k in ("id", "title", "pub", "icon", "note")}; row["tests"] = []
    for i, t in enumerate(b["tests"], 1):
        papers = {}
        for sk in ("rw", "l"):
            gs, n = [], 1; assert len(t[sk]) == len(LAY[b["fmt"]][sk])
            for (lab, opts, cnt), a in zip(LAY[b["fmt"]][sk], t[sk]):
                assert len(a) == cnt, (b["id"], i, sk, lab)
                if opts: assert all(c in opts for c in a), (b["id"], i, lab)
                gs.append({"label": lab, "from": n, "opts": opts, "answers": list(a) if opts else [x.split("|") for x in a]}); n += cnt
            papers[sk] = {"pdf": t["pdf"][sk], "groups": gs}
        papers["rw"]["write"] = WR[b["fmt"]]
        papers["l"]["audio"] = t.get("audio", [])   # [["Part 1","<mã file Drive>"], ...]; trống = học sinh chưa thấy phần nghe
        papers["s"] = {"pdf": t["pdf"]["s"]}
        tid = f'{b["id"]}-{i}'
        json.dump({"id": tid, "book": b["id"], "bookTitle": b["title"], "n": i, "note": b["note"], "papers": papers}, open(os.path.join(ROOT, "tests", tid + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        row["tests"].append({"id": tid, "n": i, "sk": [s for s in ("rw", "l", "s") if s != "l" or papers["l"]["audio"]]})
    idx.append(row)
json.dump(idx, open(os.path.join(ROOT, "books.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(idx), "sách,", sum(len(b["tests"]) for b in idx), "đề")
