/* IVY Teen – giao diện lớp học kiểu "bảng điểm lớp": avatar quái vật, cho điểm theo kỹ năng,
 * bảng tin lớp, bộ công cụ trên lớp, báo cáo điểm. Dùng bởi assets/account.js. */
(function () {
  "use strict";
  const K = () => window.IVY_CORE;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (id) => document.getElementById(id);
  const srvMsg = (e) => (/Không rõ thao tác/.test(e.message) ? "Máy chủ chưa có chức năng này. Quản lý cần dán lại Code.gs mới và triển khai phiên bản mới (xem server/HUONG-DAN.md)." : e.message);

  /* ================= avatar gấu trúc đỏ (linh vật IVY) – vẽ khối 3D, nghiêng đầu, 24 mẫu ================= */
  const BG = [["#e3e9ff", "#b9c6ff"], ["#ffe9dc", "#ffc3a3"], ["#e2f7ea", "#ace6c4"], ["#fff4cf", "#ffdf85"], ["#f0e6ff", "#d2b9ff"], ["#dcf5fa", "#a5e3ef"]];
  const POSE = [[0, 0], [-10, -0.6], [9, 0.55], [-5, 0.9], [13, -0.3], [-14, 0.3]]; // [độ nghiêng, quay mặt -1..1]
  let AVN = 0;
  const EXPR = [
    (u) => `<ellipse cx="0" cy="0" rx="4.6" ry="5.2" fill="url(#${u}e)"/><circle cx="1.6" cy="-2" r="1.7" fill="#fff"/><circle cx="-1.4" cy="2" r=".8" fill="#fff" opacity=".8"/>`,
    () => `<path d="M-5 1Q0 -5 5 1" stroke="#2b1a12" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    (u) => `<ellipse cx="0" cy=".5" rx="4.2" ry="3.6" fill="url(#${u}e)"/><circle cx="1.4" cy="-.8" r="1.3" fill="#fff"/><path d="M-6 -6L5 -3.5" stroke="#3a2015" stroke-width="2.2" stroke-linecap="round"/>`,
    (u) => `<ellipse cx="0" cy="0" rx="5.6" ry="6.4" fill="url(#${u}e)"/><circle cx="2" cy="-2.6" r="2.3" fill="#fff"/><circle cx="-1.8" cy="2.6" r="1.1" fill="#fff" opacity=".85"/>`,
  ];
  const MOUTH = [
    () => `<path d="M-4.5 2.5Q0 9 4.5 2.5Z" fill="#7a2c1d"/><path d="M-2.2 5.6Q0 7.6 2.2 5.6" fill="#ff8fa3"/>`,
    () => `<path d="M-4.5 2Q-2.2 5 0 2.6Q2.2 5 4.5 2" stroke="#4a2a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    () => `<path d="M-3.5 4Q0 2.4 3.5 4" stroke="#4a2a1a" stroke-width="1.7" fill="none" stroke-linecap="round"/>`,
    () => `<path d="M-4 2.2Q-2 5.2 0 2.8Q2 5.2 4 2.2" stroke="#4a2a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="5" rx="1.8" ry="1.4" fill="#ff8fa3"/>`,
  ];
  const ACC = [
    () => "",
    (u) => `<path d="M23 37Q25 15 50 14Q75 15 77 37Q50 31 23 37Z" fill="url(#${u}cap)"/><path d="M60 35Q83 32 91 40Q76 44 58 40Z" fill="#070e7a"/><circle cx="50" cy="15" r="2.6" fill="#d7192a"/><text x="50" y="30" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="Arial,sans-serif">IVY</text>`,
    (u) => `<path d="M10 59Q9 18 50 17Q91 18 90 59" stroke="#2c2f48" stroke-width="5.5" fill="none" stroke-linecap="round"/><rect x="3" y="51" width="13" height="20" rx="6" fill="url(#${u}hp)"/><rect x="84" y="51" width="13" height="20" rx="6" fill="url(#${u}hp)"/>`,
    () => `<g fill="#fff" fill-opacity=".22" stroke="#1d2a6b" stroke-width="2.3"><circle cx="-12.5" cy="0" r="8.6"/><circle cx="12.5" cy="0" r="8.6"/></g><path d="M-4 -.5Q0 -3 4 -.5" stroke="#1d2a6b" stroke-width="2.1" fill="none"/>`,
    () => `<g transform="translate(71 26) rotate(20)"><path d="M0 0L-12 -8Q-15 0 -12 8Z" fill="#ff5c8d"/><path d="M0 0L12 -8Q15 0 12 8Z" fill="#ff5c8d"/><path d="M-10 -5L-3 -1M10 -5L3 -1" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/><circle r="3.6" fill="#d81b60"/></g>`,
    () => `<path d="M50 8L85 20L50 32L15 20Z" fill="#23232f"/><path d="M50 8L85 20L50 24Z" fill="#3a3a4d"/><path d="M33 26V34Q50 41 67 34V26L50 32Z" fill="#2c2c3c"/><path d="M81 21V34" stroke="#ffc83d" stroke-width="2"/><circle cx="81" cy="36" r="2.8" fill="#ffc83d"/>`,
  ];
  const AVATARS = Array.from({ length: 24 }, (_, i) => "m" + String(i + 1).padStart(2, "0"));
  function hashAv(code) { let h = 0; for (const ch of String(code || "x")) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return AVATARS[h % AVATARS.length]; }
  /* ảnh học sinh tự tải lên (lưu dạng data:image… ngay trong tài khoản) */
  const isPhoto = (id) => /^data:image\/(jpeg|png|webp);base64,/.test(id || "");
  function photoAv(src) {
    const u = "ph" + (++AVN);
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" class="av-photo"><defs><clipPath id="${u}"><circle cx="50" cy="50" r="47"/></clipPath></defs><circle cx="50" cy="50" r="48" fill="#e8eeff"/><image href="${src}" xlink:href="${src}" x="3" y="3" width="94" height="94" preserveAspectRatio="xMidYMid slice" clip-path="url(#${u})"/><circle cx="50" cy="50" r="47" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
  }
  function monster(id, code) {
    if (isPhoto(id)) return photoAv(id);
    if (!/^m\d{2}$/.test(id || "")) id = hashAv(code);
    const i = Math.max(0, (parseInt(id.slice(1), 10) || 1) - 1) % 24;
    const ex = i % 4, ac = Math.floor(i / 4) % 6, [b1, b2] = BG[(i + Math.floor(i / 4)) % 6];
    const [tilt, turn] = POSE[(i * 5 + ac) % 6];
    const u = "rp" + (++AVN), dx = turn * 5.5;
    const near = turn >= 0 ? 1 : -1; // bên mặt gần người xem (to hơn)
    const sL = 1 - Math.max(0, turn) * 0.12, sR = 1 - Math.max(0, -turn) * 0.12; // co phía xa
    const ear = (side) => { const sc = side < 0 ? sL : sR; const x = 50 + side * 33; return `<g transform="translate(${x} 24) scale(${side * sc * 0.92} ${sc * 0.92})"><path d="M-14 22Q-17 -4 0 -9Q12 -3 13 14Z" fill="url(#${u}ear)"/><path d="M-10 18Q-12 -1 0 -4Q8 0 9 12Z" fill="#fff4ea"/><path d="M-7 16Q-8 2 0 0Q5 3 6 11Z" fill="#5b2a14"/></g>`; };
    const eyeAt = (side) => `<g transform="translate(${50 + side * 12.5 * (side < 0 ? sL : sR) + dx} 57)">${EXPR[ex](u)}</g>`;
    const patch = (side) => { const sc = side < 0 ? sL : sR; return `<g transform="translate(${50 + dx + side * 15 * sc} 60) scale(${side * sc} 1)"><path d="M-8 -9C-2 -12 7 -10 9 -2C11 7 6 13 -1 13C-8 13 -12 7 -11 0C-11 -4 -10 -7 -8 -9Z" fill="url(#${u}w)"/><path d="M-3 -6C2 -8 6 -4 5 2C4 8 0 14 -4 16C-5 10 -6 2 -3 -6Z" fill="url(#${u}tear)"/></g>`; };
    return `<svg viewBox="0 0 100 100" class="mon" aria-hidden="true"><defs>
      <radialGradient id="${u}bg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></radialGradient>
      <radialGradient id="${u}fur" cx="${0.38 - turn * 0.08}" cy=".3" r=".75"><stop offset="0" stop-color="#ffd2a3"/><stop offset=".45" stop-color="#f0a865"/><stop offset=".85" stop-color="#d27e3e"/><stop offset="1" stop-color="#b8652c"/></radialGradient>
      <radialGradient id="${u}ear" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#e59a5c"/><stop offset="1" stop-color="#9c4e22"/></radialGradient>
      <radialGradient id="${u}w" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1e2d6"/></radialGradient>
      <linearGradient id="${u}tear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6612c"/><stop offset="1" stop-color="#8a4420"/></linearGradient>
      <radialGradient id="${u}e" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5a3a2a"/><stop offset=".6" stop-color="#22140d"/><stop offset="1" stop-color="#0d0705"/></radialGradient>
      <linearGradient id="${u}body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c96f33"/><stop offset="1" stop-color="#7a3a17"/></linearGradient>
      <linearGradient id="${u}cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b48e0"/><stop offset="1" stop-color="#0b16b0"/></linearGradient>
      <linearGradient id="${u}hp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a68"/><stop offset="1" stop-color="#b3101e"/></linearGradient>
      <filter id="${u}sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
      <circle cx="50" cy="50" r="50" fill="url(#${u}bg)"/>
      <ellipse cx="50" cy="97" rx="38" ry="6" fill="#000" opacity=".12" filter="url(#${u}sh)"/>
      <path d="M10 100Q11 74 50 72Q89 74 90 100Z" fill="url(#${u}body)"/><ellipse cx="50" cy="98" rx="20" ry="13" fill="#5a2a12" opacity=".5"/>
      <g transform="rotate(${tilt} 50 60)">
        <ellipse cx="${50 + dx * 0.4}" cy="90" rx="28" ry="5.5" fill="#000" opacity=".18" filter="url(#${u}sh)"/>
        ${ear(-1)}${ear(1)}
        <path d="M50 29C77 29 92 43 92 61C92 67 90 71 87 74L91 77L84 78L86 82L78 81L76 86L67 84Q59 89 50 89Q41 89 33 84L24 86L22 81L14 82L16 78L9 77L13 74C10 71 8 67 8 61C8 43 23 29 50 29Z" fill="url(#${u}fur)"/>
        <path d="M13 72L9 77L16 78L14 82L22 81L24 86L33 84Q26 80 23 73Q18 71 13 72Z" fill="#fff8f0"/><path d="M87 72L91 77L84 78L86 82L78 81L76 86L67 84Q74 80 77 73Q82 71 87 72Z" fill="#fff8f0"/>
        <ellipse cx="${38 + dx}" cy="38" rx="13" ry="6" fill="#fff" opacity=".22"/>
        <ellipse cx="${36 + dx}" cy="44" rx="4.4" ry="2.4" fill="#fff"/><ellipse cx="${64 + dx}" cy="44" rx="4.4" ry="2.4" fill="#fff"/>
        ${patch(-1)}${patch(1)}
        <ellipse cx="${50 + dx * 1.15}" cy="69" rx="${13 - Math.abs(turn) * 1.5}" ry="9.4" fill="url(#${u}w)"/>
        ${eyeAt(-1)}${eyeAt(1)}
        <g transform="translate(${50 + dx * 1.3} 64.5)"><path d="M-3.8 -.6Q0 -2.6 3.8 -.6Q2.6 3 0 3.6Q-2.6 3 -3.8 -.6Z" fill="#241510"/><ellipse cx="-1" cy="-.4" rx="1.3" ry=".7" fill="#fff" opacity=".6"/></g>
        <g transform="translate(${50 + dx * 1.3} 66.5)">${MOUTH[ex]()}</g>
        <ellipse cx="${25 + dx * 0.6}" cy="72" rx="6" ry="3.6" fill="#ff7f97" opacity=".45"/><ellipse cx="${75 + dx * 0.6}" cy="72" rx="6" ry="3.6" fill="#ff7f97" opacity=".45"/>
        ${ac === 3 ? `<g transform="translate(${50 + dx} 57)">${ACC[3](u)}</g>` : ACC[ac](u)}
      </g></svg>`;
  }

  /* ================= kỹ năng ================= */
  const POS = [["Khen thưởng", "⭐"], ["Phát biểu", "🙋"], ["Làm BTVN", "📝"], ["Tập trung", "🎯"], ["Làm việc nhóm", "🤝"], ["Giúp đỡ bạn", "💛"], ["Sáng tạo", "💡"], ["Nói tiếng Anh", "🗣️"], ["Kiên trì", "💪"]];
  const NEG = [["Nói chuyện riêng", "🤐"], ["Quên BTVN", "📭"], ["Đi muộn", "⏰"], ["Mất tập trung", "😴"], ["Dùng điện thoại", "📵"], ["Quên sách vở", "🎒"]];
  const ICON = Object.fromEntries([...POS, ...NEG]);
  const skIcon = (s) => ICON[s] || "⭐";
  const total = (pts) => (pts || []).reduce((t, p) => t + (+p.v || 0), 0);
  const tally = (pts) => { let pos = 0, neg = 0; (pts || []).forEach((p) => (p.v > 0 ? (pos += p.v) : (neg -= p.v))); return { pos, neg, pct: pos + neg ? Math.round((pos / (pos + neg)) * 100) : null }; };
  const fmtAt = (at) => { const m = String(at || "").match(/^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}):(\d{2}))?/); return m ? `${+m[3]}/${+m[2]}${m[4] ? " · " + m[4] + ":" + m[5] : ""}` : ""; };

  /* ================= âm thanh nhỏ ================= */
  let ac = null;
  function ding(good) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const notes = good ? [660, 880, 1320] : [330, 247];
      notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = good ? "triangle" : "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, ac.currentTime + i * 0.09); g.gain.exponentialRampToValueAtTime(0.18, ac.currentTime + i * 0.09 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + i * 0.09 + 0.25); o.connect(g).connect(ac.destination); o.start(ac.currentTime + i * 0.09); o.stop(ac.currentTime + i * 0.09 + 0.3); });
    } catch (e) {}
  }

  /* ================= khung hộp thoại ================= */
  function modal(html, cls) {
    close();
    const el = document.createElement("div");
    el.className = "dj-modal"; el.id = "djModal";
    el.innerHTML = `<div class="dj-sheet ${cls || ""}" role="dialog" aria-modal="true"><button class="dj-x" aria-label="Đóng">×</button>${html}</div>`;
    document.body.appendChild(el);
    el.addEventListener("click", (e) => { if (e.target === el || e.target.classList.contains("dj-x")) close(); });
    document.addEventListener("keydown", escClose);
    return el;
  }
  function escClose(e) { if (e.key === "Escape") close(); }
  function close() { const m = $("djModal"); if (m) m.remove(); document.removeEventListener("keydown", escClose); }
  function toast(html, good) {
    const t = document.createElement("div");
    t.className = "dj-toast " + (good ? "good" : "bad");
    t.innerHTML = html;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add("out"), 1700);
    setTimeout(() => t.remove(), 2200);
  }

  /* ================= chọn avatar ================= */
  function pickAvatar(cur, code, onDone) {
    const hs = (K().session() || {}).role === "hs", free = !cur;
    let W = null; // { xpLeft, avCost }
    const m = modal(`<h2 style="margin-top:0">Chọn avatar của em</h2>
      ${hs ? `<div class="av-xp" id="avXp">${free ? "🎁 Lần chọn đầu tiên <b>miễn phí</b>. Từ lần sau, mỗi lần đổi ảnh tốn <b>200 XP</b>." : "⏳ Đang kiểm tra XP của em…"}</div>` : ""}
      <div class="av-up"><div class="av-upimg" id="avUpPrev">${isPhoto(cur) ? photoAv(cur) : "📷"}</div><div><b>Tải ảnh của em lên</b><small class="muted">Ảnh chân dung hoặc hình em thích, phù hợp với lớp học. Web tự cắt thành hình tròn.</small>
        <label class="btn sm primary" id="avFileBtn">📷 Chọn ảnh từ máy<input type="file" accept="image/*" id="avFile" hidden></label></div></div>
      <p class="muted" style="margin:6px 0 10px">Hoặc chọn một bạn gấu trúc đỏ IVY.</p>
      <div class="av-grid">${AVATARS.map((a) => `<button class="av-opt ${a === cur ? "on" : ""}" data-av="${a}">${monster(a)}</button>`).join("")}</div><div class="auth-msg" id="avMsg"></div>`, "wide");
    const msg = (t, err) => { const el = $("avMsg"); if (el) { el.className = "auth-msg" + (err ? " err" : ""); el.textContent = t; } };
    const xpLine = () => {
      const el = $("avXp"); if (!el || free || !W) return;
      const ok = W.xpLeft >= W.avCost;
      el.className = "av-xp " + (ok ? "ok" : "no");
      el.innerHTML = ok ? `🎖 Em đang có <b>${W.xpLeft} XP</b>. Mỗi lần đổi ảnh đại diện tốn <b>${W.avCost} XP</b>.`
        : `🔒 Đổi ảnh đại diện cần <b>${W.avCost} XP</b>, em mới có <b>${W.xpLeft} XP</b>. Em vào <a href="phong-thi/">Phòng thi ảo</a> làm thêm bài để kiếm XP nhé! (còn thiếu ${W.avCost - W.xpLeft} XP)`;
    };
    if (hs && !free) (async () => {
      try { await K().push(true); } catch (e) {}
      try { const j = await K().api("me"); if (j.profile && j.profile.avCost) W = { xpLeft: +j.profile.xpLeft || 0, avCost: +j.profile.avCost }; } catch (e) {}
      if (!W) { const el = $("avXp"); if (el) el.innerHTML = "Mỗi lần đổi ảnh đại diện tốn <b>200 XP</b>."; }
      xpLine();
    })();
    const ask = () => {
      if (!hs || free) return true;
      if (W && W.xpLeft < W.avCost) { msg(`Em chưa đủ XP: cần ${W.avCost} XP, em có ${W.xpLeft} XP.`, true); return false; }
      return confirm(`Đổi ảnh đại diện sẽ trừ ${W ? W.avCost : 200} XP${W ? ` (em còn ${W.xpLeft} XP)` : ""}. Em đồng ý đổi không?`);
    };
    const save = async (av) => {
      msg("Đang lưu…");
      try {
        if (hs) { try { await K().push(true); } catch (e) {} }
        const j = await K().api("setAvatar", { avatar: av });
        K().setSession(Object.assign(K().session(), { avatar: av })); close();
        if (j && j.cost) toast(`<span class="big">🎖</span><div><b>Đã đổi ảnh đại diện</b><small>−${j.cost} XP · còn ${j.xpLeft} XP</small></div>`, true);
        onDone && onDone(av);
      } catch (e) {
        if (/Không rõ thao tác/.test(e.message) && !isPhoto(av)) { K().setSession(Object.assign(K().session(), { avatar: av })); close(); onDone && onDone(av); return; }
        msg(srvMsg(e), true);
      }
    };
    $("avFile").onclick = (e) => { if (!ask()) e.preventDefault(); };
    $("avFile").onchange = async (e) => {
      const f = e.target.files[0]; e.target.value = ""; if (!f) return;
      msg("Đang xử lý ảnh…");
      let url;
      try {
        const bmp = await createImageBitmap(f), s = Math.min(bmp.width, bmp.height), cv = document.createElement("canvas"); cv.width = cv.height = 160;
        cv.getContext("2d").drawImage(bmp, (bmp.width - s) / 2, Math.max(0, Math.min((bmp.height - s) / 3.2, bmp.height - s)), s, s, 0, 0, 160, 160);
        let q = 0.82; url = cv.toDataURL("image/jpeg", q); while (url.length > 30000 && q > 0.4) { q -= 0.1; url = cv.toDataURL("image/jpeg", q); }
      } catch (err) { msg("Không đọc được ảnh này, em chọn ảnh khác nhé (JPG/PNG).", true); return; }
      $("avUpPrev").innerHTML = photoAv(url); await save(url);
    };
    m.querySelectorAll("[data-av]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.av === cur) { close(); return; }
      if (!ask()) return;
      m.querySelectorAll(".av-opt").forEach((x) => x.classList.toggle("on", x === b));
      save(b.dataset.av);
    }));
  }

  /* ================= GIÁO VIÊN: lưới lớp học ================= */
  let lastBatch = null, SRV_OK = false;
  const SRV_WARN = `<div class="card srv-warn"><b>⚠️ Máy chủ chưa cập nhật nên chưa cộng sao được.</b><ol><li>Mở Google Sheet <b>IVY Teen – Tài khoản</b> → <b>Tiện ích mở rộng → Apps Script</b>.</li><li>Xoá mã cũ, dán toàn bộ mã <b>tự cập nhật</b> từ <a href="https://raw.githubusercontent.com/IVY-GLOBAL-TEENS/diem-cao-tren-lop-dat-chung-chi-cambridge-/main/server/TuCapNhat.gs" target="_blank" rel="noopener">link này</a> → bấm <b>Lưu</b>.</li><li><b>Triển khai → Quản lý triển khai → ✏️ → Phiên bản mới → Triển khai</b>, rồi tải lại trang này.</li></ol></div>`;
  function classroom(box, cl, sts, points, refresh) {
    const byCode = {}; points.forEach((p) => (byCode[p.code] = byCode[p.code] || []).push(p));
    let multi = false; const sel = new Set();
    let sort = K().ls.get("dj-sort", "name");
    if (!SRV_OK) K().api("ping").then(() => (SRV_OK = true)).catch((e) => { if (/Không rõ thao tác/.test(e.message) && box.isConnected) box.insertAdjacentHTML("afterbegin", SRV_WARN); });
    const draw = () => {
      const list = sts.slice().sort((a, b) => (sort === "pts" ? total(byCode[b.code]) - total(byCode[a.code]) : 0) || a.name.split(" ").pop().localeCompare(b.name.split(" ").pop(), "vi"));
      const classPts = total(points.filter((p) => sts.some((x) => x.code === p.code)));
      box.innerHTML = `<div class="dj-bar">
          <button class="btn ${multi ? "primary" : ""}" id="djMulti">${multi ? "✓ Đang chọn nhiều" : "☑️ Chọn nhiều em"}</button>
          ${multi ? `<button class="btn" id="djAll">Chọn cả lớp</button><button class="btn primary" id="djGiveSel" ${sel.size ? "" : "disabled"}>⭐ Cộng sao cho ${sel.size || ""} em</button>` : ""}
          <span class="sp"></span>
          <label class="dj-sort">Xếp theo <select id="djSort"><option value="name" ${sort === "name" ? "selected" : ""}>Tên</option><option value="pts" ${sort === "pts" ? "selected" : ""}>Điểm</option></select></label>
          ${lastBatch ? `<button class="btn" id="djUndo">↶ Huỷ lần vừa cho</button>` : ""}</div>
        <div class="dj-grid">
          <button class="dj-tile whole" id="djWhole"><span class="dj-av"><span class="whole-ic">👥</span></span><b>Cả lớp</b><span class="dj-pts ${classPts < 0 ? "neg" : ""}">${classPts}</span></button>
          ${list.map((x) => { const t = total(byCode[x.code]); return `<button class="dj-tile ${sel.has(x.code) ? "sel" : ""} ${x.activated ? "" : "off"}" data-code="${esc(x.code)}"><span class="dj-av">${monster(x.avatar, x.code)}</span><b>${esc(x.name.split(" ").slice(-2).join(" "))}</b><span class="dj-pts ${t < 0 ? "neg" : ""}">${t}</span>${multi ? `<i class="dj-check">${sel.has(x.code) ? "✓" : ""}</i>` : ""}</button>`; }).join("")}
        </div>
        <p class="muted" style="font-size:13px;margin-top:12px">Bấm <b>Cả lớp</b> để cộng sao cho cả lớp, bấm <b>một em</b> để cộng riêng, hoặc <b>Chọn nhiều em</b> rồi cộng một lượt. Chọn số sao (1–10) và kỹ năng trong bảng hiện ra. Học sinh thấy sao và lời nhận xét ngay trong trang của em. Ô mờ là em chưa kích hoạt mã.</p>
        <p class="muted" style="font-size:13px">${cl.hw_stars ? `⭐ Đang bật: nộp BTVN đúng hạn tự +${cl.hw_stars} sao.` : "Tự cộng sao khi nộp BTVN đúng hạn: đang tắt."} <a href="#/lop-cua-toi/${esc(cl.id)}?tab=cai-dat">Cài đặt</a> · Sao làm test / Phòng thi ảo không tính vào sao lớp.</p>`;
      $("djMulti").onclick = () => { multi = !multi; sel.clear(); draw(); };
      $("djSort").onchange = (e) => { sort = e.target.value; K().ls.set("dj-sort", sort); draw(); };
      if ($("djAll")) $("djAll").onclick = () => { sts.forEach((x) => sel.add(x.code)); draw(); };
      if ($("djGiveSel")) $("djGiveSel").onclick = () => giveModal(sts.filter((x) => sel.has(x.code)), done);
      if ($("djUndo")) $("djUndo").onclick = async (e) => {
        const b = e.currentTarget; b.disabled = true;
        try { await K().api("undoPoints", { ids: lastBatch.map((p) => p.id) }); const ids = new Set(lastBatch.map((p) => p.id)); for (let i = points.length - 1; i >= 0; i--) if (ids.has(points[i].id)) points.splice(i, 1); Object.keys(byCode).forEach((k) => (byCode[k] = byCode[k].filter((p) => !ids.has(p.id)))); lastBatch = null; draw(); toast("↶ Đã huỷ", true); }
        catch (err) { b.disabled = false; alert(srvMsg(err)); }
      };
      $("djWhole").onclick = () => giveModal(sts, done, true);
      box.querySelectorAll(".dj-tile[data-code]").forEach((t) => (t.onclick = () => {
        const x = sts.find((y) => y.code === t.dataset.code);
        if (multi) { sel.has(x.code) ? sel.delete(x.code) : sel.add(x.code); draw(); } else giveModal([x], done);
      }));
    };
    const done = (given) => {
      given.forEach((p) => { points.push(p); (byCode[p.code] = byCode[p.code] || []).push(p); });
      if (given.length) lastBatch = given; sel.clear(); multi = false; draw();
    };
    draw();
  }

  function giveModal(list, done, whole) {
    if (!list.length) return;
    const one = list.length === 1 ? list[0] : null;
    const head = one ? `<div class="dj-mh"><span class="dj-av lg">${monster(one.avatar, one.code)}</span><div><h2>${esc(one.name)}</h2><span class="muted">Cộng hoặc trừ sao theo kỹ năng</span>${isPhoto(one.avatar) ? `<button class="btn sm" id="avDel" data-code="${esc(one.code)}" style="display:block;margin-top:6px">🗑 Xoá ảnh đại diện của em này</button>` : ""}</div></div>`
      : `<div class="dj-mh"><span class="dj-av lg"><span class="whole-ic">👥</span></span><div><h2>${whole ? "Cả lớp" : list.length + " học sinh"}</h2><span class="muted">${list.length} em cùng nhận sao</span></div></div>`;
    let n = K().ls.get("dj-amt", 1) || 1;
    const tiles = (arr, sign) => arr.map(([nm, ic]) => `<button class="dj-sk ${sign > 0 ? "pos" : "neg"}" data-sk="${esc(nm)}" data-sign="${sign}"><span class="ic">${ic}</span><b>${esc(nm)}</b><span class="pv">${sign > 0 ? "+" : "−"}<i class="amt">${n}</i></span></button>`).join("");
    const m = modal(`${head}
      <div class="dj-amt"><span>Số sao mỗi lần:</span>${[1, 2, 3, 5, 10].map((k) => `<button data-amt="${k}" class="${k === n ? "on" : ""}">${k} ⭐</button>`).join("")}<label>Khác <input type="number" min="1" max="10" id="amtIn" value="${[1, 2, 3, 5, 10].includes(n) ? "" : n}" placeholder="1–10"></label></div>
      <div class="dj-tabs"><button class="on" data-t="pos">👍 Cộng sao · tích cực</button><button data-t="neg">💪 Trừ sao · cần cố gắng</button></div>
      <div class="dj-sks" data-p="pos">${tiles(POS, 1)}</div><div class="dj-sks" data-p="neg" hidden>${tiles(NEG, -1)}</div>
      <div class="auth-msg" id="gMsg"></div>`, "wide");
    const setAmt = (k) => { n = Math.max(1, Math.min(10, Math.round(+k) || 1)); K().ls.set("dj-amt", n); m.querySelectorAll("[data-amt]").forEach((b) => b.classList.toggle("on", +b.dataset.amt === n)); m.querySelectorAll(".amt").forEach((x) => (x.textContent = n)); };
    m.querySelectorAll("[data-amt]").forEach((b) => (b.onclick = () => { $("amtIn").value = ""; setAmt(b.dataset.amt); }));
    $("amtIn").oninput = (e) => { if (e.target.value) setAmt(e.target.value); };
    m.querySelectorAll(".dj-tabs button").forEach((b) => (b.onclick = () => { m.querySelectorAll(".dj-tabs button").forEach((x) => x.classList.toggle("on", x === b)); m.querySelectorAll(".dj-sks").forEach((p) => (p.hidden = p.dataset.p !== b.dataset.t)); }));
    if ($("avDel")) $("avDel").onclick = async (e) => {
      if (!confirm("Xoá ảnh đại diện của " + one.name + "? Em ấy sẽ quay về gấu trúc đỏ mặc định.")) return;
      const b = e.currentTarget; b.disabled = true;
      try { await K().api("setAvatar", { code: one.code, avatar: "" }); one.avatar = ""; close(); done([]); }
      catch (err) { b.disabled = false; const el = $("gMsg"); el.className = "auth-msg err"; el.textContent = srvMsg(err); }
    };
    m.querySelectorAll(".dj-sk").forEach((b) => (b.onclick = async () => {
      m.querySelectorAll(".dj-sk").forEach((x) => (x.disabled = true)); b.classList.add("busy");
      const v = +b.dataset.sign * n;
      try {
        const j = await K().api("givePoints", { codes: list.map((x) => x.code), skill: b.dataset.sk, value: v });
        close(); ding(v > 0);
        toast(`${one ? `<span class="dj-av sm">${monster(one.avatar, one.code)}</span>` : "<span class='big'>👥</span>"}<div><b>${v > 0 ? "+" + v : "−" + -v} ⭐ ${esc(b.dataset.sk)}</b><small>${one ? esc(one.name) : list.length + " em"}</small></div>`, v > 0);
        done(j.points || []);
      } catch (e) { m.querySelectorAll(".dj-sk").forEach((x) => (x.disabled = false)); b.classList.remove("busy"); const el = $("gMsg"); el.className = "auth-msg err"; el.textContent = srvMsg(e); }
    }));
  }

  /* ================= bảng tin lớp ================= */
  async function compress(file) {
    const url = URL.createObjectURL(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    URL.revokeObjectURL(url);
    const cv = document.createElement("canvas"), cx = cv.getContext("2d");
    for (const max of [900, 720, 560, 440, 340]) {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
      for (const q of [0.72, 0.58, 0.45]) { const d = cv.toDataURL("image/jpeg", q); if (d.length < 46000) return d; }
    }
    return null;
  }
  const storyCard = (st, canDel) => `<article class="card dj-post"><header><span class="dj-tav">${esc((st.by || "?").trim().split(/\s+/).pop().charAt(0))}</span><div><b>${esc(st.by || "Giáo viên")}</b><small>${esc(fmtAt(st.at))}</small></div>${canDel ? `<button class="btn sm danger" data-sdel="${esc(st.id)}">Xoá</button>` : ""}</header>
      ${st.text ? `<p>${esc(st.text).replace(/\n/g, "<br>").replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')}</p>` : ""}${st.img ? `<img src="${st.img}" alt="Ảnh hoạt động lớp" loading="lazy">` : ""}</article>`;

  async function story(box, cl, teacher) {
    box.innerHTML = `${teacher ? `<form class="card dj-compose" id="sForm"><textarea id="sText" rows="3" maxlength="2000" placeholder="Chia sẻ với cả lớp: thông báo, bài tập, khoảnh khắc trên lớp…"></textarea>
        <div class="dj-cbar"><label class="btn">📷 Thêm ảnh<input type="file" accept="image/*" id="sImg" hidden></label><span id="sPrev" class="dj-prev"></span><span class="sp"></span><button class="btn primary" id="sGo">Đăng lên bảng tin</button></div><div class="auth-msg" id="sMsg"></div></form>` : ""}
      <div id="sList"><div class="card empty">Đang tải bảng tin…</div></div>`;
    let img = "";
    const list = $("sList");
    const drawList = (arr) => {
      list.innerHTML = arr.length ? arr.map((x) => storyCard(x, teacher)).join("") : `<div class="card empty">${teacher ? "Chưa có bài đăng nào. Đăng thông báo hoặc ảnh hoạt động đầu tiên cho lớp nhé!" : "Thầy cô chưa đăng gì lên bảng tin lớp."}</div>`;
      list.querySelectorAll("[data-sdel]").forEach((b) => (b.onclick = async () => {
        if (!confirm("Xoá bài đăng này?")) return;
        b.disabled = true;
        try { await K().api("deleteStory", { sid: b.dataset.sdel }); arr = arr.filter((x) => x.id !== b.dataset.sdel); drawList(arr); } catch (e) { b.disabled = false; alert(srvMsg(e)); }
      }));
      return arr;
    };
    let items = [];
    try { items = drawList((await K().api("stories", { id: cl && cl.id })).stories || []); } catch (e) { list.innerHTML = `<div class="card empty">${esc(srvMsg(e))}</div>`; }
    if (!teacher) return;
    $("sImg").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      $("sPrev").textContent = "Đang nén ảnh…";
      try { img = (await compress(f)) || ""; } catch (err) { img = ""; }
      $("sPrev").innerHTML = img ? `<img src="${img}" alt=""><button type="button" class="btn sm" id="sNoImg">Bỏ ảnh</button>` : "Không đọc được ảnh này.";
      if ($("sNoImg")) $("sNoImg").onclick = () => { img = ""; $("sPrev").innerHTML = ""; $("sImg").value = ""; };
    };
    $("sForm").onsubmit = async (e) => {
      e.preventDefault();
      const text = $("sText").value.trim(), m = $("sMsg");
      if (!text && !img) { m.className = "auth-msg err"; m.textContent = "Nhập nội dung hoặc chọn ảnh."; return; }
      $("sGo").disabled = true; $("sGo").textContent = "Đang đăng…";
      try {
        const j = await K().api("postStory", { id: cl.id, text, img });
        items = drawList([j.story].concat(items)); $("sText").value = ""; img = ""; $("sPrev").innerHTML = ""; $("sImg").value = "";
        m.className = "auth-msg ok"; m.textContent = "Đã đăng ✓ – học sinh trong lớp sẽ thấy trên trang của em.";
      } catch (err) { m.className = "auth-msg err"; m.textContent = srvMsg(err); }
      $("sGo").disabled = false; $("sGo").textContent = "Đăng lên bảng tin";
    };
  }

  /* ================= bộ công cụ trên lớp ================= */
  let timerT = null, noise = null;
  function stopTools() { clearInterval(timerT); timerT = null; if (noise) { try { noise.stream.getTracks().forEach((t) => t.stop()); noise.ctx.close(); } catch (e) {} cancelAnimationFrame(noise.raf); noise = null; } }
  window.addEventListener("hashchange", () => { stopTools(); close(); });

  function tools(box, cl, sts) {
    const T = [["timer", "⏱️", "Bấm giờ"], ["random", "🎲", "Gọi ngẫu nhiên"], ["groups", "👥", "Chia nhóm"], ["noise", "🔊", "Đo tiếng ồn"]];
    let cur = K().ls.get("dj-tool", "timer");
    const draw = () => {
      stopTools();
      box.innerHTML = `<div class="dj-tools">${T.map(([k, ic, l]) => `<button class="dj-tool ${k === cur ? "on" : ""}" data-tool="${k}"><span>${ic}</span>${l}</button>`).join("")}<span class="sp"></span><button class="btn" id="tFull">⛶ Toàn màn hình</button></div><div class="card dj-stage" id="tStage"></div>`;
      box.querySelectorAll("[data-tool]").forEach((b) => (b.onclick = () => { cur = b.dataset.tool; K().ls.set("dj-tool", cur); draw(); }));
      $("tFull").onclick = () => { const st = $("tStage"); (st.requestFullscreen || st.webkitRequestFullscreen || (() => {})).call(st); };
      ({ timer, random, groups, noiseMeter })[cur === "noise" ? "noiseMeter" : cur]($("tStage"), sts);
    };
    draw();
  }

  function timer(st) {
    let left = K().ls.get("dj-timer", 300), run = false, endAt = 0;
    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    st.innerHTML = `<div class="tm-presets">${[1, 2, 3, 5, 10, 15].map((m) => `<button class="btn" data-m="${m}">${m} phút</button>`).join("")}<span class="tm-adj"><button class="btn" data-add="-30">−30s</button><button class="btn" data-add="30">+30s</button></span></div>
      <div class="tm-big" id="tmBig">${fmt(left)}</div><div class="tm-bar"><i id="tmBar" style="width:100%"></i></div>
      <div class="btn-row" style="justify-content:center"><button class="btn primary big" id="tmGo">▶ Bắt đầu</button><button class="btn big" id="tmReset">↺ Đặt lại</button></div>`;
    let full = left;
    const show = () => { $("tmBig").textContent = fmt(Math.max(0, left)); $("tmBar").style.width = (full ? (left / full) * 100 : 0) + "%"; $("tmBig").classList.toggle("warn", left <= 10 && left > 0); $("tmBig").classList.toggle("done", left <= 0); };
    const stop = () => { run = false; clearInterval(timerT); $("tmGo").textContent = "▶ Tiếp tục"; };
    const set = (s) => { stop(); left = full = Math.max(5, s); K().ls.set("dj-timer", left); $("tmGo").textContent = "▶ Bắt đầu"; show(); };
    st.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => set(+b.dataset.m * 60)));
    st.querySelectorAll("[data-add]").forEach((b) => (b.onclick = () => { left = Math.max(5, left + +b.dataset.add); full = Math.max(full, left); if (!run) K().ls.set("dj-timer", left); show(); }));
    $("tmReset").onclick = () => set(K().ls.get("dj-timer", 300));
    $("tmGo").onclick = () => {
      if (run) return stop();
      if (left <= 0) set(full);
      run = true; endAt = Date.now() + left * 1000; $("tmGo").textContent = "⏸ Tạm dừng";
      timerT = setInterval(() => { left = Math.round((endAt - Date.now()) / 1000); show(); if (left <= 0) { stop(); $("tmGo").textContent = "▶ Bắt đầu"; ding(true); setTimeout(() => ding(true), 400); setTimeout(() => ding(true), 800); } }, 250);
    };
    show();
  }

  function random(st, sts) {
    let pool = sts.slice(), noRepeat = true;
    st.innerHTML = `<div class="rd-wrap"><div class="rd-card" id="rdCard"><span class="dj-av xl"><span class="whole-ic">🎲</span></span><b>Sẵn sàng!</b></div>
      <div class="btn-row" style="justify-content:center"><button class="btn primary big" id="rdGo">🎲 Gọi tên</button></div>
      <label class="rd-opt"><input type="checkbox" id="rdNo" checked> Không gọi lại em đã được gọi <span class="muted" id="rdLeft"></span></label></div>`;
    const left = () => ($("rdLeft").textContent = `(còn ${pool.length}/${sts.length} em)`);
    $("rdNo").onchange = (e) => { noRepeat = e.target.checked; pool = sts.slice(); left(); };
    left();
    $("rdGo").onclick = () => {
      if (!sts.length) return;
      if (!pool.length) pool = sts.slice();
      const btn = $("rdGo"); btn.disabled = true;
      let n = 0; const spins = 16;
      const tick = () => {
        const x = pool[Math.floor(Math.random() * pool.length)];
        $("rdCard").innerHTML = `<span class="dj-av xl">${monster(x.avatar, x.code)}</span><b>${esc(x.name)}</b>`;
        if (++n < spins) return setTimeout(tick, 50 + n * 12);
        $("rdCard").classList.remove("pop"); void $("rdCard").offsetWidth; $("rdCard").classList.add("pop"); ding(true);
        if (noRepeat) pool = pool.filter((y) => y !== x);
        btn.disabled = false; left();
      };
      tick();
    };
  }

  function groups(st, sts) {
    let n = K().ls.get("dj-groups", 4), mode = "count";
    const COL = ["#ff7a59", "#3fbf7f", "#5b7cfa", "#f5b301", "#a462f0", "#18a9c2", "#ff4f86", "#7cb342", "#ff8f1f", "#6c63ff"];
    st.innerHTML = `<div class="gp-ctl"><label>Chia thành <select id="gpMode"><option value="count">số nhóm</option><option value="size">nhóm có số em</option></select></label>
      <button class="btn" id="gpMinus">−</button><b id="gpN">${n}</b><button class="btn" id="gpPlus">+</button><span class="sp"></span><button class="btn primary" id="gpGo">🔀 Chia nhóm</button></div><div class="gp-grid" id="gpOut"><p class="muted">Bấm “Chia nhóm” để xếp ngẫu nhiên.</p></div>`;
    const upd = () => ($("gpN").textContent = n);
    $("gpMode").onchange = (e) => (mode = e.target.value);
    $("gpMinus").onclick = () => { n = Math.max(2, n - 1); upd(); };
    $("gpPlus").onclick = () => { n = Math.min(12, n + 1); upd(); };
    $("gpGo").onclick = () => {
      K().ls.set("dj-groups", n);
      const a = sts.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      const g = Math.max(1, mode === "count" ? Math.min(n, a.length) : Math.ceil(a.length / n));
      const out = Array.from({ length: g }, () => []); a.forEach((x, i) => out[i % g].push(x));
      $("gpOut").innerHTML = out.map((grp, i) => `<div class="gp-card" style="--gc:${COL[i % COL.length]}"><h3>Nhóm ${i + 1}</h3>${grp.map((x) => `<div class="gp-m"><span class="dj-av sm">${monster(x.avatar, x.code)}</span>${esc(x.name.split(" ").slice(-2).join(" "))}</div>`).join("")}</div>`).join("");
      ding(true);
    };
  }

  function noiseMeter(st) {
    let limit = K().ls.get("dj-noise", 60);
    st.innerHTML = `<div class="nz-face" id="nzFace">🤫</div><div class="nz-bar"><i id="nzLvl"></i><span id="nzLim" style="left:${limit}%"></span></div>
      <div class="nz-ctl"><label>Mức cho phép <input type="range" min="15" max="95" value="${limit}" id="nzRange"></label><span class="sp"></span><button class="btn primary big" id="nzGo">🎙️ Bật micro</button></div>
      <p class="muted" style="font-size:13px;text-align:center">Trình duyệt sẽ hỏi quyền dùng micro. Âm thanh chỉ được đo trên máy này, không ghi âm, không gửi đi đâu.</p>`;
    $("nzRange").oninput = (e) => { limit = +e.target.value; K().ls.set("dj-noise", limit); $("nzLim").style.left = limit + "%"; };
    $("nzGo").onclick = async () => {
      if (noise) { stopTools(); $("nzGo").textContent = "🎙️ Bật micro"; return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const ctx = new (window.AudioContext || window.webkitAudioContext)(), an = ctx.createAnalyser(); an.fftSize = 512;
        ctx.createMediaStreamSource(stream).connect(an);
        const buf = new Uint8Array(an.fftSize); let smooth = 0;
        noise = { stream, ctx, raf: 0 };
        $("nzGo").textContent = "⏹ Tắt micro";
        const loop = () => {
          an.getByteTimeDomainData(buf); let sum = 0; for (const v of buf) sum += (v - 128) ** 2;
          const lvl = Math.min(100, Math.sqrt(sum / buf.length) * 3.2); smooth = smooth * 0.85 + lvl * 0.15;
          const el = $("nzLvl"); if (!el) return stopTools();
          el.style.width = smooth + "%"; el.className = smooth > limit ? "hot" : smooth > limit * 0.7 ? "warm" : "";
          $("nzFace").textContent = smooth > limit ? "🙉" : smooth > limit * 0.7 ? "😬" : smooth > 8 ? "🙂" : "🤫";
          noise.raf = requestAnimationFrame(loop);
        };
        loop();
      } catch (e) { $("nzFace").textContent = "🚫"; alert("Không bật được micro. Hãy cho phép trình duyệt dùng micro rồi thử lại."); }
    };
  }

  /* ================= báo cáo ================= */
  const PERIODS = [["week", "Tuần này"], ["lastweek", "Tuần trước"], ["month", "Tháng này"], ["all", "Tất cả"]];
  function range(p) {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    const mon = new Date(d); mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const iso = (x) => K().isoDay(x);
    if (p === "week") return [iso(mon), "9999"];
    if (p === "lastweek") { const a = new Date(mon); a.setDate(a.getDate() - 7); return [iso(a), iso(mon)]; }
    if (p === "month") return [iso(new Date(d.getFullYear(), d.getMonth(), 1)), "9999"];
    return ["0000", "9999"];
  }
  const inRange = (pts, p) => { const [a, b] = range(p); return pts.filter((x) => { const day = String(x.at).slice(0, 10); return day >= a && day < b; }); };
  const donut = (t, size) => `<div class="dj-donut" style="--p:${t.pct == null ? 0 : t.pct};--s:${size || 150}px"><div><b>${t.pct == null ? "—" : t.pct + "%"}</b><small>tích cực</small></div></div>`;
  function skillBars(pts) {
    const by = {}; pts.forEach((p) => { const k = p.skill; by[k] = by[k] || { pos: 0, neg: 0 }; p.v > 0 ? (by[k].pos += p.v) : (by[k].neg -= p.v); });
    const arr = Object.entries(by).map(([k, v]) => [k, v.pos || -v.neg]).sort((a, b) => b[1] - a[1]);
    const mx = Math.max(1, ...arr.map((x) => Math.abs(x[1])));
    return arr.length ? `<div class="dj-skbars">${arr.map(([k, v]) => `<div class="row"><span class="ic">${skIcon(k)}</span><span class="nm">${esc(k)}</span><span class="tr"><i class="${v < 0 ? "neg" : ""}" style="width:${(Math.abs(v) / mx) * 100}%"></i></span><b class="${v < 0 ? "neg" : ""}">${v > 0 ? "+" + v : v}</b></div>`).join("")}</div>` : `<p class="muted">Chưa có điểm trong khoảng này.</p>`;
  }
  function weeks(pts) {
    const out = []; const d = new Date(); d.setHours(0, 0, 0, 0); const mon = new Date(d); mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    for (let i = 7; i >= 0; i--) { const a = new Date(mon); a.setDate(a.getDate() - 7 * i); const b = new Date(a); b.setDate(b.getDate() + 7); const A_ = K().isoDay(a), B_ = K().isoDay(b); out.push([`${a.getDate()}/${a.getMonth() + 1}`, tally(pts.filter((x) => { const day = String(x.at).slice(0, 10); return day >= A_ && day < B_; }))]); }
    const mx = Math.max(1, ...out.map(([, t]) => t.pos + t.neg));
    return `<div class="dj-weeks">${out.map(([l, t]) => `<div class="wk" title="${l}: +${t.pos} / −${t.neg}"><div class="col"><i class="neg" style="height:${(t.neg / mx) * 100}%"></i><i class="pos" style="height:${(t.pos / mx) * 100}%"></i></div><small>${l}</small></div>`).join("")}</div>`;
  }

  function report(box, cl, sts, points) {
    let per = K().ls.get("dj-period", "week");
    const mine = points.filter((p) => sts.some((x) => x.code === p.code));
    const draw = (focus) => {
      const pts = inRange(mine, per), t = tally(pts);
      const rows = sts.map((x) => ({ x, t: tally(pts.filter((p) => p.code === x.code)) })).sort((a, b) => b.t.pos - b.t.neg - (a.t.pos - a.t.neg));
      box.innerHTML = `<div class="dj-periods">${PERIODS.map(([k, l]) => `<button class="${k === per ? "on" : ""}" data-per="${k}">${l}</button>`).join("")}</div>
        <div class="grid g2 dj-rep"><div class="card"><h3>Cả lớp</h3><div class="dj-sum">${donut(t)}<div><div class="big pos">+${t.pos}</div><small>sao tích cực</small><div class="big neg">−${t.neg}</div><small>cần cố gắng</small></div></div></div>
          <div class="card"><h3>Theo kỹ năng</h3>${skillBars(pts)}</div></div>
        <div class="card" style="margin-top:14px"><h3>8 tuần gần đây</h3>${weeks(mine)}<p class="muted" style="font-size:12.5px;margin:6px 0 0">Cột xanh: điểm tích cực · cột đỏ: cần cố gắng.</p></div>
        <h2>Từng học sinh</h2>
        <div class="table-wrap"><table class="stack dj-table"><thead><tr><th>Học sinh</th><th>Tích cực</th><th>Cần cố gắng</th><th>Tỉ lệ tích cực</th></tr></thead><tbody>${rows.map(({ x, t: s }) => `<tr class="row-link" data-code="${esc(x.code)}"><td><span class="dj-who"><span class="dj-av sm">${monster(x.avatar, x.code)}</span><b>${esc(x.name)}</b></span></td><td data-l="Tích cực" class="pos">${s.pos ? "+" + s.pos : "0"}</td><td data-l="Cần cố gắng" class="neg">${s.neg ? "−" + s.neg : "0"}</td><td data-l="Tỉ lệ">${s.pct == null ? `<span class="muted">—</span>` : `${s.pct}% <div class="progress sm ${s.pct < 60 ? "low" : ""}"><i style="width:${s.pct}%"></i></div>`}</td></tr>`).join("")}</tbody></table></div>
        <div id="repOne"></div>`;
      box.querySelectorAll("[data-per]").forEach((b) => (b.onclick = () => { per = b.dataset.per; K().ls.set("dj-period", per); draw(); }));
      box.querySelectorAll("tr[data-code]").forEach((tr) => (tr.onclick = () => one(sts.find((x) => x.code === tr.dataset.code))));
      if (focus) one(focus);
    };
    const one = (x) => {
      const pts = inRange(mine.filter((p) => p.code === x.code), per), t = tally(pts);
      $("repOne").innerHTML = `<h2 class="dj-who"><span class="dj-av sm">${monster(x.avatar, x.code)}</span>${esc(x.name)}</h2><div class="grid g2"><div class="card"><div class="dj-sum">${donut(t, 120)}<div><div class="big pos">+${t.pos}</div><div class="big neg">−${t.neg}</div></div></div>${skillBars(pts)}</div>
        <div class="card"><h3>Nhận xét gần đây</h3>${feed(pts)}</div></div>`;
      $("repOne").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    draw();
  }
  const feed = (pts) => (pts.length ? `<ul class="dj-feed">${pts.slice().sort((a, b) => (b.at > a.at ? 1 : -1)).slice(0, 30).map((p) => `<li class="${p.v > 0 ? "pos" : "neg"}"><span class="ic">${skIcon(p.skill)}</span><b>${p.v > 0 ? "+" + p.v : "−" + -p.v}</b><span>${esc(p.skill)}</span><small>${esc(fmtAt(p.at))}</small></li>`).join("")}</ul>` : `<p class="muted">Chưa có nhận xét.</p>`);

  /* ================= HỌC SINH: đầu trang + điểm + bảng tin ================= */
  function studentHead(s, cls, extraHtml) {
    const pts = s.points || [];
    return `<div class="dj-me"><button class="dj-me-av" id="meAv" title="Đổi avatar">${monster(s.avatar, s.code)}<i>✏️</i></button>
      <div class="dj-me-t"><span class="eyebrow">${cls ? "Lớp " + esc(cls.name) : "Học sinh"}</span><h1>${esc(s.name)}</h1><div class="dj-me-chips"><span class="dj-pts big ${total(pts) < 0 ? "neg" : ""}" id="mePts">${total(pts)}</span><span>sao lớp học</span>${extraHtml || ""}</div></div></div>`;
  }
  function studentPoints(box, s) {
    let per = K().ls.get("dj-period-hs", "all");
    const draw = () => {
      const all = s.points || [], pts = inRange(all, per), t = tally(pts);
      box.innerHTML = `<div class="dj-periods">${PERIODS.map(([k, l]) => `<button class="${k === per ? "on" : ""}" data-per="${k}">${l}</button>`).join("")}</div>
        <div class="grid g2 dj-rep"><div class="card"><div class="dj-sum">${donut(t)}<div><div class="big pos">+${t.pos}</div><small>sao tích cực</small><div class="big neg">−${t.neg}</div><small>cần cố gắng</small></div></div>${skillBars(pts)}</div>
          <div class="card"><h3>Thầy cô nhận xét</h3>${feed(pts)}</div></div>
        <div class="card" style="margin-top:14px"><h3>8 tuần gần đây</h3>${weeks(all)}</div>`;
      box.querySelectorAll("[data-per]").forEach((b) => (b.onclick = () => { per = b.dataset.per; K().ls.set("dj-period-hs", per); draw(); }));
    };
    draw();
  }
  /* Thông báo điểm mới kể từ lần xem trước */
  function freshPoints(s) {
    const pts = s.points || [], seen = new Set(K().ls.get("dj-seen", []) || []);
    const fresh = pts.filter((p) => !seen.has(p.id));
    K().ls.set("dj-seen", pts.map((p) => p.id).slice(0, 400));
    if (!fresh.length || !seen.size) return;
    const t = tally(fresh);
    setTimeout(() => { ding(t.pos >= t.neg); toast(`<span class="dj-av sm">${monster(s.avatar, s.code)}</span><div><b>${t.pos ? "+" + t.pos + " sao" : ""}${t.pos && t.neg ? " · " : ""}${t.neg ? "−" + t.neg + " cần cố gắng" : ""}</b><small>${esc(fresh.slice(0, 3).map((p) => p.skill).join(", "))}</small></div>`, t.pos >= t.neg); }, 600);
  }

  /* ================= THÔNG BÁO (học sinh): bài đã được thầy cô chấm / nhận xét ================= */
  let notiCache = null, notiAt = 0;
  const nowS = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${K().isoDay(d)} ${p(d.getHours())}:${p(d.getMinutes())}`; };
  const relLater = (a) => !!(a && a.time && a.rel && a.rel > nowS());
  async function notiLoad(force) {
    if (!force && notiCache && Date.now() - notiAt < 60000) return notiCache;
    const j = await K().api("assignments");
    const A = {}; (j.assignments || []).forEach((a) => (A[a.id] = a));
    const graded = (j.submissions || []).filter((x) => (x.score || x.comment) && x.graded && A[x.aid]).map((x) => ({ t: "g", at: x.graded, sub: x, a: A[x.aid] }));
    // bài mới được giao (đã đến giờ giao) trong 14 ngày gần đây
    const lim = K().isoDay(new Date(Date.now() - 14 * 864e5)), now = nowS();
    const fresh = (j.assignments || []).filter((a) => a.rel && a.rel <= now && a.rel.slice(0, 10) >= lim).map((a) => ({ t: "n", at: a.rel, a, sub: (j.submissions || []).find((x) => x.aid === a.id) || null }));
    const returned = (j.submissions || []).filter((x) => x.ret && x.retAt && A[x.aid]).map((x) => ({ t: "r", at: x.retAt, sub: x, a: A[x.aid] }));
    const ai = (j.web || []).filter((w) => w.aiAt && A[w.aid]).map((w) => ({ t: "ai", at: w.aiAt, a: A[w.aid], w, sub: (j.submissions || []).find((x) => x.aid === w.aid) || null }));
    const items = graded.filter((g) => !g.sub.ret).concat(fresh, returned, ai).sort((p, q) => (q.at > p.at ? 1 : q.at < p.at ? -1 : 0));
    notiCache = { items, web: j.web || [] }; notiAt = Date.now(); return notiCache;
  }
  const notiSeen = () => { let v = K().ls.get("dj-noti-seen", "") || ""; if (!v) { v = K().isoDay(new Date(Date.now() - 3 * 864e5)) + " 00:00"; K().ls.set("dj-noti-seen", v); } return v; };
  const notiUnread = (d) => d.items.filter((x) => x.at > notiSeen()).length;
  setInterval(() => { notiAt = 0; bell(); }, 120000);
  /* hàng chờ AI chấm Shadowing: trang nào đang mở cũng góp sức chấm dần (tối đa 1 lần / 90 giây mỗi máy) */
  async function aiTick() {
    const s = K().session && K().session(); if (!s || !K().API) return;
    const last = +(K().ls.get("ai-tick", 0) || 0); if (Date.now() - last < 90000) return;
    K().ls.set("ai-tick", Date.now());
    try { const r = await K().api("aiTick"); if (r && r.done) { notiAt = 0; bell(); } } catch (e) {}
  }
  setTimeout(aiTick, 4000); setInterval(aiTick, 100000);
  async function bell() {
    const b = document.getElementById("bellBtn"), n = document.getElementById("bellN"); if (!b) return;
    const s = K().session && K().session();
    if (!s || s.role !== "hs" || !K().API) { b.hidden = true; return; }
    b.hidden = false;
    try { const d = await notiLoad(); const c = notiUnread(d); n.hidden = !c; n.textContent = c > 9 ? "9+" : c; document.querySelectorAll("[data-noti-n]").forEach((e) => { e.hidden = !c; e.textContent = c; }); } catch (e) {}
  }
  async function notices(box) {
    box.innerHTML = `<div class="card empty">Đang tải thông báo…</div>`;
    let d; try { d = await notiLoad(true); } catch (e) { box.innerHTML = `<div class="card empty">${esc(srvMsg(e))}</div>`; return; }
    const seen = notiSeen();
    const card = (x, i) => {
      const nw = x.at > seen, a = x.a, ttl = esc(a.title || a.link || "Bài tập");
      if (x.t === "ai") return `<div class="card nt-card ${nw ? "new" : ""}"><div class="nt-ic">🤖</div><div class="nt-main"><div class="nt-top">${nw ? `<span class="nt-new">Mới</span>` : ""}<b>AI đã chấm bài: ${ttl}</b><small class="muted">${esc(ago(x.at))}</small></div>
          <div class="nt-score">Điểm: <b>${x.w.pct}%</b> · đạt ${x.w.ok}/${x.w.n} đoạn</div><button class="btn sm" data-nt="${i}">Xem lại bài em nộp</button></div></div>`;
      if (x.t === "n") return `<div class="card nt-card nt-asg ${nw ? "new" : ""}"><div class="nt-ic">📋</div><div class="nt-main"><div class="nt-top">${nw ? `<span class="nt-new">Mới</span>` : ""}<b>Thầy cô giao bài mới: ${ttl}</b><small class="muted">${esc(ago(x.at))}</small></div>
          <div>⏳ Hạn nộp: <b>${esc(dayLbl(a.due))}</b> (trước 23:59)</div>${a.note ? `<div class="nt-cmt as-guide">📌 ${noteHtml(a.note)}</div>` : ""}
          ${x.sub ? `<span class="muted">✅ Em đã nộp bài này</span>` : `<button class="btn sm primary" data-nt="${i}">Làm bài ngay</button>`}</div></div>`;
      if (x.t === "r") return `<div class="card nt-card nt-ret ${nw ? "new" : ""}"><div class="nt-ic">↩️</div><div class="nt-main"><div class="nt-top">${nw ? `<span class="nt-new">Mới</span>` : ""}<b>Thầy cô trả bài: ${ttl}</b><small class="muted">${esc(ago(x.at))}</small></div>
          <div class="nt-cmt">💬 ${esc(x.sub.ret)}</div>
          <button class="btn sm primary" data-nt="${i}">Làm lại & nộp lại</button></div></div>`;
      return `<div class="card nt-card ${nw ? "new" : ""}"><div class="nt-ic">🏅</div><div class="nt-main"><div class="nt-top">${nw ? `<span class="nt-new">Mới</span>` : ""}<b>Thầy cô đã chấm bài: ${ttl}</b><small class="muted">${esc(ago(x.at))}</small></div>
          ${x.sub.score ? `<div class="nt-score">Điểm: <b>${esc(x.sub.score)}</b></div>` : ""}
          ${x.sub.comment ? `<div class="nt-cmt">💬 ${esc(x.sub.comment)}</div>` : ""}
          <button class="btn sm" data-nt="${i}">Xem lại bài em nộp</button></div></div>`;
    };
    box.innerHTML = `<h2 style="margin-top:6px">🔔 Thông báo</h2>` + (d.items.length ? `<div class="nt-list">${d.items.map(card).join("")}</div>`
      : `<div class="card empty">Chưa có thông báo nào. Khi thầy cô giao bài mới hoặc chấm bài em nộp, thông báo sẽ hiện ở đây.</div>`);
    box.querySelectorAll("[data-nt]").forEach((b) => (b.onclick = () => { const x = d.items[+b.dataset.nt]; submitModal(x.a, x.sub, d.web.filter((w) => w.aid === x.a.id), () => { notiAt = 0; notices(box); }); }));
    if (d.items.length && d.items[0].at > seen) K().ls.set("dj-noti-seen", d.items[0].at);
    setTimeout(bell, 50);
  }

  /* ================= VIỆC CẦN LÀM (học sinh) + GIAO BÀI (giáo viên) ================= */
  const WD = ["CN", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  const dOf = (iso) => new Date(String(iso).slice(0, 10) + "T00:00:00");
  const dayLbl = (iso) => { const d = dOf(iso); return `${WD[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}${d.getFullYear() !== new Date().getFullYear() ? "." + d.getFullYear() : ""}`; };
  const addDays = (iso, n) => { const d = dOf(iso); d.setDate(d.getDate() + n); return K().isoDay(d); };
  const linkOk = (u) => /^https?:\/\//.test(u || "");
  // Hướng dẫn của thầy cô: giữ xuống dòng, link bấm được
  const noteHtml = (t) => esc(t).replace(/(https?:\/\/[^\s<]+?)([).,;!?]*)(?=\s|$|<)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>$2').replace(/\n/g, "<br>");

  /* Bài về nhà theo lộ trình (tick trên máy, tự đồng bộ). */
  function curriculumItems(cls) {
    const app = window.IVY_APP; if (!app || !cls) return [];
    const c = app.C[cls.course];
    if (!c || c.status !== "ready" || !c.sessions || !cls.start || !(cls.days || []).length) return [];
    const dates = app.schedule(c, { start: cls.start, days: cls.days , plan: cls.plan }); if (!dates) return [];
    const iso = dates.map((d) => K().isoDay(d));
    const done = ((K().ls.get("ivy-hw-v2-" + c.id, {}) || {}).done) || {};
    const out = [];
    c.sessions.forEach((ss, i) => {
      if (app.has(ss.before)) out.push({ kind: "lt", key: ss.session_id + ":before", date: i ? iso[i - 1] : addDays(iso[i], -2), due: iso[i], title: `Chuẩn bị buổi ${ss.session_no}`, text: ss.before, focus: ss.focus, done: !!done[ss.session_id + ":before"], course: c.id });
      if (app.has(ss.after)) out.push({ kind: "lt", key: ss.session_id + ":after", date: iso[i], due: iso[i + 1] || addDays(iso[i], 3), title: `Bài về nhà buổi ${ss.session_no}`, text: ss.after, focus: ss.focus, done: !!done[ss.session_id + ":after"], course: c.id });
    });
    return out;
  }
  function tickCurriculum(course, key, on) {
    const k = "ivy-hw-v2-" + course, cfg = K().ls.get(k, null) || { cls: "", start: "", days: [], done: {} };
    cfg.done = cfg.done || {}; if (on) cfg.done[key] = true; else delete cfg.done[key];
    K().ls.set(k, cfg); K().soon();
  }

  /* ---------- dạng bài nộp (giáo viên chọn) + hình minh hoạ ---------- */
  const KIND = {
    anh: { l: "Ảnh bài làm", s: "Chụp hoặc chọn nhiều ảnh", c: "#13a35a" },
    video: { l: "Video", s: "Quay hoặc chọn video", c: "#ff6a3d" },
    audio: { l: "Ghi âm", s: "Bấm ghi âm rồi nói", c: "#7a3ff0" },
    viet: { l: "Viết câu trả lời", s: "Gõ bài làm vào ô", c: "#3b5bdb" },
    xong: { l: "Làm trên web", s: "Làm xong bấm Nộp", c: "#e8a200" },
  };
  const KIND_ORDER = ["anh", "video", "audio", "viet", "xong"];
  function art(k) {
    const A = {
      anh: `<rect x="14" y="16" width="44" height="36" rx="5" fill="#c9f0da" transform="rotate(-10 36 34)"/><rect x="20" y="20" width="46" height="38" rx="5" fill="#fff" stroke="#13a35a" stroke-width="3"/><circle cx="33" cy="31" r="4.5" fill="#ffc83d"/><path d="M23 54L36 39L45 48L51 42L63 54Z" fill="#3fbf7f"/><circle cx="60" cy="58" r="13" fill="#13a35a"/><rect x="52" y="53" width="16" height="11" rx="2.5" fill="#fff"/><circle cx="60" cy="58.5" r="3.2" fill="#13a35a"/><rect x="56" y="50.5" width="6" height="3" rx="1" fill="#fff"/>`,
      video: `<rect x="10" y="20" width="46" height="36" rx="7" fill="#ff6a3d"/><path d="M56 32L70 24V52L56 44Z" fill="#ff9c7a"/><path d="M27 29L41 38L27 47Z" fill="#fff"/><circle cx="62" cy="62" r="9" fill="#fff"/><circle cx="62" cy="62" r="5" fill="#e5484d"/>`,
      audio: `<rect x="30" y="10" width="20" height="36" rx="10" fill="#7a3ff0"/><rect x="34" y="16" width="5" height="16" rx="2.5" fill="#fff" opacity=".5"/><path d="M22 36Q22 56 40 56Q58 56 58 36" stroke="#7a3ff0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M40 56V68M30 68H50" stroke="#7a3ff0" stroke-width="4" stroke-linecap="round"/><path d="M10 26Q6 34 10 42M66 26Q70 34 66 42" stroke="#b896ff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      viet: `<rect x="14" y="10" width="40" height="56" rx="5" fill="#fff" stroke="#3b5bdb" stroke-width="3"/><path d="M22 24H46M22 33H46M22 42H40M22 51H36" stroke="#a5b4fc" stroke-width="3" stroke-linecap="round"/><path d="M50 62L66 30L72 33L56 65L49 68Z" fill="#ffc83d" stroke="#e8a200" stroke-width="2"/><path d="M49 68L51 61L56 65Z" fill="#3b2a1a"/>`,
      xong: `<circle cx="40" cy="40" r="28" fill="#ffe08a"/><circle cx="40" cy="40" r="20" fill="#f5b301"/><path d="M30 40L37 47L51 32" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 12L68 18L74 20L68 22L66 28L64 22L58 20L64 18Z" fill="#ffc83d"/><path d="M14 58L15.5 62L19.5 63.5L15.5 65L14 69L12.5 65L8.5 63.5L12.5 62Z" fill="#ffc83d"/>`,
    };
    return `<svg viewBox="0 0 80 80" class="kart" aria-hidden="true">${A[k] || A.anh}</svg>`;
  }
  const kindsOf = (a) => (a && a.types && a.types.length ? a.types : ["anh"]).filter((k) => KIND[k]);
  const driveThumb = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w || 600}`;
  /* điểm thầy cô chấm: thang 10 ("8.5/10" hoặc "8.5") → số để hiện trong ô */
  const ten = (v) => { const m = String(v || "").trim().match(/^(\d+(?:[.,]\d+)?)(?:\s*\/\s*10)?$/); return m && +m[1].replace(",", ".") <= 10 ? String(+m[1].replace(",", ".")) : ""; };
  const driveView = (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
  /* Ảnh hướng dẫn thầy cô đính kèm bài tập – bấm để xem to */
  const guideView = (a, small) => (a && (a.guide || []).length ? `<div class="gd-imgs ${small ? "sm" : ""}">${small ? "" : `<b class="gd-h">🖼️ Ảnh hướng dẫn của thầy cô <small class="muted">· bấm để xem to</small></b>`}${a.guide.map((f) => `<img src="${driveThumb(f.id, small ? 200 : 800)}" data-big="${driveThumb(f.id, 2000)}" alt="Ảnh hướng dẫn" loading="lazy">`).join("")}</div>` : "");
  /* giáo viên: tính điểm khối lượng cho các bài Shadowing đã nộp mà chưa có điểm (bài nộp từ bản cũ) */
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("#aiRegrade"); if (!b || b.disabled) return;
    const msg = document.getElementById("aiRgMsg"); b.disabled = true; let done = 0;
    try {
      for (let k = 0; k < 60; k++) {
        const r = await K().api("regradeShadow", { aid: b.dataset.aid });
        done += r.done; if (msg) msg.textContent = ` Đã tính lại ${done} bài${r.left ? `, còn ${r.left}…` : " ✓"}`;
        if (!r.left || !r.done) break;
      }
      if (msg) msg.textContent += " – đang tải lại…"; setTimeout(() => { document.querySelectorAll(".dj-modal, .modal").forEach((m) => m.remove()); window.dispatchEvent(new HashChangeEvent("hashchange")); }, 1200);
    } catch (err) { if (msg) msg.textContent = " " + srvMsg(err); b.disabled = false; }
  });
  document.addEventListener("click", (e) => { const im = e.target.closest(".gd-imgs img[data-big]"); if (im) { e.preventDefault(); e.stopPropagation(); lightbox(im.dataset.big); } }, true);
  const drivePrev = (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
  const ago = (at) => { const m = String(at || "").match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/); if (!m) return fmtAt(at); const d = new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]); const s = (Date.now() - d) / 1000; if (s < 60) return "vừa xong"; if (s < 3600) return Math.floor(s / 60) + " phút trước"; if (s < 86400) return Math.floor(s / 3600) + " giờ trước"; if (s < 7 * 86400) return Math.floor(s / 86400) + " ngày trước"; return fmtAt(at); };
  const mb = (n) => (n / 1048576).toFixed(n > 10485760 ? 0 : 1) + " MB";
  /* Ảnh: thu nhỏ còn ~1600px để tải nhanh */
  async function shrinkImage(file) {
    if (!/^image\/(jpeg|png|webp|heic|heif)/i.test(file.type) || file.size < 600000) return file;
    try {
      const url = URL.createObjectURL(file);
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      URL.revokeObjectURL(url);
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const cv = document.createElement("canvas"); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      const cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
      const blob = await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.82));
      return blob && blob.size < file.size ? new File([blob], (file.name || "anh").replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
    } catch (e) { return file; }
  }
  const toB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] || ""); r.onerror = rej; r.readAsDataURL(blob); });
  /* Tải 1 tệp lên Drive qua máy chủ, từng phần ~2.5 MB */
  async function uploadOne(aid, file, onProg, extra) {
    const mime = (file.type || "").split(";")[0] || "application/octet-stream";
    const st = await K().api("upStart", Object.assign({ aid, name: file.name || mime.split("/")[0], mime, size: file.size }, extra || {}));
    const CH = st.chunk || 2621440;
    for (let off = 0; off < file.size; off += CH) {
      const part = file.slice(off, Math.min(file.size, off + CH));
      let r, tries = 0;
      for (;;) { try { r = await K().api("upChunk", { uid: st.uid, start: off, data: await toB64(part) }); break; } catch (e) { if (++tries >= 3 || /hết hạn|không hợp lệ|quá lớn/.test(e.message)) throw e; await new Promise((z) => setTimeout(z, 1500 * tries)); } }
      onProg && onProg(Math.min(1, (off + part.size) / file.size));
      if (r.done) return r.file;
    }
    throw new Error("Tải lên chưa xong, em thử lại nhé.");
  }
  /* Xem bài nộp: ảnh, video, ghi âm, bài viết */
  function mediaView(sub, legacyImg) {
    const f = sub.files || [];
    const imgs = f.filter((x) => x.type === "image"), vids = f.filter((x) => x.type === "video"), auds = f.filter((x) => x.type === "audio");
    return `${imgs.length ? `<div class="mv-imgs">${imgs.map((x) => `<a href="${driveView(x.id)}" target="_blank" rel="noopener"><img src="${driveThumb(x.id, 1200)}" alt="Ảnh bài làm" loading="lazy"></a>`).join("")}</div>` : ""}
      ${legacyImg ? `<div class="mv-imgs"><img src="${legacyImg}" alt="Ảnh bài làm"></div>` : ""}
      ${vids.map((x) => `<div class="mv-frame"><iframe src="${drivePrev(x.id)}" allow="autoplay" allowfullscreen loading="lazy"></iframe><a href="${driveView(x.id)}" target="_blank" rel="noopener">↗ Mở video (nếu chưa xem được, đợi Drive xử lý vài phút)</a></div>`).join("")}
      ${auds.map((x) => `<div class="mv-frame audio"><iframe src="${drivePrev(x.id)}" loading="lazy"></iframe><a href="${driveView(x.id)}" target="_blank" rel="noopener">↗ Mở ghi âm</a></div>`).join("")}
      ${sub.text ? `<div class="mv-text">${esc(sub.text).replace(/\n/g, "<br>")}</div>` : ""}
      ${sub.note ? `<p class="mv-note">💬 ${esc(sub.note)}</p>` : ""}`;
  }
  /* Xem ảnh to, chạm để đóng */
  function lightbox(src) {
    const el = document.createElement("div"); el.className = "lbx";
    el.innerHTML = `<img src="${src}" alt="Ảnh bài làm"><button aria-label="Đóng">✕</button>`;
    el.onclick = () => el.remove(); document.body.appendChild(el);
  }
  /* Ghi âm ngay trên trình duyệt */
  function recorder(box, onBlob) {
    let rec = null, chunks = [], t0 = 0, tick = null, stream = null;
    box.innerHTML = `<button type="button" class="rec-btn" id="recGo"><span class="dot"></span><b>Bấm để ghi âm</b></button><span class="rec-time" id="recT"></span>`;
    const btn = box.querySelector("#recGo"), tm = box.querySelector("#recT");
    btn.onclick = async () => {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { tm.textContent = "Không bật được micro – hãy cho phép trình duyệt dùng micro."; return; }
      const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"].find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || "";
      rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined); chunks = [];
      rec.ondataavailable = (e) => e.data && e.data.size && chunks.push(e.data);
      rec.onstop = () => {
        clearInterval(tick); stream.getTracks().forEach((x) => x.stop());
        const mime = (rec.mimeType || type || "audio/webm").split(";")[0], ext = mime.includes("mp4") ? "m4a" : mime.includes("ogg") ? "ogg" : "webm";
        const blob = new File(chunks, `ghi-am-${new Date().toTimeString().slice(0, 5).replace(":", "h")}.${ext}`, { type: mime });
        btn.classList.remove("on"); btn.querySelector("b").textContent = "Ghi âm thêm"; tm.textContent = "";
        onBlob(blob);
      };
      rec.start(1000); t0 = Date.now(); btn.classList.add("on"); btn.querySelector("b").textContent = "Đang ghi… bấm để dừng";
      tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); tm.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s >= 600) rec.stop(); }, 300);
    };
  }

  /* Quay video ngay trên trình duyệt (camera trước/sau), tối đa 3 phút */
  function camRecorder(box, onBlob) {
    let stream = null, rec = null, chunks = [], t0 = 0, tick = null, facing = "user";
    const MAX = 180;
    const idle = () => { box.innerHTML = `<button type="button" class="rec-btn cam" id="camOn"><span class="dot"></span><b>🎥 Quay video trên web</b></button>`; box.querySelector("#camOn").onclick = open; };
    const stop = () => { clearInterval(tick); if (stream) stream.getTracks().forEach((x) => x.stop()); stream = null; };
    const pickType = () => ["video/mp4;codecs=avc1,mp4a", "video/mp4", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9,opus", "video/webm"].find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || "";
    async function start() {
      stop();
      try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: true }); }
      catch (e) { box.querySelector("#camT").textContent = "Không bật được camera – hãy cho phép trình duyệt dùng camera và micro."; return false; }
      const v = box.querySelector("video"); v.srcObject = stream; v.muted = true; try { await v.play(); } catch (e) {}
      v.style.transform = facing === "user" ? "scaleX(-1)" : "";
      return true;
    }
    async function open() {
      if (!navigator.mediaDevices || !window.MediaRecorder) { box.innerHTML = `<small class="muted">Trình duyệt này chưa quay video trên web được – em bấm “chọn video có sẵn” hoặc dùng Chrome / Safari mới nhất.</small>`; return; }
      box.innerHTML = `<div class="cam-box"><video playsinline autoplay muted></video><span class="cam-t" id="camT"></span></div>
        <div class="cam-bar"><button type="button" class="rec-btn" id="camGo"><span class="dot"></span><b>Bắt đầu quay</b></button><button type="button" class="btn sm" id="camFlip">🔄 Đổi camera</button><button type="button" class="btn sm" id="camX">Đóng camera</button></div>`;
      if (!(await start())) return;
      const watch = setInterval(() => { if (!box.isConnected) { clearInterval(watch); if (rec && rec.state === "recording") { rec.onstop = null; rec.stop(); } stop(); } }, 800);
      box.querySelector("#camX").onclick = () => { if (rec && rec.state === "recording") rec.onstop = null, rec.stop(); stop(); idle(); };
      box.querySelector("#camFlip").onclick = async () => { if (rec && rec.state === "recording") return; facing = facing === "user" ? "environment" : "user"; await start(); };
      box.querySelector("#camGo").onclick = () => {
        const btn = box.querySelector("#camGo"), tm = box.querySelector("#camT");
        if (rec && rec.state === "recording") { rec.stop(); return; }
        const type = pickType();
        try { rec = new MediaRecorder(stream, Object.assign(type ? { mimeType: type } : {}, { videoBitsPerSecond: 1200000, audioBitsPerSecond: 96000 })); } catch (e) { rec = new MediaRecorder(stream); }
        chunks = [];
        rec.ondataavailable = (e) => e.data && e.data.size && chunks.push(e.data);
        rec.onstop = () => {
          clearInterval(tick); stop();
          const mime = (rec.mimeType || type || "video/webm").split(";")[0], ext = mime.includes("mp4") ? "mp4" : "webm";
          const f = new File(chunks, `video-${new Date().toTimeString().slice(0, 5).replace(":", "h")}.${ext}`, { type: mime });
          idle(); box.querySelector("#camOn b").textContent = "🎥 Quay thêm video"; onBlob(f);
        };
        rec.start(1000); t0 = Date.now(); btn.classList.add("on"); btn.querySelector("b").textContent = "Đang quay… bấm để dừng";
        box.querySelector("#camFlip").disabled = true;
        tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); tm.textContent = `● ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} / 3:00`; if (s >= MAX) rec.stop(); }, 300);
      };
    }
    idle();
  }

  /* ---------- Kết quả làm bài trên web (Phòng thi ảo, Kho đề KET/PET): % từng phần + từng câu ---------- */
  const scCol = (p) => (p >= 80 ? "#13a35a" : p >= 50 ? "#e8a200" : "#e5484d");
  const ring = (p, sz, inner) => `<span class="wr-ring" style="--p:${p};--c:${scCol(p)};--sz:${sz || 56}px"><b>${inner == null ? p + "%" : inner}</b></span>`;
  const wsum = (rows) => (K().workSum ? K().workSum(rows) : null);
  /* Dòng tóm tắt: "Đã làm 3/8 phần · điểm TB 76%" + thanh tiến độ */
  function wsumLine(sm, who) {
    if (!sm) return "";
    return `<div class="wr-line"><span>📊 ${who || "Đã làm"} <b>${sm.done}/${sm.of}</b> phần · điểm TB <b style="color:${scCol(sm.pct)}">${sm.pct}%</b>${sm.n ? ` <small class="muted">(${sm.ok}/${sm.n} câu đúng)</small>` : ""}</span><span class="wr-bar"><i style="width:${sm.prog}%"></i></span></div>`;
  }
  /* Bảng từng phần + từng câu: câu hỏi · em trả lời · đáp án · đúng/sai */
  function webDetailHTML(list, forStudent) {
    if (!list || !list.length) return `<p class="muted">${forStudent ? "Em chưa làm phần nào trên web." : "Học sinh chưa làm phần nào trên web."}</p>`;
    const sorted = list.slice().sort((p, q) => (p.at > q.at ? 1 : -1));
    return sorted.map((w) => {
      const log = w.log || [], bad = log.filter((q) => q.ok === 0 || q.ok === false).length;
      const rows = log.map((q, i) => {
        const st = q.ok === 1 || q.ok === true ? "ok" : q.ok === 0 || q.ok === false ? "bad" : "free";
        const long = String(q.a || "").length > 120 || /\n/.test(q.a || "");
        const au = q.au && /^[\w-]{20,80}$/.test(q.au) ? `<div class="wr-au"><audio controls preload="none" src="https://drive.google.com/uc?export=download&id=${encodeURIComponent(q.au)}"></audio><a href="${driveView(q.au)}" target="_blank" rel="noopener">↗ Mở ghi âm</a></div>` : "";
        return `<tr class="${st}"><td class="n">${i + 1}</td><td>${esc(q.q)}</td><td class="ans">${long ? `<div class="wr-text">${esc(q.a)}</div>` : esc(q.a)}${q.t ? ` <small class="muted">(${esc(q.t)})</small>` : ""}${au}${q.x ? `<div class="wr-x">${esc(q.x)}</div>` : ""}</td><td>${st === "free" ? `<span class="muted">${q.k ? esc(q.k) : "GV chấm"}</span>` : esc(q.k)}</td><td class="mk">${st === "ok" ? "✓" : st === "bad" ? "✗" : "📝"}</td></tr>`;
      }).join("");
      return `<details class="wr-part" ${sorted.length <= 2 || bad ? "open" : ""}><summary>${ring(w.pct, 44)}<span><b>${esc(w.title || w.key)}</b><small class="muted">${w.n ? `Đúng ${w.ok}/${w.n} câu` : "Bài viết / nói"} · làm ${w.tries} lần${w.best > w.pct ? ` · cao nhất ${w.best}%` : ""} · ${esc(ago(w.at))}</small></span>${bad ? `<em class="wr-bad">${bad} câu sai</em>` : ""}</summary>
        ${log.length ? `<div class="wr-tbl"><table><thead><tr><th>#</th><th>Câu hỏi</th><th>${forStudent ? "Em trả lời" : "Học sinh trả lời"}</th><th>Đáp án</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p class="muted">Không có chi tiết từng câu.</p>`}</details>`;
    }).join("");
  }
  /* Phân tích cả lớp: câu sai nhiều nhất để cô điều chỉnh bài */
  function classAnalysisHTML(list, byStu) {
    const Q = {};
    list.forEach((w) => (w.log || []).forEach((q) => {
      if (q.ok !== 0 && q.ok !== 1 && q.ok !== true && q.ok !== false) return;
      const id = (w.title || w.key) + "¦" + q.q;
      const o = Q[id] || (Q[id] = { part: w.title || w.key, q: q.q, k: q.k, n: 0, bad: 0, wrong: {} });
      o.n++; if (!(q.ok === 1 || q.ok === true)) { o.bad++; const a = q.a || "—"; (o.wrong[a] = o.wrong[a] || []).push(byStu[w.code] ? byStu[w.code].name.split(" ").slice(-1)[0] : w.code); }
    }));
    const arr = Object.values(Q).filter((o) => o.bad).sort((p, q) => q.bad / q.n - p.bad / p.n || q.bad - p.bad).slice(0, 15);
    const parts = {}; list.forEach((w) => { const p = parts[w.title || w.key] || (parts[w.title || w.key] = { s: 0, c: 0 }); p.s += w.pct; p.c++; });
    return `<div class="wr-parts">${Object.entries(parts).map(([t, p]) => { const v = Math.round(p.s / p.c); return `<span class="wr-pchip">${ring(v, 36)}<span><b>${esc(t)}</b><small class="muted">${p.c} em · TB ${v}%</small></span></span>`; }).join("")}</div>
      ${arr.length ? `<div class="wr-tbl"><table><thead><tr><th>Câu hỏi</th><th>Đáp án</th><th>Sai</th><th>Các em đã chọn sai</th></tr></thead><tbody>${arr.map((o) => `<tr><td><small class="muted">${esc(o.part)}</small><br>${esc(o.q)}</td><td>${esc(o.k)}</td><td><b style="color:${scCol(100 - Math.round((o.bad / o.n) * 100))}">${o.bad}/${o.n}</b></td><td>${Object.entries(o.wrong).sort((p, q) => q[1].length - p[1].length).map(([a, who]) => `<div class="wr-wa"><b>${esc(a)}</b> <small class="muted">· ${who.length} em: ${esc(who.slice(0, 6).join(", "))}${who.length > 6 ? "…" : ""}</small></div>`).join("")}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">Chưa có câu nào sai 🎉</p>`}`;
  }

  async function todo(box, s, onCount) {
    const cls = s.cls;
    box.innerHTML = `<div class="card empty">Đang tải việc cần làm…</div>`;
    let asg = [], subs = {}, web = {};
    try { const j = await K().api("assignments"); asg = j.assignments || []; (j.submissions || []).forEach((x) => (subs[x.aid] = x)); (j.web || []).forEach((w) => (web[w.aid] = web[w.aid] || []).push(w)); } catch (e) {}
    const today = K().isoDay(new Date());
    const draw = () => {
      const items = asg.map((a) => ({ kind: "asg", a, key: a.id, date: a.date, due: a.due || a.date, title: a.title || "Bài tập", text: a.note, link: a.link, done: !!subs[a.id] && !subs[a.id].ret, sub: subs[a.id] })).concat(cls && cls.auto ? curriculumItems(cls) : []);
      const now = items.filter((x) => x.date <= today && x.due >= today && !x.done).sort((p, q) => (q.date > p.date ? 1 : q.date < p.date ? -1 : 0));
      const soon = items.filter((x) => x.kind === "asg" && x.date > today && !x.done).sort((p, q) => (p.date > q.date ? 1 : -1));
      const owe = items.filter((x) => x.due < today && !x.done && (x.kind === "asg" || (x.due >= addDays(today, -21) && x.due >= ((cls && cls.auto_from) || "")))).sort((p, q) => (q.due > p.due ? 1 : -1));
      if (onCount) onCount({ total: items.filter((x) => x.kind === "asg" && x.date <= today).length, done: items.filter((x) => x.kind === "asg" && x.done).length, owe: owe.filter((x) => x.kind === "asg").length });
      const fin = items.filter((x) => x.done && (x.kind === "asg" || x.due >= addDays(today, -7))).sort((p, q) => (q.date > p.date ? 1 : -1));
      const sec = (t, sub, arr, cls2, empty) => `<div class="td-sec ${cls2 || ""}"><h2>${t}${arr.length ? ` <span class="td-n">${arr.length}</span>` : ""}</h2>${sub ? `<p class="muted td-sub">${sub}</p>` : ""}${arr.length ? `<div class="td-list">${arr.map(card).join("")}</div>` : empty ? `<div class="card td-empty">${empty}</div>` : ""}</div>`;
      box.innerHTML = sec("📋 Cần làm hôm nay", `Hôm nay ${dayLbl(today)} · ${cls && cls.auto ? "bài thầy cô giao + bài về nhà theo lộ trình" : "bài thầy cô giao"}`, now, "", asg.length || (cls && cls.auto) ? "🎉 Hôm nay em không còn bài nào. Vào Phòng thi ảo luyện thêm để gom sao nhé!" : "Thầy cô chưa giao bài nào. Khi có bài mới, bài sẽ hiện ở đây theo ngày.")
        + (soon.length ? sec("🗓️ Sắp tới", "", soon, "soon") : "")
        + (owe.length ? sec("⏰ Bài còn nợ", "Những bài đã quá hạn mà em chưa làm – làm bù sớm nhé!", owe, "owe") : "")
        + (fin.length ? `<details class="td-sec fin"><summary><h2>✅ Đã hoàn thành <span class="td-n">${fin.length}</span></h2></summary><div class="td-list">${fin.map(card).join("")}</div></details>` : "");
      bind();
    };
    const card = (x) => {
      const late = !x.done && x.due < today;
      const ks = x.kind === "asg" ? kindsOf(x.a) : [];
      const firstImg = x.sub && (x.sub.files || []).find((f) => f.type === "image" || f.type === "video");
      const shot = x.kind === "asg" ? `<button class="td-shot ${x.done ? "has" : ""}" data-sub="${esc(x.key)}" title="${x.done ? "Xem / sửa bài nộp" : "Nộp bài: " + ks.map((k) => KIND[k].l).join(", ")}" style="--kc:${KIND[ks[0]].c}">${firstImg ? `<img src="${driveThumb(firstImg.id, 300)}" alt="" loading="lazy">` : art(ks[0])}${ks.length > 1 ? `<i class="td-more">+${ks.length - 1}</i>` : ""}${x.done ? `<i class="td-ok">✓</i>` : ""}</button>` : `<span class="td-shot lt">📘</span>`;
      const go = x.kind === "asg" ? (linkOk(x.link) ? `<a class="td-go" href="${esc(x.link)}" target="_blank" rel="noopener" data-start="${esc(x.key)}">Bắt đầu</a>` : "") : "";
      const act = x.kind === "asg"
        ? (x.done ? `<button class="td-done on" data-sub="${esc(x.key)}">✓ Đã nộp</button>` : `<button class="td-done" data-sub="${esc(x.key)}">${x.sub && x.sub.ret ? "↩ Nộp lại" : "Nộp bài"}</button>`)
        : `<button class="td-done ${x.done ? "on" : ""}" data-lt="${esc(x.key)}" data-course="${esc(x.course)}">${x.done ? "✓ Đã làm" : "Đánh dấu xong"}</button>`;
      return `<div class="td-card ${x.done ? "done" : ""} ${late ? "late" : ""}">${shot}
        <div class="td-main"><h3>${dayLbl(x.date)}</h3>
          ${x.kind === "asg" && linkOk(x.link) ? `<a class="td-link" href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.title || x.link)}</a>` : `<b class="td-title">${esc(x.title)}</b>`}
          ${x.text ? (x.kind === "asg" ? `<div class="as-guide">📌 ${noteHtml(x.text)}</div>` : `<p>${esc(x.text)}</p>`) : ""}
          ${x.kind === "asg" ? guideView(x.a, true) : ""}
          ${x.kind === "asg" ? `<div class="td-kinds">${ks.map((k) => `<span style="--kc:${KIND[k].c}">${art(k)}${KIND[k].l}</span>`).join("")}</div>` : ""}
          ${x.kind === "asg" ? wsumLine(wsum(web[x.key]), x.done ? "Em làm" : "Đã làm") : ""}
          ${x.sub && x.sub.ret ? `<div class="td-ret">↩️ <b>Thầy cô trả bài:</b> ${esc(x.sub.ret)}</div>` : ""}
          ${x.sub && (x.sub.score || x.sub.comment) ? `<div class="td-grade">🏅 ${x.sub.score ? `<b>${esc(x.sub.score)}</b>` : ""} ${esc(x.sub.comment || "")}</div>` : ""}
          <small>${late ? `<span class="td-late">Quá hạn ${dayLbl(x.due)}</span>` : `Hạn: ${dayLbl(x.due)}`} · ${x.kind === "asg" ? "Thầy cô giao" : "Lộ trình"}${cls ? " · " + esc(cls.name) : ""}${x.sub ? ` · nộp ${esc(fmtAt(x.sub.at))}` : ""}</small></div>
        <div class="td-act">${go}${act}</div></div>`;
    };
    const bind = () => {
      box.querySelectorAll("[data-lt]").forEach((b) => (b.onclick = () => { const on = !b.classList.contains("on"); tickCurriculum(b.dataset.course, b.dataset.lt, on); if (on) ding(true); setTimeout(draw, on ? 250 : 0); }));
      box.querySelectorAll("[data-sub]").forEach((b) => (b.onclick = () => submitModal(asg.find((a) => a.id === b.dataset.sub), subs[b.dataset.sub], web[b.dataset.sub], (sub) => { if (sub) subs[sub.aid] = sub; else delete subs[b.dataset.sub]; draw(); })));
    };
    draw();
  }

  function submitModal(a, sub, wrows, done, preBlobs) {
    if (!a) return;
    const wsm = wsum(wrows);
    const ks = kindsOf(a);
    let keep = ((sub && sub.files) || []).slice();
    const add = []; // tệp mới: {file, type, url}
    const LIM = { image: 10, video: 2, audio: 3 };
    const m = modal(`<div class="sm-head"><div><h2>${sub ? "Bài em đã nộp" : "Nộp bài"}</h2><p class="muted">${esc(a.title || "Bài tập")} · Hạn ${dayLbl(a.due || a.date)}</p></div>${linkOk(a.link) ? (a.lock ? `<span class="td-go" style="opacity:.65;cursor:not-allowed" title="Thầy cô đang khoá quyền làm bài này">🔒 Đang khoá</span>` : `<a class="td-go" href="${esc(a.link)}" target="_blank" rel="noopener">Bắt đầu ↗</a>`) : ""}</div>
      ${a.note ? `<div class="sm-note as-guide">📌 ${noteHtml(a.note)}</div>` : ""}
      ${guideView(a)}
      ${sub && sub.ret ? `<div class="td-ret big">↩️ <b>Thầy cô trả bài, em làm lại nhé:</b> ${esc(sub.ret)}</div>` : ""}
      ${sub && (sub.score || sub.comment) ? `<div class="td-grade big">🏅 Thầy cô chấm: ${sub.score ? `<b>${esc(sub.score)}</b>` : ""} ${esc(sub.comment || "")}</div>` : ""}
      ${wsm ? `<div class="wr-box">${ring(wsm.pct, 64)}<div style="flex:1">${wsumLine(wsm, "Em đã làm")}<small class="muted">Kết quả tự gửi cho thầy cô mỗi khi em làm xong một phần trên web. ${/(^|\/)phong-thi\/(ket|ket-sach)\//.test(a.link || "") ? "Đề KET chỉ tính lần làm đầu tiên; đáp án xem được sau khi hết hạn nộp." : "Làm lại thì thầy cô thấy lần mới nhất."}</small><div><button type="button" class="btn sm" id="wrMine">🔍 Xem lại bài em đã làm</button></div></div></div><div id="wrMineBox"></div>`
        : linkOk(a.link) && K().parseWork && K().parseWork(a.link) ? `<p class="sm-note">📊 Làm bài trên web xong, điểm từng phần sẽ tự gửi cho thầy cô.</p>` : ""}
      ${sub && ((sub.files || []).length || sub.text || sub.img) ? `<details class="sm-mine" open><summary>📎 Bài em đã nộp <small class="muted">· ${esc(ago(sub.at))} · bấm vào ảnh để xem to</small></summary><div id="smMine">${mediaView(sub, "")}</div></details>` : ""}
      <p class="sm-ask">${sub && sub.ret ? "Sửa bài theo đúng yêu cầu: bỏ tệp chưa đúng, thêm bài mới rồi bấm Nộp lại." : sub ? "Muốn sửa bài? Thêm / bỏ tệp rồi bấm Nộp lại." : `Thầy cô muốn em nộp${ks.length > 1 ? " (một hoặc nhiều cách)" : ""}:`}</p>
      ${ks.includes("xong") ? `<div class="sm-drop" style="--kc:${KIND.xong.c};cursor:default">${art("xong")}<span><b>✅ Làm bài trên web</b><small>${linkOk(a.link) ? "Bấm “Bắt đầu ↗” để làm bài, làm xong quay lại bấm Nộp bài" : "Làm xong bài thì bấm Nộp bài"}</small></span></div>` : ""}
      ${ks.includes("anh") ? `<label class="sm-drop" style="--kc:${KIND.anh.c}">${art("anh")}<span><b>📷 Chụp / chọn ảnh</b><small>Chọn được nhiều ảnh một lúc (tối đa ${LIM.image})</small></span><input type="file" accept="image/*" multiple hidden id="smImg"></label>` : ""}
      ${ks.includes("video") ? `<div class="sm-drop rec" style="--kc:${KIND.video.c}">${art("video")}<span><b>🎬 Quay video</b><small>Quay ngay trên web (tối đa 3 phút) · hoặc <label class="lnk">chọn video có sẵn<input type="file" accept="video/*" hidden id="smVid"></label> (tối đa 150 MB)</small><div id="smCam"></div></span></div>` : ""}
      ${ks.includes("audio") ? `<div class="sm-drop rec" style="--kc:${KIND.audio.c}">${art("audio")}<span><b>🎙️ Ghi âm</b><small>Bấm nút đỏ, nói, rồi bấm lại để dừng · hoặc <label class="lnk">chọn tệp ghi âm<input type="file" accept="audio/*" hidden id="smAud"></label></small><div id="smRec"></div></span></div>` : ""}
      ${ks.includes("viet") ? `<label class="field">✍️ Bài viết của em<textarea id="smText" rows="5" maxlength="3000" placeholder="Gõ câu trả lời / bài viết vào đây…">${esc(sub ? sub.text : "")}</textarea></label>` : ""}
      <div class="sm-files" id="smFiles"></div>
      <label class="field">Ghi chú cho thầy cô (không bắt buộc)<input id="tdNote" maxlength="300" value="${esc(sub ? sub.note : "")}" placeholder="VD: Em làm xong phần 1 và 2"></label>
      <div class="sm-prog" id="smProg" hidden><i></i><span></span></div>
      <div class="btn-row"><button class="btn primary big" id="tdGo">${sub ? "Nộp lại" : "✓ Nộp bài"}</button>${sub ? `<button class="btn danger" id="tdUn">Huỷ nộp</button>` : ""}</div><div class="auth-msg" id="tdMsg"></div>`, "wide");
    const msg = (t, err) => { const el = $("tdMsg"); el.className = "auth-msg " + (err ? "err" : ""); el.textContent = t; };
    const count = (type) => keep.filter((f) => f.type === type).length + add.filter((f) => f.type === type).length;
    const drawFiles = () => {
      const tile = (f, i, isNew) => { const t = f.type; const prev = isNew ? (t === "image" ? `<img src="${f.url}" alt="">` : t === "video" ? `<video src="${f.url}" muted></video>` : `<audio src="${f.url}" controls></audio>`) : (t === "audio" ? `<a class="sm-ic" href="${driveView(f.id)}" target="_blank" rel="noopener">${art("audio")}</a>` : t === "video" ? `<a href="${driveView(f.id)}" target="_blank" rel="noopener"><img src="${driveThumb(f.id, 300)}" alt=""></a>` : `<img src="${driveThumb(f.id, 300)}" alt="" data-big="${driveThumb(f.id, 2000)}" style="cursor:zoom-in">`);
        return `<div class="sm-file ${t}">${prev}<span class="sm-fn">${t === "image" ? "Ảnh" : t === "video" ? "Video" : "Ghi âm"}${isNew ? ` · ${mb(f.file.size)}` : " · đã nộp"}</span><button type="button" data-rm="${isNew ? "n" : "k"}${i}" aria-label="Bỏ tệp">✕</button></div>`; };
      $("smFiles").innerHTML = keep.map((f, i) => tile(f, i, false)).join("") + add.map((f, i) => tile(f, i, true)).join("");
      $("smFiles").querySelectorAll("[data-big]").forEach((im) => (im.onclick = () => lightbox(im.dataset.big)));
      $("smFiles").querySelectorAll("[data-rm]").forEach((b) => (b.onclick = () => { const k = b.dataset.rm[0], i = +b.dataset.rm.slice(1); if (k === "n") { URL.revokeObjectURL(add[i].url); add.splice(i, 1); } else keep.splice(i, 1); drawFiles(); }));
    };
    const addFiles = async (files, type) => {
      for (const f0 of files) {
        if (count(type) >= LIM[type]) { msg(`Tối đa ${LIM[type]} ${type === "image" ? "ảnh" : type === "video" ? "video" : "ghi âm"}.`, true); break; }
        const f = type === "image" ? await shrinkImage(f0) : f0;
        add.push({ file: f, type, url: URL.createObjectURL(f) });
      }
      drawFiles();
    };
    if ($("smImg")) $("smImg").onchange = (e) => { msg("Đang chuẩn bị ảnh…"); addFiles([...e.target.files], "image").then(() => msg("")); e.target.value = ""; };
    if ($("smVid")) $("smVid").onchange = (e) => { addFiles([...e.target.files], "video"); e.target.value = ""; };
    if ($("smAud")) $("smAud").onchange = (e) => { addFiles([...e.target.files], "audio"); e.target.value = ""; };
    if ($("smRec")) recorder($("smRec"), (blob) => addFiles([blob], "audio"));
    if ($("smCam")) camRecorder($("smCam"), (blob) => addFiles([blob], "video"));
    if (preBlobs && preBlobs.length) addFiles(preBlobs.filter(Boolean), "audio");
    if (sub && sub.img && $("smMine")) K().api("submissionImg", { sid: sub.id }).then((j) => { if (j.img && $("smMine")) $("smMine").innerHTML = mediaView(sub, j.img); }).catch(() => {});
    if ($("smMine")) $("smMine").addEventListener("click", (e) => { const im = e.target.closest(".mv-imgs img"); if (!im) return; e.preventDefault(); lightbox(im.src.replace(/sz=w\d+/, "sz=w2000")); });
    drawFiles();
    if ($("wrMine")) $("wrMine").onclick = async (e) => { e.target.disabled = true; $("wrMineBox").innerHTML = `<p class="muted">Đang tải…</p>`; try { const j = await K().api("webDetail", { aid: a.id }); $("wrMineBox").innerHTML = webDetailHTML(j.web, true); e.target.remove(); } catch (err) { e.target.disabled = false; $("wrMineBox").innerHTML = `<p class="auth-msg err">${esc(srvMsg(err))}</p>`; } };
    $("tdGo").onclick = async () => {
      const b = $("tdGo"), text = $("smText") ? $("smText").value.trim() : "";
      const need = ks.filter((k) => k !== "xong");
      const has = { anh: count("image") > 0, video: count("video") > 0, audio: count("audio") > 0, viet: !!text };
      if (need.length && !ks.includes("xong") && !need.some((k) => has[k])) { msg(`Em cần nộp: ${need.map((k) => KIND[k].l.toLowerCase()).join(" hoặc ")}.`, true); return; }
      const isWeb = linkOk(a.link) && K().parseWork && K().parseWork(a.link);
      if (isWeb && (!wsm || wsm.done < wsm.of)) { msg(wsm ? `Em mới làm ${wsm.done}/${wsm.of} phần. Em làm đủ tất cả các phần rồi mới nộp bài được nhé (chưa nộp thì thầy cô tính là thiếu bài).` : "Em chưa làm bài trên web. Bấm “Bắt đầu ↗” làm đủ tất cả các phần rồi quay lại nộp bài nhé.", true); return; }
      b.disabled = true; b.textContent = "Đang nộp…";
      const pr = $("smProg"), bar = pr.querySelector("i"), lb = pr.querySelector("span");
      try {
        const up = [];
        if (add.length) {
          pr.hidden = false;
          const total = add.reduce((t, f) => t + f.file.size, 0); let doneB = 0;
          for (let i = 0; i < add.length; i++) {
            const f = add[i];
            lb.textContent = `Đang tải lên ${i + 1}/${add.length}…`;
            const got = await uploadOne(a.id, f.file, (p) => { const pct = Math.round(((doneB + p * f.file.size) / total) * 100); bar.style.width = pct + "%"; lb.textContent = `Đang tải lên ${i + 1}/${add.length} · ${pct}%`; });
            doneB += f.file.size; up.push(got);
          }
          lb.textContent = "Đang lưu bài…";
        }
        const j = await K().api("submit", { aid: a.id, files: keep.concat(up), text, note: $("tdNote").value || (wsm && !sub ? `Làm trên web: ${wsm.done}/${wsm.of} phần · điểm TB ${wsm.pct}%` : ""), keepImg: !!(sub && sub.img) });
        add.forEach((f) => URL.revokeObjectURL(f.url));
        close(); ding(true); toast(`<span class="big">${j.stars ? "⭐" : "✅"}</span><div><b>Đã nộp bài!${j.stars ? ` +${j.stars} sao` : ""}</b><small>${wsm ? `Em làm ${wsm.done}/${wsm.of} phần · điểm TB ${wsm.pct}%` : j.stars ? "Nộp đúng hạn – giỏi lắm!" : esc(a.title || "Bài tập")}</small></div>`, true); done(j.submission);
      } catch (e) { b.disabled = false; b.textContent = "↻ Thử nộp lại"; pr.hidden = true; msg(srvMsg(e) + " – Ảnh/video em đã chọn vẫn còn, bấm “Thử nộp lại”. Nếu vẫn lỗi, chụp màn hình gửi thầy cô.", true); }
    };
    if ($("tdUn")) $("tdUn").onclick = async () => { if (!confirm("Huỷ bài đã nộp? Ảnh, video, ghi âm đã nộp sẽ bị xoá.")) return; try { await K().api("unsubmit", { aid: a.id }); close(); done(null); } catch (e) { msg(srvMsg(e), true); } };
  }

  const MODE_LBL = { "": "Luyện tập + Kiểm tra", test: "Chỉ Kiểm tra", luyen: "Chỉ Luyện tập" };
  /* Giáo viên: giao bài theo ngày, xem ai đã nộp */
  function nextClassDay(cl, from) {
    const d = dOf(from); for (let i = 1; i <= 7; i++) { d.setDate(d.getDate() + 1); if ((cl.days || []).includes(String(d.getDay()))) return K().isoDay(d); }
    return addDays(from, 2);
  }
  async function assign(box, cl, sts, opt) {
    const RO = !!(opt && opt.ro);
    const today = K().isoDay(new Date());
    const app = window.IVY_APP, course = app && app.C[cl.course];
    let asg = [], subs = [], web = [], cur = "all";
    box.innerHTML = `<div class="pf"><aside class="pf-side">
        <button class="pf-all on" data-cur="all"><span class="pf-ic all">📥</span><b>Tất cả bài nộp</b></button>
        ${RO ? "" : `<button class="btn primary pf-new" id="pfNew">＋ Giao bài mới</button>`}
        <h3>Bài đã giao</h3><div id="pfList"><p class="muted">Đang tải…</p></div>
        <details class="pf-mode" ${RO ? "hidden" : ""}><summary>⚙️ Cách giao bài: <b id="pfModeLbl">${cl.auto ? "Tự động theo lộ trình" : "Giáo viên tự giao"}</b></summary>
          <label class="as-opt"><input type="radio" name="aMode" value="0" ${cl.auto ? "" : "checked"}><span><b>✋ Giáo viên tự giao</b><small>Học sinh chỉ thấy bài thầy cô giao.</small></span></label>
          <label class="as-opt"><input type="radio" name="aMode" value="1" ${cl.auto ? "checked" : ""} ${course && course.status === "ready" ? "" : "disabled"}><span><b>⚙️ Tự động theo lộ trình</b><small>${course && course.status === "ready" ? `Bài về nhà từng buổi của ${esc(course.name)} tự hiện theo lịch lớp.` : "Khoá này chưa có lộ trình."}</small></span></label>
          <div class="auth-msg" id="aModeMsg"></div></details>
      </aside><section class="pf-main" id="pfMain"><div class="card empty">Đang tải bài nộp…</div></section></div>`;
    box.querySelectorAll('input[name="aMode"]').forEach((r) => (r.onchange = async () => {
      const m = $("aModeMsg"), on = r.value === "1"; m.className = "auth-msg"; m.textContent = "Đang lưu…";
      try { await K().api("updateClass", { id: cl.id, auto: on }); cl.auto = on; $("pfModeLbl").textContent = on ? "Tự động theo lộ trình" : "Giáo viên tự giao"; m.className = "auth-msg ok"; m.textContent = "Đã lưu ✓"; }
      catch (e) { m.className = "auth-msg err"; m.textContent = srvMsg(e); box.querySelector(`input[name="aMode"][value="${cl.auto ? 1 : 0}"]`).checked = true; }
    }));
    if ($("pfNew")) $("pfNew").onclick = () => newForm();
    box.querySelector(".pf-all").onclick = () => { cur = "all"; draw(); };
    const byStu = {}; sts.forEach((x) => (byStu[x.code] = x));
    const wrows = (aid, code) => web.filter((w) => w.aid === aid && w.code === code);
    const wsOf = (aid, code) => wsum(wrows(aid, code));
    /* Cho 1 học sinh làm lại phần làm trên web (đề KET chỉ tính lần đầu nên cần cô mở lại) */
    const resetBox = (aid, code) => {
      if (RO || !wrows(aid, code).length || !$("wvBox")) return;
      const aa = asg.find((y) => y.id === aid), once = /(^|\/)phong-thi\/(ket|ket-sach)\//.test((aa && aa.link) || "");
      $("wvBox").insertAdjacentHTML("afterend", `<div class="card" id="wrRst" style="margin-top:10px"><b>↺ Cho em làm lại phần làm trên web</b><p class="muted" style="margin:4px 0 8px;font-size:13.5px">${once ? "Đề KET chỉ tính lần làm đầu tiên. " : ""}Xoá kết quả web hiện tại của em trong bài này để em làm lại từ đầu (bài nộp và điểm cô chấm vẫn giữ).</p><button class="btn sm danger" id="wrRstGo">↺ Xoá kết quả & cho làm lại</button> <span class="auth-msg" id="wrRstMsg"></span></div>`);
      $("wrRstGo").onclick = async (e) => {
        if (!confirm("Xoá kết quả làm trên web của em này trong bài và cho em làm lại?")) return;
        e.target.disabled = true; const m = $("wrRstMsg"); m.className = "auth-msg"; m.textContent = "Đang xoá…";
        try { await K().api("webReset", { aid, code }); web = web.filter((w) => !(w.aid === aid && w.code === code)); m.className = "auth-msg ok"; m.textContent = "Đã mở lại ✓ – em vào làm lại bài là được."; if ($("wvBox")) $("wvBox").innerHTML = `<p class="muted">Đã xoá kết quả cũ.</p>`; draw(); }
        catch (err) { e.target.disabled = false; m.className = "auth-msg err"; m.textContent = srvMsg(err); }
      };
    };
    /* Điểm TB cả lớp của 1 bài (các em đã làm trên web) */
    const classAvg = (aid) => { const ss = sts.map((x) => wsOf(aid, x.code)).filter(Boolean); return ss.length ? { avg: Math.round(ss.reduce((t, m) => t + m.pct, 0) / ss.length), n: ss.length } : null; };
    const thumb = (x) => { const f = (x.files || []); const sm = wsOf(x.aid, x.code);
      if (sm && !f.some((y) => y.type === "image" || y.type === "video")) return `<span class="pf-score">${ring(sm.pct, 92)}<small>${sm.of > 1 ? `Làm ${sm.done}/${sm.of} phần` : sm.n ? `Đúng ${sm.ok}/${sm.n} câu` : "Đã làm trên web"}</small></span>`; const im = f.find((y) => y.type === "image") || f.find((y) => y.type === "video");
      if (im) return `<img src="${driveThumb(im.id, 500)}" alt="" loading="lazy">${im.type === "video" ? `<i class="pf-play">▶</i>` : ""}`;
      if (f.some((y) => y.type === "audio")) return `<span class="pf-art">${art("audio")}</span>`;
      if (x.text) return `<span class="pf-txt">${esc(x.text.slice(0, 160))}</span>`;
      if (x.img) return `<span class="pf-art">${art("anh")}</span>`;
      const ax = asg.find((y) => y.id === x.aid), t = ax && ax.link ? K().parseWork(ax.link) : null;
      if (t) return `<span class="pf-art pf-noweb">${art("xong")}<small>⚠️ Chỉ bấm "Đã xong"<br>– web chưa nhận kết quả làm bài</small></span>`;
      return `<span class="pf-art">${art("xong")}</span>`; };
    const draw = () => {
      const list = asg.slice().sort((p, q) => (q.date > p.date ? 1 : q.date < p.date ? -1 : q.at > p.at ? 1 : -1));
      $("pfList").innerHTML = list.length ? list.map((a) => { const n = subs.filter((x) => x.aid === a.id && !x.ret).length, k = kindsOf(a)[0];
        return `<button class="pf-act ${cur === a.id ? "on" : ""}" data-cur="${esc(a.id)}"><span class="pf-ic" style="--kc:${KIND[k].c}">${art(k)}</span><span class="pf-at"><b>${dayLbl(a.date)}${a.time ? " · " + a.time : ""}${relLater(a) ? " ⏰" : ""}</b><small>${esc(a.title || a.link)}</small><span class="pf-bar"><i style="width:${sts.length ? (n / sts.length) * 100 : 0}%"></i></span>${(() => { const c = classAvg(a.id); return c ? `<small class="pf-avg" style="color:${scCol(c.avg)}">📊 TB ${c.avg}% · ${c.n} em làm</small>` : ""; })()}</span><em>${n}/${sts.length}</em></button>`; }).join("") : `<p class="muted" style="font-size:14px">Chưa giao bài nào.</p>`;
      box.querySelectorAll("[data-cur]").forEach((b) => (b.onclick = () => { cur = b.dataset.cur; draw(); }));
      box.querySelector(".pf-all").classList.toggle("on", cur === "all");
      const a = asg.find((x) => x.id === cur);
      const shown = subs.filter((x) => (!a || x.aid === a.id) && byStu[x.code]).sort((p, q) => (q.at > p.at ? 1 : -1));
      const head = a ? `<div class="pf-h"><div><span class="eyebrow">${dayLbl(a.date)}${a.time ? " " + a.time : ""} · hạn ${dayLbl(a.due)}</span>${relLater(a) ? `<span class="pf-sched">⏰ Hẹn giờ: học sinh sẽ thấy bài và nhận thông báo lúc ${a.time} ${dayLbl(a.date)}</span>` : ""}<h2>${linkOk(a.link) ? `<a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.title || a.link)} ↗</a>` : esc(a.title)}</h2>${a.note ? `<div class="as-guide">📌 ${noteHtml(a.note)}</div>` : ""}${guideView(a, true)}${(() => { const w = web.filter((r) => r.aid === a.id).reduce((t, r) => t + (r.wait || 0), 0); return w ? `<div class="ai-wait">🎙️ Có <b>${w}</b> đoạn ghi âm Shadowing chưa được chấm. <button class="btn sm primary" id="aiRegrade" data-aid="${esc(a.id)}">🤖 AI chấm ngay</button><span class="muted" id="aiRgMsg"></span></div>` : ""; })()}<div class="td-kinds">${kindsOf(a).map((k) => `<span style="--kc:${KIND[k].c}">${art(k)}${KIND[k].l}</span>`).join("")}${K().parseTarget(a.link) ? `<span style="--kc:${a.lock ? "#e5484d" : "#13a35a"}">${a.lock ? "🔒 Đang khoá quyền làm" : "🔓 Đang mở quyền làm"} · ${MODE_LBL[a.mode || ""]}</span>` : ""}</div></div>${RO ? "" : `<div class="pf-hb">${K().parseTarget(a.link) ? `<button class="btn sm" id="pfLock">${a.lock ? "🔓 Mở quyền làm" : "🔒 Khoá quyền làm"}</button>` : ""}<button class="btn sm" id="pfEdit">✏️ Sửa bài</button><button class="btn sm danger" id="pfDel">Xoá bài</button></div>`}</div>`
        : `<div class="pf-h"><div><h2>Tất cả bài nộp</h2><p class="muted">${shown.length} bài nộp · bấm vào bài để xem và chấm</p></div></div>`;
      const not = a ? sts.filter((x) => !subs.some((y) => y.aid === a.id && y.code === x.code && !y.ret)) : [];
      const retOf = (code) => a && subs.some((y) => y.aid === a.id && y.code === code && y.ret);
      $("pfMain").innerHTML = head + (shown.length ? `<div class="pf-grid">${shown.map((x) => { const st = byStu[x.code], aa = asg.find((y) => y.id === x.aid);
          return `<button class="pf-card" data-sid="${esc(x.id)}"><span class="pf-th">${thumb(x)}${x.ret ? `<i class="pf-badge ret">↩ Đã trả bài</i>` : x.score || x.comment ? `<i class="pf-badge ok">${x.score ? esc(x.score) : "✓"}</i>` : `<i class="pf-badge">🔔</i>`}</span>
            <span class="pf-who"><span class="dj-av sm">${monster(st.avatar, st.code)}</span><b>${esc(st.name)}</b><small>${esc(ago(x.at))}</small></span>${(() => { const sm = wsOf(x.aid, x.code); return sm ? wsumLine(sm, "Làm") : ""; })()}${!a && aa ? `<span class="pf-of">${esc(aa.title || dayLbl(aa.date))}</span>` : ""}</button>`; }).join("")}</div>`
        : `<div class="card empty">${a ? "Chưa em nào nộp bài này." : asg.length ? "Chưa có bài nộp nào." : "Bấm “＋ Giao bài mới” để giao bài đầu tiên cho lớp."}</div>`)
        + (a ? `<h3 style="margin-top:18px">⏳ Chưa nộp (${not.length})</h3><div class="as-chips">${not.map((x) => { const sm = wsOf(a.id, x.code); return `<span class="as-chip ${sm ? "wip" : ""}" ${sm ? `data-wcode="${esc(x.code)}" title="Xem bài em đang làm"` : ""}><span class="dj-av sm">${monster(x.avatar, x.code)}</span>${esc(x.name.split(" ").slice(-2).join(" "))}${retOf(x.code) ? ` <b class="as-ret">· ↩ đã trả, chờ nộp lại</b>` : ""}${sm ? ` <b>· đang làm ${sm.done}/${sm.of} · ${sm.pct}%</b>` : ""}</span>`; }).join("") || `<p class="muted">Cả lớp đã nộp 🎉</p>`}</div>` : "")
        + (a && (web.some((w) => w.aid === a.id) || (K().parseWork && K().parseWork(a.link))) ? webTable(a) : "");
      $("pfMain").querySelectorAll("[data-sid]").forEach((b) => (b.onclick = () => viewSub(subs.find((x) => x.id === b.dataset.sid))));
      $("pfMain").querySelectorAll("[data-wst]").forEach((b) => (b.onclick = () => { const sb = subs.find((x) => x.aid === a.id && x.code === b.dataset.wst); if (sb) viewSub(sb); else viewWork(a, byStu[b.dataset.wst]); }));
      $("pfMain").querySelectorAll("[data-wcode]").forEach((b) => (b.onclick = () => { const sb = subs.find((x) => x.aid === a.id && x.code === b.dataset.wcode); if (sb) viewSub(sb); else viewWork(a, byStu[b.dataset.wcode]); }));
      if ($("wrAna")) $("wrAna").onclick = async (e) => { e.target.disabled = true; e.target.textContent = "Đang phân tích…"; try { const j = await K().api("webDetail", { aid: a.id, code: "*" }); $("wrAnaBox").innerHTML = classAnalysisHTML((j.web || []).filter((w) => byStu[w.code]), byStu); e.target.remove(); } catch (err) { e.target.disabled = false; e.target.textContent = "🔎 Phân tích câu sai nhiều"; $("wrAnaBox").innerHTML = `<p class="auth-msg err">${esc(srvMsg(err))}</p>`; } };
      if ($("pfEdit")) $("pfEdit").onclick = () => newForm(Object.assign({}, a, { edit: a.id }));
      if ($("pfLock")) $("pfLock").onclick = async (e) => { e.target.disabled = true; try { const j = await K().api("lockAssignment", { aid: a.id, lock: !a.lock }); const i = asg.findIndex((x) => x.id === a.id); if (i >= 0) asg[i] = j.assignment; toast(`<span class="big">${j.assignment.lock ? "🔒" : "🔓"}</span><div><b>${j.assignment.lock ? "Đã khoá quyền làm" : "Đã mở quyền làm"}</b><small>${esc(j.assignment.title || "")}</small></div>`, true); draw(); } catch (err) { e.target.disabled = false; alert(srvMsg(err)); } };
      if ($("pfDel")) $("pfDel").onclick = async (e) => { if (!confirm("Xoá bài tập này? Bài nộp (ảnh, video, ghi âm) của học sinh cũng bị xoá.")) return; e.target.disabled = true; try { await K().api("deleteAssignment", { aid: a.id }); asg = asg.filter((x) => x.id !== a.id); subs = subs.filter((x) => x.aid !== a.id); cur = "all"; draw(); } catch (err) { e.target.disabled = false; alert(srvMsg(err)); } };
    };
    /* Bảng kết quả làm trên web của cả lớp cho 1 bài */
    const webTable = (a) => {
      const rows = sts.map((st) => ({ st, sm: wsOf(a.id, st.code), sub: subs.find((y) => y.aid === a.id && y.code === st.code) }))
        .sort((p, q) => (q.sm ? q.sm.done * 1000 + q.sm.pct : -1) - (p.sm ? p.sm.done * 1000 + p.sm.pct : -1));
      const c = classAvg(a.id);
      return `<div class="card wr-class"><div class="wr-ch"><div><h3 style="margin:0">📊 Kết quả làm bài trên web</h3><p class="muted" style="margin:2px 0 0;font-size:13.5px">Tự cập nhật khi học sinh làm xong từng phần · bấm vào tên để xem từng câu em trả lời</p></div>${c ? `<span class="wr-avg">${ring(c.avg, 58)}<small>TB lớp<br>${c.n}/${sts.length} em làm</small></span>` : ""}</div>
        <div class="wr-tbl"><table class="wr-st"><thead><tr><th>Học sinh</th><th>Lượng bài đã làm</th><th>Điểm TB</th><th>Câu đúng</th><th>Lần làm</th><th>Nộp bài</th></tr></thead><tbody>
        ${rows.map(({ st, sm, sub }) => `<tr ${sm || sub ? `class="row-link" data-wst="${esc(st.code)}"` : ""}><td><span class="wr-who"><span class="dj-av sm">${monster(st.avatar, st.code)}</span>${esc(st.name)}</span></td>
          <td>${sm ? `<span class="wr-prog"><span class="wr-bar"><i style="width:${sm.prog}%"></i></span><b>${sm.done}/${sm.of}</b></span>` : `<span class="muted">Chưa làm</span>`}</td>
          <td>${sm ? `<b style="color:${scCol(sm.pct)}">${sm.pct}%</b>` : "—"}</td><td>${sm && sm.n ? `${sm.ok}/${sm.n}` : "—"}</td><td>${sm ? sm.tries : "—"}</td>
          <td>${sub ? `✅ ${esc(ago(sub.at))}${sub.score ? ` · 🏅 ${esc(sub.score)}` : ""}` : `<span class="muted">Chưa nộp</span>`}</td></tr>`).join("")}</tbody></table></div>
        ${web.some((w) => w.aid === a.id) ? `<div style="margin-top:12px"><button class="btn sm" id="wrAna">🔎 Phân tích câu sai nhiều</button><div id="wrAnaBox"></div></div>` : ""}</div>`;
    };
    /* Học sinh chưa nộp nhưng đã làm trên web: xem từng câu */
    const viewWork = async (a, st) => {
      if (!st) return;
      modal(`<div class="dj-mh"><span class="dj-av lg">${monster(st.avatar, st.code)}</span><div><h2>${esc(st.name)}</h2><span class="muted">${esc(a.title || a.link)} · chưa nộp bài</span></div></div>${wsumLine(wsOf(a.id, st.code), "Em đã làm")}<div id="wvBox"><p class="muted">Đang tải bài làm…</p></div>`, "wide");
      resetBox(a.id, st.code);
      try { const j = await K().api("webDetail", { aid: a.id, code: st.code }); if ($("wvBox")) $("wvBox").innerHTML = webDetailHTML(j.web); } catch (e) { if ($("wvBox")) $("wvBox").innerHTML = `<p class="auth-msg err">${esc(srvMsg(e))}</p>`; }
    };
    const viewSub = async (x) => {
      const st = byStu[x.code], aa = asg.find((y) => y.id === x.aid);
      let legacy = "";
      const m = modal(`<div class="dj-mh"><span class="dj-av lg">${monster(st.avatar, st.code)}</span><div><h2>${esc(st.name)}</h2><span class="muted">${esc(aa ? aa.title || aa.link : "")} · nộp ${esc(ago(x.at))}</span></div></div>
        <div id="mvBox">${mediaView(x, "")}</div>
        ${(() => { const sm = wsOf(x.aid, x.code); return sm ? `<div class="wr-box">${ring(sm.pct, 64)}<div style="flex:1">${wsumLine(sm, "Em đã làm")}<small class="muted">Bài làm trên web – xem từng câu bên dưới để biết em sai ở đâu.</small></div></div>${(() => { const w = wrows(x.aid, x.code).reduce((t, r) => t + (r.wait || 0), 0); return w ? `<div class="ai-wait">🎙️ Có <b>${w}</b> đoạn ghi âm Shadowing chưa được tính điểm. <button class="btn sm primary" id="aiRegrade" data-aid="${esc(x.aid)}">✓ Tính điểm theo khối lượng</button><span class="muted" id="aiRgMsg"></span></div>` : ""; })()}<div id="wvBox"><p class="muted">Đang tải bài làm…</p></div>` : ""; })()}
        <form class="card sm-gradef" id="gForm"><h3>🏅 Chấm bài</h3><div class="grid g2"><label class="field">Điểm <small class="muted">(thang 10 · để trống nếu chỉ nhận xét)</small><span class="g10"><input id="gScore" type="number" inputmode="decimal" min="0" max="10" step="0.25" value="${esc(ten(x.score))}" placeholder="VD: 8.5"><b>/ 10</b><em id="gPct"></em></span>${x.score && ten(x.score) === "" ? `<small class="muted">Điểm cũ: ${esc(x.score)}</small>` : ""}</label></div><label class="field">Nhận xét<textarea id="gCmt" class="g-cmt" rows="6" maxlength="2000" placeholder="VD: Phát âm rõ, cần nói to hơn. Em chú ý âm cuối /s/ ở các từ số nhiều…">${esc(x.comment)}</textarea></label>
        <div class="btn-row"><button class="btn primary" id="gGo">Lưu & gửi cho học sinh</button></div><div class="auth-msg" id="gMsg2"></div></form>
        <div class="card sm-retf" id="rBox"></div>`, "wide");
      const rDraw = () => {
        $("rBox").innerHTML = x.ret
          ? `<h3>↩️ Đã trả bài <small class="muted">· ${esc(ago(x.retAt))}</small></h3><p class="td-ret">${esc(x.ret)}</p><p class="muted" style="margin:6px 0">Bài đang hiện lại ở mục “Cần làm” của học sinh. Em nộp lại thì bài mới thay bài này.</p><div class="btn-row"><button class="btn" id="rUndo">Huỷ trả bài</button></div><div class="auth-msg" id="rMsg"></div>`
          : `<details><summary><b>↩️ Trả bài</b> <small class="muted">– học sinh làm chưa đúng dạng bài cô yêu cầu</small></summary>
            <label class="field" style="margin-top:8px">Lý do / hướng dẫn làm lại<textarea id="rWhy" rows="3" maxlength="300" placeholder="VD: Cô yêu cầu quay video nói, em đang nộp ảnh chép tay. Em quay video nói 1 phút rồi nộp lại nhé."></textarea></label>
            <div class="as-chips">${["Bài chưa đúng dạng cô yêu cầu, em làm lại nhé.", "Ảnh mờ / thiếu trang, em chụp lại rõ và đủ các trang.", "Cô yêu cầu quay video, em quay video rồi nộp lại.", "Cô yêu cầu ghi âm, em ghi âm rồi nộp lại.", "Em nộp nhầm bài, em nộp đúng bài này nhé."].map((s) => `<button type="button" class="as-chip" data-rw="${esc(s)}">${esc(s)}</button>`).join("")}</div>
            <div class="btn-row" style="margin-top:8px"><button class="btn danger" id="rGo">↩ Trả bài cho học sinh</button></div><div class="auth-msg" id="rMsg"></div></details>`;
        $("rBox").querySelectorAll("[data-rw]").forEach((b) => (b.onclick = () => { $("rWhy").value = b.dataset.rw; }));
        const run = async (undo) => { const r = $("rMsg"); r.className = "auth-msg"; r.textContent = "Đang lưu…";
          try { const j = await K().api("returnSub", { sid: x.id, reason: undo ? "" : $("rWhy").value, undo: !!undo }); Object.assign(x, j.submission); rDraw(); const r2 = $("rMsg"); r2.className = "auth-msg ok"; r2.textContent = undo ? "Đã huỷ trả bài ✓" : "Đã trả bài ✓ – học sinh nhận thông báo 🔔 và thấy bài trong mục Cần làm."; draw(); }
          catch (err) { r.className = "auth-msg err"; r.textContent = srvMsg(err); } };
        if ($("rGo")) $("rGo").onclick = () => run(false);
        if ($("rUndo")) $("rUndo").onclick = () => run(true);
      };
      rDraw();
      const smx = wsOf(x.aid, x.code);
      if (smx) {
        if (!x.score) { $("gScore").placeholder = `Gợi ý: ${Math.round(smx.pct / 10 * 4) / 4}`; $("gScore").insertAdjacentHTML("afterend", `<button type="button" class="btn sm" id="gUseWeb" style="margin-top:6px">Dùng điểm web: ${smx.pct}%</button>`); $("gUseWeb").onclick = () => { $("gScore").value = Math.round(smx.pct / 10 * 4) / 4; $("gScore").oninput(); }; }
        resetBox(x.aid, x.code);
        K().api("webDetail", { aid: x.aid, code: x.code }).then((j) => { if ($("wvBox")) $("wvBox").innerHTML = webDetailHTML(j.web); }).catch((e) => { if ($("wvBox")) $("wvBox").innerHTML = `<p class="auth-msg err">${esc(srvMsg(e))}</p>`; });
      }
      if (x.img) K().api("submissionImg", { sid: x.id }).then((j) => { if (j.img && $("mvBox")) $("mvBox").innerHTML = mediaView(x, j.img); }).catch(() => {});
      $("gScore").oninput = () => { const v = $("gScore").value.trim(); $("gPct").textContent = v !== "" && +v >= 0 && +v <= 10 ? `= ${Math.round(+v * 10)}%` : ""; }; $("gScore").oninput();
        $("gForm").onsubmit = async (e) => {
        e.preventDefault(); const g = $("gMsg2");
        try { const sv = $("gScore").value.trim(); if (sv !== "" && !(+sv >= 0 && +sv <= 10)) { g.className = "auth-msg err"; g.textContent = "Điểm phải từ 0 đến 10."; return; }
          const j = await K().api("grade", { sid: x.id, score: sv === "" ? "" : `${+sv}/10`, comment: $("gCmt").value }); Object.assign(x, j.submission); g.className = "auth-msg ok"; g.textContent = "Đã lưu ✓ – học sinh nhận được thông báo 🔔 và thấy nhận xét trong mục Bài tập."; draw(); }
        catch (err) { g.className = "auth-msg err"; g.textContent = srvMsg(err); }
      };
    };
    const newForm = (pre) => {
      pre = pre || {};
      const sel = new Set(pre.types || ["anh"]);
      const ed = pre.edit || null;
      const m = modal(`<div class="as-fh"><h2 style="margin:0">${ed ? "✏️ Sửa bài tập" : "Giao bài mới"}</h2><span class="sp"></span><button type="button" class="btn" id="aPick">📚 ${ed ? "Thay bằng bài" : "Chọn"} từ kho bài tập ${esc(course ? course.name : "")}</button></div>
        ${ed ? `<p class="muted" style="margin:6px 0 0;font-size:13.5px">Bài nộp của học sinh vẫn giữ nguyên. Học sinh thấy nội dung và hạn mới ngay.</p>` : ""}
        <div class="grid g2" style="margin-top:12px"><label class="field">Tên bài<input id="aTitle" maxlength="120" placeholder="VD: Nói về gia đình em (Unit 2)"></label><label class="field">Link bài tập (không bắt buộc)<input id="aLink" type="url" placeholder="https://…"></label></div>
        <label class="field as-note" style="margin-top:12px">📌 Hướng dẫn cho học sinh <small class="muted">(dán link vào đây – học sinh bấm được)</small><textarea id="aNote" maxlength="500" rows="4" placeholder="VD: Workbook Unit 5 Speaking (page 49) – xem hướng dẫn tại https://…"></textarea></label>
        <p class="sm-ask" style="margin-top:14px">Học sinh nộp bài bằng: <small class="muted">(chọn một hoặc nhiều)</small></p>
        <div class="kpick">${KIND_ORDER.map((k) => `<button type="button" class="kp ${sel.has(k) ? "on" : ""}" data-k="${k}" style="--kc:${KIND[k].c}">${art(k)}<b>${KIND[k].l}</b><small>${KIND[k].s}</small><i>✓</i></button>`).join("")}</div>
        <div class="as-exam" id="aExamBox" hidden><label class="field">Chế độ làm bài trong Phòng thi<select id="aModeSel"><option value="">Luyện tập và Kiểm tra</option><option value="test">Chỉ Kiểm tra</option><option value="luyen">Chỉ Luyện tập</option></select></label>
          <label class="as-opt" style="margin-top:8px"><input type="checkbox" id="aLock"><span><b>🔒 Giao trước nhưng tạm khoá</b><small>Học sinh thấy bài nhưng chưa bắt đầu được, đến lúc cô bấm "Mở quyền làm".</small></span></label>
          <p class="muted" style="font-size:13px;margin:6px 0 0">Học sinh chỉ mở được đề này từ ngày giao đến hết hạn nộp. Ngoài khoảng đó, hoặc khi cô khoá, đề bị khoá.</p></div>
        <div class="gd-up"><b>🖼️ Ảnh hướng dẫn cho học sinh</b> <small class="muted">(không bắt buộc · tối đa 10 ảnh · VD: ảnh trang sách, ảnh mẫu bài làm)</small>
          <div class="gd-list" id="gdList"></div><label class="btn sm">＋ Thêm ảnh<input type="file" accept="image/*" multiple hidden id="gdIn"></label></div>
        <div class="grid g3 as-dates" style="margin-top:12px"><label class="field">Ngày giao<input id="aDate" type="date" value="${today}"></label><label class="field">⏰ Giờ giao <small class="muted">(bỏ trống = giao ngay)</small><input id="aTime" type="time" step="300"></label><label class="field">Hạn nộp<input id="aDue" type="date" value="${nextClassDay(cl, today)}"></label></div>
        <div class="btn-row"><button class="btn primary big" id="aGo">${ed ? "💾 Lưu thay đổi" : "📋 Giao cho cả lớp"}</button></div><div class="auth-msg" id="aMsg"></div>`, "wide");
      m.querySelectorAll(".kp").forEach((b) => (b.onclick = () => { const k = b.dataset.k; if (sel.has(k) && sel.size > 1) sel.delete(k); else sel.add(k); m.querySelectorAll(".kp").forEach((x) => x.classList.toggle("on", sel.has(x.dataset.k))); }));
      $("aDate").onchange = () => { if (!ed) $("aDue").value = nextClassDay(cl, $("aDate").value || today); };
      if (pre.title) $("aTitle").value = pre.title;
      if (pre.link) $("aLink").value = pre.link;
      if (pre.note) $("aNote").value = pre.note;
      $("aModeSel").value = pre.mode || ""; $("aLock").checked = !!pre.lock;
      const syncExam = () => { $("aExamBox").hidden = !K().parseTarget($("aLink").value.trim()); }; $("aLink").oninput = syncExam; syncExam();
      if (pre.date) { $("aDate").value = pre.date; $("aDue").value = pre.due || nextClassDay(cl, pre.date); }
      if (pre.time) $("aTime").value = pre.time;
      const gKeep = (pre.guide || []).slice(), gAdd = [];
      const gDraw = () => { $("gdList").innerHTML = gKeep.map((f, i) => `<span class="gd-th"><img src="${driveThumb(f.id, 200)}" alt=""><button type="button" data-gk="${i}" aria-label="Bỏ ảnh">✕</button></span>`).join("") + gAdd.map((f, i) => `<span class="gd-th"><img src="${f.url}" alt=""><button type="button" data-ga="${i}" aria-label="Bỏ ảnh">✕</button></span>`).join("");
        $("gdList").querySelectorAll("[data-gk]").forEach((b) => (b.onclick = () => { gKeep.splice(+b.dataset.gk, 1); gDraw(); }));
        $("gdList").querySelectorAll("[data-ga]").forEach((b) => (b.onclick = () => { URL.revokeObjectURL(gAdd[+b.dataset.ga].url); gAdd.splice(+b.dataset.ga, 1); gDraw(); })); };
      $("gdIn").onchange = async (e) => { for (const f0 of [...e.target.files]) { if (gKeep.length + gAdd.length >= 10) break; const f = await shrinkImage(f0); gAdd.push({ file: f, url: URL.createObjectURL(f) }); } e.target.value = ""; gDraw(); };
      gDraw();
      const gUpload = async (b) => { const up = []; for (let i = 0; i < gAdd.length; i++) { b.textContent = `Đang tải ảnh ${i + 1}/${gAdd.length}…`; up.push(await uploadOne("", gAdd[i].file, null, { cls: cl.id })); } return gKeep.concat(up); };
      $("aPick").onclick = () => pickFromBank(cl, (it) => newForm(Object.assign({}, it, { types: it.types || (it.link ? ["xong"] : ["anh"]), guide: gKeep }, ed ? { edit: ed, date: $("aDate").value, time: $("aTime").value, due: $("aDue").value, lock: $("aLock").checked } : {})));
      $("aGo").onclick = async () => {
        const b = $("aGo"), msg = $("aMsg");
        const types = [...$("djModal").querySelectorAll(".kp.on")].map((x) => x.dataset.k);
        b.disabled = true; b.textContent = ed ? "Đang lưu…" : "Đang giao…";
        if (ed) {
          try { const guide = await gUpload(b); b.textContent = "Đang lưu…"; const j = await K().api("updateAssignment", { aid: ed, guide, title: $("aTitle").value, link: $("aLink").value.trim(), date: $("aDate").value, time: $("aTime").value, due: $("aDue").value, note: $("aNote").value, types, mode: $("aModeSel").value, lock: $("aLock").checked }); const i = asg.findIndex((x) => x.id === ed); if (i >= 0) asg[i] = j.assignment; cur = ed; close(); toast(`<span class="big">✏️</span><div><b>Đã lưu bài tập</b><small>Hạn mới: ${dayLbl(j.assignment.due)}</small></div>`, true); draw(); }
          catch (err) { b.disabled = false; b.textContent = "💾 Lưu thay đổi"; msg.className = "auth-msg err"; msg.textContent = srvMsg(err); }
          return;
        }
        try { const guide = await gUpload(b); b.textContent = "Đang giao…"; const j = await K().api("createAssignment", { id: cl.id, guide, title: $("aTitle").value, link: $("aLink").value.trim(), date: $("aDate").value, time: $("aTime").value, due: $("aDue").value, note: $("aNote").value, types, mode: $("aModeSel").value, lock: $("aLock").checked }); asg.push(j.assignment); cur = j.assignment.id; close(); toast(`<span class="big">📋</span><div><b>Đã giao bài</b><small>${esc(j.assignment.title || "Bài tập")}</small></div>`, true); draw(); }
        catch (err) { b.disabled = false; b.textContent = "📋 Giao cho cả lớp"; msg.className = "auth-msg err"; msg.textContent = srvMsg(err); }
      };
    };
    try { const j = await K().api("assignments", { id: cl.id }); asg = j.assignments || []; subs = j.submissions || []; web = j.web || []; draw(); if (opt && opt.pre && !RO) newForm(opt.pre); }
    catch (e) { $("pfMain").innerHTML = `<div class="card empty">${esc(srvMsg(e))}</div>`; $("pfList").innerHTML = ""; }
  }

  /* Kho bài tập theo khoá: trạm Phòng thi ảo theo Unit, BTVN từng buổi, kho đề KET/PET */
  let UNITCAT = null, KETCAT = null, KBCAT = null, PETCAT = null, SHCAT = null, WBCAT = null, UCONTENT = null;
  /* Trò chơi cho phép giáo viên tự chọn chủ đề + từng câu: w = từ vựng, g = câu ngữ pháp; max = số câu tối đa */
  const CFG = { vocab: { k: "w", min: 4 }, lw: { k: "w", min: 2, def: 8 }, memory: { k: "w", min: 2, max: 10, def: 6 }, hangman: { k: "w", min: 1, one: true, def: 5 }, taboo: { k: "w", min: 1, def: 5 },
    grammar: { k: "g", min: 1 }, errorhunt: { k: "g", min: 1 }, mystery: { k: "wg", min: 2, max: 12, def: 7 }, millionaire: { k: "wg", min: 3, max: 15, def: 8 }, jeopardy: { k: "wg", min: 2, maxW: 5, maxG: 5 }, speed: { k: "wg", min: 4, def: 12 } };
  const siteBase = () => location.href.split("#")[0].replace(/[^/]*$/, "");
  async function pickFromBank(cl, onPick) {
    const app = window.IVY_APP, c = app.C[cl.course];
    const tabs = [["unit", "🎯 Phòng thi ảo theo Unit"]];
    const WBLV = { bu: "a1", ko: "a2" }[cl.course];
    if (WBLV) tabs.push(["wb", "📒 Workbook"]);
    if (cl.course === "bu") tabs.push(["nghe", "🎧 Luyện nghe"], ["doc", "📖 Luyện đọc"]);
    if (c && c.sessions) tabs.push(["buoi", "📘 Bài về nhà theo buổi"]);
    if (["bu", "ko"].includes(cl.course)) tabs.push(["ket", "📝 Kho đề KET"]);
    if (cl.course === "bo") tabs.push(["pet", "📗 Kho đề PET"]);
    tabs.push(["room", "⚡ Phòng luyện đề nhanh"]);
    tabs.push(["shadow", "🗣️ Shadowing"]);
    let tab = tabs[0][0];
    const m = modal(`<h2 style="margin-top:0">📚 Kho bài tập · ${esc(c ? c.name + " " + c.cefr : cl.course)}</h2>
      <div class="dj-tabs pk-tabs">${tabs.map(([k, l]) => `<button data-pk="${k}" class="${k === tab ? "on" : ""}">${l}</button>`).join("")}</div>
      <input class="pk-q" id="pkQ" placeholder="Tìm theo tên bài, chủ đề, từ khoá…"><div id="pkBody" class="pk-body">Đang tải…</div>`, "wide");
    const base = siteBase();
    const pick = (it) => { close(); onPick(it); };
    const LSEL = new Set(); // lesson Luyện nghe được tick để giao nhiều bài một lúc
    const dates = c && c.sessions && cl.start && (cl.days || []).length ? app.schedule(c, { start: cl.start, days: cl.days , plan: cl.plan }) : null;
    /* Màn chọn chủ đề (Unit) + từng câu hỏi cho một trò chơi */
    const configAct = async (lv, u, a) => {
      const body = $("pkBody"), cfg = CFG[a.type];
      body.innerHTML = "Đang tải nội dung…"; $("pkQ").hidden = true;
      UCONTENT = UCONTENT || (await fetch("phong-thi/content-units.json").then((r) => r.json()).catch(() => null));
      const UL = UCONTENT && UCONTENT.levels[lv.id];
      if (!UL) { body.innerHTML = `<p class="muted">Chưa tải được nội dung Unit. Cô thử lại sau nhé.</p>`; return; }
      const useW = cfg.k.includes("w"), useG = cfg.k.includes("g");
      const okW = (w) => !cfg.one || /^[a-z]+$/i.test(w[0]);
      const itemsOf = (n) => { const x = UL.find((y) => y.n === n) || { w: [], g: [] }, out = [];
        if (useW) x.w.forEach((id) => (UCONTENT.sets[id] || { w: [] }).w.forEach((w, i) => okW(w) && out.push({ key: `w:${id}.${i}`, t: "w", en: w[0], vi: w[1] })));
        if (useG) x.g.forEach((id) => (UCONTENT.gram[id] || { i: [] }).i.forEach((g, i) => out.push({ key: `g:${id}.${i}`, t: "g", en: g[0], vi: g[1] })));
        return out; };
      const units = new Set([u.n]), chosen = new Set();
      const cap = (list) => { let nw = 0, ng = 0, n = 0; const W = list.filter((x) => x.t === "w"), G = list.filter((x) => x.t === "g"), mix = []; for (let i = 0; i < Math.max(W.length, G.length); i++) { if (W[i]) mix.push(W[i]); if (G[i]) mix.push(G[i]); } const lim = cfg.def || cfg.max; return mix.filter((it) => { if (lim && n >= lim) return false; if (it.t === "w" && cfg.maxW && nw >= cfg.maxW) return false; if (it.t === "g" && cfg.maxG && ng >= cfg.maxG) return false; n++; it.t === "w" ? nw++ : ng++; return true; }); };
      cap(itemsOf(u.n)).forEach((it) => chosen.add(it.key));
      const uLbl = (n) => { const x = lv.units.find((y) => y.n === n); return x ? `${x.name} · ${x.title}` : "Unit " + n; };
      const counts = () => { let w = 0, g = 0; chosen.forEach((k) => (k[0] === "w" ? w++ : g++)); return { w, g, n: w + g }; };
      const limitMsg = () => { const c = counts();
        if (cfg.max && c.n > cfg.max) return `Trò này tối đa ${cfg.max} câu.`;
        if (cfg.maxW && c.w > cfg.maxW) return `Bảng Jeopardy tối đa ${cfg.maxW} câu từ vựng.`;
        if (cfg.maxG && c.g > cfg.maxG) return `Bảng Jeopardy tối đa ${cfg.maxG} câu ngữ pháp.`;
        if (c.n < cfg.min) return `Cần chọn ít nhất ${cfg.min} ${useG && !useW ? "câu" : useW && !useG ? "từ" : "câu"}.`;
        return ""; };
      const render = () => {
        const all = [...units].sort((p, q) => p - q);
        body.innerHTML = `<div class="pk-cfg"><div class="pk-cfh"><button class="btn sm" id="cfBack">‹ Kho bài</button><div><b>🎯 ${esc(a.title)}</b><small>${esc(a.label)} · ${esc(uLbl(u.n))}</small></div></div>
          <p class="pk-step">1 · Chủ đề <small>(chọn một hoặc nhiều Unit)</small></p>
          <div class="pk-chips">${lv.units.map((x) => `<button class="pk-chip ${units.has(x.n) ? "on" : ""}" data-un="${x.n}">${esc(x.name)}<small>${esc(x.title)}</small></button>`).join("")}</div>
          <p class="pk-step">2 · Chọn ${useW && useG ? "từ vựng và câu ngữ pháp" : useW ? "từ vựng" : "câu ngữ pháp"} <small>${cfg.one ? "(trò Đoán chữ chỉ dùng từ đơn)" : ""}</small></p>
          ${all.map((n) => { const its = itemsOf(n), on = its.filter((it) => chosen.has(it.key)).length;
            return `<div class="pk-src"><div class="pk-srh"><b>${esc(uLbl(n))}</b><small>${on}/${its.length} đã chọn</small><span class="sp"></span><button class="btn sm" data-all="${n}">Chọn hết</button><button class="btn sm" data-none="${n}">Bỏ hết</button></div>
              ${its.length ? `<div class="pk-its">${its.map((it) => `<label class="pk-it ${it.t}"><input type="checkbox" data-k="${esc(it.key)}" ${chosen.has(it.key) ? "checked" : ""}><span><b>${esc(it.en)}</b><small>${it.t === "g" ? "→ " : ""}${esc(it.vi)}</small></span></label>`).join("")}</div>` : `<p class="muted" style="margin:4px 0">Unit này chưa có nội dung phù hợp cho trò này.</p>`}</div>`; }).join("")}
          <div class="pk-cff"><span id="cfCount"></span><span class="sp"></span><label class="pk-rnd">Lấy ngẫu nhiên <input type="number" id="cfN" min="1" max="99" value="${Math.min(cfg.max || 10, 10)}"> câu</label><button class="btn sm" id="cfRnd">🎲</button><button class="btn primary" id="cfGo">✓ Dùng bộ câu này</button></div><div class="auth-msg" id="cfMsg"></div></div>`;
        const upd = () => { const c = counts(), lm = limitMsg();
          $("cfCount").innerHTML = `Đã chọn <b>${c.n}</b> câu${useW && useG ? ` <small>(${c.w} từ vựng + ${c.g} ngữ pháp)</small>` : ""}`;
          $("cfMsg").className = "auth-msg" + (lm ? " err" : ""); $("cfMsg").textContent = lm; $("cfGo").disabled = !!lm; };
        $("cfBack").onclick = () => { $("pkQ").hidden = false; draw(); };
        body.querySelectorAll("[data-un]").forEach((b) => (b.onclick = () => { const n = +b.dataset.un;
          if (units.has(n)) { if (units.size === 1) return; units.delete(n); itemsOf(n).forEach((it) => chosen.delete(it.key)); } else units.add(n); render(); }));
        body.querySelectorAll("[data-all]").forEach((b) => (b.onclick = () => { itemsOf(+b.dataset.all).forEach((it) => chosen.add(it.key)); render(); }));
        body.querySelectorAll("[data-none]").forEach((b) => (b.onclick = () => { itemsOf(+b.dataset.none).forEach((it) => chosen.delete(it.key)); render(); }));
        body.querySelectorAll("[data-k]").forEach((x) => (x.onchange = () => { x.checked ? chosen.add(x.dataset.k) : chosen.delete(x.dataset.k); upd();
          const sh = x.closest(".pk-src").querySelector(".pk-srh small"), its = x.closest(".pk-src").querySelectorAll("[data-k]"); sh.textContent = `${[...its].filter((y) => y.checked).length}/${its.length} đã chọn`; }));
        $("cfRnd").onclick = () => { const pool = all.flatMap(itemsOf); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
          let n = Math.max(1, +$("cfN").value || 1); if (cfg.max) n = Math.min(n, cfg.max);
          chosen.clear(); let nw = 0, ng = 0; pool.forEach((it) => { if (chosen.size >= n) return; if (it.t === "w" && cfg.maxW && nw >= cfg.maxW) return; if (it.t === "g" && cfg.maxG && ng >= cfg.maxG) return; chosen.add(it.key); it.t === "w" ? nw++ : ng++; }); render(); };
        $("cfGo").onclick = () => {
          const grp = { w: {}, g: {} };
          all.flatMap(itemsOf).filter((it) => chosen.has(it.key)).forEach((it) => { const [id, i] = it.key.slice(2).split("."); (grp[it.t][id] = grp[it.t][id] || []).push(i); });
          const enc = (o) => Object.entries(o).map(([id, ix]) => [id, ...ix].join(".")).join("~");
          const c = counts(), names = all.map((n) => (lv.units.find((y) => y.n === n) || {}).name || "Unit " + n);
          let link = `${base}phong-thi/?lv=${lv.id}&u=${u.n}&act=${encodeURIComponent(a.id)}`;
          if (c.w) link += "&w=" + enc(grp.w); if (c.g) link += "&g=" + enc(grp.g);
          pick({ title: `${names.join(" + ")} · ${a.title} · ${c.n} câu`.slice(0, 120), link, note: `${a.label} – ${c.n} câu cô chọn${useW && useG ? ` (${c.w} từ vựng, ${c.g} ngữ pháp)` : ""}, chủ đề ${all.map(uLbl).join("; ")}`.slice(0, 500) });
        };
        upd();
      };
      render();
    };
    const KSEL = new Map();
    const draw = async () => {
      const q = ($("pkQ").value || "").toLowerCase().trim(), body = $("pkBody");
      const hit = (t) => !q || t.toLowerCase().includes(q);
      if (tab === "unit") {
        UNITCAT = UNITCAT || (await fetch("phong-thi/catalog-units.json").then((r) => r.json()).catch(() => []));
        const lv = UNITCAT.find((l) => l.id === (c && c.exam)) || null;
        if (!lv) { body.innerHTML = `<p class="muted">Chưa có trạm luyện cho khoá này.</p>`; return; }
        const SECS = [["V", "Vocabulary", "📚"], ["G", "Grammar", "🧩"], ["R", "Reading", "📖"], ["L", "Listening", "🎧"], ["S", "Speaking", "🗣️"], ["W", "Writing", "✍️"], ["C", "Unit check", "🏁"]];
        const SEC_OF = { rd: "R", ls: "L", lsv: "L", wp: "W", vocab: "V", memory: "V", hangman: "V", lw: "L", taboo: "V", grammar: "G", sort: "G", errorhunt: "G", gapbank: "V", scramble: "R", dict: "L", shadow: "L", wheel: "S", talk: "S", letter: "W", millionaire: "C", mystery: "C", ipa: "S", tfng: "R", gap: "V", escape: "C", jeopardy: "C", speed: "C" };
        const secs = (u) => SECS.map(([k, n, ic]) => ({ k, n, ic, acts: u.acts.filter((a) => SEC_OF[a.type] === k) })).filter((x) => x.acts.length);
        body.innerHTML = lv.units.map((u) => { const ss = secs(u).filter((x) => hit(u.name + " " + u.title + " " + u.topic + " " + x.n + " " + x.acts.map((a) => a.title + " " + a.label).join(" "))); if (!ss.length && !hit(u.name + " " + u.title + " " + u.topic)) return "";
          return `<details class="pk-unit" ${q ? "open" : ""}><summary><b>${esc(u.name)} · ${esc(u.title)}</b><small>${esc(u.topic)} · ${secs(u).length} phần · ${u.acts.length} trạm</small></summary>
            <button class="pk-item whole" data-u="${u.n}"><span>🗂️</span><b>Cả ${esc(u.name)}</b><small>Mở trang Unit, em làm lần lượt tất cả các phần</small></button>
            ${ss.map((x) => `<button class="pk-item" data-u="${u.n}" data-sec="${x.k}"><span>${x.ic}</span><b>${esc(x.n)}</b><small>${x.acts.length} trạm: ${esc(x.acts.map((a) => a.label).join(" · "))}</small></button>`).join("")}
            ${u.acts.some((a) => CFG[a.type]) ? `<div class="pk-cfrow"><small>⚙️ Giao một trò chơi với chủ đề và số câu cô tự chọn:</small>${u.acts.filter((a) => CFG[a.type]).map((a) => `<button class="btn sm" data-cu="${u.n}" data-cfa="${esc(a.id)}">${esc(a.title)}</button>`).join("")}</div>` : ""}</details>`; }).join("") || `<p class="muted">Không tìm thấy.</p>`;
        body.querySelectorAll("[data-cfa]").forEach((b) => (b.onclick = () => { const u = lv.units.find((x) => x.n === +b.dataset.cu); configAct(lv, u, u.acts.find((x) => x.id === b.dataset.cfa)); }));
        body.querySelectorAll("[data-u]").forEach((b) => (b.onclick = () => {
          const u = lv.units.find((x) => x.n === +b.dataset.u), x = b.dataset.sec ? secs(u).find((y) => y.k === b.dataset.sec) : null;
          pick({ title: x ? `${u.name} · ${x.n}` : `${u.name} · ${u.title}`, link: `${base}phong-thi/?lv=${lv.id}&u=${u.n}${x ? "&sec=" + x.k : ""}`, note: x ? `Làm ${x.acts.length} trạm phần ${x.n} của ${u.name} trong Phòng thi ảo: ${x.acts.map((a) => a.label).join(", ")}` : `Làm hết các trạm ${u.name} trong Phòng thi ảo (${u.topic})` });
        }));
      } else if (tab === "wb") {
        WBCAT = WBCAT || (await fetch("bai-tap/workbook/catalog.json").then((r) => r.json()).catch(() => []));
        const lv = WBCAT.find((l) => l.id === WBLV);
        if (!lv) { body.innerHTML = `<p class="muted">Chưa tải được Workbook online.</p>`; return; }
        body.innerHTML = `<p class="muted" style="margin:0 0 10px">Bài tập Workbook ${esc(lv.book)} làm trên web: máy chấm ngay từng câu, bài viết lưu nguyên văn để thầy cô chấm. Giao cả Unit hoặc từng phần.</p>` + (lv.units.map((u) => {
          const ss = u.secs.filter((x) => hit(`${u.name} ${u.title} ${u.topic} ${x.n} ${x.t}`)); if (!ss.length && !hit(`${u.name} ${u.title} ${u.topic}`)) return "";
          return `<details class="pk-unit" ${q ? "open" : ""}><summary><b>${esc(u.name)} · ${esc(u.title)}</b><small>${esc(u.topic)} · ${u.secs.length} phần · ${u.items} câu</small></summary>
            <button class="pk-item whole" data-wu="${u.n}"><span>🗂️</span><b>Cả ${esc(u.name)}</b><small>Em làm lần lượt ${u.secs.length} phần: ${esc(u.secs.map((x) => x.n).join(" · "))}</small></button>
            ${(ss.length ? ss : u.secs).map((x) => `<button class="pk-item" data-wu="${u.n}" data-ws="${x.k}"><span>${x.ic}</span><b>${esc(x.n)}</b><small>${esc(x.t)} · ${x.items} câu${x.write ? " + bài viết" : ""}${x.audio ? " · có nghe" : ""}</small></button>`).join("")}</details>`; }).join("") || `<p class="muted">Không tìm thấy.</p>`);
        body.querySelectorAll("[data-wu]").forEach((b) => (b.onclick = () => {
          const u = lv.units.find((x) => x.n === +b.dataset.wu), x = b.dataset.ws ? u.secs.find((y) => y.k === b.dataset.ws) : null;
          pick({ title: `Workbook ${u.name} · ${x ? x.n : u.title}`, link: `${base}bai-tap/workbook/?lv=${lv.id}&u=${u.n}${x ? "&sec=" + x.k : ""}`,
            note: x ? `Làm phần ${x.n} (${x.t}) Workbook ${u.name} trên web rồi bấm "Chấm điểm" – kết quả tự gửi cho thầy cô.${x.write ? " Phần này có bài viết, thầy cô sẽ chấm." : ""}` : `Làm đủ ${u.secs.length} phần Workbook ${u.name} "${u.title}" trên web, mỗi phần bấm "Chấm điểm" – kết quả tự gửi cho thầy cô.` });
        }));
      } else if (tab === "nghe") {
        if (!window.LN_UNITS) await new Promise((res) => { const sc = document.createElement("script"); sc.src = "bai-tap/luyen-nghe/data.js"; sc.onload = sc.onerror = res; document.head.appendChild(sc); });
        const LU = window.LN_UNITS || [];
        if (!LU.length) { body.innerHTML = `<p class="muted">Chưa tải được bài Luyện nghe.</p>`; return; }
        const LA = [["mcq", "Nghe hiểu", "❓"], ["gap", "Điền từ", "✏️"], ["dict", "Chép chính tả", "🎧"], ["ord", "Xếp câu", "🧩"], ["qk", "Nghe nhanh", "⚡"]];
        const LAof = (u) => (u.goc ? u.acts.map((a) => [a.k, a.n, a.t === "rep" ? "🗣️" : "🎧"]) : LA);
        body.innerHTML = `<p class="muted" style="margin:0 0 10px">Bài nghe A1 có giọng đọc (Lesson "audio sách" dùng audio gốc Headway phát từ Drive): máy chấm ngay, kết quả từng câu tự gửi cho thầy cô. Giao cả lesson hoặc từng dạng bài; dạng "Nhắc lại & thu âm" học sinh gửi bài thu cho thầy cô nghe, không chấm điểm.</p>` + (LU.map((u) => {
          const A = LAof(u);
          if (!hit(`${u.n} ${u.t} ${u.vn} ${A.map((a) => a[1]).join(" ")}`)) return "";
          return `<div class="pk-mrow"><label class="pk-ck" title="Chọn để giao nhiều lesson một lúc"><input type="checkbox" data-lm="${u.id}" ${LSEL.has(u.id) ? "checked" : ""}></label><details class="pk-unit" ${q ? "open" : ""}><summary><b>${esc(u.n)} · ${esc(u.t)}</b><small>${esc(u.vn)} · ${A.length} dạng bài</small></summary>
            <button class="pk-item whole" data-lu="${u.id}"><span>🗂️</span><b>Cả ${esc(u.n)}</b><small>Em làm lần lượt ${A.length} dạng: ${esc(A.map((a) => a[1]).join(" · "))}</small></button>
            ${A.map(([k, n, ic]) => `<button class="pk-item" data-lu="${u.id}" data-la="${k}"><span>${ic}</span><b>${esc(n)}</b><small>${esc(u.n)} · ${esc(u.t)}</small></button>`).join("")}</details></div>`; }).join("") || `<p class="muted">Không tìm thấy.</p>`);
        const multiBar = `<div class="pk-multi"><span>☑️ <b>Giao nhiều lesson:</b> tick ô vuông cạnh các lesson rồi bấm</span><button class="btn primary sm" id="lnMulti" ${LSEL.size ? "" : "disabled"}>📤 Giao ${LSEL.size} lesson đã chọn</button></div>`;
        body.insertAdjacentHTML("afterbegin", multiBar);
        body.querySelectorAll("[data-lm]").forEach((x) => (x.onchange = () => { x.checked ? LSEL.add(x.dataset.lm) : LSEL.delete(x.dataset.lm); const b = $("lnMulti"); b.disabled = !LSEL.size; b.textContent = `📤 Giao ${LSEL.size} lesson đã chọn`; }));
        $("lnMulti").onclick = () => {
          const sel = LU.filter((u) => LSEL.has(u.id)); if (!sel.length) return;
          if (sel.length === 1) { const u = sel[0], A = LAof(u); pick({ title: `Luyện nghe ${u.n} · ${u.t}`, link: `${base}bai-tap/luyen-nghe/?u=${u.id}`, note: `Làm đủ ${A.length} dạng bài Luyện nghe ${u.n} "${u.t}" – mỗi dạng xong sẽ tự gửi kết quả cho thầy cô.` }); return; }
          const parts = sel.reduce((t, u) => t + LAof(u).length, 0);
          pick({ title: `Luyện nghe ${sel.map((u) => u.n.replace(/^Lesson\s*/i, "L")).join(" + ")}`, link: `${base}bai-tap/luyen-nghe/?u=${sel.map((u) => u.id).join(",")}`,
            note: `Làm ${sel.length} lesson Luyện nghe: ${sel.map((u) => `${u.n} "${u.t}"`).join(", ")}. Mỗi lesson làm đủ các dạng bài (tổng ${parts} phần) – mỗi dạng xong sẽ tự gửi kết quả cho thầy cô.` });
        };
        body.querySelectorAll("[data-lu]").forEach((b) => (b.onclick = () => {
          const u = LU.find((x) => x.id === b.dataset.lu), A = LAof(u), a = A.find((x) => x[0] === b.dataset.la);
          pick({ title: `Luyện nghe ${u.n} · ${a ? a[1] : u.t}`, link: `${base}bai-tap/luyen-nghe/?u=${u.id}${a ? "&act=" + a[0] : ""}`,
            note: a ? `Mở bài Luyện nghe ${u.n} "${u.t}", nghe audio rồi làm dạng ${a[1]} – kết quả tự gửi cho thầy cô.` : `Làm đủ ${A.length} dạng bài Luyện nghe ${u.n} "${u.t}" (${A.map((x) => x[1]).join(", ")}) – mỗi dạng xong sẽ tự gửi kết quả cho thầy cô.` });
        }));
      } else if (tab === "doc") {
        if (!window.LD_UNITS) await new Promise((res) => { const sc = document.createElement("script"); sc.src = "bai-tap/luyen-doc/data.js?v=202612160100"; sc.onload = sc.onerror = res; document.head.appendChild(sc); });
        const DU = window.LD_UNITS || [];
        if (!DU.length) { body.innerHTML = `<p class="muted">Chưa tải được bài Luyện đọc.</p>`; return; }
        body.innerHTML = `<p class="muted" style="margin:0 0 10px">Bài đọc A1 kèm trò chơi: máy chấm theo lần trả lời đầu, kết quả từng câu tự gửi cho thầy cô. Phần viết gửi nguyên văn để thầy cô chấm.</p>` + (DU.map((u) => {
          if (!hit(`${u.n} ${u.t} ${u.vn} ${u.acts.map((a) => a.n).join(" ")}`)) return "";
          return `<details class="pk-unit" ${q ? "open" : ""}><summary><b>${esc(u.n)} · ${esc(u.t)}</b><small>${esc(u.vn)} · ${u.acts.length} dạng bài</small></summary>
            <button class="pk-item whole" data-du="${u.id}"><span>🗂️</span><b>Cả ${esc(u.n)}</b><small>Em làm lần lượt ${u.acts.length} dạng: ${esc(u.acts.map((a) => a.n).join(" · "))}</small></button>
            ${u.acts.map((a) => `<button class="pk-item" data-du="${u.id}" data-da="${a.k}"><span>${a.ic}</span><b>${esc(a.n)}</b><small>${esc(u.n)} · ${esc(u.t)}</small></button>`).join("")}</details>`; }).join("") || `<p class="muted">Không tìm thấy.</p>`);
        body.querySelectorAll("[data-du]").forEach((b) => (b.onclick = () => {
          const u = DU.find((x) => x.id === b.dataset.du), a = u.acts.find((x) => x.k === b.dataset.da);
          pick({ title: `Luyện đọc ${u.n} · ${a ? a.n : u.t}`, link: `${base}bai-tap/luyen-doc/?u=${u.id}${a ? "&act=" + a.k : ""}`,
            note: a ? `Mở bài Luyện đọc ${u.n} "${u.t}", đọc bài rồi làm dạng ${a.n} – kết quả tự gửi cho thầy cô.` : `Đọc bài rồi làm đủ ${u.acts.length} dạng bài Luyện đọc ${u.n} "${u.t}" (${u.acts.map((x) => x.n).join(", ")}) – mỗi dạng xong sẽ tự gửi kết quả cho thầy cô.` });
        }));
      } else if (tab === "buoi") {
        const today = K().isoDay(new Date());
        const rows = c.sessions.map((ss, i) => ({ ss, i, d: dates ? K().isoDay(dates[i]) : null })).filter((r) => app.has(r.ss.after) || app.has(r.ss.before)).filter((r) => hit(`buổi ${r.ss.session_no} ${r.ss.focus} ${r.ss.after || ""} ${r.ss.before || ""}`));
        const near = rows.findIndex((r) => r.d && r.d >= today);
        body.innerHTML = rows.map((r, k) => `<div class="pk-sess ${k === near ? "near" : ""}" ${k === near ? 'id="pkNear"' : ""}><div class="pk-sh"><b>Buổi ${r.ss.session_no}</b>${r.d ? `<small>${dayLbl(r.d)}</small>` : ""}<span>${esc(r.ss.focus || "")}</span></div>
            ${app.has(r.ss.after) ? `<button class="pk-item" data-s="${r.i}" data-k="after"><span>📝</span><b>Về nhà</b><small>${esc(r.ss.after)}</small></button>` : ""}
            ${app.has(r.ss.before) ? `<button class="pk-item" data-s="${r.i}" data-k="before"><span>📖</span><b>Chuẩn bị</b><small>${esc(r.ss.before)}</small></button>` : ""}</div>`).join("") || `<p class="muted">Không tìm thấy.</p>`;
        body.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => {
          const i = +b.dataset.s, ss = c.sessions[i], k = b.dataset.k;
          const d = dates ? (k === "after" ? K().isoDay(dates[i]) : i ? K().isoDay(dates[i - 1]) : null) : null;
          const due = dates ? (k === "after" ? (dates[i + 1] ? K().isoDay(dates[i + 1]) : null) : K().isoDay(dates[i])) : null;
          pick({ title: `${k === "after" ? "Bài về nhà" : "Chuẩn bị"} buổi ${ss.session_no}${ss.focus ? " · " + ss.focus : ""}`.slice(0, 120), link: "", note: ss[k], date: d && d >= today ? d : null, due: d && d >= today ? due : null });
        }));
        if (!q && $("pkNear")) $("pkNear").scrollIntoView({ block: "center" });
      } else if (tab === "ket") {
        KETCAT = KETCAT || (await fetch("phong-thi/ket/catalog.json").then((r) => r.json()).catch(() => []));
        KBCAT = KBCAT || (await fetch("phong-thi/ket-sach/books.json").then((r) => r.json()).catch(() => []));
        const KBS = { rw: "Reading & Writing", l: "Listening", s: "Speaking" };
        const P = [["", "Cả đề"], ["l", "Listening"], ["rw", "Reading & Writing"], ["s", "Speaking"]];
        const CH = [["Reading", ["rw1", "rw2", "rw3", "rw4", "rw5"]], ["Writing", ["rw6", "rw7"]], ["Listening", ["l1", "l2", "l3", "l4", "l5"]], ["Speaking", ["s"]]];
        const tokLbl = (k) => (k === "s" ? "Nói" : "P" + k.replace(/\D/g, ""));
        const tl = (t) => (t[1] === "00" ? `Đề tổng hợp ${t[2]}` : `Đề ${+t[1]}.${t[2]}`);
        const dn = (id) => { const t = KETCAT.find((x) => x[0] === id); return t ? tl(t) : id; };
        const human = (id, ks) => { const g = { rw: [], l: [] }; let sp = false; ks.forEach((k) => (k === "s" ? (sp = true) : g[k.replace(/\d/g, "")].push(k.replace(/\D/g, ""))));
          return [g.rw.length ? `Reading & Writing P${g.rw.join(", ")}` : "", g.l.length ? `Listening P${g.l.join(", ")}` : "", sp ? "Speaking" : ""].filter(Boolean).join(" + "); };
        const order = (ks) => [...ks].sort((x, y) => CH.flatMap((c) => c[1]).indexOf(x) - CH.flatMap((c) => c[1]).indexOf(y));
        const basket = () => {
          const ids = [...KSEL.keys()].filter((id) => KSEL.get(id).size).sort(), n = ids.reduce((s, id) => s + KSEL.get(id).size, 0);
          $("pkBasket").innerHTML = n ? `<div class="pk-bk-list">${ids.map((id) => `<span><b>${dn(id)}</b> ${esc(human(id, order(KSEL.get(id))))}</span>`).join("")}</div>
            <div class="pk-bk-go"><button class="btn sm" id="pkClr">Xoá chọn</button><button class="btn primary" id="pkSetGo">✓ Giao ${n} part đã chọn</button></div>`
            : `<small class="muted">🧩 Chọn part lẻ: bấm vào số part (P1, P2…) ở các đề bên trên, có thể chọn từ nhiều đề khác nhau.</small>`;
          if (!n) return;
          $("pkClr").onclick = () => { KSEL.clear(); draw(); };
          $("pkSetGo").onclick = () => {
            const code = ids.map((id) => [id, ...order(KSEL.get(id))].join(".")).join("~");
            const desc = ids.map((id) => `${dn(id)} ${human(id, order(KSEL.get(id)))}`);
            const sp = ids.some((id) => KSEL.get(id).has("s")), onlySp = ids.every((id) => [...KSEL.get(id)].every((k) => k === "s"));
            pick({ title: `KET · ${desc.join("; ")}`.slice(0, 120), link: `${base}phong-thi/ket/#bo/${code}`,
              note: `Làm ${n} part: ${desc.join("; ")}. Bấm vào từng đề để làm, điểm từng part tự gửi cho thầy cô.${sp ? " Phần Speaking: ghi âm câu trả lời rồi nộp." : ""}`.slice(0, 500), types: onlySp ? ["audio"] : sp ? ["xong", "audio"] : null });
            KSEL.clear(); };
        };
        const kbHtml = KBCAT.map((b) => { const ts = b.tests.filter((t) => hit(`${b.title} test ${t.n} sách`)); return ts.length ? `<details class="pk-unit" ${q ? "open" : ""}><summary><b>${b.icon} ${esc(b.title)}</b><small>${esc(b.pub)}</small></summary><p class="muted" style="margin:6px 0">${esc(b.note || "")}</p><div class="pk-grid">${ts.map((t) => `<div class="pk-test"><b>Test ${t.n}</b><div>${t.sk.map((k) => `<button class="btn sm" data-kb="${esc(t.id)}" data-kbs="${k}">${KBS[k]}</button>`).join("")}</div></div>`).join("")}</div></details>` : ""; }).join("");
        body.innerHTML = `${kbHtml ? `<p class="muted" style="margin:0 0 6px"><b>📚 Đề theo sách</b></p>${kbHtml}<p class="muted" style="margin:14px 0 6px"><b>📝 Đề tổng hợp và theo chủ điểm</b></p>` : ""}<div class="pk-grid">${KETCAT.filter((t) => hit(`${tl(t).toLowerCase()} ${t[1] === "00" ? "tổng hợp mixed" : ""} ${t[3]}`)).map((t) => { const sel = KSEL.get(t[0]) || new Set();
          return `<div class="pk-test ${sel.size ? "on" : ""} ${t[1] === "00" ? "mix" : ""}"><b>${t[1] === "00" ? "🧩 " : ""}${tl(t)}</b><small>${esc(t[3])}</small><div>${P.map(([k, l]) => `<button class="btn sm" data-t="${esc(t[0])}" data-p="${k}">${l}</button>`).join("")}</div>
            <div class="pk-parts">${CH.map(([n, ks]) => `<span><i>${n}</i>${ks.map((k) => `<button class="pk-pt ${sel.has(k) ? "on" : ""}" data-kt="${esc(t[0])}" data-kk="${k}" title="${n} ${k === "s" ? "" : "Part " + k.replace(/\D/g, "")}">${tokLbl(k)}</button>`).join("")}</span>`).join("")}</div></div>`; }).join("") || `<p class="muted">Không tìm thấy.</p>`}</div>
          <div class="pk-basket" id="pkBasket"></div>`;
        body.querySelectorAll("[data-kb]").forEach((el) => (el.onclick = () => { const b = KBCAT.find((x) => x.tests.some((t) => t.id === el.dataset.kb)), t = b.tests.find((x) => x.id === el.dataset.kb), k = el.dataset.kbs;
          pick({ title: `${b.title} · Test ${t.n} · ${KBS[k]}`, link: `${base}phong-thi/ket-sach/#${t.id}?${k}`, note: k === "s" ? "Mở đề Speaking, tập nói theo câu hỏi rồi ghi âm và nộp" : `Mở đề, điền phiếu trả lời phần ${KBS[k]} rồi bấm Nộp bài, điểm từng câu tự gửi cho thầy cô`, types: k === "s" ? ["audio"] : null }); }));
        body.querySelectorAll("[data-kt]").forEach((b) => (b.onclick = () => { const id = b.dataset.kt, k = b.dataset.kk; const set = KSEL.get(id) || new Set(); set.has(k) ? set.delete(k) : set.add(k); KSEL.set(id, set);
          b.classList.toggle("on", set.has(k)); b.closest(".pk-test").classList.toggle("on", set.size > 0); basket(); }));
        basket();
        body.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => { const t = KETCAT.find((x) => x[0] === b.dataset.t), p = b.dataset.p, pl = { l: "Listening", rw: "Reading & Writing", s: "Speaking" }[p];
          pick({ title: `KET ${tl(t)} · ${t[3]}${pl ? " · " + pl : ""}`, link: `${base}phong-thi/ket/#${t[0]}${p ? "/" + p : ""}`, note: p === "s" ? "Luyện nói theo câu hỏi trong đề, ghi âm câu trả lời rồi nộp" : pl ? `Làm phần ${pl} của đề, điểm từng câu tự gửi cho thầy cô` : "Làm cả đề KET trên web", types: p === "s" ? ["audio"] : null }); }));
      } else if (tab === "room") {
        const EX = [["ket", "KET · A2 Key for Schools"], ["pet", "PET · B1 Preliminary for Schools"], ["ielts", "Pre-IELTS"]];
        const SK = [["listening", "Nghe"], ["reading", "Đọc"], ["writing", "Viết"], ["speaking", "Nói"]];
        body.innerHTML = `<p class="muted" style="margin:0 0 10px">Đề luyện nhanh theo kỹ năng trong Phòng thi ảo (có tính giờ).</p><div class="pk-grid">${EX.filter(([, l]) => hit(l)).map(([e, l]) => `<div class="pk-test"><b>${esc(l)}</b><small>Phòng luyện nhanh</small><div>${SK.map(([k, n]) => `<button class="btn sm" data-re="${e}" data-rs="${k}">${n}</button>`).join("")}</div></div>`).join("") || `<p class="muted">Không tìm thấy.</p>`}</div>`;
        body.querySelectorAll("[data-re]").forEach((b) => (b.onclick = () => { const e = EX.find((x) => x[0] === b.dataset.re), n = SK.find((x) => x[0] === b.dataset.rs)[1];
          pick({ title: `Luyện đề nhanh · ${e[1].split(" · ")[0]} · ${n}`, link: `${base}phong-thi/?room=${e[0]}|${b.dataset.rs}`, note: `Làm phòng luyện ${n} ${e[1].split(" · ")[0]} trong Phòng thi ảo` }); }));
      } else if (tab === "shadow") {
        const S = window.IVY_SHADOW;
        const lv = S && S.kIndex ? await S.kIndex() : [{ L: "B", cefr: "Pre-A1", n: 39 }];
        let curL = SHCAT && SHCAT.L || (() => { try { return localStorage.getItem("ivy-shadow-lv") || "B"; } catch (e) { return "B"; } })(); if (!lv.some((x) => x.L === curL)) curL = lv[0].L;
        body.innerHTML = `${S && S.LESSONS ? `<p class="muted" style="margin:0 0 6px"><b>Bài có ảnh trang sách</b></p><div class="pk-grid">${S.LESSONS.filter((L) => hit(L.title + " " + L.topic + " " + L.level)).map((L) => `<button class="pk-test sh-pk" data-shl="${esc(L.id)}"><img src="${S.dir(L) + L.cover}" alt=""><b>${esc(L.title)}</b><small>${esc(L.level)} · ${L.pages.length} trang</small></button>`).join("")}</div>` : ""}<p class="muted" style="margin:14px 0 6px"><b>Kho sách Reading A–Z theo level – AI chấm phát âm</b></p><p class="muted" style="margin:0 0 8px">Học sinh nghe – nhại từng đoạn, ghi âm; máy chấm ngay từng từ, AI chấm chặt phát âm. Kết quả và <b>bản ghi âm</b> tự gửi về bài giao.</p><select id="shLvPk" class="inp" style="margin-bottom:10px">${S && S.lvOptions ? S.lvOptions(lv, curL) : ""}</select><div class="pk-grid" id="shPkList"><p class="muted">Đang tải…</p></div>`;
        const drawL = async () => {
          curL = $("shLvPk").value; SHCAT = { L: curL }; const books = S && S.kLevel ? await S.kLevel(curL) : [];
          const list = books.filter((b) => hit(b.title + " " + b.pages.map((x) => x.t).join(" ")));
          const el = $("shPkList"); if (!el) return;
          el.innerHTML = list.map((b) => `<div class="pk-test"><b>🗣️ ${esc(b.title)}</b><small>Level ${esc(b.level)} · ${b.nPages} trang · ${b.words} từ · “${esc((b.pages[1] || b.pages[0]).t.slice(0, 80))}”</small><div><button class="btn sm" data-sh="${esc(b.id)}">Giao sách này</button></div></div>`).join("") || `<p class="muted">Không tìm thấy.</p>`;
          el.querySelectorAll("[data-sh]").forEach((x) => (x.onclick = () => pick(S.item(x.dataset.sh))));
        };
        $("shLvPk").onchange = drawL; drawL();
        body.querySelectorAll("[data-shl]").forEach((b) => (b.onclick = () => pick(S.item(b.dataset.shl))));
      } else if (tab === "pet") {
        PETCAT = PETCAT || (await fetch("phong-thi/pet/topics.json").then((r) => r.json()).catch(() => []));
        const SK = [["reading", "Reading"], ["listening", "Listening"], ["writing", "Writing"], ["speaking", "Speaking"]];
        body.innerHTML = `<div class="pk-grid">${PETCAT.filter((t) => hit(t.title + " " + t.vi)).map((t) => `<div class="pk-test"><b>${t.icon || ""} ${esc(t.title)}</b><small>${esc(t.vi)}</small><div>${SK.map(([k, l]) => `<button class="btn sm" data-pt="${esc(t.id)}" data-p="${k}">${l}</button>`).join("")}</div></div>`).join("")}</div>`;
        body.querySelectorAll("[data-pt]").forEach((b) => (b.onclick = () => { const t = PETCAT.find((x) => x.id === b.dataset.pt), l = SK.find((x) => x[0] === b.dataset.p)[1];
          pick({ title: `PET · ${t.title} · ${l}`, link: `${base}phong-thi/pet/#${t.id}?${b.dataset.p}`, note: `Làm phần ${l} chủ đề ${t.vi}`, types: b.dataset.p === "speaking" ? ["audio"] : b.dataset.p === "writing" ? ["viet", "anh"] : null }); }));
      }
    };
    m.querySelectorAll("[data-pk]").forEach((b) => (b.onclick = () => { tab = b.dataset.pk; $("pkQ").hidden = false; m.querySelectorAll("[data-pk]").forEach((x) => x.classList.toggle("on", x === b)); draw(); }));
    $("pkQ").oninput = () => draw();
    draw();
  }

  /* ================= ĐIỂM DANH + LỘ TRÌNH BUỔI HỌC ================= */
  const SKILL_TYPES = { bu: ["Sự kiện"], bo: ["Sự kiện"], ko: ["Project & Check", "Orientation", "Feedback", "Showcase"], ad: ["Sự kiện"] };
  const isSkill = (c, ss) => (SKILL_TYPES[c.id] || ["Sự kiện"]).includes(ss.type);
  const ATT = { co: ["✅", "Có mặt", "#13a35a"], muon: ["⏰", "Đi muộn", "#e8a200"], phep: ["📝", "Vắng có phép", "#3b5bdb"], vang: ["❌", "Vắng", "#e5484d"] };
  /* Danh sách buổi học thực tế theo lịch lớp + kế hoạch (nghỉ / đổi ngày / học bù) */
  function meetings(c, cl) {
    if (!c || !c.sessions || !cl.start || !(cl.days || []).length) return null;
    const pl = cl.plan || {}, off = new Set(pl.off || []), mv = pl.move || {};
    const out = (pl.extra || []).map((d) => ({ date: d, src: "extra", key: d }));
    const d = dOf(cl.start); let guard = 0, got = 0;
    while (got < c.sessions.length + 60 && guard++ < 1500) {
      if (cl.days.includes(String(d.getDay()))) { const k = K().isoDay(d); got++; if (!off.has(k)) out.push(mv[k] ? { date: mv[k], src: "move", key: k } : { date: k, src: "reg", key: k }); }
      d.setDate(d.getDate() + 1);
    }
    const seen = new Set();
    return out.filter((x) => (seen.has(x.date) ? false : seen.add(x.date))).sort((a, b) => (a.date > b.date ? 1 : -1)).slice(0, c.sessions.length).map((m, i) => Object.assign(m, { i, ss: c.sessions[i] }));
  }
  const sessLbl = (ss) => { const f = ss.focus || ss.type || ""; return ss.unit && ss.unit !== "—" && !f.startsWith(ss.unit) ? ss.unit + " · " + f : f; };

  async function attend(box, cl, sts) {
    const app = window.IVY_APP, c = app.C[cl.course];
    if (!c || !c.sessions) { box.innerHTML = `<div class="card empty">Khoá này chưa có lộ trình buổi học.</div>`; return; }
    if (!cl.start || !(cl.days || []).length) { box.innerHTML = `<div class="card empty">Lớp chưa có <b>ngày khai giảng</b> và <b>lịch học</b>. Vào tab <a href="#/lop-cua-toi/${esc(cl.id)}?tab=cai-dat">⚙️ Cài đặt</a> để đặt, web sẽ tự lên ${c.sessions.length} buổi học.</div>`; return; }
    let plan = JSON.parse(JSON.stringify(cl.plan || { off: [], move: {}, extra: [] }));
    plan.off = plan.off || []; plan.move = plan.move || {}; plan.extra = plan.extra || [];
    let att = [];
    const RO = (K().session() || {}).role === "cv";
    const today = K().isoDay(new Date());
    const savePlan = async () => { await K().api("updateClass", { id: cl.id, plan }); cl.plan = JSON.parse(JSON.stringify(plan)); };
    const draw = () => {
      const ms = meetings(c, Object.assign({}, cl, { plan }));
      const byDate = {}; att.forEach((r) => ((byDate[r.date] = byDate[r.date] || {})[r.code] = r.st));
      const done = ms.filter((m) => m.date < today).length, nowI = ms.findIndex((m) => m.date >= today);
      const kSkill = ms.filter((m) => isSkill(c, m.ss)).length;
      const totalAbs = att.filter((r) => r.st === "vang").length;
      box.innerHTML = `<div class="grid g4"><div class="card stat"><b>${done}/${ms.length}</b><span>buổi đã học</span></div><div class="card stat"><b>${ms.length - kSkill} · ${kSkill}</b><span>buổi kiến thức · buổi kỹ năng</span></div>
          <div class="card stat"><b>${ms.length ? dayLbl(ms[ms.length - 1].date) : "—"}</b><span>dự kiến buổi cuối</span></div><div class="card stat"><b>${totalAbs}</b><span>lượt vắng không phép</span></div></div>
        <div class="card at-bar">${RO ? "" : `<button class="btn" id="atExtra">＋ Thêm buổi học bù</button>`}<span class="muted">Lịch ${esc(cl.days.map((d) => ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][+d]).join(", "))} · khai giảng ${dayLbl(cl.start)}. Đánh “Nghỉ” thì các buổi sau tự lùi sang lần học kế tiếp.</span>
          ${plan.off.length ? `<div class="at-off">Ngày nghỉ: ${plan.off.map((d) => `<span class="chip">${dayLbl(d)}${RO ? "" : ` <button data-unoff="${d}" title="Bỏ nghỉ">↺</button>`}</span>`).join(" ")}</div>` : ""}</div>
        <div class="at-list">${ms.map((m) => {
          const ss = m.ss, sk = isSkill(c, ss), rec = byDate[m.date] || {}, n = Object.keys(rec).length, present = Object.values(rec).filter((v) => v === "co" || v === "muon").length;
          const st = m.date < today ? "past" : m.date === today ? "today" : "future";
          return `<div class="at-row ${st} ${m.i === nowI ? "now" : ""}" ${m.i === nowI ? 'id="atNow"' : ""}><span class="at-no ${sk ? "sk" : ""}">${ss.session_no}</span>
            <div class="at-d"><b>${dayLbl(m.date)}</b>${m.src !== "reg" ? `<small>${m.src === "extra" ? "học bù" : "đổi từ " + dayLbl(m.key)}</small>` : ""}</div>
            <div class="at-s"><span class="at-k ${sk ? "sk" : ""}">${sk ? "Kỹ năng" : "Kiến thức"}</span> ${esc(sessLbl(ss))}</div>
            <div class="at-c">${n ? `<span class="at-cnt">${present}/${sts.length} có mặt</span>` : st === "future" ? "" : `<span class="muted">chưa điểm danh</span>`}</div>
            <div class="at-a">${RO ? (n ? `<button class="btn sm" data-roll="${m.i}">Xem</button>` : "") : `<button class="btn sm ${st !== "future" && !n ? "primary" : ""}" data-roll="${m.i}">Điểm danh</button><button class="btn sm" data-mv="${m.i}" title="Đổi ngày">📅</button><button class="btn sm danger" data-off="${m.i}" title="Đánh dấu buổi nghỉ">Nghỉ</button>`}</div></div>`; }).join("")}</div>`;
      const at = (i) => ms[+i];
      box.querySelectorAll("[data-roll]").forEach((b) => (b.onclick = () => roll(at(b.dataset.roll), byDate[at(b.dataset.roll).date] || {})));
      box.querySelectorAll("[data-off]").forEach((b) => (b.onclick = async () => {
        const m = at(b.dataset.off); if (!confirm(`Đánh dấu ${dayLbl(m.date)} là buổi nghỉ? Buổi ${m.ss.session_no} và các buổi sau sẽ lùi sang lần học kế tiếp.`)) return;
        if (m.src === "extra") plan.extra = plan.extra.filter((d) => d !== m.date);
        else { if (m.src === "move") delete plan.move[m.key]; plan.off = [...new Set(plan.off.concat(m.key))].sort(); }
        b.disabled = true; try { await savePlan(); draw(); } catch (e) { alert(srvMsg(e)); b.disabled = false; }
      }));
      box.querySelectorAll("[data-mv]").forEach((b) => (b.onclick = () => {
        const m = at(b.dataset.mv);
        const mm = modal(`<h2 style="margin-top:0">📅 Đổi ngày buổi ${m.ss.session_no}</h2><p class="muted">${esc(sessLbl(m.ss))}</p><label class="field">Ngày học mới<input type="date" id="mvD" value="${m.date}"></label><div class="btn-row"><button class="btn primary" id="mvGo">Lưu</button></div><div class="auth-msg" id="mvMsg"></div>`);
        $("mvGo").onclick = async () => {
          const nd = $("mvD").value; if (!nd) return;
          if (m.src === "extra") plan.extra = plan.extra.filter((d) => d !== m.date).concat(nd).sort();
          else if (nd === m.key) delete plan.move[m.key]; else plan.move[m.key] = nd;
          try { await savePlan(); close(); draw(); } catch (e) { const el = $("mvMsg"); el.className = "auth-msg err"; el.textContent = srvMsg(e); }
        };
      }));
      box.querySelectorAll("[data-unoff]").forEach((b) => (b.onclick = async () => { plan.off = plan.off.filter((d) => d !== b.dataset.unoff); try { await savePlan(); draw(); } catch (e) { alert(srvMsg(e)); } }));
      if ($("atExtra")) $("atExtra").onclick = () => {
        const mm = modal(`<h2 style="margin-top:0">＋ Thêm buổi học bù</h2><p class="muted">Buổi bù chèn vào lộ trình theo ngày, các buổi sau tự lùi lại một buổi.</p><label class="field">Ngày học bù<input type="date" id="exD" value="${today}"></label><div class="btn-row"><button class="btn primary" id="exGo">Thêm</button></div><div class="auth-msg" id="exMsg"></div>`);
        $("exGo").onclick = async () => { const nd = $("exD").value; if (!nd) return; plan.extra = [...new Set(plan.extra.concat(nd))].sort(); plan.off = plan.off.filter((d) => d !== nd); try { await savePlan(); close(); draw(); } catch (e) { const el = $("exMsg"); el.className = "auth-msg err"; el.textContent = srvMsg(e); } };
      };
      if ($("atNow")) $("atNow").scrollIntoView({ block: "center" });
    };
    const roll = (m, rec) => {
      const marks = Object.assign({}, rec);
      const mm = modal(`<div class="as-fh"><div><h2 style="margin:0">Điểm danh buổi ${m.ss.session_no}</h2><span class="muted">${dayLbl(m.date)} · ${esc(sessLbl(m.ss))}</span></div><span class="sp"></span>${RO ? "" : `<button class="btn" id="rAll">✅ Cả lớp có mặt</button>`}</div>
        <div class="rl-list">${sts.map((x) => `<div class="rl-row"><span class="dj-av sm">${monster(x.avatar, x.code)}</span><b>${esc(x.name)}</b><span class="rl-btns">${Object.entries(ATT).map(([k, [ic, l, col]]) => `<button data-c="${esc(x.code)}" data-v="${k}" style="--ac:${col}" class="${marks[x.code] === k ? "on" : ""}" ${RO ? "disabled" : ""} title="${l}">${ic} <span>${l}</span></button>`).join("")}</span></div>`).join("")}</div>
        ${RO ? "" : `<div class="btn-row"><button class="btn primary big" id="rGo">💾 Lưu điểm danh</button></div>`}<div class="auth-msg" id="rMsg"></div>`, "wide");
      const paint = () => mm.querySelectorAll("[data-c]").forEach((b) => b.classList.toggle("on", marks[b.dataset.c] === b.dataset.v));
      mm.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { marks[b.dataset.c] = marks[b.dataset.c] === b.dataset.v ? "" : b.dataset.v; paint(); }));
      if ($("rAll")) $("rAll").onclick = () => { sts.forEach((x) => (marks[x.code] = "co")); paint(); };
      if ($("rGo")) $("rGo").onclick = async () => {
        const b = $("rGo"); b.disabled = true; b.textContent = "Đang lưu…";
        try {
          const send = {}; sts.forEach((x) => (send[x.code] = marks[x.code] || ""));
          await K().api("saveAttendance", { id: cl.id, date: m.date, marks: send });
          att = att.filter((r) => r.date !== m.date).concat(Object.entries(send).filter(([, v]) => v).map(([code, st]) => ({ date: m.date, code, st })));
          close(); toast(`<span class="big">✅</span><div><b>Đã lưu điểm danh</b><small>Buổi ${m.ss.session_no} · ${dayLbl(m.date)}</small></div>`, true); draw();
        } catch (e) { b.disabled = false; b.textContent = "💾 Lưu điểm danh"; const el = $("rMsg"); el.className = "auth-msg err"; el.textContent = srvMsg(e); }
      };
    };
    box.innerHTML = `<div class="card empty">Đang tải điểm danh…</div>`;
    try { att = (await K().api("attendance", { id: cl.id })).attendance || []; } catch (e) { att = []; if (/Không rõ thao tác/.test(e.message)) box.insertAdjacentHTML("beforebegin", ""); }
    draw();
  }

  /* Học sinh: lộ trình 94 buổi (kiến thức / kỹ năng) + điểm danh của em */
  async function roadmap(box, s) {
    const app = window.IVY_APP, cls = s.cls, c = cls && app.C[cls.course];
    if (!c || !c.sessions || !c.sessions.length) { box.innerHTML = ""; return; }
    const ms = meetings(c, cls) || c.sessions.map((ss, i) => ({ i, ss, date: null }));
    const today = K().isoDay(new Date());
    let my = {};
    const draw = () => {
      const kn = ms.filter((m) => !isSkill(c, m.ss)), sk = ms.filter((m) => isSkill(c, m.ss));
      const past = (m) => m.date && m.date < today;
      const nowI = ms.findIndex((m) => m.date && m.date >= today);
      const abs = Object.values(my).filter((v) => v === "vang").length;
      const tile = (m) => { const a = my[m.date], sk2 = isSkill(c, m.ss); return `<button class="rm-t ${sk2 ? "sk" : ""} ${past(m) ? "done" : ""} ${m.i === nowI ? "now" : ""} ${a ? "a-" + a : ""}" data-i="${m.i}" title="Buổi ${m.ss.session_no}${m.date ? " · " + dayLbl(m.date) : ""}">${m.ss.session_no}${a ? `<i>${ATT[a][0]}</i>` : ""}</button>`; };
      const units = []; ms.forEach((m) => { const u = m.ss.unit || "—"; if (!units.length || units[units.length - 1].u !== u) units.push({ u, t: m.ss.unit_title || "", list: [] }); units[units.length - 1].list.push(m); });
      box.innerHTML = `<h2>🗺️ Lộ trình ${ms.length} buổi · ${esc(c.name)}</h2>
        <div class="rm-sum"><div class="rm-k"><b>${kn.filter(past).length}/${kn.length}</b><span><i class="dotk"></i>Buổi học kiến thức</span><div class="progress sm"><i style="width:${(kn.filter(past).length / kn.length) * 100}%"></i></div></div>
          <div class="rm-k sk"><b>${sk.filter(past).length}/${sk.length}</b><span><i class="dots"></i>Buổi kỹ năng / sự kiện</span><div class="progress sm sk"><i style="width:${sk.length ? (sk.filter(past).length / sk.length) * 100 : 0}%"></i></div></div>
          <div class="rm-k"><b>${Object.keys(my).length ? Object.values(my).filter((v) => v === "co" || v === "muon").length + "/" + Object.keys(my).length : "—"}</b><span>buổi có mặt${abs ? ` · vắng ${abs}` : ""}</span></div></div>
        ${nowI >= 0 ? `<div class="card rm-next"><span class="rm-badge ${isSkill(c, ms[nowI].ss) ? "sk" : ""}">${isSkill(c, ms[nowI].ss) ? "Kỹ năng" : "Kiến thức"}</span><div><small>Buổi tới · ${dayLbl(ms[nowI].date)}</small><b>Buổi ${ms[nowI].ss.session_no}: ${esc(sessLbl(ms[nowI].ss))}</b>${ms[nowI].ss.task ? `<p class="muted">${esc(ms[nowI].ss.task)}</p>` : ""}</div></div>` : ""}
        <div class="card rm-map">${units.map((g) => `<div class="rm-u"><span class="rm-ul">${esc(g.u)}${g.t ? `<small>${esc(g.t)}</small>` : ""}</span><span class="rm-ts">${g.list.map(tile).join("")}</span></div>`).join("")}
          <p class="rm-leg"><span><i class="dotk"></i>Kiến thức</span><span><i class="dots"></i>Kỹ năng / sự kiện</span><span>✓ đã học (tô đậm)</span><span>✅ có mặt · ⏰ muộn · 📝 có phép · ❌ vắng</span></p></div>`;
      box.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => { const m = ms[+b.dataset.i], ss = m.ss, a = my[m.date];
        modal(`<span class="rm-badge ${isSkill(c, ss) ? "sk" : ""}">${isSkill(c, ss) ? "Buổi kỹ năng / sự kiện" : "Buổi kiến thức"}</span><h2 style="margin:8px 0 4px">Buổi ${ss.session_no}${m.date ? " · " + dayLbl(m.date) : ""}</h2><p class="muted" style="margin:0 0 10px">${esc(sessLbl(ss))}</p>
          ${a ? `<p><b>Điểm danh:</b> ${ATT[a][0]} ${ATT[a][1]}</p>` : ""}${ss.task ? `<p><b>Hoạt động:</b> ${esc(ss.task)}</p>` : ""}${ss.can_do ? `<p><b>Em sẽ làm được:</b> ${esc(ss.can_do)}</p>` : ""}${ss.vocabulary ? `<p><b>Từ vựng:</b> ${esc(ss.vocabulary)}</p>` : ""}${ss.grammar ? `<p><b>Ngữ pháp:</b> ${esc(ss.grammar)}</p>` : ""}`); }));
    };
    draw();
    try { (await K().api("attendance")).attendance.forEach((r) => (my[r.date] = r.st)); draw(); } catch (e) {}
  }

  window.IVY_DOJO = { monster, pickAvatar, classroom, story, tools, report, studentHead, studentPoints, freshPoints, total, stopTools, srvMsg, todo, assign, attend, roadmap, submitModal, notices, bell };
})();
