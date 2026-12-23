# Bryan Le: portfolio

@AGENTS.md

## Quy tắc git

- Mọi thay đổi đều phải được commit và push lên nhánh `main`. Làm việc trực tiếp trên `main`, không để thay đổi nằm lại trên máy hay ở nhánh khác.
- Trước khi sửa: `git pull --ff-only origin main`.
- Trước khi commit: `npm run typecheck` và `npm run build` phải chạy qua.
- Không force-push lên `main`.

## Chạy trên máy

- `npm run dev -- -p 3001`, rồi mở http://localhost:3001. Trên Mac mini, cổng 3000 dành cho people-desk.

## Nội dung và giao diện

- Chữ, dự án và link liên hệ nằm trong `content/site.ts`. Viết chữ theo cặp `l("English", "Tiếng Việt")` để nút VI / EN hoạt động.
- Màu và cỡ chữ nằm trong `app/globals.css`. Màu chính là `#D7B67D`, nền trang là trắng.
