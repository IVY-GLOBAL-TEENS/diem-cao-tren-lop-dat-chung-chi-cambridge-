"""Gộp mục lục các level → phong-thi/shadowing/levels/index.json (level, CEFR gợi ý, số sách)."""
import json, os, glob
D = "phong-thi/shadowing/levels"
CEFR = {**{k: "Pre-A1" for k in ["AA", "A", "B", "C"]}, **{k: "A1" for k in "DEFGHIJ"}, **{k: "A2" for k in "KLMNOP"}, **{k: "B1" for k in "QRSTUVWXYZ"}}
LEX = {"AA": "BR–10L", "A": "BR–10L", "B": "BR–160L", "C": "BR–160L", "D": "160–310L", "E": "160–310L", "F": "300–450L", "G": "300–450L",
       "H": "430–530L", "I": "430–530L", "J": "430–530L", "K": "510–620L", "L": "510–620L", "M": "530–810L", "N": "530–810L", "O": "600–850L",
       "P": "600–850L", "Q": "660–930L", "R": "660–930L", "S": "790–940L", "T": "790–940L", "U": "820–1030L", "V": "820–1030L", "W": "820–1030L",
       "X": "890–1080L", "Y": "890–1080L", "Z": "890–1080L"}
order = ["AA"] + [chr(c) for c in range(65, 91)]
lv = []
for L in order:
    f = f"{D}/{L}.json"
    if L == "B": n = len(json.load(open("phong-thi/shadowing/books.json"))["books"])
    elif os.path.exists(f): n = len(json.load(open(f))["books"])
    else: continue
    if n: lv.append({"L": L, "cefr": CEFR[L], "lexile": LEX[L], "n": n})
json.dump({"levels": lv}, open(f"{D}/index.json", "w"), ensure_ascii=False, indent=1)
print(lv)
