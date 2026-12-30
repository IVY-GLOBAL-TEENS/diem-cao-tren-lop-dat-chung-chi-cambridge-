import json, os, re
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
def G(s):  # (19) / {19} -> ô trống
    return re.sub(r"\{(\d+|0)\}", r'<span class="gap">\1</span>', s)
def para(s): return "".join(f"<p>{G(x).replace(chr(10), '<br>')}</p>" for x in s.strip().split("\n\n"))
def br(s): return G(s.strip()).replace("\n", "<br>")
def sec(part, qs, instr, *blocks): return {"part": part, "qs": qs, "instr": instr, "blocks": list(blocks)}
def q(n, html=None, opts=None, sign=None, img=None, w=None):
    d = {"t": "q", "n": n}
    if html: d["html"] = G(html)
    if opts: d["opts"] = dict(zip("ABCDEFGH", opts)) if isinstance(opts, (list, tuple)) else opts
    if sign: d["sign"] = br(sign)
    if img: d["img"] = img
    if w: d["w"] = w
    return d
def box(text, title=None, head=None, k=None, raw=False):
    d = {"t": "box", "html": text if raw else para(text)}
    if title: d["title"] = title
    if head: d["head"] = head
    if k: d["k"] = k
    return d
def p(html): return {"t": "p", "html": G(html)}
def h(html): return {"t": "h", "html": html}
def img(src, w=None): return {"t": "img", "src": src, **({"w": w} if w else {})}
def lst(items): return {"t": "list", "items": items}
def write(n): return {"t": "write", "n": n}
def mail(frm, to, body, subj=None):
    hd = f"<b>From:</b> {frm} &nbsp; <b>To:</b> {to}" + (f" &nbsp; <b>Subject:</b> {subj}" if subj else "")
    return box(body, head=hd)
def abc(*o): return list(o)
def save(tid, rw, l):
    os.makedirs(OUT, exist_ok=True)
    json.dump({"rw": rw, "l": l}, open(f"{OUT}/{tid}.json", "w"), ensure_ascii=False, indent=0)
    n = sum(1 for s in (rw or []) + (l or []) for b in s["blocks"] if b["t"] in ("q", "write"))
    print(tid, "blocks q/write:", n)
# Listening chung cho Trainer 1
def L1(tid, stems): return sec("Part 1", "Câu 1–5", "Nghe và chọn tranh đúng cho mỗi câu hỏi.", *[q(i+1, s, img=f"{tid}/l1-{i+1}.jpg") for i, s in enumerate(stems)])
def W6(intro, frm, body, task):
    return sec("Part 6", "Câu 31", "Viết email (từ 25 từ trở lên).", p(intro), mail(frm, "", body) if False else box(body, head=f"<b>From:</b> {frm}"), p(task), write(31))
def W7(tid): return sec("Part 7", "Câu 32", "Nhìn ba bức tranh. Viết câu chuyện theo tranh (từ 35 từ trở lên).", img(f"{tid}/w7.jpg"), write(32))

# ---------- format KET cũ (Reading & Writing 9 part, 56 câu) ----------
import json as _json
REPO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..")
def KEY(tid, k="rw"):
    # đáp án nằm ngoài repo: <IVY_PRIVATE>/ket_sach_keys.json (sinh bởi tools/build_ket_sach.py)
    import os
    priv = os.environ.get("IVY_PRIVATE", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "ivy-private"))
    d = _json.load(open(os.path.join(priv, "ket_sach_keys.json"), encoding="utf-8"))
    out = {}
    for g in d[tid][k]:
        for i, a in enumerate(g["answers"]): out[g["from"] + i] = a
    return out
def blanks(ans):
    a = ans[0] if isinstance(ans, list) else ans
    a = a.strip()
    return f"<b class='kblank'>{a[0]}{' _' * (len(a) - 1)}</b>" if " " not in a else f"<b class='kblank'>{a[0]} _ _ _</b>"
RWD = ["Right", "Wrong", "Doesn't say"]
def O1(signs, sents, instr="Biển báo nào (A–H) nói điều này? Chọn chữ cái đúng cho mỗi câu."):
    return sec("Part 1", "Câu 1–5", instr, lst(signs), *[q(1 + i, s) for i, s in enumerate(sents)])
def O2(title, items):
    return sec("Part 2", "Câu 6–10", "Chọn từ đúng nhất (A, B hoặc C) cho mỗi chỗ trống.", *([p(title)] if title else []), *[q(6 + i, s, abc(*o)) for i, (s, o) in enumerate(items)])
def O3a(items):
    return sec("Part 3a", "Câu 11–15", "Hoàn thành năm đoạn hội thoại. Chọn A, B hoặc C.", *[q(11 + i, s, abc(*o)) for i, (s, o) in enumerate(items)])
def O3b(intro, dialog, opts):
    return sec("Part 3b", "Câu 16–20", "Hoàn thành đoạn hội thoại. Chọn chữ cái đúng (A–H) cho mỗi chỗ trống.", p(intro), box(dialog), lst(opts), *[q(n, f"Chỗ trống ({n})") for n in range(16, 21)])
def O4(intro, article, title, items, qs="Câu 21–27", start=21):
    mc = any(isinstance(it, tuple) for it in items)
    instr = "Đọc bài rồi chọn đáp án đúng (A, B hoặc C)." if mc else "Đọc bài. Mỗi câu là Right (A), Wrong (B) hay Doesn't say (C)?"
    qq = [q(start + i, it[0], abc(*it[1])) if isinstance(it, tuple) else q(start + i, it, abc(*RWD)) for i, it in enumerate(items)]
    return sec("Part 4", qs, instr, p(intro), box(article, title=title), *qq)
def O5(intro, text, title, opts):
    return sec("Part 5", "Câu 28–35", "Chọn từ đúng nhất (A, B hoặc C) cho mỗi chỗ trống.", p(intro), box(text, title=title), *[q(28 + i, None, abc(*o)) for i, o in enumerate(opts)])
def O6(tid, intro, descs):
    K = KEY(tid)
    return sec("Part 6", "Câu 36–40", "Đọc mô tả và viết từ đúng. Chữ cái đầu đã có sẵn, mỗi gạch là một chữ cái.", p(intro), *[q(36 + i, f"{d}<br>{blanks(K[36 + i])}") for i, d in enumerate(descs)])
def O7(*blocks):
    return sec("Part 7", "Câu 41–50", "Điền MỘT từ vào mỗi chỗ trống.", *blocks, *[q(n, f"Ô ({n})") for n in range(41, 51)])
def O8(intro, texts, notes_title, labels):
    return sec("Part 8", "Câu 51–55", "Đọc các văn bản rồi điền thông tin vào ghi chú.", p(intro), *texts, p(f"<b>{notes_title}</b>"), *[q(51 + i, l if "______" in l else f"{l}: ______") for i, l in enumerate(labels)])
def O9(task):
    return sec("Part 9", "Câu 56", "Viết tin nhắn / ghi chú (25–35 từ).", p(task), write(56))

# ---------- Listening format KET cũ ----------
def OL1(tid, stems, intro="You will hear five short conversations. You will hear each conversation twice. There is one question for each conversation."):
    return sec("Part 1", "Câu 1–5", "Nghe và chọn tranh đúng (A, B hoặc C) cho mỗi câu hỏi.", p(intro), *[q(i + 1, s, img=f"{tid}/l1-{i + 1}.jpg") for i, s in enumerate(stems)])
def OL2(intro, people, opts, head=("PEOPLE", "")):
    return sec("Part 2", "Câu 6–10", "Nghe và chọn chữ cái (A–H) cho mỗi người / mục.", p(intro), lst(opts), *[q(6 + i, x) for i, x in enumerate(people)])
def OL3(intro, items):
    return sec("Part 3", "Câu 11–15", "Nghe và chọn đáp án đúng (A, B hoặc C).", p(intro), *[q(11 + i, s, abc(*o)) for i, (s, o) in enumerate(items)])
def OL45(part, start, intro, title, labels):
    return sec(part, f"Câu {start}–{start + 4}", "Nghe và điền thông tin vào chỗ trống.", p(intro), p(f"<b>{title}</b>"), *[q(start + i, l if "______" in l else f"{l}: ______") for i, l in enumerate(labels)])
