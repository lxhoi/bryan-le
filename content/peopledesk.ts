// Case study: peopleDesk. Facts come from CASESTUDY.md and CONTEXT.md in the people-desk repo.
// The app has sample data and no user testing yet, so nothing here may claim a measured result.
// The previous version is only called "the old peopleDesk": its former name must not appear here or in a picture.
// Its screens may be shown only with the name and logo replaced by peopleDesk (Hoi, 26/12/2026): use the files here, never a fresh Figma export.

import { peopledeskClips as clip, peopledeskShots as shot } from "./screens";
import type { Project } from "./site";
import { l } from "./text";

// peopleDesk is a real HR app in use inside a company, and this is its redesign (Hoi, 27/12/2026). The new version is the part not tested yet.
const pictures = "/work/peopledesk";
const before = l("Original version", "Bản cũ");
const after = l("Now", "Bản mới");

export const peopledesk: Project = {
  slug: "peopledesk",
  title: "peopleDesk",
  summary: l(
    "A redesign of peopleDesk, the HR app a company uses internally to log hours, request leave and approve it. On every screen, you know what you need to know before you act or press any button.",
    "Thiết kế lại peopleDesk, app nhân sự nội bộ mà công ty đang dùng để ghi giờ làm, xin nghỉ và duyệt nghỉ. Ở màn hình nào bạn cũng biết điều cần biết trước khi thao tác hay bấm bất kỳ nút nào.",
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
    { icon: "screen", label: l("Product", "Sản phẩm"), value: l("Internal HR web app", "Web app nhân sự nội bộ"), note: l("A real app, in use inside a company", "App có thật, đang được dùng trong công ty") },
    { icon: "person", label: l("Role", "Vai trò"), value: "UX designer", note: l("Audit, card sorting, competitor review, flows, screens", "Audit, card sorting, nghiên cứu đối thủ, user flow, thiết kế màn hình") },
    { icon: "hourglass", label: l("Duration", "Thời gian"), value: l("3 months", "3 tháng") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: "Figma" },
    { icon: "talk", label: l("Guidance", "Người hướng dẫn"), value: l("One mentor", "Một mentor"), note: l("Supplied the base design system and reviewed the work", "Cung cấp design system gốc và góp ý trong quá trình làm") },
    { icon: "flask", label: l("Status", "Tình trạng"), value: l("Redesign, working prototype", "Bản redesign chạy thử"), note: l("Sample data, not tested with users yet", "Dùng dữ liệu mẫu, chưa test với người dùng") },
    {
      icon: "layers",
      label: l("Scope", "Phạm vi"),
      value: l("Redesign of two flows and the parts around them", "Thiết kế lại hai user flow chính và các phần liên quan"),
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
      title: l("Redesigning a real HR app, in use inside a company.", "Thiết kế lại một app nhân sự có thật, đang được dùng nội bộ."),
      body: [
        l("peopleDesk is where a company’s employees log hours and ask for leave, and where managers and HR approve requests and set permissions.", "peopleDesk là web app một công ty đang dùng nội bộ. Nhân viên vào đây để ghi giờ làm và xin nghỉ. Quản lý và HR vào để duyệt đơn, xem báo cáo và phân quyền."),
        l("The brief: turn it from a place that stores records into a place where daily HR work gets done. This case study covers only the parts that had screens in the old version, so every change can be compared.", "Đề bài là biến app từ nơi lưu hồ sơ thành nơi xử lý việc nhân sự hằng ngày. Trong bài này, tôi chỉ kể những phần đã có màn hình ở bản cũ, để thay đổi nào cũng so sánh được."),
      ],
    },
    {
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Same app, same tasks. Now you know enough before you press.", "Vẫn app đó, vẫn việc đó, nhưng giờ bạn biết đủ rồi mới bấm."),
      body: [
        l("These four close-ups show the main shift: every button now sits beside the context you need.", "Bốn cặp ảnh dưới đây cho thấy thay đổi chính: nút nào cũng đi kèm đủ thông tin trước khi bấm."),
      ],
      highlights: {
        before,
        after,
        items: [
          {
            to: "up-balance",
            title: l("See how much leave is really left", "Biết chính xác mình còn bao nhiêu ngày phép"),
            before: { ...shot["leave-before"], say: l("Everything says “10 days”. Given, used or left?", "Loại nghỉ nào cũng ghi “10 days”. Được cấp, đã dùng hay còn lại?") },
            after: { ...shot["leave-after"], say: l("7 of 12 days left, 2 used, 3 waiting.", "Còn 7 trên 12 ngày, đã dùng 2, đang chờ duyệt 3.") },
          },
          {
            to: "up-approve",
            title: l("Approve leave on the spot, with the facts in view", "Duyệt đơn ngay tại chỗ, đủ thông tin để quyết định"),
            before: { ...shot["approve-before"], say: l("A request is “Pending”, but you can only edit or delete it.", "Đơn đang “Pending” mà chỉ có nút sửa và xóa.") },
            after: { ...shot["approve-after"], say: l("Days left, who else is away and Approve, all in one row.", "Số ngày còn lại, ai nghỉ cùng và nút Approve nằm chung một dòng.") },
          },
          {
            to: "up-timer",
            title: l("Always know which timer is running", "Luôn biết timer nào đang chạy"),
            before: { ...shot["day-before"], say: l("Pause buttons on every other row, even on tasks that never started.", "Nút tạm dừng nằm rải rác, có cả ở task chưa bắt đầu.") },
            after: { ...shot["day-after"], say: l("One bar at the top: which task, since when, and Stop.", "Một thanh duy nhất ở đầu trang: task nào, chạy từ lúc nào, và nút Stop.") },
          },
          {
            to: "up-dashboard",
            title: l("Open the app and see what needs you", "Mở app lên là thấy việc cần làm"),
            before: { ...shot["overview-before"], say: l("Top news: a lunch from 11 days ago.", "Tin nổi bật là một bữa trưa đã qua 11 ngày.") },
            after: { ...shot["overview-after"], say: l("Eight things waiting, each with its button.", "Tám việc đang chờ, việc nào cũng có sẵn nút để xử lý.") },
          },
        ],
      },
      upgrades: {
        title: l("And four more", "Và bốn điểm nữa"),
        before,
        after,
        areas: [
          {
            icon: "clock",
            title: l("Time tracking", "Ghi giờ"),
            rows: [
              { to: "up-week", before: l("Filter says January, rows say September", "Bộ lọc để tháng 1, dữ liệu lại của tháng 9"), after: l("One week, seven columns, with totals", "Cả tuần gói trong bảy cột, có sẵn tổng giờ") },
              { to: "up-report", before: l("08:30 to 13:00 counts as 4 hours, no reason given", "Làm từ 08:30 đến 13:00 mà chỉ tính 4 giờ, không rõ vì sao"), after: l("The period and units are written on the report", "Báo cáo ghi rõ khoảng thời gian và cách quy đổi giờ") },
            ],
          },
          {
            icon: "calendar",
            title: l("Leave", "Nghỉ phép"),
            rows: [
              { to: "up-request", before: l("“Add 2 days” before you pick a date", "Chưa chọn ngày mà nút đã ghi “Add 2 days”"), after: l("“Uses 3 days”, counted from your dates", "“Uses 3 days”, tính đúng theo ngày bạn chọn") },
            ],
          },
          {
            icon: "lock",
            title: l("Permissions", "Phân quyền"),
            rows: [
              { to: "up-access", before: l("A row of switches, no word on who is affected", "Một loạt công tắc, không biết bật lên thì ai bị ảnh hưởng"), after: l("A clear table, and a summary before saving", "Bảng quyền rõ ràng, có tóm tắt trước khi lưu") },
            ],
          },
        ],
      },
      source: l("Screens of both versions, cropped by the page. The app name and logo in the original ones have been replaced with peopleDesk. New screens use sample data.", "Ảnh màn hình của cả hai bản, phóng to phần đã thay đổi. Tên và logo trong bản cũ đã được thay bằng peopleDesk. Bản mới dùng dữ liệu mẫu."),
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("Yesterday you forgot to stop the timer. Now what?", "Hôm qua bạn quên tắt timer. Giờ phải làm sao?"),
      body: [
        l("This morning it says 19 hours. Save, and the hours are wrong. Delete, and the work is gone. The app lets you do either, and tells you nothing.", "Sáng nay mở app, đồng hồ đã chạy 19 giờ. Lưu thì sai giờ, xóa thì mất luôn phần việc đã làm. App cho bạn bấm cả hai nút, nhưng không giúp bạn biết nên bấm nút nào."),
        l("The old version had many moments like this. They cost both sides: the company gets numbers it can’t trust, and people are never sure they did it right.", "Bản cũ có khá nhiều lúc như vậy, và cả hai phía đều thiệt: công ty nhận về những con số khó tin, còn người dùng thì không chắc mình làm đúng chưa."),
      ],
      groups: [
        {
          title: l("What the business wants", "Doanh nghiệp cần"),
          items: [
            l("Daily HR work in one place", "Việc nhân sự hằng ngày nằm ở một nơi"),
            l("Less manual work in logging hours and approving leave", "Bớt thao tác thủ công khi ghi giờ và duyệt nghỉ"),
            l("Access controlled by role", "Kiểm soát quyền truy cập theo vai trò"),
          ],
        },
        {
          title: l("What people using it want", "Người dùng cần"),
          items: [
            l("To finish the task and be sure it was recorded", "Làm xong và chắc rằng việc đã được ghi nhận"),
            l("To know the hours worked and the leave left", "Biết đã làm bao nhiêu giờ, còn bao nhiêu ngày phép"),
            l("To approve with enough information", "Có đủ thông tin khi duyệt đơn"),
          ],
        },
      ],
      source: l("Project brief and user journey map v2. These are goals, not measured results.", "Brief dự án và user journey map v2. Đây là mục tiêu, chưa phải kết quả đo được."),
    },
    {
      id: "pains",
      label: l("Audit", "Audit"),
      title: l("144 issues, one cause that kept coming back.", "144 lỗi, nhưng nhiều lỗi có chung một nguyên nhân."),
      body: [
        l("I audited 91 screens and logged 144 issues. With 119 rated major, severity alone could not set priority, so I grouped them into 18 pain points by cause. The core pattern was simple: the app shows a number or a button without the context to understand it.", "Tôi audit 91 màn hình và ghi lại 144 lỗi. Có tới 119 lỗi nghiêm trọng nên không thể xếp ưu tiên chỉ theo mức độ; vì vậy tôi gom thành 18 pain point theo nguyên nhân. Điểm lặp lại nhiều nhất là app đưa con số hoặc nút bấm nhưng thiếu ngữ cảnh đi kèm."),
      ],
      compare: {
        before: l("Pattern found", "Nhóm lỗi chính"),
        after: l("Missing context", "Thông tin còn thiếu"),
        rows: [
          { label: l("Time tracking", "Ghi giờ"), before: l("Pause icons on unstarted tasks", "Nút tạm dừng trên task chưa chạy"), after: l("Active timer and saved state", "Trạng thái đang chạy hay đã lưu") },
          { label: l("Leave", "Nghỉ phép"), before: l("Unlabelled “10 days” balances", "Mọi loại nghỉ đều ghi “10 days”"), after: l("Given, used, pending or left", "Được cấp, đã dùng, chờ hay còn lại") },
          { label: "Dashboard", before: l("Generic home for all roles", "Một trang chung cho mọi vai trò"), after: l("Pending approvals and daily tasks", "Đơn chờ duyệt và việc cần làm") },
          { label: l("Permissions", "Phân quyền"), before: l("Context-free role switches", "Công tắc quyền không ghi phạm vi"), after: l("Whose data each switch opens", "Thay đổi ảnh hưởng tới ai") },
        ],
      },
      source: l("UX/UI audit of 91 screens: UX-33, UX-59, UX-67, UX-88 to UX-90. Effects on users are hypotheses, not observed.", "Audit UX/UI 91 màn hình: UX-33, UX-59, UX-67, UX-88 đến UX-90. Ảnh hưởng tới người dùng mới là giả thuyết, chưa quan sát thực tế."),
      child: true,
    },
    {
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("One person enters the data, another decides with it.", "Người này nhập dữ liệu, người kia dựa vào đó để quyết định."),
      body: [
        l("Employees log hours and ask for leave. Managers and HR decide from what the screen shows. If one side is missing something, the other decides wrong.", "Nhân viên ghi giờ và xin nghỉ. Quản lý và HR nhìn vào đó để quyết định. Chỉ cần một bên thiếu thông tin là bên kia dễ quyết định sai."),
      ],
      compare: {
        before: l("Needs to", "Cần làm gì"),
        after: l("What gets in the way", "Vướng ở đâu"),
        rows: [
          { label: "Employee", before: l("Log hours every day, ask for leave", "Ghi giờ mỗi ngày, xin nghỉ"), after: l("Both are hidden deep in My Info", "Cả hai đều nằm sâu trong My Info") },
          { label: "Manager", before: l("Approve leave, check the team’s hours", "Duyệt đơn nghỉ, xem giờ làm của team"), after: l("No place to approve", "Không có chỗ nào để duyệt") },
          { label: "Admin / HR", before: l("Follow leave and hours for the whole company", "Theo dõi ngày nghỉ và giờ làm của cả công ty"), after: l("Totals that don’t say which period they cover", "Có con số tổng, nhưng không rõ là của khoảng thời gian nào") },
        ],
      },
      source: l("Brief, audit and user journey map v2. Main persona: Admin / HR. Personas are assumptions, not interviews.", "Brief, audit và user journey map v2. Persona chính là Admin / HR. Các persona này là giả định, tôi chưa phỏng vấn ai."),
    },
    {
      id: "journey",
      label: l("User journey", "User journey"),
      title: l("Where do people get stuck?", "Người dùng vướng ở bước nào?"),
      body: [
        l("I walked through the two most common tasks in the old version. In the gold steps, the screen doesn’t give enough to go on.", "Tôi đi lại từng bước của hai việc quen thuộc nhất trên bản cũ. Bước tô vàng là chỗ màn hình không cho đủ thông tin để đi tiếp."),
      ],
      flows: [
        {
          title: l("Request leave, then have it approved", "Xin nghỉ rồi chờ duyệt"),
          steps: [
            { ask: true, text: l("Look for leave, deep in My Info", "Tìm chỗ xin nghỉ, nằm sâu trong My Info") },
            { ask: true, text: l("Check the days left, only see “10 days”", "Xem ngày phép, chỉ thấy “10 days”") },
            { ask: true, text: l("Fill in the form, not sure how many days it uses", "Điền đơn, không rõ tốn mấy ngày") },
            { text: l("Wait, the request shows as Pending", "Chờ, đơn hiện là Pending") },
            { ask: true, text: l("The manager opens it, no button to approve", "Quản lý mở đơn, không có nút duyệt") },
          ],
        },
        {
          title: l("Log hours, then report them", "Ghi giờ rồi lên báo cáo"),
          steps: [
            { ask: true, text: l("Look for time tracking, under Performance", "Tìm chỗ ghi giờ, nằm trong Performance") },
            { ask: true, text: l("Start a timer, not sure which one is running", "Bấm timer, không rõ cái nào đang chạy") },
            { text: l("Finish the task", "Làm xong việc") },
            { ask: true, text: l("Check the week, the filter and the rows do not match", "Xem tuần, bộ lọc và dữ liệu lệch nhau") },
            { ask: true, text: l("Open the report, not sure how hours were counted", "Mở báo cáo, không rõ giờ tính ra sao") },
          ],
        },
      ],
      source: l("Audit issues UX-59, UX-62, UX-67, UX-68, UX-106, UX-107 and UX-135, read as two journeys. Not observed with users.", "Các lỗi UX-59, UX-62, UX-67, UX-68, UX-106, UX-107 và UX-135 trong audit, xếp theo hai hành trình. Chưa quan sát với người dùng."),
      child: true,
    },
    {
      id: "structure",
      label: l("Discovery", "Khám phá"),
      title: l("Things you do every day shouldn’t be buried in My Info.", "Việc ngày nào cũng làm thì không nên nằm sâu trong My Info."),
      body: [
        l("I sorted 82 features into seven groups so daily actions sit beside the context people check before acting.", "Tôi làm card sorting nội bộ với 82 chức năng và chia thành bảy nhóm, để việc hằng ngày nằm ngay cạnh thông tin người dùng cần xem trước khi thao tác."),
      ],
      compare: {
        before: l("What I noticed", "Điều tôi rút ra"),
        after: l("What changed in the IA", "Tôi đổi gì trong IA"),
        rows: [
          { label: l("Time tracking", "Ghi giờ"), before: l("Buried under My Info / Performance, away from project context", "Nằm sâu trong My Info / Performance, tách khỏi dự án"), after: l("Moved into Projects & time because hours always belong to a project", "Chuyển vào Projects & time vì giờ làm luôn gắn với một dự án") },
          { label: l("Leave", "Nghỉ phép"), before: l("Separated from the team calendar, forcing guesses on overlap", "Tách khỏi lịch team, khó biết ai nghỉ cùng lúc"), after: l("Moved into Calendar & leave so availability sits beside requests", "Chuyển vào Calendar & leave để xem lịch ngay khi xin nghỉ") },
          { label: "Overview", before: l("No home for pending approvals or daily actions", "Chưa có chỗ gom việc cần duyệt hay việc hằng ngày"), after: l("Surfaced pending items at the top of Overview by role", "Đưa việc chờ xử lý lên đầu Overview theo từng vai trò") },
        ],
      },
      groups: [
        { title: "Overview", items: [l("What needs attention today", "Những việc cần xử lý hôm nay")] },
        { title: "Projects & time", moved: true, items: [l("Projects, tasks", "Dự án, task"), l("Time tracking, moved from My Info", "Ghi giờ (trước đây ở My Info)")] },
        { title: "Reports & invoices", items: [l("Personal and team reports", "Báo cáo cá nhân và team"), l("Invoices", "Hóa đơn")] },
        { title: "Calendar & leave", moved: true, items: [l("Calendars", "Lịch cá nhân và công ty"), l("Leave, moved from My Info", "Nghỉ phép (trước đây ở My Info)")] },
        { title: "Surveys & feedback", items: [l("Surveys", "Khảo sát"), l("Feedback", "Phản hồi")] },
        { title: "Hiring", items: [l("Jobs, candidates, tests", "Tin tuyển dụng, ứng viên, bài test")] },
        { title: "Administration", items: [l("Users, roles, permissions", "Người dùng, vai trò, phân quyền")] },
      ],
      source: l("Internal card sorting and sitemap (82 features). Not tested with users yet.", "Card sorting và sitemap nội bộ (82 chức năng). Chưa kiểm chứng với người dùng."),
    },
    {
      id: "research",
      label: l("Competitors", "Nghiên cứu đối thủ"),
      title: l("What did four other products teach me?", "Tôi học được gì từ bốn sản phẩm khác?"),
      body: [
        l("I looked at how BambooHR, Factorial, Clockify and Workable handle the same tasks. Three lessons went straight into the design.", "Tôi xem BambooHR, Factorial, Clockify và Workable xử lý những việc tương tự ra sao, rồi mang ba điều sau vào thiết kế."),
      ],
      compare: {
        before: l("What I learned", "Tôi học được gì"),
        after: l("What I changed", "Tôi đổi gì trong thiết kế"),
        rows: [
          { label: l("Say when it is done", "Xong thì phải báo"), before: l("Clockify confirms after you stop a timer", "Clockify hiện thông báo ngay khi bạn dừng timer"), after: l("Stopping a timer says what was saved, with Undo", "Dừng timer là app báo đã lưu gì, và cho hoàn tác") },
          { label: l("Facts beside the button", "Thông tin nằm cạnh nút"), before: l("What you need to decide belongs next to the button", "Cần biết gì để quyết định thì đặt ngay cạnh nút"), after: l("Days left and who else is away sit beside Approve", "Số ngày phép và người nghỉ cùng lúc nằm cạnh nút Approve") },
          { label: l("Numbers that explain themselves", "Con số tự nói rõ"), before: l("A number needs its period and unit", "Con số cần đi kèm thời gian và đơn vị"), after: l("“7 of 12 days left in 2026”, not “10 days”", "“7 of 12 days left in 2026” thay cho “10 days”") },
        ],
      },
      source: l("Competitor review: four flows, four products, public material.", "So sánh bốn flow trên bốn sản phẩm, qua tài liệu công khai."),
      child: true,
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng giải pháp"),
      title: l("Three moments where the app has to help you decide.", "Có ba lúc app cần giúp người dùng quyết định."),
      body: [
        l("I redrew both flows and marked the steps where people need more information. There are three, and each became a design decision.", "Tôi vẽ lại hai user flow và đánh dấu những bước cần thêm thông tin mới quyết định được. Có ba bước như vậy, và mỗi bước thành một quyết định thiết kế ở phần giải pháp."),
        l("For the look, I tried two directions on the same Overview screen and chose the one that feels like a tidy desk: a fixed menu, white cards, colour only for status. My assumption is that HR starts the day by checking what is due. The menu takes up width, so it can be collapsed.", "Về giao diện, tôi thử hai hướng trên cùng màn Overview rồi chọn hướng giống một bàn làm việc gọn gàng: menu cố định, thẻ trắng, màu chỉ dùng để báo trạng thái. Tôi giả định HR thường bắt đầu ngày bằng việc xem có gì sắp đến hạn, nên những việc đó phải nổi bật nhất. Đổi lại, menu chiếm bề ngang, nên tôi cho thu gọn khi cần."),
      ],
      flows: [
        {
          title: l("Time tracking", "Ghi giờ"),
          steps: [
            { text: l("Start a timer on a task", "Bấm timer cho một task") },
            { text: l("Stop", "Dừng") },
            { ask: true, text: l("Are the times certain? If not, check them first", "Giờ đã đúng chưa? Chưa chắc thì xem lại") },
            { text: l("Save to the right day", "Lưu vào đúng ngày") },
            { text: l("Report, then invoice", "Lên báo cáo, rồi hóa đơn") },
          ],
        },
        {
          title: l("Leave", "Nghỉ phép"),
          steps: [
            { text: l("Choose dates", "Chọn ngày") },
            { ask: true, text: l("How many days does it use, and who else is away?", "Tốn mấy ngày phép, có ai nghỉ cùng không?") },
            { text: l("Send, or change it while it is pending", "Gửi đơn, chưa duyệt thì vẫn sửa được") },
            { ask: true, text: l("Approve with the same facts in view, with Undo", "Duyệt với đủ thông tin, bấm nhầm thì Undo") },
            { text: l("Balance and calendar update", "Cập nhật số ngày phép và lịch") },
          ],
        },
      ],
      source: l("Two visual directions, user flows 01 and 02v2. The trade-offs are expected, not tested. The steps in gold are the three decisions.", "Hai hướng giao diện, user flow 01 và 02v2. Ưu và nhược điểm mới là dự kiến, chưa kiểm chứng. Các bước tô vàng là ba quyết định."),
    },
    {
      id: "system",
      label: "Design system",
      title: l("If everything is a warning, nobody reads warnings.", "Chỗ nào cũng cảnh báo thì sẽ không ai để ý nữa."),
      body: [
        l("I adapted a design system based on Ant Design v6 instead of building one. Where a component was missing, I changed the design rather than drawing a new one.", "Tôi không làm design system từ đầu mà chỉnh lại một bộ có sẵn dựa trên Ant Design v6. Chỗ nào thiếu component thì tôi đổi cách thiết kế, chứ không vẽ thêm component mới."),
        l("The rule I kept closest: colour means something. The same message box stays neutral when you have enough days, and turns yellow only when you ask for too many.", "Nguyên tắc tôi giữ chặt nhất là màu phải có ý nghĩa. Cùng một ô thông báo trong đơn xin nghỉ: còn đủ ngày thì màu trung tính, xin quá số ngày còn lại thì mới chuyển vàng."),
      ],
      figures: [
        {
          early: true,
          pair: [
            { ...shot["ds-ok"], label: l("Enough days: information", "Đủ ngày phép: chỉ thông báo") },
            { ...shot["ds-over"], label: l("Too many days: a warning", "Quá số ngày phép: cảnh báo") },
          ],
          caption: l("Same component, same place. Only the colour and the words change. Sample data.", "Cùng một component, cùng một vị trí, chỉ khác màu và nội dung. Dữ liệu mẫu."),
        },
      ],
      compare: {
        before: l("Rule", "Nguyên tắc"),
        after: l("Why", "Vì sao"),
        rows: [
          { label: l("Colour", "Màu"), before: l("Warning colour only for problems, always with words", "Chỉ dùng màu cảnh báo khi có vấn đề, luôn kèm chữ"), after: l("Clear even if you can’t tell colours apart", "Người khó phân biệt màu vẫn hiểu được") },
          { label: l("Buttons", "Nút bấm"), before: l("One solid purple button per screen", "Mỗi màn hình chỉ có một nút tím đậm"), after: l("You see what to do next", "Nhìn vào là biết nên làm gì tiếp") },
          { label: l("Values", "Thông số"), before: l("Colours, spacing and type only from tokens", "Màu, khoảng cách và chữ đều lấy từ token"), after: l("Every screen looks like the same product", "Các màn hình đồng nhất với nhau") },
        ],
      },
    },
    {
      id: "brand",
      label: l("Brand colour", "Màu thương hiệu"),
      title: l("From four accents to one: purple means “press here”.", "Từ bốn màu nhấn còn một: thấy tím là bấm được."),
      body: [
        l("The old version used teal, dark blue, red and gold as accents. Red marked the open tab, and also a perfectly normal total. The new brand guideline moved to violet, so I used the change to give each colour one job.", "Bản cũ nhấn bằng cả xanh ngọc, xanh đậm, đỏ và vàng. Màu đỏ vừa là tab đang mở, vừa là một con số tổng hoàn toàn bình thường. Nhân lúc brand guideline mới chuyển sang tím, tôi giao cho mỗi màu đúng một việc: tím để bấm và chỉ chỗ bạn đang đứng, còn vàng, đỏ, xanh lá chỉ báo trạng thái."),
      ],
      palettes: [
        {
          title: l("Original version", "Bản cũ"),
          colors: [
            { hex: "#56BAB4", use: l("Brand, headers, some numbers", "Màu thương hiệu, phần đầu menu, một số con số") },
            { hex: "#457889", use: l("Buttons, icons, open menu item", "Nút, icon, mục menu đang mở") },
            { hex: "#A64342", use: l("Open tab, a total", "Tab đang mở, một con số tổng") },
            { hex: "#BDA946", use: l("Pause button, overtime", "Nút tạm dừng, giờ làm thêm") },
          ],
        },
        {
          title: l("Now", "Bản mới"),
          colors: [
            { hex: "#6D4AFF", use: l("Main button, links. White text on it reaches 5.15:1 (AA)", "Nút chính, link. Chữ trắng trên nền này đạt 5,15:1 (AA)") },
            { hex: "#EAE8FF", use: l("Where you are: open menu item, chosen day", "Vị trí hiện tại: mục menu đang mở, ngày đang chọn") },
            { hex: "#FAAD14", use: l("Status: needs attention", "Trạng thái: cần chú ý") },
            { hex: "#52C41A", use: l("Status: done", "Trạng thái: đã xong") },
          ],
        },
      ],
      source: l("The brief, the brand guideline and the design system tokens. Original colours were sampled from its screens.", "Brief, brand guideline và token của design system. Màu của bản cũ được lấy mẫu trực tiếp từ ảnh màn hình."),
      child: true,
    },
    {
      id: "solution",
      label: l("Design solution", "Giải pháp thiết kế"),
      title: l("Information first, action second.", "Đưa đủ thông tin trước, rồi mới mời bấm nút."),
      body: [
        l("One rule for all four parts. In each pair of screens, the dashed box marks the problem and the gold box marks the fix.", "Cả bốn phần dưới đây đều theo nguyên tắc này. Trong mỗi cặp ảnh, khung nét đứt là chỗ có vấn đề ở bản cũ, khung vàng là chỗ tôi đã sửa."),
      ],
    },
    {
      id: "time",
      label: l("Time tracking", "Ghi giờ"),
      title: l("Hours you can trust, from the timer to the report.", "Số giờ rõ ràng, từ lúc bấm timer đến khi ra báo cáo."),
      body: [
        l("Hours go from the day to the week to the report. If the first screen is unclear, the last one can’t be trusted.", "Giờ làm đi từ màn hình ngày, sang tuần, rồi lên báo cáo. Màn đầu tiên đã không rõ thì con số cuối cùng cũng khó tin."),
      ],
      figures: [
        {
          id: "up-timer",
          title: l("See at once which timer is running", "Biết ngay timer nào đang chạy"),
          pair: [
            { ...shot["day-before"], label: before, tone: "old", say: l("Tasks that never started have a pause button. Every row has a tick.", "Task chưa bắt đầu vẫn có nút tạm dừng, dòng nào cũng có dấu tick.") },
            { ...shot["day-after"], label: after, tone: "new", say: l("One bar names the running timer. The table holds only saved hours.", "Timer đang chạy nằm riêng trên một thanh. Trong bảng chỉ còn giờ đã lưu.") },
          ],
        },
        {
          title: l("Decision 1: ask before saving doubtful hours", "Quyết định 1: giờ nào đáng nghi thì hỏi lại rồi mới lưu"),
          ...clip.timer,
          caption: l("A timer left on overnight: check the times, then save. Sample data.", "Quên tắt timer qua đêm: xem lại giờ rồi mới lưu. Dữ liệu mẫu."),
          decision: {
            problem: l("The app knows when you pressed Stop, not when you stopped working.", "App biết bạn bấm Stop lúc nào, nhưng không biết bạn nghỉ tay lúc nào."),
            choice: l("Save at once on a normal day. Ask for the real times if the timer started yesterday (catches forgotten overnight timers) or if daily hours pass 8 hours (a standard workday), without interrupting routine saves.", "Ngày bình thường thì lưu luôn để không làm phiền. Chỉ hỏi lại giờ thực tế khi timer chạy từ hôm qua (bắt đúng lỗi quên tắt qua đêm) hoặc tổng giờ vượt tám tiếng (mốc ngày làm việc tiêu chuẩn)."),
            dropped: l("My draft saved by itself, and put yesterday’s hours under today.", "Bản nháp tự lưu hết, và tính cả giờ của hôm qua vào hôm nay."),
            cost: l("One more question when you switch tasks.", "Thêm một câu hỏi mỗi khi chuyển task."),
          },
        },
        {
          id: "up-week",
          title: l("See the whole week on one screen", "Xem cả tuần trên một màn hình"),
          pair: [
            { ...shot["week-before"], label: before, tone: "old", say: l("“Weekly” is on, but the filter covers all of January and the rows say September.", "Đang xem “Weekly” mà bộ lọc chọn cả tháng 1, dữ liệu lại của tháng 9.") },
            { ...shot["week-after"], label: after, tone: "new", say: l("Seven days, seven columns, with daily and weekly totals — so one scan checks the week without guessing which dates apply.", "Mỗi ngày một cột, có sẵn tổng ngày và tổng tuần — nhìn một lượt là kiểm được cả tuần, không phải tự đối chiếu bộ lọc.") },
          ],
        },
        {
          id: "up-report",
          title: l("Know how the hours were counted", "Hiểu số giờ được tính ra sao"),
          pair: [
            { ...shot["report-before"], label: before, tone: "old", say: l("The hours table is called “Time off history”, and 08:30 to 13:00 counts as 4 hours with no reason.", "Bảng giờ làm lại tên là “Time off history”. Làm từ 08:30 đến 13:00 chỉ tính 4 giờ, không giải thích.") },
            { ...shot["report-after"], label: after, tone: "new", say: l("The report names its period and units (1d = 8h, 1w = 5d), so employees and HR read the same rule behind every total.", "Báo cáo ghi rõ kỳ và cách quy đổi (1d = 8 giờ, 1w = 5 ngày), giúp nhân viên và HR đọc cùng một công thức khi kiểm tra số tổng.") },
          ],
        },
      ],
      source: l("Audit issues UX-67, UX-68 and UX-106, all rated major.", "Các lỗi UX-67, UX-68 và UX-106 trong audit, đều ở mức nghiêm trọng."),
      child: true,
    },
    {
      id: "leave",
      label: l("Leave", "Nghỉ phép"),
      title: l("How many days are left, and who else is away?", "Còn bao nhiêu ngày phép, và hôm đó có ai nghỉ cùng không?"),
      body: [
        l("Both the person asking and the person approving need to know this. The old version had a balance, a form and a calendar, but they didn’t work together, so people had to guess.", "Người xin nghỉ cần biết, người duyệt cũng cần biết. Bản cũ có đủ số ngày phép, form và lịch, nhưng mỗi phần nói một kiểu, nên người dùng phải tự đoán."),
      ],
      figures: [
        {
          id: "up-balance",
          title: l("Know how many days you have left", "Biết mình còn bao nhiêu ngày phép"),
          pair: [
            { ...shot["leave-before"], label: before, tone: "old", say: l("Every type says “10 days”. Given, used or left?", "Loại nghỉ nào cũng ghi “10 days”, không rõ là được cấp, đã dùng hay còn lại.") },
            { ...shot["leave-after"], label: after, tone: "new", say: l("7 of 12 days left in 2026, 2 used, 3 waiting. The calendar explains its colours.", "Năm 2026 còn 7 trên 12 ngày, đã dùng 2, chờ duyệt 3. Lịch có chú thích từng màu.") },
          ],
        },
        {
          id: "up-request",
          title: l("See what a request costs before you send it", "Biết đơn tốn mấy ngày trước khi gửi"),
          pair: [
            { ...shot["request-before"], label: before, tone: "old", say: l("The button says “Add 2 days” while both dates are empty.", "Hai ô ngày còn trống mà nút đã ghi “Add 2 days”.") },
            { ...shot["request-after"], label: after, tone: "new", say: l("The form counts the working days you chose, and shows who else is away.", "Chọn ngày xong là thấy đơn dùng mấy ngày phép, và ai cũng nghỉ hôm đó.") },
          ],
        },
        {
          title: l("Decision 2: count the days as you choose them", "Quyết định 2: chọn ngày tới đâu, tính ngày phép tới đó"),
          ...clip.request,
          caption: l("The number changes before anything is sent. Sample data.", "Con số thay đổi ngay khi chọn ngày, trước cả khi gửi. Dữ liệu mẫu."),
          decision: {
            problem: l("Three dates on a calendar are not always three days of leave. Weekends and holidays don’t count.", "Nghỉ ba ngày trên lịch chưa chắc mất ba ngày phép, vì cuối tuần và ngày lễ không tính."),
            choice: l("The app knows the rules, so it does the counting. Ask for too many days and it warns you, but still lets you send.", "App đã có sẵn quy tắc nên để app tính. Xin quá số ngày còn lại thì app cảnh báo, nhưng vẫn cho gửi."),
            dropped: l("Blocking the request. Saying no is the manager’s job, not the form’s.", "Chặn không cho gửi. Đồng ý hay không là việc của quản lý, không phải của cái form."),
            cost: l("HR has to keep the holiday settings right.", "HR phải cài đúng ngày lễ và chính sách nghỉ."),
          },
        },
        {
          id: "up-approve",
          title: l("Approve without leaving the list", "Duyệt đơn ngay trên danh sách"),
          pair: [
            { ...shot["approve-before"], label: before, tone: "old", say: l("A request can be “Pending”, but no button approves or rejects it.", "Có đơn “Pending” nhưng không có nút nào để duyệt hay từ chối.") },
            { ...shot["approve-after"], label: after, tone: "new", say: l("Reject and Approve are in the row, beside the days left and who else is away.", "Nút Reject và Approve nằm ngay trên dòng, cạnh số ngày còn lại và người nghỉ cùng lúc.") },
          ],
        },
        {
          title: l("Decision 3: put the facts beside Approve", "Quyết định 3: đặt thông tin cần xem ngay cạnh nút duyệt"),
          ...clip.approve,
          caption: l("Read the facts, approve, and undo a wrong click. Sample data.", "Xem thông tin, duyệt, bấm nhầm thì hoàn tác. Dữ liệu mẫu."),
          decision: {
            problem: l("In my draft one click approved a request, but the manager had to guess the rest.", "Ở bản nháp của tôi, quản lý bấm một lần là duyệt xong, nhưng gần như phải đoán."),
            choice: l("Show the days left and who else is away in the row. Still one click, with a few seconds to undo.", "Đưa số ngày còn lại và người nghỉ cùng lúc ra từng dòng. Duyệt vẫn một lần bấm, có vài giây để Undo."),
            dropped: l("A confirmation popup. It slows down every approval and adds no information.", "Popup xác nhận. Lần duyệt nào cũng chậm đi mà không thêm được thông tin gì."),
            cost: l("A wider table, tight on a small screen.", "Bảng rộng hơn, xem trên màn hình nhỏ sẽ chật."),
          },
        },
      ],
      source: l("Audit issues UX-59, UX-62, UX-63 and UX-107. The third original screen starts further down the page.", "Các lỗi UX-59, UX-62, UX-63 và UX-107 trong audit. Ảnh thứ ba của bản cũ được chụp ở giữa trang."),
      child: true,
    },
    {
      id: "dashboard",
      label: "Dashboard",
      title: l("Open the app and see what needs you today.", "Mở app lên là biết hôm nay cần làm gì."),
      body: [
        l("The original had one page for everyone, although everyone’s work is different. Now each role opens its own page, with work to do near the top. The cost: three pages to keep consistent.", "Bản cũ dùng chung một trang cho tất cả, dù việc của mỗi người một khác. Tôi tách thành ba trang theo vai trò và đưa việc cần làm lên gần đầu. Đổi lại, sau này sửa gì cũng phải giữ cho ba trang nhất quán."),
      ],
      figures: [
        {
          id: "up-dashboard",
          title: l("Work to finish, not just cards to look at", "Có việc để làm, không chỉ có thông tin để xem"),
          pair: [
            { ...shot["overview-before"], label: before, tone: "old", say: l("Days off, two colleagues and a lunch from 11 days ago. Leave waiting for approval is nowhere.", "Có ngày nghỉ, hai đồng nghiệp, cả bữa trưa đã qua 11 ngày. Riêng đơn chờ duyệt thì không thấy.") },
            { ...shot["overview-after"], label: after, tone: "new", say: l("What is waiting, in one list. Leave can be approved right here.", "Việc đang chờ gom vào một danh sách, duyệt đơn nghỉ được ngay tại đây.") },
          ],
        },
        {
          title: l("Each role sees its own work first", "Mỗi vai trò thấy việc của mình đầu tiên"),
          pair: [
            { ...shot["overview-manager"], label: "Manager", say: l("What is waiting for approval.", "Thấy trước những việc đang chờ mình duyệt.") },
            { ...shot["overview-employee"], label: "Employee", say: l("Hours logged today, then days off left.", "Thấy trước số giờ đã làm hôm nay, rồi đến số ngày phép còn lại.") },
          ],
        },
      ],
      source: l("User journey map v2 and audit issues UX-33 and UX-123. A company name was removed from the original screen.", "User journey map v2, lỗi UX-33 và UX-123 trong audit. Tên một công ty trong ảnh bản cũ đã được xóa."),
      child: true,
    },
    {
      id: "access",
      label: l("Permissions", "Phân quyền"),
      title: l("Change one permission. Who does it affect?", "Đổi một quyền thì ai bị ảnh hưởng?"),
      body: [
        l("One wrong switch here changes the app for everyone in that role. So I added a step on purpose: read a summary, then save.", "Ở màn hình này, chỉ cần bật nhầm một ô là tất cả người cùng vai trò bị ảnh hưởng. Vì vậy, dù chậm hơn một chút, tôi vẫn cố ý thêm một bước: xem bản tóm tắt rồi mới lưu."),
      ],
      figures: [
        {
          id: "up-access",
          title: l("Know what each permission does", "Hiểu từng quyền dùng để làm gì"),
          pair: [
            { ...shot["access-before"], label: before, tone: "old", say: l("A list of switches. Nothing says whose data a role can see.", "Chỉ có một danh sách công tắc, không nói vai trò này xem được dữ liệu của ai.") },
            { ...shot["access-after"], label: after, tone: "new", say: l("Each row is a page, each column an action. The role shows how many people have it.", "Mỗi dòng là một trang, mỗi cột là một thao tác. Vai trò có bao nhiêu người cũng ghi rõ.") },
          ],
        },
        {
          title: l("Read the effect before saving", "Xem lại thay đổi trước khi lưu"),
          ...clip.access,
          caption: l("Two small ticks, then what they mean for two managers. Sample data.", "Chỉ đổi hai chỗ nhỏ, bản tóm tắt cho thấy hai quản lý bị ảnh hưởng thế nào. Dữ liệu mẫu."),
        },
      ],
      source: l("Audit issues UX-88, UX-89 and UX-90. The original screen still had placeholder text, so I judged its structure only. In the prototype, the data setting works for leave and hiring only.", "Các lỗi UX-88, UX-89 và UX-90 trong audit. Bản cũ vẫn còn chữ mẫu nên tôi chỉ đánh giá phần cấu trúc. Trong bản chạy thử, phạm vi dữ liệu mới áp dụng cho nghỉ phép và tuyển dụng."),
      child: true,
    },
    {
      id: "found",
      label: l("What they share", "Điểm chung"),
      title: l("The app shows what it knows, and asks only what it can’t know.", "Điều app đã biết thì hiện ra, chưa biết thì mới hỏi."),
      body: [
        l("My first draft looked cleaner than the original but had the same gaps. No single screen showed that. It only came out when each flow was run from start to finish, one role at a time.", "Thú thật, bản nháp đầu tiên của tôi trông gọn hơn bản cũ nhưng vẫn thiếu đúng những thông tin đó. Nhìn từng màn hình thì không thấy. Phải chạy trọn từng flow theo từng vai trò mới lộ ra, và đây là quy tắc tôi rút ra sau lần đó."),
      ],
      compare: {
        before: l("Does the app know enough?", "App đã đủ thông tin chưa?"),
        after: l("What it does", "App sẽ làm gì"),
        rows: [
          { label: l("Stop today’s timer", "Dừng timer hôm nay"), before: l("Yes: start and end times", "Đủ: có giờ bắt đầu và kết thúc"), after: l("Saves at once, with Undo", "Lưu luôn, nhầm thì Undo") },
          { label: l("Stop yesterday’s timer", "Dừng timer hôm qua"), before: l("No: when did you really stop?", "Chưa: bạn nghỉ tay lúc nào?"), after: l("Asks for the times first", "Hỏi lại giờ rồi mới lưu") },
          { label: l("Approve a request", "Duyệt đơn"), before: l("Yes: days left, holidays, who is away", "Đủ: số ngày còn lại, ngày lễ, ai đang nghỉ"), after: l("Records at once, with Undo", "Duyệt luôn, nhầm thì Undo") },
          { label: l("Reject a request", "Từ chối đơn"), before: l("No: what is the reason?", "Chưa: lý do là gì?"), after: l("Asks for it", "Hỏi lý do") },
        ],
      },
      child: true,
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("It works from start to finish. It has not been tested with users.", "Bản mới đã chạy được từ đầu đến cuối, nhưng chưa test với người dùng."),
      body: [
        l("In the prototype you can follow a timer all the way to the report, or send a request and see it approved. I can’t yet say it is faster or easier than the old version.", "Trên bản chạy thử, bạn có thể bấm timer rồi theo số giờ đó đến tận báo cáo, hoặc gửi đơn nghỉ và xem đơn được duyệt. Còn bản mới có nhanh hơn hay dễ dùng hơn bản cũ không thì tôi chưa thể nói."),
      ],
      groups: [
        {
          title: l("Delivered", "Đã hoàn thành"),
          items: [
            l("Audit of 91 screens", "Audit 91 màn hình"),
            l("Sitemap, competitor review, user flows", "Sitemap, nghiên cứu đối thủ, user flow"),
            l("Adapted design system", "Design system điều chỉnh theo thương hiệu"),
            l("Working prototype of the four parts above", "Bản chạy thử cho cả bốn phần ở trên"),
          ],
        },
        {
          title: l("What went well", "Điều tôi hài lòng"),
          items: [
            l("Each of the eight upgrades answers an issue from the audit", "Cả tám điểm nâng cấp đều bắt nguồn từ lỗi tìm thấy khi audit"),
            l("The gaps in my draft were caught before anyone used it", "Chỗ thiếu của bản nháp được phát hiện trước khi đưa cho người dùng"),
          ],
        },
        {
          title: l("Lessons", "Bài học rút ra"),
          items: [
            l("When there are too many issues, group them by cause", "Khi có quá nhiều lỗi, gom theo nguyên nhân sẽ biết nên bắt đầu từ đâu"),
            l("Each screen can look right while the whole flow is wrong", "Từng màn hình ổn chưa chắc cả flow đã ổn"),
          ],
        },
        {
          title: l("Limits", "Còn hạn chế"),
          items: [
            l("No interviews: personas come from the brief and audit", "Chưa phỏng vấn người dùng, persona dựa trên brief và audit"),
            l("No leave by the hour and no attachments yet", "Chưa cho nghỉ theo giờ và đính kèm file"),
            l("Designed for desktop only", "Mới thiết kế cho desktop"),
          ],
        },
      ],
    },
    {
      id: "walkthrough",
      label: l("Self walkthrough", "Tự chạy thử"),
      title: l("Running it end to end turned up four things to fix.", "Chạy thử năm nhiệm vụ, còn bốn chỗ cần sửa."),
      body: [
        l("Before inviting anyone, the five test tasks were run in the prototype, one role at a time. This doesn’t replace real users, but it already caught one forgotten timer showing two different numbers.", "Trước khi mời người dùng, bản chạy thử được đi qua năm nhiệm vụ theo từng vai trò. Cách này không thay được người dùng thật, nhưng cũng đủ để thấy một timer quên tắt mà hai màn hình lại báo hai con số."),
      ],
      figures: [
        {
          early: true,
          title: l("One forgotten timer, two different numbers", "Cùng một timer quên tắt, hai màn hình báo hai con số"),
          pair: [
            { ...shot["walk-overview"], label: "Overview", say: l("Counts 17h 50m as logged for Monday, with no warning.", "Tính luôn 17 giờ 50 phút vào thứ Hai mà không cảnh báo gì.") },
            { ...shot["walk-time"], label: "Time tracking", say: l("Shows 0m for Monday until you check the times.", "Vẫn ghi thứ Hai 0m cho đến khi bạn xem lại giờ.") },
          ],
        },
      ],
      compare: {
        before: l("What came up", "Vấn đề"),
        after: l("What to change next", "Hướng sửa"),
        rows: [
          { label: l("Forgotten timer", "Quên tắt timer"), before: l("Overview counts unsaved hours and gives no warning", "Overview cộng cả giờ chưa lưu mà không cảnh báo"), after: l("Warn on both screens, and keep unsaved hours out of the total", "Cảnh báo ở cả hai màn hình, không cộng giờ chưa lưu") },
          { label: l("Leave around Tet", "Nghỉ dịp Tết"), before: l("4 to 12 February uses 2 days, but the form doesn’t say why", "Nghỉ từ 4 đến 12/2 chỉ mất 2 ngày phép, nhưng form không nói vì sao"), after: l("Name the holidays and weekends that were not counted", "Ghi rõ ngày lễ và cuối tuần nào không bị tính") },
          { label: l("Approving", "Duyệt đơn"), before: l("Once the Undo message is gone, the decision can’t be changed", "Thông báo Undo biến mất là hết đổi lại được"), after: l("Allow a change from the request details until the leave starts", "Cho đổi lại trong chi tiết đơn khi chưa đến ngày nghỉ") },
          { label: l("Permissions", "Phân quyền"), before: l("After saving, “Check a person” opens on yourself", "Lưu xong, “Check a person” lại hiện chính bạn"), after: l("Open it on a person in the role that changed", "Hiện sẵn một người thuộc vai trò vừa đổi") },
        ],
      },
      source: l("Self walkthrough of the working prototype with sample data. These four are not fixed yet.", "Tự chạy thử trên prototype với dữ liệu mẫu. Bốn chỗ này chưa được sửa."),
      child: true,
    },
    {
      id: "unproven",
      label: l("User test plan", "Kế hoạch test"),
      title: l("Next step: test with five people.", "Bước tiếp theo: test với năm người dùng."),
      body: [
        l("The script, five tasks and the note sheet are ready, about 20 minutes a person. No session has taken place yet. I will watch for three signs that my decisions are wrong.", "Kịch bản, năm nhiệm vụ và phiếu ghi chú đã sẵn sàng, mỗi người khoảng 20 phút. Hiện tôi chưa test buổi nào. Khi test, tôi sẽ để ý ba dấu hiệu cho thấy quyết định của tôi là sai."),
      ],
      compare: {
        before: l("I am wrong if", "Tôi sai nếu"),
        after: l("I will check", "Tôi sẽ quan sát"),
        rows: [
          { label: l("Check the hours", "Xem lại giờ trước khi lưu"), before: l("People save without reading the question", "Người dùng bấm lưu luôn, không đọc câu hỏi"), after: l("Is the end time they save the real one?", "Giờ kết thúc họ lưu có đúng thực tế không") },
          { label: l("Show the days", "Hiện số ngày phép sẽ dùng"), before: l("People don’t notice the number", "Người dùng không để ý tới con số"), after: l("Can they say how many days they used?", "Họ có nói được đơn vừa rồi tốn mấy ngày không") },
          { label: l("Facts beside Approve", "Thông tin cạnh nút duyệt"), before: l("Managers approve without looking at them", "Quản lý cứ thế bấm duyệt, không nhìn thông tin"), after: l("Do they mention who else is away?", "Họ có nhắc tới người nghỉ cùng lúc không") },
        ],
      },
      child: true,
    },
  ],
};
