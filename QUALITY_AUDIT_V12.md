# Rà soát chất lượng nội dung và kỹ thuật — MathBridge Tân Thành v12

## 1. Phạm vi dữ liệu đã kiểm kê
Bản rà soát dựa trên các tệp dữ liệu hiện có trong repository:
- `data/content.json`
- `data/vocabulary_by_lesson.json`
- `data/ppct_2026_2027.json`
- Tài liệu hướng dẫn Toán bằng tiếng Anh lớp 6, 7, 8, 9 do nhà trường cung cấp.

## 2. Kiểm kê cấu trúc
| Khối | Số chương | Số bài trong danh mục tiếng Anh |
|---|---:|---:|
| 6 | 9 | 43 |
| 7 | 10 | 37 |
| 8 | 10 | 39 |
| 9 | 10 | 32 |
| **Tổng** | **39** | **151** |

Dữ liệu từ vựng theo bài có 1.268 dòng/lượt thuật ngữ (lớp 6: 326; lớp 7: 320; lớp 8: 315; lớp 9: 307). Đây là số lượt xuất hiện theo bài, không phải số từ khác nhau.

Từ điển tổng hợp có 1.035 dòng theo cặp khối lớp–thuật ngữ; sau chuẩn hóa có khoảng 839 thuật ngữ phân biệt. Các con số này cần được hiểu theo đúng phạm vi thống kê, vì cùng một thuật ngữ có thể xuất hiện ở nhiều khối hoặc nhiều bài.

## 3. Những điểm đã phát hiện cần xử lý
1. Cả 1.035 dòng từ điển tổng hợp hiện chưa có dữ liệu IPA đã kiểm chứng. Giao diện cần hiển thị trạng thái chưa có IPA, không tự sinh phiên âm.
2. Đã bổ sung ví dụ tiếng Anh cho các dòng từ vựng thiếu ví dụ theo đúng ngữ cảnh bài học. Từ “scale” xuất hiện ở cả lớp 6 và lớp 8 nên cả hai dòng đã được bổ sung.\n\n3. Hai thuật ngữ lớp 9 đã được liên kết: “linear equation” tới Bài 1 (phương trình bậc nhất hai ẩn) và “square root” tới Bài 7 (căn bậc hai và biểu thức chứa căn).\n\n4. Còn tồn tại vấn đề: 1.035 dòng từ điển tổng hợp chưa có IPA được kiểm chứng. Không được coi là đã hoàn tất.\n\n5. Có 6 dòng từ vựng theo bài thiếu ví dụ ban đầu (đã bổ sung):
   - Lớp 6: “midpoint of a line segment” — trung điểm của một đoạn thẳng.
   - Lớp 8: “scale” — tỷ lệ; “axis (plural: axes)” — trục tọa độ; “dependent variable” — biến phụ thuộc; “independent variable” — biến độc lập; “straight line” — đường thẳng.

4. PPCT 2026–2027 có số tiết/bài phân phối theo tiến trình dạy học, không được đồng nhất với 151 bài trong tài liệu hướng dẫn Toán bằng tiếng Anh. Cần ánh xạ từng nội dung, yêu cầu cần đạt và tiết PPCT trước khi gắn nhãn “đã đối chiếu”.

## 4. Nguyên tắc biên tập nội dung
- Giữ nguyên thuật ngữ và tổ chức bài học từ tài liệu nguồn khi trích xuất.
- Không tự thêm IPA nếu chưa đối chiếu từ điển phát âm đáng tin cậy.
- Ví dụ bổ sung phải được giáo viên Toán/tiếng Anh kiểm tra và ghi nhận nguồn hoặc trạng thái biên soạn.
- Bài mẫu, câu hỏi tự sinh, giáo án mẫu và phiếu bài tập không được giới thiệu là đề/đáp án chính thức.
- Nên gắn nhãn nội dung: “Trích từ tài liệu nhà trường”, “Đã đối chiếu SGK/PPCT”, “Giáo viên biên soạn”, “Mẫu tham khảo”, “Cần rà soát”.

## 5. Theo dõi tiến độ học tập\n- Đã bổ sung chức năng đánh dấu hoàn thành từng bài học và thanh tiến độ 151 bài.\n- Tiến độ hiện lưu bằng localStorage trên trình duyệt/thiết bị hiện tại; không đồng bộ giữa thiết bị, không phải hồ sơ học tập có xác thực.\n- Đã bổ sung SQL khởi tạo Supabase trong supabase/schema.sql với bảng hồ sơ, tiến độ và lượt làm bài; bật Row Level Security và chính sách người dùng chỉ đọc/ghi dữ liệu của chính mình.\n- Chưa kết nối Supabase vì cần URL và anon key của dự án trường; chưa có tài khoản đăng nhập hoạt động, chưa thể đồng bộ tiến độ từ xa. Không được nhập service-role key vào mã nguồn frontend.\n\n## 6. PWA và bảo mật
- Đã thêm manifest, SVG app icon, service worker, cache shell và cache dữ liệu cùng origin.
- Cache ngoại tuyến không bao gồm CDN bên ngoài; xuất PowerPoint qua thư viện CDN có thể vẫn cần Internet.
- Chưa có xác thực người dùng, phân quyền thật, cơ sở dữ liệu máy chủ, sao lưu hoặc đồng bộ tiến độ.
- Không lưu hoặc công khai hồ sơ cá nhân, điểm số hay dữ liệu định danh học sinh trước khi hoàn thiện kiểm soát truy cập và bảo vệ dữ liệu.

## 7. Việc cần kiểm thử trước phát hành
- Triển khai preview qua HTTPS.
- Kiểm tra cài đặt trên Android Chrome và iPhone Safari.
- Kiểm tra biểu tượng, tên ứng dụng, chế độ standalone, cập nhật service worker và tải lại phiên bản mới.
- Thử mở lại khi offline; xác nhận các phần cần mạng hiển thị thông báo phù hợp.
- Kiểm tra toàn bộ điều hướng, tìm kiếm, từ điển, bài học, soạn giáo án, PowerPoint, thư viện, Math Lab, bài tập và in phiếu trên màn hình nhỏ.
- Đối chiếu nội dung các bài với tài liệu nguồn trước khi chuyển nhãn sang “đã kiểm chứng”.

## 8. Kết luận
v12 hiện là nhánh nâng cấp và kiểm thử. Việc thêm PWA không đồng nghĩa website đã được phát hành/cài đặt thành công trên thiết bị. Chỉ xác nhận khả năng cài sau khi triển khai HTTPS và kiểm thử trên thiết bị thật. Dữ liệu IPA và đăng nhập/đồng bộ vẫn là các hạng mục chưa hoàn tất.


## 9. Cập nhật xuất giáo án DOCX — 19/12/2026
- Đã triển khai bộ tạo gói Office Open XML .docx phía trình duyệt, không dùng tệp HTML đổi đuôi.
- Có cấu trúc tiêu đề, đoạn, bảng, chữ đậm/nghiêng và ngắt trang giữa các tiết; định dạng mặc định Times New Roman 13pt, khổ A4.
- Đã kiểm tra cú pháp JavaScript và kiểm tra tĩnh các thành phần gói ZIP/XML trong mã nguồn.
- CHƯA kiểm thử mở tệp bằng Microsoft Word/LibreOffice thực tế; cần kiểm tra ở môi trường preview trước khi tuyên bố hoàn tất phát hành.


## 10. Kiểm thử tự động trước Preview
- Đã thêm `.github/workflows/quality-check.yml` và `scripts/quality-check.mjs` trên nhánh audit.
- Phạm vi kiểm tra: `node --check app.js`, parse JSON của dữ liệu/manifest, sự tồn tại của tệp lõi và icon, sự đồng bộ APP_SHELL với service worker, và sự hiện diện của bộ xuất DOCX.
- Tại thời điểm rà soát, chưa nhận được workflow run cho commit mới; chưa thể đánh dấu CI là PASS. Cần xác nhận GitHub Actions đã bật và có run thành công.
- Kiểm thử giao diện trên trình duyệt, mở tệp DOCX bằng Word/LibreOffice và deploy Preview HTTPS vẫn chưa thực hiện trong môi trường này.


## 11. Cập nhật ngân hàng phiếu bài tập — 31/12/2026
- Mở rộng bộ sinh câu hỏi tiếng Anh theo chủ đề PPCT, bổ sung nhóm nội dung: số thập phân/căn thức, bất đẳng thức, đường thẳng song song và định lí, điểm/đường thẳng/tia/đoạn thẳng, đối xứng, hằng đẳng thức, phân thức đại số, hình khối và tứ giác, cung tròn/hình quạt, thống kê/tần số, xác suất, lãi kép, dữ liệu dân số và hoạt động trải nghiệm số.
- Bổ sung câu hỏi cho các bài luyện tập, ôn tập và kiểm tra; cập nhật nhãn tải giáo án/phiếu Word thành đúng định dạng .docx.
- Kiểm thử trực tiếp hàm sinh phiếu trên toàn bộ 260 mục PPCT: 69 bài lớp 6, 68 bài lớp 7, 61 bài lớp 8, 62 bài lớp 9. Mỗi mục sinh được 8 câu, có câu hỏi, đáp án và giải thích; không còn mục nào rơi vào nhánh “chưa có ngân hàng câu hỏi” trong phép thử này.
- Đã bổ sung kiểm tra độ phủ chủ đề PPCT vào scripts/quality-check.mjs. GitHub Actions run #29 (52879772589) hoàn tất SUCCESS: cú pháp JavaScript, JSON, cấu trúc tệp và kiểm tra độ phủ đều đạt.
- Phạm vi xác nhận: đây là câu hỏi tiếng Anh do MathBridge tạo theo chủ đề và PPCT, không phải bài tập được trích nguyên văn từ SGK. Giáo viên cần duyệt nội dung/đáp án trước khi giao học sinh.
- Chưa xác nhận giáo án cho toàn bộ bài đạt yêu cầu SGK. Mẫu KHBD-ĐS9 CHƯƠNG III của giáo viên đã được dùng làm chuẩn cấu trúc; cần có bản SGK/SGV đầy đủ lớp 6–9 để biên soạn hoạt động, ví dụ và bài tập theo đúng nguồn, không tự nhận nội dung sinh tự động là bài tập SGK.


## 12. Tích hợp nguồn SGK trực tuyến — 31/12/2026
- Đã tra cứu và lập danh mục 08 đầu sách Toán 6, 7, 8, 9 (mỗi khối tập 1 và tập 2) thuộc bộ Kết nối tri thức với cuộc sống.
- Đã thêm `data/sgk_sources.json` vào repository, ghi rõ tên sách, khối, tập, nhà xuất bản, đường dẫn trình đọc và tình trạng xác minh.
- Đã sửa ứng dụng để tải danh mục nguồn và hiển thị các liên kết tại mục “Nguồn và hướng dẫn”.
- Đã cập nhật service worker lên `v12-shell-21` để cache danh mục nguồn, đồng thời bổ sung quality-check xác nhận tệp dữ liệu có đủ 08 đầu sách và được đưa vào app shell.
- Nguồn đọc chính thức NXB/Hành trang số được ưu tiên. Một số đầu sách có thể yêu cầu tài khoản hoặc mã kích hoạt. Đường dẫn PDF từ thư viện bên thứ ba chỉ là nguồn dự phòng, không được xem là giấy phép tái phân phối.
- Các trình đọc OLM đã mở và xác nhận mục lục/nội dung Toán 7 tập 1, Toán 7 tập 2, Toán 8 tập 2, Toán 9 tập 1 và Toán 9 tập 2. Toán 6 tập 1 và Toán 8 tập 1 có bản PDF dự phòng nhận diện đúng bìa sách; Toán 6 tập 2 có danh mục Kho học liệu số dẫn tới Hành trang số.
- Việc có đường dẫn nguồn chưa đồng nghĩa đã hoàn thành biên soạn KHBD. Bước tiếp theo là khai thác từng bài, đối chiếu PPCT 2026–2027, xây dựng nhiệm vụ, câu hỏi gợi mở, sản phẩm, tiêu chí đánh giá và trích dẫn bài/trang; không sao chép nguyên văn sách có bản quyền.
