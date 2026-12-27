# PBM - Phật Bản Mệnh (Website Tổng + Phễu Landing Page 12 Con Giáp)

## 1. Cấu trúc thư mục
- `index.html`: Trang chủ thương hiệu PBM.
- `chon-tuoi.html`: **Link đích chạy Facebook Ads** (khách chọn 12 con giáp).
- `ban-menh.html`: Landing Page động (`?tuoi=suu`, `?tuoi=mui`...) theo Phương án A.
- `assets/data.js`: Cấu hình Pixel ID, Webhook đổ đơn, giá 389.000đ, nội dung 12 con giáp.
- `assets/pixel.js`: Facebook Pixel 4 tầng (`PageView` → `ViewContent` → `InitiateCheckout` → `Purchase 389K` chống đếm trùng).
- `google-apps-script.js`: Code dán vào Google Sheets để lưu đơn + bắn Telegram.

## 2. Cách thả ảnh sản phẩm của bạn
Nén ảnh sang `.webp` (<100KB/ảnh) và thả vào thư mục `assets/images/` theo đúng tên:
- 12 ảnh vị Phật theo tuổi:
  `tuoi-ty.webp`, `tuoi-suu.webp`, `tuoi-dan.webp`, `tuoi-mao.webp`, `tuoi-thin.webp`, `tuoi-ty-ran.webp`, `tuoi-ngo.webp`, `tuoi-mui.webp`, `tuoi-than.webp`, `tuoi-dau.webp`, `tuoi-tuat.webp`, `tuoi-hoi.webp`
  *(Lưu ý: các tuổi chung vị Phật như Sửu-Dần, Thìn-Tỵ, Mùi-Thân, Tuất-Hợi bạn có thể sửa đường dẫn dùng chung 1 file ảnh trong `assets/data.js` cho nhẹ repo).*
- 5 ảnh cận cảnh chế tác chung:
  `mo-nap.webp`, `mat-lung.webp`, `cam-tay.webp`, `bo-8-vi.webp`, `tri-chu.webp`

## 3. Kích hoạt Pixel & Đổ đơn về Google Sheets/Telegram
1. Mở `assets/data.js`:
   - Thay `YOUR_FACEBOOK_PIXEL_ID` bằng ID Pixel của bạn.
   - Thay `YOUR_GOOGLE_APPS_SCRIPT_WEBAPP_URL` bằng link Web App sau khi deploy `google-apps-script.js`.
2. Đẩy toàn bộ thư mục lên **GitHub** → bật **GitHub Pages** (hoặc nối **Cloudflare Pages**) là chạy miễn phí 100%.
