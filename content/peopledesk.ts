// Case study: peopleDesk. Facts come from CASESTUDY.md and CONTEXT.md in the people-desk repo.
// The app has sample data and no user testing yet, so nothing here may claim a measured result.
// The previous version is only called "the old peopleDesk": its former name must not appear here or in a picture.
// Its screens may be shown only with the name and logo replaced by peopleDesk (Hoi, 26/12/2026): use the files here, never a fresh Figma export.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/peopledesk";
const before = l("Original version", "Bản đầu");
const after = l("Current app", "App hiện tại");

export const peopledesk: Project = {
  slug: "peopledesk",
  title: "peopleDesk",
  status: l("Working prototype 2026", "Bản chạy thử 2026"),
  summary: l(
    "Redesigning time tracking and leave in an HR app, so people see what a button rests on before they press it.",
    "Thiết kế lại phần ghi giờ và nghỉ phép của một app nhân sự, để người dùng thấy đủ căn cứ trước khi bấm nút.",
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
        l("You forgot to stop the timer yesterday afternoon. Saving 19 hours is wrong. Deleting it loses the work you did do.", "Chiều hôm qua bạn quên tắt timer. Lưu 19 giờ thì sai, mà xóa đi thì mất luôn phần đã làm."),
        l("Leave has the same trap. A form offers to add 2 days before you have chosen a date. A manager opens a request and cannot see who else will be away. In both flows the button is ready before the facts are. This case study is about finding that pattern, first in the original version, then in my own draft of the new one, and designing around it.", "Nghỉ phép cũng có cái bẫy đó. Biểu mẫu mời thêm 2 ngày khi bạn còn chưa chọn ngày nào. Quản lý mở một đơn mà không biết hôm đó còn ai nghỉ. Ở cả hai luồng, nút bấm có sẵn trước khi có đủ thông tin. Bài này kể cách mình nhận ra điều đó, trước ở bản đầu, rồi ở chính bản nháp của app mới, và thiết kế lại quanh nó."),
      ],
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("The original screens asked for an answer without giving the facts.", "Màn hình ở bản đầu đòi câu trả lời mà không đưa đủ thông tin."),
      body: [
        l(
          "The brief had a business goal: bring daily HR work into one place, with less manual effort in logging hours, approving leave and hiring. For the people using it, the goal is simpler: finish the task and be sure it was recorded.",
          "Brief đặt ra mục tiêu kinh doanh: gom việc nhân sự hằng ngày về một nơi, và giảm thao tác thủ công khi ghi giờ, duyệt nghỉ và tuyển dụng. Với người dùng, mục tiêu đơn giản hơn: làm xong việc và chắc rằng việc đó đã được ghi nhận.",
        ),
        l(
          "I audited 91 screens of the original version and logged 144 product issues. 119 of them were rated major, so severity alone could not tell me where to start. I grouped them into 18 pain points and looked for causes instead.",
          "Mình audit 91 màn của bản đầu và ghi lại 144 lỗi sản phẩm. Có tới 119 lỗi ở mức lớn, nên chỉ nhìn mức độ thì không biết bắt đầu từ đâu. Vì vậy mình gom lại thành 18 nhóm vấn đề và tìm nguyên nhân.",
        ),
        l(
          "I picked two flows that had complete screens in the original version: time tracking and leave. Their issues looked unrelated: a pause button, a date filter, a balance, a form. Side by side they share one cause: a number or a button appears without what it is based on. The dashboard and permissions had the same problem, so they are here too. Parts of the app that had no original screens are left out.",
          "Mình chọn hai luồng có đủ màn ở bản đầu: ghi giờ và nghỉ phép. Các lỗi trông không liên quan: một nút tạm dừng, một bộ lọc ngày, một số dư, một biểu mẫu. Đặt cạnh nhau thì chúng chung một gốc: con số hoặc nút bấm hiện ra mà thiếu căn cứ đi kèm. Dashboard và phân quyền cũng mắc lỗi đó nên có trong bài. Những phần bản đầu chưa có màn nào thì không.",
        ),
      ],
      source: l("UX/UI audit of the original version, 91 screens. Effects on users are hypotheses, not observed.", "Audit UX/UI bản đầu, 91 màn. Tác động tới người dùng là giả thuyết, chưa quan sát thực tế."),
    },
    {
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Four areas, one question for each screen: what is this based on?", "Bốn phần, mỗi màn một câu hỏi: cái này dựa vào đâu?"),
      body: [
        l(
          "Each pair starts with what the audit found, then what changed. The app name and logo in the original screens have been replaced with peopleDesk.",
          "Mỗi cặp ảnh bắt đầu từ lỗi trong audit, rồi đến chỗ đã đổi. Tên và logo trong ảnh bản đầu được thay bằng peopleDesk.",
        ),
      ],
    },
    {
      id: "time-before-after",
      label: l("Time tracking", "Ghi giờ"),
      title: l("Three time screens, three questions they could not answer.", "Ba màn ghi giờ, ba câu hỏi chưa trả lời được."),
      body: [
        l(
          "Hours pass through three screens: the day they are logged, the week, then the report. A number that is unclear on the first stays unclear in the last.",
          "Giờ làm đi qua ba màn: ngày ghi giờ, tuần, rồi báo cáo. Con số không rõ ở màn đầu thì đến báo cáo vẫn không rõ.",
        ),
      ],
      figures: [
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/day-before.webp`, alt: l("Original daily report: eight tasks, each with a pause or play button and a tick, some without a start time.", "Báo cáo ngày ở bản đầu: tám task, dòng nào cũng có nút dừng hoặc chạy và dấu tick, có dòng chưa có giờ bắt đầu.") },
            { label: after, image: `${pictures}/day-after.webp`, alt: l("New Time tracking day: one bar for the running timer, the week on top, today’s total and two saved entries.", "Màn Time tracking mới: một thanh cho timer đang chạy, tuần ở trên, tổng giờ hôm nay và hai dòng đã lưu.") },
          ],
          caption: l(
            "Is the timer running? Tasks that never started had a pause button and every row had a tick. Now one bar names the one running timer, and the table holds only what is saved.",
            "Timer có đang chạy? Task chưa bắt đầu vẫn có nút tạm dừng và dòng nào cũng có dấu tick. Giờ một thanh ghi rõ timer đang chạy, còn bảng chỉ chứa giờ đã lưu.",
          ),
        },
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/week-before.webp`, alt: l("Original weekly view: the date range covers January 2023 while every row is dated 03/09/2023.", "Màn weekly ở bản đầu: khoảng ngày chọn cả tháng 1/2023 nhưng mọi dòng ghi 03/09/2023.") },
            { label: after, image: `${pictures}/week-after.webp`, alt: l("New week view: seven days from 14 to 20 December, one column a day, with daily and weekly totals.", "Màn tuần mới: bảy ngày từ 14 đến 20/12, mỗi ngày một cột, có tổng ngày và tổng tuần.") },
          ],
          caption: l(
            "Which period is this? “Weekly” covered a whole month and the rows showed another one. Now a week is seven columns, and the totals add up on the same screen.",
            "Đang xem kỳ nào? “Weekly” chọn cả một tháng, còn các dòng lại ghi tháng khác. Giờ một tuần là bảy cột, và các số tổng cộng ngay trên màn đó.",
          ),
        },
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/report-before.webp`, alt: l("Original time report: the table of hours is titled Time off history, and 08:30 to 13:00 counts as 4 hours.", "Báo cáo giờ ở bản đầu: bảng giờ làm có tiêu đề Time off history, và 08:30 đến 13:00 ghi là 4 giờ.") },
            { label: after, image: `${pictures}/report-after.webp`, alt: l("New personal report: the period, total time, billable share and hours for each project.", "Báo cáo cá nhân mới: kỳ báo cáo, tổng giờ, phần tính phí và số giờ của từng dự án.") },
          ],
          caption: l(
            "How was it counted? Hours sat under the title “Time off history”, and 08:30 to 13:00 became 4 hours with no reason. Now the report states its period and its units: 1d is 8 hours, 1w is 5 days.",
            "Số giờ tính thế nào? Bảng giờ mang tiêu đề “Time off history”, và 08:30 đến 13:00 thành 4 giờ mà không giải thích. Giờ báo cáo ghi rõ kỳ và đơn vị: 1d là 8 giờ, 1w là 5 ngày.",
          ),
        },
      ],
      source: l("Audit issues UX-67, UX-68 and UX-106, all rated major. New screens use sample data.", "Lỗi UX-67, UX-68 và UX-106 trong audit, đều ở mức lớn. Màn mới dùng dữ liệu mẫu."),
      child: true,
    },
    {
      id: "leave-before-after",
      label: l("Leave", "Nghỉ phép"),
      title: l("Three leave screens, and nothing to decide with.", "Ba màn nghỉ phép, và không có gì để dựa vào khi quyết định."),
      body: [
        l("The leave screens had most of the parts: balances, a form, a calendar, statuses. They were missing the links between them.", "Màn nghỉ phép có gần đủ các phần: số dư, biểu mẫu, lịch, trạng thái. Thứ còn thiếu là mối liên hệ giữa chúng."),
      ],
      figures: [
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/leave-before.webp`, alt: l("Original Time off page: vacation, bereavement, public holidays, sickness and Covid-19 absence each show 10 days, next to a calendar without a legend.", "Màn Time off ở bản đầu: nghỉ phép, nghỉ tang, ngày lễ, nghỉ ốm và nghỉ Covid-19 đều ghi 10 days, cạnh một lịch không có chú thích màu.") },
            { label: after, image: `${pictures}/leave-after.webp`, alt: l("New My calendar: 7 of 12 annual leave days left in 2026, 2 used and 3 pending, with each request on the calendar.", "Màn My calendar mới: phép năm còn 7 trên 12 ngày của 2026, đã dùng 2, đang chờ 3, kèm từng đơn trên lịch.") },
          ],
          caption: l("How many days do I have? Every type said “10 days”: granted, used or left? Now the balance states the year, what is left, used and pending, and the calendar has a legend.", "Mình còn mấy ngày? Loại nào cũng ghi “10 days”, không rõ là được cấp, đã dùng hay còn lại. Giờ số dư ghi rõ năm nào, còn bao nhiêu, đã dùng và đang chờ bao nhiêu, và lịch có chú thích."),
        },
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/request-before.webp`, alt: l("Original request form: both dates are empty, yet the button says Add 2 days.", "Biểu mẫu xin nghỉ ở bản đầu: hai ô ngày còn trống nhưng nút ghi Add 2 days.") },
            { label: after, image: `${pictures}/request-after.webp`, alt: l("New request form: 22 to 24 December uses 3 days, 10 of 12 left, and two colleagues are away then.", "Biểu mẫu mới: từ 22 đến 24/12 dùng 3 ngày, còn 10 trên 12, và có hai đồng nghiệp cũng nghỉ.") },
          ],
          caption: l("What will this cost me? The button said “Add 2 days” while both dates were empty. Now the form counts the working days you chose and shows them next to what you have.", "Đơn này tốn mấy ngày? Nút ghi “Add 2 days” khi cả hai ô ngày còn trống. Giờ biểu mẫu đếm số ngày làm việc bạn chọn và đặt cạnh số ngày bạn có."),
        },
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/approve-before.webp`, alt: l("Original time off report: requests marked Pending, Approved or Rejected, and every row offers only edit and delete.", "Báo cáo nghỉ phép ở bản đầu: đơn có trạng thái Pending, Approved, Rejected, còn dòng nào cũng chỉ có sửa và xóa.") },
            { label: after, image: `${pictures}/approve-after.webp`, alt: l("New Leave requests: each row shows the balance after, who else is away, and Reject and Approve.", "Màn Leave requests mới: mỗi dòng có số dư sau khi nghỉ, ai cũng nghỉ, và nút Reject, Approve.") },
          ],
          caption: l("Who decides, and where? A request could be Pending, but no button approved or rejected it; each row only had edit and delete. Now the decision sits in the row, beside the balance and who else is away.", "Ai duyệt, và duyệt ở đâu? Đơn có trạng thái Pending nhưng không có nút duyệt hay từ chối, dòng nào cũng chỉ có sửa và xóa. Giờ nút quyết định nằm ngay trong dòng, cạnh số dư và người cùng nghỉ."),
        },
      ],
      source: l("Audit issues UX-59, UX-62, UX-63 and UX-107. The third original screen starts further down the page. New screens use sample data.", "Lỗi UX-59, UX-62, UX-63 và UX-107 trong audit. Ảnh thứ ba của bản đầu lấy từ giữa trang. Màn mới dùng dữ liệu mẫu."),
      child: true,
    },
    {
      id: "overview-before-after",
      label: l("Dashboard", "Dashboard"),
      title: l("Nine cards, and none says what to do first.", "Chín thẻ, và không thẻ nào nói việc cần làm trước."),
      body: [
        l("Both flows start on the dashboard, so I redesigned it with them. The original had one page for everyone. An employee’s own days off sat on the same page as the number of people without a pay rise, and a leave request waiting for approval was nowhere on it.", "Cả hai luồng đều bắt đầu từ dashboard, nên mình thiết kế lại nó cùng lúc. Bản đầu có một trang chung cho mọi người. Số ngày nghỉ của một nhân viên nằm cùng trang với số người chưa được tăng lương, còn đơn nghỉ đang chờ duyệt thì không có ở đâu cả."),
        l("I started from the job rather than the cards. Each role now opens its own Overview, and near the top is work that can be finished right there. News did not disappear, it moved: birthdays, holidays and people off share one day schedule.", "Mình bắt đầu từ công việc chứ không từ các thẻ. Giờ mỗi vai trò mở ra một Overview riêng, và gần đầu trang là việc có thể xử lý ngay tại đó. Tin tức không mất đi mà chuyển chỗ: sinh nhật, ngày lễ và người đang nghỉ nằm chung trong một lịch theo ngày."),
      ],
      compare: {
        before: l("Original version", "Bản đầu"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Days off", "Số ngày nghỉ"),
            before: l("“10 days”", "“10 days”"),
            after: l("“10 of 12 days left in 2026”", "“10 of 12 days left in 2026”"),
          },
          {
            label: l("Leave waiting for approval", "Đơn nghỉ chờ duyệt"),
            before: l("Not on the dashboard", "Không có trên dashboard"),
            after: l("In the first list, with Reject and Approve", "Nằm trong danh sách đầu, có Reject và Approve"),
          },
          {
            label: l("The cost", "Cái giá"),
            before: l("One page to maintain", "Chỉ phải giữ một trang"),
            after: l("Three pages that must stay consistent", "Ba trang phải luôn khớp nhau"),
          },
        ],
      },
      figures: [
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/overview-before.webp`, alt: l("Original Overview: four balances of 10 days, two team members, a lunch due 11 days ago, then more cards below.", "Overview ở bản đầu: bốn số dư 10 days, hai người trong team, một bữa trưa đã qua 11 ngày, rồi thêm các thẻ bên dưới.") },
            { label: after, image: `${pictures}/overview-after.webp`, alt: l("New Overview for Admin: company figures, eight items that need action with Approve, Open or Review, and a day schedule.", "Overview mới của Admin: số liệu công ty, tám việc cần xử lý với nút Approve, Open hoặc Review, và lịch trong ngày.") },
          ],
          caption: l("What needs me today? The first screen held balances, faces and a lunch from 11 days ago. Now it lists what is waiting, and a leave request can be approved without opening another page.", "Hôm nay có gì cần mình? Màn đầu tiên chỉ có số dư, ảnh đồng nghiệp và một bữa trưa đã qua 11 ngày. Giờ là danh sách việc đang chờ, và có thể duyệt đơn nghỉ mà không cần mở trang khác."),
        },
        {
          ratio: 1440 / 828,
          pair: [
            { label: l("Now: Manager", "Bây giờ: Manager"), image: `${pictures}/overview-manager.webp`, alt: l("Manager Overview: timesheets and leave requests waiting for approval, things to do, quick actions.", "Overview của Manager: bảng giờ và đơn nghỉ chờ duyệt, việc cần làm, thao tác nhanh.") },
            { label: l("Now: Employee", "Bây giờ: Employee"), image: `${pictures}/overview-employee.webp`, alt: l("Employee Overview: 7 of 8 hours logged today, hours this week, things to do, 10 of 12 leave days left.", "Overview của Employee: hôm nay đã ghi 7 trên 8 giờ, số giờ trong tuần, việc cần làm, phép năm còn 10 trên 12 ngày.") },
          ],
          caption: l("Same layout, a different first answer. A manager sees what is waiting for approval. An employee sees today’s hours, then the leave they have left.", "Cùng bố cục, nhưng câu trả lời đầu tiên khác nhau. Quản lý thấy việc đang chờ duyệt. Nhân viên thấy số giờ hôm nay, rồi đến số ngày phép còn lại."),
        },
      ],
      source: l("User journey map v2 and audit issues UX-33 and UX-123. A company name was removed from the original screen. New screens use sample data.", "User journey map v2, lỗi UX-33 và UX-123 trong audit. Đã bỏ tên một công ty khỏi màn bản đầu. Màn mới dùng dữ liệu mẫu."),
      child: true,
    },
    {
      id: "access-before-after",
      label: l("Permissions", "Phân quyền"),
      title: l("A switch that changes what people can do, without saying what.", "Một công tắc đổi quyền của người khác mà không nói đổi điều gì."),
      body: [
        l("Which pages a person can open, and whether they may approve leave, is decided here. In the original, a role was edited through a list of switches. Some of its text was still placeholder, so I judged the structure instead: no way to say whose data a role may see, and no step showing who a change would affect.", "Ai mở được trang nào và có được duyệt nghỉ hay không đều quyết định ở đây. Ở bản đầu, một vai trò được sửa qua danh sách công tắc. Một phần chữ vẫn là nội dung mẫu, nên mình xét cấu trúc: không có chỗ chọn vai trò đó xem được dữ liệu của ai, và không có bước cho biết thay đổi ảnh hưởng tới ai."),
        l("Now permissions are named after what people do in the app. Before anything is saved, one summary lists what is taken away, what is added and how many people have the role. Reading it is an extra step, and here I kept it on purpose: a wrong switch changes the app for everyone in that role at once.", "Giờ quyền được gọi tên theo việc người dùng làm trong app. Trước khi lưu, một bản tóm tắt liệt kê điều gì bị bỏ, điều gì được thêm và vai trò đó có bao nhiêu người. Đọc nó là thêm một bước, và ở đây mình cố ý giữ: bật nhầm một ô là app thay đổi ngay với mọi người trong vai trò đó."),
      ],
      compare: {
        before: l("Original version", "Bản đầu"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("What is it?", "Quyền gì?"),
            before: l("A switch and a line of description", "Một công tắc và một dòng mô tả"),
            after: l("A function, then View, Create, Edit, Delete or Approve", "Một chức năng, rồi View, Create, Edit, Delete hoặc Approve"),
          },
          {
            label: l("Whose data?", "Dữ liệu của ai?"),
            before: l("Not stated", "Không nói"),
            after: l("Own, team or company", "Của mình, của team hoặc cả công ty"),
          },
          {
            label: l("Who is affected?", "Ảnh hưởng tới ai?"),
            before: l("17 managers in one list, 4 in another", "Nơi ghi 17 quản lý, nơi ghi 4"),
            after: l("The number of people, beside the role and in the summary", "Số người, ghi cạnh vai trò và trong bản tóm tắt"),
          },
          {
            label: l("Admin rights", "Quyền của Admin"),
            before: l("Shown as switches that look editable", "Hiện như công tắc sửa được"),
            after: l("Locked, so nobody can shut everyone out", "Khóa lại, để không ai lỡ tay chặn cả công ty"),
          },
        ],
      },
      figures: [
        {
          early: true,
          video: `${pictures}/access.mp4`,
          image: `${pictures}/access.webp`,
          ratio: 4 / 3,
          alt: l("An admin removes View Invoices from the Manager role, widens leave data from team to company, then opens Review and save. The summary names two people, the page removed, what they can no longer do and the wider data. The admin saves.", "Admin bỏ quyền View Invoices của vai trò Manager, mở dữ liệu nghỉ phép từ team ra cả công ty, rồi bấm Review and save. Bản tóm tắt ghi hai người bị ảnh hưởng, trang bị bỏ, việc không còn làm được và phần dữ liệu được mở rộng. Admin bấm lưu."),
          caption: l("Two small ticks, then what they mean for two managers, before it is saved. Sample data.", "Hai lần bấm nhỏ, rồi đến ý nghĩa của chúng với hai quản lý, trước khi lưu. Dữ liệu mẫu."),
        },
        {
          ratio: 1440 / 828,
          pair: [
            { label: before, image: `${pictures}/access-before.webp`, alt: l("Original Edit admin role screen: two columns of switches, each titled Permission name with placeholder text.", "Màn Edit admin role ở bản đầu: hai cột công tắc, ô nào cũng có tiêu đề Permission name và chữ mẫu.") },
            { label: after, image: `${pictures}/access-after.webp`, alt: l("New Permissions screen for the Manager role with 2 people: a table of functions by View, Create, Edit, Delete and Approve.", "Màn Permissions mới của vai trò Manager, 2 người: bảng chức năng theo View, Create, Edit, Delete và Approve.") },
          ],
          caption: l("What does this switch do? The original did not say, even for Admin. Now each row is a page of the app, and a dash means that action does not exist there.", "Công tắc này làm gì? Bản đầu không nói, kể cả với vai trò Admin. Giờ mỗi dòng là một trang trong app, và dấu gạch nghĩa là trang đó không có thao tác này."),
        },
      ],
      source: l("Audit issues UX-88, UX-89 and UX-90. In the prototype, the data setting takes effect for leave and hiring only.", "Lỗi UX-88, UX-89 và UX-90 trong audit. Trong bản chạy thử, phần chọn dữ liệu mới có tác dụng với nghỉ phép và tuyển dụng."),
      child: true,
    },
    {
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("One person creates the record, another has to trust it.", "Người này tạo bản ghi, người khác phải tin vào nó."),
      body: [
        l("I chose Admin / HR as the main persona and Employee as the second. Both come from the brief and the audit, not from interviews. In these two flows they depend on each other: an employee logs hours or asks for leave, and a manager or HR decides from what the screen shows. A gap on one side becomes a wrong decision on the other.", "Mình chọn Admin / HR làm persona chính và Employee làm persona phụ. Cả hai dựng từ brief và audit, chưa qua phỏng vấn. Trong hai luồng này, họ phụ thuộc vào nhau: nhân viên ghi giờ hoặc xin nghỉ, còn quản lý hoặc HR quyết định dựa trên những gì màn hình cho thấy. Thiếu thông tin ở đầu này sẽ thành quyết định sai ở đầu kia."),
      ],
      compare: {
        before: l("Needs to", "Cần làm"),
        after: l("What gets in the way", "Điều cản trở"),
        rows: [
          {
            label: "Employee",
            before: l("Log hours every day, ask for leave", "Ghi giờ mỗi ngày, xin nghỉ"),
            after: l("Both sit deep inside My Info; unsure what was recorded or how many days are left", "Cả hai nằm sâu trong My Info; không rõ đã ghi nhận chưa, còn mấy ngày"),
          },
          {
            label: "Manager",
            before: l("Approve leave, review the team’s time", "Duyệt nghỉ, xem giờ của team"),
            after: l("No place to approve; hard to open the right report for the right person", "Không có chỗ để duyệt; khó mở báo cáo đúng người"),
          },
          {
            label: "Admin / HR",
            before: l("Follow leave and hours across the company", "Theo dõi ngày nghỉ và giờ làm của cả công ty"),
            after: l("Balances and totals without a period or a source", "Số dư và tổng giờ không ghi kỳ, không rõ từ đâu ra"),
          },
        ],
      },
      source: l("Brief, audit and user journey map v2. Personas are assumptions.", "Brief, audit và user journey map v2. Persona là giả định."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("What four products taught me about the moment before a click.", "Bốn sản phẩm cho mình thấy điều gì về lúc trước khi bấm."),
      body: [
        l("I followed four flows across BambooHR, Factorial, Clockify and Workable, using public screenshots and help pages rather than live accounts. Three of the seven insights went straight into these two flows.", "Mình xem bốn luồng trên BambooHR, Factorial, Clockify và Workable, qua ảnh và tài liệu công khai chứ không dùng thử tài khoản. Trong bảy insight rút ra, ba điều đi thẳng vào hai luồng này."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What it changed", "Đã đổi gì"),
        rows: [
          {
            label: l("Finished or not", "Xong hay chưa"),
            before: l("In Clockify, stopping the timer and knowing it was saved are two moments: a message follows the stop", "Ở Clockify, dừng timer và biết giờ đã lưu là hai thời điểm: dừng xong mới có thông báo"),
            after: l("Stopping says what was saved and where, with Undo. A request is Pending until someone decides", "Dừng timer thì báo đã lưu gì, vào đâu, kèm Undo. Đơn nghỉ là Pending cho đến khi có người duyệt"),
          },
          {
            label: l("Facts beside the action", "Thông tin cạnh nút"),
            before: l("What a decision needs belongs next to the button", "Thứ cần để quyết định phải nằm cạnh nút bấm"),
            after: l("Balance and who else is away appear in the form and beside Approve", "Số dư và người cùng nghỉ hiện trong biểu mẫu và cạnh nút Approve"),
          },
          {
            label: l("Numbers with a unit", "Số có đơn vị"),
            before: l("A number needs its period, unit and parts", "Con số cần có kỳ, đơn vị và phần tạo nên nó"),
            after: l("“10 of 12 days left in 2026” instead of “10 days”", "“10 of 12 days left in 2026” thay cho “10 days”"),
          },
        ],
      },
      source: l("Competitor review: four flows, four products, public material.", "Xem đối thủ: bốn luồng, bốn sản phẩm, tài liệu công khai."),
    },
    {
      id: "structure",
      label: l("Structure", "Cấu trúc"),
      title: l("82 cards, seven areas, and two flows that left My Info.", "82 thẻ, bảy phần, và hai luồng rời khỏi My Info."),
      body: [
        l(
          "I sorted 82 feature cards into 12 groups, then merged them into seven areas. Both flows in this case study used to sit inside My Info, beside personal details people rarely change. Time tracking moved next to projects, because hours are logged against a project. Leave got its own area with the calendars, because the question behind a request is who else is away.",
          "Mình xếp 82 thẻ chức năng thành 12 nhóm, rồi gộp lại còn bảy phần. Cả hai luồng trong bài từng nằm trong My Info, cạnh những thông tin cá nhân ít khi sửa. Ghi giờ chuyển sang cạnh dự án, vì giờ luôn được ghi cho một dự án. Nghỉ phép có khu riêng cùng với lịch, vì câu hỏi phía sau mỗi đơn là hôm đó còn ai nghỉ.",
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
      title: l("Work that needs attention comes first.", "Việc cần xử lý đứng trước."),
      body: [
        l(
          "I drew the same Overview in two directions and chose the one built like a workspace: a fixed menu, white cards, colour kept for status. An admin starts the day by checking deadlines and moves between areas all day. The price is width, since the menu takes room from long task names, so it can be collapsed.",
          "Mình vẽ cùng một màn Overview theo hai hướng và chọn hướng giống một bàn làm việc: menu cố định, thẻ trắng, màu dành cho trạng thái. Admin bắt đầu ngày bằng việc rà hạn chót và chuyển qua lại giữa các phần suốt ngày. Cái giá là bề ngang: menu lấy bớt chỗ của tên công việc dài, nên mình cho thu gọn được.",
        ),
        l(
          "AI helped me draft wireframes for the complex flows. I gave it the role, the flow, the limits and the states it had to cover, then judged each draft against six criteria before reworking it.",
          "AI giúp mình phác wireframe cho các luồng phức tạp. Mình đưa vào vai trò, luồng, ràng buộc và các trạng thái phải có, rồi chấm từng bản phác theo sáu tiêu chí trước khi chỉnh lại.",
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
            { ask: true, text: l("Approve with the same facts in view, with a way back", "Duyệt với đúng những thông tin đó, và rút lại được") },
            { text: l("Balance and calendar update", "Số dư và lịch cập nhật") },
          ],
        },
      ],
      source: l("Two Look & Feel directions, user flows 01 and 02v2, wireframe prompt. Highlighted steps are the three decisions below.", "Hai hướng Look & Feel, user flow 01 và 02v2, prompt wireframe. Các bước tô vàng là ba quyết định bên dưới."),
    },
    {
      id: "stop",
      label: l("Stopping a timer", "Dừng timer"),
      title: l("Decision 1: stopped does not mean correct.", "Quyết định 1: đã dừng chưa chắc đã đúng."),
      body: [
        l(
          "My draft of the new app looked tidy: start another task and the old timer stops and saves itself. It was also how a wrong number got in without anyone seeing it.",
          "Bản nháp của app mới trông rất gọn: bấm sang task khác thì timer cũ tự dừng và lưu. Đó cũng là cách một con số sai lọt vào mà không ai thấy.",
        ),
        l(
          "The app knows when you pressed the button. It does not know when you stopped working. Usually the two are close enough, so a normal Stop still saves at once, with Undo. When they are likely to differ, because the timer started on an earlier day or pushes the day past its eight hours, the app asks for the real times and keeps the timer running until you save.",
          "App biết lúc bạn bấm nút. Nó không biết lúc bạn thật sự nghỉ tay. Ngày bình thường, hai lúc đó đủ gần nhau, nên bấm Stop vẫn lưu ngay và có Undo. Khi chúng dễ lệch nhau, vì timer chạy từ hôm trước hoặc làm ngày vượt quá tám giờ, app hỏi lại giờ thật và giữ timer chạy cho đến khi bạn lưu.",
        ),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Switching tasks", "Đổi task"),
            before: l("The old timer stops and saves by itself", "Timer cũ tự dừng và tự lưu"),
            after: l("The app asks before it saves", "App hỏi trước khi lưu"),
          },
          {
            label: l("Timer for a past day", "Timer của ngày đã qua"),
            before: l("Saved to today", "Lưu vào hôm nay"),
            after: l("Saved to the right day, after a check", "Lưu đúng ngày, sau khi xem lại giờ"),
          },
          {
            label: l("The cost", "Cái giá"),
            before: l("A wrong entry travels on into reports and invoices", "Giờ sai đi tiếp vào báo cáo và hóa đơn"),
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
          caption: l("A timer left on overnight: check the times first, then save. In the app, 1d means an 8-hour working day. Sample data.", "Timer để quên qua đêm: xem lại giờ rồi mới lưu. Trong app, 1d là một ngày làm việc 8 giờ. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "request",
      label: l("Asking for leave", "Xin nghỉ"),
      title: l("Decision 2: show the cost of a request before it is sent.", "Quyết định 2: cho thấy đơn tốn gì trước khi gửi."),
      body: [
        l("My draft had a clean form: dates, type, reason, send. It was cleaner than the original because it had dropped things. The half-day option was gone, and nothing said how many days the request would use.", "Biểu mẫu trong bản nháp rất gọn: ngày, loại nghỉ, lý do, gửi. Nó gọn hơn bản đầu vì đã bỏ bớt: mất luôn lựa chọn nửa ngày, và không chỗ nào nói đơn này tốn mấy ngày."),
        l("Three dates on a calendar are not always three days of leave. Weekends and public holidays do not count, half a day does. The app has the rules, so it does the counting and puts the result right under the dates: days used, days left, who else is away. If the request asks for more than is left, the line turns into a warning but the button still works. Declining is the approver’s call, not the form’s.", "Ba ô trên lịch chưa chắc là ba ngày phép. Cuối tuần và ngày lễ không tính, còn nửa ngày thì có. App biết quy tắc nên app tự đếm và đặt kết quả ngay dưới ô ngày: dùng mấy ngày, còn mấy ngày, ai cũng nghỉ. Nếu xin nhiều hơn số còn lại, dòng này đổi thành cảnh báo nhưng vẫn gửi được. Từ chối là việc của người duyệt, không phải của biểu mẫu."),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Working days used", "Số ngày sẽ dùng"),
            before: l("Not shown", "Không hiện"),
            after: l("Counted as you choose dates", "Đếm ngay khi chọn ngày"),
          },
          {
            label: l("Half a day", "Nửa ngày"),
            before: l("Missing, though the original had it", "Không có, dù bản đầu có"),
            after: l("Morning or afternoon", "Sáng hoặc chiều"),
          },
          {
            label: l("Changed your mind", "Đổi ý"),
            before: l("No way to edit or cancel", "Không sửa, không hủy được"),
            after: l("Edit or cancel while it is pending", "Sửa hoặc hủy khi đơn còn chờ"),
          },
          {
            label: l("The cost", "Cái giá"),
            before: l("Questions go back and forth later", "Phải hỏi qua hỏi lại về sau"),
            after: l("The count is only right if HR keeps the holiday settings right", "Số đếm chỉ đúng khi HR cài đúng ngày lễ và chính sách"),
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
          caption: l("The count changes with the dates, before anything is sent. Afterwards the days show as waiting, not as approved. Sample data.", "Con số đổi theo ngày bạn chọn, trước khi gửi. Gửi xong, các ngày hiện là đang chờ, chưa phải đã duyệt. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "approve",
      label: l("Approving leave", "Duyệt nghỉ"),
      title: l("Decision 3: approve where the facts are, and allow a way back.", "Quyết định 3: duyệt ngay chỗ có thông tin, và rút lại được."),
      body: [
        l("In my draft, Approve was in a menu at the end of the row. One click, no Undo. The row did not say what the balance would be or who else was away, and a manager could approve their own request. It was quick, and it was a guess.", "Ở bản nháp, nút Approve nằm trong menu ở cuối dòng. Bấm một lần là xong, không hoàn tác. Dòng đó không nói số dư còn lại hay ai cũng nghỉ, và quản lý duyệt được cả đơn của chính mình. Nhanh thật, nhưng là đoán."),
        l("A confirmation dialog would slow down every approval and still not answer the question. So the facts moved into the row instead: balance after, who else is away, the reason. Approve stays one click, with Undo. Reject takes one step more, because the employee will read why.", "Thêm hộp thoại xác nhận thì đơn nào cũng chậm lại mà vẫn chưa trả lời được câu hỏi. Vì vậy mình đưa thông tin vào ngay trong dòng: số dư sau khi nghỉ, ai cũng nghỉ, lý do. Approve vẫn là một lần bấm, có Undo. Reject thêm một bước ghi lý do, vì nhân viên sẽ đọc nó."),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Before deciding", "Trước khi quyết định"),
            before: l("Name, dates, type and reason", "Tên, ngày, loại nghỉ và lý do"),
            after: l("Also the balance after and who else is away", "Thêm số dư sau khi nghỉ và người cùng nghỉ"),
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
            before: l("A decision made on trust", "Quyết định dựa vào phỏng đoán"),
            after: l("A wider table, so it holds less on a small screen", "Bảng rộng hơn, màn nhỏ sẽ chật hơn"),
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
          caption: l("The details give the balance, who else is away and the history. Approved by mistake? Undo puts it back. Sample data.", "Phần chi tiết có số dư, người cùng nghỉ và lịch sử. Lỡ duyệt nhầm thì Undo đưa đơn về chỗ cũ. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "found",
      label: l("What they share", "Điểm chung"),
      title: l("Three buttons, one cause: each was ready before the facts were.", "Ba cái nút, một nguyên nhân: nút có sẵn trước khi có đủ thông tin."),
      body: [
        l("Stop did not ask when you really finished. Send did not say how many days it would use. Approve did not say who else was away. The original version had these gaps in other forms. My draft looked cleaner and had the same ones.", "Stop không hỏi bạn thật sự nghỉ tay lúc nào. Send không nói đơn tốn mấy ngày. Approve không nói ai cũng nghỉ. Bản đầu có những chỗ thiếu này ở dạng khác. Bản nháp của mình trông gọn hơn, nhưng vẫn thiếu đúng những thứ đó."),
        l("None of this showed on a single screen. It appeared when the draft was checked against the feature list and each flow was run from start to finish in each role, with help from AI. That is a self-check, not a test with users.", "Nhìn từng màn thì không thấy lỗi nào. Chúng chỉ lộ ra khi đối chiếu bản nháp với danh sách chức năng và chạy trọn từng luồng theo từng vai trò, có AI hỗ trợ. Đây là tự kiểm tra, không phải kiểm thử với người dùng."),
        l("Asking for confirmation everywhere would be the easy fix, but the brief asked for less manual work, not more. Looking across the final flows, the app shows what it knows, and stops to ask only for what it cannot know.", "Cách sửa dễ nhất là chỗ nào cũng hỏi lại, nhưng brief muốn bớt thao tác chứ không phải thêm. Nhìn lại các luồng cuối cùng: điều gì app biết thì app cho thấy, và app chỉ dừng lại hỏi điều nó không thể biết."),
      ],
      compare: {
        before: l("What the app knows", "App biết gì"),
        after: l("What it does", "App làm gì"),
        rows: [
          {
            label: l("Stop today’s timer", "Dừng timer hôm nay"),
            before: l("Start and end are both known", "Đã đủ giờ bắt đầu và kết thúc"),
            after: l("Saves at once, with Undo", "Lưu ngay, có Undo"),
          },
          {
            label: l("Stop yesterday’s timer", "Dừng timer hôm qua"),
            before: l("Not when you really stopped", "Không biết bạn nghỉ tay lúc nào"),
            after: l("Asks for the times first", "Hỏi lại giờ trước"),
          },
          {
            label: l("Send a request", "Gửi đơn nghỉ"),
            before: l("The balance, holidays and who is away", "Số dư, ngày lễ và ai đang nghỉ"),
            after: l("Shows them while you choose", "Cho thấy ngay khi đang chọn"),
          },
          {
            label: l("Approve a request", "Duyệt đơn"),
            before: l("The same facts", "Cũng những thông tin đó"),
            after: l("Shows them, records at once, with Undo", "Cho thấy, ghi ngay, có Undo"),
          },
          {
            label: l("Reject a request", "Từ chối đơn"),
            before: l("Not the reason", "Không biết lý do"),
            after: l("Asks for it", "Hỏi lý do"),
          },
        ],
      },
    },
    {
      id: "system",
      label: "Design system",
      title: l("One component, two tones, so a warning still means something.", "Một component, hai mức nhấn, để cảnh báo vẫn còn ý nghĩa."),
      body: [
        l(
          "I adapted a design system based on Ant Design v6 to peopleDesk’s colours and type. When a piece was missing, I changed the design instead of drawing a one-off. Out of the whole set, one choice carries this project’s idea.",
          "Mình tùy biến bộ design system dựa trên Ant Design v6 theo màu và chữ của peopleDesk. Khi thiếu một phần, mình đổi thiết kế thay vì vẽ thêm một kiểu riêng. Trong cả bộ, có một lựa chọn thể hiện rõ nhất ý của dự án.",
        ),
        l("The line under the leave dates and the bar for a running timer are the same component, Alert. When everything adds up it is quiet and only informs. It takes a warning colour in two cases: the request asks for more days than are left, or the timer has run since an earlier day. If every message were yellow, those two would be the ones people skip.", "Dòng dưới ô ngày xin nghỉ và thanh timer đang chạy dùng chung một component là Alert. Khi mọi thứ khớp, nó im lặng và chỉ báo thông tin. Nó chỉ mang màu cảnh báo trong hai trường hợp: đơn xin nhiều hơn số ngày còn lại, hoặc timer chạy từ hôm trước. Nếu thông báo nào cũng màu vàng, hai trường hợp này sẽ là thứ người dùng lướt qua."),
      ],
      figures: [
        {
          early: true,
          pair: [
            { label: l("Enough days: information", "Đủ ngày: chỉ là thông tin"), image: `${pictures}/ds-ok.webp`, ratio: 2040 / 150, alt: l("Neutral line: uses 3 days, 10 of 12 left in 2026.", "Dòng trung tính: dùng 3 ngày, còn 10 trên 12 của năm 2026.") },
            { label: l("More than is left: a warning", "Quá số ngày còn lại: cảnh báo"), image: `${pictures}/ds-over.webp`, ratio: 2040 / 222, alt: l("Line with a warning icon: uses 13 days, 10 of 12 left. This is more than you have left.", "Dòng có icon cảnh báo: dùng 13 ngày, còn 10 trên 12. Đơn vượt quá số ngày còn lại.") },
          ],
          caption: l("Same component, same place. Only the colour and the wording change. Sample data.", "Cùng component, cùng vị trí. Chỉ đổi màu và câu chữ. Dữ liệu mẫu."),
        },
      ],
      compare: {
        before: l("Rule", "Quy tắc"),
        after: l("What it protects", "Để làm gì"),
        rows: [
          {
            label: l("Colour", "Màu"),
            before: l("Warning colour only for problems, always with words", "Màu cảnh báo chỉ dành cho vấn đề, luôn đi kèm chữ"),
            after: l("People who cannot tell colours apart lose nothing", "Người khó phân biệt màu vẫn hiểu đủ"),
          },
          {
            label: l("Buttons", "Nút"),
            before: l("One solid purple button per screen", "Mỗi màn một nút tím đặc"),
            after: l("The next action is visible first", "Nhìn vào là thấy việc cần làm tiếp"),
          },
          {
            label: l("Values", "Giá trị"),
            before: l("Colours, spacing and type only from tokens", "Màu, khoảng cách và chữ chỉ lấy từ token"),
            after: l("Two flows look like one product", "Hai luồng trông như cùng một sản phẩm"),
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
          "The original screens were teal. The brief asked the new version to follow the brand guideline, where the main colour is violet. Swapping one hue for another would have met that. The original screens had a second problem: teal, dark blue, red and gold were all used as accents, so colour could not say what to press or what was wrong. Red marked the open tab, and also a total that was not an error.",
          "Bản đầu dùng xanh ngọc. Brief yêu cầu bản mới theo brand guideline, trong đó màu chính là tím. Chỉ thay màu này bằng màu kia là đủ yêu cầu. Nhưng màn ở bản đầu còn một vấn đề khác: xanh ngọc, xanh đậm, đỏ và vàng đều dùng làm màu nhấn, nên nhìn màu không biết nên bấm gì hay chỗ nào có lỗi. Màu đỏ vừa đánh dấu tab đang mở, vừa dùng cho một con số tổng không hề sai.",
        ),
        l(
          "So violet became the only accent: for the main button, links, where you are and progress. Yellow, red and green are left for status, always next to words.",
          "Vì vậy mình chỉ giữ tím làm màu nhấn: cho nút chính, link, chỗ đang đứng và thanh tiến độ. Vàng, đỏ và xanh lá để dành cho trạng thái, luôn đi kèm chữ.",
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
          title: l("Current app", "App hiện tại"),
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
      title: l("It runs from start to finish, with sample data and no users yet.", "App chạy được từ đầu đến cuối, với dữ liệu mẫu và chưa có người dùng."),
      body: [
        l(
          "Both flows work: from starting a timer to the report, and from choosing dates to an approved request. I have no user tests and no numbers from before the redesign, so I can’t say it is faster or easier.",
          "Cả hai luồng chạy được: từ lúc bấm giờ đến báo cáo, và từ lúc chọn ngày nghỉ đến khi đơn được duyệt. Mình chưa thử với người dùng và không có số liệu trước khi thiết kế lại, nên chưa thể nói bản này nhanh hơn hay dễ dùng hơn.",
        ),
      ],
      groups: [
        {
          title: l("Delivered", "Đã bàn giao"),
          items: [
            l("Audit of 91 screens, 18 pain points", "Audit 91 màn, 18 nhóm vấn đề"),
            l("Sitemap, competitor review, user flows", "Sitemap, xem đối thủ, user flow"),
            l("Adapted design system", "Design system đã tùy biến"),
            l("Working prototype: both flows, dashboard, permissions", "Bản chạy thử: hai luồng, dashboard, phân quyền"),
          ],
        },
        {
          title: l("What went well", "Điều làm tốt"),
          items: [
            l("The eight redesigned screens above each trace back to an audit issue", "Tám màn so sánh ở trên đều truy về được lỗi trong audit"),
            l("Gaps in my draft were caught before anyone used it", "Chỗ thiếu của bản nháp được phát hiện trước khi có người dùng"),
          ],
        },
        {
          title: l("Lessons", "Bài học"),
          items: [
            l("Grouping issues by cause gave a starting point; severity did not", "Gom lỗi theo nguyên nhân mới biết bắt đầu từ đâu, xếp theo mức độ thì không"),
            l("A screen can look right while the flow is wrong", "Từng màn có thể trông đúng trong khi cả luồng vẫn sai"),
          ],
        },
        {
          title: l("Limits", "Hạn chế"),
          items: [
            l("Personas come from the brief and audit, not interviews", "Persona lấy từ brief và audit, chưa phỏng vấn"),
            l("Competitors were reviewed from public material only", "Đối thủ chỉ được xem qua tài liệu công khai"),
            l("No leave by the hour and no attachments yet; desktop only", "Chưa có nghỉ theo giờ và file đính kèm; chỉ thiết kế cho desktop"),
          ],
        },
      ],
    },
    {
      id: "walkthrough",
      label: l("Self walkthrough", "Tự đi qua"),
      title: l("I ran five tasks myself and got stuck in four places.", "Mình tự đi qua năm nhiệm vụ và thấy bốn chỗ dễ vướng."),
      body: [
        l(
          "Before inviting anyone, I went through each test task in the running app, one role at a time: fix a forgotten timer, ask for leave, pick the first job of the day, approve a request, change a permission. This is a self-check, not user testing. I know the app, so finishing a task proves little. What counts is where a first-time user could stop.",
          "Trước khi mời ai, mình đi qua từng nhiệm vụ trên app đang chạy, theo từng vai trò: sửa timer quên tắt, xin nghỉ, chọn việc đầu ngày, duyệt đơn, đổi quyền. Đây là tự đánh giá, chưa phải test với người dùng. Mình biết sẵn app nên làm xong cũng không chứng minh được gì. Điều đáng ghi lại là chỗ người mới có thể dừng lại.",
        ),
      ],
      figures: [
        {
          early: true,
          ratio: 1440 / 828,
          pair: [
            { label: "Overview", image: `${pictures}/walk-overview.webp`, alt: l("Overview on Tuesday morning: the weekly chart shows 2d 1h 50m logged on Monday, with no warning about the running timer.", "Overview sáng thứ Ba: biểu đồ tuần ghi 2d 1h 50m vào thứ Hai, không có cảnh báo về timer đang chạy.") },
            { label: "Time tracking", image: `${pictures}/walk-time.webp`, alt: l("Time tracking at the same moment: Monday shows 0m, and a bar asks to check the times of the timer.", "Màn Time tracking cùng lúc đó: thứ Hai ghi 0m, và một thanh nhắc xem lại giờ của timer.") },
          ],
          caption: l("One forgotten timer, two numbers for Monday. Overview already counts 17h 50m as logged and does not ask you to check. Time tracking shows 0m until you check the times and save.", "Cùng một timer quên tắt, hai con số khác nhau cho thứ Hai. Overview đã tính 17 giờ 50 phút là giờ đã ghi và không nhắc xem lại. Time tracking ghi 0m cho đến khi bạn xem lại giờ và lưu."),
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
      title: l("The next step: five people, and three ways to prove me wrong.", "Bước tiếp theo: năm người, và ba điều có thể cho thấy mình sai."),
      body: [
        l(
          "The script, five tasks across three roles and the note sheet are ready, about 20 minutes a person. No session has taken place yet. Five people can show me problems, not percentages. Each decision has a way to fail that I will be watching for.",
          "Lời dẫn, năm nhiệm vụ cho ba vai trò và phiếu ghi đã sẵn sàng, mỗi người khoảng 20 phút. Chưa có buổi nào diễn ra. Năm người đủ để thấy lỗi, chưa đủ để nói về tỷ lệ. Mỗi quyết định có một kiểu thất bại mà mình sẽ để ý.",
        ),
      ],
      compare: {
        before: l("It fails if", "Sẽ sai nếu"),
        after: l("I will look for", "Mình sẽ xem"),
        rows: [
          {
            label: l("Check the times", "Hỏi lại giờ"),
            before: l("People save without reading the question", "Người dùng bấm lưu mà không đọc câu hỏi"),
            after: l("Whether the end time they save is the real one", "Giờ kết thúc họ lưu có đúng thực tế không"),
          },
          {
            label: l("Show the cost", "Cho thấy số ngày"),
            before: l("People do not notice the line under the dates", "Người dùng không để ý dòng dưới ô ngày"),
            after: l("Whether they can say how many days they used", "Họ có nói được mình vừa dùng mấy ngày không"),
          },
          {
            label: l("Approve in place", "Duyệt tại chỗ"),
            before: l("Managers approve without looking at the other columns", "Quản lý bấm duyệt mà không nhìn các cột bên cạnh"),
            after: l("Whether they mention who else is away", "Họ có nhắc đến người cùng nghỉ không"),
          },
        ],
      },
      child: true,
    },
  ],
};
