/* IVY Teen – Kho đề KET theo sách. Dữ liệu sinh bằng tools/build_ket_sach.py.
 * Đề (PDF) và audio mở từ Drive, học sinh điền phiếu trả lời, máy chấm. Địa chỉ: #<mã đề>?rw | l | s
 * Kết quả: localStorage "ketbank:res:kb-<mã đề>" (core.js tự đồng bộ) + gửi từng câu về bài thầy cô giao (kind "kb"). */
(function () {
  const $ = (s, r = document) => r.querySelector(s), app = $("#app");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const SK = { rw: ["📖", "Reading & Writing"], l: ["🎧", "Listening"], s: ["🗣️", "Speaking"] };
  let BOOKS = [], GR = null, S = null; const cache = {};
  const IS_HS = (() => { try { const s = JSON.parse(localStorage.getItem("ivy-acc") || "null"); return !!(s && s.role === "hs"); } catch (e) { return false; } })();
  const whenCore = () => new Promise((r) => { if (window.IVY_CORE) return r(window.IVY_CORE); window.addEventListener("ivy-core", () => r(window.IVY_CORE), { once: true }); setTimeout(() => r(window.IVY_CORE || null), 8000); });
  async function ensureGrants() { if (!IS_HS || GR) return; const C = await whenCore(); GR = C ? await C.grants() : { list: [], error: "Không kiểm tra được bài được giao. Em tải lại trang nhé." }; }
  function ok(id, skill, mode) { if (!IS_HS) return true; const C = window.IVY_CORE; return !!(C && GR && C.allowed({ kind: "kb", id, skill: skill || "" }, mode)); }
  const ls = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, del: (k) => { try { localStorage.removeItem(k); } catch (e) {} } };
  const res = (id) => ls.get("ketbank:res:kb-" + id, {});
  const prev = (id) => `https://drive.google.com/file/d/${id}/preview`, view = (id) => `https://drive.google.com/file/d/${id}/view`;
  const words = (t) => (String(t || "").trim().match(/\S+/g) || []).length;
  const norm = (s) => { let t = String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘`´']/g, "").replace(/[–—]/g, "-").replace(/[£€$]/g, "").replace(/(\d)[:,](\d)/g, "$1.$2").replace(/,/g, " ").replace(/\s*\bo ?clock\b/, "").replace(/\s+/g, " ").trim()
      .replace(/\s*\b[ap]\.?m\.?$/, "").replace(/(\d)\s*(p|pence|pounds?|euros?|dollars?)$/, "$1").replace(/[.,!?;:"]+$/, "").replace(/^(\d+)\.00$/, "$1").trim();
    if (/^[\d\s-]+$/.test(t)) return t.replace(/[\s-]/g, ""); return t.replace(/-/g, " ").replace(/\s+/g, " ").trim(); };
  const core = (s) => norm(s).replace(/^(?:(?:the|a|an|some|at|on|in|by|for)\s+)+(?=\S)/, "");
  const testOf = (id) => { for (const b of BOOKS) { const t = b.tests.find((x) => x.id === id); if (t) return { b, t }; } return null; };
  const load = async (id) => cache[id] || (cache[id] = await fetch("tests/" + id + ".json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }));
  const lockBox = (id, sk) => { const C = window.IVY_CORE, why = C && C.lockWhy ? C.lockWhy({ kind: "kb", id, skill: sk || "" }) : ""; return `<div class="crumb"><a href="#">← Kho đề theo sách</a></div><div class="box" style="text-align:center;padding:28px 18px"><div style="font-size:42px">🔒</div><h2>Chưa được giao</h2><p>${esc(why || "Phần này chưa được thầy cô giao hoặc đang khoá. Khi thầy cô giao bài, bài sẽ hiện trong mục Cần làm.")}</p>${GR && GR.error ? `<p class="muted">${esc(GR.error)}</p>` : ""}<p><a class="btn pri" href="../../#/cua-em">📋 Xem bài cần làm</a></p></div>`; };

  const mine = (b) => b.tests.filter((t) => t.sk.some((k) => ok(t.id, k))).length;
  function home(want) {
    const list = IS_HS ? BOOKS.slice().sort((a, b) => !!mine(b) - !!mine(a)) : BOOKS; // học sinh: sách có bài được giao lên đầu
    document.title = "Kho đề KET theo sách – IVY Teen";
    app.innerHTML = `<section class="hero"><h1>📚 Kho đề KET theo sách</h1><p>Mỗi sách là một mục, bấm tên sách để xem các test. Mở đề ngay bên cạnh phiếu trả lời, chọn hoặc điền đáp án, máy chấm từng câu.</p></section>
      ${list.map((b, i) => `<details class="box kb-book" id="sach-${b.id}" ${(want ? want === b.id : i === 0) ? "open" : ""}><summary><span class="bi">${b.icon}</span><span><b>${esc(b.title)}</b><small class="muted">${esc(b.pub)}${IS_HS && mine(b) ? ` · 📋 ${mine(b)} test được giao` : ""}</small></span></summary>${b.note ? `<p class="note">${esc(b.note)}</p>` : ""}
        <div class="grid" style="margin:0">${b.tests.map((t) => { const r = res(t.id), sks = Object.keys(SK).filter((k) => t.sk.includes(k));
          return `<div class="topic"><h3>Test ${t.n}</h3><div class="act" style="display:grid;gap:7px;margin-top:4px">${sks.map((k) => { const v = r[k + "-all-test"] || r[k + "-all-practice"];
            return ok(t.id, k) ? `<a class="btn" href="#${t.id}?${k}">${SK[k][0]} ${SK[k][1]}${v ? ` · ${v.s}/${v.mx}` : ""}</a>` : `<span class="btn" style="opacity:.55;cursor:not-allowed">🔒 ${SK[k][1]}</span>`; }).join("")}
            ${!IS_HS && !t.sk.includes("l") ? `<small class="muted">🎧 Listening: chưa có file audio, học sinh chưa thấy. <a href="#${t.id}?l">Xem thử</a></small>` : ""}</div></div>`; }).join("")}</div></details>`).join("")}`;
    const w = want && document.getElementById("sach-" + want); if (w) w.scrollIntoView();
  }

  /* Đáp án KHÔNG có trong file đề công khai: giáo viên lấy qua máy chủ (kbKey); học sinh nộp bài thì máy chủ chấm (kbSubmit). */
  const items = (P) => P.groups.flatMap((g) => Array.from({ length: g.n || (g.answers || []).length }, (_, k) => ({ n: g.from + k, g, a: g.answers ? g.answers[k] : undefined, show: g.show && g.show[k] })));
  const right = (q) => { const v = S.ans[q.n]; return q.a !== undefined && v != null && v !== "" && (Array.isArray(q.a) ? q.a.some((x) => norm(x) === norm(v) || (q.g.answers.length !== 10 && core(x) === core(v))) : v === q.a); };
  const key = (q) => (q.show ? q.show : Array.isArray(q.a) ? q.a.slice(0, 4).join(" / ") : q.a);
  /* Học sinh làm như thi thật: không thấy đúng/sai từng câu, nộp 1 lần, máy chủ chấm; đáp án xem trong mục bài làm sau khi hết hạn. */
  const shown = (q) => !IS_HS && q.a !== undefined && (S.sub || (S.mode === "luyen" && S.done[q.n]));
  const dk = () => (IS_HS ? `kb-draft2:${S.id}:${S.sk}` : `kb-draft:${S.id}:${S.sk}:${S.mode}`);
  const keep = () => { if (!S.sub) ls.set(dk(), { ans: S.ans, done: S.done, w: S.w }); };

  async function paper(id, sk, mode) {
    AUS.forEach((a) => { try { a.pause(); } catch (e) {} }); AUS.clear();
    const f = testOf(id); if (!f) return home();
    if (!SK[sk]) sk = f.t.sk.find((k) => ok(id, k)) || "rw";
    if ((IS_HS && !f.t.sk.includes(sk)) || !ok(id, sk)) { app.innerHTML = lockBox(id, sk); return; }
    const T = await load(id), P = T.papers[sk];
    mode = mode === "test" || mode === "luyen" ? mode : ok(id, sk, "luyen") ? "luyen" : "test";
    if (sk !== "s" && !ok(id, sk, mode)) mode = mode === "test" ? "luyen" : "test";
    clearInterval(TM);
    if (!IS_HS && P.groups && !P.groups[0].answers) { const C = await whenCore(); try { if (C && C.isStaff && C.isStaff()) { const k = (await C.api("kbKey", { id })).key; ["rw", "l"].forEach((x) => (k[x] || []).forEach((g, i) => T.papers[x] && T.papers[x].groups[i] && Object.assign(T.papers[x].groups[i], { answers: g.answers, show: g.show }))); } } catch (e) {} }
    const noKey = !IS_HS && P.groups && !P.groups[0].answers;
    let SV = null;
    if (IS_HS && P.groups) {
      const C = await whenCore();
      try {
        const j = await C.myAsg(true), today = C.isoDay(new Date());
        const asgs = (j.assignments || []).filter((a) => a.date <= today && C.workMatch(C.parseWork(a.link), { kind: "kb", id, skill: sk }));
        if (!asgs.length) { app.innerHTML = lockBox(id, sk); return; }
        SV = Object.assign(await C.api("kbStart", { aid: asgs[0].id, id, sk, mode }), { asgs, aid: asgs[0].id, t0: Date.now() });
      } catch (e) { app.innerHTML = `<div class="crumb"><a href="#">← Kho đề theo sách</a></div><div class="box" style="text-align:center;padding:28px 18px"><div style="font-size:42px">⚠️</div><h2>Chưa mở được bài</h2><p>${esc(e.message || e)}</p><p><a class="btn pri" href="../../#/cua-em">📋 Xem bài cần làm</a></p></div>`; return; }
    }
    S = { id, sk, mode, T, P, ans: {}, done: {}, w: {}, W: P.write || [], sub: false, q: P.groups ? items(P) : [], ot: {}, sv: SV, lock: !!(SV && SV.done), listens: (SV && SV.listens) || {} };
    if (P.content) P.content.forEach((sec) => (sec.blocks || []).forEach((b) => { if (b.t === "q" && b.opts) S.ot[b.n] = b.opts; }));
    const d = ls.get(dk(), null); if (d) Object.assign(S, { ans: d.ans || {}, done: d.done || {}, w: d.w && typeof d.w === "object" ? d.w : d.w && P.write ? { [P.write[0].n]: d.w } : {} });
    document.title = `Test ${T.n} · ${T.bookTitle}`;
    app.innerHTML = `<div class="crumb"><a href="#">← Kho đề theo sách</a><span class="muted">/ ${esc(T.bookTitle)}</span></div>
      <h1 style="font-size:23px;margin:6px 0 10px">Test ${T.n} · ${SK[sk][1]}</h1>
      <div class="tabs">${Object.keys(SK).filter((k) => (f.t.sk.includes(k) || !IS_HS) && ok(id, k)).map((k) => `<a class="tab ${k === sk ? "on" : ""}" style="text-decoration:none" href="#${id}?${k}">${SK[k][0]} ${SK[k][1]}</a>`).join("")}</div>
      ${S.q.length ? `<div class="modebar"><div class="seg">${ok(id, sk, "luyen") ? `<button data-m="luyen" class="${mode === "luyen" ? "on" : ""}">🎯 Luyện tập</button>` : ""}${ok(id, sk, "test") ? `<button data-m="test" class="${mode === "test" ? "on" : ""}">📝 Kiểm tra</button>` : ""}</div><span class="muted" style="font-size:13.5px">${IS_HS ? (mode === "luyen" ? "Luyện tập: không tính giờ, nghe tối đa 3 lần, được dừng." : "Kiểm tra: tính giờ như thi thật, nghe tối đa 2 lần, không dừng.") + " Nộp 1 lần, máy chấm sau khi nộp." : mode === "luyen" ? "Trả lời xong câu nào biết đúng/sai câu đó, vẫn đổi được đáp án trước khi nộp." : "Làm hết rồi bấm Nộp bài để xem điểm."}</span></div>` : `<p class="note">Đọc câu hỏi trong đề, tập nói theo cặp rồi ghi âm và nộp trong mục <b>Cần làm</b>.${P.all ? ` File Speaking gồm các test của cả sách, em kéo tới phần <b>Test ${T.n}</b>.` : ""}</p>`}
      ${noKey ? `<p class="note">⚠️ Chưa tải được đáp án nên trang chưa báo đúng/sai. Thầy cô kiểm tra đã đăng nhập tài khoản giáo viên chưa rồi tải lại trang.</p>` : ""}
      ${sk === "l" && !P.content ? (P.audio.length ? `<div class="box audios">${P.audio.map((a) => `<div class="aud"><div class="al">🎵 ${esc(a[0])}</div><div class="pl" data-aid="${a[1]}"></div></div>`).join("")}</div>` : `<p class="note">Đề này chưa có file audio nên học sinh chưa thấy phần Listening.</p>`) : ""}
      ${P.content ? `<div id="work" class="kc"></div>` : `<div class="split ${S.q.length ? "" : "nodoc"}"><div class="docview"><iframe src="${prev(P.pdf)}" title="Đề Test ${T.n}" allow="fullscreen"></iframe><p style="margin:6px 0 0;font-size:13.5px"><a href="${view(P.pdf)}" target="_blank" rel="noopener">Mở đề ở tab mới ↗</a></p></div>${S.q.length ? `<div id="work"></div>` : ""}</div>`}
      ${S.q.length ? `<div class="footbar"><span class="score" id="score"></span><span id="timer" style="font-weight:800;margin-left:10px"></span><span style="flex:1"></span>${S.lock ? "" : `<button class="btn pri" id="submit">Nộp bài</button>`}${IS_HS ? "" : `<button class="btn ghost" id="redo">↺ Làm lại</button>`}</div>` : ""}`;
    app.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => (location.hash = `#${id}?${sk}/${b.dataset.m}`)));
    app.querySelectorAll("[data-aid]").forEach(player);
    if (S.q.length) { draw(); if ($("#submit")) $("#submit").onclick = () => submit(); timer(); if ($("#redo")) $("#redo").onclick = () => {
      if (!S.sub && Object.keys(S.ans).length && !confirm("Xoá các câu đã làm và làm lại từ đầu?")) return; ls.del(dk()); if (S.sub) (S.P.audio || []).forEach((a) => ls.del(lk(a[1]))); paper(id, sk, S.mode); }; }
    window.scrollTo(0, 0);
  }
  /* File nghe: tải qua máy chủ (thao tác kbAudio, từng đoạn 3 MB) rồi tự phát, KHÔNG cho tua.
   * Học sinh: Kiểm tra nghe tối đa 2 lần, Luyện tập 3 lần (đếm khi bấm nghe từ đầu; Kiểm tra không có nút dừng). Giáo viên không giới hạn. */
  let TM = 0;
  /* Kiểm tra (học sinh): đếm ngược theo giờ bắt đầu lưu trên máy chủ (tải lại trang không được thêm giờ); hết giờ tự nộp. */
  function timer() {
    const sv = S.sv; if (!sv || !sv.start || S.lock) return;
    const end = sv.t0 + (sv.start + sv.limit * 60000 - sv.now), el = $("#timer");
    const tick = () => { const left = Math.round((end - Date.now()) / 1000); if (!el.isConnected) return clearInterval(TM);
      el.textContent = `⏱ ${left > 0 ? mmss(left) : "0:00"}`; el.style.color = left < 300 ? "#c62828" : "";
      if (left <= 0) { clearInterval(TM); toast("Hết giờ làm bài – bài được nộp tự động."); submit(true); } };
    tick(); TM = setInterval(tick, 1000);
  }
  const MAXL = { test: 2, luyen: 3 }, blobs = {}, AUS = new Set();
  const lk = (aid) => `kb-listen:${S.id}:${S.mode}:${aid}`;
  async function fetchAudio(aid, prog) {
    if (blobs[aid]) return blobs[aid];
    let cs = null; if (!IS_HS) try { cs = await caches.open("kb-audio-v1"); const hit = await cs.match("/kb-audio/" + aid); if (hit) return (blobs[aid] = await hit.blob()); } catch (e) { cs = null; }
    const C = await whenCore(); if (!C || !C.API) throw new Error("Website chưa kết nối máy chủ.");
    const first = await C.api("kbAudio", { id: aid, part: 0 }), parts = [first.data], n = first.parts; let got = 1; prog(got / n);
    const rest = []; for (let i = 1; i < n; i++) rest.push(i);
    const worker = async () => { while (rest.length) { const i = rest.shift(); const r = await C.api("kbAudio", { id: aid, part: i }); parts[i] = r.data; prog(++got / n); } };
    await Promise.all([worker(), worker(), worker()]);
    const bin = parts.map((d) => { const s2 = atob(d), u = new Uint8Array(s2.length); for (let i = 0; i < s2.length; i++) u[i] = s2.charCodeAt(i); return u; });
    const blob = new Blob(bin, { type: first.mime || "audio/mpeg" });
    try { if (cs) await cs.put("/kb-audio/" + aid, new Response(blob)); } catch (e) {}
    return (blobs[aid] = blob);
  }
  const mmss = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  function player(box) {
    const aid = box.dataset.aid, max = IS_HS ? (S.sv && S.sv.max) || MAXL[S.mode] || 3 : 0, canPause = S.mode !== "test" || !IS_HS;
    let au = null, url = "";
    const used = () => (IS_HS ? +S.listens[aid] || 0 : 0); // học sinh: máy chủ đếm lượt nghe
    const info = () => (max ? `Đã nghe ${Math.min(used(), max)}/${max} lần` : "Giáo viên: nghe không giới hạn");
    box.innerHTML = `<div class="ap"><button class="apb" type="button">▶ Nghe</button><div class="apt"><div class="apbar"><i></i></div><div class="apm"><span class="aps">${info()}</span><span class="apc"></span></div></div></div>`;
    const btn = $(".apb", box), bar = $(".apbar i", box), st = $(".aps", box), clk = $(".apc", box);
    const sync = () => {
      const left = !max || used() < max, playing = au && !au.paused && !au.ended;
      st.textContent = info();
      if (playing) { btn.textContent = canPause ? "⏸ Dừng" : "🔊 Đang phát…"; btn.disabled = !canPause; }
      else if (au && au.currentTime > 0 && !au.ended) { btn.textContent = "▶ Nghe tiếp"; btn.disabled = false; }
      else { btn.textContent = left ? (used() ? "▶ Nghe lại từ đầu" : "▶ Nghe") : "Hết lượt nghe"; btn.disabled = !left; }
    };
    btn.onclick = async () => {
      if (au && !au.paused && !au.ended) { if (canPause) au.pause(); return sync(); }
      if (au && au.currentTime > 0 && !au.ended) { au.play(); return; }
      if (max && used() >= max) return sync();
      if (IS_HS && S.lock) { st.textContent = "Em đã nộp bài này."; return; }
      if (max && used() && !confirm(`Em còn ${max - used()} lượt nghe. Nghe lại từ đầu?`)) return;
      if (IS_HS) { btn.disabled = true; try { const C = await whenCore(), r = await C.api("kbListen", { aid: S.sv.aid, id: S.id, sk: "l", mode: S.mode, audio: aid }); S.listens[aid] = r.used; } catch (e) { st.textContent = e.message || String(e); btn.disabled = false; return; } }
      if (!au) {
        btn.disabled = true; btn.textContent = "Đang tải…";
        try { const b = await fetchAudio(aid, (f) => (btn.textContent = `Đang tải ${Math.round(f * 100)}%`)); url = URL.createObjectURL(b); }
        catch (e) { st.textContent = "Không tải được file nghe: " + (e.message || e) + " Em bấm lại để thử."; btn.disabled = false; btn.textContent = "↻ Thử lại"; return; }
        au = new Audio(url); au.preload = "auto";
        au.ontimeupdate = () => { if (au.duration) bar.style.width = (100 * au.currentTime / au.duration) + "%"; clk.textContent = `${mmss(au.currentTime)} / ${mmss(au.duration)}`; };
        au.onseeking = () => { if (au._t != null && Math.abs(au.currentTime - au._t) > 1.5) au.currentTime = au._t; };
        au.addEventListener("timeupdate", () => { if (!au.seeking) au._t = au.currentTime; });
        au.onplay = au.onpause = sync; au.onended = () => { au._t = 0; au.currentTime = 0; bar.style.width = "0"; sync(); };
        box._au = au; AUS.add(au);
      }
      document.querySelectorAll(".pl").forEach((o) => o !== box && o._au && !o._au.paused && o._au.pause());
      au._t = 0; au.currentTime = 0;
      try { await au.play(); } catch (e) { st.textContent = "Trình duyệt chặn phát âm thanh. Em bấm vào nút ▶ trên trang rồi thử lại."; }
      sync();
    };
    sync();
  }
  function rowHtml(q) {
    const sh = shown(q), r = sh && right(q), v = S.ans[q.n];
    return `<span class="qn" style="${sh ? `background:var(--${r ? "ok" : "bad"});color:#fff` : ""}">${q.n}</span>` + (q.g.opts
      ? `<div class="letters ${S.ot[q.n] ? "wide" : ""}">${[...q.g.opts].map((l) => `<button class="lt ${sh ? (l === q.a ? "right" : l === v ? "wrong" : "") : l === v ? "sel" : ""}" ${S.lock ? "disabled" : ""} data-v="${l}" aria-label="Câu ${q.n}: ${l}">${S.ot[q.n] && S.ot[q.n][l] != null ? `<b>${l}</b><span>${S.ot[q.n][l]}</span>` : l}</button>`).join("")}</div>`
      : `<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${q.n}" value="${esc(v || "")}" placeholder="Đáp án…" class="${sh ? (r ? "right" : "wrong") : ""}" ${S.sub || S.lock ? "disabled" : ""}>${sh && !r && q.a !== undefined ? `<span class="fix">→ ${esc(key(q))}</span>` : ""}`);
  }
  function drawRow(q) {
    const el = $(`#q${q.n}`); el.innerHTML = rowHtml(q);
    if (S.sub || S.lock) return; // chưa nộp thì luôn đổi được đáp án
    const done = () => { if (S.mode === "luyen" && !IS_HS) S.done[q.n] = true; drawRow(q); keep(); score(); };
    el.querySelectorAll(".lt").forEach((b) => (b.onclick = () => { S.ans[q.n] = b.dataset.v; done(); }));
    const i = $("input", el); if (i) { i.oninput = () => { S.ans[q.n] = i.value; keep(); score(); };
      i.onchange = () => { if (i.value.trim()) done(); else if (S.done[q.n]) { delete S.done[q.n]; drawRow(q); keep(); score(); } };
      i.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); const nx = $(`#q${q.n + 1} input`); if (nx) nx.focus(); else i.blur(); } }; }
  }
  const IMG = (src) => (/^https?:/.test(src) ? src : "img/" + src);
  function block(b) {
    switch (b.t) {
      case "h": return `<h3 class="kh">${b.html}</h3>`;
      case "p": return `<p class="kp">${b.html}</p>`;
      case "box": return `<div class="kbox ${b.k || ""}">${b.title ? `<div class="kbt">${b.title}</div>` : ""}${b.head ? `<div class="kmh">${b.head}</div>` : ""}<div class="kbb">${b.html}</div></div>`;
      case "sign": return `<div class="ksign">${b.html}</div>`;
      case "img": return `<img class="kimg" src="${IMG(b.src)}" alt="${esc(b.alt || "")}" loading="lazy" style="${b.w ? `max-width:${b.w}px` : ""}">`;
      case "list": return `<div class="klist">${b.items.map((x) => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`;
      case "q": return `<div class="kq"><div class="kst"><span class="kn">${b.n}</span><div>${b.html || ""}</div></div>${b.img ? `<img class="kimg" src="${IMG(b.img)}" alt="Câu ${b.n}" loading="lazy" style="${b.w ? `max-width:${b.w}px` : ""}">` : ""}${b.sign ? `<div class="ksign">${b.sign}</div>` : ""}<div class="srow" id="q${b.n}"></div></div>`;
      case "write": return `<div class="kq"><textarea id="wr${b.n}" aria-label="Câu ${b.n}" ${S.sub || S.lock ? "disabled" : ""}>${esc(S.w[b.n] || "")}</textarea><div class="wc" id="wc${b.n}"></div></div>`;
      case "row": return `<div class="krow">${b.cols.map((c) => `<div>${c.map(block).join("")}</div>`).join("")}</div>`;
    }
    return "";
  }
  function drawContent() {
    const aud = (lbl) => { const a = (S.P.audio || []).find((x) => x[0] === lbl); return a ? `<div class="aud"><div class="al">🎵 Nghe ${esc(lbl)}</div><div class="pl" data-aid="${a[1]}"></div></div>` : ""; };
    const parts = S.P.content.map((x) => x.part), rest = S.sk === "l" ? (S.P.audio || []).filter((a) => parts.indexOf(a[0]) < 0) : [];
    $("#work").innerHTML = (rest.length ? `<div class="box kaud-top">${rest.map((a) => `<div class="aud"><div class="al">🎵 ${esc(a[0])}</div><div class="pl" data-aid="${a[1]}"></div></div>`).join("")}</div>` : "") + S.P.content.map((sec) => `<section class="box ksec"><div class="ksh"><b>${esc(sec.part)}</b>${sec.qs ? `<span class="muted">${esc(sec.qs)}</span>` : ""}</div>${sec.instr ? `<p class="kin">${sec.instr}</p>` : ""}${S.sk === "l" ? aud(sec.part) : ""}${(sec.blocks || []).map(block).join("")}</section>`).join("")
      + (S.sk === "l" && !(S.P.audio || []).length ? `<p class="note">Đề này chưa có file audio.</p>` : "");
    $("#work").querySelectorAll("[data-aid]").forEach(player);
    S.q.forEach(drawRow);
    S.W.forEach((W) => { const t = $("#wr" + W.n); if (!t) return; const c = () => ($("#wc" + W.n).textContent = `${words(t.value)} từ`); c(); t.oninput = () => { S.w[W.n] = t.value; c(); keep(); score(); }; });
    score();
  }
  function draw() {
    if (S.P.content) return drawContent();
    $("#work").innerHTML = `<div class="box"><h2>🧾 Phiếu trả lời</h2><div class="sheet">${S.P.groups.map((g) => `<div class="sg"><h4>${esc(g.label)}</h4>${g.answers.map((_, k) => `<div class="srow" id="q${g.from + k}"></div>`).join("")}</div>`).join("")}
      ${S.W.map((W) => `<div class="sg"><h4>${esc(W.label)} (câu ${W.n})</h4><p class="muted" style="margin:0;font-size:14px">Đọc yêu cầu trong đề rồi viết ${esc(W.len)}. Thầy cô chấm phần này.</p><textarea id="wr${W.n}" aria-label="Câu ${W.n}" ${S.sub ? "disabled" : ""}>${esc(S.w[W.n] || "")}</textarea><div class="wc" id="wc${W.n}"></div></div>`).join("")}</div></div>`;
    S.q.forEach(drawRow);
    S.W.forEach((W) => { const t = $("#wr" + W.n), c = () => ($("#wc" + W.n).textContent = `${words(t.value)} từ`); c(); t.oninput = () => { S.w[W.n] = t.value; c(); keep(); score(); }; });
    score();
  }
  const miss = () => S.q.filter((q) => !String(S.ans[q.n] || "").trim()).map((q) => q.n).concat(S.W.filter((W) => !(S.w[W.n] || "").trim()).map((W) => W.n));
  function score() { const k = S.q.filter(right).length, m = miss().length, tot = S.q.length + S.W.length;
    if (IS_HS && S.lock) { const d = S.sv && S.sv.done; $("#score").textContent = d ? `🏁 Em đã nộp: đúng ${d.ok}/${d.n} câu (${d.pct}%)` : "🏁 Em đã nộp bài"; return; }
    if (IS_HS) { $("#score").textContent = `Đã làm ${tot - m}/${tot}`; return; }
    $("#score").textContent = S.sub ? `🏁 ${k}/${S.q.length} câu đúng (${Math.round((k / S.q.length) * 100)}%)` : `Đã làm ${tot - m}/${tot}`; }
  function toast(m) { const t = document.createElement("div"); t.textContent = m; t.setAttribute("role", "status"); t.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1d2433;color:#fff;padding:10px 16px;border-radius:12px;font-weight:600;z-index:50;max-width:90vw"; document.body.appendChild(t); setTimeout(() => t.remove(), 4200); }
  async function submit(force) {
    if (S.lock || S.busy) return;
    const m = miss();
    if (IS_HS) return submitHs(force, m);
    if (S.q.length && S.q[0].a === undefined) return toast("Đăng nhập tài khoản giáo viên để máy chấm và xem đáp án.");
    if (m.length) { toast(`Em cần làm đủ mới nộp được. Còn ${m.length} câu: ${m.slice(0, 8).join(", ")}${m.length > 8 ? "…" : ""}`); const el = $(S.W.some((W) => W.n === m[0]) ? "#wr" + m[0] : `#q${m[0]}`); el.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    const k = S.q.filter(right).length, mx = S.q.length, pm = S.mode === "test" ? "test" : "practice";
    S.sub = true; ls.del(dk()); draw(); $("#submit").remove();
    const R = res(S.id), rk = `${S.sk}-all-${pm}`, o = R[rk]; R[rk] = { s: k, mx, mode: pm, at: Date.now(), best: Math.max(k, (o && o.best) || 0) }; ls.set("ketbank:res:kb-" + S.id, R);
    toast(`Em đúng ${k}/${mx} câu.`);
    const C = window.IVY_CORE; if (!IS_HS || !C || !C.reportWork) return;
    const log = S.q.map((q) => ({ q: `Câu ${q.n} · ${q.g.label}`, a: S.ans[q.n], k: key(q), ok: right(q) }));
    S.W.forEach((W) => log.push({ q: `Câu ${W.n} · ${W.label}`, a: S.w[W.n], k: "", ok: null }));
    const f = testOf(S.id);
    C.reportWork({ kind: "kb", id: S.id, skill: S.sk, ofAll: f.t.sk.filter((x) => x !== "s").length }, { key: S.sk, title: `${S.T.bookTitle} Test ${S.T.n} · ${SK[S.sk][1]}${pm === "test" ? " · kiểm tra" : " · luyện tập"}`, pct: Math.round((k / mx) * 100), ok: k, n: mx, log });
  }
  /* Học sinh nộp: gửi câu trả lời lên máy chủ chấm (đáp án không có trên trang). */
  async function submitHs(force, m) {
    if (!force && m.length) { toast(`Em cần làm đủ mới nộp được. Còn ${m.length} câu: ${m.slice(0, 8).join(", ")}${m.length > 8 ? "…" : ""}`); const el = $(S.W.some((W) => W.n === m[0]) ? "#wr" + m[0] : `#q${m[0]}`); el.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    if (!force && !confirm("Nộp bài? Em chỉ được nộp 1 lần.")) return;
    const C = await whenCore(), btn = $("#submit"); S.busy = true; if (btn) { btn.disabled = true; btn.textContent = "Đang nộp…"; }
    const f = testOf(S.id), title = `${S.T.bookTitle} Test ${S.T.n} · ${SK[S.sk][1]}`, out = [];
    let r0 = null, err = "";
    for (const a of S.sv.asgs) {
      try { const r = await C.api("kbSubmit", { aid: a.id, id: S.id, sk: S.sk, mode: S.mode, ans: S.ans, w: S.w, title, of: (C.parseWork(a.link) || {}).skill ? 1 : f.t.sk.filter((x) => x !== "s").length }); r0 = r0 || r; out.push({ a, res: { title, pct: r.pct, ok: r.ok, n: r.n }, web: r.web || [], submitted: !!r.submitted }); }
      catch (e) { err = e.message || String(e); }
    }
    S.busy = false;
    if (!r0) { if (btn) { btn.disabled = false; btn.textContent = "Nộp bài"; } toast("Chưa nộp được: " + err + " Em bấm Nộp bài lần nữa."); return; }
    clearInterval(TM); S.lock = true; S.sub = true; S.sv.done = { pct: r0.pct, ok: r0.ok, n: r0.n }; ls.del(dk());
    const R = res(S.id), pm = S.mode === "test" ? "test" : "practice"; R[`${S.sk}-all-${pm}`] = { s: r0.ok, mx: r0.n, mode: pm, at: Date.now(), best: r0.ok }; ls.set("ketbank:res:kb-" + S.id, R);
    draw(); if (btn) btn.remove(); $("#timer").textContent = "";
    toast(`Đã nộp. Em đúng ${r0.ok}/${r0.n} câu.`);
    if (C.workPanel) C.workPanel(out);
  }
  async function route() {
    const [id, q] = decodeURIComponent(location.hash.slice(1)).split("?"), [sk, mode] = (q || "").split("/");
    await ensureGrants();
    try { if (!id || id.startsWith("sach-")) home(id.slice(5)); else await paper(id, sk, mode); } catch (e) { console.error(e); app.innerHTML = `<p class="empty">Không tải được bài. Em thử tải lại trang nhé.</p>`; }
  }
  fetch("books.json?v=202612231945").then((r) => r.json()).then((b) => { BOOKS = b; route(); }).catch(() => (app.innerHTML = `<p class="empty">Không tải được danh sách sách.</p>`));
  window.addEventListener("hashchange", route);
})();
