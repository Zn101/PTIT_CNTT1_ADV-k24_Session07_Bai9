# Spec: Giới hạn thời lượng một lịch

## Vấn đề
Có người giữ phòng cả ngày rồi chỉ dùng một tiếng.

## Phạm vi
- Làm: đặt mới và đổi giờ phải kiểm giới hạn theo phòng.
  - Phòng Mai: tối thiểu 15 phút và tối đa 4 giờ.
  - Phòng Sen và Phòng Trúc: tối thiểu 15 phút và tối đa 2 giờ.
- Các phòng khác: nếu có trong hệ thống thì dùng giới hạn 2 giờ.
- Không làm: hạn mức theo người.

## Hành vi
- Lịch quá ngắn hoặc quá dài thì không lưu, hiện lời báo nói rõ giới hạn.
- Với Phòng Mai, lời báo tối đa ghi "Mỗi lịch dài tối đa 4 giờ".
- Với Phòng Sen và Phòng Trúc, lời báo tối đa ghi "Mỗi lịch dài tối đa 2 giờ".
- Các lịch đã đặt trước khi thay đổi spec không được tự động sửa, hủy hoặc ràng buộc lại.
- Khi chủ động đổi giờ một lịch đã có, giới hạn mới của phòng áp dụng; nếu bị từ chối thì lịch cũ giữ nguyên.

## Tiêu chí nghiệm thu
1. Đặt 09:00-11:00 thì thành công; đặt 09:00-11:01 thì bị từ chối.
2. Đặt 09:00-09:15 thì thành công; đặt 09:00-09:14 thì bị từ chối.
3. Tại Phòng Mai, đặt mới 09:00-13:00 thì thành công.
4. Tại Phòng Mai, đổi giờ thành 09:00-13:01 thì bị từ chối, lịch cũ giữ nguyên.
5. Tại Phòng Sen, đổi giờ thành 08:00-12:00 thì bị từ chối, lịch cũ giữ nguyên.
