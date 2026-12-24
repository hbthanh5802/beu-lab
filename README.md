# BEU Lab

Ứng dụng React + TypeScript + Vite, đã cấu hình Tailwind CSS v4 và shadcn/ui.

## Chạy dự án

```sh
npm install
npm run dev
```

## Thêm component shadcn/ui

```sh
npx shadcn add button
```

Component được tạo trong `src/components/ui`. Import bằng alias `@/components/ui/...`.

## Build

```sh
npm run build
```

Build đầu ra nằm trong `dist`.

## Tải media

Mở `/tools/media-downloader` từ trang Công cụ. Sao chép `.env.example` thành `.env.local` và điền `SAVERAPI_KEY` để gọi SaverAPI khi chạy `npm run dev`. Khi chưa có key, Vite dùng mock với nút **Thử link mẫu**. Có thể đặt `MEDIA_PROVIDER=mock` để dùng mock ngay cả khi đã cấu hình key.

Frontend gọi `POST /api/media/resolve`. SaverAPI All-in-One hiện mô tả một URL tệp cho mỗi phản hồi. Giao diện xử lý ảnh, video, audio và ZIP cho nhiều tệp theo dữ liệu adapter trả về. Hãy chỉ lấy nội dung công khai mà bạn sở hữu hoặc có quyền tải.

### Cloudflare Workers

Cấu hình `wrangler.jsonc` phục vụ cả `dist` và route API trên cùng origin. Dùng Wrangler 4.36 trở lên. Nếu đã có namespace rate limit mang ID `1001` trong tài khoản, đổi sang ID riêng cho tool này.

```sh
npm run build
npx wrangler deploy --dry-run
npx wrangler secret put SAVERAPI_KEY
npx wrangler deploy
```

Để chạy Worker local, tạo `.dev.vars` với `SAVERAPI_KEY=...`, hoặc dùng `MEDIA_PROVIDER=mock` để thử, rồi chạy `npm run build` và `npx wrangler dev`. Tệp `.env.local` và `.dev.vars` chứa secrets cục bộ và được Git bỏ qua.

Khi frontend và Worker dùng hai origin, đặt `VITE_MEDIA_API_ORIGIN` lúc build frontend và thêm origin chính xác của frontend vào biến Worker `MEDIA_ALLOWED_ORIGINS`. Danh sách nhiều origin phân cách bằng dấu phẩy. Giữ `SAVERAPI_KEY` trong Worker secret.

Proxy cache kết quả thành công trong tối đa 10 phút và dùng Cache API theo data center. Rate Limiting binding mặc định 15 lượt gọi SaverAPI mỗi phút trên mỗi IP và vị trí Cloudflare. Có thể đổi ngưỡng trong `wrangler.jsonc`. **Lấy link mới** bỏ qua cache và có thể tốn credits.

### Chạy API bằng Node

Nếu phục vụ `dist` riêng, chạy API với Node 22.16+ và đưa `SAVERAPI_KEY` vào môi trường tiến trình trước khi chạy `npm run media:api`. Cấu hình reverse proxy cho `/api/media/resolve` tới `127.0.0.1:8787`, giữ `Host` và đặt `X-Forwarded-Proto` tại proxy. `PORT` và `MEDIA_HOST` có thể thay địa chỉ lắng nghe. Node dùng cache theo tiến trình và rate limit theo IP socket (`MEDIA_RATE_LIMIT`, mặc định 15/phút). Khi dùng reverse proxy, giới hạn theo IP người dùng tại ingress.

Chạy `npm run test:media` để kiểm tra URL, lỗi, cache, rate limit và adapter bằng phản hồi giả lập.
