# BioLinks Profile Studio (`abc.xyz/username`)

Bộ mã nguồn tạo trang Profile cá nhân & Bio-Link phong cách **Dark Glassmorphism + Pixel Typography** (lấy cảm hứng từ mẫu `tien!`), tích hợp trình chỉnh sửa trực quan theo thời gian thực và đồng bộ trạng thái **Discord** qua Lanyard API.

## Cấu trúc thư mục (Chia module dễ chỉnh sửa)

```text
biolinks-profile-studio/
├── index.html          # Cấu trúc HTML chính (Preview Card, Music Player, Studio Editor)
├── README.md           # Hướng dẫn sử dụng và tùy chỉnh
├── css/
│   ├── base.css        # Biến CSS, reset, khai báo font chữ & giao diện nền
│   ├── card.css        # Style thẻ Profile kính mờ, Avatar, thẻ Discord phụ, Stats & Music Player
│   ├── effects.css     # Hiệu ứng khung Avatar (tia điện xanh, RGB, lửa, glitch...), hiệu ứng chữ & thẻ 3D
│   └── editor.css      # Giao diện bảng điều khiển Studio Editor bên phải
└── js/
    ├── config.js       # Dữ liệu mẫu mặc định (tien!), danh sách Font, Hiệu ứng & Mạng xã hội
    ├── storage.js      # Lưu nhiều Profile trên trình duyệt (localStorage), Xuất/Nhập JSON, link abc.xyz/username
    ├── effects.js      # Engine Canvas vẽ hiệu ứng nền (Mưa rơi, Tuyết, Sao băng, Matrix, Hoa anh đào...)
    ├── discord.js      # Kết nối Discord Lanyard API theo User ID để lấy trạng thái online/activity thực tế
    ├── player.js       # Trình phát nhạc nền (hỗ trợ tải file MP3/WAV/OGG từ máy + nhạc nền mặc định)
    ├── renderer.js     # Đồng bộ dữ liệu Profile ra giao diện Preview theo thời gian thực
    └── app.js          # Khởi tạo ứng dụng, điều hướng Tab Editor & chế độ Xem toàn màn hình
```

## Cách chạy

1. Giải nén file `.zip`.
2. Mở trực tiếp file `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc chạy qua VS Code Live Server.
3. Không cần cài đặt Node.js hay thư viện bên ngoài.

## Cách tích hợp trạng thái Discord thật

1. Mở **Tab Discord** trong bảng điều khiển bên phải.
2. Nhập **Discord User ID** (17–20 chữ số, bật *Developer Mode* trong Discord -> chuột phải vào tài khoản -> *Copy User ID*).
3. Lưu ý: Tài khoản Discord cần tham gia server cộng đồng Lanyard (`discord.gg/lanyard`) để API công khai có thể đọc trạng thái hoạt động. Nếu chưa tham gia, bạn có thể dùng **Chế độ Thủ công** để tự nhập tên, trạng thái và ảnh đại diện Discord.
