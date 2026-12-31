/* IVY Teen – lõi tài khoản: phiên đăng nhập, gọi máy chủ, đồng bộ tiến độ.
 * Dùng chung cho trang chính, Phòng thi ảo và Kho đề KET (cùng localStorage). */
(function () {
  "use strict";
  const API = ((window.IVY_CONFIG || {}).API_URL || "").trim();
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
    keys() { try { return Object.keys(localStorage); } catch (e) { return []; } },
  };
  const SRC = (document.currentScript && document.currentScript.src) || new URL("assets/core.js", location.href).href;
  const pad = (n) => String(n).padStart(2, "0");
  const isoDay = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());

  const session = () => ls.get("ivy-acc", null);
  const setSession = (s) => ls.set("ivy-acc", s);

  async function api(action, data, opt) {
    const v = session(); if (v && v.view) return viewApi(action, data || {}, opt);
    return rawApi(action, data, opt);
  }
  async function rawApi(action, data, opt) {
    if (!API) throw new Error("Website chưa kết nối máy chủ tài khoản.");
    const s = session();
    const body = JSON.stringify(Object.assign({ action, token: s && s.token }, data || {}));
    let r;
    try { r = await fetch(API, { method: "POST", body, keepalive: !!(opt && opt.keepalive), redirect: "follow" }); }
    catch (e) { throw new Error("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại."); }
    let j; try { j = await r.json(); } catch (e) { throw new Error("Máy chủ trả lời không hợp lệ."); }
    if (!j.ok) {
      if (j.auth && s) { viewClean(); ls.del("ivy-acc"); window.dispatchEvent(new Event("ivy-auth")); }
      const err = new Error(j.error || "Có lỗi xảy ra."); err.auth = !!j.auth; throw err;
    }
    return j;
  }

  /* ---------- Xem như học sinh (giáo viên) ----------
   * Giáo viên thấy đúng giao diện và bài giao của lớp như một học sinh mới. Phiên thật cất ở "ivy-acc-staff".
   * Mọi thao tác ghi (nộp bài, điểm, đồng bộ…) chỉ giả lập trên máy này; máy chủ chỉ nhận các thao tác ĐỌC trong viewApi. */
  const VIEW_PREFIX = ["ivy-hw-v2-", "ketbank:", "kb-draft", "kb-listen:"], VIEW_KEYS = ["ivy-exam-v3", "ivy-days", "ivy-sync-fp", "ivy-sync-at", "ivy-myclass", "ivy-hw-v1", "dj-noti-seen", "dj-me-tab2", "dj-av-asked"];
  const viewKeys = () => ls.keys().filter((k) => VIEW_KEYS.includes(k) || VIEW_PREFIX.some((p) => k.startsWith(p)));
  const viewing = () => { const s = session(); return !!(s && s.view); };
  function startView(cls) {
    const s = session(); if (!s || s.view || s.role === "hs" || !cls) return;
    const keep = {}; viewKeys().forEach((k) => { keep[k] = localStorage.getItem(k); ls.del(k); });
    ls.set("ivy-view-keep", keep); ls.set("ivy-view-data", { web: [], sub: [], start: {}, listen: {} });
    ls.set("ivy-acc-staff", s); ls.set("dj-av-asked", true);
    setSession({ token: s.token, code: "XEM-THU", role: "hs", role_name: "Học sinh", name: "Học sinh xem thử", cls, bonus: [], points: [], avatar: "", at: Date.now(), checked: Date.now(), view: true });
    applyClass(cls);
    location.hash = "#/"; location.reload();
  }
  /* Dọn dữ liệu xem thử, trả lại dữ liệu cũ của máy và phiên giáo viên. */
  function viewClean() {
    const st = ls.get("ivy-acc-staff", null); if (!st) return null;
    viewKeys().forEach((k) => ls.del(k));
    const keep = ls.get("ivy-view-keep", {}) || {}; Object.keys(keep).forEach((k) => { try { localStorage.setItem(k, keep[k]); } catch (e) {} });
    ["ivy-view-keep", "ivy-view-data", "ivy-acc-staff"].forEach((k) => ls.del(k));
    return st;
  }
  function endView() {
    const s = session(), id = s && s.cls && s.cls.id, st = viewClean(); if (!st) return;
    setSession(st);
    const to = new URL("../", SRC).href + "#/lop-cua-toi" + (id ? "/" + encodeURIComponent(id) + "?tab=giao-bai" : "");
    if (to.split("#")[0] === location.href.split("#")[0]) { location.hash = to.split("#")[1]; location.reload(); } else location.href = to;
  }
  const kbN = (s) => { const t = String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘`´']/g, "").replace(/[–—]/g, "-").replace(/[£€$]/g, "").replace(/(\d)[:,](\d)/g, "$1.$2").replace(/,/g, " ").replace(/\s*\bo ?clock\b/, "").replace(/\s+/g, " ").trim()
      .replace(/\s*\b[ap]\.?m\.?$/, "").replace(/(\d)\s*(p|pence|pounds?|euros?|dollars?)$/, "$1").replace(/[.,!?;:"]+$/, "").replace(/^(\d+)\.00$/, "$1").trim();
    return /^[\d\s-]+$/.test(t) ? t.replace(/[\s-]/g, "") : t.replace(/-/g, " ").replace(/\s+/g, " ").trim(); };
  const kbC = (s) => kbN(s).replace(/^(?:(?:the|a|an|some|at|on|in|by|for)\s+)+(?=\S)/, "");
  async function viewApi(action, d) {
    const s = session(), cid = s.cls && s.cls.id, V = Object.assign({ web: [], sub: [], start: {}, listen: {} }, ls.get("ivy-view-data", {})), save = () => ls.set("ivy-view-data", V);
    const n = new Date(), now = `${isoDay(n)} ${pad(n.getHours())}:${pad(n.getMinutes())}`;
    const list = async () => ((await rawApi("assignments", { id: cid })).assignments || []).filter((a) => !a.time || !a.rel || a.rel <= now); // bài hẹn giờ chưa tới giờ: học sinh chưa thấy
    const once = (a) => /(^|\/)phong-thi\/(ket|ket-sach)\//.test(String((a && a.link) || ""));
    const putWeb = (a, r) => { const old = V.web.find((w) => w.aid === a.id && w.key === r.key);
      if (old && once(a)) throw new Error(`Em đã nộp phần này rồi (lần đầu được ${old.pct}%). Lần làm lại không được tính điểm. Muốn làm lại, em xin thầy cô mở lại bài nhé.`);
      const o = Object.assign(old || { id: "W" + Date.now(), aid: a.id, code: s.code, tries: 0, best: 0, aiAt: "", wait: 0 }, r, { at: now }); o.tries++; o.best = Math.max(o.best, o.pct); if (!old) V.web.push(o); save(); };
    const lim = (id, sk) => (sk === "rw" ? (/^trainer-1-/.test(id) ? 60 : 70) : 40), mx = (a) => ((a && a.mode === "test") || d.mode === "test" ? 2 : 3);
    const find = async () => { const a = (await list()).find((x) => x.id === d.aid); if (!a) throw new Error("Không tìm thấy bài tập trong lớp của em."); return a; };
    switch (action) {
      case "me": return { ok: true, profile: { code: s.code, role: "hs", role_name: s.role_name, name: s.name, cls: s.cls, bonus: [], points: [], avatar: "" } };
      case "pull": return { ok: true, snap: null };
      case "sync": case "aiTick": return { ok: true };
      case "assignments": return { ok: true, assignments: await list(), submissions: V.sub, web: V.web };
      case "stories": return rawApi("stories", { id: cid });
      case "kbAudio": return rawApi("kbAudio", d);
      case "webDetail": return { ok: true, web: V.web.filter((w) => w.aid === d.aid) };
      case "webResult": { const a = await find(); putWeb(a, { key: d.key || "all", title: d.title || "", pct: Math.round(+d.pct || 0), ok: +d.ok || 0, n: +d.n || 0, of: +d.of || 1, log: d.log || [] }); return { ok: true, web: V.web.filter((w) => w.aid === a.id), submitted: V.sub.some((x) => x.aid === a.id), assignment: a }; }
      case "submit": { if ((d.files || []).length) break; const o = { id: "S" + Date.now(), aid: d.aid, code: s.code, name: s.name, img: false, note: d.note || "", at: now, files: [], text: d.text || "", score: "", comment: "", graded: "", ret: "", retAt: "" }; V.sub = V.sub.filter((x) => x.aid !== d.aid).concat(o); save(); return { ok: true, submission: o, stars: 0 }; }
      case "unsubmit": V.sub = V.sub.filter((x) => x.aid !== d.aid); save(); return { ok: true };
      case "kbStart": { const a = await find(), k = `${a.id}:${d.id}`, w = V.web.find((x) => x.aid === a.id && x.key === d.sk), ln = V.listen[k] || {};
        if (w) return { ok: true, done: { pct: w.pct, ok: w.ok, n: w.n, at: w.at }, listens: ln, max: mx(a) };
        let st = null; if (d.mode === "test") { st = V.start[k + d.sk] = V.start[k + d.sk] || Date.now(); save(); }
        return { ok: true, start: st, now: Date.now(), limit: lim(d.id, d.sk), listens: ln, max: mx(a) }; }
      case "kbListen": { const a = await find(), k = `${a.id}:${d.id}`, ln = (V.listen[k] = V.listen[k] || {}), m = mx(a); if ((ln[d.audio] || 0) >= m) throw new Error(`Em đã hết ${m} lượt nghe file này.`); ln[d.audio] = (ln[d.audio] || 0) + 1; save(); return { ok: true, used: ln[d.audio], max: m }; }
      case "kbSubmit": { const a = await find(), key = (await rawApi("kbKey", { id: d.id })).key, log = []; let ok = 0, t = 0;
        (key[d.sk] || []).forEach((g) => g.answers.forEach((ak, i) => { const q = g.from + i, v2 = String((d.ans || {})[q] == null ? "" : d.ans[q]), y = v2 !== "" && (Array.isArray(ak) ? ak.some((x) => kbN(x) === kbN(v2) || (g.answers.length !== 10 && kbC(x) === kbC(v2))) : v2 === ak); t++; if (y) ok++; log.push({ q: `Câu ${q} · ${g.label || ""}`, a: v2, k: "", ok: y ? 1 : 0 }); }));
        const pct = t ? Math.round((ok / t) * 100) : 0; putWeb(a, { key: d.sk, title: d.title || "", pct, ok, n: t, of: +d.of || 1, log });
        return { pct, ok, n: t, web: V.web.filter((w) => w.aid === a.id), submitted: V.sub.some((x) => x.aid === a.id)}; }
    }
    throw new Error("Đang xem như học sinh nên thao tác này không gửi lên máy chủ.");
  }
  function viewBar() {
    if (!viewing() || document.getElementById("ivyView")) return;
    const s = session(), el = document.createElement("div"); el.id = "ivyView"; el.setAttribute("role", "status");
    el.style.cssText = "position:sticky;top:0;z-index:99998;display:flex;gap:6px 14px;align-items:center;justify-content:center;flex-wrap:wrap;background:#ffc83d;color:#14163a;padding:7px 12px;font:600 14px/1.35 'Be Vietnam Pro','Lexend',system-ui,sans-serif";
    const t = document.createElement("span"); t.textContent = `👁 Đang xem như học sinh lớp ${(s.cls && s.cls.name) || ""} · kết quả không được lưu`;
    const b = document.createElement("button"); b.type = "button"; b.textContent = "← Về trang giáo viên"; b.style.cssText = "border:0;border-radius:999px;background:#0b16b0;color:#fff;font:inherit;padding:6px 14px;cursor:pointer"; b.onclick = endView;
    el.append(t, b); document.body.prepend(el);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", viewBar); else viewBar();

  /* ---------- ảnh chụp tiến độ ---------- */
  const PROGRESS_PREFIX = ["ivy-hw-v2-", "ketbank:res:", "ketbank:run:"];
  const PROGRESS_KEYS = ["ivy-exam-v3", "ivy-days", "ivy-sync-fp", "ivy-sync-at", "ivy-myclass", "ivy-hw-v1"];

  function snapshot() {
    const keys = ls.keys();
    const hw = {};
    keys.filter((k) => k.startsWith("ivy-hw-v2-")).forEach((k) => { const done = Object.keys((ls.get(k, {}) || {}).done || {}); if (done.length) hw[k.slice(10)] = done.sort(); });
    const S = ls.get("ivy-exam-v3", null);
    let exam = null;
    if (S) {
      const act = {}; let stars = 0, n = 0;
      Object.keys(S.act || {}).sort().forEach((id) => { const v = S.act[id]; if (v && v.stars) { act[id] = [v.stars, Math.round(v.best || 0), v.at || 0]; stars += v.stars; n++; } });
      exam = { xp: S.xp || 0, coins: S.coins || 0, stars, acts: n, act, best: S.best || {}, mocks: (S.mocks || []).slice(-12).map((m) => ({ exam: m.exam, short: m.short, paper: m.paper, pct: m.pct, grade: m.grade, at: m.at })), badges: S.badges || [], streak: S.streak || 0, lastDay: S.lastDay || null };
    }
    const ket = {};
    keys.filter((k) => k.startsWith("ketbank:res:")).sort().forEach((k) => (ket[k.slice(12)] = ls.get(k, {})));
    return { v: 1, hw, exam, ket };
  }
  function hashStr(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return s.length + ":" + h; }

  function days() { return ls.get("ivy-days", []); }
  function markToday() { const d = days(), t = isoDay(new Date()); if (!d.includes(t)) { d.push(t); ls.set("ivy-days", d.sort().slice(-180)); } }
  function streak(list) {
    const set = new Set(list || days()); const d = new Date();
    if (!set.has(isoDay(d))) d.setDate(d.getDate() - 1);
    let n = 0; while (set.has(isoDay(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* Gộp dữ liệu máy chủ vào máy này (khi học sinh đăng nhập trên máy mới). */
  function merge(snap) {
    if (!snap) return;
    Object.entries(snap.hw || {}).forEach(([c, done]) => {
      const k = "ivy-hw-v2-" + c, cfg = ls.get(k, null) || { cls: "", start: "", days: ["2", "5"], done: {} };
      cfg.done = cfg.done || {}; done.forEach((x) => (cfg.done[x] = true)); ls.set(k, cfg);
    });
    if (snap.exam) {
      const e = snap.exam, S = ls.get("ivy-exam-v3", null) || {};
      S.xp = Math.max(S.xp || 0, e.xp || 0); S.coins = Math.max(S.coins || 0, e.coins || 0);
      S.act = S.act || {};
      Object.entries(e.act || {}).forEach(([id, v]) => { const cur = S.act[id] || { stars: 0, best: 0 }; S.act[id] = { stars: Math.max(cur.stars || 0, v[0]), best: Math.max(cur.best || 0, v[1]), at: Math.max(cur.at || 0, v[2] || 0) }; });
      S.best = S.best || {};
      Object.entries(e.best || {}).forEach(([k, v]) => { if (!S.best[k] || (v && v.pct > S.best[k].pct)) S.best[k] = v; });
      const seen = new Set((S.mocks || []).map((m) => m.at)); S.mocks = (S.mocks || []).concat((e.mocks || []).filter((m) => !seen.has(m.at))).sort((a, b) => a.at - b.at);
      S.badges = [...new Set([...(S.badges || []), ...(e.badges || [])])];
      if (!S.lastDay || (e.lastDay && e.lastDay > S.lastDay)) { S.lastDay = e.lastDay; S.streak = e.streak; }
      ls.set("ivy-exam-v3", S);
    }
    Object.entries(snap.ket || {}).forEach(([id, res]) => {
      const k = "ketbank:res:" + id, cur = ls.get(k, {}) || {};
      Object.entries(res || {}).forEach(([key, v]) => { if (!cur[key] || (v && (v.at || 0) > (cur[key].at || 0))) cur[key] = v; });
      ls.set(k, cur);
    });
    if (snap.days) ls.set("ivy-days", [...new Set([...days(), ...snap.days])].sort().slice(-180));
    ls.del("ivy-sync-fp");
  }

  /* Xoá tiến độ trên máy (khi đổi người dùng trên máy dùng chung). */
  function wipeProgress() {
    ls.keys().forEach((k) => { if (PROGRESS_PREFIX.some((p) => k.startsWith(p)) || PROGRESS_KEYS.includes(k)) ls.del(k); });
  }

  let busy = null;
  async function push(force, opt) {
    const s = session();
    if (!API || !s || s.role !== "hs") return null;
    const snap = snapshot();
    const fp = hashStr(JSON.stringify(snap));
    const last = ls.get("ivy-sync-fp", null);
    if (last && last !== fp) markToday();
    if (!last && (Object.keys(snap.hw).length || snap.exam || Object.keys(snap.ket).length) && ls.get("ivy-sync-at", null) === null) markToday();
    if (fp === last && !force) return null;
    if (busy) return busy;
    snap.days = days();
    busy = api("sync", { snap }, opt).then((j) => { ls.set("ivy-sync-fp", fp); ls.set("ivy-sync-at", Date.now()); window.dispatchEvent(new Event("ivy-synced")); return j; }).finally(() => (busy = null));
    return busy;
  }
  let t = null;
  const soon = () => { clearTimeout(t); t = setTimeout(() => push().catch(() => {}), 2500); };

  /* Đăng nhập xong: gắn máy này với tài khoản, tải tiến độ về. */
  async function afterLogin(j) {
    viewClean();
    const p = j.profile;
    if (p.role === "hs") {
      const owner = ls.get("ivy-owner", null);
      if (owner && owner !== p.code) wipeProgress();
      ls.set("ivy-owner", p.code);
    }
    setSession({ token: j.token, code: p.code, role: p.role, role_name: p.role_name, name: p.name, cls: p.cls || null, bonus: p.bonus || [], points: p.points || [], avatar: p.avatar || "", at: Date.now() });
    applyClass(p.cls);
    if (p.role === "hs") {
      try { const r = await api("pull"); merge(r.snap); } catch (e) {}
      try { await push(true); } catch (e) {}
    }
    window.dispatchEvent(new Event("ivy-auth"));
  }

  /* Lịch lớp do giáo viên đặt → tự điền vào trang "Lớp của em". */
  function applyClass(cls) {
    if (!cls || !cls.course) return;
    ls.set("ivy-myclass", cls.course);
    const k = "ivy-hw-v2-" + cls.course, cfg = ls.get(k, null) || { cls: "", start: "", days: ["2", "5"], done: {} };
    cfg.cls = cls.name; if (cls.start) cfg.start = cls.start; if (cls.days && cls.days.length) cfg.days = cls.days; cfg.plan = cls.plan || null;
    ls.set(k, cfg);
  }

  async function refreshMe(force) {
    const s = session(); if (!API || !s) return null;
    if (!force && s.checked && Date.now() - s.checked < 10 * 60e3) return null;
    try {
      const j = await api("me");
      const n = Object.assign(session() || {}, { name: j.profile.name, cls: j.profile.cls || null, checked: Date.now() });
      if (j.profile.bonus) n.bonus = j.profile.bonus;
      if (j.profile.points) n.points = j.profile.points;
      n.avatar = j.profile.avatar || "";
      setSession(n); applyClass(j.profile.cls);
      window.dispatchEvent(new Event("ivy-me"));
      return n;
    } catch (e) { return null; }
  }

  async function logout() {
    if (viewing()) setSession(viewClean());
    const s = session();
    if (s && s.role === "hs") { try { await push(true); } catch (e) {} wipeProgress(); ls.del("ivy-owner"); }
    ls.del("ivy-acc");
    window.dispatchEvent(new Event("ivy-auth"));
  }

  /* Tự đồng bộ khi học sinh đang đăng nhập. */
  if (API) {
    const s = session();
    if (s && s.role === "hs") {
      setTimeout(() => push().catch(() => {}), 1500);
      setInterval(() => push().catch(() => {}), 45000);
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") push(false, { keepalive: true }).catch(() => {}); });
      window.addEventListener("storage", soon);
      // Mọi lần lưu tiến độ (tick bài, sao, đề KET) → đồng bộ sau vài giây.
      try {
        const orig = Storage.prototype.setItem;
        Storage.prototype.setItem = function (k, v) {
          orig.call(this, k, v);
          if (this === window.localStorage && (k === "ivy-exam-v3" || k.startsWith("ivy-hw-v2-") || k.startsWith("ketbank:res:"))) soon();
        };
      } catch (e) {}
    }
    setTimeout(refreshMe, 800);
  }

  /* ---------- Quyền làm đề: học sinh chỉ mở được bài thầy cô đã giao và đang mở ----------
   * Bài giao có link vào Phòng thi (phong-thi/ket/#đề/phần, phong-thi/pet/#chủ-đề?kỹ-năng, phong-thi/?room=đề|kỹ-năng)
   * là "giấy phép": còn trong khoảng ngày giao → hạn nộp, thầy cô chưa khoá, đúng chế độ (luyen / test). */
  function isStaff() { const s = session(); return !!(s && s.role && s.role !== "hs"); }
  function parseTarget(link) {
    if (!link) return null; let u; try { u = new URL(link, location.href); } catch (e) { return null; }
    const p = u.pathname, h = decodeURIComponent((u.hash || "").slice(1));
    if (/\/phong-thi\/ket\/(index\.html)?$/.test(p) && h) {
      /* Bộ part lẻ từ nhiều đề: #bo/t04-1.rw1.rw2~t05-1.l3~t06-2.s */
      if (h.startsWith("bo/")) { const set = ketSet(h.slice(3)); return set.length ? { kind: "ket", id: "", part: "", bo: h.slice(3), set } : null; }
      const [id, part] = h.split("/"); return { kind: "ket", id, part: part || "" }; }
    /* Đề KET theo sách: #<mã đề>?rw | l | s */
    if (/\/phong-thi\/ket-sach\/(index\.html)?$/.test(p) && h) { const [id, sk] = h.split("?"); return { kind: "kb", id, skill: (sk || "").split("/")[0] }; }
    if (/\/phong-thi\/pet\/(index\.html)?$/.test(p) && h) { const [topic, skill] = h.split("?"); return { kind: "pet", topic: topic.split("/")[0], skill: skill || "" }; }
    if (/\/phong-thi\/(index\.html)?$/.test(p)) { const r = u.searchParams.get("room"); if (r) { const [ex, sk] = r.split("|"); return { kind: "room", ex, sk: sk || "" }; } }
    return null;
  }
  function ketSet(code) {
    const out = [];
    String(code || "").split("~").forEach((g) => { const [id, ...ps] = g.split("."); if (!/^t\d\d-\d+$/.test(id)) return;
      ps.forEach((x) => { const m = x.match(/^(rw|l|s)(\d?)$/); if (m) out.push({ id, paper: m[1], pn: m[2] ? +m[2] : 0 }); }); });
    return out;
  }
  /* Bài giao dạng bộ part lẻ → tách thành quyền theo từng (đề, kỹ năng) kèm danh sách part được làm */
  function expandTarget(t) {
    if (!t || !t.set) return [t];
    const m = {};
    t.set.forEach((i) => { const k = i.id + "/" + i.paper; const g = m[k] || (m[k] = { kind: "ket", id: i.id, part: i.paper, parts: [], bo: t.bo }); if (g.parts && i.pn) g.parts.push(i.pn); else g.parts = null; });
    return Object.values(m);
  }
  let G = null, GP = null;
  function grants(force) {
    if (isStaff()) return Promise.resolve({ staff: true, list: [] });
    if (G && !force) return Promise.resolve(G);
    if (GP) return GP;
    GP = (async () => {
      const today = isoDay(new Date());
      try {
        const j = await api("assignments");
        // Quá hạn vẫn làm được (nộp muộn trước hết CN tuần giao – tính 85%, sau CN – 50% trong báo cáo); chỉ khoá khi thầy cô bấm "tạm khoá" hoặc chưa đến ngày giao.
        const exp = (a) => { const t = parseTarget(a.link); return t ? expandTarget(t).map((x) => Object.assign(x, { aid: a.id, title: a.title || "Bài thầy cô giao", due: a.due || a.date, date: a.date, lock: !!a.lock, mode: a.mode || "", link: a.link, late: today > (a.due || a.date) })) : []; };
        const all = (j.assignments || []).flatMap(exp);
        const list = all.filter((g) => !g.lock && g.date <= today);
        G = { list, all, at: Date.now() };
      } catch (e) { G = { list: [], error: e.message || "Không kiểm tra được bài được giao." }; }
      GP = null; window.dispatchEvent(new Event("ivy-grants")); return G;
    })();
    return GP;
  }
  /* q: {kind, id/part | topic/skill | ex/sk}; trường trống trong q = "bất kỳ"; trường trống trong bài giao = "cả đề". mode: "luyen" | "test" */
  function allowed(q, mode) {
    if (isStaff()) return { staff: true, mode: "" };
    if (!G) return null;
    return G.list.find((g) => g.kind === q.kind && Object.keys(q).every((k) => k === "kind" || !q[k] || !g[k] || g[k] === q[k]) && (!mode || !g.mode || g.mode === mode)) || null;
  }
  /* Lý do đề đang khoá (để báo rõ cho học sinh) */
  function lockWhy(q) {
    if (!G || !G.all) return "";
    const g = G.all.find((g) => g.kind === q.kind && Object.keys(q).every((k) => k === "kind" || !q[k] || !g[k] || g[k] === q[k]));
    if (!g) return "";
    if (g.lock) return `Thầy cô đã giao bài “${g.title}” nhưng đang tạm khoá. Em đợi thầy cô bấm “Mở quyền làm” rồi tải lại trang nhé.`;
    if (g.date > isoDay(new Date())) return `Bài “${g.title}” sẽ mở từ ngày ${g.date.split("-").reverse().join("/")}.`;
    return "";
  }
  const LOCK_MSG = "Bài này chưa được thầy cô giao hoặc chưa mở quyền làm. Khi thầy cô giao bài, bài sẽ hiện trong mục Cần làm và em mới bắt đầu làm được.";

  /* ---------- Kết quả làm bài trên web → bài thầy cô giao ----------
   * Phòng thi ảo / Kho đề KET / Kho đề PET gọi reportWork(w, res) khi học sinh làm xong một phần:
   *   w   = {kind:"unit", lv, u, act, sec, ofSec, ofAll} | {kind:"ket", id, part} | {kind:"pet", topic, skill, ofSkill, ofAll} | {kind:"room", ex, sk} | {kind:"shadow", book}
   *         | {kind:"wb", lv, u, sec, ofAll}  (Workbook online bai-tap/workbook/?lv=a1&u=3&sec=G)
   *         | {kind:"nghe", u, act, ofAll}  (Luyện nghe Bridge-up bai-tap/luyen-nghe/?u=u1&act=dict)
   *         | {kind:"doc", u, act, ofAll}  (Luyện đọc Bridge-up bai-tap/luyen-doc/?u=d1&act=ds)
   *   res = {key, title, pct, ok, n, log:[{q, a, k, ok}]}  (log: từng câu – câu hỏi, em trả lời, đáp án, đúng/sai)
   * Kết quả lưu vào mọi bài được giao có link khớp; giáo viên xem điểm từng phần và từng câu. */
  const BASE = ((document.currentScript && document.currentScript.src) || "").replace(/assets\/core\.js.*$/, "");
  function parseWork(link) {
    const t = parseTarget(link); if (t) return t;
    if (!link) return null; let u; try { u = new URL(link, location.href); } catch (e) { return null; }
    if (/\/phong-thi\/(index\.html)?$/.test(u.pathname) && u.searchParams.get("lv") && u.searchParams.get("u")) return { kind: "unit", lv: u.searchParams.get("lv"), u: u.searchParams.get("u"), act: u.searchParams.get("act") || "", sec: u.searchParams.get("sec") || "" };
    if (/\/phong-thi\/shadowing\/(index\.html)?$/.test(u.pathname) && u.hash.length > 1) return { kind: "shadow", book: decodeURIComponent(u.hash.slice(1)).split(/[/?]/)[0] };
    if (/\/bai-tap\/workbook\/(index\.html)?$/.test(u.pathname) && u.searchParams.get("lv") && u.searchParams.get("u") != null) return { kind: "wb", lv: u.searchParams.get("lv"), u: u.searchParams.get("u"), sec: u.searchParams.get("sec") || "" };
    if (/\/bai-tap\/luyen-nghe\/(index\.html)?$/.test(u.pathname) && u.searchParams.get("u")) { const us = u.searchParams.get("u").split(",").filter(Boolean); return us.length > 1 ? { kind: "nghe", u: us.join(","), us, act: "" } : { kind: "nghe", u: us[0], act: u.searchParams.get("act") || "" }; }
    if (/\/bai-tap\/luyen-doc\/(index\.html)?$/.test(u.pathname) && u.searchParams.get("u")) return { kind: "doc", u: u.searchParams.get("u"), act: u.searchParams.get("act") || "" };
    return null;
  }
  function workMatch(t, w) {
    if (!t || !w || t.kind !== w.kind) return false;
    if (w.kind === "unit") return t.lv === w.lv && String(t.u) === String(w.u) && (!t.act || t.act === w.act) && (!t.sec || t.sec === w.sec);
    if (w.kind === "ket") return t.set ? t.set.some((i) => i.id === w.id && i.paper === w.part && (!i.pn || !w.pn || i.pn === w.pn)) : t.id === w.id && (!t.part || t.part === w.part);
    if (w.kind === "kb") return t.id === w.id && (!t.skill || t.skill === w.skill);
    if (w.kind === "pet") return t.topic === w.topic && (!t.skill || t.skill === w.skill);
    if (w.kind === "room") return t.ex === w.ex && (!t.sk || t.sk === w.sk);
    if (w.kind === "shadow") return t.book === w.book || (!!w.whole && t.book === w.whole); // bài giao cả quyển → nhận từng phần
    if (w.kind === "wb") return t.lv === w.lv && String(t.u) === String(w.u) && (!t.sec || t.sec === w.sec);
    if (w.kind === "nghe" && t.us) return t.us.includes(w.u); // giao nhiều lesson một lúc
    if (w.kind === "nghe" || w.kind === "doc") return t.u === w.u && (!t.act || t.act === w.act);
    return false;
  }
  function partsOf(t, w) {
    if (w.kind === "unit") return t.act ? 1 : t.sec ? w.ofSec || 1 : w.ofAll || 1;
    if (w.kind === "ket") return t.set ? t.set.length : t.part ? 1 : 2;
    if (w.kind === "kb") return t.skill ? 1 : w.ofAll || 1;
    if (w.kind === "pet") return t.skill ? w.ofSkill || 1 : w.ofAll || 1;
    if (w.kind === "wb") return t.sec ? 1 : w.ofAll || 1;
    if (w.kind === "nghe" && t.us) { const LU = window.LN_UNITS || []; return t.us.reduce((s, id) => { const x = LU.find((y) => y.id === id); return s + (x ? (x.goc ? x.acts.length : 5) : w.ofAll || 5); }, 0); }
    if (w.kind === "nghe" || w.kind === "doc") return t.act ? 1 : w.ofAll || 1;
    if (w.kind === "shadow") return t.book === w.book ? 1 : w.parts || 1;
    return 1;
  }
  /* Tổng kết các phần đã làm của 1 học sinh trong 1 bài: {done, of, pct (điểm TB các phần đã làm), prog (% lượng bài đã làm), ok, n} */
  function workSum(rows) {
    rows = rows || [];
    if (!rows.length) return null;
    const of = Math.max(1, ...rows.map((r) => +r.of || 1)), done = Math.min(of, rows.length);
    const pct = Math.round(rows.reduce((s, r) => s + (+r.pct || 0), 0) / rows.length);
    const ok = rows.reduce((s, r) => s + (+r.ok || 0), 0), n = rows.reduce((s, r) => s + (+r.n || 0), 0);
    const at = rows.map((r) => r.at || "").sort().pop();
    return { done, of, pct, prog: Math.round((done / of) * 100), ok, n, at, tries: rows.reduce((s, r) => s + (+r.tries || 1), 0) };
  }
  let ASG = null, ASGAT = 0;
  async function myAsg(force) { if (!force && ASG && Date.now() - ASGAT < 60e3) return ASG; ASG = await api("assignments"); ASGAT = Date.now(); return ASG; }
  async function reportWork(w, res) {
    const s = session();
    if (!API || !s || s.role !== "hs" || !w || !res) return [];
    let j; try { j = await myAsg(); } catch (e) { return []; }
    const today = isoDay(new Date());
    const hits = (j.assignments || []).filter((a) => a.date <= today && workMatch(parseWork(a.link), w));
    const out = [];
    for (const a of hits) {
      try {
        const t = parseWork(a.link);
        const r = await api("webResult", { aid: a.id, key: t && t.us ? w.u + "·" + res.key : res.key, title: res.title, pct: res.pct, ok: res.ok, n: res.n, of: partsOf(t, w), log: (res.log || []).slice(0, 120) });
        out.push({ a, res, web: r.web || [], submitted: !!r.submitted || (j.submissions || []).some((x) => x.aid === a.id) });
      } catch (e) { out.push({ a, res, error: e.message }); }
    }
    if (out.length) workPanel(out);
    return out;
  }
  function workPanel(list) {
    const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    if (!document.getElementById("ivyWpCss")) {
      const st = document.createElement("style"); st.id = "ivyWpCss";
      st.textContent = `.ivy-wp{position:fixed;right:16px;bottom:16px;z-index:99999;width:min(360px,calc(100vw - 32px));background:#fff;color:#14163a;border-radius:18px;box-shadow:0 14px 40px rgba(10,20,90,.28);border:3px solid #0b16b0;padding:14px 16px 12px;font:15px/1.45 "Lexend","Be Vietnam Pro",system-ui,sans-serif;animation:ivyWpIn .35s ease}
        @keyframes ivyWpIn{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}
        .ivy-wp h4{margin:0 26px 6px 0;font-size:15px;color:#0b16b0}.ivy-wp .x{position:absolute;top:8px;right:10px;border:0;background:none;font-size:18px;cursor:pointer;color:#666}
        .ivy-wp .r{display:flex;gap:12px;align-items:center;margin:6px 0}.ivy-wp .ring{flex:none;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:17px;background:conic-gradient(var(--c) calc(var(--p)*1%),#e6e9f7 0)}
        .ivy-wp .ring b{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#fff}.ivy-wp small{color:#5a5f80}.ivy-wp .bar{height:8px;border-radius:9px;background:#e6e9f7;overflow:hidden;margin-top:4px}.ivy-wp .bar i{display:block;height:100%;background:#7a3ff0;border-radius:9px}
        .ivy-wp .go{display:block;width:100%;margin-top:10px;border:0;border-radius:12px;padding:10px;background:#0b16b0;color:#fff;font:inherit;font-weight:700;cursor:pointer;text-align:center;text-decoration:none}.ivy-wp .go.warn{background:#e8a200}.ivy-wp .go:disabled{opacity:.6}
        .ivy-wp .ok{margin-top:8px;padding:8px 10px;border-radius:10px;background:#e2f7ea;color:#0d7a44;font-size:13.5px}.ivy-wp .err{color:#c62828;font-size:13px;margin-top:6px}`;
      document.head.appendChild(st);
    }
    let el = document.getElementById("ivyWp"); if (el) el.remove();
    el = document.createElement("div"); el.id = "ivyWp"; el.className = "ivy-wp";
    const col = (p) => (p >= 80 ? "#13a35a" : p >= 50 ? "#e8a200" : "#e5484d");
    el.innerHTML = `<button class="x" aria-label="Đóng">✕</button>` + list.map((x, i) => {
      if (x.error) return `<h4>📋 ${esc(x.a.title || "Bài thầy cô giao")}</h4><div class="err">Chưa lưu được kết quả: ${esc(x.error)}</div>`;
      const sm = workSum(x.web), r = x.res, needFile = (x.a.types || []).length && !(x.a.types || []).includes("xong");
      return `<h4>📋 Bài thầy cô giao: ${esc(x.a.title || "Bài tập")}</h4>
        <div class="r"><span class="ring" style="--p:${r.pct};--c:${col(r.pct)}"><b>${r.pct}%</b></span><div><b>${esc(r.title || "Phần vừa làm")}</b><br><small>${r.n ? `Đúng ${r.ok}/${r.n} câu` : "Đã ghi kết quả"} · đã gửi cho thầy cô</small></div></div>
        ${sm && sm.of > 1 ? `<div><small>Cả bài: đã làm <b>${sm.done}/${sm.of}</b> phần · điểm TB <b>${sm.pct}%</b></small><div class="bar"><i style="width:${sm.prog}%"></i></div></div>` : ""}
        ${x.submitted ? `<div class="ok">✓ Em đã nộp bài này – kết quả mới nhất đã cập nhật cho thầy cô.</div>`
          : needFile ? `<a class="go" href="${esc(BASE)}#/cua-em">📎 Bài này cần nộp thêm ảnh / ghi âm – mở mục Cần làm</a>`
          : sm && sm.done < sm.of ? `<button class="go warn" disabled>🔒 Còn ${sm.of - sm.done} phần chưa làm – làm đủ mới nộp được</button><div class="err">Chưa nộp bài thì thầy cô tính là thiếu bài.</div>`
          : `<button class="go" data-wsub="${i}">✓ Nộp bài cho thầy cô</button>`}`;
    }).join(`<hr style="border:0;border-top:1px dashed #ccd;margin:12px 0">`);
    document.body.appendChild(el);
    el.querySelector(".x").onclick = () => el.remove();
    el.querySelectorAll("[data-wsub]").forEach((b) => (b.onclick = async () => {
      const x = list[+b.dataset.wsub], sm = workSum(x.web);
      if (sm && sm.done < sm.of) return;
      b.disabled = true; b.textContent = "Đang nộp…";
      try {
        const j = await api("submit", { aid: x.a.id, files: [], text: "", note: sm ? `Làm trên web: ${sm.done}/${sm.of} phần · điểm TB ${sm.pct}%` : "" });
        x.submitted = true; ASG = null;
        b.outerHTML = `<div class="ok">✓ Đã nộp bài!${j.stars ? ` +${j.stars} ⭐` : ""} ${sm ? `Em làm ${sm.done}/${sm.of} phần, điểm TB ${sm.pct}%.` : ""}</div>`;
      } catch (e) { b.disabled = false; b.textContent = "↻ Thử nộp lại"; b.insertAdjacentHTML("afterend", `<div class="err">${esc(e.message)}</div>`); }
    }));
  }

  window.IVY_CORE = { API, ls, isoDay, session, setSession, api, snapshot, merge, push, soon, days, streak, afterLogin, logout, refreshMe, applyClass, isStaff, parseTarget, ketSet, grants, allowed, lockWhy, LOCK_MSG, parseWork, workMatch, myAsg, workSum, reportWork, workPanel, startView, endView, viewing };
  window.dispatchEvent(new Event("ivy-core"));
})();
