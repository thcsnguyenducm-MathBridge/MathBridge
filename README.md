# MathBridge Tân Thành — Phiên bản 1

Website học Toán bằng tiếng Anh cho lớp 6, 7, 8, 9, sử dụng danh mục chương/bài từ bốn tài liệu hướng dẫn dạy học Toán bằng tiếng Anh do nhà trường cung cấp.

## Chạy thử
- Giải nén thư mục.
- Mở terminal tại thư mục dự án.
- Chạy `python -m http.server 8000`.
- Truy cập `http://localhost:8000`.

Không nên mở trực tiếp `index.html` bằng `file://` vì trình duyệt có thể chặn tải `data/content.json`.

## Triển khai Netlify
1. Đưa toàn bộ thư mục này lên GitHub hoặc kéo thả thư mục vào Netlify.
2. Build command để trống.
3. Publish directory: `.`.
4. Sau khi deploy, kiểm tra trang chủ, bộ lọc lớp, từ điển, bài tập và Math Lab.

## Tài khoản và dữ liệu trực tuyến
Tài khoản quản trị dự kiến: `ninhngocvinh@gmail.com`.
Phiên bản hiện tại chưa bật xác thực thật, phân quyền, cơ sở dữ liệu hay đồng bộ kết quả. Cần tạo dự án Supabase, cấu hình URL/anon key, bảng dữ liệu và chính sách RLS; sau đó mới tích hợp đăng nhập an toàn. Không đưa mật khẩu hoặc service-role key vào mã nguồn công khai.

## Tình trạng nội dung
- Đã dựng danh mục chương/bài theo tài liệu Toán 6, 7, 8, 9 bằng tiếng Anh.
- Có từ điển thuật ngữ mẫu, câu giao tiếp lớp học, phiếu bài tập mẫu, câu hỏi tương tác và Math Lab cơ bản.
- Nội dung bài học chi tiết, ngân hàng bài tập đầy đủ, đáp án chính thức và giáo án theo từng bài cần tiếp tục biên tập/đối chiếu với SGK Kết nối tri thức với cuộc sống đang dùng tại trường trước khi công bố rộng rãi.

## Công nghệ
HTML, CSS, JavaScript thuần; không cần build step. Có thể triển khai trên Netlify.

## Nhận diện trường
Đã tích hợp logo Trường THCS Tân Thành vào thanh thương hiệu, khu vực trang chủ, chân trang và favicon.

## Cập nhật giao diện Chương trình
Mục Chương trình dùng tab Khối lớp 6-9, danh sách chương và từng bài học; mỗi bài có nút Từ vựng và Thiết kế theo bố cục tham chiếu do người dùng cung cấp.

## Thiết kế kế hoạch bài dạy v3
Đã bổ sung form chọn khối/chương/bài, thời lượng, mức độ tích hợp tiếng Anh, tiết PPCT, giáo viên, ngôn ngữ hiển thị, mục tiêu bổ sung; tạo bản KHBD, bản tiếng Anh, phiếu bài tập, nhập dữ liệu SGK JSON và xuất tệp Word .docx có thể chỉnh sửa/ in PDF. Bộ xuất .docx được tạo trực tiếp trên trình duyệt, không cần thư viện CDN bên ngoài.

## PowerPoint Studio v4
Giao diện studio theo quy trình 6 bước: chọn bài/nhập giáo án, phân tích mục tiêu và kiến thức, cấu hình ngôn ngữ/số slide/template, biên tập kịch bản, chỉnh sửa và xem trước, xuất PowerPoint .pptx. Có 6 template, 3 tab (Thiết kế bài giảng, My Lessons, Hướng dẫn). My Lessons lưu cục bộ trên trình duyệt. Xuất .pptx sử dụng PptxGenJS từ CDN; cần kết nối Internet khi xuất. PDF/DOCX/PPTX upload chưa được trích xuất tự động trong bản này; hỗ trợ TXT và dán nội dung.

## Thư viện bài mẫu v5
Thiết kế lại theo giao diện tham chiếu: thanh chọn khối 6–9, thẻ bài mẫu theo khối và trang chi tiết từng bài. Mỗi khối có 3 bài mẫu khởi đầu; mỗi bài có mục tiêu, từ vựng Anh–Việt, ví dụ minh họa, bài tập, đáp án, lỗi thường gặp và phiếu bài tập. Đây là bộ nội dung mẫu ban đầu, cần tiếp tục mở rộng và đối chiếu SGK Kết nối tri thức với cuộc sống trước khi sử dụng chính thức.

## Math Lab v6
Nâng cấp Math Lab theo giao diện mô phỏng hai cột: bộ chọn 11 mô phỏng, vùng minh họa SVG, thanh trượt điều chỉnh tham số, công thức và các chỉ số được cập nhật trực tiếp. Các mô phỏng gồm trục số, phân số, số nguyên, tỉ lệ, hàm số bậc nhất, định lí Pythagore, tam giác, hình tròn, hình quạt, thống kê và xác suất. Có câu hỏi khám phá song ngữ và nút đọc tiếng Anh chuẩn/chậm.

## Bài tập tương tác v7
Thay màn hình Quick Check mẫu bằng giao diện hai phần theo ảnh tham chiếu: (1) trắc nghiệm từ vựng theo khối 6–9 và bài học, 8 câu mỗi lượt, phản hồi đúng/sai tức thì, điểm số và phát âm tiếng Anh; (2) bài tính tự sinh theo chủ đề, đáp số tự luận, kiểm tra tự động, gợi ý và tạo câu mới. Ngân hàng từ vựng khởi đầu có 8 thuật ngữ mỗi khối; bài toán tự sinh hỗ trợ phương trình, số tự nhiên, phân số, số nguyên, phần trăm, biểu thức đại số và hình học.

## Phiếu bài tập & đề – phiên bản 8
Giao diện được thiết kế lại theo mẫu tham chiếu: tab Theo bài học/Theo dạng toán; bộ lọc khối, chương, bài và số câu; tạo phiếu in được; phần đáp án/lời giải ẩn hiện; hỗ trợ in hoặc lưu thành PDF qua trình duyệt. Danh sách chương và bài được lấy từ data/content.json hiện có của website. Bộ câu hỏi hiện là câu hỏi mẫu/tự sinh, cần tiếp tục đối chiếu PPCT và SGK trước khi dùng làm đề kiểm tra chính thức.

## Cập nhật PPCT Toán 2026–2027
- Đã nhập dữ liệu từ 4 tệp PPCT Toán lớp 6, 7, 8, 9 do Trường THCS Tân Thành cung cấp.
- Mục Phiếu bài tập & đề lấy danh sách bài học, phân môn, yêu cầu cần đạt, tiết PPCT và nội dung tích hợp năng lực số/AI từ dữ liệu PPCT.
- Câu hỏi hiện là bộ sinh bài tập mẫu theo một số dạng kiến thức phổ biến; cần rà soát chuyên môn, mở rộng ngân hàng và đối chiếu SGK trước khi dùng làm đề đánh giá chính thức.


## Phiên bản 10 — Từ vựng đầy đủ theo từng bài
- Bổ sung `data/vocabulary_by_lesson.json`, gồm dữ liệu theo từng bài của cả bốn khối: 43 bài lớp 6, 37 bài lớp 7, 39 bài lớp 8 và 32 bài lớp 9 (tổng 151 bài theo bộ dữ liệu nguồn).
- Trong mục **Chương trình**, nút **Từ vựng** của từng bài mở đúng nội dung từ vựng của bài đó; không còn chỉ hiện lời nhắc hoặc từ vựng mẫu chung.
- Lớp 9 hiển thị bảng ba cột English – Vietnamese – Example sentence. Lớp 6–8 hiển thị phần Key Vocabulary trích xuất theo bài, giữ nội dung nguồn và xuống dòng để dễ đọc.
- Các chức năng đã có ở v9 (PPCT 2026–2027, soạn giáo án, PowerPoint Studio, thư viện bài mẫu, Math Lab, bài tập tương tác, phiếu bài tập) được giữ nguyên.
- Lưu ý: phần trích xuất PDF lớp 6–8 giữ văn bản của bảng nguồn nhưng một số ô có thể xuống dòng do bố cục PDF; cần đối chiếu PDF gốc khi cần bản trình bày nguyên dạng.

## Cập nhật trên Netlify
1. Tải ZIP v10 và giải nén.
2. Mở thư mục `mathbridge-tan-thanh` bên trong thư mục vừa giải nén.
3. Vào Netlify Drop hoặc trang Deploys của đúng site, kéo thả **toàn bộ thư mục `mathbridge-tan-thanh`** (không chỉ riêng file JSON).
4. Chờ deploy hoàn tất rồi mở website, vào **Chương trình** → chọn lớp → nhấn **Từ vựng** ở một bài để kiểm tra.


## v11 – Tiếng Anh Toán học đầy đủ khối 6–9
- Danh mục 151 bài theo tài liệu hướng dẫn môn Toán bằng tiếng Anh (khối 6: 43; khối 7: 37; khối 8: 39; khối 9: 32).
- Từ điển tổng hợp 1.035 thuật ngữ trích từ mục Key Vocabulary, gắn các bài có xuất hiện thuật ngữ.
- Mỗi bài có bảng thuật ngữ, nghĩa tiếng Việt, ví dụ và nút nghe chuẩn/nghe chậm.
- IPA để trống khi chưa có dữ liệu phát âm đã kiểm chứng; không tự tạo phiên âm.

## v12 — PWA, trải nghiệm di động và kiểm soát chất lượng
- Bổ sung `manifest.webmanifest`, biểu tượng ứng dụng SVG và `service-worker.js`; ứng dụng có thể được cài từ trình duyệt tương thích khi triển khai trên HTTPS.
- Bổ sung hướng dẫn cài đặt theo nền tảng: Android/Chrome dùng lời nhắc cài đặt của trình duyệt; iPhone/iPad dùng Safari → Chia sẻ → Thêm vào màn hình chính.
- Service Worker lưu khung ứng dụng và dữ liệu chương trình/từ vựng để hỗ trợ mở lại khi mất kết nối. Nội dung mới có thể cần kết nối mạng để cập nhật; không cam kết toàn bộ tính năng hoạt động ngoại tuyến.
- Bổ sung lối vào theo nhóm học sinh, giáo viên và quản lý học liệu. Đây là điều hướng theo chức năng, chưa phải hệ thống tài khoản hay phân quyền.
- Tăng khả năng thao tác trên điện thoại, vùng chạm, trạng thái focus bàn phím và hỗ trợ giảm chuyển động theo thiết lập thiết bị.
- Các mục từ vựng chưa có IPA/ví dụ hoặc chưa gắn được với bài học được liệt kê trong `QUALITY_AUDIT_V12.md`; không tự suy diễn thành dữ liệu đã kiểm chứng.
- Chưa bật đăng nhập, phân quyền, đồng bộ kết quả hoặc lưu dữ liệu học sinh trên máy chủ. Không nhập thông tin cá nhân nhạy cảm của học sinh vào website cho đến khi hoàn tất xác thực, cơ sở dữ liệu và chính sách bảo vệ dữ liệu.
- Trước khi đưa lên website chính thức, cần deploy preview HTTPS và kiểm thử thực tế trên Android Chrome, iPhone Safari, máy tính; kiểm tra cập nhật service worker, cài đặt, cache, điều hướng và các chức năng hiện hữu.


## v12.1 — Bổ sung nội dung và theo dõi tiến độ
- Bổ sung ví dụ tiếng Anh cho các dòng từ vựng bị thiếu; từ “scale” được cập nhật tại các bài có xuất hiện trong lớp 6 và lớp 8.
- Liên kết mục từ điển lớp 9 “linear equation” tới Bài 1 (linear equations and systems in two variables), “square root” tới Bài 7 (square roots and square root expressions).
- Bổ sung đánh dấu hoàn thành bài học và thanh tiến độ 151 bài. Dữ liệu tiến độ hiện chỉ lưu cục bộ trên trình duyệt, chưa đồng bộ.
- Bổ sung supabase/schema.sql làm cấu trúc khởi tạo an toàn cho hồ sơ, tiến độ và kết quả luyện tập; bật RLS và chính sách truy cập theo người dùng.
- CHƯA HOÀN TẤT: 1.035 dòng từ điển chưa có IPA được kiểm chứng. Chưa kích hoạt đăng nhập và đồng bộ trực tuyến vì chưa có Supabase Project URL và anon key của trường. Không đưa service-role key vào frontend.


## Cập nhật bộ xuất giáo án Word — 19/12/2026
- Đã thay bộ xuất HTML giả lập .doc bằng gói Office Open XML .docx thực, tạo trực tiếp trong trình duyệt.
- Tệp .docx giữ cấu trúc tiêu đề, đoạn văn, chữ đậm/nghiêng, bảng và ngắt trang theo tiết; dùng Times New Roman cỡ 13pt, khổ A4.
- Hai nút tải giáo án và phiếu bài tập đều xuất .docx; không phụ thuộc CDN.
- Cần kiểm thử mở tệp trên Microsoft Word và LibreOffice ở bước preview trước khi phát hành.


## Kiểm tra chất lượng tự động
- Đã bổ sung workflow GitHub Actions `.github/workflows/quality-check.yml` để kiểm tra cú pháp JavaScript, cú pháp JSON và tính toàn vẹn các tệp chính khi push hoặc tạo pull request.
- Script `scripts/quality-check.mjs` kiểm tra các tệp lõi, tài nguyên PWA, biểu tượng trong manifest và các thành phần xuất DOCX.
- Workflow đã được thêm vào nhánh audit; cần xác nhận Actions được bật và có lần chạy xanh trong GitHub trước khi xem đây là kiểm thử tự động đã thông qua.
