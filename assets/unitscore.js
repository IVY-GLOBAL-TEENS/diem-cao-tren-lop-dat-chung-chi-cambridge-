/* IVY Teen – Điểm theo dõi trên lớp theo Unit (Từ vựng, Ngữ pháp, Nghe, Đọc) + ảnh báo cáo gửi phụ huynh. Đạt khi ≥ 80% số câu. */
(function () {
  const K = () => window.IVY_CORE;
  const D = () => window.IVY_DOJO;
  const G = () => window.IVY_WEEKLY.g;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PASS = 80;
  const SK = [["tv", "Từ vựng", "Vocabulary", "#12a4a0"], ["np", "Ngữ pháp", "Grammar", "#f28c28"], ["nghe", "Nghe", "Listening", "#2f80ed"], ["doc", "Đọc", "Reading", "#8e44ad"]];
  const LV = { fd: "fd", bu: "a1", ko: "a2", bo: "b1", pi: "pi" };
  const DEF = { tv: 20, np: 20, nghe: 10, doc: 10 };
  const F = (w, s) => `${w} ${s}px "Baloo 2", "Be Vietnam Pro", sans-serif`, FT = (w, s) => `${w} ${s}px "Be Vietnam Pro", sans-serif`;
  let catalog = null;

  const has = (v) => v !== "" && v != null && !isNaN(+v);
  function calc(r, mx) {
    const sk = SK.map(([k]) => { const m = +mx[k] || 0, v = r ? r[k] : ""; if (!has(v) || !m) return { k, on: false }; const p = Math.round((+v / m) * 100); return { k, on: true, v: +v, m, p, ok: p >= PASS }; });
    const on = sk.filter((x) => x.on), sv = on.reduce((t, x) => t + x.v, 0), sm = on.reduce((t, x) => t + x.m, 0);
    return { sk, any: on.length > 0, all: on.length > 0 && on.every((x) => x.ok), sv, sm, p: sm ? Math.round((sv / sm) * 100) : null };
  }

  /* ---------- ảnh báo cáo Unit ---------- */
  async function draw(st, r, mx, info, avg) {
    const g = G(), W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
    const R = calc(r, mx), win = R.all;
    const bg = c.createLinearGradient(0, 0, 0, H);
    if (win) { bg.addColorStop(0, "#0b5d3b"); bg.addColorStop(1, "#06301f"); } else { bg.addColorStop(0, "#1238c9"); bg.addColorStop(1, "#0a1f7a"); }
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.09; for (let i = 0; i < 40; i++) g.star(c, (i * 197) % W, (i * 311) % H, 8 + (i % 4) * 4, win ? "#ffd84a" : "#fff"); c.globalAlpha = 1;
    if (win) { const cols = ["#ffd84a", "#ff6b6b", "#5ee6a8", "#7ab8ff", "#fff"]; for (let i = 0; i < 60; i++) { c.save(); c.translate((i * 151) % W, (i * 89) % 380); c.rotate(i); c.fillStyle = cols[i % 5]; c.fillRect(-6, -3, 12, 6); c.restore(); } }
    g.rr(c, 40, 36, 210, 74, 14); c.fillStyle = "#fff"; c.fill(); g.txt(c, "IVY", 145, 82, F(800, 40), "#d6262f", "center"); g.txt(c, "ENGLISH", 145, 102, FT(700, 16), "#1238c9", "center");
    g.txt(c, "BÁO CÁO KẾT QUẢ UNIT", W - 40, 70, F(800, 34), "#fff", "right");
    g.txt(c, `Lớp ${info.cls}${info.book ? " · " + info.book : ""}`, W - 40, 104, FT(600, 24), win ? "#c9f5dd" : "#c9d6ff", "right");
    // thẻ tên
    // dải tên Unit
    const uy = 132; g.rr(c, 40, uy, W - 80, 96, 26); c.fillStyle = win ? "#ffd34d" : "#ffcf3f"; c.fill();
    g.rr(c, 58, uy + 16, 190, 64, 18); c.fillStyle = "#0a1f7a"; c.fill(); g.txt(c, info.unit.toUpperCase(), 153, uy + 60, F(800, 34), "#fff", "center");
    g.txt(c, info.title || "", 272, uy + 62, g.fit(c, info.title || "", W - 340, 46, 800), "#0a1f7a");
    const cy = 246; g.rr(c, 40, cy, W - 80, 230, 34); c.fillStyle = win ? "#f0fff6" : "#fff"; c.fill(); if (win) { c.lineWidth = 8; c.strokeStyle = "#f5b400"; c.stroke(); }
    const av = await g.svgImg(D().monster(st.avatar, st.code));
    c.save(); c.beginPath(); c.arc(160, cy + 115, 92, 0, Math.PI * 2); c.fillStyle = win ? "#d8f7e6" : "#e8eeff"; c.fill(); c.clip(); if (av) c.drawImage(av, 68, cy + 23, 184, 184); c.restore();
    g.txt(c, "Học sinh", 285, cy + 64, FT(700, 24), "#6b7280");
    g.txt(c, st.name, 285, cy + 124, g.fit(c, st.name, 460, 58, 800), "#0a1f7a");
    if (R.p != null) { g.txt(c, `Tổng ${info.unit}: ${R.sv}/${R.sm} câu · `, 285, cy + 186, FT(700, 28), "#374151"); const w0 = (c.font = FT(700, 28), c.measureText(`Tổng ${info.unit}: ${R.sv}/${R.sm} câu · `).width); g.txt(c, R.p + "%", 285 + w0, cy + 188, F(800, 40), win ? "#0b8a4f" : "#d6262f"); }
    if (win) { g.medal(c, W - 150, cy + 100, 1.1, "#ffd34d", "✓"); g.rr(c, W - 270, cy + 172, 220, 44, 22); c.fillStyle = "#0b8a4f"; c.fill(); g.txt(c, "ĐẠT UNIT", W - 160, cy + 204, F(800, 28), "#fff", "center"); }
    else if (R.any) { g.rr(c, W - 290, cy + 88, 240, 54, 27); c.fillStyle = "#fff1f1"; c.fill(); c.lineWidth = 3; c.strokeStyle = "#f2a0a0"; c.stroke(); g.txt(c, "CẦN CỐ GẮNG", W - 170, cy + 125, F(800, 26), "#d6262f", "center"); }
    // từng kỹ năng
    const sy = 500; g.rr(c, 40, sy, W - 80, 580, 30); c.fillStyle = "#fff"; c.fill();
    g.txt(c, "Kết quả từng kỹ năng", 70, sy + 52, F(800, 30), "#0a1f7a");
    g.txt(c, `Đạt khi đúng từ ${PASS}% số câu`, W - 70, sy + 50, FT(600, 20), "#6b7280", "right");
    R.sk.forEach((x, i) => {
      const [, vn, en, col] = SK[i], y = sy + 92 + i * 120, bx = 300, bw = 520;
      c.fillStyle = col; c.beginPath(); c.arc(100, y + 30, 30, 0, Math.PI * 2); c.fill(); g.txt(c, vn[0], 100, y + 41, F(800, 32), "#fff", "center");
      g.txt(c, vn, 145, y + 26, F(800, 30), "#111827"); g.txt(c, en, 145, y + 54, FT(600, 19), "#6b7280");
      g.rr(c, bx, y + 14, bw, 30, 15); c.fillStyle = "#eef1f6"; c.fill();
      if (x.on) { const fw = Math.max(30, Math.min(1, x.p / 100) * bw); g.rr(c, bx, y + 14, fw, 30, 15); c.fillStyle = x.ok ? "#22b35e" : "#f87171"; c.fill(); }
      const px = bx + bw * (PASS / 100); c.strokeStyle = "#111827"; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(px, y + 6); c.lineTo(px, y + 52); c.stroke(); c.setLineDash([]);
      if (avg && avg[x.k] != null) { const ax = bx + bw * Math.min(1, avg[x.k] / 100); c.fillStyle = "#1238c9"; c.beginPath(); c.moveTo(ax, y + 50); c.lineTo(ax - 9, y + 64); c.lineTo(ax + 9, y + 64); c.fill(); }
      g.txt(c, x.on ? `${x.v}/${x.m} câu · ${x.p}%` : "Chưa kiểm tra", bx, y + 90, FT(700, 22), x.on ? "#374151" : "#9ca3af");
      if (avg && avg[x.k] != null) g.txt(c, `▲ TB lớp ${avg[x.k]}%`, bx + bw, y + 90, FT(600, 18), "#1238c9", "right");
      if (x.on) { g.rr(c, W - 205, y + 8, 140, 44, 22); c.fillStyle = x.ok ? "#dcfce7" : "#fee2e2"; c.fill(); g.txt(c, x.ok ? "ĐẠT ✓" : "CHƯA ĐẠT", W - 135, y + 39, F(800, 22), x.ok ? "#15803d" : "#b91c1c", "center"); }
    });
    // nhận xét
    const ny = 1100; g.rr(c, 40, ny, W - 80, 190, 26); c.fillStyle = win ? "#fff7d6" : "#eef3ff"; c.fill();
    g.txt(c, "Nhận xét", 70, ny + 44, F(800, 26), "#0a1f7a");
    const TIP = { tv: "ôn lại từ mới của Unit bằng thẻ từ trên web", np: "xem lại các cấu trúc ngữ pháp của Unit và làm lại bài Ngữ pháp trên web", nghe: "nghe lại bài nghe của Unit, chú ý bắt từ khóa", doc: "đọc lại bài đọc, gạch chân từ khóa trước khi trả lời câu hỏi" };
    const nm = (k) => SK.find((x) => x[0] === k)[1].toLowerCase();
    const good = R.sk.filter((x) => x.on && x.ok), weak = R.sk.filter((x) => x.on && !x.ok).sort((p, q) => p.p - q.p);
    const lst = (a) => a.length < 2 ? a[0] : a.slice(0, -1).join(", ") + " và " + a[a.length - 1];
    const msg = !R.any ? "Con chưa làm bài kiểm tra của Unit này."
      : win ? `Chúc mừng con đã đạt tất cả các phần của ${info.unit}! Con làm tốt nhất phần ${nm(R.sk.filter((x) => x.on).sort((p, q) => q.p - p.p)[0].k)}. Con hãy giữ vững phong độ ở Unit tiếp theo nhé.`
      : `${good.length ? `Con làm tốt phần ${lst(good.map((x) => `${nm(x.k)} (${x.v}/${x.m})`))}. ` : ""}Con cần cố gắng hơn ở phần ${lst(weak.map((x) => `${nm(x.k)} (${x.v}/${x.m}, cần ${Math.ceil(x.m * PASS / 100)})`))}. Ở nhà, gia đình nhắc con ${weak.map((x) => TIP[x.k]).join("; ")} nhé.`;
    c.font = FT(600, 22); c.fillStyle = "#1f2937"; c.textAlign = "left"; let line = "", ly = ny + 80, n = 0;
    msg.split(" ").forEach((w) => { const t = line ? line + " " + w : w; if (c.measureText(t).width > W - 140 && line) { if (n < 4) c.fillText(line, 70, ly); ly += 31; n++; line = w; } else line = t; });
    if (n < 4) c.fillText(line, 70, ly);
    g.txt(c, "IVY English · Điểm kiểm tra trên lớp", W / 2, H - 22, FT(600, 18), win ? "#c9f5dd" : "#9fb3ff", "center");
    return cv;
  }

  /* ---------- tab nhập điểm ---------- */
  async function view(box, cl, sts, ro) {
    box.innerHTML = `<div class="card empty">Đang tải…</div>`;
    if (!catalog) { try { catalog = await (await fetch("phong-thi/catalog-units.json", { cache: "no-cache" })).json(); } catch (e) { catalog = []; } }
    const lv = (catalog.find((l) => l.id === LV[cl.course]) || { units: [] }), lvName = lv.name || "";
    const units = lv.units.length ? lv.units.map((u) => ({ n: String(u.n), name: u.name || (u.n ? "Unit " + u.n : "Starter"), title: u.title })) : Array.from({ length: 12 }, (_, i) => ({ n: String(i), name: i ? "Unit " + i : "Starter", title: "" }));
    let unit = K().ls.get("dj-unit-" + cl.id, "") || units[0].n;
    if (!units.find((u) => u.n === unit)) unit = units[0].n;
    let data = null;
    const load = async () => {
      box.innerHTML = `<div class="card empty">Đang tải điểm…</div>`;
      try { data = await K().api("unitScores", { id: cl.id, unit }); } catch (e) { box.innerHTML = `<div class="card empty">${esc(D().srvMsg(e))}</div>`; return; }
      draw1();
    };
    const draw1 = () => {
      const mx = Object.assign({}, DEF, data.max ? Object.fromEntries(SK.map(([k]) => [k, data.max[k] === "" ? "" : data.max[k]])) : {});
      const by = {}; (data.rows || []).forEach((r) => (by[r.code] = r));
      const U = units.find((u) => u.n === unit);
      box.innerHTML = `<div class="card us-head"><div class="us-units">${units.map((u) => `<button class="us-u ${u.n === unit ? "on" : ""} ${data.units[u.n] ? "has" : ""}" data-u="${esc(u.n)}" title="${esc(u.title)}"><b>${esc(u.name)}</b><small>${esc(u.title || "")}</small>${data.units[u.n] ? "<i>✓ có điểm</i>" : ""}</button>`).join("")}</div>
          <div class="us-big"><span class="us-tag">${esc(lvName || "")}</span><h2>${esc(U.name)}${U.title ? ` · <span>${esc(U.title)}</span>` : ""}</h2></div>
          ${ro ? "" : `<div class="us-up"><label class="btn primary">📤 Tải ảnh / file bảng điểm lên<input type="file" id="usFile" accept="image/*,.pdf,.xlsx,.xls,.csv" multiple hidden></label>
            <small class="muted">Ảnh chụp bảng điểm (viết tay cũng được), PDF hoặc file Excel/CSV. Web tự điền điểm vào bảng bên dưới, cô kiểm tra lại rồi bấm <b>Lưu điểm</b>.</small><div class="auth-msg" id="usUpMsg"></div></div>`}
          <p class="muted" style="margin:0;font-size:14px">Nhập <b>số câu đúng</b> của bài kiểm tra trên lớp. Đúng từ <b>${PASS}%</b> số câu là <b>Đạt</b>. Ô để trống là chưa kiểm tra phần đó. Unit có dấu ✓ là đã có điểm.</p></div></div>
        <div class="card us-card"><div class="us-scroll"><table class="us-tbl"><thead><tr><th>Học sinh · <b class="us-uh">${esc(U.name)}</b></th>${SK.map(([k, vn]) => `<th>${vn}</th>`).join("")}<th>Tổng</th><th>Kết quả</th></tr>
          <tr class="us-max"><td><b>Tổng số câu của bài test</b></td>${SK.map(([k]) => `<td><input class="us-in" data-mx="${k}" inputmode="decimal" value="${esc(mx[k])}" ${ro ? "disabled" : ""}></td>`).join("")}<td></td><td></td></tr></thead>
          <tbody>${sts.map((s) => `<tr data-st="${esc(s.code)}"><td class="us-name">${esc(s.name)}</td>${SK.map(([k]) => `<td><input class="us-in" data-k="${k}" inputmode="decimal" value="${esc(by[s.code] ? by[s.code][k] : "")}" ${ro ? "disabled" : ""}><small class="us-p"></small></td>`).join("")}<td class="us-tot"></td><td class="us-res"></td></tr>`).join("")}</tbody></table></div>
          ${ro ? "" : `<div class="btn-row" style="margin-top:12px"><button class="btn primary" id="usSave">💾 Lưu điểm ${esc(U.name)}${U.title ? " · " + esc(U.title) : ""}</button><span class="auth-msg" id="usMsg"></span></div>`}</div>
        <div class="card"><div class="us-imghead"><h3 style="margin:0">🖼️ Ảnh báo cáo ${esc(U.name)}${U.title ? " · " + esc(U.title) : ""} gửi phụ huynh</h3><button class="btn sm" id="usAll">⬇ Tải tất cả ảnh</button></div><p class="muted" style="margin:6px 0 0;font-size:14px">Mỗi ảnh chỉ có tên một em và điểm trung bình lớp (không có tên bạn khác). Em đạt cả 4 phần có ảnh nền xanh với huy chương <b>ĐẠT UNIT</b>.</p><div class="wk-grid" id="usGrid"></div></div>`;
      const curMax = () => Object.fromEntries(SK.map(([k]) => [k, box.querySelector(`[data-mx="${k}"]`).value.trim().replace(",", ".")]));
      const rowVals = (tr) => Object.fromEntries(SK.map(([k]) => [k, tr.querySelector(`[data-k="${k}"]`).value.trim().replace(",", ".")]));
      const paint = () => {
        const m = curMax();
        box.querySelectorAll("tr[data-st]").forEach((tr) => {
          const R = calc(rowVals(tr), m);
          R.sk.forEach((x) => { const td = tr.querySelector(`[data-k="${x.k}"]`).parentNode; td.className = x.on ? (x.ok ? "ok" : "bad") : ""; td.querySelector(".us-p").textContent = x.on ? x.p + "%" : ""; });
          tr.querySelector(".us-tot").textContent = R.p != null ? `${R.sv}/${R.sm} · ${R.p}%` : "–";
          tr.querySelector(".us-res").innerHTML = !R.any ? `<span class="muted">Chưa có</span>` : R.all ? `<span class="us-chip ok">Đạt</span>` : `<span class="us-chip bad">Chưa đạt</span>`;
        });
      };
      box.querySelectorAll(".us-in").forEach((i) => (i.oninput = paint));
      box.querySelectorAll("[data-u]").forEach((b) => (b.onclick = () => { unit = b.dataset.u; K().ls.set("dj-unit-" + cl.id, unit); load(); }));
      paint();
      if (!ro) box.querySelector("#usFile").onchange = async (e) => {
        const fs = [...e.target.files]; e.target.value = ""; if (!fs.length) return;
        const msg = box.querySelector("#usUpMsg"); msg.className = "auth-msg"; msg.textContent = "Đang đọc bảng điểm…";
        try {
          const sheet = fs.find((f) => /\.(xlsx|xls|csv)$/i.test(f.name));
          const got = sheet ? await readSheet(sheet) : await readAI(fs, cl);
          const r = applyRows(box, got, sts); paint();
          msg.className = "auth-msg " + (r.ok ? "ok" : "err");
          msg.innerHTML = r.ok ? `✅ Đã điền điểm cho <b>${r.ok}/${sts.length}</b> em${r.miss.length ? `. Không tìm thấy tên: <b>${r.miss.map(esc).join(", ")}</b> (cô nhập tay)` : ""}. Ô vừa điền có viền vàng – cô kiểm tra lại rồi bấm <b>💾 Lưu điểm</b>.${got.note ? `<br><small>Ghi chú của AI: ${esc(got.note)}</small>` : ""}` : "Không khớp được tên học sinh nào trong file. Cô kiểm tra lại cột họ tên nhé.";
        } catch (err) { msg.className = "auth-msg err"; msg.textContent = D().srvMsg(err); }
      };
      if (!ro) box.querySelector("#usSave").onclick = async (e) => {
        const b = e.currentTarget, msg = box.querySelector("#usMsg"); b.disabled = true; msg.className = "auth-msg"; msg.textContent = "Đang lưu…";
        try { data = await K().api("saveUnitScores", { id: cl.id, unit, max: curMax(), rows: [...box.querySelectorAll("tr[data-st]")].map((tr) => Object.assign({ code: tr.dataset.st }, rowVals(tr))) }); draw1(); const m2 = box.querySelector("#usMsg"); m2.className = "auth-msg ok"; m2.textContent = "Đã lưu ✓ Ảnh báo cáo đã cập nhật bên dưới."; }
        catch (err) { msg.className = "auth-msg err"; msg.textContent = D().srvMsg(err); b.disabled = false; }
      };
      images(mx, by, U);
    };
    async function images(mx, by, U) {
      const grid = box.querySelector("#usGrid"), list = sts.filter((s) => by[s.code] && calc(by[s.code], mx).any);
      if (!list.length) { grid.innerHTML = `<p class="muted">Lưu điểm xong, ảnh của từng em sẽ hiện ở đây.</p>`; return; }
      const avg = {}; SK.forEach(([k]) => { const ps = list.map((s) => calc(by[s.code], mx).sk.find((x) => x.k === k)).filter((x) => x.on).map((x) => x.p); avg[k] = ps.length ? Math.round(ps.reduce((t, x) => t + x, 0) / ps.length) : null; });
      grid.innerHTML = list.map((s, i) => `<div class="wk-item"><div class="wk-img" id="usI${i}">Đang vẽ ảnh…</div><div class="btn-row"><button class="btn sm primary" data-cp="${i}">📋 Copy ảnh</button><button class="btn sm" data-dl="${i}">⬇ Tải ảnh</button></div></div>`).join("");
      try { await Promise.race([Promise.all(['800 40px "Baloo 2"', '600 20px "Be Vietnam Pro"', '700 20px "Be Vietnam Pro"'].map((f) => document.fonts.load(f, "Ạ ắ ề"))), new Promise((r) => setTimeout(r, 3000))]); } catch (e) {}
      const info = { unit: U.name, title: U.title || "", cls: cl.name, book: lvName }, cvs = [];
      for (let i = 0; i < list.length; i++) { const cv = await draw(list[i], by[list[i].code], mx, info, avg); cvs[i] = cv; const el = box.querySelector("#usI" + i); if (!el) return; el.innerHTML = ""; const im = new Image(); im.src = cv.toDataURL("image/png"); el.appendChild(im); }
      const fname = (s) => `KetQua_${U.name.replace(/\s+/g, "")}_${s.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/\s+/g, "-")}.png`;
      const dl = (i) => { const a = document.createElement("a"); a.href = cvs[i].toDataURL("image/png"); a.download = fname(list[i]); document.body.appendChild(a); a.click(); a.remove(); };
      grid.querySelectorAll("[data-dl]").forEach((b) => (b.onclick = () => dl(+b.dataset.dl)));
      grid.querySelectorAll("[data-cp]").forEach((b) => (b.onclick = async () => {
        try { await navigator.clipboard.write([new ClipboardItem({ "image/png": new Promise((r) => cvs[+b.dataset.cp].toBlob(r, "image/png")) })]); b.textContent = "✓ Đã copy – dán vào Zalo"; } catch (e) { dl(+b.dataset.cp); b.textContent = "Đã tải ảnh về máy"; }
        setTimeout(() => (b.textContent = "📋 Copy ảnh"), 2500);
      }));
      box.querySelector("#usAll").onclick = async () => { for (let i = 0; i < cvs.length; i++) { dl(i); await new Promise((r) => setTimeout(r, 400)); } };
    }
    load();
  }

  /* ---------- đọc file điểm ---------- */
  const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  function matchSt(name, sts) {
    const n = norm(name); if (!n) return null;
    let s = sts.find((x) => norm(x.name) === n); if (s) return s;
    const cand = sts.filter((x) => { const m = norm(x.name); return m.endsWith(" " + n) || n.endsWith(" " + m) || m.includes(n) || n.includes(m); });
    if (cand.length === 1) return cand[0];
    const last2 = n.split(" ").slice(-2).join(" "), c2 = sts.filter((x) => norm(x.name).split(" ").slice(-2).join(" ") === last2);
    return c2.length === 1 ? c2[0] : null;
  }
  function applyRows(box, got, sts) {
    box.querySelectorAll(".us-in.filled").forEach((i) => i.classList.remove("filled"));
    const set = (inp, v) => { if (v === "" || v == null || isNaN(+v)) return; inp.value = String(v); inp.classList.add("filled"); };
    SK.forEach(([k]) => set(box.querySelector(`[data-mx="${k}"]`), got.max && got.max[k]));
    let ok = 0; const miss = [];
    (got.rows || []).forEach((r) => { const st = matchSt(r.name, sts); if (!st) { if (r.name) miss.push(r.name); return; } const tr = box.querySelector(`tr[data-st="${CSS.escape(st.code)}"]`); if (!tr) return; ok++; SK.forEach(([k]) => set(tr.querySelector(`[data-k="${k}"]`), r[k])); });
    return { ok, miss };
  }
  const loadX = () => window.XLSX ? Promise.resolve() : new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"; sc.onload = res; sc.onerror = () => rej(new Error("Không tải được bộ đọc Excel, cô kiểm tra mạng.")); document.head.appendChild(sc); });
  async function readSheet(f) {
    await loadX();
    const wb = /\.csv$/i.test(f.name) ? XLSX.read((await f.text()).replace(/^\uFEFF/, ""), { type: "string" }) : XLSX.read(await f.arrayBuffer(), { type: "array" }), ws = wb.Sheets[wb.SheetNames[0]];
    const A = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: "" });
    const RX = { name: /ten|ho va|name|hoc sinh|student/, tv: /tu vung|vocab|^tv$/, np: /ngu phap|grammar|^np$/, nghe: /nghe|listen/, doc: /doc|read/ };
    let hi = -1, col = {};
    for (let i = 0; i < Math.min(A.length, 15) && hi < 0; i++) {
      const c = {}; A[i].forEach((v, j) => { const t = norm(v); Object.keys(RX).forEach((k) => { if (c[k] == null && RX[k].test(t)) c[k] = j; }); });
      if (["tv", "np", "nghe", "doc"].filter((k) => c[k] != null).length >= 2) {
        if (c.name == null) { // cột tên không có tiêu đề rõ (VD "Bài ktra"): lấy cột chữ đầu tiên của các dòng dưới
          const used = new Set(Object.values(c));
          for (let j = 0; j < (A[i] || []).length && c.name == null; j++) if (!used.has(j) && A.slice(i + 1, i + 8).filter((r) => /[a-zA-ZÀ-ỹ]{2,}/.test(String(r[j] || ""))).length >= 2) c.name = j;
        }
        if (c.name != null) { hi = i; col = c; }
      }
    }
    if (hi < 0) throw new Error("Không tìm thấy dòng tiêu đề. File cần có cột Họ tên và các cột Từ vựng, Ngữ pháp, Nghe, Đọc.");
    const max = {}, rows = [];
    const cell = (v) => { const t = String(v).trim().replace(",", "."), m = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (m) return [+m[1], +m[2]]; const p = t.match(/^(\d+(?:\.\d+)?)\s*%$/); if (p) return [+p[1], 100]; return t !== "" && !isNaN(+t) ? [+t, null] : ["", null]; };
    A.slice(hi + 1).forEach((r) => {
      const nm = String(r[col.name] || "").trim(); if (!nm) return;
      const nn = norm(nm); if (/dat|80/.test(nn) && /tong|diem|so cau/.test(nn)) return; // dòng "Tổng số điểm đạt (80%)"
      const o = { name: nm }; let isMax = /tong so (cau|diem)|^tong|^max|total|^so cau/.test(nn);
      ["tv", "np", "nghe", "doc"].forEach((k) => { if (col[k] == null) return; const [v, m] = cell(r[col[k]]); if (isMax) max[k] = v; else { o[k] = v; if (m) max[k] = m; } });
      if (!isMax) rows.push(o);
    });
    return { max, rows };
  }
  const toB64 = (blob) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
  async function shrink(f) {
    if (!/^image\//.test(f.type) || /gif/.test(f.type)) return f;
    try { const bmp = await createImageBitmap(f), k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height)), cv = document.createElement("canvas"); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height); return await new Promise((r) => cv.toBlob((b) => r(b || f), "image/jpeg", 0.85)); } catch (e) { return f; }
  }
  async function readAI(fs, cl) {
    const ok = fs.filter((f) => /^image\//.test(f.type) || f.type === "application/pdf").slice(0, 6);
    if (!ok.length) throw new Error("Chỉ nhận ảnh, PDF hoặc file Excel/CSV.");
    const files = [];
    for (const f of ok) { const b = await shrink(f); files.push({ mime: f.type === "application/pdf" ? "application/pdf" : (b.type || "image/jpeg"), data: await toB64(b) }); }
    return K().api("unitScoresAI", { id: cl.id, files });
  }

  window.IVY_UNITSCORE = { view, draw, calc, readSheet, matchSt };
})();
