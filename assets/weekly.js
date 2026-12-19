/* IVY Teen – Báo cáo tuần (thứ 2 → chủ nhật, chốt 23:59 CN), nằm trong tab 📊 Báo cáo của lớp.
   Phần 1: bài thầy cô giao theo ngày giao (trong hạn của bài 100% · muộn nhưng trước hết CN của tuần giao 85% · sau CN 50% · chưa nộp 0%; chất lượng = điểm web hoặc điểm thầy cô chấm thang 10).
   Phần 2: tự luyện trên web. Ảnh báo cáo từng học sinh để gửi phụ huynh. */
(function () {
  const K = () => window.IVY_CORE;
  const D = () => window.IVY_DOJO;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DOW = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  const dm = (d) => { const [, m, dd] = d.split("-"); return `${+dd}/${+m}`; };
  const dow = (d) => DOW[(new Date(d + "T12:00:00Z").getUTCDay() + 6) % 7];
  const addDays = (d, n) => new Date(new Date(d + "T12:00:00Z").getTime() + n * 864e5).toISOString().slice(0, 10);
  const monOf = (d) => addDays(d, -((new Date(d + "T12:00:00Z").getUTCDay() + 6) % 7));
  const pct = (v) => (v == null ? "–" : v + "%");
  const ST = {
    ontime: ["Đúng hạn", "#15803d", "#dcfce7", "✅"],
    late: ["Muộn, trước Chủ nhật (85%)", "#b45309", "#fef3c7", "🕒"],
    part: ["Làm thiếu phần", "#c2410c", "#ffedd5", "◐"],
    next: ["Nộp sau Chủ nhật (50%)", "#9f1239", "#ffe4e6", "⏭"],
    miss: ["Chưa nộp", "#b91c1c", "#fee2e2", "✗"],
    wait: ["Chưa đến hạn", "#475569", "#e2e8f0", "…"],
  };
  let P = "tuần"; // "tuần" hoặc "kỳ" (khi thầy cô tự chọn khoảng thời gian)
  const setPeriod = (custom) => { P = custom ? "kỳ" : "tuần"; };
  const rangeLbl = (d) => `${dow(d.from)} ${dm(d.from)} – ${dow(d.to)} ${dm(d.to)}/${d.to.slice(0, 4)}`;
  const niceTitle = (A) => A.title || (A.link ? (/claude\.ai\/(public\/)?artifact/.test(A.link) ? "Bài trên web" : "Bài: " + A.link.replace(/^https?:\/\/(www\.)?/, "").split(/[/?#]/)[0]) : "Bài tập");
  const F = (w, s) => `${w} ${s}px "Baloo 2", "Be Vietnam Pro", sans-serif`, FT = (w, s) => `${w} ${s}px "Be Vietnam Pro", sans-serif`;

  /* ---------- lời nhận xét tự động ---------- */
  function remark(x, data) {
    const a = [], T = (i) => `“${data.asg[i].title}”`;
    if (x.rank === 1) a.push(`Xuất sắc! Bạn đứng nhất lớp ${P} này.`);
    const miss = x.items.map((it, i) => (it.st === "miss" ? i : -1)).filter((i) => i >= 0);
    if (!x.nAsg) a.push(`Trong ${P} này chưa có bài thầy cô giao đến hạn.`);
    else if (!miss.length && !x.nLate && !x.nNext && !x.nPart) a.push(`Bạn nộp đủ và đúng hạn cả ${x.nOn} bài thầy cô giao.`);
    else {
      const pt = x.items.map((it, i) => (it.st === "part" ? i : -1)).filter((i) => i >= 0);
      if (pt.length) a.push(`Bạn mới làm một phần của ${pt.length} bài: ${pt.slice(0, 2).map((i) => `${T(i)} (${x.items[i].part} phần)`).join(", ")}${pt.length > 2 ? "…" : ""}; phần chưa làm tính 0 điểm, bạn làm cho đủ nhé.`);
      if (miss.length) a.push(`Bạn còn ${miss.length} bài chưa nộp trong ${P}: ${miss.slice(0, 2).map(T).join(", ")}${miss.length > 2 ? "…" : ""}.`);
      if (x.nLate || x.nNext) a.push(`Bạn có ${x.nLate + x.nNext} bài nộp muộn${x.nNext ? ` (${x.nNext} bài nộp sau Chủ nhật chỉ được tính 50%)` : ""}, lần sau bạn nộp trong hạn để được tính đủ điểm.`);
    }
    if (x.qual != null) a.push(x.qual >= 85 ? "Chất lượng bài làm tốt." : x.qual >= 65 ? "Chất lượng bài khá, bạn cần cẩn thận hơn để tăng điểm." : "Chất lượng bài chưa tốt, bạn nên xem lại các lỗi sai.");
    if (x.self.n >= 5) a.push(`Bạn chăm tự luyện thêm ${x.self.n} bài trên web, rất đáng khen!`);
    else if (!x.self.n) a.push("Gia đình khuyến khích bạn tự luyện thêm trên web mỗi ngày nhé.");
    return a.join(" ");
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


  function lines(c, s, maxW) { const out = []; let line = ""; for (const w of s.split(" ")) { const t = line ? line + " " + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; }
  function pill(c, x, y, s, col, bg, right) { c.font = F(800, 20); const w = c.measureText(s).width + 28; const x0 = right ? x - w : x; rr(c, x0, y, w, 36, 18); c.fillStyle = bg; c.fill(); txt(c, s, x0 + w / 2, y + 25, F(800, 20), col, "center"); return w; }

  async function draw(x, data) {
    const rows = x.items.length, listH = rows ? rows * 58 + 20 : 70;
    const m = document.createElement("canvas").getContext("2d"); m.font = FT(600, 22);
    const RL = lines(m, remark(x, data), W - 140);
    const HH = Math.max(1350, 360 + (290 + listH) + 20 + 210 + 70 + RL.length * 32 + 30 + 50);
    const cv = document.createElement("canvas"); cv.width = W; cv.height = HH; const c = cv.getContext("2d");
    const top = x.rank === 1;
    const bg = c.createLinearGradient(0, 0, 0, HH);
    if (top) { bg.addColorStop(0, "#3b1d00"); bg.addColorStop(0.3, "#8a5a00"); bg.addColorStop(1, "#2a1600"); } else { bg.addColorStop(0, "#1238c9"); bg.addColorStop(1, "#0a1f7a"); }
    c.fillStyle = bg; c.fillRect(0, 0, W, HH);
    c.globalAlpha = top ? 0.18 : 0.08; for (let i = 0; i < 50; i++) star(c, (i * 197) % W, (i * 311) % HH, 8 + (i % 4) * 4, top ? "#ffd84a" : "#fff"); c.globalAlpha = 1;
    if (top) { const cols = ["#ffd84a", "#ff6b6b", "#5ee6a8", "#7ab8ff", "#fff"]; for (let i = 0; i < 70; i++) { c.save(); c.translate((i * 151) % W, (i * 89) % 400); c.rotate(i); c.fillStyle = cols[i % 5]; c.fillRect(-6, -3, 12, 6); c.restore(); } }
    const sub = top ? "#ffe9a6" : "#c9d6ff";
    // đầu trang
    rr(c, 40, 36, 210, 74, 14); c.fillStyle = "#fff"; c.fill(); txt(c, "IVY", 145, 82, F(800, 40), "#d6262f", "center"); txt(c, "ENGLISH", 145, 102, FT(700, 16), "#1238c9", "center");
    txt(c, data.custom ? "BÁO CÁO HỌC TẬP" : "BÁO CÁO HỌC TẬP TUẦN", W - 40, 70, F(800, 34), "#fff", "right");
    { const s2 = `${rangeLbl(data)}${!data.custom && !data.ended ? ` (tạm tính đến ${dm(data.today)})` : ""} · Lớp ${data.cls.name}`; let f = 24; c.font = FT(600, f); while (c.measureText(s2).width > W - 300 && f > 16) { f--; c.font = FT(600, f); } txt(c, s2, W - 40, 104, FT(600, f), sub, "right"); }
    // thẻ tên
    const cy = 136; rr(c, 40, cy, W - 80, 200, 30); c.fillStyle = top ? "#fff6dc" : "#fff"; c.fill(); if (top) { c.lineWidth = 8; c.strokeStyle = "#f5b400"; c.stroke(); }
    const av = await svgImg(D().monster(x.avatar, x.code));
    c.save(); c.beginPath(); c.arc(140, cy + 100, 78, 0, Math.PI * 2); c.fillStyle = top ? "#ffe28a" : "#e8eeff"; c.fill(); c.clip(); if (av) c.drawImage(av, 62, cy + 22, 156, 156); c.restore();
    txt(c, "Học sinh", 245, cy + 58, FT(700, 22), "#6b7280");
    txt(c, x.name, 245, cy + 112, fit(c, x.name, top ? 470 : 560, 54, 800), "#0a1f7a");
    if (x.rank) { txt(c, "Thứ hạng trong lớp:", 245, cy + 164, FT(700, 24), "#6b7280"); c.font = FT(700, 24); const w0 = c.measureText("Thứ hạng trong lớp: ").width; txt(c, `${x.rank}`, 245 + w0, cy + 168, F(800, 40), top ? "#c97a00" : "#d6262f"); c.font = F(800, 40); const w1 = c.measureText(`${x.rank}`).width; txt(c, ` / ${data.total} bạn`, 245 + w0 + w1, cy + 164, FT(700, 24), "#374151"); }
    else txt(c, "Chưa có kết quả để xếp hạng", 245, cy + 164, FT(700, 24), "#6b7280");
    if (top) { trophy(c, W - 170, cy + 86, 0.9); rr(c, W - 290, cy + 150, 220, 40, 20); c.fillStyle = "#d6262f"; c.fill(); txt(c, "NHẤT TUẦN", W - 180, cy + 179, F(800, 26), "#fff", "center"); }
    else if (x.rank === 2 || x.rank === 3) medal(c, W - 130, cy + 108, 1.0, x.rank === 2 ? "#c7ccd6" : "#d9925a", x.rank);

    // PHẦN 1: bài thầy cô giao
    const ay = 360, aH = 290 + listH; rr(c, 40, ay, W - 80, aH, 28); c.fillStyle = "#fff"; c.fill();
    txt(c, "1. BÀI THẦY CÔ GIAO", 70, ay + 50, F(800, 30), "#0a1f7a");
    txt(c, x.nAsg ? `${x.nAsg} bài · ${x.nOn} đúng hạn · ${x.nLate + x.nNext} muộn${x.nPart ? ` · ${x.nPart} làm thiếu` : ""} · ${x.nMiss} chưa nộp` : `Chưa có bài đến hạn trong ${P}`, W - 70, ay + 48, FT(700, 21), "#374151", "right");
    [[W / 2 - 220, "SỐ LƯỢNG", x.vol, "#22b35e", "đủ bài, trong hạn: 100% · muộn 85%"], [W / 2 + 220, "CHẤT LƯỢNG", x.qual, "#ff9f1c", "phần chưa làm tính 0 điểm"]].forEach(([cx, lb, v, col, s2]) => {
      const ry = ay + 150; c.lineCap = "round"; c.lineWidth = 20; c.strokeStyle = "#eef1f6"; c.beginPath(); c.arc(cx - 110, ry, 62, 0, Math.PI * 2); c.stroke();
      if (v) { c.strokeStyle = col; c.beginPath(); c.arc(cx - 110, ry, 62, -Math.PI / 2, -Math.PI / 2 + Math.min(v, 100) / 100 * Math.PI * 2); c.stroke(); }
      txt(c, v == null ? "–" : v + "%", cx - 110, ry + 13, F(800, v >= 100 ? 32 : 38), "#0a1f7a", "center");
      txt(c, lb, cx - 30, ry - 6, F(800, 28), "#0a1f7a"); txt(c, s2, cx - 30, ry + 26, FT(600, 19), "#6b7280");
    });
    let ly = ay + 270;
    if (!rows) txt(c, "Tuần này thầy cô chưa giao bài.", 70, ly + 30, FT(600, 22), "#6b7280");
    x.items.forEach((it, i) => {
      const A = data.asg[i], S = ST[it.st];
      if (i % 2 === 0) { rr(c, 56, ly - 4, W - 112, 54, 12); c.fillStyle = "#f6f8fc"; c.fill(); }
      txt(c, `${dow(A.given)} ${dm(A.given)}`, 74, ly + 31, FT(700, 19), "#6b7280");
      txt(c, A.title, 170, ly + 31, (() => { let f = 22; c.font = FT(700, f); while (c.measureText(A.title).width > 430 && f > 15) { f--; c.font = FT(700, f); } return FT(700, f); })(), "#111827");
      pill(c, 620, ly + 6, S[0] + (it.part ? ` · ${it.part}` : ""), S[1], S[2]);
      const qs = it.q != null ? it.q + "%" : "–";
      txt(c, qs, W - 74, ly + 32, it.q != null ? F(800, 24) : FT(600, 19), it.q != null ? (it.q >= 80 ? "#15803d" : it.q >= 65 ? "#b45309" : "#b91c1c") : "#9ca3af", "right");
      ly += 58;
    });
    if (rows) { txt(c, "Ngày giao", 74, ay + 258, FT(700, 16), "#9ca3af"); txt(c, "Tên bài", 170, ay + 258, FT(700, 16), "#9ca3af"); txt(c, "Tình trạng", 620, ay + 258, FT(700, 16), "#9ca3af"); txt(c, "Chất lượng", W - 74, ay + 258, FT(700, 16), "#9ca3af", "right"); }

    // PHẦN 2: tự luyện trên web
    const sy = ay + aH + 20; rr(c, 40, sy, W - 80, 190, 28); c.fillStyle = "#fff"; c.fill();
    txt(c, "2. TỰ LUYỆN TRÊN WEB", 70, sy + 48, F(800, 30), "#0a1f7a");
    txt(c, `${x.self.n}`, 70, sy + 128, F(800, 64), "#12a4a0"); c.font = F(800, 64); const nw = c.measureText(`${x.self.n}`).width;
    txt(c, "bài tự luyện", 80 + nw, sy + 108, FT(700, 22), "#374151"); txt(c, `Chất lượng: ${pct(x.self.q)}`, 80 + nw, sy + 140, FT(700, 22), x.self.q != null ? "#b45309" : "#9ca3af");
    if (data.days.length !== 7) { const nd = x.self.days.filter((n) => n).length; txt(c, `Luyện ${nd}/${data.days.length} ngày`, W - 70, sy + 120, F(800, 34), "#12a4a0", "right"); }
    else data.days.forEach((d, i) => { const cx = 520 + i * 72, n = x.self.days[i]; c.fillStyle = n ? "#12a4a0" : "#eef1f6"; c.beginPath(); c.arc(cx, sy + 104, 24, 0, Math.PI * 2); c.fill(); txt(c, n ? `${n}` : "", cx, sy + 112, F(800, 22), "#fff", "center"); txt(c, DOW[i], cx, sy + 158, F(800, 18), "#0a1f7a", "center"); });
    txt(c, "không tính trò may rủi vào chất lượng", W - 70, sy + 48, FT(600, 16), "#9ca3af", "right");

    // nhận xét
    const ny = sy + 210; rr(c, 40, ny, W - 80, HH - ny - 56, 24); c.fillStyle = top ? "#fff1c2" : "#eef3ff"; c.fill();
    txt(c, "Nhận xét", 70, ny + 42, F(800, 26), "#0a1f7a");
    c.font = FT(600, 22); c.fillStyle = "#1f2937"; c.textAlign = "left"; RL.forEach((l, i) => c.fillText(l, 70, ny + 80 + i * 32));
    txt(c, data.custom ? `IVY English · Số liệu đến hết ngày ${dm(data.to)}/${data.to.slice(0, 4)}` : data.ended ? "IVY English · Số liệu chốt lúc 23:59 Chủ nhật" : `IVY English · Số liệu tạm tính đến ngày ${dm(data.today)}, tuần chưa kết thúc`, W / 2, HH - 20, FT(600, 18), top ? "#ffe9a6" : "#9fb3ff", "center");
    return cv;
  }

  /* ---------- giao diện (trong tab 📊 Báo cáo) ---------- */
  async function view(box, cl) {
    let week = K().ls.get("dj-week-" + cl.id, "") || "", range = null;
    const load = async () => {
      box.innerHTML = `<div class="card empty">Đang tổng hợp báo cáo tuần…</div>`;
      let d; try { d = await K().api("weekly", range ? { id: cl.id, from: range[0], to: range[1] } : { id: cl.id, week }); } catch (e) { box.innerHTML = `<div class="card empty">${esc(D().srvMsg(e))}</div>`; return; }
      setPeriod(d.custom); d.asg.forEach((A) => (A.title = niceTitle(A)));
      const cell = (it) => { const S = ST[it.st]; return `<td class="wk-c" style="background:${S[2]};color:${S[1]}" title="${esc(S[0])}${it.at ? " · nộp " + esc(it.at) : ""}"><b>${S[3]}</b>${it.part ? `<small>${esc(it.part)}</small>` : ""}${it.q != null ? `<small class="wk-q">${it.q}%</small>` : ""}</td>`; };
      box.innerHTML = `<div class="card wk-head"><div class="wk-nav"><button class="btn sm" id="wkPrev">← Tuần trước</button>
          <div><b>📅 ${d.custom ? "Báo cáo" : "Báo cáo tuần"} ${rangeLbl(d)}</b><small class="muted">${d.custom ? `Khoảng thời gian cô tự chọn · ${d.days.length} ngày` : "Tuần tính từ Thứ 2 đến hết Chủ nhật · Bài xếp theo ngày giao · "}${d.custom ? "" : d.ended ? "✅ Đã chốt lúc 23:59 Chủ nhật" : "⏳ Đang tạm tính · tự chốt lúc 23:59 Chủ nhật"}</small></div>
          <button class="btn sm" id="wkNext">Tuần sau →</button></div>
          <div class="wk-range"><b>🗓️ Chọn khoảng thời gian:</b><label>Từ <input type="date" id="wkFrom" value="${d.from}"></label><label>đến <input type="date" id="wkTo" value="${d.to}"></label><button class="btn sm primary" id="wkGo">Xem báo cáo</button>${d.custom ? `<button class="btn sm" id="wkBack">↺ Về xem theo tuần</button>` : ""}</div>
          <details class="wk-how"><summary>Cách tính</summary><ul>
            <li><b>Bài thầy cô giao</b> (theo hạn nộp trong ${P}) · Học sinh phải làm đủ tất cả các phần mới bấm <b>Nộp bài</b> được; <b>không bấm nộp thì tính là chưa nộp (thiếu bài)</b> dù đã làm trên web · <b>Số lượng</b>: nộp đúng hạn = 100%, muộn nhưng vẫn trong ${P} = 85%; bài web nhiều phần phải làm <b>đủ tất cả phần</b> mới được 100%, làm thiếu chỉ tính theo tỉ lệ phần đã làm (VD 3/8 phần đúng hạn = 38%); bài thuộc tuần theo <b>ngày giao</b>. Nộp trong hạn của bài (2 ngày) = 100% · muộn nhưng trước hết <b>Chủ nhật của tuần giao</b> = 85% · nộp sau Chủ nhật = 50% · chưa nộp = 0%. Bài chưa đến hạn không tính.</li>
            <li><b>Chất lượng</b>: bài làm trên web = tổng điểm các phần ÷ số phần của cả bài, <b>phần chưa làm tính 0 điểm</b> (không tính trò may rủi); bài nộp ảnh/ghi âm/bài viết lấy điểm thầy cô chấm thang 10 (8,5 → 85%). Bài chưa chấm để trống và không tính vào trung bình.</li>
            <li><b>Tự luyện trên web</b>: số bài/trạm em tự làm thêm trong tuần và điểm trung bình.</li>
            <li><b>Xếp hạng</b>: 40% số lượng + 60% chất lượng bài giao, cộng tối đa 5 điểm tự luyện (0,5 điểm/bài).</li></ul></details>
          <div class="btn-row" style="margin-top:10px"><button class="btn primary" id="wkAll">⬇ Tải tất cả ảnh</button>${d.students.some((x) => x.pend) ? `<a class="btn" href="#/lop-cua-toi/${encodeURIComponent(cl.id)}?tab=giao-bai">⏳ Chấm ${d.students.reduce((t, x) => t + x.pend, 0)} bài đang chờ</a>` : ""}</div></div>
        <div class="card"><h3 style="margin-top:0">1. Bài thầy cô giao</h3>
          <div class="wk-legend">${Object.values(ST).map((S) => `<span style="background:${S[2]};color:${S[1]}">${S[3]} ${S[0]}</span>`).join("")}</div>
          <div class="us-scroll wk-freeze"><table class="wk-tbl wk-mx"><thead><tr><th>Hạng</th><th>Học sinh</th>${d.asg.map((A) => `<th class="wk-ah" title="Giao ${dow(A.given)} ${dm(A.given)} · hạn ${dow(A.due)} ${dm(A.due)} · hạn cuối ${dow(A.fin)} ${dm(A.fin)} · ${esc(A.title)}">Giao ${dow(A.given)} ${dm(A.given)}<small>hạn ${dm(A.due)}</small><small>${esc(A.title)}</small></th>`).join("")}<th>Số lượng</th><th>Chất lượng</th><th>Tự luyện</th><th>Điểm xếp hạng</th></tr></thead><tbody>
          ${d.students.map((x) => `<tr class="${x.rank === 1 ? "gold" : ""}"><td>${x.rank === 1 ? "🏆 1" : x.rank === 2 ? "🥈 2" : x.rank === 3 ? "🥉 3" : x.rank || "–"}</td><td class="us-name">${esc(x.name)}</td>${x.items.map(cell).join("")}<td><b>${pct(x.vol)}</b><small class="muted">${x.nOn}✅ ${x.nLate + x.nNext}🕒 ${x.nPart ? x.nPart + "◐ " : ""}${x.nMiss}✗</small></td><td><b>${pct(x.qual)}</b></td><td><b>${x.self.n}</b> bài<small class="muted">${x.self.q != null ? x.self.q + "%" : ""}</small></td><td>${x.score}</td></tr>`).join("")}</tbody></table></div></div>
        <div class="card"><h3 style="margin-top:0">🖼️ Ảnh báo cáo gửi phụ huynh</h3><p class="muted" style="margin:0;font-size:14px">Mỗi ảnh chỉ có tên một em (không lộ tên bạn khác). Bạn đứng nhất tuần có ảnh vàng với cúp và dải NHẤT TUẦN.</p><div class="wk-grid" id="wkGrid">${d.students.map((x, i) => `<div class="wk-item"><div class="wk-img" id="wkI${i}">Đang vẽ ảnh…</div><div class="btn-row"><button class="btn sm primary" data-cp="${i}">📋 Copy ảnh</button><button class="btn sm" data-dl="${i}">⬇ Tải ảnh</button></div></div>`).join("")}</div></div>`;
      box.querySelector("#wkGo").onclick = () => { const f = box.querySelector("#wkFrom").value, t = box.querySelector("#wkTo").value; if (!f || !t) return; range = f <= t ? [f, t] : [t, f]; load(); };
      if (box.querySelector("#wkBack")) box.querySelector("#wkBack").onclick = () => { range = null; load(); };
      box.querySelector("#wkPrev").onclick = () => { range = null; week = addDays(d.custom ? monOf(d.from) : d.from, -7); K().ls.set("dj-week-" + cl.id, week); load(); };
      box.querySelector("#wkNext").onclick = () => { range = null; week = addDays(d.custom ? monOf(d.from) : d.from, 7); K().ls.set("dj-week-" + cl.id, week); load(); };
      if (!d.custom && d.to >= d.today) box.querySelector("#wkNext").disabled = true;
      try { await Promise.race([Promise.all(['800 40px "Baloo 2"', '600 20px "Be Vietnam Pro"', '700 20px "Be Vietnam Pro"', '800 20px "Be Vietnam Pro"'].map((f) => document.fonts.load(f, "Ạ ắ ề ữ"))), new Promise((r) => setTimeout(r, 3000))]); } catch (e) {}
      const cvs = [];
      for (let i = 0; i < d.students.length; i++) { const cv = await draw(d.students[i], d); cvs[i] = cv; const el = box.querySelector("#wkI" + i); if (!el) return; el.innerHTML = ""; el.style.aspectRatio = `${cv.width}/${cv.height}`; const im = new Image(); im.src = cv.toDataURL("image/png"); im.alt = "Báo cáo tuần " + d.students[i].name; el.appendChild(im); }
      const fname = (x) => `BaoCao_${d.from}_${d.to}_${x.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/\s+/g, "-")}.png`;
      const dl = (i) => { const a = document.createElement("a"); a.href = cvs[i].toDataURL("image/png"); a.download = fname(d.students[i]); document.body.appendChild(a); a.click(); a.remove(); };
      box.querySelectorAll("[data-dl]").forEach((b) => (b.onclick = () => cvs[+b.dataset.dl] && dl(+b.dataset.dl)));
      box.querySelectorAll("[data-cp]").forEach((b) => (b.onclick = async () => {
        const cv = cvs[+b.dataset.cp]; if (!cv) return;
        try { await navigator.clipboard.write([new ClipboardItem({ "image/png": new Promise((r) => cv.toBlob(r, "image/png")) })]); b.textContent = "✓ Đã copy – dán vào Zalo"; }
        catch (e) { dl(+b.dataset.cp); b.textContent = "Đã tải ảnh về máy"; }
        setTimeout(() => (b.textContent = "📋 Copy ảnh"), 2500);
      }));
      box.querySelector("#wkAll").onclick = async () => { for (let i = 0; i < cvs.length; i++) { if (cvs[i]) { dl(i); await new Promise((r) => setTimeout(r, 400)); } } };
    };
    load();
  }

  window.IVY_WEEKLY = { view, draw, g: { rr, txt, fit, star, medal, trophy, svgImg, W, H } };
})();
