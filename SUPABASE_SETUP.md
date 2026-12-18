# Kế hoạch tích hợp Supabase (chưa kích hoạt)
- Authentication: Email OTP hoặc magic link cho tài khoản giáo viên/học sinh.
- Profiles: email, display_name, role (admin/teacher/student), grade, class_code.
- Classes: lớp học, giáo viên phụ trách.
- Enrollments: học sinh thuộc lớp.
- Learning progress: bài đã học, điểm, thời gian hoàn thành.
- Worksheets / questions / attempts: ngân hàng câu hỏi và kết quả làm bài.
- Bật Row Level Security cho mọi bảng; admin/teacher/student có chính sách riêng.
- Tạo tài khoản admin bằng invite/allowlist email `ninhngocvinh@gmail.com`.
Không sử dụng email này như một cơ chế xác thực duy nhất; cần xác minh email qua Supabase Auth.
