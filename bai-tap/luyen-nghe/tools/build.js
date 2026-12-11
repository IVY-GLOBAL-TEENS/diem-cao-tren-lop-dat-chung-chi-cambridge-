/* Kiểm tra data.js và sinh audio/list.json (mỗi câu cần đọc một id = giọng_hash) cho tools/gen_audio.py.
 * Chạy: node bai-tap/luyen-nghe/tools/build.js */
const fs = require("fs"), path = require("path");
const ROOT = path.dirname(__dirname);
global.window = {};
require(path.join(ROOT, "data.js"));
const U = window.LN_UNITS;
function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }
const out = new Map(), bad = [];
const add = (voice, text) => { const id = voice + "_" + hash(voice + "|" + text); out.set(id, { id, voice, text }); };
U.filter((u) => !u.goc).forEach((u) => {
  u.L.forEach((l, i) => { const sp = u.sp[l[0]]; if (!sp) bad.push(`${u.id} câu ${i}: không có người nói ${l[0]}`); else add(sp[1], l[2] || l[1]); });
  u.qk.it.forEach((it) => add(u.qv, it.s));
  [...u.gap.map((g) => g[0]), ...u.dict, ...u.ord].forEach((i) => { if (!u.L[i]) bad.push(`${u.id}: chỉ số câu ${i} không tồn tại`); });
  u.mcq.forEach((q, i) => { if (!(q[2] >= 0 && q[2] < q[1].length)) bad.push(`${u.id} mcq ${i}: đáp án sai chỉ số`); });
});
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
const dir = path.join(ROOT, "audio");
fs.writeFileSync(path.join(dir, "list.json"), JSON.stringify([...out.values()]));
const man = path.join(dir, "manifest.json"); if (!fs.existsSync(man)) fs.writeFileSync(man, "{}");
console.log(`${U.length} unit · ${out.size} câu cần đọc → audio/list.json`);
