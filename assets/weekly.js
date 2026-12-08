/* IVY Teen – Thống kê tuần (thứ 2 → chủ nhật, chốt 23:59 CN) và ảnh báo cáo gửi phụ huynh */
(function () {
  const K = () => window.IVY_CORE;
  const D = () => window.IVY_DOJO;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DOW = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  const dm = (d) => { const [, m, dd] = d.split("-"); return `${+dd}/${+m}`; };
  const addDays = (d, n) => new Date(new Date(d + "T12:00:00Z").getTime() + n * 864e5).toISOString().slice(0, 10);
  const pct = (v) => (v == null ? "–" : v + "%");
  /* Cột chất lượng: bài nộp ảnh/video/ghi âm chưa chấm thì để trống "chờ chấm", cô chấm xong tự cộng vào */
  const qualCell = (x) => (x.qual == null ? (x.pend ? `<span class="wk-pend">⏳ Chờ chấm ${x.pend} bài</span>` : "–") : `<b>${x.qual}%</b>${x.pend ? `<br><small class="wk-pend">⏳ còn ${x.pend} bài chờ chấm</small>` : ""}`);
  const monOf = (d) => addDays(d, -((new Date(d + "T12:00:00Z").getUTCDay() + 6) % 7));

  /* ---------- lời nhận xét tự động ---------- */
  function remark(x, total) {
    const v = x.vol, q = x.qual;
    const a = [];
    if (x.rank === 1) a.push("Xuất sắc! Con đứng nhất lớp tuần này.");
    else if (x.rank && x.rank <= 3 && total >= 6 && (v || 0) >= 80) a.push("Rất tốt! Con nằm trong top 3 của lớp.");
    if (v == null && !x.extra) a.push("Tuần này chưa có bài tập được giao.");
    else if (v != null && v >= 110) a.push("Con làm nhiều hơn khối lượng được giao, rất chăm chỉ.");
    else if (v != null && v >= 100) a.push("Con hoàn thành đủ bài được giao.");
    else if (v != null && v >= 60) a.push("Con còn thiếu một số bài, cần làm đều mỗi ngày hơn.");
    else if (v != null) a.push("Con làm chưa đủ bài, gia đình nhắc con dành thời gian làm bài mỗi ngày nhé.");
    if (q == null && x.pend) a.push(`Thầy cô đang chấm ${x.pend} bài con nộp, điểm chất lượng sẽ cập nhật sau.`);
    if (q != null) a.push(q >= 85 ? "Chất lượng bài làm tốt." : q >= 65 ? "Chất lượng khá, cần cẩn thận hơn để tăng điểm." : "Chất lượng bài cần cải thiện, con nên xem lại các lỗi sai.");
    return a.slice(0, 3).join(" ");
  }

  /* ---------- vẽ ảnh ---------- */
  const W = 1080, H = 1350;
  const svgImg = (svg) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" ')); });
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, font, color, align) { c.font = font; c.fillStyle = color; c.textAlign = align || "left"; c.fillText(s, x, y); }
  function fit(c, s, max, size, weight) { let f = size; c.font = `${weight} ${f}px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif`; while (c.measureText(s).width > max && f > 20) { f -= 2; c.font = `${weight} ${f}px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif`; } return `${weight} ${f}px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif`; }
  function ring(c, cx, cy, r, val, max, col, track) {
    c.lineCap = "round"; c.lineWidth = 26; c.strokeStyle = track; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    const v = Math.max(0, val || 0), full = Math.min(v, 100) / 100;
    c.strokeStyle = col; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + full * Math.PI * 2); if (full) c.stroke();
    if (v > 100) { c.lineWidth = 14; c.strokeStyle = "#ffcf3f"; c.beginPath(); c.arc(cx, cy, r - 26, -Math.PI / 2, -Math.PI / 2 + Math.min((v - 100) / 100, 1) * Math.PI * 2); c.stroke(); }
  }
  function trophy(c, x, y, s) { // cúp vàng vẽ bằng hình
    c.save(); c.translate(x, y); c.scale(s, s);
    const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, "#f5b400"); g.addColorStop(0.5, "#ffe58a"); g.addColorStop(1, "#e09b00");
    c.fillStyle = g; c.strokeStyle = "#b37400"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-55, -70); c.lineTo(55, -70); c.quadraticCurveTo(55, 10, 0, 25); c.quadraticCurveTo(-55, 10, -55, -70); c.closePath(); c.fill(); c.stroke();
    c.lineWidth = 10; c.strokeStyle = "#f0b000"; c.beginPath(); c.arc(-60, -40, 24, Math.PI * 0.5, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(60, -40, 24, -Math.PI * 0.5, Math.PI * 0.5); c.stroke();
    c.fillStyle = g; c.fillRect(-12, 22, 24, 30); rr(c, -42, 50, 84, 22, 6); c.fill(); rr(c, -52, 70, 104, 22, 6); c.fillStyle = "#7a4b00"; c.fill();
    c.fillStyle = "#fff8d0"; c.font = "800 46px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif"; c.textAlign = "center"; c.fillText("1", 0, -16);
    c.restore();
  }
  function medal(c, x, y, s, col, n) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = "#d6262f"; c.beginPath(); c.moveTo(-30, -90); c.lineTo(-6, -90); c.lineTo(10, -20); c.lineTo(-14, -20); c.fill();
    c.fillStyle = "#1e3a8a"; c.beginPath(); c.moveTo(30, -90); c.lineTo(6, -90); c.lineTo(-10, -20); c.lineTo(14, -20); c.fill();
    const g = c.createRadialGradient(-10, -10, 5, 0, 0, 48); g.addColorStop(0, "#fff6c2"); g.addColorStop(1, col);
    c.fillStyle = g; c.strokeStyle = "#a86f00"; c.lineWidth = 5; c.beginPath(); c.arc(0, 10, 42, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = "#7a4b00"; c.font = "800 44px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif"; c.textAlign = "center"; c.fillText(String(n), 0, 26);
    c.restore();
  }
  function star(c, x, y, r, col) { c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr2 = i % 2 ? r * 0.45 : r; c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } c.fill(); c.restore(); }

  async function draw(x, data) {
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
    const top = x.rank === 1;
    // nền
    const bg = c.createLinearGradient(0, 0, 0, H);
    if (top) { bg.addColorStop(0, "#3b1d00"); bg.addColorStop(0.35, "#8a5a00"); bg.addColorStop(1, "#2a1600"); } else { bg.addColorStop(0, "#1238c9"); bg.addColorStop(1, "#0a1f7a"); }
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // hoa văn
    c.globalAlpha = top ? 0.18 : 0.08; for (let i = 0; i < 46; i++) star(c, (i * 197) % W, (i * 311) % H, 8 + (i % 4) * 4, top ? "#ffd84a" : "#ffffff"); c.globalAlpha = 1;
    if (top) { const cols = ["#ffd84a", "#ff6b6b", "#5ee6a8", "#7ab8ff", "#ffffff"]; for (let i = 0; i < 70; i++) { c.save(); c.translate((i * 151) % W, (i * 89) % 420); c.rotate(i); c.fillStyle = cols[i % 5]; c.fillRect(-6, -3, 12, 6); c.restore(); } }
    // đầu trang
    rr(c, 40, 36, 210, 74, 14); c.fillStyle = "#ffffff"; c.fill(); txt(c, "IVY", 145, 82, "800 40px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", "#d6262f", "center"); txt(c, "ENGLISH", 145, 102, "700 16px \"Be Vietnam Pro\", sans-serif", "#1238c9", "center");
    txt(c, "BÁO CÁO HỌC TẬP TUẦN", W - 40, 70, "800 34px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", "#ffffff", "right");
    txt(c, `${dm(data.from)} – ${dm(data.to)}/${data.to.slice(0, 4)} · ${data.cls.name}`, W - 40, 104, "600 24px \"Be Vietnam Pro\", sans-serif", top ? "#ffe9a6" : "#c9d6ff", "right");
    // thẻ tên
    const cardY = 140; rr(c, 40, cardY, W - 80, 250, 34); c.fillStyle = top ? "#fff6dc" : "#ffffff"; c.fill();
    if (top) { c.lineWidth = 8; c.strokeStyle = "#f5b400"; c.stroke(); }
    const av = await svgImg(D().monster(x.avatar, x.code));
    c.save(); c.beginPath(); c.arc(170, cardY + 125, 100, 0, Math.PI * 2); c.fillStyle = top ? "#ffe28a" : "#e8eeff"; c.fill(); c.clip(); if (av) c.drawImage(av, 70, cardY + 25, 200, 200); c.restore();
    txt(c, "Học sinh", 300, cardY + 70, "700 24px \"Be Vietnam Pro\", sans-serif", "#6b7280");
    txt(c, x.name, 300, cardY + 130, fit(c, x.name, top ? 470 : 560, 60, 800), "#0a1f7a");
    if (x.rank) {
      txt(c, "Thứ hạng trong lớp", 300, cardY + 180, "700 24px \"Be Vietnam Pro\", sans-serif", "#6b7280");
      txt(c, `${x.rank}`, 300, cardY + 228, "800 54px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", top ? "#c97a00" : "#d6262f");
      const w0 = (c.measureText(`${x.rank}`).width); txt(c, `/ ${data.total} bạn`, 310 + w0, cardY + 226, "700 30px \"Be Vietnam Pro\", sans-serif", "#374151");
    } else txt(c, "Chưa có kết quả để xếp hạng", 300, cardY + 200, "700 26px \"Be Vietnam Pro\", sans-serif", "#6b7280");
    if (top) { trophy(c, W - 185, cardY + 98, 1.0); rr(c, W - 300, cardY + 196, 230, 44, 22); c.fillStyle = "#d6262f"; c.fill(); txt(c, "NHẤT TUẦN", W - 185, cardY + 228, "800 28px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", "#ffffff", "center"); }
    else if (x.rank === 2 || x.rank === 3) medal(c, W - 130, cardY + 120, 1.1, x.rank === 2 ? "#c7ccd6" : "#d9925a", x.rank);
    // vòng tròn khối lượng & chất lượng
    const ry = 560;
    [[W / 2 - 230, "KHỐI LƯỢNG", x.vol, "#41c47b", "so với bài được giao"], [W / 2 + 230, "CHẤT LƯỢNG", x.qual, "#ff9f1c", x.qual == null && x.pend ? `chờ thầy cô chấm ${x.pend} bài` : "điểm trung bình / 100%"]].forEach(([cx, lb, v, col, sub]) => {
      ring(c, cx, ry, 118, v, 100, col, top ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.14)");
      txt(c, v == null ? "–" : v + "%", cx, ry + 22, "800 64px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", "#ffffff", "center");
      txt(c, lb, cx, ry + 176, "800 30px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", "#ffffff", "center");
      txt(c, sub, cx, ry + 208, "600 22px \"Be Vietnam Pro\", sans-serif", top ? "#ffe9a6" : "#c9d6ff", "center");
    });
    txt(c, `Bài cô giao: ${x.done}/${x.asg}${x.extra ? `  ·  Tự luyện thêm: ${x.extra} bài` : ""}`, W / 2, ry + 262, "700 26px \"Be Vietnam Pro\", sans-serif", "#ffffff", "center");
    // bảng từng ngày
    const ty = 870; rr(c, 40, ty, W - 80, 300, 28); c.fillStyle = "#ffffff"; c.fill();
    txt(c, "Từng ngày trong tuần", 70, ty + 46, "800 28px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", "#0a1f7a");
    txt(c, "vạch đứt = 100% bài được giao", 70, ty + 74, "600 18px \"Be Vietnam Pro\", sans-serif", "#9ca3af");
    c.fillStyle = "#41c47b"; c.fillRect(W - 420, ty + 28, 22, 22); txt(c, "Khối lượng", W - 390, ty + 47, "700 21px \"Be Vietnam Pro\", sans-serif", "#374151");
    c.fillStyle = "#ff9f1c"; c.beginPath(); c.arc(W - 225, ty + 39, 11, 0, Math.PI * 2); c.fill(); txt(c, "Chất lượng", W - 205, ty + 47, "700 21px \"Be Vietnam Pro\", sans-serif", "#374151");
    const cw = (W - 140) / 7, by = ty + 220, bh = 130;
    c.strokeStyle = "#e5e7eb"; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(70, by - bh * (100 / 150)); c.lineTo(W - 70, by - bh * (100 / 150)); c.stroke(); c.setLineDash([]);
    if (0) txt(c, "100%", W - 66, by - bh * (100 / 150) - 6, "700 16px \"Be Vietnam Pro\", sans-serif", "#9ca3af", "right");
    x.days.forEach((d, i) => {
      const cx = 70 + cw * i + cw / 2;
      if (d.vol != null || d.extra) {
        const v = d.vol != null ? d.vol : 100 + Math.min(50, d.extra * 10), hh = (Math.min(v, 150) / 150) * bh;
        if (hh >= 8) { rr(c, cx - 26, by - hh, 52, hh, Math.min(10, hh / 2)); c.fillStyle = v > 100 ? "#22a862" : "#41c47b"; c.fill(); } else { c.fillStyle = "#fca5a5"; c.fillRect(cx - 26, by - 4, 52, 4); }
        txt(c, d.vol != null ? d.vol + "%" : `+${d.extra}`, cx - 4, by - Math.max(hh, 4) - 10, "800 20px \"Be Vietnam Pro\", sans-serif", "#14532d", "center");
      } else txt(c, "–", cx, by - 10, "700 24px \"Be Vietnam Pro\", sans-serif", "#cbd5e1", "center");
      if (d.q != null) { const qy = by - (d.q / 100) * bh * (100 / 150); c.strokeStyle = "#fff"; c.lineWidth = 3; c.fillStyle = "#ff9f1c"; c.beginPath(); c.arc(cx + 30, qy, 11, 0, Math.PI * 2); c.fill(); c.stroke(); txt(c, d.q + "", cx + 46, qy + 6, "800 17px \"Be Vietnam Pro\", sans-serif", "#b45309", "left"); }
      txt(c, DOW[i], cx, by + 34, "800 24px \"Baloo 2\", \"Be Vietnam Pro\", sans-serif", "#0a1f7a", "center");
      txt(c, dm(d.d), cx, by + 58, "600 18px \"Be Vietnam Pro\", sans-serif", "#6b7280", "center");
    });
    // nhận xét
    const ny = 1196; rr(c, 40, ny, W - 80, 110, 24); c.fillStyle = top ? "#fff1c2" : "#eef3ff"; c.fill();
    c.font = "600 23px \"Be Vietnam Pro\", sans-serif"; c.fillStyle = "#1f2937"; c.textAlign = "left";
    const words = remark(x, data.total).split(" "); let line = "", ly = ny + 40, lines = 0;
    words.forEach((w) => { const t = line ? line + " " + w : w; if (c.measureText(t).width > W - 140 && line) { if (lines < 2) c.fillText(line, 70, ly); ly += 32; lines++; line = w; } else line = t; });
    if (lines < 3) c.fillText(line, 70, ly);
    txt(c, "IVY English · Số liệu chốt lúc 23:59 Chủ nhật", W / 2, H - 14, "600 18px \"Be Vietnam Pro\", sans-serif", top ? "#ffe9a6" : "#9fb3ff", "center");
    return cv;
  }

  /* ---------- trang thống kê tuần (tab trong lớp) ---------- */
  async function view(box, cl) {
    let week = K().ls.get("dj-week-" + cl.id, "") || "";
    const load = async () => {
      box.innerHTML = `<div class="card empty">Đang tổng hợp số liệu tuần…</div>`;
      let d; try { d = await K().api("weekly", { id: cl.id, week }); } catch (e) { box.innerHTML = `<div class="card empty">${esc(D().srvMsg(e))}</div>`; return; }
      const prevW = addDays(d.from, -7), nextW = addDays(d.from, 7), canNext = !d.ended ? false : true;
      box.innerHTML = `<div class="card wk-head"><div class="wk-nav"><button class="btn sm" id="wkPrev">← Tuần trước</button>
          <div><select id="wkPick" class="inp wk-pick" aria-label="Chọn tuần">${(() => { const cur = monOf(K().isoDay(new Date())); const o = []; for (let i = 0; i < 26; i++) { const m = addDays(cur, -7 * i), e = addDays(m, 6); o.push(`<option value="${m}" ${m === d.from ? "selected" : ""}>${i === 0 ? "Tuần này · " : i === 1 ? "Tuần trước · " : ""}${dm(m)} – ${dm(e)}/${e.slice(0, 4)}</option>`); } if (!o.some((s) => s.includes(`value="${d.from}"`))) o.push(`<option value="${d.from}" selected>${dm(d.from)} – ${dm(d.to)}/${d.to.slice(0, 4)}</option>`); return o.join(""); })()}</select><small class="muted">${d.ended ? "✅ Đã chốt lúc 23:59 Chủ nhật" : "⏳ Đang tạm tính · tự chốt lúc 23:59 Chủ nhật"}</small></div>
          <button class="btn sm" id="wkNext" ${canNext ? "" : "disabled"}>Tuần sau →</button></div>
          <p class="muted" style="margin:10px 0 0;font-size:14px">Mỗi sáng thứ 2, mở tab này là có sẵn ảnh báo cáo của tuần vừa rồi. <b>Khối lượng</b> = (bài cô giao đã làm + bài tự luyện thêm) ÷ bài được giao, có thể vượt 100%. <b>Chất lượng</b> = điểm trung bình các bài (không tính trò may rủi: Lật thẻ ghép cặp, Vòng quay, Mở ô bí mật). Bài nộp ảnh / video / ghi âm <b>chưa chấm</b> thì để trống (⏳ chờ chấm), cô chấm điểm xong tự cộng vào. Bài bị <b>trả lại</b> tính là chưa làm cho tới khi em nộp lại. <b>Xếp hạng</b> theo điểm tuần = 40% khối lượng (tối đa 150%) + 60% chất lượng. Ảnh của mỗi em chỉ có tên em đó, không lộ tên bạn khác.</p>
          <div class="btn-row" style="margin-top:10px"><button class="btn primary" id="wkAll">⬇ Tải tất cả ảnh</button></div></div>
        <div class="card"><table class="wk-tbl"><thead><tr><th>Hạng</th><th>Học sinh</th><th>Bài giao</th><th>Tự luyện</th><th>Khối lượng</th><th>Chất lượng</th><th>Điểm tuần</th></tr></thead><tbody>
          ${d.students.map((x) => `<tr class="${x.rank === 1 ? "gold" : ""}"><td>${x.rank === 1 ? "🏆 1" : x.rank === 2 ? "🥈 2" : x.rank === 3 ? "🥉 3" : x.rank || "–"}</td><td>${esc(x.name)}</td><td>${x.done}/${x.asg}</td><td>${x.extra}</td><td><b>${pct(x.vol)}</b></td><td>${qualCell(x)}</td><td>${x.score}</td></tr>`).join("")}</tbody></table></div>
        <div class="wk-grid" id="wkGrid">${d.students.map((x, i) => `<div class="wk-item"><div class="wk-img" id="wkI${i}">Đang vẽ ảnh…</div><div class="btn-row"><button class="btn sm primary" data-cp="${i}">📋 Copy ảnh</button><button class="btn sm" data-dl="${i}">⬇ Tải ảnh</button></div></div>`).join("")}</div>`;
      document.getElementById("wkPrev").onclick = () => { week = prevW; K().ls.set("dj-week-" + cl.id, week); load(); };
      document.getElementById("wkPick").onchange = (e) => { week = e.target.value; K().ls.set("dj-week-" + cl.id, week); load(); };
      document.getElementById("wkNext").onclick = () => { week = nextW; K().ls.set("dj-week-" + cl.id, week); load(); };
      const cvs = [];
      try { await Promise.race([Promise.all(['800 40px "Baloo 2"', '600 20px "Be Vietnam Pro"', '700 20px "Be Vietnam Pro"', '800 20px "Be Vietnam Pro"'].map((f) => document.fonts.load(f, "Ạ ắ ề ữ"))), new Promise((r) => setTimeout(r, 3000))]); } catch (e) {}
      for (let i = 0; i < d.students.length; i++) { const cv = await draw(d.students[i], d); cvs[i] = cv; const el = document.getElementById("wkI" + i); if (!el) return; el.innerHTML = ""; const im = new Image(); im.src = cv.toDataURL("image/png"); im.alt = "Báo cáo tuần " + d.students[i].name; el.appendChild(im); }
      const fname = (x) => `BaoCaoTuan_${d.from}_${x.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/\s+/g, "-")}.png`;
      const dl = (i) => { const a = document.createElement("a"); a.href = cvs[i].toDataURL("image/png"); a.download = fname(d.students[i]); document.body.appendChild(a); a.click(); a.remove(); };
      box.querySelectorAll("[data-dl]").forEach((b) => (b.onclick = () => cvs[+b.dataset.dl] && dl(+b.dataset.dl)));
      box.querySelectorAll("[data-cp]").forEach((b) => (b.onclick = async () => {
        const cv = cvs[+b.dataset.cp]; if (!cv) return;
        try { await navigator.clipboard.write([new ClipboardItem({ "image/png": new Promise((r) => cv.toBlob(r, "image/png")) })]); b.textContent = "✓ Đã copy – dán vào Zalo"; }
        catch (e) { dl(+b.dataset.cp); b.textContent = "Đã tải ảnh về máy"; }
        setTimeout(() => (b.textContent = "📋 Copy ảnh"), 2500);
      }));
      document.getElementById("wkAll").onclick = async () => { for (let i = 0; i < cvs.length; i++) { if (cvs[i]) { dl(i); await new Promise((r) => setTimeout(r, 400)); } } };
    };
    load();
  }

  window.IVY_WEEKLY = { view, draw, g: { rr, txt, fit, star, medal, trophy, svgImg, W, H } };
})();
