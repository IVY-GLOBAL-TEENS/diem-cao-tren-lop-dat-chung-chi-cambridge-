/* Workbook online – kiểm tra dữ liệu, sinh catalog.json (cho Kho bài tập) và audio/list.json (cho Gemini TTS).
 *   node bai-tap/workbook/tools/build.js
 * Chạy lại mỗi khi sửa file data/<lv>-u<n>.js. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const DIR = path.join(__dirname, "..");
const LV = [
  { id: "a1", name: "Bridge-up", cefr: "A1", book: "Gold Experience A1" },
  { id: "a2", name: "Kick-off", cefr: "A2", book: "Gold Experience A2" },
];
const SEC = { V: ["📚", "Vocabulary"], R: ["📖", "Reading"], G: ["🧩", "Grammar"], L: ["🎧", "Listening"], S: ["🗣️", "Speaking"], W: ["✍️", "Writing"], C: ["🏁", "Unit check"] };
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
const norm = (s) => String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").replace(/\s+([.,?!])/g, "$1").trim().replace(/[.!?]+$/, "").trim();

const ctx = { WB: { units: {}, add(lv, u) { (this.units[lv] = this.units[lv] || {})[u.n] = u; } } };
vm.createContext(ctx);
const files = fs.readdirSync(path.join(DIR, "data")).filter((f) => /^a\d-u\d+\.js$/.test(f)).sort();
for (const f of files) vm.runInContext(fs.readFileSync(path.join(DIR, "data", f), "utf8"), ctx, { filename: f });

const errs = [], audio = [], cat = [];
for (const lv of LV) {
  const units = Object.values(ctx.WB.units[lv.id] || {}).sort((a, b) => a.n - b.n);
  cat.push(Object.assign({}, lv, { units: units.map((u) => {
    const at = `${lv.id} ${u.name}`;
    const secs = u.secs.map((s) => {
      if (!SEC[s.k]) errs.push(`${at}: phần lạ ${s.k}`);
      let items = 0, write = 0;
      s.ex.forEach((e, ei) => {
        const w = `${at} ${s.k} bài ${ei + 1}`;
        if (e.k === "write") { write++; if (!e.min) errs.push(`${w}: thiếu min`); return; }
        if (!Array.isArray(e.q) || !e.q.length) { errs.push(`${w}: không có câu`); return; }
        items += e.q.length;
        e.q.forEach((q, qi) => {
          const wq = `${w} câu ${qi + 1}`;
          if (e.k === "mc") { const o = q[1].split("|"); if (!(q[2] >= 0 && q[2] < o.length)) errs.push(`${wq}: đáp án ngoài phạm vi`); if (new Set(o).size !== o.length) errs.push(`${wq}: lựa chọn trùng`); }
          else if (e.k === "tf") { if (![0, 1].includes(q[1])) errs.push(`${wq}: T/F phải là 0/1`); }
          else if (e.k === "gap") { if (!/___/.test(q[0])) errs.push(`${wq}: thiếu ___`); if (e.bank) { const b = e.bank.split("|").map(norm); if (!q[1].split("|").some((a) => b.includes(norm(a)))) errs.push(`${wq}: đáp án "${q[1]}" không có trong bank`); } }
          else if (e.k === "match") { if (e.q.filter((x) => x[1] === q[1]).length > 1) errs.push(`${wq}: vế phải trùng`); }
          else if (e.k === "order") { if (typeof q !== "string" || q.split(" ").length < 3) errs.push(`${wq}: câu sắp xếp quá ngắn`); }
          else errs.push(`${wq}: dạng bài lạ ${e.k}`);
        });
      });
      if (s.audio) s.audio.l.forEach(([who, text]) => { const v = s.audio.v[who]; if (!v) errs.push(`${at} ${s.k}: thiếu giọng cho ${who}`); audio.push({ id: v + "_" + hash(v + "|" + text), voice: v, text }); });
      return { k: s.k, ic: SEC[s.k][0], n: SEC[s.k][1], t: s.t, items, write, audio: !!s.audio };
    });
    return { n: u.n, name: u.name, title: u.title, topic: u.topic, items: secs.reduce((a, s) => a + s.items, 0), secs };
  }) }));
}
if (errs.length) { console.error("LỖI DỮ LIỆU:\n" + errs.join("\n")); process.exit(1); }
fs.writeFileSync(path.join(DIR, "catalog.json"), JSON.stringify(cat, null, 1));
fs.mkdirSync(path.join(DIR, "audio"), { recursive: true });
const seen = new Set(); const list = audio.filter((a) => !seen.has(a.id) && seen.add(a.id));
fs.writeFileSync(path.join(DIR, "audio", "list.json"), JSON.stringify(list, null, 0));
if (!fs.existsSync(path.join(DIR, "audio", "manifest.json"))) fs.writeFileSync(path.join(DIR, "audio", "manifest.json"), "{}");
console.log(`OK · ${cat.map((l) => `${l.id}: ${l.units.length} unit, ${l.units.reduce((a, u) => a + u.items, 0)} câu`).join(" · ")} · ${list.length} câu thoại cần audio`);
