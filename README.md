# IVY Teen – Bảng điều khiển học tập

Website tĩnh (HTML/CSS/JS thuần) chạy trên GitHub Pages, màu chủ đạo xanh IVY Teen, logo IVY English và linh vật gấu trúc đỏ.

## Bố cục
| Khu vực | Địa chỉ | Dành cho |
|---|---|---|
| Bảng điều khiển | `#/` | Mọi người: thẻ 5 lớp, việc cần làm, lối tắt |
| Lớp của em | `#/hoc-sinh/<lớp>` | Học sinh: bài hôm nay, luyện tập, tiến độ (tick bài) |
| Góc giáo viên | `#/giao-vien/<khoá>` | Tổng quan · Lộ trình · Giáo án từng buổi · Ngữ pháp · Bản đồ KET |
| Game theo lứa tuổi | `#/giao-vien/game` | Giáo viên |
| Phòng thi ảo | `phong-thi/` (`?lv=a1` mở thẳng cấp độ) | Học sinh |
| Tranh bài Nói | `phong-thi/speak-art.js` | Tranh SVG tự vẽ cho mọi bài Nói và Vòng quay câu hỏi trong Phòng thi ảo; thêm cảnh trong `A{}`, gán cho bài ở `MAP` (bài nói) / `WHEEL` (vòng quay). Bài tả tranh giấu lời mô tả sau nút "Gợi ý bằng chữ" |
| Kho đề KET | `phong-thi/ket/` | Học sinh |
| Kho đề KET theo sách | `phong-thi/ket-sach/` (`#<mã đề>?rw`, `l`, `s`) | Học sinh: mỗi sách một mục; mở đề PDF (đã tách từng test, không có đáp án) từ Drive cạnh phiếu trả lời tự chấm, bài viết gửi thầy cô. 11 sách, 45 đề (KET Trainer 1 2020, KET for Schools Trainer, KET 1–7, KET Extra, Target KET). Dữ liệu sinh từ `tools/build_ket_sach.py` + `tools/ket_sach_dap_an.txt` (đáp án) + `tools/ket_sach_drive.json` (mã file Drive); test chưa có audio thì phần Listening ẩn với học sinh |
| Kho đề PET | `phong-thi/pet/` | Học sinh: 8 chủ đề B1 – phiếu trả lời đề gốc (đề + audio mở từ Drive) và bài tập tương tự tự chấm |
| Kho Shadowing | `phong-thi/shadowing/` (`#<mã sách>` mở thẳng 1 quyển) | Học sinh: sách Reading A–Z chia theo level (AA → Z, kèm mức CEFR gợi ý), nghe mẫu – nhại – ghi âm; máy chấm từng từ, AI (Gemini) chấm chặt phát âm; khi được giao, ghi âm từng trang + điểm tự gửi thầy cô. Dữ liệu: level B `phong-thi/shadowing/books.json`; các level khác `phong-thi/shadowing/levels/<L>.json` (dựng bằng `tools/raz/build_level.py`; audio mẫu phát từ Drive, ảnh trang ở nhánh `raz-media-<level>`). Cài khoá AI: `server/HUONG-DAN.md` |
| Workbook online | `bai-tap/workbook/` (`?lv=a1&u=3` cả Unit, thêm `&sec=G` một phần) | Học sinh Bridge-up (Gold Experience A1) và Kick-off (A2): Starter–Unit 9, mỗi Unit 7 phần V · R · G · L · S · W · Unit check, tự chấm và gửi kết quả từng câu về bài giao. Giáo viên giao từ Kho bài tập → tab 📒 Workbook. Dữ liệu: `bai-tap/workbook/data/<lv>-u<n>.js`; sửa xong chạy `node bai-tap/workbook/tools/build.js` (kiểm tra + sinh `catalog.json`). Audio Listening: Gemini TTS qua workflow `wb-gemini-audio.yml` (chưa có file thì dùng giọng trình duyệt) |
| Luyện nghe Bridge-up | `bai-tap/luyen-nghe/` (`?u=u1` cả Unit, thêm `&act=dict` một dạng) | Học sinh Bridge-up (A1): Lesson 1 "Hello! (audio sách)" dùng audio gốc Headway Beginner Unit 1 phát từ Drive (thư mục "IVY Teen · Luyện nghe Bridge-up · Hello (audio gốc)", không đưa file vào repo) với 6 dạng bài; Lesson 2 "Your world (audio sách)" (Headway Unit 2, thư mục Drive "IVY Teen · Luyện nghe Bridge-up · Your world (audio gốc)", có lá cờ vẽ SVG); Lesson 3 "All about you (audio sách)" (Headway Unit 3, audio + ảnh gốc trên Drive, thư mục "IVY Teen · Luyện nghe Bridge-up · All about you (audio & ảnh gốc)", ảnh hiện qua drive.google.com/thumbnail); Lesson 4 "Family and friends (audio sách)" (Headway Unit 4, thư mục Drive "IVY Teen · Luyện nghe Bridge-up · Family and friends (audio gốc)", cây gia đình vẽ bằng HTML); Lesson 6 "Every day (audio sách)" (Headway Unit 6, thư mục Drive "IVY Teen · Luyện nghe Bridge-up · Every day (audio gốc)") với 13 dạng bài; cùng 5 bài "Luyện thêm" hội thoại (Hello · Your world · All about you · Family and friends · Every day · Favourite things), mỗi Unit 5 dạng: Nghe hiểu · Điền từ · Chép chính tả · Xếp câu · Nghe nhanh; tự chấm, gửi kết quả từng câu về bài giao (`kind "nghe"`). Giáo viên giao từ Kho bài tập → tab 🎧 Luyện nghe. Dữ liệu `bai-tap/luyen-nghe/data.js` (lời thoại soạn mới, không chép sách); sửa xong chạy `node bai-tap/luyen-nghe/tools/build.js`. Audio: Gemini TTS qua workflow `ln-gemini-audio.yml` (chưa có file thì dùng giọng trình duyệt) |
| Luyện đọc Bridge-up | `bai-tap/luyen-doc/` (`?u=d1` cả lesson, thêm `&act=ds` một dạng) | Học sinh Bridge-up (A1), chỉ thấy lesson được giao. 12 lesson (Hello! → Plans) theo thứ tự trang beginner reading của english-practice.net, bài đọc soạn mới theo chủ đề và dạng bài (không chép nguyên văn), mỗi lesson 6–7 trò trong 12 kiểu (mô tả ở đầu `data.js`); bài viết do giáo viên chấm. Gửi kết quả về bài giao (`kind "doc"`). Giáo viên giao từ Kho bài tập → tab 📖 Luyện đọc. Dữ liệu `bai-tap/luyen-doc/data.js`; sửa xong chạy `node bai-tap/luyen-doc/tools/check.js`. Nhân vật dùng chung `bai-tap/luyen-nghe/chars.js` |
| Ôn thi chuyên Anh (IVY GIFTED) | `on-chuyen/` | Học sinh lớp 9 ôn chuyên: lộ trình 90 buổi, Mock Test – web riêng, tài khoản riêng (xem `on-chuyen/README.md`) |
| Tài liệu | `tai-lieu/` | Quản lý |
| Đăng nhập / kích hoạt mã | `#/dang-nhap` | Mọi người |
| Góc của em | `#/cua-em` | Học sinh: sao, chuỗi ngày học, bài về nhà, điểm KET |
| Lớp của tôi | `#/lop-cua-toi/<mã lớp>` | Giáo viên: tạo lớp, cấp mã học sinh, thưởng sao, theo dõi tiến độ, học sinh cần chú ý |
| Quản lý giáo viên | `#/quan-ly` | Quản lý: tạo mã giáo viên |

Mã lớp/khoá: `fd` Foundation · `bu` Bridge-up · `ko` Kick-off · `bo` Boost · `pi` IELTS Skills up.
Boost (B1) đã có lộ trình 94 buổi, bản đồ PET và gói bài tập PRE/POST-LESSON từng buổi. Foundation, IELTS Skills up hiện "đang cập nhật" lộ trình (bài luyện theo Unit đã có trong Phòng thi ảo).

## Cấu trúc thư mục
```
index.html, assets/       Bảng điều khiển (app.js, style.css, img/)
assets/config.js          URL máy chủ tài khoản (Apps Script)
assets/core.js            Phiên đăng nhập + đồng bộ tiến độ (dùng cả ở phong-thi/)
assets/account.js         Trang đăng nhập, Góc của em, Lớp của tôi, Quản lý
server/                   Code.gs (Google Apps Script) + HUONG-DAN.md cách cài
data/data.js              Dữ liệu các khoá (sinh từ tools/build_all.py)
phong-thi/                Phòng thi ảo · phong-thi/ket/ Kho đề KET · phong-thi/pet/ Kho đề PET (tests/<chủ đề>.json; chạy tools/build_pet.py sau khi sửa)
tai-lieu/                 Tài liệu chương trình
tools/                    Script sinh data.js (build_boost.py: thêm khoá Boost từ tools/boost/)
```
## Tài khoản
Lưu trong Google Sheet riêng của trung tâm qua Google Apps Script – xem [server/HUONG-DAN.md](server/HUONG-DAN.md).
Quản lý tạo mã giáo viên → giáo viên tạo lớp và cấp mã từng học sinh → học sinh kích hoạt mã, đặt mật khẩu.
Khi học sinh đã đăng nhập, bài tập đã tick, sao Phòng thi ảo, điểm đề KET và ngày học tự đồng bộ lên Sheet.
Khi `assets/config.js` chưa có URL, website vẫn chạy và tiến độ chỉ lưu trên trình duyệt.

## Giao trò chơi theo Unit: cô tự chọn chủ đề và số câu

Trong **Kho bài tập → Phòng thi ảo theo Unit**, các trò Thẻ từ vựng, Listen & Click, Lật thẻ, Đoán chữ, Taboo, Ngữ pháp, Tìm lỗi sai, Mở ô bí mật, Ai là triệu phú, Jeopardy, Speed mở màn chọn:
chủ đề (một hoặc nhiều Unit cùng cấp độ), rồi tick từng từ vựng / câu ngữ pháp. Số câu = số mục đã tick (có nút lấy ngẫu nhiên N câu cho nhanh).
Link giao bài mang danh sách đã chọn (`&w=bộ.chỉ-số~…&g=bộ.chỉ-số~…`), cả lớp làm đúng bộ câu đó, chỉ đảo thứ tự.
Nội dung cho màn chọn nằm ở `phong-thi/content-units.json`; sửa từ vựng/ngữ pháp trong `phong-thi/index.html` thì chạy lại `node tools/dump_unit_content.js`.

## Kho đề KET: Đề tổng hợp (không theo chủ điểm)

`phong-thi/ket/tests/t00-1.json … t00-25.json` (+ `tests/exp/t00-N.json` giải thích & từ vựng): đề trộn nhiều chủ điểm, đủ Reading & Writing 7 part,
Listening 5 part, Speaking 2 part theo format A2 Key for Schools hiện hành. Mã chủ điểm `"00"` → hiển thị "Đề tổng hợp N" (trang KET, Phòng thi, Kho bài tập giáo viên, chọn part lẻ).
Thêm đề mới: tạo `t00-26.json` cùng cấu trúc, thêm vào `tests/index.json` và `catalog.json` (`["t00-26","00",26,"Tên đề"]`).
Audio: chưa có mp3 riêng nên dùng giọng trình duyệt; khi có mp3 Gemini, khai báo trong `ket-audio/audio/index.json` với khoá `"mix:t00-N"`.

## Kho đề KET: giao part lẻ từ nhiều đề

Trong **Kho bài tập → Kho đề KET**, mỗi đề có hàng nút P1…P7 (Reading/Writing), P1…P5 (Listening) và Nói. Cô bấm chọn các part ở một hoặc nhiều đề,
giỏ chọn hiện ở dưới, bấm **"✓ Giao N part đã chọn"**. Link dạng `phong-thi/ket/#bo/t04-1.rw1.rw2~t05-1.l3~t06-2.l3`.
Học sinh mở link thấy danh sách part theo từng đề; trong đề chỉ hiện đúng các part được giao (và nút làm liền các part đó), part khác khoá.
Điểm gửi riêng từng part (`Đề 4.1 · Reading & Writing – Part 1`), tiến độ bài = số part đã làm / số part được giao.

## Quyền làm đề (Luyện đề, Kho đề KET, Kho đề PET)
Học sinh **không tự mở** được đề. Đề chỉ mở khi giáo viên giao bài có link vào Phòng thi (chọn từ "Kho bài tập": Kho đề KET, Kho đề PET, Phòng luyện đề nhanh) và:
- hôm nay nằm trong khoảng **ngày giao → hạn nộp**;
- bài **không bị khoá** (nút 🔒 Khoá quyền làm / 🔓 Mở quyền làm trong mục Giao bài; có thể giao trước rồi mở sau);
- đúng **chế độ** giáo viên chọn: Luyện tập + Kiểm tra, chỉ Kiểm tra, hoặc chỉ Luyện tập.

Giao một phần (vd. KET Đề 1.1 · Listening) thì chỉ phần đó mở; giao cả đề thì mở mọi phần. Giáo viên, cố vấn, quản lý mở được mọi đề để xem trước. Luyện tập theo Unit, Thách đấu, Hồ sơ vẫn tự do.
Kiểm tra quyền nằm trong `assets/core.js` (`IVY_CORE.grants()` / `allowed()`), máy chủ lưu thêm cột `khoa`, `che_do` ở trang tính BaiTap.

## Web Ôn thi chuyên Anh (`on-chuyen/`)
Ghép từ repo `IVYONCHUYEN/ivy-on-chuyen` (12/2026). Vẫn dùng máy chủ Apps Script và tài khoản riêng (`on-chuyen/config.js`).
`on-chuyen/ns.js` tách dữ liệu trình duyệt (tiền tố `oc:`) để không đè lên IVY Teen – mọi trang HTML mới trong `on-chuyen/` phải nạp `ns.js` đầu tiên.
Các GitHub Actions của web này nằm ở `.github/workflows/oc-*.yml` (chạy trong thư mục `on-chuyen/`), cần secret `GEMINI_API_KEY`.

## Chấm điểm bài làm trên web (12/2026)
Khi học sinh làm xong một phần trong **Phòng thi ảo** (trạm theo Unit, phòng luyện đề nhanh), **Kho đề KET** hoặc **Kho đề PET**, trang tự gửi kết quả về mọi bài thầy cô giao có link khớp (`IVY_CORE.reportWork` trong `assets/core.js`):
- Học sinh thấy ngay bảng góc phải: % phần vừa làm, số câu đúng, cả bài đã làm bao nhiêu phần và điểm TB, nút **Nộp bài cho thầy cô**.
- Giáo viên (tab Giao bài): thẻ bài nộp hiện % và số phần đã làm; bảng **📊 Kết quả làm bài trên web** cho cả lớp (cả em chưa nộp); bấm vào em để xem **từng câu em trả lời / đáp án / đúng sai**; nút **🔎 Phân tích câu sai nhiều** cho cả lớp; nút "Dùng điểm web" khi chấm.
- Làm lại: lưu lần mới nhất + điểm cao nhất + số lần làm. Bài viết/nói lưu nguyên văn (bài nói lưu lời nhận dạng được) để giáo viên tự chấm.
- Máy chủ: trang tính **KetQuaWeb**, thao tác `webResult`, `webDetail` (`server/Code.gs`).
- Đề KET/PET phần Speaking chọn từ kho mặc định nộp bằng **Ghi âm**; PET Writing mặc định **Viết + Ảnh**.
