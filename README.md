# ChessFighters – Website miễn phí (Vite + React + Tailwind)

## Cách dùng cho người không chuyên IT
Bạn chỉ cần **tải file .zip**, tạo 1 repo GitHub, rồi kết nối Netlify/Vercel để xuất bản.

### Bước 1: Tải mã nguồn
1) Tải file `chessfighters-site.zip` (mình đã đính kèm ở ChatGPT).

2) Giải nén ra một thư mục trên máy.

### Bước 2: Tạo GitHub Repository
1) Vào github.com, đăng ký/đăng nhập.
2) Bấm **New** (tạo repo mới) → đặt tên ví dụ `chessfighters-site` → chọn **Public**.
3) Sau khi tạo xong, bấm **Add file** → **Upload files** → kéo thả **toàn bộ thư mục** đã giải nén vào.
4) Bấm **Commit changes** để tải mã lên GitHub.

### Bước 3: Xuất bản với Netlify (đơn giản nhất)
1) Vào app.netlify.com (đăng ký/đăng nhập).
2) Chọn **Add new site** → **Import an existing project** → kết nối GitHub.
3) Chọn repo `chessfighters-site` vừa tạo.
4) Thiết lập:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5) Bấm **Deploy**. Netlify sẽ tự chạy và xuất bản trang. Bạn sẽ nhận được 1 đường link miễn phí.

### (Tùy chọn) Vercel
1) Vào vercel.com, đăng nhập.
2) **Add New…** → **Project** → kết nối GitHub.
3) Chọn repo, Framework: **Vite** (hoặc Auto-detect).
4) Build Command: `npm run build` – Output: `dist`.
5) **Deploy** → nhận link miễn phí.

### Chỉnh sửa nội dung
- Mở file `src/App.jsx` → sửa các biến `BRAND`, mảng `COURSES`, `SCHEDULE`.
- Lưu và commit trên GitHub → Netlify/Vercel sẽ tự cập nhật trang.

### Nhúng Google Maps
Trong `src/App.jsx`, ở phần Liên hệ, thay `mapUrl` bằng link Google Maps của cơ sở.

---
Nếu cần mình có thể giúp nhập sẵn nội dung thật (địa chỉ, lịch học từng cơ sở) trước khi bạn đưa lên mạng.
