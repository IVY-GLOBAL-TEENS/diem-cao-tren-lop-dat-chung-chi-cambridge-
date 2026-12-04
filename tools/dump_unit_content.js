// Tạo lại phong-thi/content-units.json: từ vựng + câu ngữ pháp của từng Unit,
// dùng cho màn "Chọn chủ đề & câu hỏi" khi giáo viên giao bài từ kho.
// Chạy khi có máy chủ thử ở cổng 8790 phục vụ thư mục website:
//   python3 -m http.server 8790 &   node tools/dump_unit_content.js
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext();
  const tok = Buffer.from(JSON.stringify({ c: 'X', s: 'x', e: Date.now() + 1e9 })).toString('base64url') + '.sig';
  await c.addInitScript(t => localStorage.setItem('ivy-acc', JSON.stringify({ token: t, role: 'gv', name: 'GV' })), tok);
  await c.route('**/assets/config.js', r => r.fulfill({ contentType: 'text/javascript', body: 'window.IVY_CONFIG={API_URL:"http://localhost:8790/api"};' }));
  const p = await c.newPage();
  await p.route('**fonts.g**', r => r.abort());
  await p.goto('http://localhost:8790/phong-thi/'); await p.waitForTimeout(800);
  const data = await p.evaluate(() => {
    const sets = {}, gram = {}, levels = {};
    LEVELS.forEach(l => {
      levels[l.id] = l.units.map(u => {
        const uid = l.id + '-u' + u.n, W = [], G = [];
        const addW = id => { const v = VOCAB.find(x => x.id === id); if (v && !W.includes(id)) { W.push(id); sets[id] = { t: v.title, w: v.words.map(w => [w[0], w[2]]) }; } };
        const addG = id => { const g = GRAMMAR.find(x => x.id === id); if (g && !G.includes(id)) { G.push(id); gram[id] = { t: g.title, i: g.items.map(it => [it[0], it[1][it[2]]]) }; } };
        u.acts.forEach(a => { if (a.set) addW(a.set); (a.sets || []).forEach(addW); if (a.g) addG(a.g); });
        addW(uid + '-w'); addG(uid + '-g');
        return { n: u.n, w: W, g: G };
      });
    });
    return { levels, sets, gram };
  });
  fs.writeFileSync(path.join(__dirname, '..', 'phong-thi', 'content-units.json'), JSON.stringify(data));
  console.log(Object.entries(data.levels).map(([k, u]) => k + ':' + u.length + 'u').join(' '), Object.keys(data.sets).length + ' bộ từ', Object.keys(data.gram).length + ' bộ ngữ pháp');
  await b.close();
})();
