# Plan: Giới hạn thời lượng

| Task | File sẽ sửa | Kết quả mong đợi | Cách kiểm |
|---|---|---|---|
| 1 | server/duration.js | Hàm kiểm thời lượng nhận phòng và chọn tối đa 4 giờ cho Phòng Mai, 2 giờ cho phòng khác | Gọi hàm với 14, 15, 120, 121, 240, 241 phút cho đúng phòng |
| 2 | server/index.js | Đặt mới và đổi giờ đều lấy thông tin phòng rồi kiểm theo giới hạn; đổi giờ vẫn giữ lịch cũ nếu bị từ chối | Kiểm API Phòng Mai 4 giờ thành công, Phòng Sen 2 giờ 1 phút bị từ chối và lịch cũ còn |
| 3 | docs/specs/duration-limit.md | Đã ghi rõ quy tắc theo phòng và quy tắc lịch đã đặt / lịch chủ động đổi giờ | Đối chiếu spec trước khi chạy code |
| 4 | không sửa | Build sạch | `npm run build` |

## Trường hợp không đạt bản cũ cần sửa
- Tiêu chí 3 của spec cũ không đạt: đặt 08:00-12:00 qua thao tác đổi giờ cho Phòng Sen đã được chấp nhận thay vì bị từ chối.
- Cần thêm kiểm duration vào luồng `PATCH /api/bookings/:id/reschedule` trước khi hủy hoặc chèn lịch thay thế.
