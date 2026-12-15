/* Kiểm tra data.js: chỉ số câu bằng chứng, đoạn, đáp án trùng. Chạy: node bai-tap/luyen-doc/tools/check.js */
global.window = {};
require(require("path").join(__dirname, "..", "data.js"));
const bad = [];
window.LD_UNITS.forEach((u) => {
  const has = (r) => { const [p, s] = r.split("."); return u.P[p] && u.P[p][s] != null; };
  if (new Set(u.acts.map((a) => a.k)).size !== u.acts.length) bad.push(`${u.id}: trùng mã dạng bài`);
  u.acts.forEach((a) => {
    const w = `${u.id}/${a.k}`;
    if (a.t === "tf") a.it.forEach((q, i) => has(q[2]) || bad.push(`${w} câu ${i + 1}: bằng chứng ${q[2]}`));
    if (a.t === "find") a.it.forEach((q, i) => has(q[1]) || bad.push(`${w} câu ${i + 1}: bằng chứng ${q[1]}`));
    if (a.t === "para" && a.it.map((x) => x[1]).sort().join() !== u.P.map((_, i) => i).join()) bad.push(`${w}: ý không khớp số đoạn`);
    const keys = a.t === "bank" ? [...a.tx.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]) : a.t === "id" ? a.it.flatMap((x) => x.f.map((f) => f[1])).concat(a.x || []) : a.t === "pop" ? a.it.map((x) => x[2]) : [];
    if (new Set(keys).size !== keys.length) bad.push(`${w}: đáp án trùng nhau`);
  });
});
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`OK · ${window.LD_UNITS.length} lesson`);
