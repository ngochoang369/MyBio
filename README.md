# MyBio

Trang BioLink cá nhân (HTML + CSS + JS thuần, không cần build).

## Chạy thử

    npx serve .

Rồi mở địa chỉ hiển thị trong terminal (thường là http://localhost:3000).

## Cấu trúc

    index.html                 Trang chính (nội dung bio, liên kết, nổi bật viết thẳng trong HTML)
    404.html                   Trang lỗi 404
    src/js/theme-init.js       Áp theme sớm, tránh chớp sai màu
    src/js/app.js              Theme, trình phát nhạc, chia sẻ/QR, hiệu ứng
    src/js/component/          Menu FAB
    src/js/vendor/             qrcode-generator 1.4.4 (MIT) — tự host
    src/styles/                CSS
    public/img/                Ảnh (WebP/JPG đã nén)
    public/audio/              Đặt file nhạc vào đây nếu muốn (xem profile.music.audioSrc trong app.js)

## Tuỳ chỉnh nhanh

- **Thêm/sửa liên kết:** chỉnh các thẻ `<a class="link-item">` trong `index.html`.
- **Đổi link nút FAB (Discord/TikTok/Hỗ trợ):** biến `ACTIONS` trong `src/js/component/navigation.js`.
- **Đổi domain:** sửa `canonical`, `og:url`, `og:image` trong `index.html` và `profileUrl` trong `app.js`.
- **Nhạc thật:** bỏ file vào `public/audio/`, điền `audioSrc` (và đổi title/artist) trong `app.js`. Chỉ dùng nhạc bạn có bản quyền.
- **Bảo mật:** `index.html` có Content-Security-Policy dạng thẻ meta. Nếu thêm font/ảnh/script từ domain khác, hãy bổ sung domain đó vào CSP. Tốt hơn nữa là đặt CSP bằng HTTP header ở hosting.
