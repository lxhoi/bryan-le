// Every screenshot and clip in the case studies, once each. The content files spread these into figures: { ...shots["day-before"], label: … }.
// `marks` are boxes drawn over a screen where the change is, and `crop` is the part shown in the close-ups at the top of a case study.
// Both are fractions of the picture: marks are [x, y, width, height], crop is [x, y, width]. The picture files themselves stay untouched.

import type { Screen } from "./site";
import { l } from "./text";

export const peopledeskShots = {
  "ds-ok": {
    image: "/work/peopledesk/ds-ok.webp", ratio: 2040 / 150,
    alt: l("Neutral line: uses 3 days, 10 of 12 left in 2026.", "Dòng trung tính: dùng 3 ngày, còn 10 trên 12 của năm 2026."),
  },
  "ds-over": {
    image: "/work/peopledesk/ds-over.webp", ratio: 2040 / 222,
    alt: l("Line with a warning icon: uses 13 days, 10 of 12 left. This is more than you have left.", "Dòng có icon cảnh báo: dùng 13 ngày, còn 10 trên 12. Đơn vượt quá số ngày còn lại."),
  },
  "day-before": {
    image: "/work/peopledesk/day-before.webp", ratio: 1680 / 966,
    crop: [0.59, 0.56, 0.4], marks: [[0.885, 0.7, 0.085, 0.29]],
    alt: l("Original daily report: eight tasks, each with a pause or play button and a tick, some without a start time.", "Báo cáo ngày ở bản cũ: tám task, dòng nào cũng có nút dừng hoặc chạy và dấu tick, có dòng chưa có giờ bắt đầu."),
  },
  "day-after": {
    image: "/work/peopledesk/day-after.webp", ratio: 1680 / 966,
    crop: [0.36, 0, 0.42], marks: [[0.378, 0.012, 0.387, 0.105]],
    alt: l("New Time tracking day: one bar for the running timer, the week on top, today’s total and two saved entries.", "Màn Time tracking mới: một thanh cho timer đang chạy, tuần ở trên, tổng giờ hôm nay và hai dòng đã lưu."),
  },
  "week-before": {
    image: "/work/peopledesk/week-before.webp", ratio: 1680 / 966,
    crop: [0.18, 0.35, 0.45], marks: [[0.19, 0.37, 0.185, 0.07], [0.195, 0.51, 0.09, 0.47]],
    alt: l("Original weekly view: the date range covers January 2023 while every row is dated 03/09/2023.", "Màn weekly ở bản cũ: khoảng ngày chọn cả tháng 1/2023 nhưng mọi dòng ghi 03/09/2023."),
  },
  "week-after": {
    image: "/work/peopledesk/week-after.webp", ratio: 1680 / 966,
    crop: [0.5, 0.5, 0.49], marks: [[0.195, 0.832, 0.785, 0.065]],
    alt: l("New week view: seven days from 14 to 20 December, one column a day, with daily and weekly totals.", "Màn tuần mới: bảy ngày từ 14 đến 20/12, mỗi ngày một cột, có tổng ngày và tổng tuần."),
  },
  "report-before": {
    image: "/work/peopledesk/report-before.webp", ratio: 1680 / 966,
    crop: [0.07, 0.48, 0.5], marks: [[0.08, 0.495, 0.155, 0.055], [0.6, 0.923, 0.29, 0.05]],
    alt: l("Original time report: the table of hours is titled Time off history, and 08:30 to 13:00 counts as 4 hours.", "Báo cáo giờ ở bản cũ: bảng giờ làm có tiêu đề Time off history, và 08:30 đến 13:00 ghi là 4 giờ."),
  },
  "report-after": {
    image: "/work/peopledesk/report-after.webp", ratio: 1680 / 966,
    crop: [0.18, 0.08, 0.48], marks: [[0.188, 0.142, 0.39, 0.038], [0.265, 0.262, 0.215, 0.055]],
    alt: l("New personal report: the period, total time, billable share and hours for each project.", "Báo cáo cá nhân mới: kỳ báo cáo, tổng giờ, phần tính phí và số giờ của từng dự án."),
  },
  "leave-before": {
    image: "/work/peopledesk/leave-before.webp", ratio: 1680 / 966,
    crop: [0.18, 0.24, 0.4], marks: [[0.21, 0.33, 0.34, 0.3]],
    alt: l("Original Time off page: vacation, bereavement, public holidays, sickness and Covid-19 absence each show 10 days, next to a calendar without a legend.", "Màn Time off ở bản cũ: nghỉ phép, nghỉ tang, ngày lễ, nghỉ ốm và nghỉ Covid-19 đều ghi 10 days, cạnh một lịch không có chú thích màu."),
  },
  "leave-after": {
    image: "/work/peopledesk/leave-after.webp", ratio: 1680 / 966,
    crop: [0.7, 0.18, 0.29], marks: [[0.722, 0.262, 0.25, 0.205]],
    alt: l("New My calendar: 7 of 12 annual leave days left in 2026, 2 used and 3 pending, with each request on the calendar.", "Màn My calendar mới: phép năm còn 7 trên 12 ngày của 2026, đã dùng 2, đang chờ 3, kèm từng đơn trên lịch."),
  },
  "request-before": {
    image: "/work/peopledesk/request-before.webp", ratio: 1680 / 966,
    crop: [0.235, 0.57, 0.43], marks: [[0.252, 0.8, 0.51, 0.08], [0.252, 0.9, 0.098, 0.07]],
    alt: l("Original request form: both dates are empty, yet the button says Add 2 days.", "Biểu mẫu xin nghỉ ở bản cũ: hai ô ngày còn trống nhưng nút ghi Add 2 days."),
  },
  "request-after": {
    image: "/work/peopledesk/request-after.webp", ratio: 1680 / 966,
    crop: [0.245, 0.17, 0.51], marks: [[0.258, 0.39, 0.484, 0.125]],
    alt: l("New request form: 22 to 24 December uses 3 days, 10 of 12 left, and two colleagues are away then.", "Biểu mẫu mới: từ 22 đến 24/12 dùng 3 ngày, còn 10 trên 12, và có hai đồng nghiệp cũng nghỉ."),
  },
  "approve-before": {
    image: "/work/peopledesk/approve-before.webp", ratio: 1680 / 966,
    crop: [0.6, 0.45, 0.39], marks: [[0.905, 0.505, 0.07, 0.4]],
    alt: l("Original time off report: requests marked Pending, Approved or Rejected, and every row offers only edit and delete.", "Báo cáo nghỉ phép ở bản cũ: đơn có trạng thái Pending, Approved, Rejected, còn dòng nào cũng chỉ có sửa và xóa."),
  },
  "approve-after": {
    image: "/work/peopledesk/approve-after.webp", ratio: 1680 / 966,
    crop: [0.635, 0.325, 0.35], marks: [[0.645, 0.335, 0.332, 0.435]],
    alt: l("New Leave requests: each row shows the balance after, who else is away, and Reject and Approve.", "Màn Leave requests mới: mỗi dòng có số dư sau khi nghỉ, ai cũng nghỉ, và nút Reject, Approve."),
  },
  "overview-before": {
    image: "/work/peopledesk/overview-before.webp", ratio: 1680 / 966,
    crop: [0.08, 0.51, 0.45], marks: [[0.095, 0.65, 0.88, 0.245]],
    alt: l("Original Overview: four balances of 10 days, two team members, a lunch due 11 days ago, then more cards below.", "Overview ở bản cũ: bốn số dư 10 days, hai người trong team, một bữa trưa đã qua 11 ngày, rồi thêm các thẻ bên dưới."),
  },
  "overview-after": {
    image: "/work/peopledesk/overview-after.webp", ratio: 1680 / 966,
    crop: [0.18, 0.42, 0.53], marks: [[0.188, 0.468, 0.512, 0.445]],
    alt: l("New Overview for Admin: company figures, eight items that need action with Approve, Open or Review, and a day schedule.", "Overview mới của Admin: số liệu công ty, tám việc cần xử lý với nút Approve, Open hoặc Review, và lịch trong ngày."),
  },
  "overview-manager": {
    image: "/work/peopledesk/overview-manager.webp", ratio: 1680 / 966,
    alt: l("Manager Overview: timesheets and leave requests waiting for approval, things to do, quick actions.", "Overview của Manager: bảng giờ và đơn nghỉ chờ duyệt, việc cần làm, thao tác nhanh."),
  },
  "overview-employee": {
    image: "/work/peopledesk/overview-employee.webp", ratio: 1680 / 966,
    alt: l("Employee Overview: 7 of 8 hours logged today, hours this week, things to do, 10 of 12 leave days left.", "Overview của Employee: hôm nay đã ghi 7 trên 8 giờ, số giờ trong tuần, việc cần làm, phép năm còn 10 trên 12 ngày."),
  },
  "access-before": {
    image: "/work/peopledesk/access-before.webp", ratio: 1680 / 966,
    crop: [0.28, 0.42, 0.44], marks: [[0.285, 0.46, 0.335, 0.53]],
    alt: l("Original Edit admin role screen: two columns of switches, each titled Permission name with placeholder text.", "Màn Edit admin role ở bản cũ: hai cột công tắc, ô nào cũng có tiêu đề Permission name và chữ mẫu."),
  },
  "access-after": {
    image: "/work/peopledesk/access-after.webp", ratio: 1680 / 966,
    crop: [0.18, 0.27, 0.62], marks: [[0.19, 0.292, 0.132, 0.052], [0.55, 0.34, 0.425, 0.05]],
    alt: l("New Permissions screen for the Manager role with 2 people: a table of functions by View, Create, Edit, Delete and Approve.", "Màn Permissions mới của vai trò Manager, 2 người: bảng chức năng theo View, Create, Edit, Delete và Approve."),
  },
  "walk-overview": {
    image: "/work/peopledesk/walk-overview.webp", ratio: 2880 / 1656,
    alt: l("Overview on Tuesday morning: the weekly chart shows 2d 1h 50m logged on Monday, with no warning about the running timer.", "Overview sáng thứ Ba: biểu đồ tuần ghi 2d 1h 50m vào thứ Hai, không có cảnh báo về timer đang chạy."),
  },
  "walk-time": {
    image: "/work/peopledesk/walk-time.webp", ratio: 2880 / 1656,
    alt: l("Time tracking at the same moment: Monday shows 0m, and a bar asks to check the times of the timer.", "Màn Time tracking cùng lúc đó: thứ Hai ghi 0m, và một thanh nhắc xem lại giờ của timer."),
  },
} satisfies Record<string, Screen>;

export const peopledeskClips = {
  timer: {
    video: "/work/peopledesk/timer.mp4", image: "/work/peopledesk/timer.webp", ratio: 1.3333,
    alt: l("A bar at the top shows a timer running since yesterday. The employee opens Review time, changes the end time from 23:59 to 17:30 and saves 1 hour 50 minutes to the right day.", "Thanh ở đầu trang báo timer chạy từ hôm qua. Nhân viên mở Review time, sửa giờ kết thúc từ 23:59 thành 17:30 rồi lưu 1 giờ 50 phút vào đúng ngày."),
  },
  request: {
    video: "/work/peopledesk/request.mp4", image: "/work/peopledesk/request.webp", ratio: 1.3333,
    alt: l("An employee opens the request form, chooses 22 to 24 December, sees that it uses 3 days with 10 of 12 left and that two colleagues are away, then sends it. The days appear on the calendar as waiting for approval.", "Nhân viên mở biểu mẫu xin nghỉ, chọn 22 đến 24/12, thấy đơn dùng 3 ngày, còn 10 trên 12 và có hai đồng nghiệp cũng nghỉ, rồi gửi. Ba ngày hiện trên lịch ở trạng thái chờ duyệt."),
  },
  approve: {
    video: "/work/peopledesk/approve.mp4", image: "/work/peopledesk/approve.webp", ratio: 1.3333,
    alt: l("HR opens Ngoc Mai’s request, reads that 9 of 12 days would be left and that two colleagues are away, approves it, then uses Undo and the request returns to the waiting list.", "HR mở đơn của Ngọc Mai, thấy sẽ còn 9 trên 12 ngày và có hai đồng nghiệp cũng nghỉ, bấm duyệt, rồi bấm Undo và đơn quay lại danh sách chờ."),
  },
  access: {
    video: "/work/peopledesk/access.mp4", image: "/work/peopledesk/access.webp", ratio: 1.3333,
    alt: l("An admin removes View Invoices from the Manager role, widens leave data from team to company, then opens Review and save. The summary names two people, the page removed, what they can no longer do and the wider data. The admin saves.", "Admin bỏ quyền View Invoices của vai trò Manager, mở dữ liệu nghỉ phép từ team ra cả công ty, rồi bấm Review and save. Bản tóm tắt ghi hai người bị ảnh hưởng, trang bị bỏ, việc không còn làm được và phần dữ liệu được mở rộng. Admin bấm lưu."),
  },
};

export const splitwiseShots = {
  "look-a": {
    image: "/work/splitwise/look-a.webp", ratio: 605 / 1310,
    alt: l("Early direction A: You owe the group $95, then two columns, Change and Balance, for six expenses.", "Hướng A ban đầu: bạn nợ nhóm $95, rồi hai cột Change và Balance cho sáu khoản chi."),
  },
  "look-b": {
    image: "/work/splitwise/look-b.webp", ratio: 605 / 1310,
    alt: l("Early direction B: the same $95 on a dark block with a stepped line, then expenses grouped by day.", "Hướng B ban đầu: cùng số $95 trên khối đậm có đường bậc thang, rồi các khoản chi nhóm theo ngày."),
  },
  "group-before": {
    image: "/work/splitwise/group-before.webp", ratio: 900 / 1950,
    crop: [0, 0.2, 1], marks: [[0.125, 0.251, 0.49, 0.04], [0.02, 0.435, 0.96, 0.475]],
    alt: l("Splitwise group: Sam L. owes you $148.00, above a November list that adds up to $90. A floating button covers one amount.", "Màn nhóm của Splitwise: Sam L. owes you $148.00, bên trên danh sách tháng 11 cộng lại ra $90. Một nút nổi che mất một số tiền."),
  },
  "group-after": {
    image: "/work/splitwise/group-after.webp", ratio: 900 / 1957,
    crop: [0, 0.13, 1], marks: [[0.03, 0.292, 0.7, 0.037], [0.03, 0.345, 0.95, 0.147]],
    alt: l("Prototype group: You owe $95, You paid $114 minus your share $209, a suitcase cut into four pieces and a line with one step for each expense.", "Màn nhóm của bản chạy thử: bạn nợ $95, đã trả $114 trừ phần của mình $209, chiếc vali bị cắt làm bốn và một đường kẻ có mỗi khoản chi một bậc."),
  },
  "settle-before": {
    image: "/work/splitwise/settle-before.webp", ratio: 900 / 1950,
    crop: [0, 0.525, 1], marks: [[0.02, 0.84, 0.96, 0.12]],
    alt: l("Splitwise Group balances: who owes whom, and at the bottom a video thumbnail beside “Simplify debts is turned off in this group.”", "Màn Group balances của Splitwise: ai nợ ai, và ở dưới là ảnh thu nhỏ của video cạnh dòng “Simplify debts is turned off in this group.”"),
  },
  "settle-after": {
    image: "/work/splitwise/settle-after.webp", ratio: 900 / 1957,
    crop: [0, 0.465, 1], marks: [[0.03, 0.54, 0.94, 0.325]],
    alt: l("Prototype Settle up: You pay Khoa $95, with the debts of $106, $8 and $3 that make it.", "Settle up của bản chạy thử: You pay Khoa $95, kèm các khoản nợ $106, $8 và $3 tạo nên nó."),
  },
  "map-off": {
    image: "/work/splitwise/map-off.webp", ratio: 900 / 1957,
    alt: l("An earlier Settle up: six bands of different thickness cross between payers and receivers.", "Bản Settle up trước: sáu dải dày mỏng khác nhau đan giữa người trả và người nhận."),
  },
  "tab-6": {
    image: "/work/splitwise/tab-6.webp", ratio: 900 / 1957,
    alt: l("Settle up with the 6 payments tab selected above one list of six payments.", "Settle up với tab 6 payments đang chọn, bên dưới là một danh sách sáu khoản trả."),
  },
  "add-before": {
    image: "/work/splitwise/add-before.webp", ratio: 900 / 1950,
    crop: [0, 0.18, 1], marks: [[0.2, 0.413, 0.6, 0.053]],
    alt: l("Splitwise Add an expense: Sunday Brunch, $20, and a button that says Paid by you and split equally.", "Màn Add an expense của Splitwise: Sunday Brunch, $20, và một nút ghi Paid by you and split equally."),
  },
  "add-after": {
    image: "/work/splitwise/add-after.webp", ratio: 900 / 1957,
    crop: [0, 0.135, 1], marks: [[0.03, 0.248, 0.64, 0.038], [0.03, 0.293, 0.88, 0.118]],
    alt: l("Prototype Add expense: $48, four people at $12 each, and the balance going from minus $95 to minus $59.", "Add expense của bản chạy thử: $48, bốn người mỗi người $12, và số dư từ âm $95 thành âm $59."),
  },
  "look-second": {
    image: "/work/splitwise/look-second.webp", ratio: 900 / 1957,
    alt: l("An earlier version of the group: $95 on solid green, an outlined suitcase and heavy blocks for each expense.", "Bản trước của màn nhóm: $95 trên nền xanh kín, vali viền dày và mỗi khoản chi một khối nặng."),
  },
  groups: {
    image: "/work/splitwise/groups.webp", ratio: 900 / 1957,
    alt: l("The Groups list: each group is a card with its own cut drawing, its balance and one action.", "Danh sách nhóm: mỗi nhóm một thẻ, có hình bị cắt, số dư và một nút."),
  },
  "group-settled": {
    image: "/work/splitwise/group-settled.webp", ratio: 900 / 1957,
    alt: l("The Đà Lạt trip group after the payment: Settled up, and the suitcase is in one piece.", "Nhóm Đà Lạt trip sau khi trả: Settled up, chiếc vali liền lại."),
  },
  "wire-v1": {
    image: "/work/splitwise/wire-v1.webp", ratio: 900 / 1803,
    alt: l("Wireframe How we got $95: Khoa $106, Linh $5, Mai minus $8, total $95.", "Wireframe How we got $95: Khoa $106, Linh $5, Mai âm $8, tổng $95."),
  },
  "wire-v2": {
    image: "/work/splitwise/wire-v2.webp", ratio: 900 / 1803,
    alt: l("Corrected wireframe: You owe Khoa $106, Mai owes you minus $8, Linh owes you minus $3, You pay Khoa $95. The button says I’ve paid Khoa $95.", "Wireframe đã sửa: nợ Khoa $106, Mai nợ bạn trừ $8, Linh nợ bạn trừ $3, trả Khoa $95. Nút ghi I’ve paid Khoa $95."),
  },
} satisfies Record<string, Screen>;

export const splitwiseClips = {
  group: {
    video: "/work/splitwise/group.mp4", image: "/work/splitwise/group.webp", ratio: 1.3333,
    alt: l("The Đà Lạt trip group shows You owe $95 with its sum. Steps are selected one by one and each names its expense, then the sum opens into a summary.", "Nhóm Đà Lạt trip hiện You owe $95 kèm phép tính. Từng bậc được chọn và cho biết khoản chi của nó, rồi phép tính mở ra bản tổng kết."),
  },
  settle: {
    video: "/work/splitwise/settle.mp4", image: "/work/splitwise/settle.webp", ratio: 1.3333,
    alt: l("Settle up shows You pay Khoa $95 and the three debts behind it. The 6 payments tab shows every debt, then 3 payments is chosen again. The Khoa line opens into its expenses, and a payment of $95 is recorded.", "Settle up hiện You pay Khoa $95 và ba khoản nợ đứng sau. Tab 6 payments hiện từng khoản nợ, rồi chọn lại 3 payments. Dòng Khoa mở ra các khoản chi, sau đó một khoản trả $95 được ghi lại."),
  },
  add: {
    video: "/work/splitwise/add.mp4", image: "/work/splitwise/add.webp", ratio: 1.3333,
    alt: l("A $48 dinner is typed in and each share becomes $12. Taking Linh out makes the shares $16 and changes the new balance from minus $59 to minus $63. Linh is added back and the expense is saved.", "Nhập một bữa tối $48, phần mỗi người thành $12. Bỏ Linh ra thì mỗi phần thành $16 và số dư mới đổi từ âm $59 thành âm $63. Thêm Linh lại rồi lưu."),
  },
  motion: {
    video: "/work/splitwise/motion.mp4", image: "/work/splitwise/motion.webp", ratio: 1.3333,
    alt: l("Three motions. A whole pizza is chopped into two halves beside You get back $61.50. A suitcase, cup, ticket, pin and coin float and slide past each other as the page is scrolled. Trip, Home, Couple and Other each play their own short move when chosen.", "Ba chuyển động. Chiếc pizza nguyên bị chém làm hai cạnh dòng You get back $61.50. Vali, ly cà phê, tấm vé, ghim bản đồ và đồng xu lơ lửng, trượt qua nhau khi vuốt trang. Trip, Home, Couple và Other mỗi ô có một chuyển động riêng khi được chọn."),
  },
};

export const myfitnesspalShots = {
  "look-a": {
    image: "/work/myfitnesspal/look-a.webp", ratio: 393 / 852,
    alt: l("Direction A: meals as rows with four columns, calories, carbs, fat and protein.", "Hướng A: các bữa trình bày thành hàng với bốn cột calo, carbs, fat và protein."),
  },
  "look-b": {
    image: "/work/myfitnesspal/look-b.webp", ratio: 393 / 852,
    alt: l("The first version of direction B: meals as cream trays with drawn food in compartments.", "Bản đầu của hướng B: mỗi bữa là một khay màu kem, món ăn vẽ tay nằm trong từng ngăn."),
  },
  "has-items": {
    image: "/work/myfitnesspal/has-items.webp", ratio: 721 / 1568,
    alt: l("Log breakfast again with a notice that breakfast already has items and these will be added.", "Màn Log breakfast again, có thông báo bữa sáng đã có món và các món này sẽ được thêm vào."),
  },
  logged: {
    image: "/work/myfitnesspal/logged.webp", ratio: 721 / 1568,
    alt: l("Today with 95 calories left and a message, 3 items logged to dinner, with an Undo button.", "Màn Today còn 95 calo và thông báo 3 items logged to dinner kèm nút Undo."),
  },
  portion: {
    image: "/work/myfitnesspal/portion.webp", ratio: 588 / 1278,
    alt: l("Oatmeal at 1.5 cups: 231 calories, now logged as 154.", "Yến mạch 1.5 cups: 231 calo, đang ghi là 154."),
  },
  unusual: {
    image: "/work/myfitnesspal/unusual.webp", ratio: 786 / 1704,
    alt: l("Oatmeal at 20 cups with the question: 20 cups is 3,080 cal. Is that right? The buttons are Change it and Keep 20 cups.", "Yến mạch 20 cups với câu hỏi: 20 cups is 3,080 cal. Is that right? Có hai nút Change it và Keep 20 cups."),
  },
  today: {
    image: "/work/myfitnesspal/today.webp", ratio: 721 / 1568,
    crop: [0, 0.36, 1], marks: [[0.025, 0.378, 0.95, 0.222]],
    alt: l("Today: 722 calories left beside a table with a pan, a salad bowl, an apple and one empty plate. Trays for breakfast and lunch below.", "Màn Today: còn 722 calo, cạnh bàn ăn có chảo trứng, bát salad, quả táo và một đĩa trống. Bên dưới là khay bữa sáng và bữa trưa."),
  },
  preview: {
    image: "/work/myfitnesspal/preview.webp", ratio: 721 / 1568,
    crop: [0, 0.44, 1], marks: [[0.055, 0.51, 0.89, 0.225], [0.055, 0.796, 0.4, 0.03]],
    alt: l("Log dinner again: salmon, rice and broccoli selected, 627 calories, with a blue pot beside the title.", "Màn Log dinner again: cá hồi, cơm và bông cải đã chọn, 627 calo, cạnh tiêu đề là chiếc nồi xanh."),
  },
  five: {
    image: "/work/myfitnesspal/five.webp", ratio: 786 / 1704,
    alt: l("A breakfast of five items on two rows. Homemade lentil soup shows a plate with the letter H. All four meals are on the table, with 70 calories left.", "Bữa sáng năm món trên hai hàng. Homemade lentil soup hiện chiếc đĩa có chữ H. Bàn ăn đủ cả bốn bữa, còn 70 calo."),
  },
  "no-history": {
    image: "/work/myfitnesspal/no-history.webp", ratio: 786 / 1704,
    alt: l("Dinner shows an empty plate, No earlier dinner to log again yet, and an Add food button.", "Bữa tối hiện đĩa trống, dòng No earlier dinner to log again yet và nút Add food."),
  },
  "today-before": {
    image: "/work/myfitnesspal/today-before.webp", ratio: 900 / 1950,
    crop: [0, 0.535, 1], marks: [[0.17, 0.665, 0.44, 0.052]],
    alt: l("MyFitnessPal’s Today: 963 cal, and breakfast shown as Caesar Salad and 1 more.", "Màn Today của MyFitnessPal: 963 cal, bữa sáng chỉ ghi Caesar Salad and 1 more."),
  },
  "again-before": {
    image: "/work/myfitnesspal/again-before.webp", ratio: 900 / 1950,
    crop: [0, 0.535, 1], marks: [[0.07, 0.815, 0.68, 0.055]],
    alt: l("MyFitnessPal’s Today: breakfast is empty, with Swipe right to log yesterday’s meal again, Sausage and 9 more.", "Màn Today của MyFitnessPal: bữa sáng trống, kèm dòng Swipe right to log yesterday’s meal again, Sausage and 9 more."),
  },
  "copy-before": {
    image: "/work/myfitnesspal/copy-before.webp", ratio: 900 / 1950,
    crop: [0, 0.3, 1], marks: [[0.35, 0.318, 0.31, 0.08]],
    alt: l("MyFitnessPal’s Copy to sheet on the Lunch page: pick a meal and a day, then Log. There is no way to pick items.", "Bảng Copy to ở trang Lunch của MyFitnessPal: chọn bữa và ngày rồi bấm Log, không có chỗ chọn từng món."),
  },
  "move-to": {
    image: "/work/myfitnesspal/move-to.webp", ratio: 721 / 1568,
    crop: [0, 0.33, 1], marks: [[0.055, 0.365, 0.5, 0.07], [0.055, 0.67, 0.89, 0.065]],
    alt: l("Move 2 items: boiled egg and banana, with today chosen, then dinner chosen from the four meals.", "Màn Move 2 items: trứng và chuối, chọn hôm nay rồi chọn bữa tối trong bốn bữa."),
  },
} satisfies Record<string, Screen>;

export const myfitnesspalClips = {
  again: {
    video: "/work/myfitnesspal/again.mp4", image: "/work/myfitnesspal/again.webp", ratio: 0.4601,
    alt: l("Yesterday’s dinner opens with three items selected. Taking off the broccoli leaves 150 calories, putting it back leaves 95. Three items are logged, then undone.", "Khay bữa tối hôm qua mở ra với ba món đã chọn. Bỏ bông cải thì còn 150 calo, chọn lại thì còn 95. Ghi ba món rồi bấm Undo."),
  },
  move: {
    video: "/work/myfitnesspal/move.mp4", image: "/work/myfitnesspal/move.webp", ratio: 0.4601,
    alt: l("Select is pressed on breakfast, a boiled egg and a banana are chosen, moved to dinner, and the move is undone.", "Bấm Select ở bữa sáng, chọn trứng và chuối, chuyển sang bữa tối, rồi bấm Undo."),
  },
};

export const ticketmasterShots = {
  "ticket-before-app": {
    image: "/work/ticketmaster/ticket-before-app.webp", ratio: 900 / 1950,
    crop: [0, 0.42, 1], marks: [[0.025, 0.645, 0.78, 0.038]],
    alt: l("Ticketmaster’s ticket page for Sec V512: Tickets Available by Mon, Jul 27, 2026, subtotal $10.00.", "Trang vé của Ticketmaster cho ghế V512: Tickets Available by Mon, Jul 27, 2026, tạm tính $10.00."),
  },
  "checkout-before": {
    image: "/work/ticketmaster/checkout-before.webp", ratio: 900 / 1950,
    crop: [0, 0.4, 1], marks: [[0.085, 0.548, 0.74, 0.038], [0.085, 0.655, 0.83, 0.055]],
    alt: l("Ticketmaster’s checkout for the same seat: Tickets Available by Tue Jul 28, 2026, on the original ticket provider’s mobile app.", "Checkout của Ticketmaster cho cùng ghế: Tickets Available by Tue Jul 28, 2026, nhận trên app của nhà cung cấp vé gốc."),
  },
  ticket: {
    image: "/work/ticketmaster/ticket.webp", ratio: 786 / 1704,
    crop: [0, 0.32, 1], marks: [[0.035, 0.433, 0.93, 0.237]],
    alt: l("Ticket page with the stadium, a black line up to the game with an amber stripe past it, and the words May arrive after the game starts. The button is Continue.", "Trang vé có hình sân, đường màu đen chạy tới giờ đấu, sọc cam sau giờ đấu và dòng May arrive after the game starts. Nút là Continue."),
  },
  "ticket-ontime": {
    image: "/work/ticketmaster/ticket-ontime.webp", ratio: 786 / 1704,
    alt: l("Ticket page titled Arrives by Sat, Jul 25, two days before the game. A green line stops well before the game marker.", "Trang vé có tiêu đề Arrives by Sat, Jul 25, trước trận hai ngày. Đường màu xanh lá dừng trước mốc giờ đấu."),
  },
  "ticket-late": {
    image: "/work/ticketmaster/ticket-late.webp", ratio: 786 / 1704,
    alt: l("Ticket page titled This ticket can miss the game, with a black line and long red stripes after the game. The only button is See other seats in V512.", "Trang vé có tiêu đề This ticket can miss the game, đường màu đen và phần sọc đỏ dài sau giờ đấu. Chỉ có nút See other seats in V512."),
  },
  "look-a": {
    image: "/work/ticketmaster/look-a.webp", ratio: 786 / 1704,
    alt: l("Checkout as a receipt: a large $10.00 and rows for seat, arrival, entry app, refunds, card and total.", "Checkout dạng hoá đơn: số $10.00 lớn, bên dưới là các dòng ghế, hạn vé, app vào cổng, hoàn tiền, thẻ và tổng tiền."),
  },
  "checkout-after": {
    image: "/work/ticketmaster/checkout-after.webp", ratio: 786 / 1704,
    crop: [0, 0.4, 1], marks: [[0.03, 0.436, 0.94, 0.4]],
    alt: l("Checkout with $10.00 at the top, the card and seat, then the Gate line, entry app and refunds.", "Checkout có $10.00 ở trên cùng, thẻ và ghế, rồi tới Gate line, app vào cổng và hoàn tiền."),
  },
  "insurance-before": {
    image: "/work/ticketmaster/insurance-before.webp", ratio: 900 / 1950,
    crop: [0, 0.45, 1], marks: [[0.095, 0.455, 0.815, 0.262], [0.1, 0.86, 0.09, 0.045]],
    alt: l("Insurance text, Added by 60,766 fans in the last 3 days, a Highly recommended yes option and a no option, then a ticked box for commercial emails.", "Đoạn chữ về bảo hiểm, dòng Added by 60,766 fans in the last 3 days, lựa chọn có gắn nhãn Highly recommended, lựa chọn không, rồi ô nhận email quảng cáo đã đánh dấu."),
  },
  insured: {
    image: "/work/ticketmaster/insured.webp", ratio: 786 / 1704,
    crop: [0, 0.3, 1], marks: [[0.79, 0.32, 0.19, 0.055], [0.79, 0.487, 0.19, 0.055]],
    alt: l("Ticket insurance is on and team emails are off. The bill lists $5.00, $5.00 and $7.00 charged by Allianz, total $17.00.", "Bảo hiểm đang bật, email của đội đang tắt. Bảng tiền ghi $5.00, $5.00 và $7.00 do Allianz trừ, tổng $17.00."),
  },
  waiting: {
    image: "/work/ticketmaster/waiting.webp", ratio: 786 / 1704,
    alt: l("You’ve paid. The ticket isn’t here yet. A picture of a ticket beside a phone that is still empty, four steps with the second one active, and the seller’s date, July 27.", "You’ve paid. The ticket isn’t here yet. Hình tấm vé cạnh chiếc điện thoại còn trống, bốn bước đang ở bước hai, và hạn của người bán là 27/7."),
  },
  missed: {
    image: "/work/ticketmaster/missed.webp", ratio: 786 / 1704,
    alt: l("The seller missed the deadline. Nothing arrived by July 27. The button is Get help with this order.", "The seller missed the deadline. Tới hết 27/7 vẫn chưa có vé. Nút là Get help with this order."),
  },
} satisfies Record<string, Screen>;

export const ticketmasterClips = {
  checkout: {
    video: "/work/ticketmaster/checkout.mp4", image: "/work/ticketmaster/ticket.webp", ratio: 0.4613,
    alt: l("From the ticket page to checkout. Insurance is turned on and the total becomes $17.00, then off again. The terms are ticked, $10.00 is paid, and the order says the ticket isn’t here yet.", "Đi từ trang vé sang checkout. Bật bảo hiểm thì tổng thành $17.00, rồi tắt đi. Đánh dấu đồng ý điều khoản, trả $10.00, và đơn hàng báo vé chưa về."),
  },
};

// Zoho CRM. The current screens are from Mobbin with its credit bar cropped off. In the redesign, only the flags, the second tab and the task box are drawn on top of that same screen.
export const zohoShots = {
  before: {
    image: "/work/zoho/before.webp", ratio: 1920 / 1205,
    crop: [0.363, 0.51, 0.366], marks: [[0.381, 0.703, 0.078, 0.04]],
    alt: l("Zoho CRM’s deals list with 14 deals. Five have a date flag, three of them on Closed Won deals. Chemel, USD 70,000, has an empty space where a flag would be.", "Danh sách 14 deal của Zoho CRM. Năm deal có cờ ngày, ba trong số đó đã Closed Won. Chemel, USD 70,000, để trống chỗ đáng lẽ có cờ."),
  },
  "before-closed": {
    image: "/work/zoho/before.webp", ratio: 1920 / 1205,
    crop: [0.363, 0.395, 0.366], marks: [[0.379, 0.453, 0.064, 0.075], [0.379, 0.589, 0.064, 0.036]],
    alt: l("The same Zoho list: an orange Today flag on Commercial Press and red flags on Morlong Associates and Printing Dimensions, all Closed Won.", "Cũng danh sách đó của Zoho: cờ cam Today ở Commercial Press, cờ đỏ ở Morlong Associates và Printing Dimensions, cả ba đều Closed Won."),
  },
  after: {
    image: "/work/zoho/after.webp", ratio: 1920 / 1205,
    crop: [0.363, 0.51, 0.366], marks: [[0.379, 0.704, 0.08, 0.037]],
    alt: l("The same screen with a No activity flag on the four open deals that had none, and a second tab, Open, no activity, with the number 4.", "Vẫn màn hình đó, bốn deal đang mở chưa có việc giờ có cờ No activity, và có thêm tab Open, no activity ghi số 4."),
  },
  "after-closed": {
    image: "/work/zoho/after.webp", ratio: 1920 / 1205,
    crop: [0.363, 0.395, 0.366], marks: [[0.379, 0.453, 0.064, 0.075], [0.379, 0.589, 0.064, 0.036]],
    alt: l("The flags on the three Closed Won deals are grey and keep their dates.", "Cờ của ba deal Closed Won chuyển sang xám, vẫn giữ ngày."),
  },
  gap: {
    image: "/work/zoho/gap.webp", ratio: 1920 / 1205,
    alt: l("The Open, no activity tab lists four deals: Apex Analytics Deal, GreenBridge Logistics, King and Chemel.", "Tab Open, no activity liệt kê bốn deal: Apex Analytics Deal, GreenBridge Logistics, King và Chemel."),
  },
  "task-before": {
    image: "/work/zoho/task-before.webp", ratio: 1920 / 1205,
    crop: [0.165, 0.1, 0.42], marks: [[0.17, 0.33, 0.402, 0.104]],
    alt: l("Zoho’s Create Task page with ten fields. Contact and Account are empty and have to be picked.", "Trang Create Task của Zoho có mười trường. Contact và Account đang trống, phải tự chọn."),
  },
  add: {
    image: "/work/zoho/add.webp", ratio: 1920 / 1205,
    crop: [0.363, 0.385, 0.366], marks: [[0.382, 0.416, 0.272, 0.288]],
    alt: l("A small Add task box over the list, already tied to Chemel, USD 70,000, with two fields: Subject and Due Date.", "Khung nhỏ Add task ngay trên danh sách, đã gắn sẵn với Chemel, USD 70,000, có hai trường Subject và Due Date."),
  },
  saved: {
    image: "/work/zoho/saved.webp", ratio: 1920 / 1205,
    alt: l("After saving: Chemel has an orange Today flag, the tab count goes from 4 to 3 and a message says Task created for Chemel.", "Sau khi lưu: Chemel có cờ cam Today, số trên tab từ 4 còn 3 và có thông báo Task created for Chemel."),
  },
} satisfies Record<string, Screen>;

// Faire. The current screens are from Mobbin with its credit bar cropped off. The new ones are captured from the prototype in the lxhoi/faire repo; "minimum-after" is the same page further down.
export const faireShots = {
  before: {
    image: "/work/faire/before.webp", ratio: 1920 / 1200,
    marks: [[0.122, 0.33, 0.026, 0.51], [0.605, 0.9, 0.272, 0.077]],
    alt: l("Faire’s cart with three brands. All checkboxes are empty, but the bar at the bottom says 2 brands are ready, order total $98.00, Checkout 2 brands.", "Giỏ hàng Faire có ba thương hiệu. Mọi ô tick đều trống, nhưng thanh dưới ghi 2 thương hiệu đã sẵn sàng, tổng $98.00, nút Checkout 2 brands."),
  },
  "total-before": {
    image: "/work/faire/total-before.webp", ratio: 1920 / 1200,
    crop: [0.4, 0.44, 0.54], marks: [[0.681, 0.444, 0.18, 0.042], [0.608, 0.908, 0.06, 0.068]],
    alt: l("Faire’s cart with Lady May Tallow opened: item total $180, a 10% code takes off $18, the Welcome Offer $90, brand total $72. The bar below shows an order total of $98.00.", "Giỏ hàng Faire khi mở Lady May Tallow: tiền hàng $180, mã 10% giảm $18, Welcome Offer giảm $90, tổng thương hiệu $72. Thanh dưới ghi tổng đơn $98.00."),
  },
  after: {
    image: "/work/faire/after.webp", ratio: 1920 / 1200,
    crop: [0.4, 0.11, 0.58], marks: [[0.675, 0.205, 0.221, 0.385]],
    alt: l("New cart: Annie B’s and Lady May Tallow are ticked. The summary lists $36, $180, a Welcome Offer of minus $108, a total of $108 before shipping, and Check out 2 brands.", "Giỏ hàng mới: Annie B’s và Lady May Tallow được tick. Bảng tóm tắt ghi $36, $180, Welcome Offer giảm $108, tổng $108 chưa gồm ship và nút Check out 2 brands."),
  },
  saved: {
    image: "/work/faire/saved.webp", ratio: 1920 / 1200,
    alt: l("New cart after Lady May Tallow is saved for later: one brand is ticked, the total is $18.00 and the button says Check out 1 brand.", "Giỏ hàng mới sau khi để dành Lady May Tallow: một thương hiệu được tick, tổng $18.00, nút ghi Check out 1 brand."),
  },
  "minimum-before": {
    image: "/work/faire/minimum-before.webp", ratio: 1920 / 1200,
    crop: [0.5, 0.6, 0.4], marks: [[0.665, 0.74, 0.212, 0.133]],
    alt: l("Faire’s cart: Three Bluebirds shows $99 minimum, $96 to go, and a greyed-out Proceed to checkout button.", "Giỏ hàng Faire: Three Bluebirds ghi $99 minimum, $96 to go, kèm nút Proceed to checkout màu xám."),
  },
  "minimum-after": {
    image: "/work/faire/minimum-after.webp", ratio: 1920 / 1200,
    crop: [0.093, 0.45, 0.55], marks: [[0.099, 0.689, 0.536, 0.232]],
    alt: l("New cart, group Below the brand’s minimum: Add $96.00 to order from this brand, then three sets with Add buttons. The $96 starter set says reaches minimum.", "Giỏ hàng mới, nhóm Below the brand’s minimum: Add $96.00 to order from this brand, bên dưới là ba bộ khăn có nút Add. Starter set $96 ghi reaches minimum."),
  },
  "minimum-met": {
    image: "/work/faire/minimum-met.webp", ratio: 1920 / 1200,
    alt: l("New cart with three brands ticked. Three Bluebirds says $99.00 minimum reached, and the button says Check out 3 brands.", "Giỏ hàng mới có ba thương hiệu được tick. Three Bluebirds ghi $99.00 minimum reached, nút ghi Check out 3 brands."),
  },
  "shipping-before": {
    image: "/work/faire/shipping-before.webp", ratio: 1920 / 1200,
    crop: [0.6, 0.08, 0.36], marks: [[0.632, 0.28, 0.266, 0.075]],
    alt: l("Faire’s checkout for Annie B’s: subtotal $36, Welcome Offer minus $18, estimated shipping $14, brand total $32.", "Trang thanh toán đơn Annie B’s của Faire: tiền hàng $36, Welcome Offer giảm $18, phí ship ước tính $14, tổng $32."),
  },
  "shipping-after": {
    image: "/work/faire/shipping-after.webp", ratio: 1920 / 1200,
    crop: [0.6, 0.12, 0.36], marks: [[0.675, 0.328, 0.221, 0.14]],
    alt: l("New cart with ZIP 94025: shipping is $14 for Annie B’s and $16 for Lady May Tallow, $30 in the summary, estimated total $138.", "Giỏ hàng mới khi nhập ZIP 94025: phí ship $14 cho Annie B’s, $16 cho Lady May Tallow, tóm tắt ghi $30, tổng ước tính $138."),
  },
} satisfies Record<string, Screen>;
