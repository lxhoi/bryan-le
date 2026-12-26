// Case study: peopleDesk. Facts come from CASESTUDY.md and CONTEXT.md in the people-desk repo.
// The app has sample data and no user testing yet, so nothing here may claim a measured result.
// The previous version is only called "the old peopleDesk": its former name must not appear here or in a picture.
// Its screens may be shown only with the name and logo replaced by peopleDesk (Hoi, 26/12/2026): use the files here, never a fresh Figma export.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/peopledesk";
const before = l("Before: the original version", "Trước: bản đầu");
const after = l("After: the current app", "Sau: app hiện tại");

export const peopledesk: Project = {
  slug: "peopledesk",
  title: "peopleDesk",
  status: l("Working prototype 2026", "Bản chạy thử 2026"),
  summary: l(
    "Redesigning time tracking and adding hiring to an HR app, so it never records more than people actually know.",
    "Thiết kế lại phần ghi giờ và làm mới phần tuyển dụng cho một app nhân sự, để app không ghi nhận nhiều hơn điều người dùng thật sự biết.",
  ),
  art: "steps",
  image: `${pictures}/cover.webp`,
  ratio: 4 / 3,
  meta: [
    { label: l("Role", "Vai trò"), value: l("Sole UX designer: audit, card sorting, competitor review, flows, screens", "UX designer, tự làm: audit, card sorting, xem đối thủ, user flow, thiết kế màn") },
    { label: l("Duration", "Thời gian"), value: l("3 months", "3 tháng") },
    { label: l("Tools", "Công cụ"), value: l("Figma, a design system based on Ant Design v6, AI for wireframe drafts", "Figma, design system dựa trên Ant Design v6, AI để phác wireframe") },
    { label: l("Guidance", "Hướng dẫn"), value: l("A mentor supplied the base design system and reviewed the work", "Một mentor đưa bộ design system gốc và review") },
    { label: l("Scope", "Phạm vi"), value: l("Time tracking (redesign) and Hiring (new), web app for desktop", "Time tracking (thiết kế lại) và Hiring (làm mới), web app cho desktop") },
    { label: l("Status", "Tình trạng"), value: l("Working prototype with sample data, not tested with users yet", "Bản chạy thử với dữ liệu mẫu, chưa thử với người dùng") },
  ],
  sections: [
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("The timer says 19 hours. You worked for less than two.", "Đồng hồ báo 19 giờ. Bạn làm chưa đến hai giờ."),
      body: [
        l(
          "You forgot to stop the timer yesterday afternoon. Saving 19 hours is wrong. Deleting it loses the work you did do.",
          "Chiều hôm qua bạn quên tắt timer. Lưu 19 giờ thì sai, mà xóa đi thì mất luôn phần đã làm.",
        ),
        l(
          "Hiring has the same trap: an offer that was sent can look like a person who was hired. Both jobs stretch over many days, and both go wrong when software records more than anyone actually knows. This case study is about finding that pattern, first in the original version, then in my own draft of the new one, and designing around it.",
          "Tuyển dụng cũng có cái bẫy đó: một offer vừa gửi rất dễ bị ghi thành một người đã tuyển. Cả hai việc đều kéo dài nhiều ngày, và đều sai ở chỗ phần mềm ghi nhận nhiều hơn điều người dùng thật sự biết. Bài này kể cách mình nhận ra điều đó, trước ở bản đầu, rồi ở chính bản nháp của app mới, và thiết kế lại quanh nó.",
        ),
      ],
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("The original screens showed numbers without saying what they stood for.", "Màn hình ở bản đầu đưa ra con số nhưng không nói con số đó là gì."),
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
          "In time tracking, a button, a date filter and a table heading looked like unrelated issues. Side by side they share one cause: the screen never says what a number is based on.",
          "Ở phần ghi giờ, một cái nút, một bộ lọc ngày và một tiêu đề bảng trông không liên quan. Đặt cạnh nhau thì chúng chung một gốc: màn hình không nói con số dựa vào đâu.",
        ),
      ],
      source: l("UX/UI audit of the original version, 91 screens. Effects on users are hypotheses, not observed.", "Audit UX/UI bản đầu, 91 màn. Tác động tới người dùng là giả thuyết, chưa quan sát thực tế."),
    },
    {
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Three screens, three questions they could not answer.", "Ba màn, ba câu hỏi chưa trả lời được."),
      body: [
        l(
          "Each pair starts with what the audit found, then what changed. The app name and logo in the original screens have been replaced with peopleDesk; the rest is as it was.",
          "Mỗi cặp bắt đầu từ lỗi trong audit, rồi đến chỗ đã đổi. Tên và logo trong ảnh bản đầu được thay bằng peopleDesk, phần còn lại giữ nguyên.",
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
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("Four roles meet on the same record, and each waits for another.", "Bốn vai trò cùng chạm vào một bản ghi, và người này chờ người kia."),
      body: [
        l(
          "I chose Admin / HR as the main persona and Employee as the second. Both come from the brief and the audit, not from interviews. Drawing their journeys gave one idea I kept: every candidate needs a current round, someone responsible and a next step. That became Decision 2.",
          "Mình chọn Admin / HR làm persona chính và Employee làm persona phụ. Cả hai dựng từ brief và audit, chưa qua phỏng vấn. Khi vẽ journey map, mình giữ lại một ý: mỗi ứng viên cần có vòng hiện tại, người phụ trách và bước tiếp theo. Ý này thành Quyết định 2.",
        ),
      ],
      compare: {
        before: l("Needs to", "Cần làm"),
        after: l("What gets in the way", "Điều cản trở"),
        rows: [
          {
            label: "Admin / HR",
            before: l("Take candidates through each round, follow the team’s hours", "Đưa ứng viên qua từng vòng, theo dõi giờ của team"),
            after: l("Cannot tell what is sent, saved or still waiting", "Không rõ việc nào đã gửi, đã lưu hay còn chờ"),
          },
          {
            label: "Employee",
            before: l("Log hours every day", "Ghi giờ mỗi ngày"),
            after: l("Time tracking sits deep inside My Info; unsure whether an action was recorded", "Phần ghi giờ nằm sâu trong My Info; không rõ thao tác đã được ghi nhận chưa"),
          },
          {
            label: "Manager",
            before: l("Review the team’s time, interview candidates", "Xem giờ của team, phỏng vấn ứng viên"),
            after: l("Hard to open the right report for the right person and period", "Khó mở báo cáo đúng người, đúng kỳ"),
          },
          {
            label: l("Candidate", "Ứng viên"),
            before: l("Take the test, pick an interview time, hear back", "Làm bài test, chọn giờ phỏng vấn, nhận kết quả"),
            after: l("Not researched yet", "Chưa có nghiên cứu"),
          },
        ],
      },
      source: l("Brief, audit and user journey map v2. Personas are assumptions.", "Brief, audit và user journey map v2. Persona là giả định."),
    },
    {
      id: "hiring-gap",
      label: l("Hiring", "Tuyển dụng"),
      title: l("Hiring had no original screens to fix, so I had to choose what mattered first.", "Bản đầu không có màn tuyển dụng để sửa, nên phải chọn điều gì quan trọng trước."),
      body: [
        l(
          "The original menu had a Hiring item with nothing behind it. The brief listed job posts, candidates, tests and automatic emails. Any of these could have come first. I started from the question they all depend on: which round is this person in, and who has to act?",
          "Menu bản đầu có mục Hiring nhưng phía sau không có gì. Brief liệt kê đăng tin, quản lý ứng viên, bài test và email tự động. Phần nào cũng có thể làm trước. Mình bắt đầu từ câu hỏi mà cả bốn phần đều cần: người này đang ở vòng nào, và ai phải làm gì tiếp?",
        ),
        l(
          "That choice rests on the brief and a journey map I drew from it, not on interviews with HR or candidates. It is the least proven part of this project.",
          "Lựa chọn này dựa trên brief và journey map mình vẽ từ brief, chưa qua phỏng vấn HR hay ứng viên. Đây là phần ít được kiểm chứng nhất của dự án.",
        ),
      ],
      source: l("Brief and user journey map v2. There is no “before” picture here because there was no screen.", "Brief và user journey map v2. Phần này không có ảnh “trước” vì bản đầu chưa có màn nào."),
      child: true,
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Clockify and Workable keep apart two things that feel like one.", "Clockify và Workable tách hai việc trông như một."),
      body: [
        l(
          "I followed four flows across BambooHR, Factorial, Clockify and Workable, using public screenshots and help pages rather than live accounts. Three observations went straight into the design.",
          "Mình xem bốn luồng trên BambooHR, Factorial, Clockify và Workable, qua ảnh và tài liệu công khai chứ không dùng thử tài khoản. Ba quan sát đi thẳng vào thiết kế.",
        ),
      ],
      compare: {
        before: l("What I saw", "Quan sát"),
        after: l("What it changed", "Đã đổi gì"),
        rows: [
          {
            label: l("Clockify", "Clockify"),
            before: l("Stopping the timer and knowing it was saved are two moments: a message follows the stop, and a deleted entry can be undone", "Dừng timer và biết giờ đã lưu là hai thời điểm: dừng xong mới có thông báo, và xóa bản ghi giờ thì hoàn tác được"),
            after: l("Stopping says what was saved and where, with Undo", "Dừng timer thì báo đã lưu bao nhiêu, vào đâu, kèm Undo"),
          },
          {
            label: l("Workable, emails", "Workable, email"),
            before: l("Rejecting someone and emailing them are separate", "Loại ứng viên và gửi email là hai việc riêng"),
            after: l("Sending an offer does not mark anyone as hired", "Gửi offer không tự chuyển ai thành đã tuyển"),
          },
          {
            label: l("Workable, profile", "Workable, hồ sơ"),
            before: l("The profile sits next to the actions", "Hồ sơ ứng viên nằm cạnh các nút hành động"),
            after: l("Answers, grading guide and decision share one page", "Câu trả lời, gợi ý chấm và nút quyết định nằm chung một trang"),
          },
        ],
      },      source: l("Competitor review: four flows, four products, public material.", "Xem đối thủ: bốn luồng, bốn sản phẩm, tài liệu công khai."),
    },
    {
      id: "structure",
      label: l("Structure", "Cấu trúc"),
      title: l("82 cards, seven areas, and two things that had to move.", "82 thẻ, bảy phần, và hai thứ phải đổi chỗ."),
      body: [
        l(
          "I sorted 82 feature cards into 12 groups, then merged them into seven areas. Two moves changed the design. Time tracking left My Info, where it sat under Performance, and joined projects, because hours are logged against a project. Skills tests, first a group of their own, moved into Hiring, because for a candidate a test is simply one of the rounds.",
          "Mình xếp 82 thẻ chức năng thành 12 nhóm, rồi gộp lại còn bảy phần. Hai lần đổi chỗ làm thay đổi thiết kế. Ghi giờ rời My Info, nơi nó nằm dưới Performance, để đứng cùng dự án, vì giờ luôn được ghi cho một dự án. Bài test ban đầu là một nhóm riêng, sau đó được đưa vào Hiring, vì với ứng viên, bài test chỉ là một trong các vòng.",
        ),
      ],
      groups: [
        { title: "Overview", items: [l("What needs attention today", "Việc cần xử lý hôm nay")] },
        { title: "Projects & time", moved: true, items: [l("Projects, tasks", "Dự án, task"), l("Time tracking, moved from My Info", "Ghi giờ, chuyển từ My Info sang")] },
        { title: "Reports & invoices", items: [l("Personal and team reports", "Báo cáo cá nhân và team"), l("Invoices", "Hóa đơn")] },
        { title: "Calendar & leave", items: [l("Calendars", "Lịch cá nhân và công ty"), l("Leave requests", "Đơn nghỉ phép")] },
        { title: "Surveys & feedback", items: [l("Surveys", "Khảo sát"), l("Feedback", "Phản hồi")] },
        { title: "Hiring", moved: true, items: [l("Jobs, candidates, rounds", "Tin tuyển, ứng viên, các vòng"), l("Skills tests, once a group of their own", "Bài test, từng là một nhóm riêng")] },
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
          title: l("Hiring", "Tuyển dụng"),
          steps: [
            { text: l("Publish a job", "Đăng tin") },
            { text: l("Candidate applies", "Ứng viên nộp hồ sơ") },
            { ask: true, text: l("Each round: who has to act now?", "Mỗi vòng: ai cần làm gì lúc này?") },
            { text: l("Send an offer", "Gửi offer") },
            { ask: true, text: l("Did they accept? Only then confirm the hire", "Họ đã đồng ý chưa? Có thì mới xác nhận tuyển") },
          ],
        },
      ],
      source: l("Two Look & Feel directions, user flows 02v2 and 04, wireframe prompt. Highlighted steps are the three decisions below.", "Hai hướng Look & Feel, user flow 02v2 và 04, prompt wireframe. Các bước tô vàng là ba quyết định bên dưới."),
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
      id: "next-step",
      label: l("Next step", "Bước tiếp theo"),
      title: l("Decision 2: every candidate has one next step.", "Quyết định 2: mỗi ứng viên có một bước tiếp theo."),
      body: [
        l(
          "HR opens a profile after a few days away and has to work out: am I waiting for them, or are they waiting for me? My draft answered with every button at once. One of them, Accept, opened the evaluation of the next round instead of the current one, so a person could move two rounds ahead.",
          "HR mở một hồ sơ sau vài ngày và phải tự đoán: mình đang chờ họ, hay họ đang chờ mình? Bản nháp trả lời bằng cách hiện mọi nút cùng lúc. Trong đó, nút Accept mở phần đánh giá của vòng kế tiếp thay vì vòng đang xét, nên một người có thể nhảy qua hai vòng.",
        ),
        l(
          "The name of the round is not enough. “Interview” can mean waiting for a reply, finding a new time or deciding whether they pass. So the app works out the situation and says it in a sentence, with only the actions that fit. The list shows the same words, so HR can see who is waiting for whom without opening each profile.",
          "Chỉ có tên vòng thì chưa đủ. “Interview” có thể là đang chờ trả lời, cần tìm giờ khác, hoặc cần quyết định đạt hay không. Vì vậy app tự xác định tình huống, nói bằng một câu, và chỉ đưa ra những nút hợp lúc đó. Danh sách cũng ghi đúng câu đó, nên HR biết ai đang chờ ai mà không cần mở từng hồ sơ.",
        ),
        l(
          "The cost: anything out of order takes one more click. Evaluating someone who has not replied yet, for example, sits in the “…” menu.",
          "Cái giá: làm khác thứ tự thì tốn thêm một lần bấm. Ví dụ, đánh giá một người chưa trả lời nằm trong menu “…”.",
        ),
      ],
      compare: {
        before: l("The app says", "App ghi"),
        after: l("First button", "Nút đầu tiên"),
        rows: [
          {
            label: l("Invited, no reply", "Đã mời, chưa trả lời"),
            before: "Waiting for them to pick a time",
            after: "Change times",
          },
          {
            label: l("Asked to move it", "Xin đổi giờ"),
            before: "They asked for a different time.",
            after: "Offer new times",
          },
          {
            label: l("Interview over", "Đã phỏng vấn xong"),
            before: "The interview is done. Decide if they pass this stage.",
            after: "Evaluate",
          },
        ],
      },
      figures: [
        {
          early: true,
          video: `${pictures}/step.mp4`,
          image: `${pictures}/step.webp`,
          ratio: 4 / 3,
          alt: l(
            "HR reads Khoa Pham’s test answers and marks them passed; the next step changes to Evaluate. Maya Tran’s profile then shows: waiting for them to pick a time.",
            "HR đọc bài test của Khoa Pham và bấm Mark passed; bước tiếp theo đổi thành Evaluate. Hồ sơ của Maya Tran ghi: đang chờ chọn giờ.",
          ),
          caption: l("Grading a test: the answer, the guide and the button are on one page. Then a candidate who is not waiting for HR. Sample data.", "Chấm bài test: câu trả lời, gợi ý chấm và nút bấm nằm chung một trang. Sau đó là một ứng viên chưa cần HR làm gì. Dữ liệu mẫu."),
        },
        {
          video: `${pictures}/slot.mp4`,
          image: `${pictures}/slot.webp`,
          ratio: 4 / 3,
          alt: l(
            "Maya Tran opens her candidate page, picks 22 December instead of 21 December and confirms. The status changes from Invited to Confirmed and an email arrives.",
            "Maya Tran mở trang của ứng viên, đổi từ 21/12 sang 22/12 rồi xác nhận. Trạng thái đổi từ Invited thành Confirmed và có email báo.",
          ),
          caption: l("The other side of the wait: the candidate picks a time and the status changes. Emails are simulated. Sample data.", "Phía bên kia của khoảng chờ: ứng viên chọn giờ và trạng thái đổi theo. Email chỉ là mô phỏng. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "offer",
      label: l("Sending an offer", "Gửi offer"),
      title: l("Decision 3: an offer sent is not a hire.", "Quyết định 3: gửi offer chưa phải là đã tuyển."),
      body: [
        l(
          "In my draft, one button marked the person as hired and sent the offer email. The app called them hired before they had read it. What gave it away was small: the Offer column always showed zero, because nobody ever stopped there.",
          "Ở bản nháp, một nút vừa ghi ứng viên là đã tuyển, vừa gửi email offer. App coi họ là người của công ty khi họ còn chưa đọc thư. Dấu hiệu lộ ra rất nhỏ: cột Offer lúc nào cũng bằng 0, vì không ai dừng lại ở đó.",
        ),
        l(
          "Between the offer and the answer there is a real wait, and only the candidate can end it. So it became a round of its own. HR reads the email before it leaves, the person stays in Offer, and only Confirm hire marks them as hired. If they already said yes on the phone, “Offer already accepted” goes straight there.",
          "Giữa lúc gửi offer và lúc có câu trả lời là một khoảng chờ thật, và chỉ ứng viên mới kết thúc được nó. Vì vậy nó thành một vòng riêng. HR đọc email trước khi gửi, ứng viên ở lại vòng Offer, và chỉ nút Confirm hire mới ghi là đã tuyển. Nếu họ đã đồng ý qua điện thoại, nút “Offer already accepted” đi thẳng tới bước đó.",
        ),
      ],
      compare: {
        before: l("My draft", "Bản nháp"),
        after: l("Now", "Bây giờ"),
        rows: [
          {
            label: l("Passing the last round", "Qua vòng cuối"),
            before: l("Straight to Confirm hire", "Sang thẳng Confirm hire"),
            after: l("Moves to the Offer round", "Sang vòng Offer"),
          },
          {
            label: l("Sending the offer", "Gửi offer"),
            before: l("Also marks the person as hired", "Đồng thời ghi là đã tuyển"),
            after: l("Only sends the offer", "Chỉ gửi offer"),
          },
          {
            label: l("The cost", "Cái giá"),
            before: l("The hiring numbers can be wrong", "Số người đã tuyển có thể sai"),
            after: l("One more confirmation for HR", "HR xác nhận thêm một lần"),
          },
        ],
      },
      figures: [
        {
          early: true,
          video: `${pictures}/offer.mp4`,
          image: `${pictures}/offer.webp`,
          ratio: 4 / 3,
          alt: l(
            "HR previews and sends an offer to Khoa Pham, who stays in the Offer round. HR then confirms the hire and the status changes to Hired.",
            "HR xem trước và gửi offer cho Khoa Pham, người này vẫn ở vòng Offer. Sau đó HR xác nhận tuyển và trạng thái đổi thành Hired.",
          ),
          caption: l("Offer, wait, confirm: three separate states. Emails are simulated. Sample data.", "Gửi offer, chờ, xác nhận: ba trạng thái tách biệt. Email chỉ là mô phỏng. Dữ liệu mẫu."),
        },
        {
          video: `${pictures}/stages.mp4`,
          image: `${pictures}/stages.webp`,
          ratio: 4 / 3,
          alt: l(
            "The Job postings table counts candidates in each stage. For Product Designer, the Offer column shows 1.",
            "Bảng Job postings đếm ứng viên ở từng vòng. Ở tin Product Designer, cột Offer ghi 1.",
          ),
          caption: l("The column that gave it away. Now it counts people who are in the Offer round. Sample data.", "Chính cột này làm lộ ra lỗi. Giờ nó đếm được người đang ở vòng Offer. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "found",
      label: l("What they share", "Điểm chung"),
      title: l("Three mistakes, one cause: a click that claimed more than the person knew.", "Ba lỗi, một nguyên nhân: cú bấm khẳng định nhiều hơn điều người bấm biết."),
      body: [
        l(
          "Stop also claimed the hours were right. Accept also judged the next round. Confirm hire also spoke for the candidate. The original version had numbers nobody could explain. My draft had found three more ways to create them.",
          "Stop khẳng định luôn là giờ đã đúng. Accept đánh giá luôn vòng sau. Confirm hire trả lời thay cả ứng viên. Bản đầu có những con số không ai giải thích được. Bản nháp của mình lại có thêm ba cách để tạo ra chúng.",
        ),
        l(
          "None of this showed on a single screen. It appeared when the draft was checked against the feature list and each flow was run from start to finish in each role, with help from AI. That is a self-check, not a test with users.",
          "Nhìn từng màn thì không thấy lỗi nào. Chúng chỉ lộ ra khi đối chiếu bản nháp với danh sách chức năng và chạy trọn từng luồng theo từng vai trò, có AI hỗ trợ. Đây là tự kiểm tra, không phải kiểm thử với người dùng.",
        ),
        l(
          "Confirming everything would be the easy fix, but the brief asked for less manual work, not more. Looking across the final flows, the app interrupts only when it is missing a fact or when the result cannot be taken back.",
          "Cách sửa dễ nhất là chỗ nào cũng hỏi lại, nhưng brief muốn bớt thao tác chứ không phải thêm. Nhìn lại các luồng cuối cùng, app chỉ chen vào khi nó thiếu một thông tin, hoặc khi kết quả không rút lại được.",
        ),
      ],
      compare: {
        before: l("What is at stake", "Điều cần cân nhắc"),
        after: l("What the app does", "App làm gì"),
        rows: [
          {
            label: l("Stop today’s timer", "Dừng timer hôm nay"),
            before: l("Times are known, easy to put back", "Đã đủ giờ, dễ khôi phục"),
            after: l("Saves at once, with Undo", "Lưu ngay, có Undo"),
          },
          {
            label: l("Grade a test", "Chấm bài test"),
            before: l("Stays inside the team, easy to put back", "Chỉ trong nội bộ, dễ khôi phục"),
            after: l("Records at once, with Undo", "Ghi ngay, có Undo"),
          },
          {
            label: l("Stop yesterday’s timer", "Dừng timer hôm qua"),
            before: l("The app cannot know the real end", "App không thể biết giờ kết thúc thật"),
            after: l("Asks for the times first", "Hỏi lại giờ trước"),
          },
          {
            label: l("Send an offer", "Gửi offer"),
            before: l("An email cannot be called back", "Email đã gửi thì không rút lại được"),
            after: l("Shows the email first, confirms the hire later", "Cho đọc email trước, xác nhận tuyển sau"),
          },
        ],
      },
    },
    {
      id: "system",
      label: "Design system",
      title: l("One component became two, so a warning still means something.", "Một component tách thành hai, để cảnh báo vẫn còn ý nghĩa."),
      body: [
        l(
          "I adapted a design system based on Ant Design v6 to peopleDesk’s colours and type. When a piece was missing, I changed the design instead of drawing a one-off. Out of the whole set, one choice carries this project’s idea.",
          "Mình tùy biến bộ design system dựa trên Ant Design v6 theo màu và chữ của peopleDesk. Khi thiếu một phần, mình đổi thiết kế thay vì vẽ thêm một kiểu riêng. Trong cả bộ, có một lựa chọn thể hiện rõ nhất ý của dự án.",
        ),
        l(
          "The timer bar and the candidate’s next step both started as the same yellow Alert. But grading a test is ordinary work, not a problem. I kept Alert for the timer, with colour only on its icon, and moved the next step into a plain inner card. They still read the same way: the state in words, then the action.",
          "Thanh timer và bước tiếp theo của ứng viên ban đầu cùng dùng Alert màu vàng. Nhưng chấm một bài test là việc bình thường, không phải sự cố. Mình giữ Alert cho timer, chỉ icon có màu, và chuyển bước tiếp theo sang một khung thẻ trung tính. Hai chỗ vẫn đọc theo cùng một cách: trạng thái bằng chữ, rồi đến hành động.",
        ),
      ],
      figures: [
        {
          early: true,
          pair: [
            { label: l("Alert: something may be wrong", "Alert: có thể có gì đó sai"), image: `${pictures}/ds-alert.webp`, ratio: 2079 / 312, alt: l("Timer bar with a warning icon, running since yesterday, with Pause and Review time.", "Thanh timer có icon cảnh báo, chạy từ hôm qua, kèm nút Pause và Review time.") },
            { label: l("Inner card: the next piece of work", "Khung thẻ: việc cần làm tiếp"), image: `${pictures}/ds-step.webp`, ratio: 2316 / 336, alt: l("Next step box: Grade assessment, with Mark failed and Mark passed.", "Khung bước tiếp theo: Grade assessment, kèm nút Mark failed và Mark passed.") },
          ],
          caption: l("Same reading order, different weight. Both are existing design system components.", "Cùng thứ tự đọc, khác mức độ nhấn. Cả hai là component có sẵn trong design system."),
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
          "Both flows work: from starting a timer to the report, and from a job post to a confirmed hire. I have no user tests and no numbers from before the redesign, so I can’t say it is faster or easier.",
          "Cả hai luồng chạy được: từ lúc bấm giờ đến báo cáo, và từ tin tuyển dụng đến khi xác nhận tuyển. Mình chưa thử với người dùng và không có số liệu trước khi thiết kế lại, nên chưa thể nói bản này nhanh hơn hay dễ dùng hơn.",
        ),
      ],
      groups: [
        {
          title: l("Delivered", "Đã bàn giao"),
          items: [
            l("Audit of 91 screens, 18 pain points", "Audit 91 màn, 18 nhóm vấn đề"),
            l("Sitemap, competitor review, user flows", "Sitemap, xem đối thủ, user flow"),
            l("Adapted design system", "Design system đã tùy biến"),
            l("Working prototype of both flows", "Bản chạy thử của cả hai luồng"),
          ],
        },
        {
          title: l("What went well", "Điều làm tốt"),
          items: [
            l("The three time tracking screens above each trace back to an audit issue", "Ba màn ghi giờ ở trên đều truy về được một lỗi trong audit"),
            l("Three mistakes in my draft were caught before anyone used it", "Ba lỗi của bản nháp được phát hiện trước khi có người dùng"),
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
            l("Personas and hiring needs come from the brief, not interviews", "Persona và nhu cầu tuyển dụng lấy từ brief, chưa phỏng vấn"),
            l("Competitors were reviewed from public material only", "Đối thủ chỉ được xem qua tài liệu công khai"),
            l("Emails are simulated; desktop only", "Email chỉ là mô phỏng; chỉ thiết kế cho desktop"),
          ],
        },
      ],
    },
    {
      id: "unproven",
      label: l("Still to prove", "Cần kiểm chứng"),
      title: l("Here is what could still prove me wrong.", "Đây là những điều có thể cho thấy mình sai."),
      body: [
        l(
          "The next step is a test with about five people: fix a forgotten timer, then take a candidate from a test to an offer. Five people can show me problems, not percentages. Each decision has a way to fail that I will be watching for.",
          "Bước tiếp theo là cho khoảng năm người thử: sửa một timer quên tắt, rồi đưa một ứng viên từ bài test đến offer. Năm người đủ để thấy lỗi, chưa đủ để nói về tỷ lệ. Mỗi quyết định có một kiểu thất bại mà mình sẽ để ý.",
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
            label: l("One next step", "Một bước tiếp theo"),
            before: l("HR often works out of order", "HR thường xuyên làm khác thứ tự"),
            after: l("How often they open the “…” menu", "Họ phải mở menu “…” bao nhiêu lần"),
          },
          {
            label: l("Offer as a round", "Offer là một vòng"),
            before: l("Nobody comes back to confirm", "Không ai quay lại xác nhận"),
            after: l("Whether they notice someone left in Offer", "Họ có nhận ra người còn nằm ở Offer không"),
          },
        ],
      },
      child: true,
    },
  ],
};
