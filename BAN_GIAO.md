# Bàn giao Quạt Mo Đại Chiến

**Mốc 30/11/2026.** Workspace đang phát triển là `D:\TetProject\QuatMo`. Đây là game Phaser 4.2.1 đã có thể chơi. Bản mô tả ý tưởng ban đầu nằm ở [Documents/Quat_Mo_Dai_Chien.md](../Documents/Quat_Mo_Dai_Chien.md). Khi cập nhật game, lấy mã trong thư mục QuatMo làm căn cứ cho hành vi hiện tại.

## Bản đang chạy

- Mở [sảnh local](http://localhost:4173). Tại thời điểm bàn giao, endpoint này trả HTTP 200 và cả 8 test trong `npm.cmd test` đều đạt. Đã có tiến trình nghe cổng 4173; chỉ chạy `npm.cmd start` khi cần mở lại.
- Người chơi chọn một trong ba sân, đấu bot hoặc tạo phòng online bằng QR/link. Trong phòng có chat, đổi sân và sẵn sàng; trong trận có sticker nhanh, mất kết nối có thời gian giữ chỗ. Học chiêu hướng dẫn bằng chuyển động qua bốn bài thực hành.
- Ba sân hiện có là Sân đình đêm hội (biên trống), Đêm Noel (dội biên) và Phố đèn lồng (gió). Luật dùng chung gồm đón đúng nhịp, tích lực, đèn cuối và bàn vàng. Có ba mức bot, chỉnh riêng nhạc/hiệu ứng và bản HTML đấu máy tải về.
- Tài khoản, phiên đăng nhập, lịch sử, ví xu, XP và đồ đã mua lưu bằng SQLite ở `data/game.sqlite`. Người chơi có thể bắt đầu bằng khách rồi liên kết tài khoản. Phòng đang đấu nằm trong RAM của một tiến trình Node. Restart sẽ đóng phòng đang mở.

## Khi muốn sửa một tính năng

| Muốn thay đổi | Điểm bắt đầu | Kiểm tra sau khi sửa |
|---|---|---|
| Nhịp đỡ, lực quạt, trí thông minh của bot, luật lật kèo | `shared/engine.mjs`, `tests/engine.test.mjs` | Chạy lại test bắt đèn, bàn cuối, hòa và replay. Đấu một ván bot rồi thử lại cùng động tác trong phòng online. |
| Cảm ứng, tutorial, sticker, hiệu ứng và âm thanh | `public/court.mjs`, `court-art.mjs`, `court-sound.mjs`, `court.css` | Thử hai ngón đồng thời, xoay ngang và chơi cả khi tắt tiếng. |
| Sân mới | Danh mục và luật trong engine, tranh chọn sân ở `public/`, mục chọn sân trong `public/app.mjs`, phần vẽ sân và danh sách map cho kết quả bot trong `server/store.mjs` | Thử chọn sân từ sảnh, QR, bot offline và khôi phục phòng. Bổ sung asset vào `public/sw.js` và `server/offline.mjs`. |
| Trang phục, giá, thưởng level | `server/store.mjs` sở hữu catalog và giao dịch; `public/app.mjs` hiển thị tủ đồ | Thử mua khi thiếu xu, mua lại và đăng nhập lại. Test phát thưởng đúng một lần nằm ở `tests/store.test.mjs`. |
| Phòng, reconnect, chế độ đội | `server/rooms.mjs`, `public/lobby.mjs`, sau đó engine và HUD | Hiện chỉ có hai ghế. Để làm 2v2 cần đổi cả input theo ghế, tính bàn theo đội, camera và lưu kết quả cho bốn người. |

Sau khi thay asset hoặc module frontend, tăng phiên bản cache trong `public/sw.js`. Giữ tương thích database đã có khi đổi schema. Sao lưu trước khi sửa dữ liệu và dùng file DB riêng cho kiểm thử.

## Công việc tiếp theo

1. **Cho hai người chơi ngoài mạng LAN.** Làm theo [hướng dẫn triển khai](TRIEN_KHAI.md). Chưa có URL cloud cố định hoặc tài nguyên trả phí.
2. **Lấy phản hồi trên điện thoại thật.** Bản trước đã thử bằng hai phiên trình duyệt và giả lập cảm ứng. Ưu tiên một iPhone và một Android ở hai mạng khác nhau. Ghi sân, thiết bị, ai tạo phòng và tình huống gây lỗi để tái hiện.
3. **Chỉnh gameplay từ pha cụ thể.** Chọn một pha người chơi nghĩ mình đã đỡ trúng nhưng vẫn thua. So lại góc quạt, thời điểm nhận input và phản hồi hình/tiếng trước khi đổi cửa sổ đỡ. Tiếp tục bằng một thay đổi mỗi lần để biết điều gì có tác dụng.

Lần bàn giao này chỉ bổ sung tài liệu, kiểm tra HTTP và chạy lại test. Các bước deploy công khai và nghiệm thu trên hai máy thật còn chờ thực hiện.
