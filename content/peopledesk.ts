// Case study: peopleDesk. Facts come from CASESTUDY.md and CONTEXT.md in the people-desk repo.
// The app has sample data and no user testing yet, so nothing here may claim a measured result.
// The previous version is only called "the old peopleDesk": its former name must not appear here or in a picture.
// Its screens may be shown only with the name and logo replaced by peopleDesk (Hoi, 26/12/2026): use the files here, never a fresh Figma export.

import type { Project } from "./site";
import { l } from "./text";

// peopleDesk is a real HR app in use inside a company, and this is its redesign (Hoi, 27/12/2026). The new version is the part not tested yet.
const pictures = "/work/peopledesk";
const before = l("Original version", "Bản cũ");
const after = l("Now", "Bản mới");

export const peopledesk: Project = {
  slug: "peopledesk",
  title: "peopleDesk",
  status: l("Working prototype 2026", "Bản chạy thử 2026"),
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
        l("peopleDesk is a web app used inside a company to manage its people. Employees log hours and request leave. Managers and HR follow that data, make decisions and set who can do what.", "peopleDesk là web app quản lý nhân sự đang được một công ty dùng nội bộ. Nhân viên vào app để ghi giờ làm và xin nghỉ, còn quản lý và HR thì theo dõi, duyệt đơn và phân quyền cho mọi người."),
        l("The brief was to take it beyond employee records, so daily HR work happens in one place. This case study covers the parts that already had screens in the old version: time tracking, leave, the dashboard and permissions.", "Đề bài đặt ra là app không chỉ để lưu hồ sơ, mà phải là nơi mọi người xử lý việc nhân sự hằng ngày. Trong bài này, mình chỉ kể về những phần đã có sẵn ở bản cũ và được thiết kế lại: ghi giờ, nghỉ phép, dashboard và phân quyền."),
        l("Here are the eight upgrades. Press a line to see both versions.", "Nếu bạn chỉ có một phút, hãy xem tám điểm nâng cấp dưới đây. Bấm vào từng dòng để xem ảnh của cả hai bản nhé."),
      ],
      upgrades: {
        before,
        after,
        areas: [
          {
            icon: "clock",
            title: l("Time tracking", "Ghi giờ"),
            rows: [
              { to: "up-timer", before: l("Pause buttons on tasks that never started", "Task chưa bắt đầu mà đã có nút tạm dừng"), after: l("One bar names the running timer", "Nhìn lên thanh trên cùng là biết timer nào đang chạy") },
              { to: "up-week", before: l("Filter says January, rows say September", "Bộ lọc để tháng 1 mà dữ liệu lại của tháng 9"), after: l("One week, seven columns, with totals", "Cả tuần gói gọn trong bảy cột, có sẵn tổng giờ") },
              { to: "up-report", before: l("08:30 to 13:00 counts as 4 hours, no reason given", "Làm từ 08:30 đến 13:00 mà chỉ tính 4 giờ, không rõ vì sao"), after: l("The period and units are written on the report", "Báo cáo ghi rõ thời gian và cách quy đổi giờ") },
            ],
          },
          {
            icon: "calendar",
            title: l("Leave", "Nghỉ phép"),
            rows: [
              { to: "up-balance", before: "“10 days”", after: "“7 of 12 days left in 2026”" },
              { to: "up-request", before: l("“Add 2 days” before you pick a date", "Chưa chọn ngày mà nút đã ghi “Add 2 days”"), after: l("“Uses 3 days”, counted from your dates", "“Uses 3 days”, tính theo đúng ngày bạn chọn") },
              { to: "up-approve", before: l("No approve button, only edit and delete", "Không duyệt được đơn, chỉ sửa hoặc xóa"), after: l("Approve sits beside the facts you need", "Xem đủ thông tin rồi duyệt ngay tại chỗ") },
            ],
          },
          {
            icon: "grid",
            title: "Dashboard",
            rows: [
              { to: "up-dashboard", before: l("Info cards, no leave waiting for approval", "Toàn thẻ thông tin, không thấy đơn nào chờ duyệt"), after: l("A list of work to finish right there", "Có danh sách việc cần làm, xử lý được ngay") },
            ],
          },
          {
            icon: "lock",
            title: l("Permissions", "Phân quyền"),
            rows: [
              { to: "up-access", before: l("A row of switches, no word on who is affected", "Một loạt công tắc, không biết bật lên thì ảnh hưởng tới ai"), after: l("A clear table, and a summary before saving", "Bảng quyền rõ ràng, có tóm tắt trước khi lưu") },
            ],
          },
        ],
      },
      source: l("Eight pairs of screens. The app name and logo in the original ones have been replaced with peopleDesk. New screens use sample data.", "Ảnh chụp tám cặp màn hình. Tên và logo trong bản cũ đã được thay bằng peopleDesk. Bản mới dùng dữ liệu mẫu."),
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("The old version had buttons to press, but not the information to decide.", "Bản cũ có nút để bấm, nhưng thiếu thông tin để quyết định."),
      body: [
        l("Imagine this: yesterday you left without stopping the timer, and today it says 19 hours. If you save, the hours are wrong. If you delete it, the work you did is gone. The old version had many moments like this.", "Thử tưởng tượng hôm qua bạn về mà quên tắt timer. Sáng nay mở app lên, đồng hồ đã chạy 19 giờ. Lưu thì sai giờ, mà xóa thì mất luôn phần việc đã làm. Vậy giờ bấm nút nào? Bản cũ có khá nhiều lúc khiến người dùng phải tự hỏi như thế."),
        l("The redesign had to serve two goals at once.", "Vì vậy, bản redesign cần giải quyết được vấn đề của cả doanh nghiệp lẫn người dùng."),
      ],
      groups: [
        {
          title: l("What the business wants", "Doanh nghiệp cần"),
          items: [
            l("Daily HR work in one place", "Gom việc nhân sự hằng ngày về một nơi"),
            l("Less manual effort in logging hours and approving leave", "Bớt thao tác thủ công khi ghi giờ và duyệt nghỉ"),
            l("Access controlled by role", "Kiểm soát quyền truy cập theo vai trò"),
          ],
        },
        {
          title: l("What people using it want", "Người dùng cần"),
          items: [
            l("Finish the task, and be sure it was recorded", "Làm xong việc và chắc rằng việc đã được ghi nhận"),
            l("Know the hours worked and the leave left", "Biết mình đã làm bao nhiêu giờ, còn bao nhiêu ngày phép"),
            l("Approve with enough information", "Có đủ thông tin khi duyệt đơn"),
          ],
        },
      ],
      source: l("Project brief and user journey map v2. These are goals, not measured results.", "Brief dự án và user journey map v2. Đây là mục tiêu, chưa phải kết quả đo được."),
    },
    {
      id: "pains",
      label: l("Pain points from the audit", "Pain point từ audit"),
      title: l("144 issues, and one cause that kept coming back: missing information.", "Có 144 lỗi, nhưng nhiều lỗi có chung một nguyên nhân."),
      body: [
        l("I audited 91 screens of the old version and logged 144 issues. 119 of them were rated major, so severity alone could not tell me what to do first. I grouped them into 18 pain points and looked for the cause.", "Mình bắt đầu bằng việc audit 91 màn hình của bản cũ và ghi lại được 144 lỗi. Vấn đề là có tới 119 lỗi ở mức nghiêm trọng, nên nhìn vào mức độ thì lỗi nào cũng cần sửa trước. Vì vậy mình gom chúng thành 18 pain point rồi đi tìm nguyên nhân phía sau."),
        l("The four pain points in this case study share one cause: the app shows a number or a button without the information behind it.", "Bốn pain point trong bài này đều có chung một nguyên nhân: app đưa ra một con số hoặc một nút bấm, nhưng không cho người dùng đủ thông tin để hiểu con số đó hay yên tâm bấm nút đó."),
      ],
      compare: {
        before: l("In the old version", "Ở bản cũ"),
        after: l("So people cannot tell", "Nên người dùng khó biết"),
        rows: [
          {
            label: l("Time tracking", "Ghi giờ"),
            before: l("Tasks that never started have a pause button", "Task chưa bắt đầu mà đã có nút tạm dừng"),
            after: l("Which timer is running, and what is saved", "Timer nào đang chạy, giờ nào đã lưu"),
          },
          {
            label: l("Leave", "Nghỉ phép"),
            before: l("Every type of leave says “10 days”", "Loại nghỉ nào cũng ghi “10 days”"),
            after: l("How many days are left", "Mình còn bao nhiêu ngày"),
          },
          {
            label: "Dashboard",
            before: l("One page for everyone, no requests waiting for approval", "Một trang chung cho mọi người, không có đơn chờ duyệt"),
            after: l("What needs doing today", "Hôm nay cần làm gì"),
          },
          {
            label: l("Permissions", "Phân quyền"),
            before: l("Switches that do not say whose data they open", "Công tắc không nói mở dữ liệu của ai"),
            after: l("Who a change affects", "Thay đổi ảnh hưởng tới ai"),
          },
        ],
      },
      source: l("UX/UI audit of 91 screens: UX-33, UX-59, UX-67, UX-88 to UX-90. Effects on users are hypotheses, not observed.", "Audit UX/UI 91 màn hình: UX-33, UX-59, UX-67, UX-88 đến UX-90. Ảnh hưởng tới người dùng mới là giả thuyết, chưa được quan sát thực tế."),
      child: true,
    },
    {
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("One person enters the data, another decides with it.", "Người này nhập dữ liệu, người kia dựa vào đó để quyết định."),
      body: [
        l("An employee logs hours or asks for leave. A manager or HR decides from what the screen shows. If something is missing on one side, the other side decides wrong.", "App có ba nhóm người dùng chính, và công việc của họ nối tiếp nhau. Nhân viên ghi giờ hoặc xin nghỉ, sau đó quản lý và HR dựa vào những gì hiện trên màn hình để quyết định. Vì vậy, chỉ cần thiếu thông tin ở một bên là bên còn lại rất dễ quyết định sai."),
      ],
      compare: {
        before: l("Needs to", "Cần làm gì"),
        after: l("What gets in the way", "Vướng ở đâu"),
        rows: [
          {
            label: "Employee",
            before: l("Log hours every day, ask for leave", "Ghi giờ làm mỗi ngày, xin nghỉ"),
            after: l("Both are hidden deep in My Info", "Cả hai đều nằm sâu trong My Info"),
          },
          {
            label: "Manager",
            before: l("Approve leave, check the team’s hours", "Duyệt đơn nghỉ, xem giờ làm của team"),
            after: l("No place to approve", "Không có chỗ nào để duyệt"),
          },
          {
            label: "Admin / HR",
            before: l("Follow leave and hours for the whole company", "Theo dõi ngày nghỉ và giờ làm của cả công ty"),
            after: l("Totals that do not say which period they cover", "Có con số tổng nhưng không biết là của thời gian nào"),
          },
        ],
      },
      source: l("Brief, audit and user journey map v2. Main persona: Admin / HR. Personas are assumptions, not interviews.", "Brief, audit và user journey map v2. Persona chính là Admin / HR. Các persona này là giả định, mình chưa phỏng vấn ai."),
    },
    {
      id: "journey",
      label: l("User journey", "Hành trình người dùng"),
      title: l("Two everyday tasks, and where people could get stuck.", "Người dùng có thể bị vướng ở đâu?"),
      body: [
        l("I followed both tasks through the old version. The steps in gold are where the screen does not give enough information to go on.", "Để trả lời câu hỏi này, mình đi lại từng bước của hai việc quen thuộc nhất trên bản cũ: xin nghỉ và ghi giờ. Những bước tô vàng là chỗ mà màn hình không cho đủ thông tin để đi tiếp."),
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
      label: l("Discovery", "Quá trình khám phá"),
      title: l("Time tracking and leave moved out of My Info.", "Việc dùng thường xuyên thì không nên nằm sâu trong My Info."),
      body: [
        l(
          "I sorted 82 features into seven areas. Time tracking now sits next to projects, because hours are logged for a project. Leave sits with the calendars, because you want to see who else is away.",
          "Ở bản cũ, cả ghi giờ và nghỉ phép đều nằm sâu trong My Info. Mình làm card sorting với 82 chức năng và chia lại thành bảy nhóm. Ghi giờ được đưa về cạnh dự án, vì giờ làm luôn gắn với một dự án cụ thể. Còn nghỉ phép nằm chung với lịch, vì theo mình, trước khi xin nghỉ ai cũng muốn biết hôm đó còn ai vắng.",
        ),
      ],
      groups: [
        { title: "Overview", items: [l("What needs attention today", "Những việc cần xử lý hôm nay")] },
        { title: "Projects & time", moved: true, items: [l("Projects, tasks", "Dự án, task"), l("Time tracking, moved from My Info", "Ghi giờ (trước đây ở My Info)")] },
        { title: "Reports & invoices", items: [l("Personal and team reports", "Báo cáo cá nhân và team"), l("Invoices", "Hóa đơn")] },
        { title: "Calendar & leave", moved: true, items: [l("Calendars", "Lịch cá nhân và công ty"), l("Leave, moved from My Info", "Nghỉ phép (trước đây ở My Info)")] },
        { title: "Surveys & feedback", items: [l("Surveys", "Khảo sát"), l("Feedback", "Phản hồi")] },
        { title: "Hiring", items: [l("Jobs, candidates, tests", "Tin tuyển dụng, ứng viên, bài test")] },
        { title: "Administration", items: [l("Users, roles, permissions", "Người dùng, vai trò, phân quyền")] },
      ],
      source: l("Card sorting and sitemap. Not tested with users yet.", "Card sorting và sitemap. Chưa test với người dùng."),
    },
    {
      id: "research",
      label: l("Competitors", "Nghiên cứu đối thủ"),
      title: l("Three lessons from four other products.", "Các sản phẩm khác giải quyết chuyện này như thế nào?"),
      body: [
        l("I looked at how BambooHR, Factorial, Clockify and Workable handle the same tasks, using public screenshots and help pages.", "Mình xem BambooHR, Factorial, Clockify và Workable xử lý những việc tương tự ra sao. Mình chỉ dựa vào hình ảnh và tài liệu công khai của họ, nhưng vẫn rút ra được ba điều để áp dụng."),
      ],
      compare: {
        before: l("What I learned", "Mình học được"),
        after: l("What I did with it", "Mình áp dụng"),
        rows: [
          {
            label: l("Say when it is done", "Xong thì phải báo"),
            before: l("Clockify confirms after you stop a timer", "Clockify hiện thông báo ngay sau khi bạn dừng timer"),
            after: l("Stopping a timer says what was saved, with Undo", "Dừng timer là app báo đã lưu những gì, và cho hoàn tác"),
          },
          {
            label: l("Facts beside the button", "Đặt thông tin cạnh nút bấm"),
            before: l("What you need to decide belongs next to the button", "Người dùng cần thông tin gì để quyết định thì đặt ngay cạnh nút"),
            after: l("Days left and who else is away sit beside Approve", "Số ngày phép còn lại và người nghỉ cùng lúc nằm ngay cạnh nút Approve"),
          },
          {
            label: l("Numbers that explain themselves", "Con số phải dễ hiểu"),
            before: l("A number needs its period and unit", "Con số cần đi kèm thời gian và đơn vị"),
            after: l("“7 of 12 days left in 2026”, not “10 days”", "“7 of 12 days left in 2026” thay cho “10 days”"),
          },
        ],
      },
      source: l("Competitor review: four flows, four products, public material.", "So sánh bốn flow trên bốn sản phẩm, qua tài liệu công khai."),
      child: true,
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng giải pháp"),
      title: l("Three steps where the app now helps you decide.", "Có ba thời điểm app cần giúp người dùng quyết định."),
      body: [
        l("I tried two visual directions for the same Overview screen and chose the one that feels like a workspace: a fixed menu, white cards, and colour kept for status. I assumed HR starts the day by checking what is due, so that work has to be easy to spot. The trade-off is that the menu takes up width, so it can be collapsed.", "Đầu tiên là giao diện. Mình thử hai hướng cho cùng một màn hình Overview, sau đó chọn hướng giống một bàn làm việc gọn gàng: menu cố định, thẻ trắng, còn màu sắc chỉ dùng để báo trạng thái. Lý do là mình giả định HR thường bắt đầu ngày mới bằng việc xem có gì sắp đến hạn, nên những việc đó phải nổi bật nhất. Đổi lại, menu cố định chiếm khá nhiều bề ngang, nên mình cho phép thu gọn khi cần."),
        l("Then I redrew both flows and marked the steps where people need more information. Those are the three decisions I explain in the solution.", "Tiếp theo, mình vẽ lại hai user flow và đánh dấu những bước mà người dùng cần thêm thông tin mới quyết định được. Có ba bước như vậy, và đó cũng là ba quyết định mình sẽ kể kỹ hơn ở phần giải pháp."),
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
      title: l("Warnings appear only when something is wrong.", "Nếu chỗ nào cũng cảnh báo thì sẽ không ai để ý nữa."),
      body: [
        l(
          "I adapted a design system based on Ant Design v6 to peopleDesk’s colours and type. When a piece was missing, I changed the design instead of drawing a new component.",
          "Mình không làm design system từ đầu mà dùng bộ có sẵn dựa trên Ant Design v6, rồi chỉnh lại màu và chữ theo peopleDesk. Chỗ nào thiếu component thì mình tìm cách thiết kế khác, chứ không vẽ thêm component mới.",
        ),
        l("One example: the same message box stays neutral when you have enough days, and turns into a warning when you ask for too many. If every message were yellow, people would stop reading them.", "Màu cảnh báo cũng được dùng khá tiết kiệm. Ví dụ, cùng là một ô thông báo trong đơn xin nghỉ: khi còn đủ ngày phép thì nó có màu trung tính, chỉ khi bạn xin quá số ngày còn lại thì mới chuyển sang màu vàng."),
      ],
      figures: [
        {
          early: true,
          pair: [
            { label: l("Enough days: information", "Đủ ngày phép: chỉ thông báo"), image: `${pictures}/ds-ok.webp`, ratio: 2040 / 150, alt: l("Neutral line: uses 3 days, 10 of 12 left in 2026.", "Dòng trung tính: dùng 3 ngày, còn 10 trên 12 của năm 2026.") },
            { label: l("Too many days: a warning", "Quá số ngày phép: cảnh báo"), image: `${pictures}/ds-over.webp`, ratio: 2040 / 222, alt: l("Line with a warning icon: uses 13 days, 10 of 12 left. This is more than you have left.", "Dòng có icon cảnh báo: dùng 13 ngày, còn 10 trên 12. Đơn vượt quá số ngày còn lại.") },
          ],
          caption: l("Same component, same place. Only the colour and the words change. Sample data.", "Cùng một component, cùng một vị trí, chỉ khác màu và nội dung. Dữ liệu mẫu."),
        },
      ],
      compare: {
        before: l("Rule", "Nguyên tắc"),
        after: l("Why", "Vì sao"),
        rows: [
          {
            label: l("Colour", "Màu"),
            before: l("Warning colour only for problems, always with words", "Chỉ dùng màu cảnh báo khi có vấn đề, và luôn có chữ đi kèm"),
            after: l("Clear even if you cannot tell colours apart", "Người khó phân biệt màu vẫn hiểu được"),
          },
          {
            label: l("Buttons", "Nút bấm"),
            before: l("One solid purple button per screen", "Mỗi màn hình chỉ có một nút tím đậm"),
            after: l("You see what to do next", "Nhìn vào là biết nên làm gì tiếp"),
          },
          {
            label: l("Values", "Thông số"),
            before: l("Colours, spacing and type only from tokens", "Màu, khoảng cách và chữ đều lấy từ token"),
            after: l("Every screen looks like the same product", "Các màn hình đồng nhất với nhau"),
          },
        ],
      },
    },
    {
      id: "brand",
      label: l("Brand colour", "Màu thương hiệu"),
      title: l("From teal to violet, and from four accents to one.", "Đổi màu thương hiệu, và để mỗi màu chỉ có một ý nghĩa."),
      body: [
        l(
          "The new brand guideline uses violet. The original used teal, dark blue, red and gold as accents, so colour could not tell you what to press or what was wrong. Red marked the open tab, for example, but also a total that was not an error.",
          "Theo brand guideline mới, màu chính của peopleDesk chuyển từ xanh ngọc sang tím. Nhưng đổi màu thôi thì chưa đủ. Bản cũ nhấn bằng cả xanh ngọc, xanh đậm, đỏ và vàng, nên nhìn vào khó biết đâu là chỗ cần bấm, đâu là chỗ đang có lỗi. Chẳng hạn, màu đỏ vừa dùng cho tab đang mở, vừa dùng cho một con số tổng hoàn toàn bình thường.",
        ),
        l(
          "Now violet means “press here” or “you are here”. Yellow, red and green are only for status.",
          "Ở bản mới, thấy màu tím nghĩa là “bấm vào đây” hoặc “bạn đang ở đây”. Còn vàng, đỏ và xanh lá thì chỉ dùng cho trạng thái.",
        ),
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
      id: "before-after",
      label: l("Design solution", "Giải pháp thiết kế"),
      title: l("One rule for all four parts: information first, action second.", "Cho người dùng đủ thông tin trước, rồi mới mời họ bấm nút."),
      body: [
        l("Each part below compares the old and new screens. For time tracking and leave, I also explain the decisions behind the change: the problem, the option I dropped and what the new one costs.", "Đây là nguyên tắc chung cho cả bốn phần dưới đây. Ở mỗi phần, mình đặt màn hình cũ và mới cạnh nhau để bạn dễ so sánh. Riêng ghi giờ và nghỉ phép có ba quyết định khó hơn, nên mình kể thêm vì sao mình chọn như vậy, đã bỏ phương án nào và phải đánh đổi điều gì."),
      ],
    },
    {
      id: "time-before-after",
      label: l("Time tracking", "Ghi giờ"),
      title: l("Hours you can trust, from the timer to the report.", "Số giờ rõ ràng, từ lúc bấm timer đến khi ra báo cáo."),
      body: [
        l("Hours pass through three screens: the day, the week and the report. If the first one is unclear, the last one is too.", "Giờ làm được ghi ở màn hình ngày, tổng hợp ở màn hình tuần, rồi mới lên báo cáo. Vì vậy, nếu ngay từ bước đầu đã không rõ thì con số trên báo cáo cũng khó mà tin được."),
      ],
      figures: [
        {
          id: "up-timer",
          title: l("See at once which timer is running", "Biết ngay timer nào đang chạy"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("Tasks that never started have a pause button. Every row has a tick.", "Task chưa bắt đầu mà vẫn có nút tạm dừng, còn dấu tick thì dòng nào cũng có."), image: `${pictures}/day-before.webp`, alt: l("Original daily report: eight tasks, each with a pause or play button and a tick, some without a start time.", "Báo cáo ngày ở bản cũ: tám task, dòng nào cũng có nút dừng hoặc chạy và dấu tick, có dòng chưa có giờ bắt đầu.") },
            { label: after, tone: "new", say: l("One bar on top names the running timer. The table holds only saved hours.", "Timer đang chạy nằm riêng trên thanh đầu trang. Trong bảng chỉ còn những giờ đã lưu."), image: `${pictures}/day-after.webp`, alt: l("New Time tracking day: one bar for the running timer, the week on top, today’s total and two saved entries.", "Màn Time tracking mới: một thanh cho timer đang chạy, tuần ở trên, tổng giờ hôm nay và hai dòng đã lưu.") },
          ],
        },
        {
          id: "up-week",
          title: l("See the whole week on one screen", "Xem cả tuần trên một màn hình"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("“Weekly” is on, but the filter covers all of January and the rows say September.", "Đang xem “Weekly” mà bộ lọc lại chọn cả tháng 1, còn dữ liệu thì của tháng 9."), image: `${pictures}/week-before.webp`, alt: l("Original weekly view: the date range covers January 2023 while every row is dated 03/09/2023.", "Màn weekly ở bản cũ: khoảng ngày chọn cả tháng 1/2023 nhưng mọi dòng ghi 03/09/2023.") },
            { label: after, tone: "new", say: l("Seven days, seven columns. Daily and weekly totals are on the same screen.", "Mỗi ngày một cột, tổng theo ngày và theo tuần đều có sẵn trên cùng màn hình."), image: `${pictures}/week-after.webp`, alt: l("New week view: seven days from 14 to 20 December, one column a day, with daily and weekly totals.", "Màn tuần mới: bảy ngày từ 14 đến 20/12, mỗi ngày một cột, có tổng ngày và tổng tuần.") },
          ],
        },
        {
          id: "up-report",
          title: l("Know how the hours were counted", "Hiểu số giờ được tính ra sao"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("The hours table is titled “Time off history”. 08:30 to 13:00 counts as 4 hours, with no reason.", "Bảng giờ làm nhưng lại có tên “Time off history”. Làm từ 08:30 đến 13:00 mà chỉ được tính 4 giờ, cũng không thấy giải thích vì sao."), image: `${pictures}/report-before.webp`, alt: l("Original time report: the table of hours is titled Time off history, and 08:30 to 13:00 counts as 4 hours.", "Báo cáo giờ ở bản cũ: bảng giờ làm có tiêu đề Time off history, và 08:30 đến 13:00 ghi là 4 giờ.") },
            { label: after, tone: "new", say: l("The report names its period and its units: 1d is 8 hours, 1w is 5 days.", "Báo cáo ghi rõ đang xem khoảng thời gian nào và quy đổi ra sao: 1d là 8 giờ, 1w là 5 ngày."), image: `${pictures}/report-after.webp`, alt: l("New personal report: the period, total time, billable share and hours for each project.", "Báo cáo cá nhân mới: kỳ báo cáo, tổng giờ, phần tính phí và số giờ của từng dự án.") },
          ],
        },
      ],
      source: l("Audit issues UX-67, UX-68 and UX-106, all rated major.", "Các lỗi UX-67, UX-68 và UX-106 trong audit, đều ở mức nghiêm trọng."),
      child: true,
    },
    {
      id: "stop",
      label: l("Stopping a timer", "Dừng timer"),
      title: l("Decision 1: check the hours before saving them.", "Quyết định 1: giờ nào đáng nghi thì hỏi lại rồi mới lưu."),
      body: [
        l(
          "The app knows when you pressed Stop. It does not know when you stopped working. On a normal day the two are close, so Stop saves at once, with Undo.",
          "App biết bạn bấm Stop lúc nào, nhưng không thể biết bạn thật sự nghỉ tay lúc nào. Vào một ngày bình thường, hai thời điểm này gần như trùng nhau, nên mình để app lưu ngay khi bạn bấm Stop. Lỡ bấm nhầm thì đã có Undo.",
        ),
        l(
          "If the timer has run since yesterday, or pushes the day past eight hours, the app asks for the real times first.",
          "Nhưng nếu timer đã chạy từ hôm qua, hoặc tổng giờ trong ngày vượt quá tám tiếng, thì có thể bạn đã quên tắt. Lúc này app sẽ hỏi lại giờ thực tế trước khi lưu.",
        ),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bản mới"),
        rows: [
          {
            label: l("Switching tasks", "Chuyển sang task khác"),
            before: l("The old timer saves by itself", "Timer cũ tự lưu luôn"),
            after: l("The app asks before it saves", "App hỏi lại rồi mới lưu"),
          },
          {
            label: l("Yesterday’s timer", "Timer chạy từ hôm qua"),
            before: l("Saved to today", "Bị tính vào hôm nay"),
            after: l("Saved to the right day, after a check", "Xem lại giờ, rồi lưu vào đúng ngày"),
          },
          {
            label: l("The cost", "Đánh đổi"),
            before: l("Wrong hours reach reports and invoices", "Giờ sai lọt vào báo cáo và hóa đơn"),
            after: l("One more question when you switch", "Thêm một câu hỏi mỗi khi chuyển task"),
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
          caption: l("A timer left on overnight: check the times, then save. Sample data.", "Để quên timer qua đêm thì xem lại giờ rồi mới lưu. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "leave-before-after",
      label: l("Leave", "Nghỉ phép"),
      title: l("Know what a day off costs before you ask or approve.", "Còn bao nhiêu ngày phép, và hôm đó có ai nghỉ cùng không?"),
      body: [
        l("The original already had balances, a form and a calendar. They just did not work together.", "Đây là điều cả người xin nghỉ lẫn người duyệt đều cần biết. Thật ra bản cũ đã có số ngày phép, có form xin nghỉ, có cả lịch. Tuy nhiên, các phần này chưa ăn khớp với nhau, nên người dùng vẫn phải tự đoán."),
      ],
      figures: [
        {
          id: "up-balance",
          title: l("Know how many days you have left", "Biết mình còn bao nhiêu ngày phép"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("Every type says “10 days”. Given, used or left?", "Loại nghỉ nào cũng ghi “10 days”, không rõ là được cấp, đã dùng hay còn lại."), image: `${pictures}/leave-before.webp`, alt: l("Original Time off page: vacation, bereavement, public holidays, sickness and Covid-19 absence each show 10 days, next to a calendar without a legend.", "Màn Time off ở bản cũ: nghỉ phép, nghỉ tang, ngày lễ, nghỉ ốm và nghỉ Covid-19 đều ghi 10 days, cạnh một lịch không có chú thích màu.") },
            { label: after, tone: "new", say: l("7 of 12 days left in 2026, 2 used, 3 waiting. The calendar explains its colours.", "Năm 2026 còn 7 trên 12 ngày, đã dùng 2, chờ duyệt 3. Lịch cũng có chú thích từng màu."), image: `${pictures}/leave-after.webp`, alt: l("New My calendar: 7 of 12 annual leave days left in 2026, 2 used and 3 pending, with each request on the calendar.", "Màn My calendar mới: phép năm còn 7 trên 12 ngày của 2026, đã dùng 2, đang chờ 3, kèm từng đơn trên lịch.") },
          ],
        },
        {
          id: "up-request",
          title: l("See how many days a request uses before you send it", "Biết đơn sẽ trừ bao nhiêu ngày trước khi gửi"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("The button says “Add 2 days” while both dates are empty.", "Hai ô ngày còn trống mà nút đã ghi “Add 2 days”."), image: `${pictures}/request-before.webp`, alt: l("Original request form: both dates are empty, yet the button says Add 2 days.", "Biểu mẫu xin nghỉ ở bản cũ: hai ô ngày còn trống nhưng nút ghi Add 2 days.") },
            { label: after, tone: "new", say: l("The form counts the working days you chose, and shows who else is away.", "Chọn ngày xong là thấy đơn dùng bao nhiêu ngày phép, và có ai khác nghỉ cùng lúc không."), image: `${pictures}/request-after.webp`, alt: l("New request form: 22 to 24 December uses 3 days, 10 of 12 left, and two colleagues are away then.", "Biểu mẫu mới: từ 22 đến 24/12 dùng 3 ngày, còn 10 trên 12, và có hai đồng nghiệp cũng nghỉ.") },
          ],
        },
        {
          id: "up-approve",
          title: l("Approve without leaving the list", "Duyệt đơn ngay trên danh sách"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("A request can be “Pending”, but no button approves or rejects it.", "Có đơn “Pending” nhưng không có nút nào để duyệt hay từ chối."), image: `${pictures}/approve-before.webp`, alt: l("Original time off report: requests marked Pending, Approved or Rejected, and every row offers only edit and delete.", "Báo cáo nghỉ phép ở bản cũ: đơn có trạng thái Pending, Approved, Rejected, còn dòng nào cũng chỉ có sửa và xóa.") },
            { label: after, tone: "new", say: l("Reject and Approve are in the row, beside the days left and who else is away.", "Nút Reject và Approve nằm ngay trên từng dòng, bên cạnh số ngày phép còn lại và những người nghỉ cùng lúc."), image: `${pictures}/approve-after.webp`, alt: l("New Leave requests: each row shows the balance after, who else is away, and Reject and Approve.", "Màn Leave requests mới: mỗi dòng có số dư sau khi nghỉ, ai cũng nghỉ, và nút Reject, Approve.") },
          ],
        },
      ],
      source: l("Audit issues UX-59, UX-62, UX-63 and UX-107. The third original screen starts further down the page.", "Các lỗi UX-59, UX-62, UX-63 và UX-107 trong audit. Ảnh thứ ba của bản cũ được chụp ở giữa trang."),
      child: true,
    },
    {
      id: "request",
      label: l("Asking for leave", "Xin nghỉ"),
      title: l("Decision 2: show the number of days before you send.", "Quyết định 2: cho biết đơn tốn mấy ngày phép ngay khi chọn ngày."),
      body: [
        l("Three dates on a calendar are not always three days of leave: weekends and holidays do not count, half a day does. The app knows the rules, so it does the counting.", "Nghỉ ba ngày trên lịch chưa chắc đã mất ba ngày phép, vì cuối tuần và ngày lễ không tính, còn nghỉ một buổi thì chỉ tính nửa ngày. App vốn đã có sẵn các quy tắc này, nên không có lý do gì bắt người dùng phải tự nhẩm."),
        l("If you ask for more than you have left, the app warns you but still lets you send. Saying no is the manager’s job, not the form’s.", "Vậy nếu xin quá số ngày còn lại thì sao? Mình chọn cách cảnh báo nhưng vẫn cho gửi, vì đồng ý hay không là quyết định của quản lý, không phải của cái form."),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bản mới"),
        rows: [
          {
            label: l("Days used", "Số ngày phép sẽ dùng"),
            before: l("Not shown", "Không hiển thị"),
            after: l("Counted as you choose dates", "Tính ngay khi bạn chọn ngày"),
          },
          {
            label: l("Half a day", "Nghỉ nửa ngày"),
            before: l("Missing", "Không chọn được"),
            after: l("Morning or afternoon", "Chọn sáng hoặc chiều"),
          },
          {
            label: l("Changed your mind", "Muốn đổi lại"),
            before: l("No way to edit or cancel", "Không sửa hay hủy được"),
            after: l("Edit or cancel while it is waiting", "Còn chờ duyệt thì vẫn sửa hoặc hủy được"),
          },
          {
            label: l("The cost", "Đánh đổi"),
            before: l("People have to ask each other later", "Sau đó lại phải hỏi qua hỏi lại"),
            after: l("HR must keep the holiday settings right", "HR phải cài đúng ngày lễ và chính sách nghỉ"),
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
          caption: l("The number changes as you choose dates, before anything is sent. Sample data.", "Chọn ngày đến đâu, số ngày phép tính đến đó, trước cả khi gửi. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "approve",
      label: l("Approving leave", "Duyệt nghỉ"),
      title: l("Decision 3: put the facts beside the Approve button.", "Quyết định 3: đặt thông tin cần xem ngay cạnh nút duyệt."),
      body: [
        l("In my draft, a manager could approve in one click but had to guess: the row did not say how many days would be left or who else was away.", "Ở bản nháp đầu tiên, quản lý chỉ cần bấm một lần là duyệt xong. Nghe thì tiện, nhưng thật ra họ gần như phải đoán, vì màn hình không cho biết nhân viên còn mấy ngày phép hay hôm đó còn ai nghỉ."),
        l("A confirmation box would slow down every approval and still not answer that. So I put the facts in the row. Approving stays one click, and Undo is there for a few seconds.", "Cách dễ nghĩ tới nhất là thêm một popup xác nhận. Nhưng popup làm lần duyệt nào cũng chậm đi, mà quản lý vẫn không có thêm thông tin gì. Vì vậy mình bỏ cách này và đưa hẳn thông tin ra từng dòng. Duyệt vẫn chỉ cần bấm một lần, lỡ nhầm thì có vài giây để Undo."),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bản mới"),
        rows: [
          {
            label: l("Before deciding", "Trước khi duyệt"),
            before: l("Name, dates, type and reason", "Tên, ngày nghỉ, loại nghỉ và lý do"),
            after: l("Also the days left and who else is away", "Thêm số ngày phép còn lại và người nghỉ cùng lúc"),
          },
          {
            label: l("Wrong click", "Bấm nhầm"),
            before: l("No Undo", "Không hoàn tác được"),
            after: l("Undo puts the request back to waiting", "Bấm Undo, đơn quay lại trạng thái chờ"),
          },
          {
            label: l("Your own request", "Đơn của chính mình"),
            before: l("A manager could approve it", "Quản lý tự duyệt được cho mình"),
            after: l("Goes to someone else", "Phải để người khác duyệt"),
          },
          {
            label: l("The cost", "Đánh đổi"),
            before: l("Decisions based on a guess", "Duyệt theo cảm tính"),
            after: l("A wider table, tight on a small screen", "Bảng rộng hơn, xem trên màn hình nhỏ sẽ chật"),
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
          caption: l("Read the facts, approve, and undo a wrong click. Sample data.", "Xem thông tin, duyệt, bấm nhầm thì hoàn tác. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "overview-before-after",
      label: "Dashboard",
      title: l("Open the app and see what needs you today.", "Mở app lên là biết hôm nay cần làm gì."),
      body: [
        l("The original had one page for everyone. Now each role opens its own page, with work to do near the top. The cost: three pages to keep consistent instead of one.", "Ở bản cũ, dù là nhân viên hay quản lý thì mở app lên cũng thấy cùng một trang. Trong khi đó, việc cần làm của mỗi người lại khác nhau. Vì vậy mình tách thành ba trang theo vai trò và đưa việc cần làm lên gần đầu trang. Đổi lại, sau này sửa gì cũng phải để ý cho cả ba trang nhất quán với nhau."),
      ],
      figures: [
        {
          id: "up-dashboard",
          title: l("Work to finish, not just cards to look at", "Có việc để làm, không chỉ có thông tin để xem"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("Days off, two colleagues and a lunch from 11 days ago. Leave waiting for approval is nowhere.", "Có số ngày nghỉ, hai đồng nghiệp, cả một bữa trưa đã qua 11 ngày. Nhưng đơn nghỉ đang chờ duyệt thì lại không thấy đâu."), image: `${pictures}/overview-before.webp`, alt: l("Original Overview: four balances of 10 days, two team members, a lunch due 11 days ago, then more cards below.", "Overview ở bản cũ: bốn số dư 10 days, hai người trong team, một bữa trưa đã qua 11 ngày, rồi thêm các thẻ bên dưới.") },
            { label: after, tone: "new", say: l("A list of what is waiting. Leave can be approved right here.", "Những việc đang chờ được gom vào một danh sách, và có thể duyệt đơn nghỉ ngay tại đây."), image: `${pictures}/overview-after.webp`, alt: l("New Overview for Admin: company figures, eight items that need action with Approve, Open or Review, and a day schedule.", "Overview mới của Admin: số liệu công ty, tám việc cần xử lý với nút Approve, Open hoặc Review, và lịch trong ngày.") },
          ],
        },
        {
          title: l("Each role sees its own work first", "Mỗi vai trò thấy việc của mình đầu tiên"),
          ratio: 1440 / 828,
          pair: [
            { label: "Manager", say: l("What is waiting for approval.", "Thấy trước những việc đang chờ mình duyệt."), image: `${pictures}/overview-manager.webp`, alt: l("Manager Overview: timesheets and leave requests waiting for approval, things to do, quick actions.", "Overview của Manager: bảng giờ và đơn nghỉ chờ duyệt, việc cần làm, thao tác nhanh.") },
            { label: "Employee", say: l("Hours logged today, then days off left.", "Thấy trước số giờ đã làm hôm nay, rồi đến số ngày phép còn lại."), image: `${pictures}/overview-employee.webp`, alt: l("Employee Overview: 7 of 8 hours logged today, hours this week, things to do, 10 of 12 leave days left.", "Overview của Employee: hôm nay đã ghi 7 trên 8 giờ, số giờ trong tuần, việc cần làm, phép năm còn 10 trên 12 ngày.") },
          ],
        },
      ],
      source: l("User journey map v2 and audit issues UX-33 and UX-123. A company name was removed from the original screen.", "User journey map v2, lỗi UX-33 và UX-123 trong audit. Tên một công ty trong ảnh bản cũ đã được xóa."),
      child: true,
    },
    {
      id: "access-before-after",
      label: l("Permissions", "Phân quyền"),
      title: l("Know who a change affects before you save it.", "Đổi một quyền thì ai sẽ bị ảnh hưởng?"),
      body: [
        l("This screen decides who can open a page or approve leave. One wrong switch changes the app for everyone in that role, so I added a summary to read before saving. It is one more step, on purpose.", "Đây là màn hình quyết định ai xem được trang nào, ai được duyệt nghỉ. Chỉ cần bật nhầm một ô là tất cả những người cùng vai trò đều bị ảnh hưởng. Vì vậy, dù làm chậm đi một chút, mình vẫn cố ý thêm một bước: xem lại bản tóm tắt rồi mới lưu."),
      ],
      figures: [
        {
          id: "up-access",
          title: l("Know what each permission does", "Hiểu từng quyền dùng để làm gì"),
          ratio: 1440 / 828,
          pair: [
            { label: before, tone: "old", say: l("A list of switches. Nothing says whose data a role can see.", "Chỉ có một danh sách công tắc, không nói vai trò này xem được dữ liệu của ai."), image: `${pictures}/access-before.webp`, alt: l("Original Edit admin role screen: two columns of switches, each titled Permission name with placeholder text.", "Màn Edit admin role ở bản cũ: hai cột công tắc, ô nào cũng có tiêu đề Permission name và chữ mẫu.") },
            { label: after, tone: "new", say: l("Each row is a page, each column an action. The role shows how many people have it.", "Mỗi dòng là một trang, mỗi cột là một thao tác. Vai trò nào có bao nhiêu người cũng được ghi rõ."), image: `${pictures}/access-after.webp`, alt: l("New Permissions screen for the Manager role with 2 people: a table of functions by View, Create, Edit, Delete and Approve.", "Màn Permissions mới của vai trò Manager, 2 người: bảng chức năng theo View, Create, Edit, Delete và Approve.") },
          ],
        },
        {
          title: l("Read the effect before saving", "Xem lại thay đổi trước khi lưu"),
          video: `${pictures}/access.mp4`,
          image: `${pictures}/access.webp`,
          ratio: 4 / 3,
          alt: l("An admin removes View Invoices from the Manager role, widens leave data from team to company, then opens Review and save. The summary names two people, the page removed, what they can no longer do and the wider data. The admin saves.", "Admin bỏ quyền View Invoices của vai trò Manager, mở dữ liệu nghỉ phép từ team ra cả công ty, rồi bấm Review and save. Bản tóm tắt ghi hai người bị ảnh hưởng, trang bị bỏ, việc không còn làm được và phần dữ liệu được mở rộng. Admin bấm lưu."),
          caption: l("Two small ticks, then what they mean for two managers. Sample data.", "Chỉ đổi hai chỗ nhỏ, nhưng bản tóm tắt cho thấy hai quản lý sẽ bị ảnh hưởng thế nào. Dữ liệu mẫu."),
        },
      ],
      source: l("Audit issues UX-88, UX-89 and UX-90. The original screen still had placeholder text, so I judged its structure only. In the prototype, the data setting works for leave and hiring only.", "Các lỗi UX-88, UX-89 và UX-90 trong audit. Bản cũ vẫn còn chữ mẫu nên mình chỉ đánh giá phần cấu trúc. Trong bản chạy thử, phạm vi dữ liệu mới áp dụng cho nghỉ phép và tuyển dụng."),
      child: true,
    },
    {
      id: "found",
      label: l("What they share", "Điểm chung"),
      title: l("The app shows what it knows, and asks only what it cannot know.", "Điều gì app đã biết thì hiện ra, chưa biết thì mới hỏi."),
      body: [
        l("My first draft looked cleaner than the original but had the same gaps. No single screen showed that. I found it by running each flow from start to finish in each role, with help from AI. This was a self-check, not a test with users.", "Thú thật là bản nháp đầu tiên của mình trông gọn hơn bản cũ, nhưng vẫn thiếu đúng những thông tin đó. Nếu chỉ nhìn từng màn hình thì rất khó nhận ra. Phải đến khi chạy thử trọn từng flow theo từng vai trò, có AI hỗ trợ, mình mới thấy vấn đề. Đây mới là bước tự kiểm tra, chưa phải test với người dùng."),
      ],
      compare: {
        before: l("Does the app know enough?", "App đã đủ thông tin chưa?"),
        after: l("What it does", "App sẽ làm gì"),
        rows: [
          {
            label: l("Stop today’s timer", "Dừng timer của hôm nay"),
            before: l("Yes: start and end times", "Đủ, có giờ bắt đầu và kết thúc"),
            after: l("Saves at once, with Undo", "Lưu luôn, nhầm thì Undo"),
          },
          {
            label: l("Stop yesterday’s timer", "Dừng timer của hôm qua"),
            before: l("No: when did you really stop?", "Chưa, không biết bạn nghỉ tay lúc nào"),
            after: l("Asks for the times first", "Hỏi lại giờ rồi mới lưu"),
          },
          {
            label: l("Send a request", "Gửi đơn nghỉ"),
            before: l("Yes: days left, holidays, who is away", "Đủ, có số ngày còn lại, ngày lễ và người đang nghỉ"),
            after: l("Shows them while you choose", "Hiện ra ngay lúc bạn chọn ngày"),
          },
          {
            label: l("Approve a request", "Duyệt đơn"),
            before: l("Yes: the same facts", "Đủ, cũng là những thông tin trên"),
            after: l("Records at once, with Undo", "Duyệt luôn, nhầm thì Undo"),
          },
          {
            label: l("Reject a request", "Từ chối đơn"),
            before: l("No: what is the reason?", "Chưa, không biết lý do"),
            after: l("Asks for it", "Hỏi lý do"),
          },
        ],
      },
      child: true,
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("The redesign works from start to finish, but has not been tested with users.", "Bản redesign đã chạy được từ đầu đến cuối, nhưng chưa test với người dùng."),
      body: [
        l(
          "In the prototype, you can start a timer and follow it to the report, or ask for leave and see it approved. I have not tested it with users, so I cannot say it is faster or easier.",
          "Trên bản chạy thử, bạn có thể bấm timer rồi theo dõi số giờ đó đến tận báo cáo, hoặc gửi một đơn xin nghỉ và xem đơn được duyệt. Tuy nhiên, mình chưa test với người dùng thật, nên chưa thể nói bản mới nhanh hơn hay dễ dùng hơn bản cũ.",
        ),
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
          title: l("What went well", "Điều mình hài lòng"),
          items: [
            l("Each of the eight upgrades answers an issue from the audit", "Cả tám điểm nâng cấp đều bắt nguồn từ lỗi tìm thấy khi audit"),
            l("I caught the gaps in my draft before anyone used it", "Mình phát hiện được chỗ thiếu của bản nháp trước khi đưa cho người dùng"),
          ],
        },
        {
          title: l("Lessons", "Bài học rút ra"),
          items: [
            l("Group issues by cause to know where to start", "Khi có quá nhiều lỗi, hãy gom theo nguyên nhân để biết nên bắt đầu từ đâu"),
            l("Each screen can look right while the whole flow is wrong", "Từng màn hình trông ổn chưa chắc cả flow đã ổn, phải đi hết flow mới biết"),
          ],
        },
        {
          title: l("Limits", "Còn hạn chế"),
          items: [
            l("No interviews: personas come from the brief and audit", "Mình chưa phỏng vấn người dùng, persona mới dựa trên brief và audit"),
            l("No leave by the hour and no attachments yet", "Chưa cho nghỉ theo giờ và đính kèm file"),
            l("Designed for desktop only", "Mới thiết kế cho desktop"),
          ],
        },
      ],
    },
    {
      id: "walkthrough",
      label: l("Self walkthrough", "Tự chạy thử"),
      title: l("I ran five tasks myself and found four things to fix.", "Tự làm thử năm nhiệm vụ, mình thấy còn bốn chỗ cần sửa."),
      body: [
        l(
          "Before inviting anyone, I tried the test tasks in the running app, one role at a time. This is a self-check, not user testing: I know the app too well to be a fair judge.",
          "Trước khi mời người khác test, mình tự làm thử các nhiệm vụ đó trên app theo từng vai trò. Tất nhiên cách này không thay được người dùng thật, vì mình đã quá quen với app rồi.",
        ),
      ],
      figures: [
        {
          early: true,
          title: l("One forgotten timer, two different numbers", "Cùng một timer quên tắt, hai màn hình báo hai con số"),
          ratio: 1440 / 828,
          pair: [
            { label: "Overview", say: l("Counts 17h 50m as logged for Monday, with no warning.", "Tính luôn 17 giờ 50 phút vào thứ Hai mà không cảnh báo gì."), image: `${pictures}/walk-overview.webp`, alt: l("Overview on Tuesday morning: the weekly chart shows 2d 1h 50m logged on Monday, with no warning about the running timer.", "Overview sáng thứ Ba: biểu đồ tuần ghi 2d 1h 50m vào thứ Hai, không có cảnh báo về timer đang chạy.") },
            { label: "Time tracking", say: l("Shows 0m for Monday until you check the times.", "Vẫn ghi thứ Hai 0m cho đến khi bạn xem lại giờ."), image: `${pictures}/walk-time.webp`, alt: l("Time tracking at the same moment: Monday shows 0m, and a bar asks to check the times of the timer.", "Màn Time tracking cùng lúc đó: thứ Hai ghi 0m, và một thanh nhắc xem lại giờ của timer.") },
          ],
        },
      ],
      compare: {
        before: l("What I saw", "Mình nhận thấy"),
        after: l("What to change next", "Hướng sửa"),
        rows: [
          {
            label: l("Forgotten timer", "Quên tắt timer"),
            before: l("Overview counts unsaved hours as logged and gives no warning", "Overview cộng cả giờ chưa lưu mà không cảnh báo"),
            after: l("Show the same warning on both screens, and keep unsaved hours out of the total", "Cả hai màn hình đều cảnh báo, và giờ chưa lưu thì không cộng vào tổng"),
          },
          {
            label: l("Leave around Tet", "Nghỉ dịp Tết"),
            before: l("4 to 12 February uses 2 days, but the form does not say why", "Nghỉ từ 4 đến 12/2 chỉ mất 2 ngày phép, nhưng form không giải thích vì sao"),
            after: l("Name the holidays and weekends that were not counted", "Ghi rõ những ngày lễ và cuối tuần không bị tính"),
          },
          {
            label: l("Approving", "Duyệt đơn"),
            before: l("Once the Undo message is gone, the decision cannot be changed", "Thông báo Undo biến mất là hết đổi lại được"),
            after: l("Allow a change from the request details until the leave starts", "Cho đổi lại trong chi tiết đơn, miễn là chưa đến ngày nghỉ"),
          },
          {
            label: l("Permissions", "Phân quyền"),
            before: l("After saving, “Check a person” opens on yourself, not on someone affected", "Lưu xong, “Check a person” lại hiện chính bạn chứ không phải người vừa bị đổi quyền"),
            after: l("Open it on a person in the role that changed", "Hiện sẵn một người thuộc vai trò vừa đổi"),
          },
        ],
      },
      source: l("Self walkthrough of the working prototype, with help from AI and sample data. These four are not fixed yet.", "Tự chạy thử trên prototype, có AI hỗ trợ, dùng dữ liệu mẫu. Bốn chỗ này chưa được sửa."),
      child: true,
    },
    {
      id: "unproven",
      label: l("User test plan", "Kế hoạch test"),
      title: l("Next step: test with five people.", "Bước tiếp theo: test với năm người dùng."),
      body: [
        l(
          "The script, five tasks and the note sheet are ready, about 20 minutes a person. No session has taken place yet. I will watch for three ways my decisions could be wrong.",
          "Kịch bản, năm nhiệm vụ và phiếu ghi chú đều đã sẵn sàng, mỗi người test mất khoảng 20 phút. Hiện mình chưa test buổi nào. Khi test, mình sẽ để ý ba dấu hiệu cho thấy quyết định của mình là sai.",
        ),
      ],
      compare: {
        before: l("I am wrong if", "Dấu hiệu mình sai"),
        after: l("I will check", "Mình sẽ quan sát"),
        rows: [
          {
            label: l("Check the hours", "Xem lại giờ trước khi lưu"),
            before: l("People save without reading the question", "Người dùng bấm lưu luôn, không đọc câu hỏi"),
            after: l("Is the end time they save the real one?", "Giờ kết thúc họ lưu có đúng thực tế không"),
          },
          {
            label: l("Show the days", "Hiện số ngày phép sẽ dùng"),
            before: l("People do not notice the number", "Người dùng không để ý tới con số"),
            after: l("Can they say how many days they used?", "Họ có nói được đơn vừa rồi tốn mấy ngày không"),
          },
          {
            label: l("Facts beside Approve", "Đặt thông tin cạnh nút duyệt"),
            before: l("Managers approve without looking at them", "Quản lý cứ thế bấm duyệt, không nhìn thông tin"),
            after: l("Do they mention who else is away?", "Họ có nhắc tới những người nghỉ cùng lúc không"),
          },
        ],
      },
      child: true,
    },
  ],
};
