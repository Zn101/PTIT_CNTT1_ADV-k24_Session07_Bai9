# Nhật ký làm việc với AI

## Yêu cầu

Đổi giới hạn thời lượng đặt phòng theo tin nhắn mới của chị Linh:

- Phòng Mai cho đặt tối đa 4 giờ.
- Phòng Sen và Phòng Trúc vẫn tối đa 2 giờ.
- Các lịch đã đặt trước đó không được tự động sửa.

## Quy trình bắt buộc

AI đã thực hiện theo thứ tự:

1. Kiểm tra bản đang chạy với spec cũ.
2. Sửa spec.
3. Lập lại plan.
4. Sửa code.
5. Kiểm tra theo spec mới.

## Kiểm tra bản cũ

Đã thử đủ ba tiêu chí nghiệm thu của spec cũ:

| Tiêu chí | Kết quả |
|---|---|
| Đặt 09:00-11:00 thành công; đặt 09:00-11:01 bị từ chối | Đạt |
| Đặt 09:00-09:15 thành công; đặt 09:00-09:14 bị từ chối | Đạt |
| Đổi giờ một lịch thành 08:00-12:00 bị từ chối và lịch cũ giữ nguyên | Không đạt |

Ghi nhận: thao tác đổi giờ 4 tiếng ở bản cũ đã được chấp nhận thay vì bị từ chối.

## Cập nhật spec

AI đã thêm các quy tắc sau:

- Phòng Mai tối đa 4 giờ.
- Phòng Sen và Phòng Trúc tối đa 2 giờ.
- Các phòng khác trong hệ thống dùng giới hạn mặc định 2 giờ.
- Lịch đã đặt trước đó không được tự động sửa hoặc hủy.
- Khi chủ động đổi giờ, giới hạn mới của phòng được áp dụng.
- Nếu đổi giờ bị từ chối, lịch cũ phải được giữ nguyên.
- Thêm tiêu chí: Phòng Mai đổi từ 09:00-13:00 thành 09:00-13:01 thì bị từ chối.

Tài liệu được sửa tại `docs/specs/duration-limit.md`.

## Plan được lập lại

AI đã cập nhật `docs/plans/duration-limit.md` để bao gồm:

- Sửa hàm kiểm thời lượng theo tên phòng.
- Sửa luồng đặt mới và đổi giờ.
- Bổ sung kiểm tra lỗi ở tiêu chí 3 của spec cũ không đạt.
- Chạy build để xác nhận ứng dụng còn build sạch.

## Sửa code

- `server/duration.js`
  - Thêm giới hạn 240 phút cho Phòng Mai.
  - Giữ giới hạn 120 phút làm mặc định cho các phòng khác.
  - Thêm lời báo tiếng Việt riêng cho giới hạn 4 giờ và 2 giờ.
- `server/index.js`
  - Khi đặt mới, lấy thông tin phòng và kiểm thời lượng theo phòng.
  - Khi đổi giờ, lấy tên phòng và kiểm thời lượng trước khi hủy hoặc chèn lịch thay thế.
  - Nếu bị từ chối, API không thay đổi lịch cũ.

## Kiểm tra mới

Đã chạy lại API sau khi sửa code:

| Phòng | Thao tác | Thời lượng | Phải thấy | Thấy |
|---|---|---|---|---|
| Phòng Mai | đặt mới | 4 giờ | thành công | Thành công |
| Phòng Sen | đổi giờ | 2 giờ 1 phút | từ chối, lịch cũ còn | Từ chối HTTP 400; lịch cũ giữ nguyên |
| Phòng Mai | đổi giờ | 4 giờ 1 phút | từ chối, lịch cũ còn | Từ chối HTTP 400; lịch cũ giữ nguyên |

Đã chạy `npm ci` để khôi phục dependencies theo lockfile, rồi chạy `npm run build`; kết quả build thành công.

## Dọn dữ liệu thử nghiệm

AI đã dùng [server/db.js](C:\Users\hungt\Downloads\homework-session-07-bank\ex09\app\server\db.js) để truy cập cơ sở dữ liệu và dọn các lịch tạo trong quá trình thử nghiệm.

- Đã khôi phục lịch gốc số 1 về giờ 09:00-10:00 và bỏ trạng thái hủy.
- Đã xóa các lịch thử nghiệm số 4, 5, 6 và 7.
- Giữ lại ba lịch ban đầu của cơ sở dữ liệu.
