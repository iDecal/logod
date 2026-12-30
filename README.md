# logo3d.vn

Website Astro cho dịch vụ logo 3D.

## Chạy trên máy (cần Node 22.12 trở lên)

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # xuất ra thư mục dist/

## Đăng lên GitHub

    git init
    git add .
    git commit -m "Website logo3d.vn"
    git branch -M main
    git remote add origin https://github.com/TEN-TAI-KHOAN/logo3d.git
    git push -u origin main

## Deploy trên Cloudflare

Cloudflare Workers, Build command: npm run build, Deploy command: npx wrangler deploy.
File wrangler.jsonc trỏ tới thư mục dist/. Gắn tên miền tại Worker > Settings > Domains & Routes.

## Việc cần làm trước khi công bố

- Thay các chỗ trong ngoặc vuông: [SỐ], [GIÁ], [SỐ ĐIỆN THOẠI], [EMAIL], [ĐỊA CHỈ]... (tìm ký tự "[" trong src/).
- Thay các ô xám (data-picture-slot) bằng ảnh thật: bỏ ảnh vào public/images/ và dùng thẻ img.
- Form liên hệ CHƯA gửi được dữ liệu: cần nối với dịch vụ nhận form hoặc API riêng.
- Viết nội dung các bài blog.
- Nhờ người am hiểu pháp lý rà lại các trang chính sách.

## Cấu trúc

- src/pages/        mỗi file là một trang
- src/components/   Header, Footer, configurator.ts (chọn đèn và độ dày)
- src/layouts/      khung chung
