// Case study: peopleDesk. Facts come from CASESTUDY.md and CONTEXT.md in the people-desk repo.
// The app has sample data and no user testing yet, so nothing here may claim a measured result.
// The previous version is only called "the old peopleDesk": its former name must not appear here or in a picture.
// Its screens are not cleared for publishing: do not add pictures of the old app, even with the name removed.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/peopledesk";

export const peopledesk: Project = {
  slug: "peopledesk",
  title: "peopleDesk",
  status: l("Working prototype 2026", "Bản chạy thử 2026"),
  summary: l(
    "Redesigning time tracking and adding hiring to an HR app, so people always know what is done, what is waiting and what to do next.",
    "Thiết kế lại phần ghi giờ và làm mới phần tuyển dụng cho một app nhân sự, để người dùng luôn biết việc nào đã xong, việc nào còn chờ và cần làm gì tiếp.",
  ),
  art: "steps",
  image: `${pictures}/cover.webp`,
  ratio: 4 / 3,
  meta: [
    { label: l("Role", "Vai trò"), value: l("Sole UX designer: audit, card sorting, competitor review, flows, screens", "UX designer, tự làm: audit, card sorting, xem đối thủ, user flow, thiết kế màn") },
    { label: l("Duration", "Thời gian"), value: l("3 months", "3 tháng") },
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
          "Tracking time and hiring someone both stretch over many steps and many days. They go wrong when nobody can tell whether a step is finished or still waiting. So peopleDesk always says what it is waiting for, and puts the next step right beside it.",
          "Ghi giờ và tuyển dụng đều kéo dài qua nhiều bước, nhiều ngày. Chỗ dễ sai là lúc không rõ một bước đã xong hay còn chờ. Vì vậy peopleDesk luôn nói đang chờ gì, và đặt bước tiếp theo ngay bên cạnh.",
        ),
      ],
      figures: [
        {
          image: `${pictures}/laptop-time.webp`,
          ratio: 4 / 3,
          alt: l(
            "A laptop up close with Time tracking open. A yellow bar reads 19:02, started Wednesday at 15:40, check the times before you save them.",
            "Cận cảnh laptop đang mở Time tracking. Thanh màu vàng ghi 19:02, bắt đầu thứ Tư lúc 15:40, nhắc xem lại giờ trước khi lưu.",
          ),
          caption: l("The morning after: the bar says how long, which task and since when. Sample data.", "Sáng hôm sau: thanh timer ghi rõ đã chạy bao lâu, cho task nào, từ lúc nào. Dữ liệu mẫu."),
        },
      ],
    },
    {
      id: "problem",
      label: l("Problem", "Vấn đề"),
      title: l("The old version never said whether your time was saved.", "Bản cũ không cho biết giờ đã được lưu hay chưa."),
      body: [
        l(
          "The brief asked for one place for daily HR work, with less manual effort in repeated tasks such as logging hours, approving leave and hiring. I began by auditing 91 screens of the old peopleDesk and logged 144 product issues: 1 critical, 119 major and 24 minor. Three of the major ones shaped the time tracking work.",
          "Brief yêu cầu gom các việc nhân sự hằng ngày về một nơi, và giảm thao tác thủ công ở những việc lặp lại như ghi giờ, duyệt nghỉ và tuyển dụng. Mình bắt đầu bằng việc audit 91 màn của peopleDesk bản cũ và ghi lại 144 lỗi sản phẩm: 1 nghiêm trọng, 119 lớn và 24 nhỏ. Ba trong số các lỗi lớn đã định hình phần ghi giờ.",
        ),
      ],
      figures: [
        {
          image: `${pictures}/laptop-week.webp`,
          ratio: 4 / 3,
          alt: l(
            "A laptop on dark stone with the Week view of Time tracking: three tasks, one column per day, today highlighted, daily totals along the bottom.",
            "Laptop trên nền đá tối mở Time tracking theo tuần: ba task, mỗi ngày một cột, hôm nay được tô màu, hàng dưới cùng là tổng từng ngày.",
          ),
          caption: l("The week in the new version: each day’s total sits under its column. Sample data.", "Một tuần trong bản mới: tổng của từng ngày nằm ngay dưới cột ngày đó. Dữ liệu mẫu."),
        },
      ],
      compare: {
        before: l("Old peopleDesk", "peopleDesk bản cũ"),
        after: l("Now", "Bản mới"),
        rows: [
          {
            label: l("Timer state", "Trạng thái timer"),
            before: l("A pause button on tasks that never started, a tick on every row", "Nút tạm dừng ở cả task chưa bắt đầu, dòng nào cũng có dấu tick"),
            after: l("One bar for the one running timer: how long, which task, since when", "Một thanh cho timer đang chạy: bao lâu, task nào, từ lúc nào"),
          },
          {
            label: l("Period", "Kỳ đang xem"),
            before: l("“Weekly” covers all of January, while the rows say September", "“Weekly” chọn cả tháng 1, còn các dòng ghi tháng 9"),
            after: l("The day, its week and both totals on one screen", "Ngày, tuần và hai số tổng trên cùng một màn"),
          },
          {
            label: l("Way in", "Lối vào"),
            before: l("Inside My Info, under Performance", "Trong My Info, dưới mục Performance"),
            after: l("Its own item in the main menu", "Một mục riêng trên menu chính"),
          },
        ],
      },
    },
    {
      id: "hiring-gap",
      label: l("Hiring", "Tuyển dụng"),
      title: l("Hiring was only a word in the menu.", "Tuyển dụng mới chỉ là một chữ trên menu."),
      body: [
        l(
          "The old version had a Hiring item and no screens behind it. There was nothing to fix, so the question became what to design first. The brief called for several rounds: posting a job, managing candidates, tests and automatic emails. I put one thing ahead of the rest: anyone opening a candidate should see which round they are in and who has to act.",
          "Bản cũ có mục Hiring nhưng không có màn nào phía sau. Không có gì để sửa, nên câu hỏi là thiết kế phần nào trước. Brief cần tuyển dụng nhiều vòng: đăng tin, quản lý ứng viên, bài test và email tự động. Mình ưu tiên một điều trước hết: mở một ứng viên ra là thấy họ đang ở vòng nào và ai cần làm gì.",
        ),
        l(
          "Two people sit at the centre. An employee logs hours every day and needs to be sure they were saved. An HR admin moves many candidates through many rounds and must not lose anyone. I drew both from the brief and the audit, not from interviews, so I treat them as assumptions.",
          "Có hai người dùng ở trung tâm. Nhân viên ghi giờ mỗi ngày và cần biết chắc giờ đã được lưu. Admin nhân sự đưa nhiều ứng viên qua nhiều vòng và không được bỏ sót ai. Mình dựng hai chân dung này từ brief và audit, chưa qua phỏng vấn, nên vẫn coi là giả định.",
        ),
      ],
      figures: [
        {
          image: `${pictures}/laptop-candidates.webp`,
          ratio: 4 / 3,
          alt: l(
            "A laptop up close with the Candidates list. Each row shows the job, the stage and the next step, such as Evaluate candidate.",
            "Cận cảnh laptop mở danh sách Candidates. Mỗi dòng ghi vị trí ứng tuyển, vòng hiện tại và bước tiếp theo, ví dụ Evaluate candidate.",
          ),
          caption: l("Every candidate across all jobs, each with a round and a next step. Sample data.", "Ứng viên của mọi vị trí, ai cũng có vòng hiện tại và bước tiếp theo. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("What I learned, and what it changed.", "Mình học được gì, và đã đổi gì."),
      body: [
        l(
          "Sorting 82 feature cards gave 12 groups, which I merged into 7 modules. Time tracking left Performance and joined projects. Skills tests, first a group of their own, moved into Hiring, because for a candidate a test is simply one of the rounds.",
          "Mình xếp 82 thẻ chức năng thành 12 nhóm, rồi gộp còn 7 module. Ghi giờ rời khỏi Performance để đứng cùng dự án. Bài test ban đầu là một nhóm riêng, sau đó được đưa vào Hiring, vì với ứng viên, bài test chỉ là một trong các vòng.",
        ),
        l(
          "I also followed four flows across BambooHR, Factorial, Clockify and Workable, using public screenshots and help pages rather than live accounts. Three observations went straight into the design.",
          "Mình cũng xem bốn luồng trên BambooHR, Factorial, Clockify và Workable, qua ảnh và tài liệu công khai chứ không dùng thử tài khoản. Ba quan sát đi thẳng vào thiết kế.",
        ),
      ],
      compare: {
        before: l("What I saw", "Quan sát"),
        after: l("What it changed", "Đã đổi gì"),
        rows: [
          {
            label: l("Clockify, timer", "Clockify, timer"),
            before: l("Confirms after the timer stops, and lets you undo a deleted entry", "Có thông báo sau khi dừng timer, và cho hoàn tác khi xóa bản ghi giờ"),
            after: l("Stopping says what was saved and where, with Undo", "Dừng timer thì báo đã lưu bao nhiêu, vào đâu, kèm Undo"),
          },
          {
            label: l("Workable, profile", "Workable, hồ sơ"),
            before: l("Keeps the candidate’s profile next to the actions", "Đặt hồ sơ ứng viên cạnh các hành động"),
            after: l("Answers, grading guide and decision share one page", "Câu trả lời, gợi ý chấm và nút quyết định nằm chung một trang"),
          },
          {
            label: l("Workable, emails", "Workable, email"),
            before: l("Separates rejecting someone from emailing them", "Tách việc loại ứng viên khỏi việc gửi email"),
            after: l("Sending an offer does not mark anyone as hired", "Gửi offer không tự chuyển ai thành đã tuyển"),
          },
        ],
      },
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
          "AI helped me draft wireframes for the complex flows. I gave it the role, the flow, the limits and the states it had to cover, then judged the result against six criteria.",
          "AI giúp mình phác wireframe cho các luồng phức tạp. Mình đưa vào vai trò, luồng, ràng buộc và các trạng thái phải có, rồi chấm kết quả theo sáu tiêu chí.",
        ),
      ],
      figures: [
        {
          image: `${pictures}/laptop-overview.webp`,
          ratio: 4 / 3,
          alt: l(
            "A laptop with the admin Overview: four company figures on top, then a list of requests under Needs your action, beside the day schedule.",
            "Laptop mở màn Overview của admin: bốn con số của công ty ở trên, bên dưới là danh sách Needs your action, cạnh lịch trong ngày.",
          ),
          caption: l("The direction I chose, as an admin sees it. Sample data.", "Hướng đã chọn, trên màn của admin. Dữ liệu mẫu."),
        },
      ],
    },
    {
      id: "stop",
      label: l("Stopping a timer", "Dừng timer"),
      title: l("Decision 1: stopped does not mean correct.", "Quyết định 1: đã dừng chưa chắc đã đúng."),
      body: [
        l(
          "The first version of the new app looked tidy. Starting another task stopped the old timer and saved it. But a timer that belonged to a past day was saved to today, and nobody was asked.",
          "Bản đầu của app mới trông rất gọn: bấm sang task khác thì timer cũ tự dừng và lưu. Nhưng timer thuộc về một ngày đã qua lại bị lưu vào hôm nay, và không ai được hỏi lại.",
        ),
        l(
          "Now there are two paths. On a normal day, Stop saves at once, says how much went to which task, and offers Undo. If the timer started on an earlier day, or would push the day past eight hours, the app asks you to check first. The timer keeps running until you save.",
          "Giờ có hai đường. Ngày bình thường, bấm Stop là lưu ngay, báo đã lưu bao nhiêu vào task nào và có nút Undo. Nếu timer chạy từ hôm trước, hoặc sẽ làm tổng ngày vượt tám giờ, app hỏi lại trước. Timer vẫn chạy cho đến khi bạn lưu.",
        ),
        l(
          "The cost: switching tasks now brings up one more question. I accepted it because a wrong entry travels on into reports and invoices.",
          "Cái giá: đổi task giờ có thêm một câu hỏi. Mình chấp nhận, vì một dòng giờ sai sẽ đi tiếp vào báo cáo và hóa đơn.",
        ),
      ],
      figures: [
        {
          video: `${pictures}/timer.mp4`,
          image: `${pictures}/timer.webp`,
          ratio: 4 / 3,
          alt: l(
            "A yellow bar shows a timer running since yesterday. The employee opens Review time, changes the end time from 23:59 to 17:30 and saves 1 hour 50 minutes to the right day.",
            "Thanh màu vàng báo timer chạy từ hôm qua. Nhân viên mở Review time, sửa giờ kết thúc từ 23:59 thành 17:30 rồi lưu 1 giờ 50 phút vào đúng ngày.",
          ),
          caption: l("A timer left on overnight: check the times first, then save. In the app, 1d means an 8-hour working day. Sample data.", "Timer để quên qua đêm: xem lại giờ rồi mới lưu. Trong app, 1d là một ngày làm việc 8 giờ. Dữ liệu mẫu."),
        },
        {
          image: `${pictures}/laptop-report.webp`,
          ratio: 4 / 3,
          alt: l(
            "A laptop up close with the Team report: total time, billable share and billable amount, then time per project.",
            "Cận cảnh laptop mở Team report: tổng giờ, tỷ lệ giờ tính phí và số tiền, bên dưới là giờ theo từng dự án.",
          ),
          caption: l("Where the hours end up: in the team report they become an amount to bill. Sample data.", "Nơi các giờ đã ghi đi tới: trong báo cáo nhóm, chúng thành số tiền tính cho khách. Dữ liệu mẫu."),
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
          "HR opens a profile after a few days away and has to remember: am I waiting for them, or are they waiting for me? The first version showed every button all the time, even those that made no sense yet. One of them, Accept, could move a person two rounds ahead.",
          "HR mở một hồ sơ sau vài ngày và phải nhớ lại: mình đang chờ họ, hay họ đang chờ mình? Bản đầu hiện mọi nút mọi lúc, kể cả những nút chưa hợp lý. Trong đó, nút Accept có thể đưa một người nhảy qua hai vòng.",
        ),
        l(
          "Now each profile opens with a short note on where things stand, and only the actions that fit. Yellow means the hiring team has to act. Blue means the candidate does. The list repeats the same status, so you can find who needs you without opening anyone.",
          "Giờ mỗi hồ sơ mở đầu bằng một dòng nói rõ tình hình, và chỉ có những nút hợp lúc đó. Màu vàng là đội tuyển dụng cần làm. Màu xanh dương là đang chờ ứng viên. Danh sách cũng ghi trạng thái đó, nên không cần mở từng người mới biết ai đang cần bạn.",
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
          { label: l("Test handed in", "Đã nộp bài test"), before: "Grade assessment", after: "Mark passed" },
          { label: l("Invited, no reply", "Đã mời, chưa trả lời"), before: "Waiting for them to pick a time", after: "Change times" },
          { label: l("Asked to move it", "Xin đổi giờ"), before: "They asked for a different time.", after: "Offer new times" },
          { label: l("Interview over", "Đã phỏng vấn xong"), before: "The interview is done. Decide if they pass this stage.", after: "Evaluate" },
        ],
      },
      figures: [
        {
          early: true,
          video: `${pictures}/step.mp4`,
          image: `${pictures}/step.webp`,
          ratio: 4 / 3,
          alt: l(
            "HR reads Khoa Pham’s test answers and marks them passed; the next step changes to Evaluate. Maya Tran’s profile then shows a blue box: waiting for them to pick a time.",
            "HR đọc bài test của Khoa Pham và bấm Mark passed; bước tiếp theo đổi thành Evaluate. Hồ sơ của Maya Tran hiện khung màu xanh dương: đang chờ chọn giờ.",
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
          "Between sending an offer and hearing yes there is a wait. In the first version, passing the final decision led straight to confirming the hire. The clue was small: the Offer column always showed zero.",
          "Giữa lúc gửi offer và lúc nhận được câu trả lời là một khoảng chờ. Ở bản đầu, qua vòng quyết định cuối là sang thẳng bước xác nhận tuyển. Dấu hiệu lộ ra rất nhỏ: cột Offer lúc nào cũng bằng 0.",
        ),
        l(
          "Now HR reads the email before it goes, and the dialog says the person stays in this round until the hire is confirmed. After sending, the next step becomes Confirm hire. Only that marks them as hired and sends the welcome email.",
          "Giờ HR đọc trước email rồi mới gửi, và hộp thoại nói rõ người này vẫn ở vòng Offer cho đến khi xác nhận tuyển. Gửi xong, bước tiếp theo đổi thành Confirm hire. Chỉ khi xác nhận, họ mới được ghi là đã tuyển và nhận email chào mừng.",
        ),
        l(
          "The cost: one more confirmation. If the person has already said yes on the phone, “Offer already accepted” goes straight to it.",
          "Cái giá: thêm một lần xác nhận. Nếu ứng viên đã đồng ý qua điện thoại, nút “Offer already accepted” đi thẳng tới bước đó.",
        ),
      ],
      figures: [
        {
          early: true,
          video: `${pictures}/stages.mp4`,
          image: `${pictures}/stages.webp`,
          ratio: 4 / 3,
          alt: l(
            "The Job postings table counts candidates in each stage. For Product Designer, the Offer column shows 1.",
            "Bảng Job postings đếm ứng viên ở từng vòng. Ở tin Product Designer, cột Offer ghi 1.",
          ),
          caption: l("The column that gave it away. Now it counts people who are in the Offer round. Sample data.", "Chính cột này làm lộ ra lỗi. Giờ nó đếm được người đang ở vòng Offer. Dữ liệu mẫu."),
        },
        {
          video: `${pictures}/offer.mp4`,
          image: `${pictures}/offer.webp`,
          ratio: 4 / 3,
          alt: l(
            "HR previews and sends an offer to Khoa Pham, who stays in the Offer round. HR then confirms the hire and the status changes to Hired.",
            "HR xem trước và gửi offer cho Khoa Pham, người này vẫn ở vòng Offer. Sau đó HR xác nhận tuyển và trạng thái đổi thành Hired.",
          ),
          caption: l("Offer, wait, confirm: three separate states. Emails are simulated. Sample data.", "Gửi offer, chờ, xác nhận: ba trạng thái tách biệt. Email chỉ là mô phỏng. Dữ liệu mẫu."),
        },
      ],
      child: true,
    },
    {
      id: "found",
      label: l("Checking", "Kiểm tra"),
      title: l("All three mistakes were in the new app, not the old one.", "Cả ba lỗi đều nằm trong app mới, không phải bản cũ."),
      body: [
        l(
          "They appeared only when the new app was checked against the feature list and each flow was run from start to finish in each role, with help from AI. That is a self-check, not a test with users.",
          "Chúng chỉ lộ ra khi đối chiếu app mới với danh sách chức năng và chạy trọn từng luồng theo từng vai trò, có AI hỗ trợ. Đây là tự kiểm tra, không phải kiểm thử với người dùng.",
        ),
      ],
    },
    {
      id: "system",
      label: "Design system",
      title: l("Two flows, one way of saying where things stand.", "Hai luồng, một cách nói trạng thái."),
      body: [
        l(
          "The timer bar and the candidate’s next step are the same component with the same recipe: the state in words, then the action. Colour supports the words and never replaces them.",
          "Thanh timer và bước tiếp theo của ứng viên là cùng một component với cùng công thức: trạng thái bằng chữ, rồi đến hành động. Màu chỉ hỗ trợ, không thay cho chữ.",
        ),
        l(
          "I adapted a design system based on Ant Design v6 to peopleDesk’s colours and type. Both flows use only what that system already has. When a piece was missing, I changed the design instead of drawing a one-off.",
          "Mình tùy biến bộ design system dựa trên Ant Design v6 theo màu và chữ của peopleDesk. Cả hai luồng chỉ dùng những gì bộ đó có sẵn. Khi thiếu một phần, mình đổi thiết kế thay vì vẽ thêm một kiểu riêng.",
        ),
      ],
    },
    {
      id: "unproven",
      label: l("Result and limits", "Kết quả và giới hạn"),
      title: l("It runs from start to finish. People have not tried it yet.", "App chạy được từ đầu đến cuối. Chưa có ai dùng thử."),
      body: [
        l(
          "Both flows work with sample data: from starting a timer to the report, and from a job post to a confirmed hire. I have no user tests and no numbers from before the redesign, so I can’t say it is faster or easier. Hiring rests on the brief and on other products; I have not interviewed HR staff or candidates.",
          "Cả hai luồng chạy được với dữ liệu mẫu: từ lúc bấm giờ đến báo cáo, và từ tin tuyển dụng đến khi xác nhận tuyển. Mình chưa thử với người dùng và không có số liệu trước khi thiết kế lại, nên chưa thể nói bản này nhanh hơn hay dễ dùng hơn. Phần Hiring dựa trên brief và các sản phẩm khác, mình chưa phỏng vấn HR hay ứng viên.",
        ),
        l(
          "The next step is a test with about five people, each trying two things: fix a forgotten timer, and take a candidate from a test to an offer. I will note whether they finish, which other screens they open and where they get stuck. Five people can show me problems, not percentages.",
          "Bước tiếp theo là cho khoảng năm người thử hai việc: sửa một timer quên tắt, và đưa một ứng viên từ bài test đến offer. Mình sẽ ghi lại họ có làm xong không, phải mở thêm màn nào và kẹt ở đâu. Năm người đủ để thấy lỗi, chưa đủ để nói về tỷ lệ.",
        ),
      ],
    },
  ],
};
