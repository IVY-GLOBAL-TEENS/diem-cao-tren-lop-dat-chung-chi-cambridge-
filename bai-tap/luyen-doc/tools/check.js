/* Kiểm tra data.js: câu bằng chứng, đoạn, đáp án trùng. Chạy: node bai-tap/luyen-doc/tools/check.js */
global.window = {};
require(require("path").join(__dirname, "..", "data.js"));
const bad = [], plain = (s) => s.replace(/\{([^|}]+)\|[^}]+\}/g, "$1");
window.LD_UNITS.forEach((u) => {
  const all = u.P.flat().map(plain), text = all.join(" ").toLowerCase();
  const has = (w, r) => { if (/^\d+\.\d+$/.test(r)) { const [p, s] = r.split("."); if (!(u.P[p] && u.P[p][s] != null)) bad.push(`${w}: ${r}`); return; } const n = all.filter((s) => s.includes(r)).length; if (n !== 1) bad.push(`${w}: "${r}" có trong ${n} câu`); };
  if (new Set(u.acts.map((a) => a.k)).size !== u.acts.length) bad.push(`${u.id}: trùng mã dạng bài`);
  if (u.hd && u.hd.length !== u.P.length) bad.push(`${u.id}: số tiêu đề khác số đoạn`);
  u.acts.forEach((a) => {
    const w = `${u.id}/${a.k}`;
    if (a.t === "tf") a.it.forEach((q) => has(w, q[2]));
    if (a.t === "find") a.it.forEach((q) => has(w, q[1]));
    if (a.t === "who") a.it.forEach((q) => { has(w, q[2]); if (!a.ppl[q[1]]) bad.push(`${w}: ${q[0]}`); });
    if (a.t === "gist") a.it.forEach((q) => q[1][q[2]] || bad.push(`${w}: ${q[0]}`));
    if (a.t === "tick") a.it.forEach((x) => { if (!x[2] && text.includes(x[1])) bad.push(`${w}: "${x[1]}" có trong bài`); });
    if (a.t === "opt") [...a.tx.matchAll(/\[([^\]]+)\]/g)].forEach((m) => { const p = m[1].split("|"); if (p.length !== 2 || p[0] === p[1]) bad.push(`${w}: ${m[1]}`); });
    if (a.t === "para" && a.it.map((x) => x[1]).sort().join() !== u.P.map((_, i) => i).join()) bad.push(`${w}: ý không khớp số đoạn`);
    const keys = a.t === "bank" ? [...a.tx.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]) : a.t === "id" ? a.it.flatMap((x) => x.f.map((f) => f[1])).concat(a.x || []) : a.t === "pop" ? a.it.map((x) => x[2]) : a.t === "seq" ? a.it : [];
    if (new Set(keys).size !== keys.length) bad.push(`${w}: đáp án trùng nhau`);
  });
});
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`OK · ${window.LD_UNITS.length} lesson · ${window.LD_UNITS.reduce((t, u) => t + u.acts.length, 0)} bài`);
