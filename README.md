# Quạt Mo Đại Chiến

Game đối kháng 1v1 trên điện thoại và máy tính. Đấu máy hoặc tạo phòng cho hai người. Người chơi chọn một trong ba sân có luật riêng, tập bốn động tác ở **Học chiêu**, phối trang phục và mở quà khi lên cấp.

## Mở game trên Wi-Fi

Cần Node.js 24 và npm. Tại thư mục này, chạy `npm ci` lần đầu rồi `npm start`. Trên Windows PowerShell có thể dùng `npm.cmd`. Máy chủ lắng nghe cổng 4173 trên các giao diện mạng. Mở [sảnh trên PC](http://localhost:4173). Hai điện thoại cùng Wi-Fi có thể mở `http://<IPv4-Wi-Fi-của-PC>:4173`. Trên PC, chạy `ipconfig` để xem IPv4 nếu địa chỉ thay đổi.

1. Mở **Đấu bạn bè**, nhập biệt danh và bấm **Tạo phòng**.
2. Người kia quét QR hoặc mở link mời. Nếu họ đã ở sảnh có thể nhập mã phòng.
3. Chủ phòng chọn sân rồi cả hai bấm **Sẵn sàng**. Có thể nhắn ở phòng chờ và thả sticker trong trận.
4. Giữ máy chủ chạy trong lúc chơi. Nếu điện thoại không kết nối, kiểm tra hai máy đang cùng mạng, Wi-Fi cho phép các thiết bị thấy nhau, và Windows Firewall cho phép Node trên mạng Private.

Chơi qua Wi-Fi dùng HTTP. Nếu nhập mật khẩu trên mạng LAN, hãy dùng mạng tin cậy. Để cài bộ nhớ đệm offline trên điện thoại, trình duyệt cần HTTPS có chứng chỉ được thiết bị tin cậy. Trên cùng máy chủ, localhost cũng dùng được service worker. Mở sảnh online một lần và đợi tải xong trước khi ngắt mạng. Khi mở lại, riêng các trận bot và Học chiêu chạy trên thiết bị; mời bạn, tài khoản và shop dùng máy chủ. Trên HTTP LAN, bot vẫn chạy trong tab đã tải khi bị mất mạng.

## Điều khiển

Để mang bản đấu máy đi khỏi Wi-Fi, dùng **Tải game đấu máy offline** cuối sảnh. Mở file HTML đã tải trong trình duyệt hỗ trợ chạy JavaScript từ file cục bộ. File chứa engine, cả ba sân, bot, art, âm thanh và Học chiêu. Trên thiết bị chỉ cho xem trước HTML tải về, dùng cách mở từ HTTPS và lưu cache như trên.

Trên điện thoại nên xoay ngang. Tay trái kéo để di chuyển. Tay phải vuốt để hất, giữ để giương quạt và nhả để đổi lực. Giữ ngay trước lúc đèn tới để khum quạt đón và đổi góc. Trên PC dùng WASD hoặc phím mũi tên, rê chuột ngắm, giữ/nhả chuột hoặc Space để đánh. Học chiêu có vòng đích, chỉ dẫn chuyển động và phản hồi ngay khi thực hiện đúng.

Chạm 3 bàn hoặc dẫn điểm khi hết thời gian để thắng. Đường bóng cuối được thêm tối đa 5 giây; hòa thì bước vào bàn vàng. Sân đình có mặt trống bật mạnh, sân Noel rèn góc dội biên, Phố đèn lồng có luồng gió giữa sân. Kỹ năng, điểm và lực quạt dùng cùng luật cho mọi trang phục.

## Lưu trữ và vận hành

- SQLite bật WAL, mặc định ở `data/game.sqlite`. Tài khoản, phiên, xu, XP, vật phẩm, trang bị và kết quả trận người–người lưu trên máy chủ. Lịch sử đấu máy lưu ở trình duyệt. Trận bot chơi khi có tài khoản hoặc phiên khách được đồng bộ về SQLite khi có mạng, không cấp xu hoặc XP online. Có thể chọn `DB_PATH`. Sao lưu qua công cụ SQLite backup hoặc dừng server rồi sao lưu cả thư mục dữ liệu.
- Mật khẩu băm bằng scrypt với salt riêng. Phiên dùng cookie HttpOnly. Server xác nhận bàn và ghi kết quả, xu, XP trong một giao dịch. Trận bỏ cuộc lưu lịch sử với 0 thưởng. Mốc 100 XP lên một cấp, quà cấp phát đúng một lần.
- Phòng và trận đang diễn ra sống trong một tiến trình. Sau khi khởi động lại, người chơi tạo phòng mới; tài khoản và trận đã hoàn tất vẫn còn. Giữ chỗ 30 giây sau khi phát hiện mất kết nối.
- Thiết lập `PORT`, `HOST`, `DB_PATH` nếu cần. Chỉ định đồng thời `TLS_CERT`, `TLS_KEY` để chạy HTTPS với chứng chỉ sẵn có. Sau reverse proxy TLS, bật WebSocket upgrade và đặt `COOKIE_SECURE=1`.
- Dockerfile dùng Node 24. Mount volume ghi được tại `/app/data` khi chạy container để giữ database qua các lần deploy. Phiên bản Wi-Fi chạy trực tiếp trên PC, không cần tài khoản cloud.

## Phát triển

| Vị trí | Vai trò |
|---|---|
| `shared/engine.mjs` | Lõi luật 60 tick/s, va chạm, bot, timer và overtime. Dữ liệu vào độc lập UI. Mã map và ruleset nằm ở đây. |
| `public/court.mjs` | Phaser 4.2.1 quản lý scene, renderer Canvas và nhịp khung hình. Mô phỏng local dùng bước cố định. Bộ hiển thị online nội suy snapshot. |
| `public/court-art.mjs`, `court-sound.mjs` | Sân vẽ sẵn, hoạt ảnh nhân vật, quạt, đèn, sticker và âm thanh Web Audio theo sự kiện. |
| `public/app.mjs`, `lobby.mjs` | Sảnh, tutorial, tài khoản, phòng, tủ đồ, kết quả và reconnect. |
| `server/rooms.mjs` | Luật vào phòng, chat, input, phát snapshot, kết thúc và phục thù. |
| `server/store.mjs` | Database, catalog trang phục, mua/trang bị, cấp thưởng. |
| `public/sw.js` | Cache app, engine và ba sân. Đổi version khi phát hành asset mới. |

Chạy `npm test` để kiểm tra luật và tính nhất quán dữ liệu. Ghim phiên bản Phaser trong lockfile; sau khi nâng, kiểm tra touch hai ngón, resize khi xoay màn hình, mất kết nối và cảnh kết quả. Khi thêm sân, bổ sung luật, hình đại diện, đồ họa và ca kiểm thử đường bóng. 2v2 là một hướng mở rộng: cần thay các giả định hai ghế trong mô phỏng, snapshot, điều khiển camera và bảng kết quả bằng đội nhiều người trước khi chọn chế độ đó.

Phông chữ Barlow Condensed và Be Vietnam Pro dùng SIL Open Font License, bản giấy phép đặt trong `public/`. Hai tranh màn hình sảnh và chọn sân được tạo cho project bằng ImageGen; sân thi đấu và nhân vật được vẽ theo trạng thái game bằng Canvas.

