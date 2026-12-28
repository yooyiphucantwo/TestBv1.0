# Nghiệm thu bản 1.0

**Chưa đạt phát hành:** game chưa từng được chạy trên trình duyệt hay thiết bị thật.

## Cách đã kiểm tra
- Tĩnh: cú pháp JS, JSON manifest, không có tên biến chưa khai báo (tsc), mặt bằng 29 món không chồng nhau.
- Chạy thật: chưa (môi trường làm việc không tải được thư viện 3D).

## Trạng thái (theo đọc mã, chưa chạy)
| Hạng mục | Trạng thái |
|---|---|
| Nhà, kho, sân, hàng xóm | Partial: thiếu normal/AO map, chi tiết trang trí; chưa rà z-fighting |
| Điều khiển, vật lý, tương tác | Partial: chưa có ngăn kéo, va chạm cánh tủ |
| NPC, hồ sơ, hội thoại, chat | Partial: mô hình tạm, hoạt ảnh tự tạo, thoại nhóm một đoạn |
| Điện thoại, Album, Camera | Partial: chưa có widget, cử chỉ vuốt |
| TV, video | Code xong, chưa thử |
| Cốt truyện 6–7 phút | Code xong, chưa chạy toàn tuyến |
| Responsive, cài đặt, lưu | Partial: chưa có instancing, lazy-load, migration |
| Model anime có xương khớp | Blocked: cần tệp GLB có quyền dùng |
| Video, ảnh | Blocked: bạn cần tự thêm |
| GitHub Pages, không Workflows | Code xong, chưa triển khai |

## Khác yêu cầu gốc
- Thời lượng 6–7 phút thay cho hệ số 2,5 (theo yêu cầu mới).
- Mã game còn nằm chủ yếu trong `js/game.js`, chưa chia module theo từng hệ thống.
- Trang cá nhân Facebook, TikTok, Google không nhúng được.
