// Case study: peopleDesk. Facts come from CASESTUDY.md and CONTEXT.md in the people-desk repo.
// The app has sample data and no user testing yet, so nothing here may claim a measured result.
// The previous version is only called "the old peopleDesk": its former name must not appear here or in a picture.
// Its screens may be shown only with the name and logo replaced by peopleDesk (Hoi, 26/12/2026): use the files here, never a fresh Figma export.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/peopledesk";
const before = l("Original version", "Bản đầu");
const after = l("Now", "Bây giờ");

export const peopledesk: Project = {
  slug: "peopledesk",
  title: "peopleDesk",
  status: l("Working prototype 2026", "Bản chạy thử 2026"),
  summary: l(
    "Redesigning time tracking and leave in an HR app, so each screen tells you what you need to know before you press a button.",
    "Thiết kế lại phần ghi giờ và nghỉ phép của một app nhân sự, để màn hình nào cũng cho bạn biết điều cần biết trước khi bấm nút.",
  ),
  art: "steps",
  image: `${pictures}/cover.webp`,
  video: {
    src: `${pictures}/cover.mp4`,
    alt: l(
      "Pieces of the app in turn: a leave request approved on the dashboard, a forgotten timer corrected from 23:59 to 17:30, a request that shows it uses 3 of 10 days left, and a permission change with a summary before saving.",
      "Lần lượt từng phần của app: duyệt đơn nghỉ ngay trên dashboard, sửa timer quên tắt từ 23:59 thành 17:30, đơn xin nghỉ cho thấy dùng 3 trong 10 ngày còn lại, và đổi quyền có bản tóm tắt trước khi lưu.",
    ),
  },
  gif: `${pictures}/cover.gif`,
  ratio: 4 / 3,
  meta: [
    { icon: "person", label: l("Role", "Vai trò"), value: l("UX designer, solo", "UX designer, tự làm"), note: l("Audit, card sorting, competitor review, flows, screens", "Audit, card sorting, xem đối thủ, user flow, thiết kế màn") },
    { icon: "hourglass", label: l("Duration", "Thời gian"), value: l("3 months", "3 tháng") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: "Figma" },
    { icon: "talk", label: l("Guidance", "Hướng dẫn"), value: l("One mentor", "Một mentor"), note: l("Supplied the base design system and reviewed the work", "Đưa bộ design system gốc và review") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: "Web app", note: l("Designed for desktop", "Thiết kế cho desktop") },
    { icon: "flask", label: l("Status", "Tình trạng"), value: l("Working prototype", "Bản chạy thử"), note: l("Sample data, not tested with users yet", "Dữ liệu mẫu, chưa thử với người dùng") },
    {
      icon: "layers",
      label: l("Scope", "Phạm vi"),
      value: l("Redesign of two flows and the parts around them", "Thiết kế lại hai luồng và những phần đi kèm"),
      items: [
        { icon: "clock", text: l("Time tracking", "Ghi giờ") },
        { icon: "calendar", text: l("Leave", "Nghỉ phép") },
        { icon: "grid", text: "Dashboard" },
        { icon: "lock", text: l("Permissions", "Phân quyền") },
      ],
    },
  ],
  sections: [
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("The timer says 19 hours. You worked for less than two.", "Đồng hồ báo 19 giờ. Bạn làm chưa đến hai giờ."),
      body: [
        l("Yesterday you forgot to stop the timer. If you save, the hours are wrong. If you delete it, the work you did is gone.", "Hôm qua bạn quên tắt timer. Bấm lưu thì sai giờ, mà xóa thì mất luôn phần đã làm."),
        l("The original version was full of moments like this: a button to press, but not enough information to press it with confidence. I redesigned four parts of the app so the information comes first.", "Bản đầu có nhiều lúc như vậy: có nút để bấm, nhưng không đủ thông tin để yên tâm bấm. Mình thiết kế lại bốn phần của app để thông tin luôn có trước."),
      ],
    },
    {
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Eight upgrades at a glance.", "Tám điểm nâng cấp, xem nhanh."),
      body: [l("Press a line to see its two screens.", "Bấm vào một dòng để xem hai màn hình của nó.")],
      upgrades: {
        before,
        after,
        areas: [
          {
            icon: "clock",
            title: l("Time tracking", "Ghi giờ"),
            rows: [
              { to: "up-timer", before: l("Pause buttons on tasks that never started", "Task chưa bắt đầu vẫn có nút tạm dừng"), after: l("One bar names the running timer", "Một thanh ghi rõ timer nào đang chạy") },
              { to: "up-week", before: l("Filter says January, rows say September", "Bộ lọc ghi tháng 1, các dòng ghi tháng 9"), after: l("One week, seven columns, with totals", "Một tuần là bảy cột, có sẵn tổng giờ") },
              { to: "up-report", before: l("08:30 to 13:00 counts as 4 hours, no reason given", "08:30 đến 13:00 tính là 4 giờ, không rõ vì sao"), after: l("The period and units are written on the report", "Báo cáo ghi rõ kỳ và đơn vị tính") },
            ],
          },
          {
            icon: "calendar",
            title: l("Leave", "Nghỉ phép"),
            rows: [
              { to: "up-balance", before: "“10 days”", after: "“7 of 12 days left in 2026”" },
              { to: "up-request", before: l("“Add 2 days” before you pick a date", "“Add 2 days” khi bạn chưa chọn ngày"), after: l("“Uses 3 days”, counted from your dates", "“Uses 3 days”, đếm theo ngày bạn chọn") },
              { to: "up-approve", before: l("No approve button, only edit and delete", "Không có nút duyệt, chỉ có sửa và xóa"), after: l("Approve sits beside the facts you need", "Nút duyệt nằm cạnh thông tin cần xem") },
            ],
          },
          {
            icon: "grid",
            title: "Dashboard",
            rows: [
              { to: "up-dashboard", before: l("Info cards, no leave waiting for approval", "Các thẻ thông tin, không thấy đơn chờ duyệt"), after: l("A list of work to finish right there", "Danh sách việc xử lý được ngay tại chỗ") },
            ],
          },
          {
            icon: "lock",
            title: l("Permissions", "Phân quyền"),
            rows: [
              { to: "up-access", before: l("A row of switches, no word on who is affected", "Một loạt công tắc, không nói ảnh hưởng tới ai"), after: l("A clear table, and a summary before saving", "Một bảng rõ ràng, có tóm tắt trước khi lưu") },
            ],
          },
        ],
      },
      source: l("Eight pairs of screens. The app name and logo in the original ones have been replaced with peopleDesk. New screens use sample data.", "Tám cặp màn hình. Tên và logo trong ảnh bản đầu được thay bằng peopleDesk. Màn mới dùng dữ liệu mẫu."),
    },
    {
      id: "time-before-after",
      label: l("Time tracking", "Ghi giờ"),
      title: l("Hours you can trust, from the timer to the report.", "Giờ làm đáng tin, từ lúc bấm giờ đến báo cáo."),
      body: [
        l("Hours pass through three screens: the day, the week and the report. If the first one is unclear, the last one is too.", "Giờ làm đi qua ba màn: ngày, tuần và báo cáo. Màn đầu không rõ thì báo cáo cũng không rõ."),
      ],
      figures: [
        {
          id: "up-timer",
          title: l("See at once which timer is running", "Nhìn là biết timer nào đang chạy"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("Tasks that never started have a pause button. Every row has a tick.", "Task chưa bắt đầu vẫn có nút tạm dừng. Dòng nào cũng có dấu tick."), image: `${pictures}/day-before.webp`, alt: l("Original daily report: eight tasks, each with a pause or play button and a tick, some without a start time.", "Báo cáo ngày ở bản đầu: tám task, dòng nào cũng có nút dừng hoặc chạy và dấu tick, có dòng chưa có giờ bắt đầu.") },
            { label: after, tone: "new", say: l("One bar on top names the running timer. The table holds only saved hours.", "Một thanh ở trên ghi rõ timer đang chạy. Bảng chỉ có giờ đã lưu."), image: `${pictures}/day-after.webp`, alt: l("New Time tracking day: one bar for the running timer, the week on top, today’s total and two saved entries.", "Màn Time tracking mới: một thanh cho timer đang chạy, tuần ở trên, tổng giờ hôm nay và hai dòng đã lưu.") },
          ],
        },
        {
          id: "up-week",
          title: l("See the whole week on one screen", "Xem trọn một tuần trên một màn"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("“Weekly” is on, but the filter covers all of January and the rows say September.", "Đang chọn “Weekly” nhưng bộ lọc lấy cả tháng 1, còn các dòng ghi tháng 9."), image: `${pictures}/week-before.webp`, alt: l("Original weekly view: the date range covers January 2023 while every row is dated 03/09/2023.", "Màn weekly ở bản đầu: khoảng ngày chọn cả tháng 1/2023 nhưng mọi dòng ghi 03/09/2023.") },
            { label: after, tone: "new", say: l("Seven days, seven columns. Daily and weekly totals are on the same screen.", "Bảy ngày là bảy cột. Tổng ngày và tổng tuần có ngay trên màn đó."), image: `${pictures}/week-after.webp`, alt: l("New week view: seven days from 14 to 20 December, one column a day, with daily and weekly totals.", "Màn tuần mới: bảy ngày từ 14 đến 20/12, mỗi ngày một cột, có tổng ngày và tổng tuần.") },
          ],
        },
        {
          id: "up-report",
          title: l("Know how the hours were counted", "Biết số giờ được tính thế nào"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("The hours table is titled “Time off history”. 08:30 to 13:00 counts as 4 hours, with no reason.", "Bảng giờ làm lại có tiêu đề “Time off history”. 08:30 đến 13:00 tính là 4 giờ mà không giải thích."), image: `${pictures}/report-before.webp`, alt: l("Original time report: the table of hours is titled Time off history, and 08:30 to 13:00 counts as 4 hours.", "Báo cáo giờ ở bản đầu: bảng giờ làm có tiêu đề Time off history, và 08:30 đến 13:00 ghi là 4 giờ.") },
            { label: after, tone: "new", say: l("The report names its period and its units: 1d is 8 hours, 1w is 5 days.", "Báo cáo ghi rõ kỳ và đơn vị: 1d là 8 giờ, 1w là 5 ngày."), image: `${pictures}/report-after.webp`, alt: l("New personal report: the period, total time, billable share and hours for each project.", "Báo cáo cá nhân mới: kỳ báo cáo, tổng giờ, phần tính phí và số giờ của từng dự án.") },
          ],
        },
      ],
      source: l("Audit issues UX-67, UX-68 and UX-106, all rated major.", "Lỗi UX-67, UX-68 và UX-106 trong audit, đều ở mức lớn."),
      child: true,
    },
    {
      id: "leave-before-after",
      label: l("Leave", "Nghỉ phép"),
      title: l("Know what a day off costs before you ask or approve.", "Biết rõ ngày nghỉ trước khi xin và trước khi duyệt."),
      body: [
        l("The original already had balances, a form and a calendar. They just did not work together.", "Bản đầu đã có số dư, biểu mẫu và lịch. Chỉ là chúng chưa liên kết với nhau."),
      ],
      figures: [
        {
          id: "up-balance",
          title: l("Know how many days you have left", "Biết mình còn mấy ngày phép"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("Every type says “10 days”. Given, used or left?", "Loại nào cũng ghi “10 days”. Được cấp, đã dùng hay còn lại?"), image: `${pictures}/leave-before.webp`, alt: l("Original Time off page: vacation, bereavement, public holidays, sickness and Covid-19 absence each show 10 days, next to a calendar without a legend.", "Màn Time off ở bản đầu: nghỉ phép, nghỉ tang, ngày lễ, nghỉ ốm và nghỉ Covid-19 đều ghi 10 days, cạnh một lịch không có chú thích màu.") },
            { label: after, tone: "new", say: l("7 of 12 days left in 2026, 2 used, 3 waiting. The calendar explains its colours.", "Còn 7 trên 12 ngày của 2026, đã dùng 2, đang chờ duyệt 3. Lịch có chú thích màu."), image: `${pictures}/leave-after.webp`, alt: l("New My calendar: 7 of 12 annual leave days left in 2026, 2 used and 3 pending, with each request on the calendar.", "Màn My calendar mới: phép năm còn 7 trên 12 ngày của 2026, đã dùng 2, đang chờ 3, kèm từng đơn trên lịch.") },
          ],
        },
        {
          id: "up-request",
          title: l("See how many days a request uses before you send it", "Biết đơn tốn mấy ngày trước khi gửi"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("The button says “Add 2 days” while both dates are empty.", "Nút ghi “Add 2 days” khi cả hai ô ngày còn trống."), image: `${pictures}/request-before.webp`, alt: l("Original request form: both dates are empty, yet the button says Add 2 days.", "Biểu mẫu xin nghỉ ở bản đầu: hai ô ngày còn trống nhưng nút ghi Add 2 days.") },
            { label: after, tone: "new", say: l("The form counts the working days you chose, and shows who else is away.", "Biểu mẫu đếm số ngày làm việc bạn chọn, và cho biết ai cũng nghỉ."), image: `${pictures}/request-after.webp`, alt: l("New request form: 22 to 24 December uses 3 days, 10 of 12 left, and two colleagues are away then.", "Biểu mẫu mới: từ 22 đến 24/12 dùng 3 ngày, còn 10 trên 12, và có hai đồng nghiệp cũng nghỉ.") },
          ],
        },
        {
          id: "up-approve",
          title: l("Approve without leaving the list", "Duyệt đơn ngay trong danh sách"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("A request can be “Pending”, but no button approves or rejects it.", "Đơn có trạng thái “Pending” nhưng không có nút duyệt hay từ chối."), image: `${pictures}/approve-before.webp`, alt: l("Original time off report: requests marked Pending, Approved or Rejected, and every row offers only edit and delete.", "Báo cáo nghỉ phép ở bản đầu: đơn có trạng thái Pending, Approved, Rejected, còn dòng nào cũng chỉ có sửa và xóa.") },
            { label: after, tone: "new", say: l("Reject and Approve are in the row, beside the days left and who else is away.", "Reject và Approve nằm ngay trong dòng, cạnh số ngày còn lại và người cùng nghỉ."), image: `${pictures}/approve-after.webp`, alt: l("New Leave requests: each row shows the balance after, who else is away, and Reject and Approve.", "Màn Leave requests mới: mỗi dòng có số dư sau khi nghỉ, ai cũng nghỉ, và nút Reject, Approve.") },
          ],
        },
      ],
      source: l("Audit issues UX-59, UX-62, UX-63 and UX-107. The third original screen starts further down the page.", "Lỗi UX-59, UX-62, UX-63 và UX-107 trong audit. Ảnh thứ ba của bản đầu lấy từ giữa trang."),
      child: true,
    },
    {
      id: "overview-before-after",
      label: "Dashboard",
      title: l("Open the app and see what needs you today.", "Mở app là thấy hôm nay cần làm gì."),
      body: [
        l("The original had one page for everyone. Now each role opens its own page, with work to do near the top. The cost: three pages to keep consistent instead of one.", "Bản đầu có một trang chung cho mọi người. Giờ mỗi vai trò có trang riêng, việc cần làm nằm gần đầu trang. Cái giá: phải giữ ba trang khớp nhau thay vì một."),
      ],
      figures: [
        {
          id: "up-dashboard",
          title: l("Work to finish, not just cards to look at", "Có việc để xử lý, không chỉ có thẻ để xem"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("Days off, two colleagues and a lunch from 11 days ago. Leave waiting for approval is nowhere.", "Số ngày nghỉ, hai đồng nghiệp và một bữa trưa đã qua 11 ngày. Không thấy đơn nghỉ đang chờ duyệt."), image: `${pictures}/overview-before.webp`, alt: l("Original Overview: four balances of 10 days, two team members, a lunch due 11 days ago, then more cards below.", "Overview ở bản đầu: bốn số dư 10 days, hai người trong team, một bữa trưa đã qua 11 ngày, rồi thêm các thẻ bên dưới.") },
            { label: after, tone: "new", say: l("A list of what is waiting. Leave can be approved right here.", "Danh sách việc đang chờ. Duyệt được đơn nghỉ ngay tại đây."), image: `${pictures}/overview-after.webp`, alt: l("New Overview for Admin: company figures, eight items that need action with Approve, Open or Review, and a day schedule.", "Overview mới của Admin: số liệu công ty, tám việc cần xử lý với nút Approve, Open hoặc Review, và lịch trong ngày.") },
          ],
        },
        {
          title: l("Each role sees its own work first", "Mỗi vai trò thấy việc của mình trước"),
          ratio: 1440 / 828,
          pair: [
            { label: "Manager", say: l("What is waiting for approval.", "Việc đang chờ duyệt."), image: `${pictures}/overview-manager.webp`, alt: l("Manager Overview: timesheets and leave requests waiting for approval, things to do, quick actions.", "Overview của Manager: bảng giờ và đơn nghỉ chờ duyệt, việc cần làm, thao tác nhanh.") },
            { label: "Employee", say: l("Hours logged today, then days off left.", "Giờ đã ghi hôm nay, rồi đến số ngày phép còn lại."), image: `${pictures}/overview-employee.webp`, alt: l("Employee Overview: 7 of 8 hours logged today, hours this week, things to do, 10 of 12 leave days left.", "Overview của Employee: hôm nay đã ghi 7 trên 8 giờ, số giờ trong tuần, việc cần làm, phép năm còn 10 trên 12 ngày.") },
          ],
        },
      ],
      source: l("User journey map v2 and audit issues UX-33 and UX-123. A company name was removed from the original screen.", "User journey map v2, lỗi UX-33 và UX-123 trong audit. Đã bỏ tên một công ty khỏi màn bản đầu."),
      child: true,
    },
    {
      id: "access-before-after",
      label: l("Permissions", "Phân quyền"),
      title: l("Know who a change affects before you save it.", "Biết thay đổi ảnh hưởng tới ai trước khi lưu."),
      body: [
        l("This screen decides who can open a page or approve leave. One wrong switch changes the app for everyone in that role, so I added a summary to read before saving. It is one more step, on purpose.", "Màn này quyết định ai mở được trang nào, ai được duyệt nghỉ. Bật nhầm một ô là app đổi với mọi người trong vai trò đó, nên mình thêm một bản tóm tắt để đọc trước khi lưu. Thêm một bước, và mình cố ý như vậy."),
      ],
      figures: [
        {
          id: "up-access",
          title: l("Know what each permission does", "Biết mỗi quyền cho làm gì"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("A list of switches. Nothing says whose data a role can see.", "Một danh sách công tắc. Không chỗ nào nói vai trò này xem được dữ liệu của ai."), image: `${pictures}/access-before.webp`, alt: l("Original Edit admin role screen: two columns of switches, each titled Permission name with placeholder text.", "Màn Edit admin role ở bản đầu: hai cột công tắc, ô nào cũng có tiêu đề Permission name và chữ mẫu.") },
            { label: after, tone: "new", say: l("Each row is a page, each column an action. The role shows how many people have it.", "Mỗi dòng là một trang, mỗi cột là một thao tác. Vai trò có ghi số người."), image: `${pictures}/access-after.webp`, alt: l("New Permissions screen for the Manager role with 2 people: a table of functions by View, Create, Edit, Delete and Approve.", "Màn Permissions mới của vai trò Manager, 2 người: bảng chức năng theo View, Create, Edit, Delete và Approve.") },
          ],
        },
        {
          title: l("Read the effect before saving", "Xem trước ảnh hưởng rồi mới lưu"),
          video: `${pictures}/access.mp4`,
          image: `${pictures}/access.webp`,
          ratio: 4 / 3,
          alt: l("An admin removes View Invoices from the Manager role, widens leave data from team to company, then opens Review and save. The summary names two people, the page removed, what they can no longer do and the wider data. The admin saves.", "Admin bỏ quyền View Invoices của vai trò Manager, mở dữ liệu nghỉ phép từ team ra cả công ty, rồi bấm Review and save. Bản tóm tắt ghi hai người bị ảnh hưởng, trang bị bỏ, việc không còn làm được và phần dữ liệu được mở rộng. Admin bấm lưu."),
          caption: l("Two small ticks, then what they mean for two managers. Sample data.", "Hai lần bấm nhỏ, rồi đến ý nghĩa của chúng với hai quản lý. Dữ liệu mẫu."),
        },
      ],
      source: l("Audit issues UX-88, UX-89 and UX-90. The original screen still had placeholder text, so I judged its structure only. In the prototype, the data setting works for leave and hiring only.", "Lỗi UX-88, UX-89 và UX-90 trong audit. Màn bản đầu còn chữ mẫu nên mình chỉ xét cấu trúc. Trong bản chạy thử, phần chọn dữ liệu mới có tác dụng với nghỉ phép và tuyển dụng."),
      child: true,
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("144 issues, one common cause: missing information.", "144 lỗi, một gốc chung: thiếu thông tin."),
      body: [
        l("The brief asked for one place for daily HR work, with less manual effort. I started by auditing 91 screens of the original version and found 144 issues.", "Brief muốn gom việc nhân sự hằng ngày về một nơi và bớt thao tác thủ công. Mình bắt đầu bằng việc audit 91 màn của bản đầu và tìm thấy 144 lỗi."),
        l("119 of them were rated major, so severity did not tell me where to start. I grouped them into 18 problems and looked for the cause. In the parts shown here it was the same: a number or a button appears without the information behind it.", "Có tới 119 lỗi ở mức lớn, nên nhìn mức độ thì không biết bắt đầu từ đâu. Mình gom lại thành 18 nhóm vấn đề rồi tìm nguyên nhân. Ở những phần có trong bài, nguyên nhân giống nhau: con số hoặc nút bấm hiện ra mà thiếu thông tin đi kèm."),
      ],
      source: l("UX/UI audit of the original version, 91 screens. Effects on users are hypotheses, not observed.", "Audit UX/UI bản đầu, 91 màn. Tác động tới người dùng là giả thuyết, chưa quan sát thực tế."),
    },
    {
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("One person enters the data, another decides with it.", "Người này nhập dữ liệu, người khác dựa vào đó để quyết định."),
      body: [
        l("An employee logs hours or asks for leave. A manager or HR decides from what the screen shows. If something is missing on one side, the other side decides wrong.", "Nhân viên ghi giờ hoặc xin nghỉ. Quản lý hoặc HR quyết định dựa trên những gì màn hình cho thấy. Đầu này thiếu thông tin thì đầu kia dễ quyết định sai."),
      ],
      compare: {
        before: l("Needs to", "Cần làm"),
        after: l("What gets in the way", "Điều cản trở"),
        rows: [
          {
            label: "Employee",
            before: l("Log hours every day, ask for leave", "Ghi giờ mỗi ngày, xin nghỉ"),
            after: l("Both are hidden deep in My Info", "Cả hai nằm sâu trong My Info"),
          },
          {
            label: "Manager",
            before: l("Approve leave, check the team’s hours", "Duyệt nghỉ, xem giờ của team"),
            after: l("No place to approve", "Không có chỗ để duyệt"),
          },
          {
            label: "Admin / HR",
            before: l("Follow leave and hours for the whole company", "Theo dõi ngày nghỉ và giờ làm của cả công ty"),
            after: l("Totals that do not say which period they cover", "Con số tổng không ghi là của kỳ nào"),
          },
        ],
      },
      source: l("Brief, audit and user journey map v2. Main persona: Admin / HR. Personas are assumptions, not interviews.", "Brief, audit và user journey map v2. Persona chính: Admin / HR. Persona là giả định, chưa phỏng vấn."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Three lessons from four other products.", "Ba điều học được từ bốn sản phẩm khác."),
      body: [
        l("I looked at how BambooHR, Factorial, Clockify and Workable handle the same tasks, using public screenshots and help pages.", "Mình xem BambooHR, Factorial, Clockify và Workable xử lý những việc này thế nào, qua ảnh và tài liệu công khai."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What I did with it", "Áp dụng thế nào"),
        rows: [
          {
            label: l("Say when it is done", "Báo khi đã xong"),
            before: l("Clockify confirms after you stop a timer", "Clockify báo lại sau khi bạn dừng timer"),
            after: l("Stopping a timer says what was saved, with Undo", "Dừng timer thì báo đã lưu gì, kèm Undo"),
          },
          {
            label: l("Facts beside the button", "Thông tin cạnh nút"),
            before: l("What you need to decide belongs next to the button", "Thứ cần để quyết định phải nằm cạnh nút bấm"),
            after: l("Days left and who else is away sit beside Approve", "Số ngày còn lại và người cùng nghỉ nằm cạnh Approve"),
          },
          {
            label: l("Numbers that explain themselves", "Con số tự giải thích"),
            before: l("A number needs its period and unit", "Con số cần có kỳ và đơn vị"),
            after: l("“7 of 12 days left in 2026”, not “10 days”", "“7 of 12 days left in 2026”, không phải “10 days”"),
          },
        ],
      },
      source: l("Competitor review: four flows, four products, public material.", "Xem đối thủ: bốn luồng, bốn sản phẩm, tài liệu công khai."),
    },
    {
      id: "structure",
      label: l("Structure", "Cấu trúc"),
      title: l("Time tracking and leave moved out of My Info.", "Ghi giờ và nghỉ phép rời khỏi My Info."),
      body: [
        l(
          "I sorted 82 features into seven areas. Time tracking now sits next to projects, because hours are logged for a project. Leave sits with the calendars, because you want to see who else is away.",
          "Mình xếp 82 chức năng thành bảy phần. Ghi giờ nằm cạnh dự án, vì giờ luôn được ghi cho một dự án. Nghỉ phép nằm cùng lịch, vì bạn cần xem hôm đó còn ai nghỉ.",
        ),
      ],
      groups: [
        { title: "Overview", items: [l("What needs attention today", "Việc cần xử lý hôm nay")] },
        { title: "Projects & time", moved: true, items: [l("Projects, tasks", "Dự án, task"), l("Time tracking, moved from My Info", "Ghi giờ, chuyển từ My Info sang")] },
        { title: "Reports & invoices", items: [l("Personal and team reports", "Báo cáo cá nhân và team"), l("Invoices", "Hóa đơn")] },
        { title: "Calendar & leave", moved: true, items: [l("Calendars", "Lịch cá nhân và công ty"), l("Leave, moved from My Info", "Nghỉ phép, chuyển từ My Info sang")] },
        { title: "Surveys & feedback", items: [l("Surveys", "Khảo sát"), l("Feedback", "Phản hồi")] },
        { title: "Hiring", items: [l("Jobs, candidates, tests", "Tin tuyển, ứng viên, bài test")] },
        { title: "Administration", items: [l("Users, roles, permissions", "Người dùng, vai trò, phân quyền")] },
      ],
      source: l("Card sorting and sitemap. Not tested with users yet.", "Card sorting và sitemap. Chưa kiểm thử với người dùng."),
      child: true,
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("Three steps where the app now helps you decide.", "Ba bước mà app giờ giúp bạn quyết định."),
      body: [
        l(
          "I tried two visual directions and chose the one that feels like a workspace: a fixed menu, white cards, and colour kept for status. Then I drew both flows and marked the steps where people need more information. Those are the three decisions below.",
          "Mình thử hai hướng giao diện và chọn hướng giống một bàn làm việc: menu cố định, thẻ trắng, màu chỉ dành cho trạng thái. Sau đó mình vẽ hai luồng và đánh dấu những bước người dùng cần thêm thông tin. Đó là ba quyết định bên dưới.",
        ),
        l(
          "AI helped me draft wireframes for the complex flows. I checked each draft against six criteria, then reworked it.",
          "AI giúp mình phác wireframe cho các luồng phức tạp. Mình chấm từng bản phác theo sáu tiêu chí rồi chỉnh lại.",
        ),
      ],
      flows: [
        {
          title: l("Time tracking", "Ghi giờ"),
          steps: [
            { text: l("Start a timer on a task", "Bấm giờ cho một task") },
            { text: l("Stop", "Dừng") },
            { ask: true, text: l("Are the times certain? If not, check them first", "Giờ có chắc đúng không? Nếu không, xem lại trước") },
            { text: l("Save to the right day", "Lưu vào đúng ngày") },
            { text: l("Report, then invoice", "Báo cáo, rồi hóa đơn") },
          ],
        },
        {
          title: l("Leave", "Nghỉ phép"),
          steps: [
            { text: l("Choose dates", "Chọn ngày") },
            { ask: true, text: l("How many days does it use, and who else is away?", "Tốn mấy ngày, và ai cũng nghỉ?") },
            { text: l("Send, or change it while it is pending", "Gửi, vẫn sửa được khi còn chờ") },
            { ask: true, text: l("Approve with the same facts in view, with Undo", "Duyệt với đúng những thông tin đó, có Undo") },
            { text: l("Balance and calendar update", "Số dư và lịch cập nhật") },
          ],
        },
      ],
      source: l("Two visual directions, user flows 01 and 02v2, wireframe prompt. Highlighted steps are the three decisions below.", "Hai hướng giao diện, user flow 01 và 02v2, prompt wireframe. Các bước tô vàng là ba quyết định bên dưới."),
    },
    {
      id: "stop",
      label: l("Stopping a timer", "Dừng timer"),
      title: l("Decision 1: check the hours before saving them.", "Quyết định 1: xem lại giờ trước khi lưu."),
      body: [
        l(
          "The app knows when you pressed Stop. It does not know when you stopped working. On a normal day the two are close, so Stop saves at once, with Undo.",
          "App biết lúc bạn bấm Stop, nhưng không biết lúc bạn thật sự nghỉ tay. Ngày bình thường hai lúc đó gần nhau, nên bấm Stop là lưu ngay, có Undo.",
        ),
        l(
          "If the timer has run since yesterday, or pushes the day past eight hours, the app asks for the real times first.",
          "Nếu timer chạy từ hôm qua, hoặc làm ngày vượt quá tám giờ, app hỏi lại giờ thật trước khi lưu.",
        ),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Switching tasks", "Đổi task"),
            before: l("The old timer saves by itself", "Timer cũ tự lưu"),
            after: l("The app asks before it saves", "App hỏi trước khi lưu"),
          },
          {
            label: l("Yesterday’s timer", "Timer từ hôm qua"),
            before: l("Saved to today", "Lưu vào hôm nay"),
            after: l("Saved to the right day, after a check", "Lưu đúng ngày, sau khi xem lại giờ"),
          },
          {
            label: l("The cost", "Cái giá"),
            before: l("Wrong hours reach reports and invoices", "Giờ sai đi vào báo cáo và hóa đơn"),
            after: l("One more question when you switch", "Thêm một câu hỏi khi đổi task"),
          },
        ],
      },
      figures: [
        {
          early: true,
          video: `${pictures}/timer.mp4`,
          image: `${pictures}/timer.webp`,
          ratio: 4 / 3,
          alt: l(
            "A bar at the top shows a timer running since yesterday. The employee opens Review time, changes the end time from 23:59 to 17:30 and saves 1 hour 50 minutes to the right day.",
            "Thanh ở đầu trang báo timer chạy từ hôm qua. Nhân viên mở Review time, sửa giờ kết thúc từ 23:59 thành 17:30 rồi lưu 1 giờ 50 phút vào đúng ngày.",
          ),
          caption: l("A timer left on overnight: check the times, then save. Sample data.", "Timer để quên qua đêm: xem lại giờ rồi mới lưu. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "request",
      label: l("Asking for leave", "Xin nghỉ"),
      title: l("Decision 2: show the number of days before you send.", "Quyết định 2: cho thấy số ngày trước khi gửi."),
      body: [
        l("Three dates on a calendar are not always three days of leave: weekends and holidays do not count, half a day does. The app knows the rules, so it does the counting.", "Chọn ba ngày trên lịch chưa chắc tốn ba ngày phép: cuối tuần và ngày lễ không tính, nửa ngày thì có. App biết quy tắc nên app tự đếm."),
        l("If you ask for more than you have left, the app warns you but still lets you send. Saying no is the manager’s job, not the form’s.", "Nếu bạn xin nhiều hơn số còn lại, app cảnh báo nhưng vẫn cho gửi. Từ chối là việc của quản lý, không phải của biểu mẫu."),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Days used", "Số ngày sẽ dùng"),
            before: l("Not shown", "Không hiện"),
            after: l("Counted as you choose dates", "Đếm ngay khi chọn ngày"),
          },
          {
            label: l("Half a day", "Nửa ngày"),
            before: l("Missing", "Không có"),
            after: l("Morning or afternoon", "Sáng hoặc chiều"),
          },
          {
            label: l("Changed your mind", "Đổi ý"),
            before: l("No way to edit or cancel", "Không sửa, không hủy được"),
            after: l("Edit or cancel while it is waiting", "Sửa hoặc hủy khi đơn còn chờ"),
          },
          {
            label: l("The cost", "Cái giá"),
            before: l("People have to ask each other later", "Phải hỏi qua hỏi lại về sau"),
            after: l("HR must keep the holiday settings right", "HR phải cài đúng ngày lễ và chính sách"),
          },
        ],
      },
      figures: [
        {
          early: true,
          video: `${pictures}/request.mp4`,
          image: `${pictures}/request.webp`,
          ratio: 4 / 3,
          alt: l("An employee opens the request form, chooses 22 to 24 December, sees that it uses 3 days with 10 of 12 left and that two colleagues are away, then sends it. The days appear on the calendar as waiting for approval.", "Nhân viên mở biểu mẫu xin nghỉ, chọn 22 đến 24/12, thấy đơn dùng 3 ngày, còn 10 trên 12 và có hai đồng nghiệp cũng nghỉ, rồi gửi. Ba ngày hiện trên lịch ở trạng thái chờ duyệt."),
          caption: l("The number changes as you choose dates, before anything is sent. Sample data.", "Con số đổi theo ngày bạn chọn, trước khi gửi đơn. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "approve",
      label: l("Approving leave", "Duyệt nghỉ"),
      title: l("Decision 3: put the facts beside the Approve button.", "Quyết định 3: đặt thông tin cạnh nút duyệt."),
      body: [
        l("In my draft, a manager could approve in one click but had to guess: the row did not say how many days would be left or who else was away.", "Ở bản nháp, quản lý duyệt bằng một lần bấm nhưng phải đoán: dòng đó không nói sẽ còn mấy ngày hay ai cũng nghỉ."),
        l("A confirmation box would slow down every approval and still not answer that. So I put the facts in the row. Approving stays one click, and Undo is there for a few seconds.", "Thêm hộp xác nhận thì đơn nào cũng chậm lại mà vẫn không trả lời được câu đó. Vì vậy mình đưa thông tin vào ngay trong dòng. Duyệt vẫn là một lần bấm, và có Undo trong vài giây."),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Before deciding", "Trước khi duyệt"),
            before: l("Name, dates, type and reason", "Tên, ngày, loại nghỉ và lý do"),
            after: l("Also the days left and who else is away", "Thêm số ngày còn lại và người cùng nghỉ"),
          },
          {
            label: l("Wrong click", "Bấm nhầm"),
            before: l("No Undo", "Không hoàn tác được"),
            after: l("Undo puts the request back to waiting", "Undo đưa đơn về trạng thái chờ"),
          },
          {
            label: l("Your own request", "Đơn của chính mình"),
            before: l("A manager could approve it", "Quản lý tự duyệt được"),
            after: l("Goes to someone else", "Chuyển cho người khác duyệt"),
          },
          {
            label: l("The cost", "Cái giá"),
            before: l("Decisions based on a guess", "Quyết định dựa vào phỏng đoán"),
            after: l("A wider table, tight on a small screen", "Bảng rộng hơn, màn nhỏ sẽ chật"),
          },
        ],
      },
      figures: [
        {
          early: true,
          video: `${pictures}/approve.mp4`,
          image: `${pictures}/approve.webp`,
          ratio: 4 / 3,
          alt: l("HR opens Ngoc Mai’s request, reads that 9 of 12 days would be left and that two colleagues are away, approves it, then uses Undo and the request returns to the waiting list.", "HR mở đơn của Ngọc Mai, thấy sẽ còn 9 trên 12 ngày và có hai đồng nghiệp cũng nghỉ, bấm duyệt, rồi bấm Undo và đơn quay lại danh sách chờ."),
          caption: l("Read the facts, approve, and undo a wrong click. Sample data.", "Xem thông tin, duyệt, và hoàn tác nếu bấm nhầm. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "found",
      label: l("What they share", "Điểm chung"),
      title: l("The app shows what it knows, and asks only what it cannot know.", "Điều app biết thì app cho thấy. Điều app không biết thì mới hỏi."),
      body: [
        l("My first draft looked cleaner than the original but had the same gaps. No single screen showed that. I found it by running each flow from start to finish in each role, with help from AI. This was a self-check, not a test with users.", "Bản nháp đầu tiên của mình trông gọn hơn bản đầu nhưng vẫn thiếu đúng những thông tin đó. Nhìn từng màn thì không thấy. Mình chỉ phát hiện khi chạy trọn từng luồng theo từng vai trò, có AI hỗ trợ. Đây là tự kiểm tra, không phải kiểm thử với người dùng."),
      ],
      compare: {
        before: l("Does the app know enough?", "App có đủ thông tin không?"),
        after: l("What it does", "App làm gì"),
        rows: [
          {
            label: l("Stop today’s timer", "Dừng timer hôm nay"),
            before: l("Yes: start and end times", "Có: giờ bắt đầu và kết thúc"),
            after: l("Saves at once, with Undo", "Lưu ngay, có Undo"),
          },
          {
            label: l("Stop yesterday’s timer", "Dừng timer hôm qua"),
            before: l("No: when did you really stop?", "Không: bạn nghỉ tay lúc nào?"),
            after: l("Asks for the times first", "Hỏi lại giờ trước"),
          },
          {
            label: l("Send a request", "Gửi đơn nghỉ"),
            before: l("Yes: days left, holidays, who is away", "Có: số ngày còn lại, ngày lễ, ai đang nghỉ"),
            after: l("Shows them while you choose", "Cho thấy ngay khi đang chọn"),
          },
          {
            label: l("Approve a request", "Duyệt đơn"),
            before: l("Yes: the same facts", "Có: cũng những thông tin đó"),
            after: l("Records at once, with Undo", "Ghi nhận ngay, có Undo"),
          },
          {
            label: l("Reject a request", "Từ chối đơn"),
            before: l("No: what is the reason?", "Không: lý do là gì?"),
            after: l("Asks for it", "Hỏi lý do"),
          },
        ],
      },
    },
    {
      id: "system",
      label: "Design system",
      title: l("Warnings appear only when something is wrong.", "Cảnh báo chỉ xuất hiện khi có vấn đề."),
      body: [
        l(
          "I adapted a design system based on Ant Design v6 to peopleDesk’s colours and type. When a piece was missing, I changed the design instead of drawing a new component.",
          "Mình chỉnh bộ design system dựa trên Ant Design v6 theo màu và chữ của peopleDesk. Khi thiếu một phần, mình đổi thiết kế thay vì vẽ thêm component mới.",
        ),
        l("One example: the same message box stays neutral when you have enough days, and turns into a warning when you ask for too many. If every message were yellow, people would stop reading them.", "Một ví dụ: cùng một ô thông báo, đủ ngày thì để màu trung tính, xin quá số ngày thì mới thành cảnh báo. Nếu thông báo nào cũng màu vàng, người dùng sẽ không đọc nữa."),
      ],
      figures: [
        {
          early: true,
          pair: [
            { label: l("Enough days: information", "Đủ ngày: chỉ là thông tin"), image: `${pictures}/ds-ok.webp`, ratio: 2040 / 150, alt: l("Neutral line: uses 3 days, 10 of 12 left in 2026.", "Dòng trung tính: dùng 3 ngày, còn 10 trên 12 của năm 2026.") },
            { label: l("Too many days: a warning", "Quá số ngày: cảnh báo"), image: `${pictures}/ds-over.webp`, ratio: 2040 / 222, alt: l("Line with a warning icon: uses 13 days, 10 of 12 left. This is more than you have left.", "Dòng có icon cảnh báo: dùng 13 ngày, còn 10 trên 12. Đơn vượt quá số ngày còn lại.") },
          ],
          caption: l("Same component, same place. Only the colour and the words change. Sample data.", "Cùng component, cùng vị trí. Chỉ đổi màu và chữ. Dữ liệu mẫu."),
        },
      ],
      compare: {
        before: l("Rule", "Quy tắc"),
        after: l("Why", "Để làm gì"),
        rows: [
          {
            label: l("Colour", "Màu"),
            before: l("Warning colour only for problems, always with words", "Màu cảnh báo chỉ dành cho vấn đề, luôn đi kèm chữ"),
            after: l("Clear even if you cannot tell colours apart", "Khó phân biệt màu vẫn hiểu được"),
          },
          {
            label: l("Buttons", "Nút"),
            before: l("One solid purple button per screen", "Mỗi màn một nút tím đặc"),
            after: l("You see what to do next", "Nhìn là thấy việc cần làm tiếp"),
          },
          {
            label: l("Values", "Giá trị"),
            before: l("Colours, spacing and type only from tokens", "Màu, khoảng cách và chữ chỉ lấy từ token"),
            after: l("Every screen looks like the same product", "Màn nào cũng trông như cùng một sản phẩm"),
          },
        ],
      },
    },
    {
      id: "brand",
      label: l("Brand colour", "Màu thương hiệu"),
      title: l("From teal to violet, and from four accents to one.", "Từ xanh ngọc sang tím, và từ bốn màu nhấn còn một."),
      body: [
        l(
          "The new brand guideline uses violet. The original used teal, dark blue, red and gold as accents, so colour could not tell you what to press or what was wrong. Red marked the open tab, for example, but also a total that was not an error.",
          "Brand guideline mới dùng màu tím. Bản đầu dùng cả xanh ngọc, xanh đậm, đỏ và vàng để nhấn, nên nhìn màu không biết nên bấm gì hay chỗ nào có lỗi. Ví dụ, màu đỏ vừa đánh dấu tab đang mở, vừa dùng cho một con số tổng không hề sai.",
        ),
        l(
          "Now violet means “press here” or “you are here”. Yellow, red and green are only for status.",
          "Giờ màu tím nghĩa là “bấm vào đây” hoặc “bạn đang ở đây”. Vàng, đỏ và xanh lá chỉ dành cho trạng thái.",
        ),
      ],
      palettes: [
        {
          title: l("Original version", "Bản đầu"),
          colors: [
            { hex: "#56BAB4", use: l("Brand, headers, some numbers", "Thương hiệu, mảng đầu menu, một số con số") },
            { hex: "#457889", use: l("Buttons, icons, open menu item", "Nút, icon, mục menu đang mở") },
            { hex: "#A64342", use: l("Open tab, a total", "Tab đang mở, một con số tổng") },
            { hex: "#BDA946", use: l("Pause button, overtime", "Nút tạm dừng, giờ làm thêm") },
          ],
        },
        {
          title: l("Now", "Bây giờ"),
          colors: [
            { hex: "#6D4AFF", use: l("Main button, links. White text on it reaches 5.15:1 (AA)", "Nút chính, link. Chữ trắng trên nền này đạt 5,15:1 (AA)") },
            { hex: "#EAE8FF", use: l("Where you are: open menu item, chosen day", "Chỗ đang đứng: mục menu đang mở, ngày đang chọn") },
            { hex: "#FAAD14", use: l("Status: needs attention", "Trạng thái: cần chú ý") },
            { hex: "#52C41A", use: l("Status: done", "Trạng thái: đã xong") },
          ],
        },
      ],
      source: l("The brief, the brand guideline and the design system tokens. Original colours were sampled from its screens.", "Brief, brand guideline và token của design system. Màu bản đầu lấy mẫu từ chính các màn đó."),
      child: true,
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("It works from start to finish, but has no users yet.", "App chạy được từ đầu đến cuối, nhưng chưa có người dùng."),
      body: [
        l(
          "You can start a timer and follow it to the report, or ask for leave and see it approved. I have not tested it with users, so I cannot say it is faster or easier.",
          "Bạn có thể bấm giờ rồi xem đến báo cáo, hoặc xin nghỉ rồi thấy đơn được duyệt. Mình chưa thử với người dùng, nên chưa thể nói bản này nhanh hơn hay dễ dùng hơn.",
        ),
      ],
      groups: [
        {
          title: l("Delivered", "Đã làm xong"),
          items: [
            l("Audit of 91 screens", "Audit 91 màn"),
            l("Sitemap, competitor review, user flows", "Sitemap, xem đối thủ, user flow"),
            l("Adapted design system", "Design system đã chỉnh theo thương hiệu"),
            l("Working prototype of the four parts above", "Bản chạy thử của bốn phần ở trên"),
          ],
        },
        {
          title: l("What went well", "Điều làm tốt"),
          items: [
            l("Each of the eight upgrades answers an issue from the audit", "Mỗi điểm trong tám nâng cấp đều sửa một lỗi từ audit"),
            l("I caught the gaps in my draft before anyone used it", "Mình tìm ra chỗ thiếu của bản nháp trước khi có người dùng"),
          ],
        },
        {
          title: l("Lessons", "Bài học"),
          items: [
            l("Group issues by cause to know where to start", "Gom lỗi theo nguyên nhân mới biết bắt đầu từ đâu"),
            l("Each screen can look right while the whole flow is wrong", "Từng màn trông đúng, nhưng cả luồng vẫn có thể sai"),
          ],
        },
        {
          title: l("Limits", "Hạn chế"),
          items: [
            l("No interviews: personas come from the brief and audit", "Chưa phỏng vấn, persona lấy từ brief và audit"),
            l("No leave by the hour and no attachments yet", "Chưa có nghỉ theo giờ và file đính kèm"),
            l("Designed for desktop only", "Chỉ thiết kế cho desktop"),
          ],
        },
      ],
    },
    {
      id: "walkthrough",
      label: l("Self walkthrough", "Tự đi qua"),
      title: l("I ran five tasks myself and found four things to fix.", "Mình tự đi qua năm nhiệm vụ và thấy bốn chỗ cần sửa."),
      body: [
        l(
          "Before inviting anyone, I tried the test tasks in the running app, one role at a time. This is a self-check, not user testing: I know the app too well to be a fair judge.",
          "Trước khi mời ai, mình thử các nhiệm vụ test trên app đang chạy, theo từng vai trò. Đây là tự kiểm tra, chưa phải test với người dùng, vì mình đã quá quen app.",
        ),
      ],
      figures: [
        {
          early: true,
          title: l("One forgotten timer, two different numbers", "Một timer quên tắt, hai con số khác nhau"),
          ratio: 1440 / 828,
          pair: [
            { label: "Overview", say: l("Counts 17h 50m as logged for Monday, with no warning.", "Tính 17 giờ 50 phút là giờ đã ghi của thứ Hai, không cảnh báo."), image: `${pictures}/walk-overview.webp`, alt: l("Overview on Tuesday morning: the weekly chart shows 2d 1h 50m logged on Monday, with no warning about the running timer.", "Overview sáng thứ Ba: biểu đồ tuần ghi 2d 1h 50m vào thứ Hai, không có cảnh báo về timer đang chạy.") },
            { label: "Time tracking", say: l("Shows 0m for Monday until you check the times.", "Ghi 0m cho thứ Hai đến khi bạn xem lại giờ."), image: `${pictures}/walk-time.webp`, alt: l("Time tracking at the same moment: Monday shows 0m, and a bar asks to check the times of the timer.", "Màn Time tracking cùng lúc đó: thứ Hai ghi 0m, và một thanh nhắc xem lại giờ của timer.") },
          ],
        },
      ],
      compare: {
        before: l("What I saw", "Mình thấy gì"),
        after: l("What to change next", "Sẽ sửa thế nào"),
        rows: [
          {
            label: l("Forgotten timer", "Timer quên tắt"),
            before: l("Overview counts unsaved hours as logged and gives no warning", "Overview tính cả giờ chưa lưu và không cảnh báo"),
            after: l("Show the same warning on both screens, and keep unsaved hours out of the total", "Hai màn dùng chung một cảnh báo, giờ chưa lưu không cộng vào tổng"),
          },
          {
            label: l("Leave around Tet", "Nghỉ quanh Tết"),
            before: l("4 to 12 February uses 2 days, but the form does not say why", "Từ 4 đến 12/2 chỉ tốn 2 ngày, nhưng biểu mẫu không nói vì sao"),
            after: l("Name the holidays and weekends that were not counted", "Ghi rõ ngày lễ và cuối tuần nào không tính"),
          },
          {
            label: l("Approving", "Duyệt đơn"),
            before: l("Once the Undo message is gone, the decision cannot be changed", "Thông báo Undo biến mất là không đổi quyết định được nữa"),
            after: l("Allow a change from the request details until the leave starts", "Cho đổi trong chi tiết đơn, đến trước ngày nghỉ"),
          },
          {
            label: l("Permissions", "Phân quyền"),
            before: l("After saving, “Check a person” opens on yourself, not on someone affected", "Lưu xong, “Check a person” mở ra chính bạn, không phải người vừa bị đổi quyền"),
            after: l("Open it on a person in the role that changed", "Mở sẵn một người trong vai trò vừa đổi"),
          },
        ],
      },
      source: l("Self walkthrough of the working prototype, with help from AI and sample data. These four are not fixed yet.", "Tự đi qua bản chạy thử, có AI hỗ trợ, với dữ liệu mẫu. Bốn chỗ này chưa sửa."),
      child: true,
    },
    {
      id: "unproven",
      label: l("User test plan", "Kế hoạch test"),
      title: l("Next step: test with five people.", "Bước tiếp theo: test với năm người."),
      body: [
        l(
          "The script, five tasks and the note sheet are ready, about 20 minutes a person. No session has taken place yet. I will watch for three ways my decisions could be wrong.",
          "Lời dẫn, năm nhiệm vụ và phiếu ghi đã sẵn sàng, mỗi người khoảng 20 phút. Chưa có buổi nào diễn ra. Mình sẽ để ý ba điều có thể cho thấy mình quyết định sai.",
        ),
      ],
      compare: {
        before: l("I am wrong if", "Mình sai nếu"),
        after: l("I will check", "Mình sẽ xem"),
        rows: [
          {
            label: l("Check the hours", "Xem lại giờ"),
            before: l("People save without reading the question", "Người dùng bấm lưu mà không đọc câu hỏi"),
            after: l("Is the end time they save the real one?", "Giờ kết thúc họ lưu có đúng không?"),
          },
          {
            label: l("Show the days", "Cho thấy số ngày"),
            before: l("People do not notice the number", "Người dùng không để ý con số"),
            after: l("Can they say how many days they used?", "Họ có nói được mình vừa dùng mấy ngày không?"),
          },
          {
            label: l("Facts beside Approve", "Thông tin cạnh nút duyệt"),
            before: l("Managers approve without looking at them", "Quản lý bấm duyệt mà không nhìn"),
            after: l("Do they mention who else is away?", "Họ có nhắc đến người cùng nghỉ không?"),
          },
        ],
      },
      child: true,
    },
  ],
};
