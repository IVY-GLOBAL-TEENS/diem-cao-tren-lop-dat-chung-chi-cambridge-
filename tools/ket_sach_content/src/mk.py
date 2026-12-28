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
    n = sum(1 for s in rw + l for b in s["blocks"] if b["t"] in ("q", "write"))
    print(tid, "blocks q/write:", n)
# Listening chung cho Trainer 1
def L1(tid, stems): return sec("Part 1", "Câu 1–5", "Nghe và chọn tranh đúng cho mỗi câu hỏi.", *[q(i+1, s, img=f"{tid}/l1-{i+1}.jpg") for i, s in enumerate(stems)])
def W6(intro, frm, body, task):
    return sec("Part 6", "Câu 31", "Viết email (từ 25 từ trở lên).", p(intro), mail(frm, "", body) if False else box(body, head=f"<b>From:</b> {frm}"), p(task), write(31))
def W7(tid): return sec("Part 7", "Câu 32", "Nhìn ba bức tranh. Viết câu chuyện theo tranh (từ 35 từ trở lên).", img(f"{tid}/w7.jpg"), write(32))
