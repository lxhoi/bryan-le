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
- Bài peopleDesk: luôn nói rõ đây là bản redesign của một app nhân sự có thật, đang được dùng nội bộ. Vai trò chỉ ghi "UX designer". Không nêu tên app cũ hay tên công ty.
- Bài Splitwise và MyFitnessPal: vai trò chỉ ghi "UX designer". Theo yêu cầu của Hoi, không thêm lại phần nói về AI.
- Bài Zoho CRM: chỉ làm UX cho một tính năng là cờ nhắc việc. Giữ nguyên logo và giao diện Zoho như trên Mobbin; ảnh bản mới chụp từ `prototype/deals-list` trong repo lxhoi/zoho. Link Mobbin cho từng số đếm nằm ở `docs/case-study-co-nhac-viec.md` trong repo đó.
- Bài Faire: chỉ làm trang giỏ hàng nhiều thương hiệu. Màn hình mới chụp từ prototype trong repo lxhoi/faire, tài liệu nằm ở `docs/` trong repo đó. Phí ship $16 và $12, ba bộ khăn gợi ý là dữ liệu mẫu. Ảnh sản phẩm và logo thuộc về các thương hiệu.
- Trừ peopleDesk (app nội bộ có thật), mọi bài còn lại phải ghi rõ là dự án redesign để học tập, không liên quan gì đến sản phẩm gốc (yêu cầu của Hoi ngày 29/12/2026). Viết thẳng trong nội dung từng bài: đoạn cuối phần Tổng quan và dòng "Liên hệ với…". Ô dự án ở trang chủ chỉ hiện tên dự án.
- Mọi bài viết trên web, cả tiếng Việt và tiếng Anh, đều kể ở ngôi thứ nhất: "tôi" / "I" (yêu cầu của Hoi ngày 29/12/2026). Không dùng "mình" để chỉ người viết, không viết "dự án đã làm". "Mình" chỉ dùng khi nói về chính người dùng, ví dụ "biết mình còn bao nhiêu ngày phép".
- Giọng tiếng Việt của case study: xưng "tôi", gọi "bạn"; kể theo mạch tình huống, lý do, cách làm, đánh đổi; nối ý bằng "vì vậy", "tuy nhiên", "đổi lại" thay vì viết câu cụt; giữ các từ designer Việt hay dùng (user flow, flow, pain point, persona, audit). Không dịch từng câu từ bản tiếng Anh.
- Cấu trúc chung của các case study: Thông tin dự án (Meta & Phạm vi ngay dưới tóm tắt đầu trang), Tổng quan, Trước và sau (các cặp cận cảnh cho thấy bản mới hơn bản gốc ở đâu), Bối cảnh và vấn đề, Người dùng (nếu có dữ liệu), Khám phá, Định hướng, Design system (nếu có), Giải pháp, Kết quả và bài học.
- Mỗi quyết định thiết kế dùng khối `decision`: vấn đề, tôi chọn, đã bỏ, đánh đổi. Mỗi ý một, hai câu.
- Ảnh và khung đánh dấu nằm trong `content/screens.ts`. Khung (`marks`) và phần phóng to (`crop`) do trang vẽ lên, không sửa file ảnh.
- Màu và cỡ chữ nằm trong `app/globals.css`. Màu chính là `#D7B67D`, nền trang là trắng.
- Card sorting nằm trong `content/cards.ts`. Đây là bản xếp nội bộ của dự án: luôn ghi "chưa kiểm chứng với người dùng", không thêm số người tham gia hay tỉ lệ đồng thuận. Đổi nhóm của một thẻ thì sửa cả số thẻ trong `groups` của bài đó.
