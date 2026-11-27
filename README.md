# BioLinks Profile Studio (GitHub + Vercel Ready)

Bộ mã nguồn trang Profile cá nhân & Bio-Link phong cách **Dark Glassmorphism + Pixel Typography** (mẫu `tien!`), tích hợp trình chỉnh sửa trực quan theo thời gian thực, hỗ trợ đường dẫn sạch `/username` trên **Vercel** và đồng bộ trạng thái **Discord** qua Lanyard API.

## Cấu trúc Repository

```text
├── index.html          # Trang chính (Preview Card, Music Player & Studio Editor)
├── vercel.json         # Cấu hình rewrite đường dẫn sạch /username cho Vercel
├── .gitignore          # Loại bỏ file tạm hệ thống khi đẩy lên GitHub
├── README.md           # Hướng dẫn deploy lên GitHub & Vercel
├── css/
│   ├── base.css        # Biến giao diện, nền động & thanh điều hướng trên
│   ├── card.css        # Style thẻ kính mờ, Avatar, khung Discord, Stats & Music Player
│   ├── effects.css     # Hiệu ứng khung Avatar (tia điện xanh, RGB, lửa, glitch...), hiệu ứng chữ & thẻ 3D
│   └── editor.css      # Giao diện bảng điều khiển Studio Editor bên phải
└── js/
    ├── config.js       # Dữ liệu mẫu mặc định, danh sách Font, Hiệu ứng & Icon Mạng xã hội
    ├── storage.js      # Lưu trữ nhiều Profile (localStorage), hỗ trợ URL /username & Xuất/Nhập JSON
    ├── effects.js      # Canvas Engine hiệu ứng nền (Mưa rơi, Tuyết, Sao băng, Matrix, Hoa anh đào...)
    ├── discord.js      # Đồng bộ trạng thái Discord thật qua Lanyard API theo User ID
    ├── player.js       # Trình phát nhạc nền (hỗ trợ tải MP3/WAV/OGG từ máy + nhạc nền mặc định)
    ├── renderer.js     # Render dữ liệu Profile ra giao diện Preview theo thời gian thực
    └── app.js          # Khởi tạo ứng dụng, điều hướng Tab & chế độ Xem toàn màn hình
```

## Hướng dẫn đưa lên GitHub & Deploy lên Vercel

### Bước 1: Đẩy mã nguồn lên GitHub
1. Giải nén file `biolinks-vercel-repo.zip`.
2. Tạo một Repository mới trên GitHub (ví dụ: `my-bio-profile`).
3. Chọn **Add file -> Upload files**, kéo thả toàn bộ các file và thư mục bên trong (`index.html`, `vercel.json`, `css/`, `js/`, `README.md`, `.gitignore`) vào gốc repository rồi nhấn **Commit changes**.

### Bước 2: Kết nối với Vercel
1. Truy cập [vercel.com](https://vercel.com) -> **Add New... -> Project**.
2. Chọn repository GitHub vừa tạo và nhấn **Import**.
3. Giữ nguyên cấu hình mặc định:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** để trống
   - **Output Directory:** để trống
4. Nhấn **Deploy**. Sau khoảng 10–15 giây, trang web sẽ hoạt động tại tên miền `.vercel.app` (hoặc gắn tên miền riêng như `abc.xyz` trong mục **Settings -> Domains**).
