/* IVY Teen – Luyện tập Shadowing (đọc nhại): thư viện bài, nghe mẫu, đọc theo từng trang, ghi âm cả bài và nộp cho thầy cô */
(function () {
  const K = () => window.IVY_CORE;
  const D = () => window.IVY_DOJO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Kho bài shadowing (thêm bài mới: thêm một mục vào LESSONS + thư mục shadowing/<id>/) ---------- */
  const LESSONS = [
    {
      id: "animal-coverings", title: "Animal Coverings", level: "Pre-A1 · Level B", course: ["fd", "bu"], src: "Reading A–Z · Level B · 25 từ",
      topic: "Động vật · lớp bao phủ cơ thể", cover: "img/title.jpg",
      pages: [
        { k: "title", no: "Tên truyện", t: "Animal Coverings", v: [["animal", "con vật"], ["coverings", "lớp bao phủ cơ thể"]], tip: "Nhấn mạnh: ANimal COverings." },
        { k: "p3", no: "Trang 3", t: "We have scales.", v: [["scales", "vảy"], ["snake", "con rắn"], ["fish", "con cá"], ["butterfly", "con bướm"]], tip: "scales /skeɪlz/ – âm cuối /z/, đừng nuốt mất." },
        { k: "p4", no: "Trang 4", t: "We have feathers.", v: [["feathers", "lông vũ"], ["flamingo", "chim hồng hạc"], ["seagull", "mòng biển"], ["penguin", "chim cánh cụt"]], tip: "feathers /ˈfeðərz/ – đặt lưỡi giữa hai răng cho âm /ð/." },
        { k: "p5", no: "Trang 5", t: "We have shells.", v: [["shells", "mai, vỏ cứng"], ["turtle", "con rùa"], ["snail", "ốc sên"]], tip: "shells /ʃelz/ – âm /ʃ/ chu môi, cuối là /lz/." },
        { k: "p6", no: "Trang 6", t: "We have spines.", v: [["spines", "gai"], ["hedgehog", "con nhím kiểng"], ["porcupine", "con nhím"], ["sea urchin", "cầu gai"]], tip: "spines /spaɪnz/ – bật /sp/ nhẹ, không thêm “xơ”." },
        { k: "p7", no: "Trang 7", t: "We have armor.", v: [["armor", "lớp giáp"], ["crab", "con cua"], ["ladybug", "bọ rùa"], ["pangolin", "con tê tê"]], tip: "armor /ˈɑːrmər/ – trọng âm ở âm tiết đầu: AR-mor." },
        { k: "p8", no: "Trang 8", t: "We have fur.", v: [["fur", "lông thú"], ["bear", "con gấu"], ["rabbit", "con thỏ"], ["dog", "con chó"]], tip: "fur /fɜːr/ – môi dưới chạm răng trên cho âm /f/." },
        { k: "p9", no: "Trang 9", t: "We have hair.", v: [["hair", "tóc, lông"]], tip: "hair /heər/ – bật hơi /h/ rõ ở đầu." },
        { k: "p10", no: "Trang 10", t: "We just have skin.", v: [["just", "chỉ"], ["skin", "da"], ["bald", "hói"]], tip: "Nhấn vào JUST và SKIN, đọc liền: we-just-have-skin." },
      ],
    },
  ];
  const dir = (L) => `shadowing/${L.id}/`;
  const img = (L, p) => dir(L) + "img/" + p.k + ".jpg";
  const aud = (L, p) => dir(L) + "audio/" + p.k + ".mp3";
  const base = () => location.href.split("#")[0].replace(/[^/]*$/, "");
  /* mục dùng cho kho bài tập khi giáo viên giao bài */
  /* Kho sách Reading A–Z theo level (phong-thi/shadowing/levels/): AI chấm phát âm từng câu */
  const SHD = "phong-thi/shadowing/", KV = "202612081200";
  const B_ONLY = [{ L: "B", cefr: "Pre-A1", n: 39 }];
  let IDX = null; const LVP = {}; const KHO = [];
  const kIndex = () => IDX || (IDX = fetch(`${SHD}levels/index.json?v=${KV}`).then((r) => (r.ok ? r.json() : {})).then((d) => (d.levels && d.levels.length ? d.levels : B_ONLY)).catch(() => B_ONLY));
  const kLevel = (L) => LVP[L] || (LVP[L] = fetch(L === "B" ? `${SHD}books.json?v=202612042130` : `${SHD}levels/${L}.json?v=${KV}`).then((r) => r.json()).then((d) => {
    const bs = d.books || []; bs.forEach((b) => { b.level = b.level || L; b.nPages = b.spr ? new Set(b.pages.map((p) => p.n).filter(Boolean)).size : b.pages.length - 1; if (!KHO.some((x) => x.id === b.id)) KHO.push(b); }); return bs; }).catch(() => { delete LVP[L]; return []; }));
  const lvOf = (id) => { const m = /^([a-z]{1,2})-/.exec(id || ""); return m ? m[1].toUpperCase() : "B"; };
  const loadKho = (id) => kLevel(id ? lvOf(id) : "B");
  const CEFRS = ["Pre-A1", "A1", "A2", "B1"];
  const lvOptions = (lv, cur) => CEFRS.map((c) => { const g = lv.filter((x) => x.cefr === c); return g.length ? `<optgroup label="${c}">${g.map((x) => `<option value="${x.L}" ${x.L === cur ? "selected" : ""}>Level ${x.L} · ${c} · ${x.n} sách</option>`).join("")}</optgroup>` : ""; }).join("");
  const khoItem = (id) => { const b = KHO.find((x) => x.id === id); return b && { title: `Shadowing · ${b.title} (Level ${b.level})`, link: `${base()}phong-thi/shadowing/#${b.id}`, note: `Nghe mẫu rồi nhại lại từng đoạn sách "${b.title}" (${b.pages.length} đoạn). AI chấm phát âm từng câu, cuối bài có tổng điểm – em bấm "Nộp cho thầy cô".` }; };
  const item = (id) => khoItem(id) || itemL(id);
  const itemL = (id) => { const L = LESSONS.find((x) => x.id === id); return L && { title: `Shadowing · ${L.title}`, link: `${base()}#/shadowing/${L.id}`, note: "Nghe mẫu từng trang, đọc nhại theo, rồi bấm “Ghi âm cả bài” và nộp cho thầy cô.", types: ["audio"] }; };

  /* ---------- Thư viện ---------- */
  function pageList() {
    const s = K().session() || {}, teach = ["gv", "ql"].includes(s.role);
    return {
      html: `<section class="sh-hero"><div><span class="eyebrow">Luyện nói</span><h1>🎙️ Luyện tập Shadowing</h1><p>Nghe câu mẫu, đọc nhại theo đúng nhịp và ngữ điệu, rồi ghi âm nộp cho thầy cô.</p></div>
        <ol class="sh-steps"><li><b>1</b>Nghe mẫu</li><li><b>2</b>Đọc nhại theo</li><li><b>3</b>Ghi âm & nộp bài</li></ol></section>
        ${teach ? `<div class="card sh-tip">📋 <b>Giao bài:</b> mở một bài bên dưới rồi bấm <b>“Giao bài này cho lớp”</b>, hoặc vào <b>Lớp → Giao bài → Chọn từ kho bài tập → tab 🎙️ Shadowing</b>. Học sinh ghi âm ngay trên web, cô nghe lại trong tab <b>Giao bài</b> của lớp.</div>` : ""}
        <h2 class="sh-h2">📗 Bài có hướng dẫn từ vựng</h2>
        <div class="sh-grid">${LESSONS.map((L) => `<a class="sh-card" href="#/shadowing/${L.id}"><img src="${dir(L) + L.cover}" alt="" loading="lazy"><span><small>${esc(L.level)}</small><b>${esc(L.title)}</b><em>${esc(L.topic)} · ${L.pages.length} trang</em></span></a>`).join("")}</div>
        <h2 class="sh-h2">📚 Kho sách Reading A–Z theo level – AI chấm phát âm từng câu</h2>
        <p class="muted" style="margin:-4px 0 10px">Chọn level (kèm mức CEFR gợi ý). Ghi âm từng đoạn, AI chấm phát âm ngay, cuối bài hiện tổng điểm.${teach ? " Mở một quyển rồi chọn lớp ở khung <b>📋 Giao sách này cho lớp</b>." : ""}</p>
        <div class="sh-lvrow"><select id="shLv" class="sh-q"><option>Đang tải…</option></select><input id="shQ" class="sh-q" placeholder="Tìm sách hoặc từ trong level… (vd: apple, bus, rain)"></div>
        <div class="sh-grid" id="shKho"><p class="muted">Đang tải kho sách…</p></div>`,
      after: () => kIndex().then(async (lv) => {
        let cur = (() => { try { return localStorage.getItem("ivy-shadow-lv") || "B"; } catch (e) { return "B"; } })(); if (!lv.some((x) => x.L === cur)) cur = lv[0].L;
        const sel = $("shLv"); if (!sel) return; sel.innerHTML = lvOptions(lv, cur);
        let books = [];
        const draw = () => { const q = ($("shQ") || {}).value || "", el = $("shKho"); if (!el) return; const qq = q.toLowerCase().trim();
          el.innerHTML = books.filter((b) => !qq || (b.title + " " + b.pages.map((x) => x.t).join(" ")).toLowerCase().includes(qq)).map((b) => `<a class="sh-card" href="phong-thi/shadowing/#${encodeURIComponent(b.id)}"><img src="phong-thi/shadowing/img/${encodeURIComponent(b.id)}.jpg" alt="" loading="lazy"><span><small>Level ${esc(b.level)} · ${b.nPages} trang</small><b>${esc(b.title)}</b><em>“${esc((b.pages[1] || b.pages[0]).t)}”</em></span></a>`).join("") || `<p class="muted">Không có sách nào khớp.</p>`; };
        const load = async () => { cur = sel.value; try { localStorage.setItem("ivy-shadow-lv", cur); } catch (e) {} $("shKho").innerHTML = `<p class="muted">Đang tải level ${esc(cur)}…</p>`; books = await kLevel(cur); draw(); };
        sel.onchange = load; if ($("shQ")) $("shQ").oninput = draw; load();
      }),
    };
  }

  /* ---------- Trình luyện một bài ---------- */
  function pageLesson(id) {
    const L = LESSONS.find((x) => x.id === id);
    if (!L) return { html: `<div class="card empty">Không tìm thấy bài này. <a href="#/shadowing">← Về thư viện Shadowing</a></div>` };
    const s = K().session() || {}, teach = ["gv", "ql"].includes(s.role);
    const html = `<a class="btn sm" href="#/shadowing">← Thư viện Shadowing</a>
      <section class="sh-hero sm"><div><span class="eyebrow">${esc(L.src)}</span><h1>${esc(L.title)}</h1><p>Em nghe từng trang, đọc nhại theo, rồi ghi âm cả bài để nộp cho thầy cô.</p></div>
        <ol class="sh-steps"><li><b>1</b>Nghe mẫu</li><li><b>2</b>Đọc nhại theo</li><li><b>3</b>Ghi âm & nộp bài</li></ol></section>
      <section class="card sh-book" id="shBook"></section>
      <section class="card sh-final" id="shFinal"></section>
      ${teach ? `<section class="card" id="shTeach"><h2 style="margin-top:0">📋 Giao bài này cho lớp</h2><div id="shTeachBody" class="muted">Đang tải lớp…</div></section>` : ""}`;
    return { html, after: () => mount(L, teach) };
  }

  function mount(L, teach) {
    const P = L.pages, au = new Audio();
    let cur = 0, hlT = null, playTok = 0;
    const mine = {}; // ghi âm thử từng trang: k -> url
    let rec = null; // MediaRecorder đang chạy
    const stopAudio = () => { playTok++; au.pause(); clearTimeout(hlT); document.querySelectorAll(".sh-sent .w.on").forEach((w) => w.classList.remove("on")); };
    const play = (src, rate, ws, onEnd) => {
      stopAudio(); const tok = playTok; au.src = src; au.playbackRate = rate || 1;
      au.onloadedmetadata = () => { if (!ws || !ws.length) return; const step = (au.duration / (rate || 1)) * 850 / ws.length; let k = 0; const tick = () => { if (tok !== playTok) return; ws.forEach((w) => w.classList.remove("on")); if (k < ws.length) { ws[k++].classList.add("on"); hlT = setTimeout(tick, step); } }; tick(); };
      au.onended = () => { if (tok !== playTok) return; clearTimeout(hlT); (ws || []).forEach((w) => w.classList.remove("on")); onEnd && onEnd(); };
      au.play().catch(() => {});
      return tok;
    };
    const mime = () => ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"].find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || "";
    async function startRec(onStop) {
      let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { alert("Không bật được micro. Em cho phép trình duyệt dùng micro rồi thử lại nhé."); return null; }
      const t = mime(), r = new MediaRecorder(stream, t ? { mimeType: t } : undefined), ch = [];
      r.ondataavailable = (e) => e.data && e.data.size && ch.push(e.data);
      r.onstop = () => { stream.getTracks().forEach((x) => x.stop()); const m = (r.mimeType || t || "audio/webm").split(";")[0]; const ext = m.includes("mp4") ? "m4a" : m.includes("ogg") ? "ogg" : "webm"; onStop(new File(ch, `shadowing-${L.id}.${ext}`, { type: m })); };
      r.start(1000); return r;
    }

    /* --- Bước 1–2: từng trang --- */
    const drawBook = () => {
      const p = P[cur];
      $("shBook").innerHTML = `<div class="sh-spread"><div class="sh-page"><img src="${img(L, p)}" alt="${esc(p.no)}: ${esc(p.t)}"></div>
        <div class="sh-side"><div class="sh-pno">${esc(p.no)} · ${cur + 1}/${P.length}</div>
          <div class="sh-sent" id="shSent">${p.t.split(" ").map((w) => `<span class="w">${esc(w)}</span>`).join(" ")}</div>
          <div class="sh-ctl"><button class="btn primary" data-a="play">▶ Nghe mẫu</button><button class="btn" data-a="slow">🐢 Nghe chậm</button><button class="btn" data-a="rep">🔁 Nghe 3 lần</button></div>
          <div class="sh-try"><button class="rec-btn ${rec && rec.page ? "on" : ""}" data-a="try"><span class="dot"></span><b>${rec && rec.page ? "Đang ghi… bấm để dừng" : "🎙️ Em đọc thử trang này"}</b></button>
            ${mine[p.k] ? `<button class="btn sm" data-a="mine">▶ Nghe em đọc</button><button class="btn sm" data-a="cmp">⚖️ Mẫu rồi em</button>` : ""}</div>
          <div class="sh-vocab">${p.v.map(([a, b]) => `<span><b>${esc(a)}</b> · ${esc(b)}</span>`).join("")}</div>
          <div class="sh-tip2">💡 ${esc(p.tip)}</div></div></div>
        <div class="sh-nav"><button class="btn" data-a="prev" ${cur ? "" : "disabled"}>← Trước</button>
          <div class="sh-dots">${P.map((x, i) => `<button class="${i === cur ? "cur" : ""} ${mine[x.k] ? "done" : ""}" data-go="${i}" aria-label="${esc(x.no)}">${i ? x.k.slice(1) : "T"}</button>`).join("")}</div>
          <div class="sh-ctl"><button class="btn" data-a="all">▶ Nghe cả bài</button>${cur < P.length - 1 ? `<button class="btn primary" data-a="next">Sau →</button>` : `<a class="btn primary" href="#shFinal" data-a="tofinal">Xong · Ghi âm cả bài ↓</a>`}</div></div>`;
    };
    const ws = () => [...document.querySelectorAll("#shSent .w")];
    let allOn = false;
    $("shBook").onclick = async (e) => {
      const b = e.target.closest("[data-a],[data-go]"); if (!b) return;
      const a = b.dataset.a, p = P[cur];
      if (b.dataset.go != null) { stopAudio(); allOn = false; cur = +b.dataset.go; drawBook(); return; }
      if (a === "prev" || a === "next") { stopAudio(); allOn = false; cur += a === "next" ? 1 : -1; drawBook(); return; }
      if (a === "tofinal") { e.preventDefault(); stopAudio(); $("shFinal").scrollIntoView({ behavior: "smooth" }); return; }
      if (a === "play") play(aud(L, p), 1, ws());
      if (a === "slow") play(aud(L, p), 0.7, ws());
      if (a === "rep") { let n = 3; const go = () => { if (n-- > 0) { const t = play(aud(L, p), 1, ws(), () => setTimeout(() => { if (t === playTok) go(); }, 1800)); } }; go(); }
      if (a === "mine" && mine[p.k]) play(mine[p.k], 1, ws());
      if (a === "cmp" && mine[p.k]) play(aud(L, p), 1, ws(), () => setTimeout(() => play(mine[p.k], 1, ws()), 600));
      if (a === "all") { if (allOn) { allOn = false; stopAudio(); return; } allOn = true; const step = (i) => { if (!allOn || i >= P.length) { allOn = false; return; } cur = i; drawBook(); setTimeout(() => play(aud(L, P[i]), 1, ws(), () => setTimeout(() => step(i + 1), 2000)), 400); }; step(0); }
      if (a === "try") {
        if (rec && rec.page) { rec.stop(); return; }
        if (rec) return; stopAudio();
        const k = p.k;
        rec = await startRec((f) => { if (mine[k]) URL.revokeObjectURL(mine[k]); mine[k] = URL.createObjectURL(f); rec = null; drawBook(); });
        if (rec) { rec.page = k; drawBook(); }
      }
    };
    drawBook();

    /* --- Bước 3: ghi âm cả bài, lật trang khi đọc, rồi nộp --- */
    let blob = null, url = null, rp = 0, t0 = 0, tick = null;
    const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    const drawFinal = (msg) => {
      const live = rec && rec.whole, p = P[rp];
      $("shFinal").innerHTML = `<h2 style="margin-top:0">🎙️ Ghi âm cả bài & nộp cho thầy cô</h2>
        ${live ? `<div class="sh-live"><div class="sh-livehead"><span class="sh-red"></span><b>Đang ghi âm</b><span id="shT">${fmt(Math.floor((Date.now() - t0) / 1000))}</span><span class="sp"></span><small class="muted">${esc(p.no)} · ${rp + 1}/${P.length}</small></div>
            <div class="sh-livebox"><img src="${img(L, p)}" alt=""><div class="sh-sent big">${esc(p.t)}</div></div>
            <div class="btn-row">${rp ? `<button class="btn" data-f="back">← Trang trước</button>` : ""}${rp < P.length - 1 ? `<button class="btn primary big" data-f="turn">Đọc xong · Trang tiếp →</button>` : ""}<button class="btn ${rp === P.length - 1 ? "primary big" : ""}" data-f="stop">■ Dừng ghi âm</button></div></div>`
        : blob ? `<p>Em nghe lại bài đọc của mình. Nếu ổn thì bấm <b>Nộp bài cho cô</b>, chưa ổn thì ghi lại.</p><audio controls src="${url}" style="width:100%"></audio>
            <div class="btn-row"><button class="btn primary big" data-f="send">📤 Nộp bài cho cô</button><button class="btn" data-f="start">↻ Ghi lại</button></div>`
        : `<p>Bấm nút đỏ rồi đọc to từ <b>tên truyện</b> đến <b>trang cuối</b>. Đọc xong trang nào thì bấm <b>Trang tiếp</b>, trang đó sẽ hiện ra để em đọc tiếp.</p>
            <button class="rec-btn" data-f="start"><span class="dot"></span><b>Bắt đầu ghi âm cả bài</b></button>`}
        <div class="auth-msg ${msg && msg.err ? "err" : msg ? "ok" : ""}" id="shMsg">${msg ? esc(msg.t) : ""}</div>`;
    };
    $("shFinal").onclick = async (e) => {
      const b = e.target.closest("[data-f]"); if (!b) return; const f = b.dataset.f;
      if (f === "start") {
        if (rec) return; stopAudio(); allOn = false;
        rp = 0;
        rec = await startRec((file) => { clearInterval(tick); blob = file; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(file); rec = null; drawFinal(); $("shFinal").scrollIntoView({ block: "nearest" }); });
        if (!rec) return; rec.whole = true; t0 = Date.now();
        tick = setInterval(() => { const el = $("shT"), s = Math.floor((Date.now() - t0) / 1000); if (el) el.textContent = fmt(s); if (s >= 600 && rec) rec.stop(); }, 500);
        drawFinal(); $("shFinal").scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (f === "turn" || f === "back") { rp += f === "turn" ? 1 : -1; drawFinal(); }
      if (f === "stop" && rec) rec.stop();
      if (f === "send") send();
    };
    async function send() {
      const s = K().session() || {};
      if (s.role !== "hs") { drawFinal({ t: "Đây là bản thử của thầy cô, không nộp bài. Học sinh nộp bằng tài khoản học sinh.", err: true }); return; }
      drawFinal({ t: "Đang tìm bài cô giao…" });
      let a = null, sub = null, web = [];
      try {
        const j = await K().api("assignments");
        const mineA = (j.assignments || []).filter((x) => (x.link || "").includes("#/shadowing/" + L.id)).sort((p, q) => (q.date > p.date ? 1 : -1));
        a = mineA[0] || null;
        if (a) { sub = (j.submissions || []).find((x) => x.aid === a.id) || null; web = (j.web || []).filter((w) => w.aid === a.id); }
      } catch (e) { drawFinal({ t: (D().srvMsg ? D().srvMsg(e) : e.message) + " – em thử lại nhé.", err: true }); return; }
      if (!a) { drawFinal({ t: "Thầy cô chưa giao bài này cho lớp em nên chưa nộp được. Em vẫn luyện được, khi cô giao bài thì quay lại đây bấm Nộp.", err: true }); return; }
      drawFinal();
      D().submitModal(a, sub, web, (sb) => { if (sb) drawFinal({ t: "Đã nộp bài! Thầy cô sẽ nghe và nhận xét trong mục Bài tập của em." }); }, [blob]);
    }
    drawFinal();

    /* --- Giáo viên: chọn lớp để giao bài --- */
    if (teach) K().api("dash").then((d) => {
      const cls = d.classes || [];
      $("shTeachBody").innerHTML = cls.length ? `<p class="muted" style="margin-top:0">Học sinh sẽ thấy bài trong mục <b>Cần làm</b>, ghi âm ngay trên web. Cô nghe lại bản ghi âm và chấm trong tab <b>Giao bài</b> của lớp.</p>
        <div class="sh-cls">${cls.map((c) => `<a class="btn" href="#/lop-cua-toi/${encodeURIComponent(c.id)}?tab=giao-bai&shadow=${L.id}">📋 ${esc(c.name)}</a>`).join("")}</div>` : `<p class="muted">Cô chưa có lớp nào.</p>`;
    }).catch((e) => { $("shTeachBody").textContent = D().srvMsg ? D().srvMsg(e) : e.message; });

    window.addEventListener("hashchange", function off() { stopAudio(); if (rec) try { rec.stop(); } catch (e) {} window.removeEventListener("hashchange", off); });
  }

  window.IVY_SHADOW = { LESSONS, item, dir, loadKho, kIndex, kLevel, lvOptions };
  const R = window.IVY_ACC && window.IVY_ACC.routes;
  if (R) R.shadowing = (p) => Object.assign({ nav: "shadowing" }, p[1] ? pageLesson(decodeURIComponent(p[1])) : pageList());
})();
