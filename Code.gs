/**
 * IVY Teen – máy chủ tài khoản (Google Apps Script gắn với Google Sheet).
 *
 * Cách cài: xem server/HUONG-DAN.md. Tóm tắt:
 *   1. Tạo Google Sheet mới → Tiện ích mở rộng → Apps Script → dán toàn bộ file này.
 *   2. Chạy hàm setup() một lần → mở trang tính "HuongDan" để lấy MÃ QUẢN LÝ.
 *   3. Triển khai → Ứng dụng web (Thực thi: Tôi · Ai có quyền truy cập: Bất kỳ ai) → copy URL.
 *   4. Dán URL vào assets/config.js trên GitHub.
 *
 * Dữ liệu (mã, họ tên, tiến độ) chỉ nằm trong Google Sheet của bạn, không nằm trên GitHub.
 * Mật khẩu không lưu dạng chữ: chỉ lưu muối (salt) + giá trị băm.
 */

const SHEETS = {
  acc: ['TaiKhoan', ['ma', 'vai_tro', 'ho_ten', 'lop', 'nguoi_tao', 'salt', 'hash', 'kich_hoat', 'tao_luc', 'lan_cuoi', 'avatar', 'xp_doi']],
  cls: ['Lop', ['ma_lop', 'ten_lop', 'khoa', 'gv', 'khai_giang', 'ngay_hoc', 'tao_luc', 'tu_dong', 'sao_btvn', 'ke_hoach']],
  prog: ['TienDo', ['ma', 'cap_nhat', 'bai_tap_xong', 'sao', 'xp', 'de_ket', 'ket_tb', 'chuoi_ngay', 'hoat_dong_cuoi', 'du_lieu']],
  bonus: ['ThuongSao', ['id', 'ma', 'ho_ten', 'lop', 'so_sao', 'ly_do', 'nguoi_thuong', 'luc']],
  att: ['DiemDanh', ['id', 'lop', 'ngay', 'ma', 'ho_ten', 'tt', 'ghi_chu', 'luc']],
  pts: ['Diem', ['id', 'ma', 'ho_ten', 'lop', 'ky_nang', 'diem', 'nguoi_cham', 'luc']],
  story: ['BangTin', ['id', 'lop', 'nguoi_dang', 'ten_nguoi_dang', 'noi_dung', 'anh', 'luc']],
  asg: ['BaiTap', ['id', 'lop', 'tieu_de', 'link', 'ngay', 'han', 'ghi_chu', 'nguoi_giao', 'luc', 'kieu', 'khoa', 'che_do', 'anh_hd', 'gio']],
  sub: ['NopBai', ['id', 'bai', 'ma', 'ho_ten', 'lop', 'anh', 'ghi_chu', 'luc', 'tep', 'bai_viet', 'diem', 'nhan_xet', 'cham_luc', 'tra_lai', 'tra_luc', 'nop_dau']],
  unit: ['DiemUnit', ['id', 'lop', 'unit', 'ma', 'ho_ten', 'tv', 'np', 'nghe', 'doc', 'nguoi_nhap', 'luc']],
  kbx: ['ThiKET', ['id', 'bai', 'ma', 'de', 'phan', 'loai', 'khoa', 'so', 'luc']], // giờ bắt đầu làm bài Kiểm tra, số lần nghe (đề KET theo sách)
  web: ['KetQuaWeb', ['id', 'bai', 'ma', 'ho_ten', 'lop', 'phan', 'tieu_de', 'diem', 'dung', 'tong', 'so_phan', 'lan', 'cao_nhat', 'luc', 'chi_tiet', 'luc_dau', 'ai_luc']],
};
const BONUS_MAX = 10; // tối đa sao cho 1 lần thưởng / 1 em
const COURSES = { fd: 'FD', bu: 'BU', ko: 'KO', bo: 'BO', pi: 'PI' };
const ROLE_NAME = { ql: 'Quản lý', gv: 'Giáo viên', cv: 'Cố vấn học tập', hs: 'Học sinh' };
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // bỏ I, O, 0, 1 cho dễ đọc
const TOKEN_DAYS = 60;
const MAX_FAILS = 8;

/* ============================== cài đặt ============================== */

function setup() {
  Object.keys(SHEETS).forEach(sheet_);
  const accs = rows_('acc');
  let ql = accs.find((a) => a.vai_tro === 'ql');
  if (!ql) {
    ql = { ma: 'QL-' + rand_(6), vai_tro: 'ql', ho_ten: 'Quản lý IVY', lop: '', nguoi_tao: '', salt: '', hash: '', kich_hoat: '', tao_luc: now_(), lan_cuoi: '' };
    writeRow_('acc', ql);
  }
  secret_();
  let g = ss_().getSheetByName('HuongDan');
  if (!g) g = ss_().insertSheet('HuongDan', 0);
  g.clear();
  g.getRange(1, 1, 9, 2).setValues([
    ['IVY Teen – máy chủ tài khoản', ''],
    ['Mã quản lý (dùng để kích hoạt lần đầu trên web)', ql.ma],
    ['Bước tiếp theo', 'Triển khai → Tùy chọn triển khai mới → Ứng dụng web → Thực thi: Tôi · Ai có quyền truy cập: Bất kỳ ai'],
    ['Sau đó', 'Dán URL ứng dụng web vào assets/config.js trên GitHub (API_URL)'],
    ['Trang tính TaiKhoan', 'Mỗi dòng là một tài khoản: ql = quản lý, gv = giáo viên, hs = học sinh'],
    ['Trang tính Lop', 'Các lớp giáo viên đã tạo trên web'],
    ['Trang tính TienDo', 'Tiến độ học sinh, tự đồng bộ từ web (cột du_lieu là dữ liệu chi tiết)'],
    ['Trang tính ThuongSao', 'Sao giáo viên thưởng thêm cho học sinh (mỗi dòng 1 lần thưởng)'],
    ['Lưu ý', 'Không sửa cột salt/hash. Muốn cấp lại mật khẩu, dùng nút "Cấp lại" trên web.'],
  ]);
  g.getRange('A1').setFontWeight('bold').setFontSize(14);
  g.getRange('B2').setFontWeight('bold').setFontSize(14).setBackground('#fff4c2');
  g.setColumnWidth(1, 330); g.setColumnWidth(2, 620);
  Logger.log('Mã quản lý: ' + ql.ma);
  return ql.ma;
}

/* ============================== HTTP ============================== */

function doGet(e) {
  if (e && e.parameter && e.parameter.test) return json_(selfTest_());
  return json_({ ok: true, service: 'ivy-teen', version: ACTIONS.ping().version, time: now_() });
}

/** Mở <URL /exec>?test=1 để kiểm tra máy chủ: Sheet, thư mục Drive, tải tệp 2 phần lên Drive. */
function selfTest_() {
  const out = { version: ACTIONS.ping().version, time: now_(), steps: [] };
  const step = (name, fn) => { try { const r = fn(); out.steps.push({ step: name, ok: true, info: r || '' }); return true; } catch (err) { out.steps.push({ step: name, ok: false, error: String((err && (err.msg || err.message)) || err) }); return false; } };
  step('Google Sheet', () => rows_('acc').length + ' tài khoản, ' + rows_('cls').length + ' lớp, ' + rows_('sub').length + ' bài nộp');
  let folder = '';
  step('Thư mục Drive', () => { folder = uploadFolder_(); return DriveApp.getFolderById(folder).getName(); });
  step('Tải tệp thử lên Drive (2 phần)', () => {
    const size = 262144 + 1000, data = Utilities.newBlob(new Array(size + 1).join('a')).getBytes();
    const r = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id', { method: 'post', contentType: 'application/json; charset=UTF-8', muteHttpExceptions: true, followRedirects: false, headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': 'text/plain', 'X-Upload-Content-Length': String(size) }, payload: JSON.stringify({ name: 'ivy-test-' + Date.now() + '.txt', parents: [folder] }) });
    const h = r.getAllHeaders(), loc = h.Location || h.location;
    if (!loc) throw new Error('Không mở được phiên tải lên (' + r.getResponseCode() + '): ' + r.getContentText().slice(0, 200));
    const r1 = UrlFetchApp.fetch(loc, { method: 'put', contentType: 'application/octet-stream', payload: data.slice(0, 262144), muteHttpExceptions: true, followRedirects: false, headers: { 'Content-Range': 'bytes 0-262143/' + size } });
    if (r1.getResponseCode() !== 308) throw new Error('Phần 1 lỗi ' + r1.getResponseCode() + ': ' + r1.getContentText().slice(0, 200));
    const r2 = UrlFetchApp.fetch(loc, { method: 'put', contentType: 'application/octet-stream', payload: data.slice(262144), muteHttpExceptions: true, followRedirects: false, headers: { 'Content-Range': 'bytes 262144-' + (size - 1) + '/' + size } });
    if (r2.getResponseCode() !== 200 && r2.getResponseCode() !== 201) throw new Error('Phần 2 lỗi ' + r2.getResponseCode() + ': ' + r2.getContentText().slice(0, 200));
    const id = JSON.parse(r2.getContentText()).id;
    DriveApp.getFileById(id).setTrashed(true);
    return 'OK';
  });
  out.steps.push({ step: 'Khoá Azure Speech (chấm phát âm từng âm)', ok: true, info: PropertiesService.getScriptProperties().getProperty('AZURE_SPEECH_KEY') ? 'Đã có khoá · vùng ' + (PropertiesService.getScriptProperties().getProperty('AZURE_SPEECH_REGION') || 'southeastasia') : 'Chưa có – đang dùng Gemini (xem HUONG-DAN.md)' });
  out.steps.push({ step: 'Khoá Gemini (AI chấm Shadowing dự phòng)', ok: true, info: PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY') ? 'Đã có khoá' : 'Chưa có' });
  out.ok = out.steps.every((x) => x.ok);
  return out;
}

function doPost(e) {
  let req = {};
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return json_({ ok: false, error: 'Yêu cầu không hợp lệ.' }); }
  const fn = ACTIONS[req.action];
  if (!fn) return json_({ ok: false, error: 'Không rõ thao tác: ' + req.action });
  const lock = LockService.getScriptLock();
  const NOLOCK = { kbAudio: 1, upStart: 1, upChunk: 1, ping: 1, selfTest: 1, shadowScore: 1, regradeShadow: 1, aiTick: 1,
    // thao tác chỉ đọc: không xếp hàng chờ khoá, để trang lớp/bảng điểm không báo "Thời gian chờ khóa" khi có nhiều bài nộp cùng lúc
    check: 1, me: 1, pull: 1, weekly: 1, unitScores: 1, unitScoresAI: 1, dash: 1, attendance: 1, speechStatus: 1, stories: 1, assignments: 1, webDetail: 1, submissionImg: 1 };
  try {
    if (!NOLOCK[req.action]) lock.waitLock(20000);
    const out = fn(req) || {};
    out.ok = true;
    return json_(out);
  } catch (err) {
    if (err && err.auth) return json_({ ok: false, auth: true, error: err.msg });
    return json_({ ok: false, error: (err && (err.msg || err.message)) || String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ============================== thao tác ============================== */

const ACTIONS = {
  /** Kiểm tra mã: trả về tên + đã kích hoạt chưa. */
  check(req) {
    const a = findAcc_(req.code);
    if (!a) fail_('Không tìm thấy mã này. Em kiểm tra lại với thầy cô nhé.');
    return { role: a.vai_tro, name: a.ho_ten, activated: !!a.kich_hoat };
  },

  /** Kích hoạt mã lần đầu: đặt mật khẩu. */
  activate(req) {
    const a = findAcc_(req.code);
    if (!a) fail_('Không tìm thấy mã này.');
    if (a.kich_hoat) fail_('Mã này đã được kích hoạt. Hãy đăng nhập bằng mật khẩu.');
    checkPw_(req.password);
    setPw_(a, req.password);
    a.kich_hoat = now_(); a.lan_cuoi = now_();
    writeRow_('acc', a);
    return { token: token_(a), profile: profile_(a) };
  },

  /** Đăng nhập bằng mã + mật khẩu. */
  login(req) {
    const code = norm_(req.code);
    const cache = CacheService.getScriptCache(), ck = 'fail:' + code;
    const fails = +(cache.get(ck) || 0);
    if (fails >= MAX_FAILS) fail_('Sai mật khẩu quá nhiều lần. Thử lại sau 15 phút hoặc nhờ thầy cô cấp lại.');
    const a = findAcc_(code);
    if (!a || !a.kich_hoat || hash_(a.salt, String(req.password || '')) !== a.hash) {
      cache.put(ck, String(fails + 1), 900);
      fail_(a && !a.kich_hoat ? 'Mã này chưa được kích hoạt.' : 'Sai mã hoặc mật khẩu.');
    }
    cache.remove(ck);
    a.lan_cuoi = now_();
    writeRow_('acc', a);
    return { token: token_(a), profile: profile_(a) };
  },

  me(req) {
    const a = auth_(req);
    return { profile: profile_(a) };
  },

  changePassword(req) {
    const a = auth_(req);
    if (hash_(a.salt, String(req.old || '')) !== a.hash) fail_('Mật khẩu cũ chưa đúng.');
    checkPw_(req.password);
    setPw_(a, req.password);
    writeRow_('acc', a);
    return { token: token_(a) };
  },

  /** Học sinh gửi ảnh chụp tiến độ (bài tập, sao, đề KET, ngày học). */
  sync(req) {
    const a = auth_(req, ['hs']);
    const snap = req.snap || {};
    let raw = JSON.stringify(snap);
    if (raw.length > 48000 && snap.exam) { delete snap.exam.act; raw = JSON.stringify(snap); }
    if (raw.length > 48000) fail_('Dữ liệu quá lớn.');
    const sum = summary_(snap);
    const p = rows_('prog').find((r) => r.ma === a.ma) || { ma: a.ma };
    Object.assign(p, sum, { cap_nhat: now_(), du_lieu: raw });
    writeRow_('prog', p);
    return { at: p.cap_nhat };
  },

  /** Học sinh tải tiến độ về máy mới. */
  pull(req) {
    const a = auth_(req, ['hs']);
    const p = rows_('prog').find((r) => r.ma === a.ma);
    return { snap: p && p.du_lieu ? JSON.parse(p.du_lieu) : null, at: p ? p.cap_nhat : null };
  },

  /** Bảng điều khiển giáo viên / quản lý: lớp + học sinh + tiến độ. */
  /** Báo cáo tuần (thứ 2 → chủ nhật) của một lớp, tách 2 phần:
   *  1) Bài thầy cô giao (theo NGÀY GIAO trong tuần), phải bấm Nộp bài mới tính (làm trên web mà không nộp = thiếu bài): nộp trong hạn của bài = 100%,
   *     muộn nhưng trước hết Chủ nhật của tuần giao = 85%, sau Chủ nhật = 50%, chưa nộp = 0%.
   *     Chất lượng: bài làm trên web lấy điểm tự chấm; bài nộp lấy điểm thầy cô chấm (thang 10 → %); chưa chấm thì để trống.
   *  2) Tự luyện trên web (Phòng thi ảo, đề thi): số bài và chất lượng (không tính trò may rủi). */
  weekly(req) {
    const a = auth_(req, ['gv', 'ql', 'cv']);
    const c = ownClass_(a, req.id);
    const tz = Session.getScriptTimeZone();
    const fmt = (d) => Utilities.formatDate(d, tz, 'yyyy-MM-dd');
    const ymd = (d) => new Date(d + 'T12:00:00Z'), add = (d, n) => ymd(d).getTime() + n * 864e5, iso = (ms) => new Date(ms).toISOString().slice(0, 10);
    const today = fmt(new Date());
    const isD = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v || ''));
    let days = [], custom = false;
    if (isD(req.from) && isD(req.to)) { // khoảng thời gian thầy cô tự chọn
      let f = String(req.from), t = String(req.to); if (t < f) { const z = f; f = t; t = z; }
      for (let d = f; d <= t && days.length < 93; d = iso(add(d, 1))) days.push(d);
      custom = true;
    } else { // tuần thứ 2 → chủ nhật
      const ref = isD(req.week) ? String(req.week) : iso(add(today, -7));
      const monD = iso(add(ref, -((ymd(ref).getUTCDay() + 6) % 7)));
      for (let i = 0; i < 7; i++) days.push(iso(add(monD, i)));
    }
    const from = days[0], to = days[days.length - 1], inW = (d) => d >= from && d <= to;
    const tm = (v) => (v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd HH:mm') : String(v || ''));
    const ended = today > to;
    const sts = rows_('acc').filter((x) => x.vai_tro === 'hs' && x.lop === c.ma_lop);
    // Bài thuộc tuần theo NGÀY GIAO. Hạn của từng bài giữ nguyên (đúng hạn 100%); hạn cuối mọi bài là Chủ nhật của tuần giao bài (muộn 85%); sau Chủ nhật 50%.
    const gDay = (x) => str_(x.ngay) || str_(x.han);
    const sunOf = (d) => iso(add(d, (7 - ymd(d).getUTCDay()) % 7));
    const asg = rows_('asg').filter((x) => x.lop === c.ma_lop && inW(gDay(x))).sort((p, q) => (gDay(p) + tm(p.luc) > gDay(q) + tm(q.luc) ? 1 : -1));
    const aIds = {}; asg.forEach((x) => (aIds[x.id] = x));
    const subs = rows_('sub').filter((x) => aIds[x.bai]);
    const webAll = rows_('web').filter((x) => x.lop === c.ma_lop);
    const prog = {}; rows_('prog').forEach((x) => (prog[x.ma] = x));
    const avg = (a) => (a.length ? Math.round(a.reduce((t, x) => t + x, 0) / a.length) : null);
    const list = sts.map((st) => {
      const items = asg.map((x) => {
        const due = str_(x.han) || str_(x.ngay), fin = sunOf(gDay(x)) > due ? sunOf(gDay(x)) : due;
        const sb0 = subs.find((r) => r.bai === x.id && r.ma === st.ma), sb = sb0 && !sb0.tra_lai ? sb0 : null;
        const wr = webAll.filter((r) => r.bai === x.id && r.ma === st.ma);
        // Bài làm trên web nhiều phần: phải làm ĐỦ số phần mới tính đủ số lượng; thiếu phần thì chỉ tính theo tỉ lệ phần đã làm
        const parts = wr.length ? Math.max(1, ...wr.map((r) => +r.so_phan || 1)) : 1;
        const done = Math.min(parts, wr.length), full = !wr.length || done >= parts;
        const tsOf = (d) => (!d ? 0 : d <= due ? 100 : d <= fin ? 85 : 50);
        let at = '', partial = wr.length && parts > 1 ? done + '/' + parts : '';
        // Không bấm nộp bài thì tính là thiếu bài, dù đã làm trên web
        if (sb) at = tm(sb.nop_dau || sb.luc);
        // ngày tính hạn: phần làm cuối cùng (bài web) hoặc lúc nộp
        const lastWeb = wr.length ? wr.map((r) => tm(r.luc_dau || r.luc)).sort().pop() : '';
        const d = (full ? at : lastWeb || at).slice(0, 10);
        let stt = !at ? (due >= today ? 'wait' : 'miss') : !full ? (due >= today ? 'wait' : 'part') : d <= due ? 'ontime' : d <= fin ? 'late' : 'next';
        const vPart = !wr.length ? 0 : Math.round((tsOf(d) * done) / parts);
        let q = null, src = '', pend = false;
        if (stt === 'ontime' || stt === 'late' || stt === 'next' || stt === 'part') {
          const wq = wr.filter((r) => !luck_(r.phan)), nLuck = wr.length - wq.length;
          const sp = sb ? scorePct_(sb.diem) : null;
          if (sp != null) { q = sp; src = 'gv'; }
          // chất lượng cả bài: phần chưa làm tính 0 điểm
          else if (wq.length) { q = Math.min(100, Math.round(wq.reduce((t, r) => t + (+r.cao_nhat || +r.diem || 0), 0) / Math.max(1, parts - nLuck))); src = 'web'; }
          else if (sb && (sb.tep || sb.anh || sb.bai_viet)) pend = true;
        }
        return { id: x.id, st: stt, at: at, part: partial, v: stt === 'ontime' ? 100 : stt === 'late' ? 85 : stt === 'next' ? 50 : stt === 'part' ? vPart : 0, q: q, src: src, pend: pend, score: sb ? String(sb.diem || '') : '' };
      });
      const cnt = (k) => items.filter((i) => i.st === k).length;
      const counted = items.filter((i) => i.st !== 'wait');
      const vol = counted.length ? Math.round(counted.reduce((t, i) => t + i.v, 0) / counted.length) : null;
      const qual = avg(items.filter((i) => i.q != null).map((i) => i.q));
      // tự luyện: các trạm / đề làm trong tuần, không tính phần đã nộp cho bài thầy cô giao
      let snap = null; try { snap = prog[st.ma] && prog[st.ma].du_lieu ? JSON.parse(prog[st.ma].du_lieu) : null; } catch (e) {}
      const ex = (snap && snap.exam) || {};
      const used = {}; webAll.filter((r) => r.ma === st.ma && aIds[r.bai]).forEach((r) => (used[r.phan] = 1));
      const acts = [];
      Object.keys(ex.act || {}).forEach((k) => { const v = ex.act[k] || []; if (!v[2] || used[k]) return; const d = fmt(new Date(+v[2])); if (inW(d)) acts.push({ d: d, p: +v[1] || 0, luck: luck_(k) }); });
      (ex.mocks || []).forEach((m) => { if (m && m.at) { const d = fmt(new Date(+m.at)); if (inW(d)) acts.push({ d: d, p: +m.pct || 0 }); } });
      const self = { n: acts.length, q: avg(acts.filter((x) => !x.luck).map((x) => x.p)), days: days.map((d) => acts.filter((x) => x.d === d).length) };
      const base = vol == null ? null : qual == null ? vol : 0.4 * vol + 0.6 * qual;
      const score = Math.round(((base || 0) + Math.min(5, self.n * 0.5)) * 10) / 10;
      return { code: st.ma, name: st.ho_ten, avatar: st.avatar || '', items: items, nAsg: counted.length, nOn: cnt('ontime'), nLate: cnt('late'), nNext: cnt('next'), nMiss: cnt('miss'), nPart: cnt('part'), nWait: cnt('wait'),
        pend: items.filter((i) => i.pend).length, vol: vol, qual: qual, self: self, score: score };
    });
    const ord = list.slice().sort((p, q) => q.score - p.score || (q.vol || 0) - (p.vol || 0) || q.self.n - p.self.n);
    let rk = 0, prev = null; ord.forEach((x, i) => { if (prev === null || x.score !== prev) rk = i + 1; prev = x.score; x.rank = x.nAsg || x.self.n ? rk : null; });
    return { cls: { id: c.ma_lop, name: c.ten_lop, course: c.khoa }, from: from, to: to, days: days, custom: custom, today: today, ended: ended, total: list.length,
      asg: asg.map((x) => ({ id: x.id, title: x.tieu_de || '', link: x.link || '', given: gDay(x), due: str_(x.han) || str_(x.ngay), fin: sunOf(gDay(x)) > (str_(x.han) || gDay(x)) ? sunOf(gDay(x)) : (str_(x.han) || gDay(x)), web: mode_(x.che_do) !== 'nop' && /phong-thi|#\/shadowing|ket|pet/i.test(String(x.link || '')) })), students: ord };
  },

  /** Điểm theo dõi trên lớp theo Unit: Từ vựng, Ngữ pháp, Nghe, Đọc (số câu đúng). Dòng ma = '__max' lưu tổng số câu của từng bài test. */
  unitScores(req) {
    const a = auth_(req, ['gv', 'ql', 'cv']);
    const c = ownClass_(a, req.id);
    const all = rows_('unit').filter((x) => x.lop === c.ma_lop);
    const units = {}; all.forEach((x) => { if (x.ma !== '__max') units[x.unit] = (units[x.unit] || 0) + 1; });
    const u = String(req.unit == null ? '' : req.unit);
    const mx = all.find((x) => x.unit === u && x.ma === '__max');
    const out = (x) => ({ code: x.ma, tv: x.tv, np: x.np, nghe: x.nghe, doc: x.doc, at: x.luc });
    return { units: units, max: mx ? out(mx) : null, rows: all.filter((x) => x.unit === u && x.ma !== '__max').map(out) };
  },
  saveUnitScores(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    const u = clean_(req.unit, 20); if (u === '') fail_('Chọn Unit.');
    const num = (v) => { const t = String(v == null ? '' : v).trim().replace(',', '.'); if (t === '') return ''; const n = +t; if (!(n >= 0) || n > 1000) fail_('Điểm không hợp lệ: ' + t); return String(Math.round(n * 10) / 10); };
    const K = ['tv', 'np', 'nghe', 'doc'];
    const mx = req.max || {}; K.forEach((k) => { if (mx[k] !== '' && mx[k] != null && !(+mx[k] > 0)) fail_('Tổng số câu phải lớn hơn 0.'); });
    const sts = {}; rows_('acc').filter((x) => x.vai_tro === 'hs' && x.lop === c.ma_lop).forEach((x) => (sts[x.ma] = x));
    const cur = rows_('unit').filter((x) => x.lop === c.ma_lop && x.unit === u);
    const put = (ma, name, vals) => {
      const o = cur.find((x) => x.ma === ma) || { id: 'S' + Date.now().toString(36).toUpperCase() + rand_(3), lop: c.ma_lop, unit: u, ma: ma };
      K.forEach((k) => { o[k] = num(vals[k]); if (ma !== '__max' && o[k] !== '' && mx[k] && +o[k] > +mx[k]) fail_(name + ': số câu đúng lớn hơn tổng số câu.'); });
      Object.assign(o, { ho_ten: name, nguoi_nhap: a.ma, luc: now_() });
      writeRow_('unit', o);
    };
    put('__max', 'Tổng số câu', mx);
    (Array.isArray(req.rows) ? req.rows : []).forEach((r) => { const st = sts[String(r && r.code)]; if (st) put(st.ma, st.ho_ten, r); });
    return ACTIONS.unitScores({ token: req.token, id: req.id, unit: u });
  },

  /** Đọc ảnh / PDF bảng điểm bằng Gemini → số câu đúng Từ vựng, Ngữ pháp, Nghe, Đọc của từng học sinh (giáo viên kiểm tra lại rồi mới lưu). */
  unitScoresAI(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    const key = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
    if (!key) fail_('Máy chủ chưa có khoá Gemini nên chưa đọc được ảnh. Cô dùng file Excel/CSV, hoặc thêm khoá GEMINI_API_KEY (xem HUONG-DAN.md).');
    const files = (Array.isArray(req.files) ? req.files : []).slice(0, 6).filter((f) => f && /^(image\/(jpeg|png|webp)|application\/pdf)$/.test(String(f.mime)) && /^[A-Za-z0-9+\/=]+$/.test(String(f.data || '')));
    if (!files.length) fail_('Chưa có ảnh hoặc PDF hợp lệ.');
    if (files.reduce((t, f) => t + f.data.length, 0) > 14000000) fail_('Tệp quá lớn, cô chụp ảnh nhỏ hơn hoặc tải ít trang hơn.');
    const names = rows_('acc').filter((x) => x.vai_tro === 'hs' && x.lop === c.ma_lop).map((x) => x.ho_ten);
    const prompt = 'You read a teacher\'s score sheet (photo, scan or PDF; handwriting possible; Vietnamese names) for an English class unit test.\n' +
      'Return the number of CORRECT answers for each student in 4 skills: tv = Từ vựng/Vocabulary, np = Ngữ pháp/Grammar, nghe = Nghe/Listening, doc = Đọc/Reading.\n' +
      'If the sheet shows totals (e.g. "/20", a "Tổng số câu"/"Max"/"Total" row or header), put them in max. If a score is written as "17/20", tv=17 and max.tv=20. If a skill is missing or blank for a student, use null. Do not invent numbers.\n' +
      'If only percentages are shown, set max to 100 and use the percentage.\n' +
      'Match each student to the closest name in this class list when possible and return that exact spelling in "name"; otherwise copy the name as written: ' + JSON.stringify(names);
    const num = { type: 'NUMBER', nullable: true };
    const schema = { type: 'OBJECT', properties: { max: { type: 'OBJECT', properties: { tv: num, np: num, nghe: num, doc: num } }, rows: { type: 'ARRAY', items: { type: 'OBJECT', properties: { name: { type: 'STRING' }, tv: num, np: num, nghe: num, doc: num }, required: ['name'] } }, note: { type: 'STRING' } }, required: ['rows'] };
    const parts = [{ text: prompt }].concat(files.map((f) => ({ inline_data: { mime_type: f.mime, data: f.data } })));
    const body = { contents: [{ role: 'user', parts: parts }], generationConfig: { temperature: 0, maxOutputTokens: 8192, responseMimeType: 'application/json', responseSchema: schema } };
    let res = null, lastErr = '';
    for (const m of geminiModels_(key)) {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', { method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { 'x-goog-api-key': key }, payload: JSON.stringify(body) });
      const code = r.getResponseCode();
      if (code === 200) { try { const j = JSON.parse(r.getContentText()); res = JSON.parse((((j.candidates || [])[0] || {}).content || { parts: [] }).parts.map((p) => p.text || '').join('')); break; } catch (e) { lastErr = 'AI trả lời không đúng dạng'; continue; } }
      lastErr = 'Gemini ' + code + ': ' + r.getContentText().slice(0, 160);
      if (code === 400 && !/not found|not supported/i.test(r.getContentText())) break;
    }
    if (!res) fail_('Chưa đọc được bảng điểm (' + lastErr + '). Cô thử lại hoặc dùng file Excel.');
    const n = (v) => (v == null || v === '' || isNaN(+v) ? '' : Math.round(+v * 10) / 10);
    const mx = res.max || {};
    return { max: { tv: n(mx.tv), np: n(mx.np), nghe: n(mx.nghe), doc: n(mx.doc) }, rows: (res.rows || []).slice(0, 80).map((r) => ({ name: clean_(r.name, 80), tv: n(r.tv), np: n(r.np), nghe: n(r.nghe), doc: n(r.doc) })), note: clean_(res.note, 300) };
  },

  dash(req) {
    const a = auth_(req, ['gv', 'ql', 'cv']);
    const accs = rows_('acc');
    const classes = rows_('cls').filter((c) => a.vai_tro === 'ql' || a.vai_tro === 'cv' || c.gv === a.ma);
    const ids = {}; classes.forEach((c) => (ids[c.ma_lop] = 1));
    const prog = {}; rows_('prog').forEach((p) => (prog[p.ma] = p));
    const bonus = bonusByStudent_();
    const teachers = {}; accs.filter((x) => x.vai_tro !== 'hs').forEach((t) => (teachers[t.ma] = t.ho_ten));
    const students = accs.filter((s) => s.vai_tro === 'hs' && ids[s.lop]).map((s) => {
      const p = prog[s.ma];
      let snap = null; try { snap = p && p.du_lieu ? JSON.parse(p.du_lieu) : null; } catch (e) {}
      return { code: s.ma, name: s.ho_ten, avatar: s.avatar || '', cls: s.lop, activated: !!s.kich_hoat, last_login: str_(s.lan_cuoi), synced: p ? str_(p.cap_nhat) : '', snap: snap, bonus: bonus[s.ma] || [] };
    });
    const out = { classes: classes.map((c) => Object.assign(cls_(c), { teacher_name: teachers[c.gv] || '' })), students: students };
    out.points = rows_('pts').filter((x) => ids[x.lop]).map(ptOut_);
    if (a.vai_tro === 'ql') {
      out.teachers = accs.filter((t) => t.vai_tro === 'gv').map((t) => ({ code: t.ma, name: t.ho_ten, activated: !!t.kich_hoat, last_login: str_(t.lan_cuoi), classes: rows_('cls').filter((c) => c.gv === t.ma).length }));
      out.advisors = accs.filter((t) => t.vai_tro === 'cv').map((t) => ({ code: t.ma, name: t.ho_ten, activated: !!t.kich_hoat, last_login: str_(t.lan_cuoi) }));
      out.me_code = a.ma;
    }
    return out;
  },

  createClass(req) {
    const a = auth_(req, ['gv', 'ql']);
    const name = clean_(req.name, 40);
    if (!name) fail_('Nhập tên lớp.');
    if (!COURSES[req.course]) fail_('Chọn khoá học.');
    let gv = a.ma;
    if (a.vai_tro === 'ql' && req.teacher) {
      const t = findAcc_(req.teacher);
      if (!t || t.vai_tro === 'hs') fail_('Không tìm thấy giáo viên.');
      gv = t.ma;
    }
    const c = { ma_lop: 'L' + Date.now().toString(36).toUpperCase() + rand_(2), ten_lop: name, khoa: req.course, gv: gv, khai_giang: date_(req.start), ngay_hoc: days_(req.days), tao_luc: now_() };
    writeRow_('cls', c);
    return { cls: cls_(c) };
  },

  updateClass(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    if (req.name != null) { const n = clean_(req.name, 40); if (n) c.ten_lop = n; }
    if (req.start != null) c.khai_giang = date_(req.start);
    if (req.days != null) c.ngay_hoc = days_(req.days);
    if (req.auto != null) c.tu_dong = req.auto ? (c.tu_dong || now_().slice(0, 10)) : '';
    if (req.plan != null) c.ke_hoach = JSON.stringify(plan_(req.plan));
    if (req.hwStars != null) { const n = Math.round(+req.hwStars) || 0; c.sao_btvn = n >= 1 && n <= 10 ? String(n) : ''; }
    if (a.vai_tro === 'ql' && req.teacher) { const t = findAcc_(req.teacher); if (t && t.vai_tro !== 'hs') c.gv = t.ma; }
    writeRow_('cls', c);
    return { cls: cls_(c) };
  },

  deleteClass(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    if (rows_('acc').some((s) => s.vai_tro === 'hs' && s.lop === c.ma_lop)) fail_('Lớp còn học sinh. Xoá học sinh trước khi xoá lớp.');
    sheet_('cls').deleteRow(c._row);
    return {};
  },

  /** Thêm học sinh (mỗi tên 1 mã). */
  addStudents(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    const names = (req.names || []).map((n) => clean_(n, 60)).filter(Boolean);
    if (!names.length) fail_('Nhập ít nhất 1 tên học sinh.');
    if (names.length > 60) fail_('Mỗi lần thêm tối đa 60 học sinh.');
    const accs = rows_('acc');
    const used = {}; accs.forEach((x) => (used[x.ma] = 1));
    let n = accs.filter((s) => s.vai_tro === 'hs' && s.lop === c.ma_lop).length;
    const short = (String(c.ten_lop).toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/Đ/g, 'D').replace(/[^A-Z0-9]/g, '').replace(/^(FOUNDATION|BRIDGEUP|BRIDGE|KICKOFF|BOOST|PILOT|LOP)/, '') || 'L').slice(-5);
    const created = [];
    const sh = sheet_('acc'), head = SHEETS.acc[1], rows = [];
    names.forEach((name) => {
      n++;
      let code;
      do { code = COURSES[c.khoa] + '-' + short + '-' + String(n).padStart(2, '0') + '-' + rand_(3); } while (used[code]);
      used[code] = 1;
      const s = { ma: code, vai_tro: 'hs', ho_ten: name, lop: c.ma_lop, nguoi_tao: a.ma, salt: '', hash: '', kich_hoat: '', tao_luc: now_(), lan_cuoi: '' };
      rows.push(head.map((h) => s[h]));
      created.push({ code: code, name: name });
    });
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, head.length).setNumberFormat('@').setValues(rows);
    return { created: created };
  },

  renameStudent(req) {
    const a = auth_(req, ['gv', 'ql']);
    const s = ownStudent_(a, req.code);
    const n = clean_(req.name, 60); if (!n) fail_('Nhập tên.');
    s.ho_ten = n; writeRow_('acc', s);
    return {};
  },

  /** Cấp lại: xoá mật khẩu, học sinh/giáo viên kích hoạt lại bằng mã cũ. */
  resetAccount(req) {
    const a = auth_(req, ['gv', 'ql']);
    const t = findAcc_(req.code);
    if (!t) fail_('Không tìm thấy mã.');
    if (t.vai_tro === 'hs') ownStudent_(a, t.ma);
    else if (a.vai_tro !== 'ql' || t.vai_tro === 'ql') fail_('Không có quyền.');
    t.salt = ''; t.hash = ''; t.kich_hoat = '';
    writeRow_('acc', t);
    return {};
  },

  removeStudent(req) {
    const a = auth_(req, ['gv', 'ql']);
    const s = ownStudent_(a, req.code);
    const p = rows_('prog').find((r) => r.ma === s.ma);
    if (p) sheet_('prog').deleteRow(p._row);
    const bs = sheet_('bonus');
    rows_('bonus').filter((x) => x.ma === s.ma).reverse().forEach((x) => bs.deleteRow(x._row));
    sheet_('acc').deleteRow(s._row);
    return {};
  },

  /** Giáo viên thưởng sao cho một hoặc nhiều học sinh. */
  giveStars(req) {
    const a = auth_(req, ['gv', 'ql']);
    const n = Math.round(+req.stars);
    if (!(n >= 1 && n <= BONUS_MAX)) fail_('Số sao mỗi lần thưởng từ 1 đến ' + BONUS_MAX + '.');
    const why = clean_(req.reason, 80);
    const codes = (Array.isArray(req.codes) ? req.codes : []).map(norm_).filter(Boolean);
    if (!codes.length) fail_('Chọn ít nhất 1 học sinh.');
    if (codes.length > 60) fail_('Mỗi lần thưởng tối đa 60 học sinh.');
    const accs = {}; rows_('acc').forEach((x) => (accs[String(x.ma).toUpperCase()] = x));
    const mine = {}; rows_('cls').forEach((c) => { if (a.vai_tro === 'ql' || c.gv === a.ma) mine[c.ma_lop] = 1; });
    const sh = sheet_('bonus'), head = SHEETS.bonus[1], at = now_(), rows = [], given = [];
    const seen = {};
    codes.forEach((code, i) => {
      if (seen[code]) return; seen[code] = 1;
      const s = accs[code];
      if (!s || s.vai_tro !== 'hs' || !mine[s.lop]) fail_('Không tìm thấy học sinh ' + code + ' trong lớp của bạn.');
      const o = { id: 'T' + Date.now().toString(36).toUpperCase() + i.toString(36).toUpperCase() + rand_(3), ma: s.ma, ho_ten: s.ho_ten, lop: s.lop, so_sao: String(n), ly_do: why, nguoi_thuong: a.ma, luc: at };
      rows.push(head.map((h) => o[h]));
      given.push(bonusOut_(o, a.ho_ten));
    });
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, head.length).setNumberFormat('@').setValues(rows);
    return { given: given };
  },

  /** Huỷ một lần thưởng sao (bấm nhầm). */
  removeBonus(req) {
    const a = auth_(req, ['gv', 'ql']);
    const b = rows_('bonus').find((x) => x.id === String(req.id || ''));
    if (!b) fail_('Không tìm thấy lần thưởng này.');
    if (a.vai_tro !== 'ql') ownClass_(a, b.lop);
    sheet_('bonus').deleteRow(b._row);
    return {};
  },

  /** Điểm danh: giáo viên/quản lý/cố vấn xem cả lớp; học sinh xem của mình. */
  attendance(req) {
    const a = auth_(req);
    const id = a.vai_tro === 'hs' ? a.lop : String(req.id || '');
    if (a.vai_tro !== 'hs') ownClass_(a, id);
    const list = rows_('att').filter((r) => r.lop === id && (a.vai_tro !== 'hs' || r.ma === a.ma));
    return { attendance: list.map((r) => ({ date: str_(r.ngay), code: r.ma, st: r.tt, note: r.ghi_chu || '' })) };
  },

  /** Lưu điểm danh một buổi: marks = { mã học sinh: 'co' | 'muon' | 'phep' | 'vang' | '' } */
  saveAttendance(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    const day = date_(req.date); if (!day) fail_('Ngày không hợp lệ.');
    const marks = req.marks || {}, notes = req.notes || {}, OK = { co: 1, muon: 1, phep: 1, vang: 1 };
    const accs = {}; rows_('acc').forEach((x) => { if (x.vai_tro === 'hs' && x.lop === c.ma_lop) accs[x.ma] = x; });
    const sh = sheet_('att'), head = SHEETS.att[1], cur = rows_('att').filter((r) => r.lop === c.ma_lop && str_(r.ngay) === day);
    const byMa = {}; cur.forEach((r) => (byMa[r.ma] = r));
    const del = [], add = [];
    Object.keys(marks).forEach((code) => {
      const s2 = accs[code]; if (!s2) return;
      const st = OK[marks[code]] ? marks[code] : '';
      const old = byMa[code];
      if (!st) { if (old) del.push(old._row); return; }
      if (old) { old.tt = st; old.ghi_chu = clean_(notes[code], 200); old.luc = now_(); writeRow_('att', old); }
      else add.push(head.map((h) => ({ id: 'D' + Date.now().toString(36).toUpperCase() + rand_(4), lop: c.ma_lop, ngay: day, ma: code, ho_ten: s2.ho_ten, tt: st, ghi_chu: clean_(notes[code], 200), luc: now_() })[h]));
    });
    del.sort((x, y) => y - x).forEach((r) => sh.deleteRow(r));
    if (add.length) sh.getRange(sh.getLastRow() + 1, 1, add.length, head.length).setNumberFormat('@').setValues(add);
    return { saved: Object.keys(marks).length };
  },

  /** Quản lý: tự kiểm tra máy chủ (Sheet, Drive, tải tệp). */
  selfTest(req) { auth_(req, ['ql']); return selfTest_(); },

  /** Quản lý: xem trạng thái khoá chấm phát âm (không trả về khoá). */
  speechStatus(req) {
    const a = auth_(req); if (a.vai_tro !== 'ql') fail_('Không có quyền.');
    const P = PropertiesService.getScriptProperties(), az = P.getProperty('AZURE_SPEECH_KEY'), gm = P.getProperty('GEMINI_API_KEY');
    return { azure: az ? '••••' + az.slice(-4) : '', region: P.getProperty('AZURE_SPEECH_REGION') || 'southeastasia', gemini: gm ? '••••' + gm.slice(-4) : '' };
  },
  /** Quản lý: lưu khoá Azure Speech / Gemini sau khi thử khoá thật. Để trống = giữ nguyên; "-" = xoá. */
  setSpeechKeys(req) {
    const a = auth_(req); if (a.vai_tro !== 'ql') fail_('Không có quyền.');
    const P = PropertiesService.getScriptProperties();
    const region = String(req.region || P.getProperty('AZURE_SPEECH_REGION') || 'southeastasia').trim().toLowerCase();
    if (!/^[a-z0-9]{3,30}$/.test(region)) fail_('Vùng (region) không hợp lệ, ví dụ: southeastasia.');
    let az = String(req.azure || '').trim(), gm = String(req.gemini || '').trim();
    // Khoá Google (AIza… hoặc dạng mới AQ.…) lỡ dán vào ô Azure → tự chuyển sang Gemini.
    if (/^(AIza|AQ\.)/.test(az) && !gm) { gm = az; az = ''; }
    if (az === '-') P.deleteProperty('AZURE_SPEECH_KEY');
    else if (az) {
      if (!/^[A-Za-z0-9]{20,100}$/.test(az)) fail_('Khoá Azure không đúng dạng (chép KEY 1 trong mục Keys and Endpoint).');
      const r = UrlFetchApp.fetch('https://' + region + '.api.cognitive.microsoft.com/sts/v1.0/issueToken', { method: 'post', muteHttpExceptions: true, headers: { 'Ocp-Apim-Subscription-Key': az }, payload: '' });
      if (r.getResponseCode() !== 200) fail_('Azure từ chối khoá này (mã ' + r.getResponseCode() + '). Kiểm tra lại KEY 1 và vùng "' + region + '" cho khớp với resource Speech.');
      P.setProperty('AZURE_SPEECH_KEY', az);
    }
    P.setProperty('AZURE_SPEECH_REGION', region);
    if (gm === '-') P.deleteProperty('GEMINI_API_KEY');
    else if (gm) {
      if (!/^[\w.\-]{20,250}$/.test(gm)) fail_('Khoá Gemini không đúng dạng.');
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', { muteHttpExceptions: true, headers: { 'x-goog-api-key': gm } });
      if (r.getResponseCode() !== 200) fail_('Google từ chối khoá Gemini này (mã ' + r.getResponseCode() + ').');
      P.setProperty('GEMINI_API_KEY', gm);
    }
    return ACTIONS.speechStatus(req);
  },

  /** Shadowing: AI (Gemini) chấm mức độ nhại + phát âm từng trang, so với audio mẫu trên Drive.
   *  req.items = [{n, text, ref: id audio mẫu Drive, data: WAV base64 (16 kHz mono)}], tối đa 14 trang / lần. */
  shadowScore(req) {
    const a = auth_(req);
    const P = PropertiesService.getScriptProperties();
    const az = P.getProperty('AZURE_SPEECH_KEY'), key = P.getProperty('GEMINI_API_KEY');
    if (!az && !key) fail_('Máy chủ chưa có khoá chấm phát âm (Azure hoặc Gemini). Điểm nhận dạng giọng nói trên máy vẫn được tính.');
    const items = (Array.isArray(req.items) ? req.items : []).slice(0, 14).map((it) => ({
      n: Math.floor(+it.n || 0), text: clean_(it.text, 400), ref: /^[\w-]{20,80}$/.test(String(it.ref || '')) ? String(it.ref) : '',
      data: String(it.data || ''),
    })).filter((it) => it.text && it.data && it.data.length < 2200000 && /^[A-Za-z0-9+\/=]+$/.test(it.data));
    if (!items.length) fail_('Chưa có bản ghi âm nào để chấm.');
    const cache = CacheService.getScriptCache(), day = now_().slice(0, 10), ck = 'shq:' + a.ma + ':' + day;
    const used = +(cache.get(ck) || 0), LIM = a.vai_tro === 'hs' ? 400 : 2000; // tính theo số câu (đoạn) được chấm
    if (used + items.length > LIM) fail_('Hôm nay em đã dùng hết ' + LIM + ' lượt chấm AI. Mai em chấm tiếp nhé – điểm nhận dạng trên máy vẫn dùng được.');
    cache.put(ck, String(used + items.length), 21600);
    const out = scoreShadow_(items);
    out.left = LIM - used - items.length;
    return out;
  },

  /** Giáo viên: AI chấm các bản ghi Shadowing học sinh đã nộp nhưng chưa có điểm (lấy file ghi âm trên Drive).
   *  Mỗi lần gọi chấm tối đa 6 đoạn; trả về số đoạn còn lại để trang web gọi tiếp. */
  regradeShadow(req) {
    const a = auth_(req, ['gv', 'ql', 'cv']);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x) fail_('Không tìm thấy bài tập.');
    ownClass_(a, x.lop);
    const r = aiQueue_((w) => w.bai === x.id, 6);
    if (r.cool) fail_('AI đang quá tải (gói miễn phí giới hạn lượt mỗi phút). Cô đợi khoảng 1 phút rồi bấm lại nhé.');
    return r;
  },
  /** Hàng chờ chấm AI: mọi trang đang mở (học sinh / thầy cô) thỉnh thoảng gọi để chấm dần các bản ghi đã nộp.
   *  Không giữ khoá chung khi đang chờ AI, nên không làm chậm người khác. */
  aiTick(req) {
    auth_(req);
    const cache = CacheService.getScriptCache();
    if (cache.get('aiNone') || cache.get('aiBusy')) return { done: 0, left: 0 };
    cache.put('aiBusy', '1', 60);
    try {
      const r = aiQueue_(() => true, 4);
      if (!r.left && !r.cool) cache.put('aiNone', '1', 900);
      return r;
    } catch (e) { return { done: 0, left: -1, err: String((e && (e.msg || e.message)) || e).slice(0, 160) }; }
    finally { cache.remove('aiBusy'); }
  },

  /** Kiểm tra phiên bản máy chủ. */
  ping() { return { version: 22 }; },

  /** Bài nghe Kho đề KET theo sách: trả từng đoạn file Drive (base64) để trang tự phát, không cho tua.
   *  Chỉ phát các mã có trong phong-thi/ket-sach/audio-ids.json trên GitHub. */
  kbAudio(req) {
    const who = auth_(req, ['hs', 'gv', 'ql', 'cv']);
    const id = String(req.id || '');
    if (!/^[\w-]{20,80}$/.test(id) || kbAudioIds_().indexOf(id) < 0) fail_('File nghe không có trong kho đề.');
    if (who.vai_tro === 'hs' && !CacheService.getScriptCache().get('kbl:' + who.ma + ':' + id)) fail_('Em bấm nút Nghe để bắt đầu lượt nghe.');
    const CH = 3 * 1024 * 1024, i = Math.max(0, parseInt(req.part, 10) || 0);
    const meta = JSON.parse(UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + id + '?fields=size,mimeType&supportsAllDrives=true', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } }).getContentText());
    const size = +meta.size, from = i * CH, to = Math.min(size, from + CH) - 1;
    if (from >= size) fail_('Hết file.');
    const r = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + id + '?alt=media&supportsAllDrives=true', { muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), Range: 'bytes=' + from + '-' + to } });
    if (r.getResponseCode() !== 206 && r.getResponseCode() !== 200) fail_('Không đọc được file nghe (' + r.getResponseCode() + ').');
    let b = r.getContent(); if (r.getResponseCode() === 200 && b.length > CH) b = b.slice(from, to + 1);
    return { size: size, mime: meta.mimeType || 'audio/mpeg', parts: Math.ceil(size / CH), part: i, data: Utilities.base64Encode(b) };
  },

  /** Chọn avatar cho tài khoản. */
  setAvatar(req) {
    const a = auth_(req);
    const av = String(req.avatar || '');
    // thầy cô xoá ảnh không phù hợp của học sinh trong lớp mình (avatar rỗng → quay về gấu trúc đỏ)
    if (req.code && a.vai_tro !== 'hs') {
      const st = rows_('acc').find((x) => x.ma === String(req.code) && x.vai_tro === 'hs'); if (!st) fail_('Không tìm thấy học sinh.');
      ownClass_(a, st.lop); if (av && !/^m\d{2}$/.test(av)) fail_('Avatar không hợp lệ.');
      st.avatar = av; writeRow_('acc', st); return { avatar: av };
    }
    const photo = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(av);
    if (!/^m\d{2}$/.test(av) && !photo) fail_('Avatar không hợp lệ.');
    if (photo && av.length > 45000) fail_('Ảnh quá lớn, em chọn ảnh khác nhé.');
    let cost = 0;
    if (a.vai_tro === 'hs') {
      if (av === String(a.avatar || '')) return Object.assign({ avatar: av }, avXp_(a));
      // lần chọn đầu tiên (đang dùng gấu mặc định) miễn phí; các lần đổi sau tốn AV_COST XP
      if (a.avatar) {
        cost = AV_COST; const w = avXp_(a);
        if (w.xpLeft < cost) fail_('Em cần ' + cost + ' XP để đổi ảnh đại diện, hiện em còn ' + w.xpLeft + ' XP. Em vào Phòng thi ảo làm thêm bài để kiếm XP nhé!');
        a.xp_doi = String((+a.xp_doi || 0) + cost);
      }
    }
    a.avatar = av; writeRow_('acc', a);
    return Object.assign({ avatar: av, cost: cost }, a.vai_tro === 'hs' ? avXp_(a) : {});
  },

  /** Cho điểm kiểu ClassDojo: +1 (tích cực) hoặc -1 (cần cố gắng) theo kỹ năng, cho 1 hoặc nhiều em. */
  givePoints(req) {
    const a = auth_(req, ['gv', 'ql']);
    const v = Math.round(+req.value);
    if (!(v >= -10 && v <= 10 && v !== 0)) fail_('Số sao mỗi lần từ 1 đến 10.');
    const skill = clean_(req.skill, 40);
    if (!skill) fail_('Chọn kỹ năng.');
    const codes = (Array.isArray(req.codes) ? req.codes : []).map(norm_).filter(Boolean);
    if (!codes.length) fail_('Chọn ít nhất 1 học sinh.');
    if (codes.length > 80) fail_('Tối đa 80 học sinh mỗi lần.');
    const accs = {}; rows_('acc').forEach((x) => (accs[String(x.ma).toUpperCase()] = x));
    const mine = {}; rows_('cls').forEach((c) => { if (a.vai_tro === 'ql' || c.gv === a.ma) mine[c.ma_lop] = 1; });
    const sh = sheet_('pts'), head = SHEETS.pts[1], at = now_(), rows = [], out = [], seen = {};
    codes.forEach((code, i) => {
      if (seen[code]) return; seen[code] = 1;
      const s = accs[code];
      if (!s || s.vai_tro !== 'hs' || !mine[s.lop]) fail_('Không tìm thấy học sinh ' + code + ' trong lớp của bạn.');
      const o = { id: 'P' + Date.now().toString(36).toUpperCase() + i.toString(36).toUpperCase() + rand_(3), ma: s.ma, ho_ten: s.ho_ten, lop: s.lop, ky_nang: skill, diem: String(v), nguoi_cham: a.ma, luc: at };
      rows.push(head.map((h) => o[h])); out.push(ptOut_(o));
    });
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, head.length).setNumberFormat('@').setValues(rows);
    return { points: out };
  },

  /** Huỷ điểm vừa cho (bấm nhầm). */
  undoPoints(req) {
    const a = auth_(req, ['gv', 'ql']);
    const ids = {}; (req.ids || []).forEach((x) => (ids[String(x)] = 1));
    const list = rows_('pts').filter((x) => ids[x.id]);
    if (!list.length) fail_('Không tìm thấy điểm cần huỷ.');
    list.forEach((x) => { if (a.vai_tro !== 'ql') ownClass_(a, x.lop); });
    const sh = sheet_('pts');
    list.sort((p, q) => q._row - p._row).forEach((x) => sh.deleteRow(x._row));
    return { removed: list.length };
  },

  /** Bảng tin lớp: giáo viên xem lớp mình, học sinh xem lớp của em. */
  stories(req) {
    const a = auth_(req);
    const id = a.vai_tro === 'hs' ? a.lop : String(req.id || '');
    if (a.vai_tro !== 'hs') ownClass_(a, id);
    const list = rows_('story').filter((x) => x.lop === id).reverse().slice(0, 40);
    return { stories: list.map((x) => ({ id: x.id, by: x.ten_nguoi_dang, text: x.noi_dung, img: x.anh || '', at: str_(x.luc) })) };
  },

  postStory(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    const text = String(req.text == null ? '' : req.text).replace(/[\u0000-\u0008\u000b-\u001f<>]/g, '').trim().slice(0, 2000);
    const img = String(req.img || '');
    if (img && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(img) || img.length > 48000)) fail_('Ảnh không hợp lệ hoặc quá lớn.');
    if (!text && !img) fail_('Nhập nội dung hoặc chọn ảnh.');
    const o = { id: 'B' + Date.now().toString(36).toUpperCase() + rand_(3), lop: c.ma_lop, nguoi_dang: a.ma, ten_nguoi_dang: a.ho_ten, noi_dung: text, anh: img, luc: now_() };
    writeRow_('story', o);
    return { story: { id: o.id, by: o.ten_nguoi_dang, text: o.noi_dung, img: o.anh, at: o.luc } };
  },

  deleteStory(req) {
    const a = auth_(req, ['gv', 'ql']);
    const x = rows_('story').find((r) => r.id === String(req.sid || ''));
    if (!x) fail_('Không tìm thấy bài đăng.');
    if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    sheet_('story').deleteRow(x._row);
    return {};
  },

  /** Bài tập giao theo ngày. Học sinh: lớp của em + bài em đã nộp. Giáo viên: một lớp + bài nộp của cả lớp. */
  assignments(req) {
    const a = auth_(req);
    const id = a.vai_tro === 'hs' ? a.lop : String(req.id || '');
    if (a.vai_tro !== 'hs') ownClass_(a, id);
    const nowS = now_();
    // học sinh chỉ thấy bài đã đến giờ giao (bài hẹn giờ)
    const list = rows_('asg').filter((x) => x.lop === id && (a.vai_tro !== 'hs' || !gio_(x.gio) || rel_(x) <= nowS)).map(asgOut_);
    const subs = rows_('sub').filter((x) => x.lop === id && (a.vai_tro !== 'hs' || x.ma === a.ma)).map(subOut_);
    const web = rows_('web').filter((x) => x.lop === id && (a.vai_tro !== 'hs' || x.ma === a.ma)).map(webOut_);
    return { assignments: list, submissions: subs, web: web };
  },

  createAssignment(req) {
    const a = auth_(req, ['gv', 'ql']);
    const c = ownClass_(a, req.id);
    const title = clean_(req.title, 120);
    const link = String(req.link || '').trim().slice(0, 500);
    if (link && !/^https?:\/\/[^\s<>"]+$/.test(link)) fail_('Link phải bắt đầu bằng http:// hoặc https://');
    if (!title && !link) fail_('Nhập tên bài hoặc link bài tập.');
    const day = date_(req.date);
    if (!day) fail_('Chọn ngày.');
    const due = date_(req.due) || day;
    const guide = guide_(req.guide, c.ma_lop);
    const o = { id: 'A' + Date.now().toString(36).toUpperCase() + rand_(3), lop: c.ma_lop, tieu_de: title, link: link, ngay: day, han: due < day ? day : due, ghi_chu: cleanML_(req.note, 500), nguoi_giao: a.ma, luc: now_(), kieu: kinds_(req.types), khoa: req.lock ? '1' : '', che_do: mode_(req.mode), anh_hd: guide.length ? JSON.stringify(guide) : '', gio: gioIn_(req.time) };
    writeRow_('asg', o);
    return { assignment: asgOut_(o) };
  },

  /** Giáo viên sửa bài đã giao: tên, link, hướng dẫn, dạng nộp, ngày giao, hạn nộp. */
  updateAssignment(req) {
    const a = auth_(req, ['gv', 'ql']);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x) fail_('Không tìm thấy bài tập.');
    if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    const title = clean_(req.title, 120);
    const link = String(req.link || '').trim().slice(0, 500);
    if (link && !/^https?:\/\/[^\s<>"]+$/.test(link)) fail_('Link phải bắt đầu bằng http:// hoặc https://');
    if (!title && !link) fail_('Nhập tên bài hoặc link bài tập.');
    const day = date_(req.date);
    if (!day) fail_('Chọn ngày giao.');
    const due = date_(req.due) || day;
    Object.assign(x, { tieu_de: title, link: link, ngay: day, han: due < day ? day : due, ghi_chu: cleanML_(req.note, 500), kieu: kinds_(req.types) });
    if (req.time != null) x.gio = gioIn_(req.time);
    if (req.guide != null) { const g = guide_(req.guide, x.lop), keep = {}; g.forEach((f) => (keep[f.id] = 1)); trashFiles_(x.anh_hd, keep); x.anh_hd = g.length ? JSON.stringify(g) : ''; }
    if (req.mode != null) x.che_do = mode_(req.mode);
    if (req.lock != null) x.khoa = req.lock ? '1' : '';
    writeRow_('asg', x);
    return { assignment: asgOut_(x) };
  },

  /** Khoá / mở quyền làm một bài đã giao (bài trong Phòng thi chỉ làm được khi đang mở). */
  lockAssignment(req) {
    const a = auth_(req, ['gv', 'ql']);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x) fail_('Không tìm thấy bài tập.');
    if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    x.khoa = req.lock ? '1' : '';
    writeRow_('asg', x);
    return { assignment: asgOut_(x) };
  },

  deleteAssignment(req) {
    const a = auth_(req, ['gv', 'ql']);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x) fail_('Không tìm thấy bài tập.');
    if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    const sh = sheet_('sub');
    rows_('sub').filter((r) => r.bai === x.id).sort((p, q) => q._row - p._row).forEach((r) => { trashFiles_(r.tep); sh.deleteRow(r._row); });
    const shw = sheet_('web');
    rows_('web').filter((r) => r.bai === x.id).sort((p, q) => q._row - p._row).forEach((r) => shw.deleteRow(r._row));
    trashFiles_(x.anh_hd);
    sheet_('asg').deleteRow(x._row);
    return {};
  },

  /** Học sinh nộp bài: nhiều ảnh / video / ghi âm (đã tải lên Drive bằng upStart + upChunk), bài viết, ghi chú. Nộp lại sẽ thay bài cũ. */
  submit(req) {
    const a = auth_(req, ['hs']);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x || x.lop !== a.lop) fail_('Không tìm thấy bài tập trong lớp của em.');
    const img = String(req.img || '');
    if (img && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(img) || img.length > 48000)) fail_('Ảnh không hợp lệ hoặc quá lớn.');
    const prefix = a.lop + '_' + a.ma + '_' + x.id + '_';
    const files = (Array.isArray(req.files) ? req.files : []).slice(0, 15).map((f) => {
      const id = String((f && f.id) || '');
      if (!/^[\w-]{10,}$/.test(id)) fail_('Tệp không hợp lệ.');
      let name = '';
      try { name = DriveApp.getFileById(id).getName(); } catch (e) { fail_('Không tìm thấy tệp đã tải lên.'); }
      if (name.indexOf(prefix) !== 0) fail_('Tệp không thuộc bài của em.');
      return { id: id, type: /^(image|video|audio)$/.test(f.type) ? f.type : 'image', mime: String(f.mime || '').slice(0, 60), name: clean_(f.name, 80) };
    });
    // Bài làm trên web: phải làm đủ tất cả các phần mới được nộp
    const wr = rows_('web').filter((r) => r.bai === x.id && r.ma === a.ma);
    const need = wr.length ? Math.max(1, ...wr.map((r) => +r.so_phan || 1)) : 0;
    if (wr.length && wr.length < need) fail_('Em mới làm ' + wr.length + '/' + need + ' phần. Em làm đủ tất cả các phần rồi mới nộp bài được nhé.');
    if (!wr.length && /\/(phong-thi|bai-tap\/(luyen-nghe|luyen-doc|workbook))\//.test(String(x.link || '')) && !(Array.isArray(req.files) && req.files.length) && !String(req.text || '').trim() && !img) fail_('Em chưa làm bài trên web. Em làm đủ tất cả các phần rồi mới nộp bài được nhé.');
    const old = rows_('sub').find((r) => r.bai === x.id && r.ma === a.ma);
    if (old) { const keep = {}; files.forEach((f) => (keep[f.id] = 1)); trashFiles_(old.tep, keep); }
    // giờ nộp lần đầu (để biết đúng hạn / muộn); bài bị trả lại thì tính lại từ lần nộp mới
    const first = old && !old.tra_lai ? (old.nop_dau || old.luc) : now_();
    const o = Object.assign(old || { id: 'N' + Date.now().toString(36).toUpperCase() + rand_(3) }, { nop_dau: first, bai: x.id, ma: a.ma, ho_ten: a.ho_ten, lop: a.lop, anh: img || (old && req.keepImg ? old.anh : ''), ghi_chu: clean_(req.note, 300), luc: now_(), tep: files.length ? JSON.stringify(files) : '', bai_viet: String(req.text == null ? '' : req.text).replace(/[\u0000-\u0008\u000b-\u001f<>]/g, '').slice(0, 3000), tra_lai: '', tra_luc: '' });
    const wasRet = !!(old && old.tra_lai);
    writeRow_('sub', o);
    let bonus = 0;
    if (!old || wasRet) bonus = autoHwStar_(a, x);
    return { submission: subOut_(o), stars: bonus };
  },

  unsubmit(req) {
    const a = auth_(req, ['hs']);
    const old = rows_('sub').find((r) => r.bai === String(req.aid || '') && r.ma === a.ma);
    if (old) {
      trashFiles_(old.tep); sheet_('sub').deleteRow(old._row);
      const pid = 'AUTO-' + old.bai + '-' + a.ma, p = rows_('pts').find((r) => r.id === pid);
      if (p) sheet_('pts').deleteRow(p._row);
    }
    return {};
  },

  /** Bắt đầu tải một tệp lên Google Drive (tải từng phần để nộp được video lớn). */
  upStart(req) {
    const a = auth_(req, ['hs', 'gv', 'ql']);
    let pre;
    if (a.vai_tro === 'hs') {
      const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
      if (!x || x.lop !== a.lop) fail_('Không tìm thấy bài tập trong lớp của em.');
      pre = a.lop + '_' + a.ma + '_' + x.id + '_';
    } else {
      const c = ownClass_(a, req.cls);
      pre = 'GV_' + c.ma_lop + '_' + a.ma + '_';
    }
    const mime = String(req.mime || '').split(';')[0].toLowerCase();
    const kind = (mime.match(/^(image|video|audio)\//) || [])[1];
    if (!kind) fail_('Chỉ nộp được ảnh, video hoặc ghi âm.');
    if (a.vai_tro !== 'hs' && kind !== 'image') fail_('Ảnh hướng dẫn chỉ nhận tệp ảnh.');
    const size = Math.floor(+req.size || 0), MAX = { image: 15, audio: 40, video: 150 };
    if (!(size > 0)) fail_('Tệp rỗng.');
    if (size > MAX[kind] * 1048576) fail_('Tệp quá lớn (tối đa ' + MAX[kind] + ' MB). Em quay ngắn hơn hoặc chọn chất lượng thấp hơn nhé.');
    const name = pre + Date.now() + '_' + clean_(req.name || kind, 60).replace(/[\/\\]/g, '-');
    const r = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,mimeType,size', {
      method: 'post', contentType: 'application/json; charset=UTF-8', muteHttpExceptions: true, followRedirects: false,
      headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': mime, 'X-Upload-Content-Length': String(size) },
      payload: JSON.stringify({ name: name, mimeType: mime, parents: [uploadFolder_()] }),
    });
    const h = r.getAllHeaders(), loc = h.Location || h.location;
    if (!loc) fail_('Không mở được phiên tải lên Drive (' + r.getResponseCode() + ').');
    const uid = 'U' + Utilities.getUuid().replace(/-/g, '');
    CacheService.getScriptCache().put('up:' + uid, JSON.stringify({ loc: loc, size: size, ma: a.ma, kind: kind, mime: mime, name: clean_(req.name || kind, 80) }), 21600);
    return { uid: uid, chunk: 2621440 };
  },

  /** Gửi một phần của tệp. Phần cuối trả về thông tin tệp đã lưu. */
  upChunk(req) {
    const a = auth_(req, ['hs', 'gv', 'ql']);
    const raw = CacheService.getScriptCache().get('up:' + String(req.uid || ''));
    if (!raw) fail_('Phiên tải lên đã hết hạn, em thử lại nhé.');
    const u = JSON.parse(raw);
    if (u.ma !== a.ma) fail_('Không có quyền.');
    const bytes = Utilities.base64Decode(String(req.data || ''));
    const start = Math.floor(+req.start || 0), end = start + bytes.length - 1;
    if (!bytes.length || end >= u.size) fail_('Dữ liệu tải lên không hợp lệ.');
    const r = UrlFetchApp.fetch(u.loc, { method: 'put', contentType: 'application/octet-stream', payload: bytes, muteHttpExceptions: true, followRedirects: false, headers: { 'Content-Range': 'bytes ' + start + '-' + end + '/' + u.size } });
    const code = r.getResponseCode();
    if (code === 308) return { done: false, next: end + 1 };
    if (code !== 200 && code !== 201) fail_('Tải lên Drive bị lỗi (' + code + '), em thử lại nhé.');
    const meta = JSON.parse(r.getContentText());
    try { DriveApp.getFileById(meta.id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
    CacheService.getScriptCache().remove('up:' + req.uid);
    return { done: true, file: { id: meta.id, type: u.kind, mime: u.mime, name: u.name } };
  },

  /** Học sinh làm bài trên web (Phòng thi ảo, Kho đề KET/PET): lưu kết quả từng phần + từng câu trả lời vào bài thầy cô giao.
   *  Mỗi phần (trạm / phần đề) 1 dòng; làm lại thì ghi đè lần mới nhất, giữ điểm cao nhất và số lần làm. */
  webResult(req) {
    const a = auth_(req, ['hs']);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x || x.lop !== a.lop) fail_('Không tìm thấy bài tập trong lớp của em.');
    const key = clean_(req.key, 80) || 'all';
    const pct = Math.max(0, Math.min(100, Math.round(+req.pct || 0)));
    const log = (Array.isArray(req.log) ? req.log : []).slice(0, 120).map((q) => ({
      q: clean_(q && q.q, 300), a: String((q && q.a) == null ? '' : q.a).replace(/[\u0000-\u0008\u000b-\u001f<>]/g, '').slice(0, 1500),
      k: clean_(q && q.k, 300), ok: q && q.ok === true ? 1 : q && q.ok === false ? 0 : null, t: q && q.t ? clean_(q.t, 20) : undefined,
      au: q && /^[\w-]{20,80}$/.test(String(q.au || '')) ? String(q.au) : undefined, x: q && q.x ? clean_(q.x, 700) : undefined,
    }));
    let det = JSON.stringify(log);
    while (det.length > 45000 && log.length) { log.pop(); det = JSON.stringify(log); }
    const old = rows_('web').find((r) => r.bai === x.id && r.ma === a.ma && r.phan === key);
    if (!req._kb && /(^|\/)phong-thi\/ket-sach\//.test(String(x.link || ''))) fail_('Đề KET theo sách do máy chủ chấm, em tải lại trang rồi nộp lại nhé.');
    // Đề thi (Luyện đề KET, Kho đề KET theo sách): chỉ tính lần làm đầu tiên. Muốn làm lại, giáo viên bấm "Cho làm lại" (webReset).
    if (old && once_(x)) fail_('Em đã nộp phần này rồi (lần đầu được ' + (+old.diem || 0) + '%). Lần làm lại không được tính điểm. Muốn làm lại, em xin thầy cô mở lại bài nhé.');
    const o = Object.assign(old || { id: 'W' + Date.now().toString(36).toUpperCase() + rand_(3), lan: 0, cao_nhat: 0 }, {
      bai: x.id, ma: a.ma, ho_ten: a.ho_ten, lop: a.lop, phan: key, tieu_de: clean_(req.title, 120), diem: pct,
      dung: Math.max(0, Math.floor(+req.ok || 0)), tong: Math.max(0, Math.floor(+req.n || 0)), so_phan: Math.max(1, Math.min(200, Math.floor(+req.of || 1))),
      lan: (+(old && old.lan) || 0) + 1, cao_nhat: Math.max(pct, +(old && old.cao_nhat) || 0), luc: now_(), luc_dau: old ? (old.luc_dau || old.luc) : now_(), chi_tiet: det,
    });
    shadowVolume_(o); // Shadowing chấm khối lượng: đoạn nào có ghi âm là tính đã đọc
    writeRow_('web', o);
    const mine = rows_('web').filter((r) => r.bai === x.id && r.ma === a.ma).map(webOut_);
    const sub = rows_('sub').find((r) => r.bai === x.id && r.ma === a.ma);
    return { web: mine, submitted: !!sub, assignment: asgOut_(x) };
  },

  /* ===== Kho đề KET theo sách: máy chủ giữ đáp án và chấm điểm (đáp án KHÔNG có trong website công khai) ===== */
  /** Giáo viên lấy đáp án 1 đề (xem thử / chữa bài). */
  kbKey(req) {
    auth_(req, ['gv', 'ql', 'cv']);
    return { key: kbKeys_(String(req.id || '')) };
  },
  /** Học sinh mở 1 phần đề được giao: trả trạng thái (đã nộp chưa), giờ bắt đầu (Kiểm tra), số lần đã nghe. */
  kbStart(req) {
    const a = auth_(req, ['hs']);
    const k = kbAsg_(a, req), x = k.x, sk = k.sk, mode = k.mode;
    const done = rows_('web').find((r) => r.bai === x.id && r.ma === a.ma && r.phan === sk);
    const mine = rows_('kbx').filter((r) => r.bai === x.id && r.ma === a.ma && r.de === k.id);
    const listens = {}; mine.filter((r) => r.loai === 'listen').forEach((r) => (listens[r.khoa] = +r.so || 0));
    if (done) return { done: { pct: +done.diem || 0, ok: +done.dung || 0, n: +done.tong || 0, at: str_(done.luc) }, listens: listens, max: kbMax_(x, mode) };
    let start = null;
    if (mode === 'test') {
      let r = mine.find((y) => y.loai === 'start' && y.phan === sk);
      if (!r) { r = { id: 'K' + Date.now().toString(36).toUpperCase() + rand_(3), bai: x.id, ma: a.ma, de: k.id, phan: sk, loai: 'start', khoa: 'test', so: Date.now(), luc: now_() }; writeRow_('kbx', r); }
      start = +r.so;
    }
    return { start: start, now: Date.now(), limit: kbLimit_(k.id, sk), listens: listens, max: kbMax_(x, mode) };
  },
  /** Học sinh bấm Nghe: máy chủ đếm lượt (Kiểm tra 2, Luyện tập 3; tính chung mọi chế độ) rồi mới cho tải file. */
  kbListen(req) {
    const a = auth_(req, ['hs']);
    const k = kbAsg_(a, req), x = k.x, aud = String(req.audio || '');
    if (k.sk !== 'l' || kbAudioIds_().indexOf(aud) < 0) fail_('File nghe không có trong đề.');
    if (rows_('web').find((r) => r.bai === x.id && r.ma === a.ma && r.phan === 'l')) fail_('Em đã nộp phần Listening này rồi.');
    const max = kbMax_(x, k.mode);
    let r = rows_('kbx').find((y) => y.bai === x.id && y.ma === a.ma && y.de === k.id && y.loai === 'listen' && y.khoa === aud);
    if (r && +r.so >= max) fail_('Em đã hết ' + max + ' lượt nghe file này.');
    r = Object.assign(r || { id: 'K' + Date.now().toString(36).toUpperCase() + rand_(3), bai: x.id, ma: a.ma, de: k.id, phan: 'l', loai: 'listen', khoa: aud, so: 0 }, { luc: now_() });
    r.so = (+r.so || 0) + 1; writeRow_('kbx', r);
    CacheService.getScriptCache().put('kbl:' + a.ma + ':' + aud, '1', 3 * 3600);
    return { used: r.so, max: max };
  },
  /** Học sinh nộp bài: máy chủ chấm theo đáp án riêng, lưu vào bài được giao (chỉ lần đầu). Không trả đáp án. */
  kbSubmit(req) {
    const a = auth_(req, ['hs']);
    const k = kbAsg_(a, req), x = k.x, sk = k.sk, mode = k.mode;
    if (rows_('web').find((r) => r.bai === x.id && r.ma === a.ma && r.phan === sk)) fail_('Em đã nộp phần này rồi. Muốn làm lại, em xin thầy cô mở lại bài nhé.');
    const key = kbKeys_(k.id), groups = key[sk] || [], ans = req.ans && typeof req.ans === 'object' ? req.ans : {}, w = req.w && typeof req.w === 'object' ? req.w : {};
    let late = '';
    if (mode === 'test') {
      const st = rows_('kbx').find((y) => y.bai === x.id && y.ma === a.ma && y.de === k.id && y.loai === 'start' && y.phan === sk);
      if (!st) fail_('Em mở lại đề rồi làm bài nhé.');
      const over = Math.floor((Date.now() - +st.so) / 60000) - kbLimit_(k.id, sk);
      if (over > 2) late = ' · nộp quá giờ ' + over + ' phút';
    }
    const log = []; let ok = 0, n = 0;
    groups.forEach((g) => g.answers.forEach((ak, i) => {
      const q = g.from + i, v = String(ans[q] == null ? '' : ans[q]).slice(0, 200);
      const r = v !== '' && (Array.isArray(ak) ? ak.some((y) => kbNorm_(y) === kbNorm_(v) || (g.answers.length !== 10 && kbCore_(y) === kbCore_(v))) : v === ak);
      n++; if (r) ok++;
      log.push({ q: 'Câu ' + q + ' · ' + g.label, a: v, k: g.show ? g.show[i] : Array.isArray(ak) ? ak.slice(0, 4).join(' / ') : ak, ok: r });
    }));
    if (sk === 'rw') (key.write || []).forEach((W) => log.push({ q: 'Câu ' + W.n + ' · ' + W.label, a: String(w[W.n] || '').slice(0, 1500), k: '', ok: null }));
    const pct = n ? Math.round(ok / n * 100) : 0;
    const out = ACTIONS.webResult(Object.assign({}, req, { aid: x.id, key: sk, title: clean_(req.title, 90) + (mode === 'test' ? ' · kiểm tra' : ' · luyện tập') + late, pct: pct, ok: ok, n: n, of: k.one ? 1 : Math.max(1, Math.min(3, +req.of || 1)), log: log, _kb: 1 }));
    return { pct: pct, ok: ok, n: n, web: out.web, submitted: out.submitted };
  },

  /** Giáo viên cho 1 học sinh làm lại phần làm trên web của 1 bài (xoá kết quả web của em đó; key để trống = mọi phần). */
  webReset(req) {
    const a = auth_(req, ['gv', 'ql']);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x) fail_('Không tìm thấy bài tập.');
    if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    const code = String(req.code || ''), key = String(req.key || '');
    if (!code) fail_('Thiếu mã học sinh.');
    const sh = sheet_('web'); let n = 0;
    rows_('web').filter((r) => r.bai === x.id && r.ma === code && (!key || r.phan === key)).sort((p, q) => q._row - p._row).forEach((r) => { sh.deleteRow(r._row); n++; });
    const shk = sheet_('kbx'); // đề KET theo sách: xoá cả giờ bắt đầu và số lần nghe để em làm lại từ đầu
    rows_('kbx').filter((r) => r.bai === x.id && r.ma === code && (!key || r.phan === key)).sort((p, q) => q._row - p._row).forEach((r) => shk.deleteRow(r._row));
    return { removed: n };
  },

  /** Xem chi tiết từng câu trả lời của một học sinh trong một bài (giáo viên lớp đó, hoặc chính học sinh đó). */
  webDetail(req) {
    const a = auth_(req);
    const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
    if (!x) fail_('Không tìm thấy bài tập.');
    const code = a.vai_tro === 'hs' ? a.ma : String(req.code || '');
    if (a.vai_tro === 'hs') { if (x.lop !== a.lop) fail_('Không có quyền.'); }
    else if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    const all = a.vai_tro !== 'hs' && code === '*'; // giáo viên: cả lớp (phân tích câu sai nhiều)
    const hide = a.vai_tro === 'hs' && once_(x) && Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd') <= (str_(x.han) || str_(x.ngay));
    const list = rows_('web').filter((r) => r.bai === x.id && (all || r.ma === code)).map((r) => {
      const o = webOut_(r); try { o.log = r.chi_tiet ? JSON.parse(r.chi_tiet) : []; } catch (e) { o.log = []; }
      if (hide) o.log = o.log.map((q) => Object.assign({}, q, { k: '' })); // học sinh: chưa hết hạn thì chưa xem đáp án (tránh chép cho bạn)
      return o; });
    return { web: list };
  },

  /** Giáo viên chấm bài nộp: điểm + nhận xét. */
  grade(req) {
    const a = auth_(req, ['gv', 'ql', 'cv']);
    const x = rows_('sub').find((r) => r.id === String(req.sid || ''));
    if (!x) fail_('Không tìm thấy bài nộp.');
    if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    x.diem = clean_(req.score, 20); x.nhan_xet = cleanML_(req.comment, 2000); x.cham_luc = (x.diem || x.nhan_xet) ? now_() : '';
    writeRow_('sub', x);
    return { submission: subOut_(x) };
  },

  /** Trả bài: học sinh nộp chưa đúng dạng bài yêu cầu → bài quay lại mục "Cần làm", em sửa rồi nộp lại. undo = huỷ trả bài. */
  returnSub(req) {
    const a = auth_(req, ['gv', 'ql', 'cv']);
    const x = rows_('sub').find((r) => r.id === String(req.sid || ''));
    if (!x) fail_('Không tìm thấy bài nộp.');
    if (a.vai_tro !== 'ql') ownClass_(a, x.lop);
    if (req.undo) { x.tra_lai = ''; x.tra_luc = ''; }
    else {
      x.tra_lai = clean_(req.reason, 300) || 'Bài chưa đúng dạng bài thầy cô yêu cầu. Em làm lại và nộp lại nhé.';
      x.tra_luc = now_();
      // bỏ sao tự động "nộp BTVN đúng hạn" của lần nộp này; nộp lại đúng hạn sẽ được cộng lại
      const p = rows_('pts').find((r) => r.id === 'AUTO-' + x.bai + '-' + x.ma);
      if (p) sheet_('pts').deleteRow(p._row);
    }
    writeRow_('sub', x);
    return { submission: subOut_(x) };
  },

  /** Xem ảnh bài nộp. */
  submissionImg(req) {
    const a = auth_(req);
    const x = rows_('sub').find((r) => r.id === String(req.sid || ''));
    if (!x) fail_('Không tìm thấy bài nộp.');
    if (a.vai_tro === 'hs') { if (x.ma !== a.ma) fail_('Không có quyền.'); }
    else ownClass_(a, x.lop);
    return { img: x.anh || '' };
  },

  /** Quản lý tạo mã giáo viên (role gv) hoặc cố vấn học tập (role cv: xem + nhận xét mọi lớp). */
  createTeacher(req) {
    const a = auth_(req, ['ql']);
    const role = req.role === 'cv' ? 'cv' : 'gv';
    const name = clean_(req.name, 60);
    if (!name) fail_(role === 'cv' ? 'Nhập tên cố vấn.' : 'Nhập tên giáo viên.');
    const used = {}; rows_('acc').forEach((x) => (used[x.ma] = 1));
    let code; do { code = (role === 'cv' ? 'CV-' : 'GV-') + rand_(5); } while (used[code]);
    writeRow_('acc', { ma: code, vai_tro: role, ho_ten: name, lop: '', nguoi_tao: a.ma, salt: '', hash: '', kich_hoat: '', tao_luc: now_(), lan_cuoi: '' });
    return { code: code, name: name };
  },

  renameTeacher(req) {
    auth_(req, ['ql']);
    const t = findAcc_(req.code);
    if (!t || (t.vai_tro !== 'gv' && t.vai_tro !== 'cv')) fail_('Không tìm thấy tài khoản.');
    const n = clean_(req.name, 60); if (!n) fail_('Nhập tên.');
    t.ho_ten = n; writeRow_('acc', t);
    return {};
  },

  removeTeacher(req) {
    auth_(req, ['ql']);
    const t = findAcc_(req.code);
    if (!t || (t.vai_tro !== 'gv' && t.vai_tro !== 'cv')) fail_('Không tìm thấy tài khoản.');
    if (rows_('cls').some((c) => c.gv === t.ma)) fail_('Giáo viên còn lớp. Chuyển lớp sang giáo viên khác trước.');
    sheet_('acc').deleteRow(t._row);
    return {};
  },
};

/* ============================== tiện ích ============================== */

function summary_(snap) {
  let hw = 0; Object.keys(snap.hw || {}).forEach((k) => (hw += (snap.hw[k] || []).length));
  const ex = snap.exam || {};
  let s = 0, mx = 0, tests = 0;
  Object.keys(snap.ket || {}).forEach((id) => {
    const r = snap.ket[id] || {}; let any = false;
    Object.keys(r).forEach((k) => { const x = r[k] || {}; if (+x.mx > 0) { s += +x.s || 0; mx += +x.mx; any = true; } });
    if (any) tests++;
  });
  const days = (snap.days || []).slice().sort();
  return { bai_tap_xong: hw, sao: ex.stars || 0, xp: ex.xp || 0, de_ket: tests, ket_tb: mx ? Math.round((s / mx) * 100) + '%' : '', chuoi_ngay: streak_(days), hoat_dong_cuoi: days.length ? days[days.length - 1] : '' };
}

function streak_(days) {
  if (!days.length) return 0;
  const set = {}; days.forEach((d) => (set[d] = 1));
  const tz = Session.getScriptTimeZone();
  const d = new Date();
  const f = (x) => Utilities.formatDate(x, tz, 'yyyy-MM-dd');
  if (!set[f(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set[f(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* XP để đổi ảnh đại diện: XP kiếm được (theo tiến độ đã đồng bộ) trừ XP đã tiêu. */
const AV_COST = 200;
function avXp_(a) {
  const p = rows_('prog').find((r) => r.ma === a.ma);
  let xp = 0; try { xp = +((JSON.parse((p && p.du_lieu) || '{}').exam || {}).xp) || 0; } catch (e) {}
  const spent = +a.xp_doi || 0;
  return { xp: xp, xpSpent: spent, xpLeft: Math.max(0, xp - spent), avCost: AV_COST };
}
function profile_(a) {
  const out = { code: a.ma, role: a.vai_tro, role_name: ROLE_NAME[a.vai_tro], name: a.ho_ten, avatar: a.avatar || '' };
  if (a.vai_tro === 'hs') {
    Object.assign(out, avXp_(a));
    const c = rows_('cls').find((x) => x.ma_lop === a.lop);
    if (c) out.cls = cls_(c);
    out.bonus = bonusByStudent_()[a.ma] || [];
    out.points = rows_('pts').filter((x) => x.ma === a.ma).map(ptOut_).reverse().slice(0, 300);
  }
  return out;
}

/** Sao thưởng theo mã học sinh, mới nhất trước. */
function bonusByStudent_() {
  const names = {}; rows_('acc').forEach((x) => { if (x.vai_tro !== 'hs') names[x.ma] = x.ho_ten; });
  const out = {};
  rows_('bonus').forEach((b) => { (out[b.ma] = out[b.ma] || []).push(bonusOut_(b, names[b.nguoi_thuong])); });
  Object.keys(out).forEach((k) => out[k].reverse());
  return out;
}
function bonusOut_(b, by) {
  return { id: b.id, code: b.ma, n: +b.so_sao || 0, why: b.ly_do || '', by: by || '', at: str_(b.luc) };
}

function asgOut_(x) { let g = []; try { g = x.anh_hd ? JSON.parse(x.anh_hd) : []; } catch (e) {} return { id: x.id, title: x.tieu_de, link: x.link, date: str_(x.ngay), due: str_(x.han) || str_(x.ngay), note: x.ghi_chu || '', at: str_(x.luc), types: String(x.kieu || 'anh').split(',').filter(String), lock: String(x.khoa || '') === '1', mode: mode_(x.che_do), guide: g, time: gio_(x.gio), rel: rel_(x) }; }
/** Giờ giao bài: lưu dạng 19h00 (tránh Google Sheet tự đổi thành ô giờ), trả ra 19:00. */
function gioIn_(t) { const m = String(t || '').match(/^(\d{1,2})[:h](\d{2})$/); return m && +m[1] < 24 && +m[2] < 60 ? ('0' + +m[1]).slice(-2) + 'h' + m[2] : ''; }
function gio_(v) { if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'HH:mm'); const m = String(v || '').match(/^(\d{2})h(\d{2})$/); return m ? m[1] + ':' + m[2] : ''; }
/** Thời điểm bài hiện cho học sinh: ngày giao + giờ giao (không hẹn giờ thì 00:00). */
function rel_(x) {
  if (gio_(x.gio)) return str_(x.ngay) + ' ' + gio_(x.gio);
  const d0 = str_(x.ngay) + ' 00:00', l = x.luc instanceof Date ? Utilities.formatDate(x.luc, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm') : String(x.luc || '');
  return l > d0 ? l : d0; // giao ngay: lấy giờ thầy cô bấm giao
}
/** Ảnh hướng dẫn giáo viên đính kèm bài tập (đã tải lên Drive bằng upStart + upChunk, tên bắt đầu bằng GV_<lớp>_). */
function guide_(arr, lop) {
  return (Array.isArray(arr) ? arr : []).slice(0, 10).map((f) => {
    const id = String((f && f.id) || '');
    if (!/^[\w-]{10,}$/.test(id)) fail_('Ảnh hướng dẫn không hợp lệ.');
    let name = '';
    try { name = DriveApp.getFileById(id).getName(); } catch (e) { fail_('Không tìm thấy ảnh hướng dẫn đã tải lên.'); }
    if (name.indexOf('GV_' + lop + '_') !== 0) fail_('Ảnh hướng dẫn không thuộc lớp này.');
    return { id: id, type: 'image', mime: String(f.mime || '').slice(0, 60), name: clean_(f.name, 80) };
  });
}
/** Chế độ làm bài trong Phòng thi: '' = Luyện tập và Kiểm tra, 'luyen' = chỉ Luyện tập, 'test' = chỉ Kiểm tra. */
function mode_(m) { m = String(m || ''); return m === 'luyen' || m === 'test' ? m : ''; }
/** Đổi điểm giáo viên chấm (9/10, 85%, 8.5, A, ⭐⭐⭐) thành phần trăm; không đọc được thì trả null. */
/** Trò chơi may rủi (lật thẻ ghép cặp, vòng quay, mở ô bí mật): tính vào khối lượng nhưng KHÔNG tính vào chất lượng. */
function luck_(actId) { return /-(memory|wheel|mystery)$/.test(String(actId || '')); }
function scorePct_(v) {
  const t = String(v == null ? '' : v).trim(); if (!t) return null;
  let m = t.match(/(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)/);
  if (m) { const b = parseFloat(m[2].replace(',', '.')); return b > 0 ? Math.max(0, Math.min(100, Math.round(parseFloat(m[1].replace(',', '.')) / b * 100))) : null; }
  m = t.match(/(\d+(?:[.,]\d+)?)\s*%/); if (m) return Math.min(100, Math.round(parseFloat(m[1].replace(',', '.'))));
  const st = (t.match(/⭐|★/g) || []).length; if (st) return Math.min(100, Math.round(st / Math.max(3, st) * 100));
  m = t.match(/^([A-D])[+-]?$/i); if (m) return { A: 95, B: 80, C: 65, D: 50 }[m[1].toUpperCase()];
  m = t.match(/^(\d+(?:[.,]\d+)?)$/); if (m) { const n = parseFloat(m[1].replace(',', '.')); return n <= 10 ? Math.round(n * 10) : Math.min(100, Math.round(n)); }
  return null;
}
function webOut_(x) {
  return { id: x.id, aid: x.bai, code: x.ma, key: x.phan, title: x.tieu_de || '', pct: +x.diem || 0, ok: +x.dung || 0, n: +x.tong || 0, of: +x.so_phan || 1, tries: +x.lan || 1, best: +x.cao_nhat || 0, at: str_(x.luc), aiAt: String(x.ai_luc || ''), wait: (() => { try { return JSON.parse(x.chi_tiet || '[]').filter((q) => q && q.au && !q.t).length; } catch (e) { return 0; } })() };
}
function subOut_(x) {
  let files = []; try { files = x.tep ? JSON.parse(x.tep) : []; } catch (e) {}
  return { id: x.id, aid: x.bai, code: x.ma, name: x.ho_ten, img: !!x.anh, note: x.ghi_chu || '', at: str_(x.luc), files: files, text: x.bai_viet || '', score: x.diem || '', comment: x.nhan_xet || '', graded: str_(x.cham_luc), ret: x.tra_lai || '', retAt: str_(x.tra_luc) };
}
/** Lớp bật "tự cộng sao khi nộp BTVN đúng hạn": cộng sao lần nộp đầu tiên nếu nộp trong hạn. */
function autoHwStar_(a, x) {
  const c = rows_('cls').find((r) => r.ma_lop === a.lop);
  const n = c ? +c.sao_btvn || 0 : 0;
  if (!n) return 0;
  const today = now_().slice(0, 10), due = str_(x.han) || str_(x.ngay);
  if (today > due) return 0;
  const pid = 'AUTO-' + x.id + '-' + a.ma;
  if (rows_('pts').some((r) => r.id === pid)) return 0;
  writeRow_('pts', { id: pid, ma: a.ma, ho_ten: a.ho_ten, lop: a.lop, ky_nang: 'Nộp BTVN đúng hạn', diem: String(n), nguoi_cham: 'tu-dong', luc: now_() });
  return n;
}
/** Kế hoạch lịch lớp: off = ngày nghỉ (buổi lùi sang lần học sau), move = đổi ngày {cũ: mới}, extra = buổi học bù. */
function plan_(v) {
  let p = v; if (typeof p === 'string') { try { p = p ? JSON.parse(p) : {}; } catch (e) { p = {}; } }
  p = p || {};
  const ok = (d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d));
  const uniq = (arr) => (Array.isArray(arr) ? arr : []).map(String).filter(ok).filter((d, i, a) => a.indexOf(d) === i).sort().slice(0, 200);
  const move = {}; Object.keys(p.move || {}).forEach((k) => { if (ok(k) && ok(p.move[k])) move[k] = String(p.move[k]); });
  return { off: uniq(p.off), move: move, extra: uniq(p.extra) };
}
function kinds_(t) {
  const ok = { anh: 1, video: 1, audio: 1, viet: 1, xong: 1 };
  const list = (Array.isArray(t) ? t : String(t || '').split(',')).map(String).filter((k) => ok[k]);
  return (list.length ? list : ['anh']).filter((k, i, arr) => arr.indexOf(k) === i).join(',');
}
/** Thư mục "IVY Teen – Bài nộp" trong Drive của người triển khai. */
function uploadFolder_() {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('UPLOAD_FOLDER');
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return id; } catch (e) {} }
  const f = DriveApp.createFolder('IVY Teen – Bài nộp của học sinh');
  p.setProperty('UPLOAD_FOLDER', f.getId());
  return f.getId();
}
function trashFiles_(tep, keep) {
  let files = []; try { files = tep ? JSON.parse(tep) : []; } catch (e) {}
  files.forEach((f) => { if (keep && keep[f.id]) return; try { DriveApp.getFileById(f.id).setTrashed(true); } catch (e) {} });
}
function ptOut_(x) { return { id: x.id, code: x.ma, skill: x.ky_nang, v: +x.diem || 0, at: str_(x.luc) }; }

function cls_(c) {
  return { id: c.ma_lop, name: c.ten_lop, course: c.khoa, teacher: c.gv, start: str_(c.khai_giang), days: String(c.ngay_hoc || '').split(',').filter(String), auto: !!String(c.tu_dong || ''), auto_from: /^\d{4}-\d{2}-\d{2}$/.test(String(c.tu_dong || '')) ? String(c.tu_dong) : '' , hw_stars: +c.sao_btvn || 0 , plan: plan_(c.ke_hoach) };
}

function ownClass_(a, id) {
  const c = rows_('cls').find((x) => x.ma_lop === id);
  // Cố vấn (cv) xem được mọi lớp; mọi thao tác sửa đã chặn cv ở auth_ của từng thao tác.
  if (!c || (a.vai_tro !== 'ql' && a.vai_tro !== 'cv' && c.gv !== a.ma)) fail_('Không tìm thấy lớp của bạn.');
  return c;
}

function ownStudent_(a, code) {
  const s = findAcc_(code);
  if (!s || s.vai_tro !== 'hs') fail_('Không tìm thấy học sinh.');
  if (a.vai_tro !== 'ql') ownClass_(a, s.lop);
  return s;
}

function kbAudioIds_() {
  const c = CacheService.getScriptCache(), k = 'kb-audio-ids', v = c.get(k);
  if (v) return JSON.parse(v);
  const r = UrlFetchApp.fetch('https://raw.githubusercontent.com/IVY-GLOBAL-TEENS/diem-cao-tren-lop-dat-chung-chi-cambridge-/main/phong-thi/ket-sach/audio-ids.json?t=' + Date.now(), { muteHttpExceptions: true });
  const ids = r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : [];
  if (ids.length) try { c.put(k, JSON.stringify(ids), 3600); } catch (e) {}
  return ids;
}

function auth_(req, roles) {
  const p = verify_(req.token);
  const a = findAcc_(p.c);
  if (!a || !a.kich_hoat || String(a.salt).slice(0, 8) !== p.s) throw { auth: true, msg: 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.' };
  if (roles && roles.indexOf(a.vai_tro) < 0) fail_('Tài khoản này không có quyền làm việc này.');
  return a;
}

function token_(a) {
  const body = b64_(JSON.stringify({ c: a.ma, s: String(a.salt).slice(0, 8), e: Date.now() + TOKEN_DAYS * 864e5 }));
  return body + '.' + b64_(Utilities.computeHmacSha256Signature(body, secret_()));
}

function verify_(tok) {
  const parts = String(tok || '').split('.');
  if (parts.length !== 2 || b64_(Utilities.computeHmacSha256Signature(parts[0], secret_())) !== parts[1]) throw { auth: true, msg: 'Hãy đăng nhập.' };
  const pad = parts[0] + '==='.slice((parts[0].length + 3) % 4);
  const p = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(pad)).getDataAsString());
  if (!p.e || p.e < Date.now()) throw { auth: true, msg: 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.' };
  return p;
}

function setPw_(a, pw) {
  a.salt = Utilities.getUuid().replace(/-/g, '');
  a.hash = hash_(a.salt, String(pw));
}

function checkPw_(pw) {
  if (String(pw || '').length < 6) fail_('Mật khẩu cần ít nhất 6 ký tự.');
  if (String(pw).length > 64) fail_('Mật khẩu quá dài.');
}

function hash_(salt, pw) {
  let h = salt + '|' + pw;
  for (let i = 0; i < 200; i++) h = b64_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h, Utilities.Charset.UTF_8));
  return h;
}

function secret_() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty('SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('SECRET', s); }
  return s;
}

function b64_(x) { return Utilities.base64EncodeWebSafe(x).replace(/=+$/, ''); }
function rand_(n) { let s = ''; for (let i = 0; i < n; i++) s += ALPHA[Math.floor(Math.random() * ALPHA.length)]; return s; }
function norm_(code) { return String(code || '').toUpperCase().replace(/\s+/g, '').trim(); }
function clean_(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max); }
/** Như clean_ nhưng giữ xuống dòng (nhận xét dài của giáo viên). */
function cleanML_(s, max) { return String(s == null ? '' : s).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f<>]/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max); }
function date_(s) { s = String(s || ''); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''; }
function days_(d) { return (Array.isArray(d) ? d : String(d || '').split(',')).map(String).filter((x) => /^[0-6]$/.test(x)).join(','); }
const KB_KEYS_FILE = '1hxntCltBRp9plCbtw_K3VK78xmX7suMU'; // ket_sach_keys.json trên Drive – file RIÊNG TƯ, không chia sẻ (sinh bằng tools/build_ket_sach.py)
function kbKeys_(id) {
  if (!/^[\w-]{3,40}$/.test(id)) fail_('Mã đề không hợp lệ.');
  const c = CacheService.getScriptCache(), hit = c.get('kbk:' + id);
  if (hit) return JSON.parse(hit);
  const r = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + KB_KEYS_FILE + '?alt=media&supportsAllDrives=true', { muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } });
  if (r.getResponseCode() !== 200) fail_('Máy chủ chưa đọc được file đáp án (' + r.getResponseCode() + ').');
  const all = JSON.parse(r.getContentText('UTF-8')), put = {};
  Object.keys(all).forEach((k) => (put['kbk:' + k] = JSON.stringify(all[k])));
  c.putAll(put, 21600);
  if (!all[id]) fail_('Không có đáp án cho đề này.');
  return all[id];
}
/** Bài giao của học sinh khớp đề KET theo sách: link …/phong-thi/ket-sach/#<mã đề>?rw|l. Chế độ theo bài giao. */
function kbAsg_(a, req) {
  const x = rows_('asg').find((r) => r.id === String(req.aid || ''));
  if (!x || x.lop !== a.lop) fail_('Không tìm thấy bài tập trong lớp của em.');
  if (str_(x.ngay) > Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd')) fail_('Bài này chưa đến ngày làm.');
  if (String(x.khoa || '') === '1') fail_('Thầy cô đang khoá quyền làm bài này.');
  const m = String(x.link || '').match(/(?:^|\/)phong-thi\/ket-sach\/(?:index\.html)?#(.+)$/);
  if (!m) fail_('Bài này không phải đề KET theo sách.');
  const h = decodeURIComponent(m[1]).split('?'), id = h[0], ls = (h[1] || '').split('/')[0], sk = String(req.sk || '');
  if (String(req.id || '') !== id || (sk !== 'rw' && sk !== 'l') || (ls && ls !== sk)) fail_('Phần đề này không thuộc bài được giao.');
  const am = mode_(x.che_do), want = req.mode === 'test' ? 'test' : 'luyen';
  if (am && am !== want) fail_(am === 'test' ? 'Bài này thầy cô giao chế độ Kiểm tra.' : 'Bài này thầy cô giao chế độ Luyện tập.');
  return { x: x, id: id, sk: sk, mode: want, one: !!ls }; // one: bài giao chỉ 1 kỹ năng → đủ 1 phần là nộp được
}
function kbLimit_(id, sk) { return sk === 'rw' ? (/^trainer-1-/.test(id) ? 60 : 70) : 40; } // phút
function kbMax_(x, mode) { return mode_(x.che_do) === 'test' || mode === 'test' ? 2 : 3; }
function kbNorm_(s) {
  let t = String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`´']/g, '').replace(/[–—]/g, '-').replace(/[£€$]/g, '').replace(/(\d)[:,](\d)/g, '$1.$2').replace(/,/g, ' ').replace(/\s*\bo ?clock\b/, '').replace(/\s+/g, ' ').trim()
    .replace(/\s*\b[ap]\.?m\.?$/, '').replace(/(\d)\s*(p|pence|pounds?|euros?|dollars?)$/, '$1').replace(/[.,!?;:"]+$/, '').replace(/^(\d+)\.00$/, '$1').trim();
  if (/^[\d\s-]+$/.test(t)) return t.replace(/[\s-]/g, ''); return t.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}
function kbCore_(s) { return kbNorm_(s).replace(/^(?:(?:the|a|an|some|at|on|in|by|for)\s+)+(?=\S)/, ''); }
/** Bài giao là đề thi (Luyện đề KET tự tạo / Kho đề KET theo sách): mỗi phần chỉ tính lần làm đầu tiên. */
function once_(x) { return /(^|\/)phong-thi\/(ket|ket-sach)\//.test(String(x.link || '')); }
function now_() { return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm'); }
function str_(v) { return v instanceof Date ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(v == null ? '' : v); }
function fail_(msg) { throw { msg: msg }; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function ss_() { return SpreadsheetApp.getActive(); }

const HEAD_OK_ = {};
function sheet_(k) {
  const name = SHEETS[k][0], head = SHEETS[k][1];
  let sh = ss_().getSheetByName(name);
  if (!sh) {
    sh = ss_().insertSheet(name);
    sh.getRange(1, 1, 1000, head.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#0b16b0').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  } else if (!HEAD_OK_[k]) {
    const cur = sh.getRange(1, head.length).getValue();
    if (cur !== head[head.length - 1]) sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#0b16b0').setFontColor('#ffffff');
  }
  HEAD_OK_[k] = 1;
  return sh;
}

function rows_(k) {
  const sh = sheet_(k), head = SHEETS[k][1];
  const last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, head.length).getValues().map((r, i) => {
    const o = { _row: i + 2 };
    head.forEach((h, j) => (o[h] = r[j] instanceof Date ? str_(r[j]) : r[j] === '' ? '' : String(r[j])));
    return o;
  }).filter((o) => o[head[0]]);
}

function findAcc_(code) {
  const c = norm_(code);
  if (!c) return null;
  return rows_('acc').find((a) => String(a.ma).toUpperCase() === c) || null;
}

function writeRow_(k, o) {
  const sh = sheet_(k), head = SHEETS[k][1];
  const vals = [head.map((h) => (o[h] == null ? '' : o[h]))];
  if (o._row) sh.getRange(o._row, 1, 1, head.length).setNumberFormat('@').setValues(vals);
  else { const r = sh.getLastRow() + 1; sh.getRange(r, 1, 1, head.length).setNumberFormat('@').setValues(vals); o._row = r; }
}

/* ============================== Shadowing · AI chấm ============================== */
const SHADOW_PROMPT_ = [
  'You are a strict English pronunciation examiner for Vietnamese children (ages 9-15) doing SHADOWING practice:',
  'they listen to a native MODEL RECORDING and must imitate it as exactly as possible (same words, same sounds, same rhythm, stress and intonation).',
  'For every PAGE you get the TARGET TEXT, usually the MODEL RECORDING, then the STUDENT RECORDING. Judge ONLY the student recording against the target text and the model.',
  'Score each 0-100, STRICTLY (a typical Vietnamese learner should land 50-75; above 90 only if it is near-native and almost identical to the model):',
  '- accuracy: are exactly the target words said, in order? Missing, added, repeated or replaced words lower it a lot. Missing plural/past endings count as wrong words.',
  '- pronunciation: phoneme-level correctness. Penalise hard: dropped or unclear final consonants (/s z t d k ks ts dz/, -s/-es/-ed endings), /θ ð/ said as /t d z/, /ʃ ʒ tʃ dʒ/ confusion, /r/ vs /l/, /v/ vs /b/ or /j/, /z/ said as /s/ or /j/, missing consonant clusters (str, spl, -nds), short vs long vowels (ship/sheep), /æ/ vs /e/, schwa reduction, adding an extra vowel after a final consonant, Vietnamese tone-like pitch on single words.',
  '- fluency: smooth, no restarts, no long pauses inside phrases, speed close to the model (much slower or rushed = lower).',
  '- prosody: how closely rhythm, word/sentence stress, linking and intonation copy the MODEL RECORDING (this is the shadowing score).',
  'If the student recording is silent, unrelated, in Vietnamese, or just noise, give 0 for everything.',
  'heard = what the student actually said, written in English letters (mark unclear words with ?).',
  'errors = at most 2 problems (the ones that most hurt understanding): word, issue (short, in Vietnamese), ipa (correct IPA of the word), tip (one concrete fix in Vietnamese for a child).',
  'comment = 1-2 short sentences in Vietnamese addressed to the student as "em": FIRST praise one specific thing done well, THEN ask the student to say the sentence again focusing on the first error (do not give the full answer).',
  'summary = 2-3 sentences in Vietnamese about the whole recording set: biggest repeated problem and what to practise next.',
  'Return one entry in pages for every PAGE, using the same page number n.',
].join('\n');
const SHADOW_SCHEMA_ = {
  type: 'OBJECT', required: ['pages', 'summary'],
  properties: {
    summary: { type: 'STRING' },
    pages: { type: 'ARRAY', items: { type: 'OBJECT', required: ['n', 'heard', 'accuracy', 'pronunciation', 'fluency', 'prosody', 'errors', 'comment'], properties: {
      n: { type: 'INTEGER' }, heard: { type: 'STRING' },
      accuracy: { type: 'INTEGER' }, pronunciation: { type: 'INTEGER' }, fluency: { type: 'INTEGER' }, prosody: { type: 'INTEGER' },
      errors: { type: 'ARRAY', items: { type: 'OBJECT', required: ['word', 'issue'], properties: { word: { type: 'STRING' }, issue: { type: 'STRING' }, ipa: { type: 'STRING' }, tip: { type: 'STRING' } } } },
      comment: { type: 'STRING' },
    } } },
  },
};
/** Audio mẫu (mp3 trên Drive, chia sẻ "bất kỳ ai có đường liên kết") → base64, có bộ nhớ đệm. */
function refAudio_(id) {
  const cache = CacheService.getScriptCache(), k = 'ref:' + id, hit = cache.get(k);
  if (hit) return hit;
  let b64 = '';
  try {
    const r = UrlFetchApp.fetch('https://drive.google.com/uc?export=download&id=' + encodeURIComponent(id), { muteHttpExceptions: true, followRedirects: true });
    const ct = String(r.getHeaders()['Content-Type'] || r.getHeaders()['content-type'] || '');
    if (r.getResponseCode() === 200 && !/text\/html/i.test(ct)) b64 = Utilities.base64Encode(r.getContent());
  } catch (e) {}
  if (!b64) { try { b64 = Utilities.base64Encode(DriveApp.getFileById(id).getBlob().getBytes()); } catch (e) {} }
  if (b64 && b64.length < 95000) { try { cache.put(k, b64, 21600); } catch (e) {} }
  return b64;
}
/** Các model Gemini Flash mới nhất (đặt GEMINI_MODEL trong Thuộc tính tập lệnh để chọn cố định). */
function geminiModels_(key) {
  const fixed = PropertiesService.getScriptProperties().getProperty('GEMINI_MODEL');
  const cache = CacheService.getScriptCache();
  let list = [];
  try { list = JSON.parse(cache.get('gm-list') || '[]'); } catch (e) {}
  if (!list.length) {
    try {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { muteHttpExceptions: true, headers: { 'x-goog-api-key': key } });
      const names = (JSON.parse(r.getContentText()).models || []).filter((m) => (m.supportedGenerationMethods || []).indexOf('generateContent') >= 0).map((m) => String(m.name).replace('models/', ''));
      const ver = (n) => { const m = n.match(/gemini-(\d+(?:\.\d+)?)/); return m ? +m[1] : 0; };
      list = names.filter((n) => /flash/.test(n) && !/tts|image|live|embed|lite|exp|preview|audio|thinking/.test(n)).sort((x, y) => ver(y) - ver(x)).slice(0, 3);
      if (list.length) cache.put('gm-list', JSON.stringify(list), 21600);
    } catch (e) {}
  }
  if (!list.length) list = ['gemini-flash-latest', 'gemini-2.5-flash'];
  return (fixed ? [fixed] : []).concat(list.filter((m) => m !== fixed));
}

/* ============== Shadowing · Azure Pronunciation Assessment (chấm đến từng âm) ==============
 * Thuộc tính tập lệnh: AZURE_SPEECH_KEY, AZURE_SPEECH_REGION (vd. southeastasia). Gói F0 miễn phí 5 giờ âm thanh/tháng.
 * Phản hồi theo nghiên cứu: khen trước, tối đa 2 lỗi/câu, gợi ý để em tự đọc lại (không đọc hộ đáp án). */
const SAPI_IPA_ = { aa: 'ɑ', ae: 'æ', ah: 'ʌ', ao: 'ɔ', aw: 'aʊ', ax: 'ə', ay: 'aɪ', b: 'b', ch: 'tʃ', d: 'd', dh: 'ð', eh: 'e', er: 'ɝ', ey: 'eɪ', f: 'f', g: 'ɡ', h: 'h', ih: 'ɪ', iy: 'i', jh: 'dʒ', k: 'k', l: 'l', m: 'm', n: 'n', ng: 'ŋ', ow: 'oʊ', oy: 'ɔɪ', p: 'p', r: 'r', s: 's', sh: 'ʃ', t: 't', th: 'θ', uh: 'ʊ', uw: 'u', v: 'v', w: 'w', y: 'j', z: 'z', zh: 'ʒ' };
const PH_TIP_ = {
  'θ': 'Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ (không đọc thành "t" hay "th" tiếng Việt).',
  'ð': 'Đầu lưỡi giữa hai hàm răng, rung cổ họng – không đọc thành "d" hay "z".',
  's': 'Âm gió "xì" rõ ràng, nhất là ở cuối từ – đừng nuốt mất.',
  'z': 'Âm cuối "zzz" rung nhẹ như tiếng ong – đừng bỏ, đừng đọc thành "s".',
  't': 'Bật nhẹ âm "t" ở cuối từ, đừng nuốt mất.',
  'd': 'Chạm lưỡi sau răng trên và bật nhẹ "d" ở cuối từ.',
  'k': 'Bật hơi "k" rõ ở cuối từ (như đang nói "khờ" rất nhẹ).',
  'p': 'Mím môi rồi bật hơi "p" rõ.',
  'ʃ': 'Chu môi tròn, thổi "sh" như khi bảo ai đó im lặng.',
  'ʒ': 'Giống "sh" nhưng rung cổ họng.',
  'tʃ': 'Như "ch" nhưng chu môi và bật mạnh hơn.',
  'dʒ': 'Như "ch" nhưng rung cổ họng ("j" trong "jump").',
  'r': 'Cong lưỡi lên, không chạm vòm miệng, môi hơi tròn – không đọc thành "l" hay "z".',
  'l': 'Đầu lưỡi chạm sau răng trên; ở cuối từ vẫn phải nghe thấy "l".',
  'v': 'Răng trên chạm nhẹ môi dưới rồi rung – không đọc thành "b" hay "d".',
  'f': 'Răng trên chạm môi dưới, thổi hơi.',
  'w': 'Chu môi tròn rồi mở ra nhanh.',
  'j': 'Như "d" miền Nam ("yes" đọc "dét" nhẹ).',
  'i': 'Âm "i" dài, kéo miệng sang hai bên.',
  'ɪ': 'Âm "i" ngắn và thả lỏng, không kéo dài.',
  'æ': 'Mở miệng rộng, giữa "a" và "e" (như "cat").',
  'e': 'Âm "e" ngắn, miệng mở vừa.',
  'ʌ': 'Âm "ă" ngắn, gọn.',
  'ə': 'Âm "ơ" rất nhẹ và ngắn, không nhấn.',
  'ɝ': 'Âm "ơ" có cong lưỡi (như "bird").',
  'eɪ': 'Đọc "ây" lướt từ "e" sang "i".',
  'aɪ': 'Đọc "ai" lướt.',
  'oʊ': 'Đọc "âu" lướt, môi tròn dần.',
  'aʊ': 'Đọc "ao" lướt.',
  'u': 'Âm "u" dài, chu môi.',
  'ʊ': 'Âm "u" ngắn, thả lỏng.',
  'ŋ': 'Âm "ng" ở cuối, không thêm "g".',
  'h': 'Bật hơi "h" nhẹ ở đầu từ.',
};
function azureScore_(key, region, items) {
  const reqs = items.map((it) => {
    const cfg = { ReferenceText: it.text, GradingSystem: 'HundredMark', Granularity: 'Phoneme', Dimension: 'Comprehensive', EnableMiscue: 'True', EnableProsodyAssessment: 'True', PhonemeAlphabet: 'IPA' };
    return {
      url: 'https://' + region + '.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=en-US&format=detailed',
      method: 'post', muteHttpExceptions: true, contentType: 'audio/wav; codecs=audio/pcm; samplerate=16000',
      headers: { 'Ocp-Apim-Subscription-Key': key, Accept: 'application/json', 'Pronunciation-Assessment': Utilities.base64Encode(JSON.stringify(cfg), Utilities.Charset.UTF_8) },
      payload: Utilities.base64Decode(it.data),
    };
  });
  let res; try { res = UrlFetchApp.fetchAll(reqs); } catch (e) { return null; }
  if (res.every((r) => r.getResponseCode() !== 200)) return null;
  const cl = (v) => Math.max(0, Math.min(100, Math.round(+v || 0)));
  return items.map((it, i) => {
    let j = {}; try { j = res[i].getResponseCode() === 200 ? JSON.parse(res[i].getContentText()) : {}; } catch (e) {}
    const nb = (j.NBest || [])[0];
    if (!nb || j.RecognitionStatus !== 'Success') return { n: it.n, score: 0, accuracy: 0, pronunciation: 0, fluency: 0, prosody: 0, heard: '', errors: [], comment: 'Máy chưa nghe rõ tiếng em. Em nói to, rõ hơn và gần micro hơn rồi đọc lại câu này nhé.', words: [] };
    const pa = (o) => (o && o.PronunciationAssessment) || o || {};
    const top = pa(nb);
    const words = (nb.Words || []).map((w) => {
      const wa = pa(w), phs = (w.Phonemes || []).map((p) => ({ p: SAPI_IPA_[String(p.Phoneme).toLowerCase()] || String(p.Phoneme), s: cl(pa(p).AccuracyScore) }));
      return { w: String(w.Word || ''), s: cl(wa.AccuracyScore), e: String(wa.ErrorType || 'None'), ph: phs, fb: (w.Feedback || (wa.Feedback)) || null };
    });
    const ref = words.filter((w) => w.e !== 'Insertion');
    const acc = cl(top.CompletenessScore != null ? top.CompletenessScore : 100) , pron = cl(top.AccuracyScore), flu = cl(top.FluencyScore);
    // câu ngắn (≤ 4 từ, như sách level thấp): Azure chấm ngữ điệu/trôi chảy thiếu tin cậy, hay cho thấp dù em đọc đúng → lấy điểm cao nhất trong ngữ điệu, trôi chảy, phát âm
    const shortS = ref.length <= 4;
    let pros = top.ProsodyScore != null ? cl(top.ProsodyScore) : flu;
    if (shortS) pros = Math.max(pros, flu, pron);
    let score = Math.round(0.2 * acc + 0.45 * pron + 0.15 * flu + 0.2 * pros);
    if (acc < 60) score = Math.min(score, acc);
    if (pron < 50) score = Math.min(score, pron + 10);
    if (ref.some((w) => w.e === 'Omission' || w.s < 60)) score = Math.min(score, 79); // còn từ sai/thiếu thì chưa đạt
    // lỗi quan trọng nhất (tối đa 2): bỏ sót từ > đọc sai âm
    const bad = ref.filter((w) => w.e === 'Omission' || w.e === 'Mispronunciation' || w.s < 70).sort((x, y) => (x.e === 'Omission' ? -1 : x.s) - (y.e === 'Omission' ? -1 : y.s)).slice(0, 2);
    const errors = bad.map((w) => {
      if (w.e === 'Omission') return { word: w.w, issue: 'Em bỏ sót từ này', ipa: '', tip: 'Nghe lại mẫu và nhớ đọc đủ từ "' + w.w + '".', ph: '' };
      const worst = w.ph.slice().sort((x, y) => x.s - y.s)[0];
      const ipa = w.ph.length ? '/' + w.ph.map((p) => p.p).join('') + '/' : '';
      const isEnd = worst && w.ph.indexOf(worst) === w.ph.length - 1 && w.ph.length > 1;
      return { word: w.w, issue: worst ? 'Âm /' + worst.p + '/' + (isEnd ? ' ở cuối từ' : '') + ' chưa chuẩn' : 'Từ này đọc chưa chuẩn', ipa: ipa, tip: worst ? (PH_TIP_[worst.p] || 'Nghe kỹ âm /' + worst.p + '/ trong mẫu rồi bắt chước.') : '', ph: worst ? worst.p : '' };
    });
    // khen trước – rồi gợi ý tự sửa
    const good = ref.filter((w) => w.e === 'None' && w.s >= 85).map((w) => w.w);
    let pb = '';
    ref.forEach((w) => { const f = w.fb && w.fb.Prosody; if (!f) return; if (f.Intonation && (f.Intonation.ErrorTypes || []).indexOf('Monotone') >= 0) pb = 'mono'; if (f.Break && (f.Break.ErrorTypes || []).indexOf('UnexpectedBreak') >= 0 && !pb) pb = 'break'; });
    let comment = score >= 85 ? 'Tuyệt vời! Em đọc rất giống mẫu.' : good.length ? 'Em đọc rõ "' + good.slice(0, 3).join(' ') + '" rồi 👍.' : 'Em đã cố gắng đọc cả câu 👍.';
    if (errors.length) comment += ' Em đọc lại câu này, chú ý ' + (errors[0].issue === 'Em bỏ sót từ này' ? 'đọc đủ từ "' + errors[0].word + '"' : 'âm /' + errors[0].ph + '/ trong "' + errors[0].word + '"') + ' nhé.';
    else if (pb === 'mono') comment += ' Thử lên xuống giọng giống mẫu hơn, đừng đọc đều đều nhé.';
    else if (pb === 'break') comment += ' Thử đọc liền mạch, không ngắt giữa câu nhé.';
    return {
      n: it.n, score: score, accuracy: acc, pronunciation: pron, fluency: flu, prosody: pros, heard: clean_(nb.Display || j.DisplayText || '', 400),
      errors: errors.map((e) => ({ word: clean_(e.word, 40), issue: clean_(e.issue, 160), ipa: clean_(e.ipa, 60), tip: clean_(e.tip, 220), ph: e.ph })),
      comment: clean_(comment, 400), words: ref.map((w) => ({ w: w.w, s: w.s, e: w.e })),
    };
  });
}

/** Chấm phát âm các đoạn ghi âm: Azure Speech (nếu có khoá), không thì Gemini. items: [{n, text, ref, data(base64 wav)}] */
function scoreShadow_(items) {
    const P = PropertiesService.getScriptProperties();
    const az = P.getProperty('AZURE_SPEECH_KEY'), key = P.getProperty('GEMINI_API_KEY');
    if (!az && !key) fail_('Máy chủ chưa có khoá chấm phát âm (Azure hoặc Gemini). Vào trang Quản lý → Khoá chấm phát âm để thêm khoá.');
    if (az) {
      const out = azureScore_(az, P.getProperty('AZURE_SPEECH_REGION') || 'southeastasia', items);
      if (out) return { pages: out, summary: '', model: 'azure-pronunciation' };
      if (!key) fail_('Chưa chấm được phát âm (Azure không trả lời). Em thử lại sau ít phút nhé.');
    }

    const parts = [{ text: SHADOW_PROMPT_ }];
    items.forEach((it) => {
      parts.push({ text: '### PAGE ' + it.n + '\nTARGET TEXT: "' + it.text + '"' });
      const ref = it.ref ? refAudio_(it.ref) : '';
      if (ref) { parts.push({ text: 'MODEL RECORDING (native reference) for page ' + it.n + ':' }); parts.push({ inline_data: { mime_type: 'audio/mpeg', data: ref } }); }
      parts.push({ text: 'STUDENT RECORDING for page ' + it.n + ':' });
      parts.push({ inline_data: { mime_type: 'audio/wav', data: it.data } });
    });
    const body = {
      contents: [{ role: 'user', parts: parts }],
      generationConfig: { temperature: 0.1, maxOutputTokens: 8192, responseMimeType: 'application/json', responseSchema: SHADOW_SCHEMA_ },
    };
    let res = null, lastErr = '';
    for (const m of geminiModels_(key)) {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
        method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { 'x-goog-api-key': key }, payload: JSON.stringify(body),
      });
      const code = r.getResponseCode();
      if (code === 200) {
        try {
          const j = JSON.parse(r.getContentText());
          const txt = (((j.candidates || [])[0] || {}).content || { parts: [] }).parts.map((p) => p.text || '').join('');
          res = JSON.parse(txt); res.model = m; break;
        } catch (e) { lastErr = 'AI trả lời không đúng dạng'; continue; }
      }
      lastErr = 'Gemini ' + code + ': ' + r.getContentText().slice(0, 160);
      if (code === 400 && !/not found|not supported/i.test(r.getContentText())) break;
    }
    if (!res) fail_('Chưa chấm AI được (' + lastErr + '). Em thử lại sau ít phút nhé.');
    const cl = (v) => Math.max(0, Math.min(100, Math.round(+v || 0)));
    const byN = {}; (res.pages || []).forEach((p) => (byN[Math.floor(+p.n || 0)] = p));
    const pages = items.map((it) => {
      const p = byN[it.n] || {};
      const acc = cl(p.accuracy), pron = cl(p.pronunciation), flu = cl(p.fluency), pros = cl(p.prosody);
      let score = Math.round(0.2 * acc + 0.45 * pron + 0.15 * flu + 0.2 * pros);
      if (acc < 60) score = Math.min(score, acc);
      if (pron < 50) score = Math.min(score, pron + 10);
      return {
        n: it.n, score: score, accuracy: acc, pronunciation: pron, fluency: flu, prosody: pros, heard: clean_(p.heard, 400),
        errors: (Array.isArray(p.errors) ? p.errors : []).slice(0, 2).map((e) => ({ word: clean_(e.word, 40), issue: clean_(e.issue, 160), ipa: clean_(e.ipa, 60), tip: clean_(e.tip, 220) })),
        comment: clean_(p.comment, 400),
      };
    });
    return { pages: pages, summary: clean_(res.summary, 600), model: res.model };
}

/** Shadowing CHẤM KHỐI LƯỢNG: đoạn nào học sinh có ghi âm (hoặc đã có điểm cũ) là tính "Đã đọc".
 *  Điểm bài = % số đoạn đã đọc. Sửa trực tiếp dòng KetQuaWeb r (chưa ghi). Trả về true nếu có thay đổi. */
function shadowVolume_(r) {
  if (!/^Shadowing/.test(String(r.tieu_de || ''))) return false;
  let log = []; try { log = JSON.parse(r.chi_tiet || '[]'); } catch (e) { return false; }
  if (!log.length) return false;
  const before = r.chi_tiet + '|' + r.diem + '|' + r.tieu_de;
  let read = 0;
  log.forEach((q) => {
    if (!q) return;
    const did = !!q.au || /^\d+\/100$|Đã đọc/.test(String(q.t || ''));
    if (did) { read++; q.t = 'Đã đọc'; q.ok = 1; q.x = ''; if (!q.a || /chưa có điểm|chưa nghe rõ|AI/.test(String(q.a))) q.a = '(đã đọc – nghe ghi âm)'; }
    else { q.ok = 0; q.t = undefined; }
  });
  const pct = Math.round((read / log.length) * 100);
  r.diem = pct; r.dung = read; r.tong = log.length; r.cao_nhat = Math.max(pct, +r.cao_nhat || 0);
  r.tieu_de = clean_(String(r.tieu_de || 'Shadowing').replace(/ · AI chấm/g, '').replace(/ · chấm khối lượng/g, '') + ' · chấm khối lượng', 120);
  r.chi_tiet = JSON.stringify(log);
  return before !== r.chi_tiet + '|' + r.diem + '|' + r.tieu_de;
}

/** Trước đây: hàng chờ AI chấm phát âm. Nay Shadowing chấm khối lượng → chỉ chuyển các bài đã nộp (kể cả bài cũ
 *  đang "chưa có điểm" / 0%) sang tính theo số đoạn đã đọc. Không cần khoá AI. */
function aiQueue_(filter, limit) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let done = 0;
  try {
    rows_('web').filter(filter).forEach((r) => { if (shadowVolume_(r)) { writeRow_('web', r); done++; } });
  } finally { lock.releaseLock(); }
  return { done: done, left: 0 };
}
