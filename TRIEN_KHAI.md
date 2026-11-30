# Đưa Quạt Mo Đại Chiến lên Internet

**Chọn theo lúc bạn cần chơi.** Nếu tối nay muốn gửi link cho bạn bè ở nhà khác và giữ nguyên database hiện tại, dùng cách A. Nếu muốn tắt PC mà game vẫn chạy với URL cố định, dùng cách B. Game cần một tiến trình Node chạy liên tục, kết nối WebSocket và nơi lưu SQLite bền vững.

## A. Link HTTPS miễn phí để chơi từ xa bằng PC hiện tại

Cloudflare Quick Tunnel cấp một URL công khai tạm thời và chuyển tiếp về game trên PC. Giữ cả PC, game và tiến trình tunnel hoạt động trong buổi chơi. URL có thể đổi ở lần mở tunnel tiếp theo. Ai có link đều có thể truy cập game. [Cloudflare Quick Tunnels](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/)

1. Trên PC, mở [localhost:4173](http://localhost:4173). Nếu sảnh đã hiện thì sang bước 2. Nếu server đã dừng, chạy trong PowerShell:

   ```powershell
   cd D:\TetProject\QuatMo
   npm.cmd start
   ```

   Trên máy mới, cài Node.js 24 và chạy `npm.cmd ci` trong thư mục này trước khi start.

2. Mở cửa sổ PowerShell thứ hai. Nếu chưa có cloudflared, cài một lần và mở lại PowerShell để nhận PATH:

   ```powershell
   winget install --id Cloudflare.cloudflared --exact
   ```

3. Mở tunnel đến đúng cổng của game:

   ```powershell
   cloudflared tunnel --url http://127.0.0.1:4173
   ```

4. Sao chép URL `https://…trycloudflare.com` mà lệnh thực sự in ra. **Cả chủ phòng lẫn người được mời đều mở game từ URL HTTPS đó.** Nếu tạo phòng từ localhost, QR/link có thể trỏ về IP Wi-Fi và bạn ở nhà khác sẽ không vào được. Muốn dùng lại đồ đang có, đăng nhập tài khoản đã liên kết vì cookie của localhost và của tên miền mới tách biệt.
5. Chủ phòng bấm **Đấu bạn bè → Tạo phòng**. Người thứ hai tắt Wi-Fi để thử qua 4G, mở link mời, chọn biệt danh và bấm **Sẵn sàng**. Đấu hết trận, thử phục thù và mở **Sổ đấu**. Dùng Ctrl+C ở cửa sổ tunnel để đóng truy cập từ Internet; server local và database vẫn ở PC.

## B. Deploy lâu dài lên Render với Docker và ổ đĩa

Đây là lựa chọn **có phí** nếu cần giữ nguyên SQLite. Render yêu cầu web service trả phí để gắn persistent disk. Filesystem mặc định có thể mất thay đổi sau restart/redeploy. Nếu ngân sách đang là 0, dùng cách A hoặc máy chủ có sẵn ổ đĩa của bạn. [Persistent Disks](https://render.com/docs/disks) · [Render Free](https://render.com/docs/free)

1. Chạy `npm.cmd test` tại `D:\TetProject\QuatMo`. Đưa **mã nguồn của QuatMo** lên repo Git của bạn, gồm Dockerfile và package-lock.json. Kiểm tra danh sách file trước khi push; database thật, thư mục data, node_modules và file môi trường phải nằm ngoài repo.
2. Trong Render tạo **Web Service**, nối repo, chọn runtime **Docker**. Nếu repo chứa cả TetProject thì đặt **Root Directory** là `QuatMo`; nếu repo bắt đầu ngay ở package.json của game thì để trống. Dùng Dockerfile có sẵn, chọn region gần người chơi và giữ **một instance**.
3. Trước khi chạy lần đầu, gắn persistent disk tại `/app/data`. Đặt `DB_PATH=/app/data/game.sqlite`, `HOST=0.0.0.0`, `COOKIE_SECURE=1`. Để Render cấp `PORT`; server đọc biến này. Dùng đường dẫn health check `/api/me` (khách chưa đăng nhập cũng nhận HTTP 200). Kiểm tra phí compute và disk trên dashboard trước khi xác nhận.
4. Deploy và mở URL HTTPS do Render cấp. Game tự chọn WSS cho socket cùng tên miền tại `/ws`. Nếu sảnh mở được nhưng phòng không kết nối, kiểm tra WebSocket handshake có HTTP 101, cookie phiên, và cả hai máy đang dùng cùng hostname. [WebSockets trên Render](https://render.com/docs/websocket)
5. Lần chạy đầu với ổ đĩa trống sẽ tạo database mới. Nếu muốn **mang cả tài khoản local lên**, lên lịch ngừng ghi, tạo bản sao nhất quán bằng SQLite backup hoặc dừng server rồi sao lưu toàn bộ thư mục data (gồm file WAL/SHM nếu có). Chuyển bản sao qua kênh quản trị riêng vào disk khi service không ghi; kiểm tra user chạy container có quyền ghi. Giữ bản sao gốc cho đến khi đã đăng nhập và kiểm tra lịch sử trên host mới. Nếu muốn môi trường mới sạch, bỏ qua bước chuyển.

## Nghiệm thu và cập nhật

- Mở sảnh bằng HTTPS từ hai điện thoại khác mạng. Thử QR/link, chat, vào trận, thả sticker và đổi mạng giữa trận.
- Chơi đến khi có kết quả; ghi lại số xu, mua một món đồ, đăng xuất và đăng nhập lại. **Restart service**, tạo phòng mới và kiểm tra lịch sử, xu, tủ đồ vẫn còn. Nếu dữ liệu mất, kiểm tra lại mount path và DB_PATH trước khi mời thêm người.
- Mỗi lần phát hành, sao lưu database, chạy test rồi deploy khi phòng đang trống. Nếu UI mới hiển thị asset cũ, kiểm tra phiên bản cache trong `public/sw.js`. Khi cần rollback, dùng bản mã trước tương thích schema; chỉ khôi phục bản sao DB sau khi cân nhắc các trận đã phát sinh kể từ lúc backup.
