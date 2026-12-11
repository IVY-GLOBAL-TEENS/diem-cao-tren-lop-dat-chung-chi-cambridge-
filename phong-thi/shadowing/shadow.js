/* IVY Teen – Kho luyện Shadowing (sách Reading A–Z level B có audio mẫu trên Drive).
 * Học sinh nghe mẫu từng đoạn → nhại lại → ghi âm. CHẤM KHỐI LƯỢNG: đoạn nào em có đọc (bản ghi có tiếng, đủ dài)
 * thì đoạn đó tính là xong; điểm bài = % số đoạn đã đọc. Không chấm phát âm – thầy cô nghe ghi âm để nhận xét.
 * Nếu thầy cô giao sách này (link phong-thi/shadowing/#<id>), ghi âm từng trang được tải lên Drive
 * và điểm + lỗi từng trang tự gửi về bài giao (IVY_CORE.reportWork) để thầy cô nghe lại. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const app = $("app");
  const LS = "ivy-shadow-v2"; // v2: chấm khối lượng (bỏ điểm phát âm cũ)
  const PASS = 80; // màu xanh từ 80% số đoạn
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const sess = () => ls.get("ivy-acc", null);
  const IS_HS = !!(sess() && sess().role === "hs");
  const core = () => window.IVY_CORE || null;
  const whenCore = () => new Promise((r) => { if (window.IVY_CORE) return r(window.IVY_CORE); window.addEventListener("ivy-core", () => r(window.IVY_CORE), { once: true }); setTimeout(() => r(window.IVY_CORE || null), 8000); });
  /* audio mẫu các level (trừ B) nằm ở nhánh raz-audio-<level>: phát ngay trên trang, không phải mở Drive */
  const ghAudio = (id) => (B && B.spr ? `https://raw.githubusercontent.com/IVY-GLOBAL-TEENS/diem-cao-tren-lop-dat-chung-chi-cambridge-/raz-audio-${B.level.toLowerCase()}/${encodeURIComponent(id)}.mp3` : "");
  const audioUrl0 = (id) => `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download`;
  const audioUrl = (id) => `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
  const audioUrl2 = (id) => `https://docs.google.com/uc?export=open&id=${encodeURIComponent(id)}`;
  const thumb = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w || 400}`;
  const pdfUrl = (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
  const col = (p) => (p >= PASS ? "#13a35a" : p >= 60 ? "#e8a200" : "#e5484d");
  const cls = (p) => (p >= PASS ? "ok" : p >= 60 ? "mid" : "bad");
  const ring = (p, sm) => `<span class="ring ${sm ? "sm" : ""}" style="--p:${p};--c:${col(p)}"><b>${p}</b></span>`;
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3200); }

  let DATA = null, ASG = [], LEVELS = [], LV = "B";
  const LVC = {}, LVD = {};
  const CEFR_ORDER = ["Pre-A1", "A1", "A2", "B1"];
  function prep(d, L) {
    (d.books || []).forEach((b) => {
      b.level = b.level || L;
      const seg = !!b.spr; b.pages.forEach((p, i) => { p.k = seg ? i : p.n; p.dot = p.n ? String(p.n) : "Bìa"; });
      if (seg) { const cnt = {}; b.pages.forEach((p) => (cnt[p.n] = (cnt[p.n] || 0) + 1)); const seen = {}; b.pages.forEach((p) => { if (cnt[p.n] > 1) { seen[p.n] = (seen[p.n] || 0) + 1; p.dot = (p.n ? p.n : "Bìa") + "·" + seen[p.n]; } }); b.nPages = Object.keys(cnt).filter((n) => +n).length; }
      else b.nPages = b.pages.length - 1;
      b.cover = b.cover || (b.spr ? "local" : "");
    });
    d.books = (d.books || []).flatMap(splitBook);
    return d;
  }
  /* Sách dài (từ 13 trang) chia thành các phần khoảng 7–10 trang để học sinh không phải làm một lúc quá nhiều.
     Phần i có id "<id sách>~i"; ảnh / âm thanh vẫn lấy theo id sách gốc (b.src). */
  const PART_MIN = 13, PART_MAX = 10;
  function splitBook(b) {
    const nums = [...new Set(b.pages.map((p) => +p.n).filter((n) => n > 0))].sort((x, y) => x - y);
    if (nums.length < PART_MIN) return [b];
    const k = Math.ceil(nums.length / PART_MAX), parts = [];
    for (let i = 0, at = 0; i < k; i++) {
      const size = Math.ceil((nums.length - at) / (k - i)), set = new Set(nums.slice(at, at + size)); at += size;
      const pages = b.pages.filter((p) => set.has(+p.n) || (i === 0 && !+p.n));
      const lo = Math.min(...set), hi = Math.max(...set);
      parts.push(Object.assign({}, b, { id: `${b.id}~${i + 1}`, src: b.id, whole: b.id, title: `${b.title} · Phần ${i + 1}/${k}`, baseTitle: b.title,
        part: { i: i + 1, k, lo, hi }, pages, nPages: set.size, words: pages.reduce((t, p) => t + String(p.t || "").split(/\s+/).filter(Boolean).length, 0) }));
    }
    return parts;
  }
  const srcId = (b) => (b && (b.src || b.id)) || "";
  const levelOf = (id) => { const m = /^([a-z]{1,2})-/.exec(id || ""); const L = m && m[1].toUpperCase(); return L && LEVELS.some((x) => x.L === L) ? L : "B"; };
  async function loadLevel(L) {
    if (!LVC[L]) LVC[L] = fetch(L === "B" ? "books.json?v=202612042130" : `levels/${L}.json?v=${VER}`).then((r) => { if (!r.ok) throw new Error(); return r.json(); }).then((d) => (LVD[L] = prep(d, L))).catch((e) => { delete LVC[L]; throw e; });
    DATA = await LVC[L]; LV = L; return DATA;
  }
  const VER = "202612081200";
  const store = () => ls.get(LS, {});
  function saveBest(bookId, n, score, ai) {
    const s = store(), b = s[bookId] || (s[bookId] = { pages: {}, ai: null });
    if (n != null) { const cur = b.pages[n] || 0; if (score > cur) b.pages[n] = score; }
    if (ai) b.ai = { pct: ai.pct, at: Date.now() };
    b.at = Date.now(); ls.set(LS, s);
  }
  function bookBest(b) {
    const s = store()[b.id]; if (!s) return null;
    if (s.ai && s.ai.pct != null) return s.ai.pct;
    const v = b.pages.map((p) => s.pages[p.k] || 0); const done = v.filter(Boolean).length;
    return done ? Math.round(v.reduce((a, x) => a + x, 0) / v.length) : null;
  }

  /* ---------------- bài thầy cô giao ---------------- */
  async function loadAssignments() {
    if (!IS_HS) return;
    const C = await whenCore(); if (!C || !C.API) return;
    try {
      const j = await C.myAsg(); const today = C.isoDay(new Date());
      ASG = (j.assignments || []).filter((a) => a.date <= today).map((a) => ({ a, t: C.parseWork(a.link) })).filter((x) => x.t && x.t.kind === "shadow");
    } catch (e) { ASG = []; }
  }
  const assignedFor = (id) => { const w = (id.match(/^(.*)~\d+$/) || [])[1]; return ASG.filter((x) => x.t.book === id || (w && x.t.book === w)).map((x) => x.a); };

  /* ---------------- chữ & so khớp ---------------- */
  /* số → chữ (0–999), để "2" máy nghe = "two" trong sách */
  const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const numWords = (n) => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "") : ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "");
  /* viết tắt → viết đủ (máy nghe có khi ra "it's", có khi "it is") */
  const CONTR = { "it's": "it is", "that's": "that is", "what's": "what is", "there's": "there is", "here's": "here is", "where's": "where is", "who's": "who is", "he's": "he is", "she's": "she is", "let's": "let us",
    "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have",
    "i'll": "i will", "you'll": "you will", "we'll": "we will", "they'll": "they will", "he'll": "he will", "she'll": "she will", "it'll": "it will", "i'd": "i would",
    "can't": "can not", "cannot": "can not", "won't": "will not", "don't": "do not", "doesn't": "does not", "didn't": "did not", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "haven't": "have not", "hasn't": "has not", "couldn't": "could not", "wouldn't": "would not", "shouldn't": "should not", "ok": "okay", "mr": "mister", "mrs": "missus", "mom": "mum", "mommy": "mummy" };
  /* từ đọc giống hệt nhau (đồng âm): máy nhận dạng viết kiểu nào cũng tính đúng */
  const HOMO = {};
  ["to too two", "for four fore", "ate eight", "see sea", "be bee", "by buy bye", "hear here", "there their", "eye i", "no know", "new knew", "one won", "son sun", "right write", "red read", "blue blew", "hole whole", "meet meat", "pair pear", "tail tale", "week weak", "road rode", "dear deer", "wear where", "flower flour", "our hour", "night knight", "not knot", "so sew", "ant aunt", "berry bury", "plain plane", "rain reign", "sail sale", "sent cent", "way weigh", "wood would", "grey gray", "color colour", "favorite favourite", "neighbor neighbour", "mold mould", "theater theatre", "center centre"].forEach((g) => { const w = g.split(" "); w.forEach((x) => (HOMO[x] = w[0])); });
  function words(s) {
    const out = [];
    String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”"]/g, " ").replace(/(\d),(\d)/g, "$1$2").replace(/-/g, " ").replace(/[^a-z0-9' ]+/g, " ")
      .split(/\s+/).forEach((w) => {
        w = w.replace(/^'+|'+$/g, ""); if (!w) return;
        if (/^\d+$/.test(w)) { const n = +w; (n < 1000 ? numWords(n) : w).split(" ").forEach((x) => out.push(HOMO[x] || x)); return; }
        (CONTR[w] || w).split(" ").forEach((x) => out.push(HOMO[x] || x));
      });
    return out;
  }
  const lev = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
  /* máy nghe ra chữ "gần giống" (chủ yếu tên riêng: Terri/Terry, Kira/Keira) thì vẫn tính đúng.
   * KHÔNG tính gần giống nếu chỉ khác đuôi (walk/walks, play/played) – lỗi bỏ âm cuối phải bị bắt. */
  function near(t, s) {
    if (t === s) return true;
    if (t.length < 4 || s.length < 4 || t[0] !== s[0]) return false;
    if (t.startsWith(s) || s.startsWith(t)) return false;
    const d = lev(t, s); return d <= (Math.max(t.length, s.length) >= 7 ? 2 : 1);
  }
  /* căn hàng từ mẫu với lời nhận dạng (Levenshtein): mỗi từ mẫu → ok / bad / miss; đếm từ thừa */
  function align(target, said) {
    const n = target.length, m = said.length, D = [];
    const eq = (i, j) => near(target[i], said[j]);
    for (let i = 0; i <= n; i++) { D[i] = [i]; for (let j = 1; j <= m; j++) D[i][j] = i === 0 ? j : 0; }
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (eq(i - 1, j - 1) ? 0 : 1));
    const marks = new Array(n).fill("miss"); let extra = 0, i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (eq(i - 1, j - 1) ? 0 : 1)) { marks[i - 1] = eq(i - 1, j - 1) ? "ok" : "bad"; i--; j--; }
      else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { marks[i - 1] = "miss"; i--; }
      else { extra++; j--; }
    }
    const ok = marks.filter((x) => x === "ok").length;
    return { marks, ok, extra, dist: D[n][m] };
  }
  /* Điểm máy (sơ bộ): đúng từ + độ tin cậy nhận dạng + tốc độ so với mẫu. Thiếu/sai 1 từ là không quá 89. */
  function quickScore(text, alts, conf, dur, refDur) {
    const tw = words(text); let best = null;
    (alts.length ? alts : [""]).forEach((a) => { const r = align(tw, words(a)); r.said = a; if (!best || r.ok - r.extra * 0.5 > best.ok - best.extra * 0.5) best = r; });
    const acc = Math.max(0, (best.ok - 0.5 * best.extra) / Math.max(1, tw.length));
    const c = conf > 0 ? Math.max(0, Math.min(1, (conf - 0.55) / 0.4)) : 0.8;
    let flu = 1;
    if (refDur > 0 && dur > 0) { const r = dur / Math.max(0.8, refDur - 0.6); flu = r < 0.75 ? Math.max(0.4, r / 0.75) : r > 1.35 ? Math.max(0.3, 1 - (r - 1.35) * 0.9) : 1; }
    /* độ tin cậy của máy nghe thường thấp với câu ngắn / giọng trẻ em dù em nói đúng → chỉ trừ nhẹ (tối đa 10 điểm) */
    let score = Math.round(100 * (0.75 * acc + 0.1 * acc * c + 0.15 * flu));
    if (best.ok < tw.length) score = Math.min(score, 89);
    if (!words(best.said).length) score = 0;
    return { score, acc: Math.round(acc * 100), marks: best.marks, said: best.said, extra: best.extra, flu: Math.round(flu * 100), conf };
  }

  /* ---------------- âm thanh ---------------- */
  let AC = null;
  const ac = () => (AC = AC || new (window.AudioContext || window.webkitAudioContext)());
  function beep() { try { const c = ac(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = 0.08; o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 0.12); } catch (e) {} }
  const refEl = new Audio(); refEl.preload = "auto";
  /* đọc chậm nhưng giữ nguyên giọng (không bị trầm, méo) */
  try { refEl.preservesPitch = true; refEl.mozPreservesPitch = true; refEl.webkitPreservesPitch = true; } catch (e) {}
  let refDurs = {};
  const segKey = (id, seg) => `${id}@${seg.s}`;
  const durOf = (p) => refDurs[p.s != null ? segKey(p.a, p) : p.a] || 0;
  let refCancel = null, playTok = 0;
  const localAudio = (id) => { for (const b of (DATA ? DATA.books : [])) { if (b.spr) continue; const p = b.pages.find((x) => x.a === id); if (p) return `audio/${srcId(b)}/${p.n}.mp3`; } return ""; };
  /* Mở khoá âm thanh: phải gọi NGAY trong lúc em bấm nút (iPhone/Chrome chặn phát tiếng nếu không do em bấm). */
  function unlockAudio() { try { const c = ac(); if (c.state !== "running") c.resume(); } catch (e) {} }
  /* Phát audio mẫu (cả trang hoặc 1 đoạn [s, e] trong file trang).
   * - Gọi play() ngay lập tức (giữ "lượt bấm" của em) – không chờ tải xong rồi mới phát (iPhone không tự tải trước nên sẽ chờ mãi).
   * - Đoạn giữa file: phát tắt tiếng, tua tới đầu đoạn rồi mới bật tiếng; không tua được thì chạy nhanh tắt tiếng tới đó.
   * - Không bao giờ treo: bị chặn tự phát / lỗi / quá 10 giây không phát được → báo lỗi để em bấm lại. */
  const BLOCKED = "Bấm ▶ Nghe mẫu để nghe giọng mẫu nhé.";
  function playRef(id, rate, seg) {
    if (id && typeof id === "object") { seg = id.s != null ? id : null; id = id.a; }
    if (refCancel) refCancel();
    const my = ++playTok, R = rate || 1, mid = !!(seg && seg.s >= 0.3);
    return new Promise((resolve, reject) => {
      const urls = [localAudio(id), ghAudio(id), audioUrl0(id), audioUrl(id)].filter(Boolean); let k = 0, waiting = false, started = false, guard = 0, ff = 0;
      const alive = () => my === playTok;
      let over = false, lastT = -1, lastMove = Date.now();
      const finish = (err, val) => { if (over) return; over = true; cleanup(); try { refEl.pause(); } catch (e) {} refEl.muted = false; refEl.playbackRate = R; err ? reject(err) : resolve(val); };
      refCancel = () => { refCancel = null; finish(new Error("")); };
      const tryJump = () => {
        if (!waiting || !alive() || refEl.readyState < 1) return;
        try { refEl.currentTime = seg.s; } catch (e) {}
        /* 0,8 giây sau vẫn chưa tới đầu đoạn (máy không cho tua) → chạy nhanh tắt tiếng */
        clearTimeout(ff); ff = setTimeout(() => { if (waiting && alive() && refEl.currentTime < seg.s - 0.05) refEl.playbackRate = 8; }, 800);
      };
      const arrive = () => { if (waiting && refEl.currentTime >= seg.s - 0.05) { waiting = false; clearTimeout(ff); refEl.playbackRate = R; refEl.muted = false; } };
      const go = (url) => {
        if (!alive()) return; const at = k; started = false;
        if (refEl.dataset.src !== url) { refEl.src = url; refEl.dataset.src = url; }
        try { refEl.currentTime = 0; } catch (e) {}
        refEl.playbackRate = R; waiting = mid; refEl.muted = mid;
        const pp = refEl.play();
        if (pp && pp.catch) pp.catch((e) => { if (!alive() || at !== k) return; if (e && e.name === "NotAllowedError") finish(new Error(BLOCKED)); else if (e && e.name !== "AbortError") fail(at); });
        if (mid) tryJump();
        clearTimeout(guard); guard = setTimeout(() => { if (alive() && at === k && !started) fail(at); }, 10000);
      };
      const fail = (at) => { if (!alive() || (typeof at === "number" && at !== k)) return; if (++k < urls.length) go(urls[k]); else finish(new Error("Chưa mở được audio mẫu (mạng yếu?).")); };
      const onErr = () => fail(k);
      const onPlaying = () => { started = true; lastMove = Date.now(); clearTimeout(guard); };
      const done = () => finish(null, seg ? seg.e - seg.s : refEl.duration || 0);
      const tick = () => { arrive(); if (seg && !waiting && refEl.currentTime >= seg.e) done(); };
      /* canh chừng: trình duyệt tự dừng (vd. bật tiếng khi không do em bấm) hoặc mạng đứng > 8 giây → báo, không treo */
      const watch = () => {
        if (over || !alive()) return; if (seg) tick(); if (over) return;
        const t = refEl.currentTime; if (t !== lastT) { lastT = t; lastMove = Date.now(); }
        if (started && refEl.paused && !refEl.ended) return finish(new Error(BLOCKED));
        if (started && Date.now() - lastMove > 8000) return finish(new Error("Mạng yếu nên audio mẫu bị đứng. Em bấm ▶ Nghe mẫu lần nữa nhé."));
      };
      const iv = setInterval(watch, 60);
      const meta = () => { if (seg) { refDurs[segKey(id, seg)] = seg.e - seg.s; tryJump(); } else if (refEl.duration && isFinite(refEl.duration)) refDurs[id] = refEl.duration; };
      const cleanup = () => { clearInterval(iv); clearTimeout(guard); clearTimeout(ff); refCancel = null; refEl.removeEventListener("ended", done); refEl.removeEventListener("error", onErr); refEl.removeEventListener("loadedmetadata", meta); refEl.removeEventListener("timeupdate", tick); refEl.removeEventListener("seeked", tick); refEl.removeEventListener("playing", onPlaying); };
      refEl.addEventListener("ended", done); refEl.addEventListener("error", onErr); refEl.addEventListener("loadedmetadata", meta); refEl.addEventListener("timeupdate", tick); refEl.addEventListener("seeked", tick); refEl.addEventListener("playing", onPlaying);
      if (seg) refDurs[segKey(id, seg)] = seg.e - seg.s;
      go(urls[0]);
    });
  }
  function stopRef() { try { refEl.pause(); } catch (e) {} if (refCancel) refCancel(); playTok++; }

  let STREAM = null;
  const UA = navigator.userAgent || "";
  const IOS = /iP(hone|ad|od)/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  const INAPP = /Zalo|FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|Messenger|TikTok|musical_ly|MicroMessenger|KAKAOTALK/i.test(UA);
  /* micro còn dùng được: iPhone hay "khoá" micro sau khi nhận dạng giọng nói chạy → phải xin lại micro mới */
  const live = (st) => st && st.active && st.getAudioTracks().some((t) => t.readyState === "live" && !t.muted && t.enabled);
  function releaseMic() { try { STREAM && STREAM.getTracks().forEach((t) => t.stop()); } catch (e) {} STREAM = null; }
  async function mic() {
    if (live(STREAM)) return STREAM;
    releaseMic();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("Trình duyệt này không ghi âm được. Em dùng Chrome / Safari bản mới nhé.");
    try { STREAM = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
    catch (e) { throw new Error(INAPP ? "Zalo/Facebook đang chặn micro. Em bấm ⋯ ở góc trên → “Mở bằng trình duyệt” (Safari/Chrome) rồi ghi âm lại nhé." : IOS ? "Em chưa cho phép dùng micro. Vào Cài đặt → Safari → Micrô → Cho phép, rồi tải lại trang và thử lại." : "Em chưa cho phép dùng micro. Bấm biểu tượng ổ khoá cạnh địa chỉ web → cho phép Micro, rồi thử lại."); }
    return STREAM;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let srBroken = true; // chấm khối lượng: không cần nhận dạng giọng nói (tránh giành micro, bản ghi bị câm)

  /* Ghi âm 1 lượt: MediaRecorder + nhận dạng giọng nói song song; tự dừng khi em im lặng sau khi đã nói. */
  function recordTake(opts) {
    return new Promise(async (resolve, reject) => {
      let stream; try { stream = await mic(); } catch (e) { return reject(e); }
      const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"].find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || "";
      let rec; try { rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined); } catch (e) { return reject(new Error("Không bật được ghi âm trên trình duyệt này.")); }
      const chunks = [], finals = [], alts = []; let conf = 0, interim = "";
      let sr = null, srDone = Promise.resolve();
      if (SR && !srBroken && opts.asr !== false) {
        try {
          sr = new SR(); sr.lang = "en-US"; sr.continuous = true; sr.interimResults = true; sr.maxAlternatives = 5;
          srDone = new Promise((r) => { sr.onend = r; setTimeout(r, (opts.max || 12) * 1000 + 4000); });
          sr.onresult = (ev) => {
            interim = "";
            for (let i = ev.resultIndex; i < ev.results.length; i++) {
              const res = ev.results[i];
              if (res.isFinal) { finals.push([...res].map((x) => x.transcript)); conf = Math.max(conf, res[0].confidence || 0); }
              else interim += res[0].transcript;
            }
            opts.onWords && opts.onWords(finals.map((f) => f[0]).join(" ") + " " + interim);
          };
          sr.onerror = (ev) => { if (/not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(ev.error)) srBroken = true; };
          sr.start();
        } catch (e) { sr = null; }
      }
      // đo âm lượng để vẽ thanh và tự dừng
      const c = ac(); try { await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 400))]); } catch (e) {} // iPhone: resume() có thể treo nếu không do bấm
      const src = c.createMediaStreamSource(stream), an = c.createAnalyser(); an.fftSize = 1024; src.connect(an);
      const buf = new Float32Array(an.fftSize); let spoke = false, quietSince = 0, t0 = performance.now(), raf = 0, stopped = false;
      const loop = () => {
        an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
        const rms = Math.sqrt(s / buf.length), now = performance.now(), el = (now - t0) / 1000;
        opts.onLevel && opts.onLevel(Math.min(1, rms * 9), el);
        if (rms > 0.03) { spoke = true; quietSince = 0; } else if (spoke) { quietSince = quietSince || now; }
        if (!opts.manual && ((spoke && quietSince && now - quietSince > (opts.quiet || 1300)) || el > (opts.max || 12))) return stop();
        if (!spoke && el > (opts.max || 12)) return stop();
        raf = requestAnimationFrame(loop);
      };
      const stop = () => { if (stopped) return; stopped = true; cancelAnimationFrame(raf); try { rec.stop(); } catch (e) {} try { sr && sr.stop(); } catch (e) {} try { src.disconnect(); } catch (e) {} };
      rec.ondataavailable = (e) => e.data && e.data.size && chunks.push(e.data);
      rec.onstop = async () => {
        await Promise.race([srDone, new Promise((r) => setTimeout(r, 2500))]);
        const blob = new Blob(chunks, { type: rec.mimeType || mime || "audio/webm" });
        const list = finals.length ? finals : interim ? [[interim]] : [];
        // ghép các câu nhận dạng: phương án 1 = ghép các lựa chọn tốt nhất; thêm các lựa chọn khác của từng đoạn
        const joined = list.map((f) => f[0]).join(" ").trim();
        const variants = [joined]; list.forEach((f, k) => f.slice(1).forEach((alt) => variants.push(list.map((g, q) => (q === k ? alt : g[0])).join(" ").trim())));
        alts.push(...variants.filter(Boolean));
        resolve({ blob, alts, conf, asr: !!sr && !srBroken, spoke });
      };
      opts.bindStop && opts.bindStop(stop);
      rec.start(); loop();
    });
  }
  /* WAV 16 kHz mono, cắt khoảng lặng đầu/cuối (để AI chấm + thầy cô nghe; đo thời lượng nói) */
  async function toWav(blob) {
    const ab = await blob.arrayBuffer();
    const dec = await new Promise((res, rej) => { try { const p = ac().decodeAudioData(ab.slice(0), res, rej); if (p && p.then) p.then(res, rej); } catch (e) { rej(e); } });
    const ch = dec.getChannelData(0), sr = dec.sampleRate, fr = Math.round(sr * 0.02);
    let peak = 0; const rms = [];
    for (let i = 0; i < ch.length; i += fr) { let s = 0; const e = Math.min(ch.length, i + fr); for (let k = i; k < e; k++) s += ch[k] * ch[k]; const v = Math.sqrt(s / Math.max(1, e - i)); rms.push(v); peak = Math.max(peak, v); }
    const th = Math.max(0.012, peak * 0.12);
    let a = rms.findIndex((v) => v > th), b = rms.length - 1 - [...rms].reverse().findIndex((v) => v > th);
    if (a < 0) { a = 0; b = rms.length - 1; }
    /* chừa 0,4 s trước và 0,6 s sau tiếng nói: âm đầu /h/, /f/ và âm cuối /s/, /t/, /z/ rất nhỏ, cắt sát quá sẽ mất âm → AI chấm oan là đọc thiếu âm cuối */
    const start = Math.max(0, (a - 20) * fr), end = Math.min(ch.length, (b + 30) * fr);
    const dur = Math.max(0, (b - a + 1) * 0.02);
    const len = Math.max(1, Math.ceil(((end - start) / sr) * 16000));
    const off = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, len, 16000);
    const nb = off.createBuffer(1, end - start, sr); nb.copyToChannel ? nb.copyToChannel(ch.subarray(start, end), 0) : nb.getChannelData(0).set(ch.subarray(start, end));
    const s = off.createBufferSource(); s.buffer = nb; s.connect(off.destination); s.start();
    const out = await off.startRendering(); const pcm = out.getChannelData(0);
    const view = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    const wr = (o, str) => { for (let i = 0; i < str.length; i++) view.setUint8(o + i, str.charCodeAt(i)); };
    wr(0, "RIFF"); view.setUint32(4, 36 + pcm.length * 2, true); wr(8, "WAVE"); wr(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, 16000, true); view.setUint32(28, 32000, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true); wr(36, "data"); view.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) { const v = Math.max(-1, Math.min(1, pcm[i])); view.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); }
    return { wav: new Blob([view], { type: "audio/wav" }), dur, peak };
  }
  const toB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] || ""); r.onerror = rej; r.readAsDataURL(blob); });

  /* ================= THƯ VIỆN ================= */
  let filter = "all", q = "";
  function library() {
    document.title = "Shadowing – Nghe & nhại theo sách";
    const books = DATA.books, staff = !!(sess() && sess().role !== "hs");
    const asgIds = new Set(ASG.map((x) => x.t.book));
    const lvInfo = LEVELS.find((x) => x.L === LV) || { cefr: "", n: books.length };
    const total = LEVELS.reduce((a, x) => a + x.n, 0) || books.length;
    app.innerHTML = `<section class="hero"><img src="../../assets/img/panda-hello.png" alt=""><div><h1>Kho luyện Shadowing 🗣️</h1>
      <p>${total} quyển sách tranh có giọng đọc mẫu của người bản ngữ. Em nghe từng đoạn rồi <b>nhại lại thật giống</b>: đúng từng âm, đúng nhịp, đúng ngữ điệu. Đọc đoạn nào, đoạn đó được tính là xong.</p></div></section>
      <div class="steps"><div class="step"><b>1</b><span>Bấm <b>🎧 Nghe & nhại</b>: nghe mẫu, sau tiếng “bíp” em nói lại.</span></div>
        <div class="step"><b>2</b><span>Bấm <b>▶ Giọng em</b> để nghe lại, so với mẫu. Chưa ưng thì đọc lại – bao nhiêu lần cũng được.</span></div>
        <div class="step"><b>3</b><span>Giọng mẫu mặc định đọc <b>chậm, rõ</b> (đổi ở ô Tốc độ mẫu). Mỗi đoạn em <b>có đọc</b> (đọc to, đủ câu) là được tính ✓. Đọc hết các đoạn là xong bài.</span></div>
        <div class="step"><b>4</b><span>Bài thầy cô giao: đọc xong bấm <b>📤 Nộp cho thầy cô</b> để thầy cô nghe giọng em.</span></div></div>
      ${ASG.length ? `<div class="note">📋 Thầy cô đã giao <b>${asgIds.size}</b> quyển. Bản ghi âm của em sẽ gửi cho thầy cô nghe.<div class="asgl">${[...asgIds].map((id) => { const L = levelOf(id), bk = LVD[L] && LVD[L].books.find((x) => x.id === id); return bk ? `<a href="#${esc(id)}">Level ${esc(L)} · ${esc(bk.title)}</a>` : ""; }).join("")}</div></div>` : ""}
      ${LEVELS.length > 1 ? `<div class="lvpick">${CEFR_ORDER.map((c) => { const ls_ = LEVELS.filter((x) => x.cefr === c); return ls_.length ? `<div class="lvg"><span class="cefr">${c}</span>${ls_.map((x) => `<a href="#lv/${x.L}" class="lv ${x.L === LV ? "on" : ""}" title="Level ${x.L} · ${x.n} sách · ${esc(x.lexile || "")}">${x.L}</a>`).join("")}</div>` : ""; }).join("")}</div>
      <p class="lvnow"><b>Level ${esc(LV)}</b>${lvInfo.cefr ? ` · mức gợi ý <b>${esc(lvInfo.cefr)}</b>` : ""} · ${new Set(books.map((b) => b.whole || b.id)).size} sách${books.some((b) => b.part) ? ` (sách dài chia thành phần 7–10 trang → ${books.length} bài)` : ""}. <span class="muted">Mẹo: luyện nhại nên chọn thấp hơn trình độ đọc của em 1–2 level để tập trung vào phát âm và ngữ điệu.</span></p>` : ""}
      <div class="tools"><input id="q" placeholder="Tìm sách hoặc từ trong sách ở level này… (vd: apple, bus, rain)" value="${esc(q)}">
        <div class="seg">${[["all", "Tất cả"], ["asg", "Được giao"], ["todo", "Chưa xong"], ["done", "Đã đọc xong"]].map(([k, l]) => `<button data-f="${k}" class="${filter === k ? "on" : ""}">${l}</button>`).join("")}</div></div>
      <div class="grid" id="grid"></div>
      ${staff && DATA.noAudio && DATA.noAudio.length ? `<div class="box miss"><b>Ghi chú cho thầy cô:</b> ${DATA.noAudio.length} file PDF trong thư mục chưa có audio nên chưa đưa vào kho: <ul>${DATA.noAudio.map((m) => `<li><a href="${pdfUrl(m.pdf)}" target="_blank" rel="noopener">${esc(m.file)}</a></li>`).join("")}</ul>Giao bài: vào <b>Lớp của tôi → Giao bài → Chọn từ kho bài tập → 🗣️ Shadowing</b>.</div>` : ""}`;
    const draw = () => {
      const qq = q.toLowerCase().trim();
      const list = books.filter((b) => {
        if (qq && !(b.title + " " + b.pages.map((p) => p.t).join(" ")).toLowerCase().includes(qq)) return false;
        const best = bookBest(b);
        if (filter === "asg") return asgIds.has(b.id);
        if (filter === "done") return best != null && best >= 100;
        if (filter === "todo") return best == null || best < 100;
        return true;
      }).sort((x, y) => (asgIds.has(y.id) ? 1 : 0) - (asgIds.has(x.id) ? 1 : 0));
      $("grid").innerHTML = list.map((b) => {
        const best = bookBest(b);
        return `<a class="bk" href="#${esc(b.id)}">${asgIds.has(b.id) ? `<span class="badge">📋 Được giao</span>` : ""}
          <div class="cv">${b.cover ? `<img src="img/${esc(srcId(b))}.jpg" alt="" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${b.spr ? "" : thumb(b.cover, 400)}'}else this.remove()">` : "📗"}</div>
          <div class="bd"><h3>${esc(b.title)}</h3><span class="s1">“${esc((b.pages[1] || b.pages[0]).t)}”</span>
          <span class="mt">${b.part ? `Trang ${b.part.lo}–${b.part.hi} · ` : ""}${b.nPages} trang · ${b.words} từ${best != null ? `<span class="best sc-${cls(best)}">${best >= 100 ? "✓" : best + "%"}</span>` : ""}</span></div></a>`;
      }).join("") || `<p class="muted">Không có sách nào khớp.</p>`;
    };
    $("q").oninput = (e) => { q = e.target.value; draw(); };
    app.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { filter = b.dataset.f; app.querySelectorAll("[data-f]").forEach((x) => x.classList.toggle("on", x === b)); draw(); }));
    draw();
  }

  /* ================= MỘT QUYỂN SÁCH ================= */
  let B = null, cur = 0, takes = {}, busy = false, stopFn = null, aiRes = null, summaryShown = false, aiOff = false;
  const optEcho = () => ls.get("ivy-shadow-opt2", { mode: "echo", rate: 0.8 }) /* mặc định đọc mẫu chậm, rõ */;
  async function openBook(id) {
    try { await loadLevel(levelOf(id)); } catch (e) { app.innerHTML = `<p class="err" style="padding:40px 0">Không tải được sách. Em tải lại trang nhé.</p>`; return; }
    B = DATA.books.find((b) => b.id === id);
    if (!B) { const p1 = DATA.books.find((b) => b.whole === id); if (p1) { location.replace("#" + p1.id); return; } } // sách đã chia phần
    if (B && LEVELS.some((x) => x.L === LV)) ls.set("ivy-shadow-lv", LV); autoNext = true;
    if (!B) { location.hash = ""; return; }
    document.title = `Shadowing · ${B.title}`;
    cur = 0; takes = {}; aiRes = { byN: {}, summary: "", err: "", left: null }; refDurs = {}; summaryShown = false;
    renderBook();
  }
  function renderBook() {
    const b = B, p = b.pages[cur], o = optEcho(), asg = assignedFor(b.id);
    app.innerHTML = `<div class="crumb"><a href="#">← Kho Shadowing</a><span class="muted">/</span><b>${esc(b.title)}</b></div>
      <div class="bhead"><h1>${esc(b.title)}</h1><span class="muted">Reading A–Z · Level ${esc(b.level)}${(LEVELS.find((x) => x.L === b.level) || {}).cefr ? " · " + esc(LEVELS.find((x) => x.L === b.level).cefr) : ""}</span><span class="sp"></span>
        <a class="small" href="${pdfUrl(b.pdf)}" target="_blank" rel="noopener">📖 Xem sách (PDF)</a></div>
      ${asg.length ? `<p class="note">📋 Bài thầy cô giao: <b>${esc(asg[0].title || "Shadowing")}</b>${asg[0].due ? ` · hạn ${esc(asg[0].due)}` : ""}. Đọc đủ ${b.pages.length} đoạn (đọc đoạn nào tính đoạn đó), xong bấm <b>📤 Nộp cho thầy cô</b>.</p>` : ""}
      <div class="dots" id="dots"></div>
      <div class="stage"><div>
        <div class="card pcard"><figure class="pimg" id="pimg">${b.spr ? sprHTML(b, p) : `<img src="${pageImg(b, p)}" alt="${esc(p.label)}" onerror="if(!this.dataset.f&&${p.n ? 0 : 1}){this.dataset.f=1;this.src='${b.cover ? thumb(b.cover, 700) : ""}'}else this.closest('figure').classList.add('hidden')">`}</figure><div class="ptext"><div class="plabel">${esc(p.label)} · đoạn ${cur + 1}/${b.pages.length}</div>
          <div class="sent" id="sent">${sentHTML(p.t)}</div>
          <div class="ctl">
            <button class="big b-go" id="go">🎧 Nghe & nhại</button>
            <button class="big b-listen" id="listen">▶ Nghe mẫu</button>
            <button class="big b-rec" id="rec">🎙️ Ghi âm</button>
          </div>
          <div class="opts">
            <label><input type="radio" name="md" value="echo" ${o.mode !== "shadow" ? "checked" : ""}> Nghe xong rồi nhại</label>
            <label><input type="radio" name="md" value="shadow" ${o.mode === "shadow" ? "checked" : ""}> Nhại cùng lúc <small>(đeo tai nghe)</small></label>
            <label><input type="checkbox" id="auto" ${o.auto !== false ? "checked" : ""}> Tự phát mẫu khi mở đoạn</label>
            <label>Tốc độ mẫu <select id="rate">${[[0.8, "Chậm, rõ (nên dùng)"], [0.65, "Rất chậm"], [1, "Tốc độ thật"]].map(([v, l]) => `<option value="${v}" ${(+o.rate || 0.8) === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          </div>
          <div class="status" id="status"></div>
          <div class="res" id="res"></div>
        </div></div>
        <div class="nav"><button class="small" id="prev" ${cur ? "" : "disabled"}>← Đoạn trước</button><button class="small pri" id="next">${cur < b.pages.length - 1 ? "Đoạn tiếp →" : "Xem tổng kết ↓"}</button></div>
      </div>
      <aside class="side">
        <div class="box"><h3>🎧 Khởi động tai</h3><p class="muted" style="font-size:13.5px;margin:0 0 8px">Nghe phân biệt các cặp âm người Việt hay nhầm (ship – sheep, rice – lice…). Tai nghe đúng thì miệng đọc đúng dễ hơn.</p><button class="small pri" id="earGo">Luyện tai 2 phút</button></div>
        <div class="box"><h3>Mẹo nhại cho giống</h3>
          <ul class="tip"><li>Nghe 2–3 lần trước khi nói.</li><li>Đọc rõ <b>âm cuối</b>: -s, -t, -d, -k.</li><li>Bắt chước cả <b>chỗ lên giọng, xuống giọng</b> và chỗ ngắt.</li><li>Nói cùng tốc độ với mẫu, không đọc từng chữ một.</li><li>Ngồi chỗ yên tĩnh, để micro cách miệng một gang tay.</li></ul></div>
        ${sess() && sess().role !== "hs" ? `<div class="box"><h3>📋 Giao sách này cho lớp</h3><div id="tAsg" class="muted" style="font-size:14px">Đang tải lớp…</div></div>` : ""}

      </aside></div>
      <div class="sumbar" id="sumbar"></div>
      <div class="ai" id="ai"></div>`;
    const nx = b.pages[cur + 1]; if (nx && !b.spr) new Image().src = pageImg(b, nx);
    drawDots(); drawSum(); if (takes[cur]) showResult(takes[cur]); if (aiRes) drawAI();
    if ($("tAsg")) whenCore().then((C) => C && C.api("dash")).then((d) => { const cls = (d && d.classes) || [], el = $("tAsg"); if (!el) return;
      el.innerHTML = cls.length ? `<p style="margin:0 0 8px">Chọn lớp – bài sẽ vào mục <b>Cần làm</b> của học sinh; cô xem điểm từng câu và nghe ghi âm trong tab <b>Giao bài</b>.</p>${cls.map((c) => `<a class="small" style="display:inline-block;margin:0 6px 6px 0;text-decoration:none" href="../../#/lop-cua-toi/${encodeURIComponent(c.id)}?tab=giao-bai&shadow=${encodeURIComponent(b.id)}">📋 ${esc(c.name)}</a>`).join("")}` : "Cô chưa có lớp nào."; }).catch(() => { const el = $("tAsg"); if (el) el.textContent = "Chưa tải được danh sách lớp."; });
    $("prev").onclick = () => go(cur - 1);
    $("next").onclick = () => (cur < b.pages.length - 1 ? go(cur + 1) : $("sumbar").scrollIntoView({ behavior: "smooth" }));
    app.querySelectorAll('input[name="md"]').forEach((r) => (r.onchange = () => ls.set("ivy-shadow-opt2", Object.assign(optEcho(), { mode: r.value }))));
    $("rate").onchange = (e) => ls.set("ivy-shadow-opt2", Object.assign(optEcho(), { rate: +e.target.value }));
    $("auto").onchange = (e) => ls.set("ivy-shadow-opt2", Object.assign(optEcho(), { auto: e.target.checked }));
    if (autoNext) { autoNext = false; if (o.auto !== false) setTimeout(() => { const L = $("listen"); if (L && !busy && !L.disabled && B === b) L.click(); }, 350); }
    $("listen").onclick = () => { unlockAudio(); listenOnly(); };
    $("earGo").onclick = () => earQuiz(Object.values(aiRes.byN).flatMap((a) => (a.errors || []).map((e) => e.ph).filter(Boolean)));
    $("go").onclick = () => { unlockAudio(); busy ? stopFn && stopFn() : takeTurn(true); };
    $("rec").onclick = () => { unlockAudio(); busy ? stopFn && stopFn() : takeTurn(false); };
  }
  const REPO = "IVY-GLOBAL-TEENS/diem-cao-tren-lop-dat-chung-chi-cambridge-";
  const sprUrl = (b) => `https://raw.githubusercontent.com/${REPO}/raz-media-${b.level.toLowerCase()}/${encodeURIComponent(srcId(b))}.jpg`;
  function sprHTML(b, p) {
    const S = b.spr, r = S.p[String(p.n || 1)] || S.p["1"]; if (!r) return "";
    const [y, h] = r, pos = S.h > h ? (y / (S.h - h)) * 100 : 0;
    return `<div class="spr" role="img" aria-label="${esc(p.label)}" style="--ar:${(S.w / h).toFixed(4)};background-image:url('${sprUrl(b)}');background-position:0 ${pos.toFixed(3)}%"></div>`;
  }
  const pageImg = (b, p) => (p.n ? `pages/${encodeURIComponent(srcId(b))}/${p.n}.jpg` : `img/${encodeURIComponent(srcId(b))}.jpg`);
  let autoNext = false;
  function go(i) { if (busy) return; stopRef(); autoNext = true; cur = Math.max(0, Math.min(B.pages.length - 1, i)); renderBook(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function sentHTML(t, marks) {
    let k = 0;
    return esc(t).split(/(\s+)/).map((tok) => {
      if (!tok.trim()) return tok;
      const ws = words(tok.replace(/&#39;/g, "'").replace(/&quot;/g, ""));
      if (!ws.length) return tok;
      const ms = ws.map(() => (marks ? marks[k++] : null));
      const m = ms.includes("miss") ? "miss" : ms.includes("bad") ? "bad" : ms.includes("mid") ? "mid" : ms[0] === "ok" ? "ok" : "";
      return `<span class="w ${m}">${tok}</span>`;
    }).join("");
  }
  function drawDots() {
    const stOf = (i) => (takes[i] ? "ok" : "");
    if (B.pages.length <= 40) {
      $("dots").innerHTML = B.pages.map((p, i) => `<button class="dot ${i === cur ? "cur" : ""} ${stOf(i)}" data-i="${i}" title="${esc(p.label)}">${p.dot}</button>`).join("");
    } else {
      /* sách dài: 1 nút cho mỗi trang (màu = đã nhại bao nhiêu), bên dưới là các đoạn của trang đang mở */
      const groups = []; B.pages.forEach((p, i) => { const g = groups[groups.length - 1]; if (g && g.n === p.n) g.idx.push(i); else groups.push({ n: p.n, idx: [i] }); });
      const curG = groups.find((g) => g.idx.includes(cur));
      const gCls = (g) => { const st = g.idx.map(stOf); if (st.every((x) => x === "ok")) return "ok"; if (st.some((x) => x === "bad")) return "bad"; if (st.some(Boolean)) return st.every(Boolean) ? "mid" : "rec"; return ""; };
      $("dots").innerHTML = groups.map((g) => `<button class="dot ${g === curG ? "cur" : ""} ${gCls(g)}" data-i="${g.idx[0]}" title="${g.n ? "Trang " + g.n : "Bìa"} · ${g.idx.length} đoạn">${g.n ? g.n : "Bìa"}</button>`).join("")
        + (curG && curG.idx.length > 1 ? `<div class="subdots"><span class="muted">${curG.n ? "Trang " + curG.n : "Bìa"}:</span>${curG.idx.map((i, j) => `<button class="dot sm ${i === cur ? "cur" : ""} ${stOf(i)}" data-i="${i}" title="${esc(B.pages[i].label)}">${j + 1}</button>`).join("")}</div>` : "");
    }
    $("dots").querySelectorAll("[data-i]").forEach((d) => (d.onclick = () => go(+d.dataset.i)));
  }
  function setStatus(html) { $("status").innerHTML = html; }
  function lockBtns(on, mode) {
    busy = on;
    $("listen").disabled = on; $("prev").disabled = on || !cur; $("next").disabled = on;
    $("go").textContent = on && mode === "go" ? "■ Dừng" : "🎧 Nghe & nhại";
    $("rec").textContent = on && mode === "rec" ? "■ Dừng ghi" : "🎙️ Ghi âm";
    $("rec").classList.toggle("on", on); $("go").disabled = on && mode !== "go"; $("rec").disabled = on && mode !== "rec";
  }
  async function listenOnly() {
    const p = B.pages[cur]; setStatus("🔊 Đang phát mẫu…"); $("listen").disabled = true;
    try { await playRef(p, +optEcho().rate || 0.8); setStatus(""); } catch (e) { if (!e.message) { setStatus(""); $("listen").disabled = false; return; } setStatus(e.message === BLOCKED ? `👉 ${esc(BLOCKED)}` : `<span class="err">${esc(e.message)} Em bấm ▶ Nghe mẫu lần nữa nhé.</span>`); }
    $("listen").disabled = false;
  }
  async function takeTurn(withModel) {
    const p = B.pages[cur], o = optEcho(), idx = cur;
    lockBtns(true, withModel ? "go" : "rec");
    let cancelled = false; stopFn = () => { cancelled = true; stopRef(); };
    try {
      /* Nghe & nhại: phát mẫu NGAY trong lượt bấm (chưa mở micro – mở micro trước thì iPhone/Android phát mẫu rất nhỏ qua loa thoại, hoặc chặn luôn) */
      const modelP = withModel ? playRef(p, +o.rate || 0.8) : null;
      if (modelP) modelP.catch(() => {});
      if (!withModel || o.mode === "shadow") await mic();
      const refDur = durOf(p);
      const maxDur = Math.max(6, (refDur || 4) * 2.2 + 2);
      let takeP;
      const meter = () => setStatus(`<span>🎙️ Em nói đi…</span><span class="meter"><i id="lv"></i></span><small class="muted" id="tm"></small>`);
      const recOpts = { max: maxDur, manual: false, onLevel: (v, t) => { const l = $("lv"); if (l) l.style.width = Math.round(v * 100) + "%"; const tm = $("tm"); if (tm) tm.textContent = t.toFixed(1) + "s"; }, onWords: (w) => { const r = $("res"); if (r) { r.classList.add("show"); r.innerHTML = `<div class="heard">Máy đang nghe: <q>${esc(w.trim())}</q></div>`; } }, bindStop: (f) => (stopFn = () => { stopRef(); f(); }) };
      if (withModel && o.mode === "shadow") {
        meter(); takeP = recordTake(Object.assign(recOpts, { manual: true, asr: true }));
        await modelP.catch(() => {});
        await new Promise((r) => setTimeout(r, 1200)); stopFn && stopFn();
      } else {
        if (withModel) {
          setStatus("🔊 Nghe kỹ nhé…");
          await modelP;
          if (cancelled) throw new Error("");
          await mic(); if (cancelled) throw new Error("");
          beep(); await new Promise((r) => setTimeout(r, 180));
        }
        meter(); takeP = recordTake(recOpts);
      }
      const r = await takeP;
      if (!r.spoke && !r.blob.size) throw new Error("Máy chưa nghe thấy tiếng em. Em nói to hơn và gần micro hơn nhé.");
      setStatus("⏳ Đang lưu…");
      let w = null; try { w = await toWav(r.blob); } catch (e) {}
      releaseMic(); // nhả micro sau mỗi lượt: iPhone tránh micro bị khoá, điện thoại không bị giảm loa khi phát mẫu
      if (w && w.peak < 0.01) {
        releaseMic();
        if (r.asr) { srBroken = true; try { localStorage.setItem("sh-nosr", "1"); } catch (e) {} throw new Error("Máy này không ghi âm được khi đang nhận dạng giọng nói. Web đã chuyển sang chế độ ghi âm riêng – em bấm 🎙️ ghi âm lại câu này nhé."); }
        throw new Error(INAPP ? "Bản ghi không có tiếng. Em bấm ⋯ ở góc trên → “Mở bằng trình duyệt” (Safari/Chrome) rồi ghi âm lại nhé." : "Bản ghi gần như không có tiếng. Em kiểm tra micro (không bị tắt tiếng, không có app khác đang dùng micro) rồi thử lại nhé.");
      }
      /* chấm khối lượng: có tiếng và đọc đủ dài (≥ 30% thời lượng mẫu, ít nhất 0,4 giây) là tính đã đọc */
      const refD = durOf(p), need = Math.max(0.4, refD ? Math.min(refD * 0.3, 2.5) : 0);
      if (w && w.dur < need) throw new Error("Em đọc hơi ngắn – đọc to và đủ cả câu rồi ghi lại nhé.");
      if (!w && !r.spoke) throw new Error("Máy chưa nghe thấy tiếng em. Em nói to hơn và gần micro hơn nhé.");
      const t = { blob: r.blob, url: URL.createObjectURL(r.blob), wav: w ? w.wav : null, dur: w ? w.dur : 0, quick: null, done: true, at: Date.now() };
      if (takes[idx] && takes[idx].url) URL.revokeObjectURL(takes[idx].url);
      takes[idx] = t; summaryShown = false;
      saveBest(B.id, p.k, 100);
      setStatus(""); if (idx === cur) { showResult(t); drawDots(); drawSum(); }
      setTimeout(checkDone, 600); // đọc xong đoạn cuối → tự hiện kết quả
    } catch (e) { releaseMic(); setStatus(e.message === BLOCKED ? `👉 Em bấm lại 🎧 Nghe & nhại nhé.` : e.message ? `<span class="err">${esc(e.message)}</span>` : ""); }
    finally { stopFn = null; lockBtns(false); }
  }
  function showResult(t) {
    const p = B.pages[cur], el = $("res");
    $("sent").innerHTML = sentHTML(p.t);
    el.classList.add("show");
    const left = B.pages.length - Object.keys(takes).length;
    el.innerHTML = `<div class="rrow"><span class="ring" style="--p:100;--c:#13a35a"><b>✓</b></span>
        <div style="flex:1;min-width:200px"><b>Đã đọc đoạn này 🎉</b><div class="heard">Bấm ▶ Giọng em để nghe lại và so với mẫu. Muốn đọc hay hơn thì ghi lại.${left ? ` Còn <b>${left}</b> đoạn nữa.` : " Em đã đọc hết các đoạn!"}</div></div>
        <div class="ctl"><button class="small" id="pMe">▶ Giọng em</button><button class="small" id="pAB">⇄ Mẫu rồi em</button></div></div>`;
    const me = new Audio(t.url);
    $("pMe").onclick = () => { stopRef(); me.currentTime = 0; me.play(); };
    $("pAB").onclick = async () => { unlockAudio(); me.pause(); try { await playRef(p, +optEcho().rate || 0.8); } catch (e) {} me.currentTime = 0; me.play(); };
  }
  function aiDetail(a, withRetry) {
    const errs = (a.errors || []).slice(0, 2);
    return `${a.comment ? `<div class="cmt">💬 ${esc(a.comment)}</div>` : ""}
      ${errs.length ? `<ul class="errs">${errs.map((e) => `<li><b>${esc(e.word)}</b>${e.ipa ? `<span class="ipa">${esc(e.ipa)}</span>` : ""} – ${esc(e.issue)} <button class="say" data-say="${esc(e.word)}" title="Nghe từ này">🔊</button>${e.tip ? `<br><small>👉 ${esc(e.tip)}</small>` : ""}</li>`).join("")}</ul>` : ""}
      ${withRetry && a.score < PASS ? `<div class="retry"><button class="big b-go" data-retry="1">🔁 Đọc lại câu này</button><span class="muted">Nghe mẫu một lần nữa rồi tự sửa chỗ trên nhé.</span></div>` : ""}
      <details class="more"><summary>Xem điểm chi tiết</summary><div class="subs"><div class="sub">Đúng từ<b>${a.accuracy}</b></div><div class="sub">Phát âm<b>${a.pronunciation}</b></div><div class="sub">Trôi chảy<b>${a.fluency}</b></div><div class="sub">Giống mẫu (nhịp, ngữ điệu)<b>${a.prosody}</b></div></div></details>`;
  }
  /* ---- Luyện tai: nghe phân biệt cặp âm dễ nhầm (perception training) ---- */
  const PAIRS = {
    sz: { name: "âm cuối /s/ – /z/", p: [["eyes", "ice"], ["peas", "peace"], ["buzz", "bus"], ["prize", "price"], ["his", "hiss"], ["zoo", "Sue"]] },
    fin: { name: "có / không âm cuối", p: [["bee", "beat"], ["row", "road"], ["see", "seed"], ["bay", "bake"], ["tie", "tight"], ["pie", "pipe"]] },
    th: { name: "/θ/ – /t/", p: [["three", "tree"], ["thin", "tin"], ["bath", "bat"], ["thank", "tank"], ["math", "mat"]] },
    dh: { name: "/ð/ – /d/", p: [["they", "day"], ["then", "den"], ["those", "doze"], ["breathe", "breed"]] },
    sh: { name: "/ʃ/ – /s/", p: [["she", "see"], ["ship", "sip"], ["shoe", "sue"], ["shell", "sell"], ["fish", "fiss"]] },
    ch: { name: "/tʃ/ – /ʃ/", p: [["chair", "share"], ["cheap", "sheep"], ["watch", "wash"], ["chip", "ship"]] },
    rl: { name: "/r/ – /l/", p: [["rice", "lice"], ["right", "light"], ["pray", "play"], ["grass", "glass"], ["road", "load"]] },
    vb: { name: "/v/ – /b/", p: [["vest", "best"], ["very", "berry"], ["van", "ban"], ["vote", "boat"]] },
    ii: { name: "/iː/ dài – /ɪ/ ngắn", p: [["sheep", "ship"], ["seat", "sit"], ["leave", "live"], ["feet", "fit"], ["eat", "it"]] },
    ae: { name: "/æ/ – /e/", p: [["bad", "bed"], ["man", "men"], ["pan", "pen"], ["sat", "set"], ["had", "head"]] },
  };
  const PH_GROUP = { s: "sz", z: "sz", t: "fin", d: "fin", k: "fin", p: "fin", "θ": "th", "ð": "dh", "ʃ": "sh", "ʒ": "sh", "tʃ": "ch", "dʒ": "ch", r: "rl", l: "rl", v: "vb", b: "vb", f: "vb", i: "ii", "ɪ": "ii", "æ": "ae", e: "ae" };
  function earQuiz(phs) {
    const groups = [...new Set((phs || []).map((x) => PH_GROUP[x]).filter(Boolean))];
    const use = groups.length ? groups : ["sz", "fin", "th", "ii", "rl"];
    const qs = []; for (let i = 0; qs.length < 8 && i < 40; i++) { const g = use[i % use.length], pr = PAIRS[g].p[Math.floor(Math.random() * PAIRS[g].p.length)]; const ans = pr[Math.floor(Math.random() * 2)]; qs.push({ g, pr: Math.random() < 0.5 ? pr : [pr[1], pr[0]], ans }); }
    let k = 0, right = 0;
    const ov = document.createElement("div"); ov.className = "modal"; document.body.appendChild(ov);
    const draw = (fb) => {
      if (k >= qs.length) { ov.innerHTML = `<div class="mbox"><button class="mx">✕</button><h2 style="margin-top:0">🎧 Luyện tai xong!</h2><div class="mtop">${ring(Math.round((right / qs.length) * 100))}<div><b>${right}/${qs.length}</b> câu đúng<div class="muted" style="font-size:14px">Tai phân biệt được âm thì miệng sẽ đọc đúng dễ hơn. Luyện thêm vài lần nhé!</div></div></div><div class="mact"><button class="big b-listen" id="eqAgain">🔁 Luyện tiếp</button></div></div>`;
        ov.querySelector(".mx").onclick = () => ov.remove(); $("eqAgain").onclick = () => { ov.remove(); earQuiz(phs); }; return; }
      const q = qs[k];
      ov.innerHTML = `<div class="mbox"><button class="mx">✕</button><div class="plabel">Luyện tai · ${esc(PAIRS[q.g].name)} · câu ${k + 1}/${qs.length}</div>
        <p style="margin:10px 0">Bấm 🔊 nghe rồi chọn từ em nghe được:</p><button class="big b-listen" id="eqPlay">🔊 Nghe</button>
        <div class="eqopts">${q.pr.map((w) => `<button class="big eqo" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>
        <p id="eqFb" style="min-height:24px;font-weight:600">${fb || ""}</p></div>`;
      ov.querySelector(".mx").onclick = () => { speechSynthesis.cancel(); ov.remove(); };
      $("eqPlay").onclick = () => say(q.ans, 0.75);
      ov.querySelectorAll(".eqo").forEach((b) => (b.onclick = () => {
        const ok = b.dataset.w === q.ans; if (ok) right++;
        ov.querySelectorAll(".eqo").forEach((x) => { x.disabled = true; if (x.dataset.w === q.ans) x.classList.add("eq-ok"); else if (x === b) x.classList.add("eq-bad"); });
        $("eqFb").innerHTML = ok ? "✅ Đúng rồi!" : `❌ Từ đúng là <b>${esc(q.ans)}</b>. <button class="say" data-say="${esc(q.pr[0])}">🔊 ${esc(q.pr[0])}</button> <button class="say" data-say="${esc(q.pr[1])}">🔊 ${esc(q.pr[1])}</button>`;
        setTimeout(() => { k++; draw(); }, ok ? 900 : 2600);
      }));
      setTimeout(() => say(q.ans, 0.75), 250);
    };
    draw();
  }
  /* đọc 1 từ bằng giọng máy (miễn phí, có sẵn trong trình duyệt) */
  function say(word, rate) {
    try { const u = new SpeechSynthesisUtterance(word); u.lang = "en-US"; u.rate = rate || 0.8;
      const v = speechSynthesis.getVoices().find((x) => /en[-_]US/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
  }
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-say]"); if (b) say(b.dataset.say); const r = e.target.closest && e.target.closest("[data-retry]"); if (r && !busy) { unlockAudio(); window.scrollTo({ top: 0, behavior: "smooth" }); takeTurn(true); } });
  function drawSum() {
    const n = B.pages.length, got = Object.keys(takes).length, asg = assignedFor(B.id);
    $("sumbar").innerHTML = `<span><b>${got}/${n}</b> đoạn đã đọc</span><span class="meter" style="max-width:180px"><i style="width:${Math.round((got / n) * 100)}%;background:var(--brand)"></i></span><span class="sp"></span>
      <button class="big b-go" id="aiGo" ${got ? "" : "disabled"}>${asg.length && IS_HS ? "🏁 Xem kết quả & nộp bài" : "🏁 Xem kết quả"}</button>`;
    $("aiGo").onclick = () => finish();
  }

  /* ================= AI CHẤM + GỬI THẦY CÔ ================= */
  /* ---- AI chấm ngay từng câu sau khi ghi âm ---- */
  async function aiOne(idx, t) {
    return; // chấm khối lượng: không chấm phát âm
    if (aiOff || !sess()) return;
    const C = await whenCore(); if (!C || !C.API) return;
    const p = B.pages[idx], book = B;
    t.aiPending = true; t.aiErr = ""; if (idx === cur && takes[idx] === t) showResult(t);
    try {
      if (!t.wav) { const w = await toWav(t.blob); t.wav = w.wav; t.dur = w.dur; }
      const r = await C.api("shadowScore", { book: book.id, items: [{ n: p.k, text: p.t, ref: p.s != null ? "" : p.a, data: await toB64(t.wav) }] });
      if (B !== book || takes[idx] !== t) return; // em đã ghi lại hoặc đổi sách
      const a = (r.pages || [])[0];
      if (a) { aiRes.byN[p.k] = a; saveBest(book.id, p.k, a.score); }
      if (r.left != null) aiRes.left = r.left;
    } catch (e) {
      const m = e.message || "";
      if (/chưa có khoá|khoá chấm/i.test(m)) aiOff = true;
      t.aiLater = true; // AI bận / hết lượt: nộp bài trước, máy chủ chấm sau và báo lại
    } finally {
      t.aiPending = false;
      if (B === book && takes[idx] === t) { if (idx === cur) showResult(t); drawDots(); checkDone(); }
    }
  }
  const scoreAt = (i) => (takes[i] ? 100 : null);
  function checkDone() {
    if (summaryShown || busy) return;
    const all = B.pages.every((p, i) => takes[i]);
    if (all) { summaryShown = true; openSummary(); }
  }
  /* nút "Tổng điểm": chấm AI nốt các câu còn thiếu rồi hiện bảng tổng */
  async function finish() {
    if (busy) return;
    const n = B.pages.length, rec = Object.keys(takes).map(Number);
    if (rec.length < n && !confirm(`Em mới ghi âm ${rec.length}/${n} đoạn. Các đoạn chưa đọc chưa được tính. Vẫn xem kết quả?`)) return;
    summaryShown = true; openSummary();
  }
  function totals() {
    const n = B.pages.length, sc = B.pages.map((p, i) => scoreAt(i));
    const recN = B.pages.filter((p, i) => takes[i]).length;
    return { n, sc, pct: Math.round((recN / n) * 100), ok: recN, allAI: false, recN, waitN: 0 };
  }
  function openSummary() {
    const T = totals(), asg = assignedFor(B.id), canSend = asg.length && IS_HS;
    aiRes.pct = T.pct; saveBest(B.id, null, 0, { pct: T.pct });
    drawAI();
    // lỗi hay gặp nhất
    const cnt = {}; Object.values(aiRes.byN).forEach((a) => (a.errors || []).forEach((e) => { const k = String(e.word || "").toLowerCase(); if (k) cnt[k] = (cnt[k] || 0) + 1; }));
    const top = Object.entries(cnt).sort((x, y) => y[1] - x[1]).slice(0, 5).map((x) => x[0]);
    const weak = B.pages.map((p, i) => ({ p, i, v: T.sc[i] })).filter((x) => x.v == null || x.v < PASS);
    const noneScored = false;
    const msg = T.recN === T.n ? "Em đã đọc hết cả bài 🎉 Giỏi lắm!" : `Em đã đọc ${T.recN}/${T.n} đoạn – đọc nốt các đoạn còn lại nhé 💪`;
    const ov = document.createElement("div"); ov.className = "modal"; ov.id = "sumModal";
    ov.innerHTML = `<div class="mbox"><button class="mx" aria-label="Đóng">✕</button>
      <div class="plabel">Tổng điểm · ${esc(B.title)}</div>
      <div class="mtop">${noneScored ? `<span class="ring" style="--p:100;--c:#13a35a"><b>✓</b></span>` : ring(T.pct)}<div><b style="font-size:20px">${T.pct + "/100"}</b><div>${esc(msg)}</div><div class="muted" style="font-size:14px">Đã đọc <b>${T.recN}/${T.n}</b> đoạn · chấm theo khối lượng (đọc đoạn nào tính đoạn đó)</div></div></div>
      ${aiRes.summary ? `<div class="cmt">🧑‍🏫 ${esc(aiRes.summary)}</div>` : top.length ? `<div class="cmt">🔎 Từ em hay đọc chưa chuẩn: <b>${top.map(esc).join(", ")}</b>. Bấm vào từng đoạn để xem cách sửa.</div>` : ""}
      ${aiRes.err ? `<p class="err" style="font-size:13.5px">⚠️ ${esc(aiRes.err)}</p>` : ""}
      ${weak.length ? `<p style="margin:12px 0 6px"><b>Đoạn chưa đọc:</b></p><div class="wk">${weak.map((w) => `<button class="small" data-g="${w.i}">${esc(w.p.label)}</button>`).join("")}</div>` : ""}
      <div class="mact">${canSend ? `<button class="big b-go" id="mSend">${aiRes.sent ? "📤 Nộp lại cho thầy cô" : "📤 Nộp cho thầy cô"}</button>` : ""}
        <button class="big b-listen" id="mEar">🎧 Luyện tai các âm dễ nhầm</button>
        <button class="small" id="mSee">📋 Xem chi tiết từng đoạn</button></div>
      <p class="muted" id="mMsg" style="font-size:13.5px;margin:10px 0 0">${canSend ? "Thầy cô sẽ nhận bài và nghe lại bản ghi âm từng đoạn của em." : asg.length ? "" : "Đây là bài tự luyện – kết quả được lưu trên máy này. Luyện lại bao nhiêu lần cũng được!"}</p></div>`;
    document.body.appendChild(ov);
    const close = () => ov.remove();
    ov.querySelector(".mx").onclick = close; ov.onclick = (e) => { if (e.target === ov) close(); };
    ov.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => { close(); go(+b.dataset.g); }));
    $("mSee").onclick = () => { close(); $("ai").scrollIntoView({ behavior: "smooth" }); };
    $("mEar").onclick = () => { close(); earQuiz(Object.values(aiRes.byN).flatMap((a) => (a.errors || []).map((e) => e.ph).filter(Boolean))); };
    if ($("mSend")) $("mSend").onclick = () => sendTeacher($("mSend"), $("mMsg"));
  }
  async function sendTeacher(btn, msgEl) {
    const C = await whenCore(), asg = assignedFor(B.id); if (!C || !asg.length) return;
    btn.disabled = true; const say = (t) => (msgEl.textContent = t);
    try {
      const T = totals(), fileIds = {}, idx = Object.keys(takes).map(Number); let done = 0;
      const up = async (i) => { const t = takes[i]; if (!t.wav) { const w = await toWav(t.blob); t.wav = w.wav; } if (!t.fileId) t.fileId = (await uploadOne(asg[0].id, new File([t.wav], `${B.id}_trang${B.pages[i].n || "bia"}_${i}.wav`, { type: "audio/wav" }))).id; fileIds[i] = t.fileId; say(`Đang gửi ghi âm: ${++done}/${idx.length}`); };
      for (let k = 0; k < idx.length; k += 3) await Promise.all(idx.slice(k, k + 3).map((i) => up(i).catch(() => {})));
      say("Đang gửi điểm…");
      const log = B.pages.map((p, i) => ({ q: `${p.label}: ${p.t}`, k: p.t, a: takes[i] ? "(đã đọc – nghe ghi âm)" : "(chưa đọc)", ok: !!takes[i], t: takes[i] ? "Đã đọc" : "", au: fileIds[i] || undefined, x: "" }));
      await C.reportWork({ kind: "shadow", book: B.id, whole: B.whole, parts: B.part ? B.part.k : 1 }, { key: B.part ? "book~" + B.part.i : "book", title: `Shadowing · ${B.title} · chấm khối lượng`, pct: T.pct, ok: T.ok, n: T.n, log });
      aiRes.sent = true; say("✓ Đã gửi bài và ghi âm cho thầy cô. Em bấm “Nộp bài” ở khung bài tập để hoàn tất nhé."); btn.textContent = "✓ Đã gửi"; drawAI();
    } catch (e) { say("⚠️ " + (e.message || "Gửi chưa được, em thử lại nhé.")); btn.disabled = false; }
  }
  async function runAI() {
    if (busy) return;
    const C = await whenCore();
    const n = B.pages.length, idx = Object.keys(takes).map(Number).sort((x, y) => x - y), asg = assignedFor(B.id);
    if (!C || !C.API || !sess()) { toast("Em cần đăng nhập để chấm AI."); return; }
    if (idx.length < n && !confirm(`Em mới ghi âm ${idx.length}/${n} đoạn. ${asg.length ? "Các đoạn chưa ghi sẽ tính 0 điểm. " : ""}Vẫn chấm AI?`)) return;
    busy = true; $("aiGo").disabled = true;
    const box = $("ai");
    box.innerHTML = `<div class="box"><h2 style="margin:0 0 6px">🤖 Đang chấm…</h2><div class="prog"><i id="pg"></i></div><p class="muted" id="pgT">Chuẩn bị bản ghi âm…</p></div>`;
    box.scrollIntoView({ behavior: "smooth" });
    const prog = (v, t) => { const g = $("pg"); if (g) g.style.width = Math.round(v * 100) + "%"; const tt = $("pgT"); if (tt && t) tt.textContent = t; };
    try {
      const items = [];
      for (const i of idx) { const t = takes[i]; if (!t.wav) { try { const w = await toWav(t.blob); t.wav = w.wav; t.dur = w.dur; } catch (e) { continue; } } const p = B.pages[i]; items.push({ i, n: p.k, pn: p.n, text: p.t, ref: p.s != null ? "" : p.a, data: await toB64(t.wav) }); }
      if (!items.length) throw new Error("Chưa đọc được bản ghi âm nào. Em ghi âm lại nhé.");
      // 1) tải ghi âm lên Drive cho thầy cô (khi có bài giao)
      const fileIds = {};
      if (asg.length && IS_HS) {
        let done = 0;
        const up = async (it) => { const t = takes[it.i]; const f = await uploadOne(asg[0].id, new File([t.wav], `${B.id}_trang${it.pn || "bia"}${it.pn !== it.n ? "_" + it.n : ""}.wav`, { type: "audio/wav" })); fileIds[it.i] = f.id; prog((++done / items.length) * 0.45, `Gửi ghi âm cho thầy cô: ${done}/${items.length}`); };
        for (let k = 0; k < items.length; k += 3) await Promise.all(items.slice(k, k + 3).map((it) => up(it).catch(() => {})));
      }
      // 2) AI chấm
      prog(asg.length ? 0.5 : 0.15, "AI đang nghe và so với giọng mẫu… (khoảng 20–40 giây)");
      let ai = null, aiErr = "";
      const tick = setInterval(() => { const g = $("pg"); if (g) { const w = parseFloat(g.style.width) || 0; if (w < 92) g.style.width = w + 1.2 + "%"; } }, 700);
      try { ai = await C.api("shadowScore", { book: B.id, items: items.map(({ n, text, ref, data }) => ({ n, text, ref, data })) }); } catch (e) { aiErr = e.message || "Lỗi chấm AI"; }
      clearInterval(tick); prog(1, "");
      const byN = {}; (ai && ai.pages || []).forEach((p) => (byN[p.n] = p));
      aiRes = { byN, summary: ai ? ai.summary : "", err: aiErr, left: ai ? ai.left : null };
      // 3) điểm cả sách
      const scoreOf = (i) => { const p = B.pages[i]; return byN[p.k] ? byN[p.k].score : takes[i] && takes[i].quick ? takes[i].quick.score : null; };
      const scored = B.pages.map((p, i) => scoreOf(i));
      const pct = asg.length ? Math.round(scored.reduce((s, v) => s + (v || 0), 0) / n) : Math.round(scored.filter((v) => v != null).reduce((s, v) => s + v, 0) / Math.max(1, scored.filter((v) => v != null).length));
      aiRes.pct = pct;
      B.pages.forEach((p, i) => { const v = scoreOf(i); if (v != null) saveBest(B.id, p.k, v); });
      if (ai) saveBest(B.id, null, 0, { pct });
      // 4) gửi kết quả về bài giao
      if (asg.length && IS_HS && C.reportWork) {
        const log = B.pages.map((p, i) => {
          const a = byN[p.k], t = takes[i], q = t && t.quick, v = scoreOf(i);
          return { q: `${p.label}: ${p.t}`, k: p.t, a: !t ? "(chưa ghi âm)" : a ? a.heard : q ? q.said || "(máy chưa nghe rõ)" : "(đã ghi âm – chưa có điểm)", ok: v == null ? null : v >= PASS, t: v == null ? "" : `${v}/100`, au: fileIds[i] || undefined,
            x: a ? `Đúng từ ${a.accuracy} · Phát âm ${a.pronunciation} · Trôi chảy ${a.fluency} · Giống mẫu ${a.prosody}${a.errors && a.errors.length ? " · Lỗi: " + a.errors.map((e) => e.word + (e.issue ? " (" + e.issue + ")" : "")).join("; ") : ""}` : q ? `Điểm máy: đúng từ ${q.acc}%, tốc độ ${q.flu}%` : "" };
        });
        await C.reportWork({ kind: "shadow", book: B.id, whole: B.whole, parts: B.part ? B.part.k : 1 }, { key: B.part ? "book~" + B.part.i : "book", title: `Shadowing · ${B.title}${ai ? " · AI chấm" : ""}`, pct, ok: scored.filter((v) => v != null && v >= PASS).length, n, log });
        aiRes.sent = true;
      }
      drawAI(); drawDots(); if (takes[cur]) showResult(takes[cur]);
    } catch (e) { box.innerHTML = `<div class="box"><p class="err">${esc(e.message || "Có lỗi khi chấm.")}</p></div>`; }
    finally { busy = false; const g = $("aiGo"); if (g) g.disabled = false; }
  }
  function drawAI() {
    const r = aiRes, box = $("ai"); if (!r || !box || r.pct == null) return;
    const T = totals();
    box.innerHTML = `<div class="box"><div class="rrow">${ring(T.pct)}<div style="flex:1;min-width:220px"><h2>Kết quả “${esc(B.title)}”</h2>
        <div class="muted">Đã đọc ${T.recN}/${T.n} đoạn · chấm theo khối lượng${r.sent ? " · ✓ đã gửi bài và ghi âm cho thầy cô" : ""}</div></div></div></div>
      ${B.pages.map((p, i) => `<div class="ai-page"><div class="hd">${takes[i] ? `<span class="ring sm" style="--p:100;--c:#13a35a"><b>✓</b></span>` : `<span class="ring sm" style="--p:0;--c:#ccd"><b>–</b></span>`}<div class="t"><b>${esc(p.label)}: ${esc(p.t)}</b><span class="heard">${takes[i] ? "Đã đọc" : "Chưa đọc"}</span></div><button class="small" data-goto="${i}">${takes[i] ? "Đọc lại" : "Đọc"}</button></div></div>`).join("")}`;
    box.querySelectorAll("[data-goto]").forEach((b) => (b.onclick = () => go(+b.dataset.goto)));
  }
  /* tải 1 tệp lên Drive qua máy chủ (cùng cách nộp bài ghi âm) */
  async function uploadOne(aid, file) {
    const C = core(); const st = await C.api("upStart", { aid, name: file.name, mime: file.type, size: file.size });
    const CH = st.chunk || 2621440;
    for (let off = 0; off < file.size; off += CH) {
      const part = file.slice(off, Math.min(file.size, off + CH));
      let r, tries = 0;
      for (;;) { try { r = await C.api("upChunk", { uid: st.uid, start: off, data: await toB64(part) }); break; } catch (e) { if (++tries >= 3) throw e; await new Promise((z) => setTimeout(z, 1500 * tries)); } }
      if (r.done) return r.file;
    }
    throw new Error("Tải lên chưa xong.");
  }

  /* ================= khởi động ================= */
  async function route() {
    stopRef(); if (busy && stopFn) stopFn(); busy = false;
    const raw = decodeURIComponent(location.hash.slice(1)), h = raw.split(/[/?]/)[0];
    if (h === "lv") { const L = (raw.split("/")[1] || "").toUpperCase(); if (LEVELS.some((x) => x.L === L)) ls.set("ivy-shadow-lv", L); try { await loadLevel(ls.get("ivy-shadow-lv", "B")); } catch (e) {} B = null; library(); }
    else if (h) await openBook(h);
    else { try { await loadLevel(ls.get("ivy-shadow-lv", "B")); } catch (e) { await loadLevel("B"); } B = null; library(); }
    window.scrollTo(0, 0);
  }
  /* mở trong Zalo / Facebook / Messenger: micro thường bị chặn → nhắc mở bằng trình duyệt */
  if (INAPP) {
    const bar = document.createElement("div"); bar.className = "inapp";
    bar.innerHTML = `⚠️ Em đang mở trong ${/Zalo/i.test(UA) ? "Zalo" : /Messenger|FBAN|FBAV|FB_IAB|FBIOS/i.test(UA) ? "Facebook/Messenger" : "ứng dụng"} – ghi âm có thể không chạy. Bấm <b>⋯</b> ở góc trên → <b>“Mở bằng trình duyệt”</b> (${IOS ? "Safari" : "Chrome"}). <button type="button">📋 Chép link</button>`;
    bar.querySelector("button").onclick = async (ev) => { try { await navigator.clipboard.writeText(location.href); ev.target.textContent = "✓ Đã chép – dán vào " + (IOS ? "Safari" : "Chrome"); } catch (e) { prompt("Chép link này rồi dán vào trình duyệt:", location.href); } };
    document.body.prepend(bar);
  }
  window.addEventListener("beforeunload", (e) => { if (B && Object.keys(takes).length && !(aiRes && aiRes.sent) && assignedFor(B.id).length) { e.preventDefault(); e.returnValue = ""; } });
  fetch(`levels/index.json?v=${VER}`).then((r) => (r.ok ? r.json() : { levels: [] })).catch(() => ({ levels: [] })).then(async (ix) => {
    LEVELS = ix.levels || [];
    await route(); window.addEventListener("hashchange", route);
    await loadAssignments(); if (!ASG.length) return;
    await Promise.all([...new Set(ASG.map((x) => levelOf(x.t.book)))].map((L) => (LVC[L] ? LVC[L] : fetch(L === "B" ? "books.json?v=202612042130" : `levels/${L}.json?v=${VER}`).then((r) => r.json()).then((d) => { LVD[L] = prep(d, L); LVC[L] = Promise.resolve(LVD[L]); })).catch(() => {})));
    if (!B) library(); else if (!busy) renderBook();
  }).catch(() => { app.innerHTML = `<p class="err" style="padding:40px 0">Không tải được kho sách. Em tải lại trang nhé.</p>`; });
  window.IVY_SHADOW = { words, align, quickScore }; // để kiểm thử
})();
