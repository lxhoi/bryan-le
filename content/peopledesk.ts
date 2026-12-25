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
    "Redesigning time tracking and adding hiring to an HR app, so it never records more than people actually know.",
    "Thiết kế lại phần ghi giờ và làm mới phần tuyển dụng cho một app nhân sự, để app không ghi nhận nhiều hơn điều người dùng thật sự biết.",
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
          "Hiring has the same trap: an offer that was sent can look like a person who was hired. Both jobs stretch over many days, and both go wrong when software records more than anyone actually knows. This case study is about finding that pattern, first in the old product, then in the first version of the new one, and designing around it.",
          "Tuyển dụng cũng có cái bẫy đó: một offer vừa gửi rất dễ bị ghi thành một người đã tuyển. Cả hai việc đều kéo dài nhiều ngày, và đều sai ở chỗ phần mềm ghi nhận nhiều hơn điều người dùng thật sự biết. Bài này kể cách mình nhận ra điều đó, trước ở bản cũ, rồi ở chính bản đầu của app mới, và thiết kế lại quanh nó.",
        ),
      ],
    },
    {
      id: "problem",
      label: l("Problem", "Vấn đề"),
      title: l("The old screens showed numbers without saying what they stood for.", "Màn hình cũ đưa ra con số nhưng không nói con số đó là gì."),
      body: [
        l(
          "The brief asked for one place for daily HR work, with less manual effort in logging hours, approving leave and hiring. I audited 91 screens of the old peopleDesk and logged 144 product issues. 119 of them were rated major, so severity alone could not tell me where to start.",
          "Brief yêu cầu gom việc nhân sự hằng ngày về một nơi, và giảm thao tác thủ công khi ghi giờ, duyệt nghỉ và tuyển dụng. Mình audit 91 màn của peopleDesk bản cũ và ghi lại 144 lỗi sản phẩm. Có tới 119 lỗi ở mức lớn, nên chỉ nhìn mức độ thì không biết bắt đầu từ đâu.",
        ),
        l(
          "So I grouped them into 18 pain points and looked for causes. In time tracking, the issues below looked unrelated: a button, a filter, a table heading. Side by side they share one cause: the screen never says what a number is based on.",
          "Vì vậy mình gom lại thành 18 nhóm vấn đề và tìm nguyên nhân. Ở phần ghi giờ, các lỗi dưới đây trông không liên quan: một cái nút, một bộ lọc, một tiêu đề bảng. Đặt cạnh nhau thì chúng chung một gốc: màn hình không nói con số dựa vào đâu.",
        ),
      ],
      compare: {
        before: l("Old peopleDesk", "peopleDesk bản cũ"),
        after: l("Now", "Bản mới"),
        rows: [
          {
            label: l("Is it running?", "Timer có đang chạy?"),
            before: l("A pause button on tasks that never started, a tick on every row", "Nút tạm dừng ở cả task chưa bắt đầu, dòng nào cũng có dấu tick"),
            after: l("One bar for the one running timer: how long, which task, since when", "Một thanh cho timer đang chạy: bao lâu, task nào, từ lúc nào"),
          },
          {
            label: l("Which period?", "Đang xem kỳ nào?"),
            before: l("“Weekly” covers all of January, while the rows say September", "“Weekly” chọn cả tháng 1, còn các dòng ghi tháng 9"),
            after: l("The day, its week and both totals on one screen", "Ngày, tuần và hai số tổng trên cùng một màn"),
          },
          {
            label: l("How was it counted?", "Tính thế nào?"),
            before: l("08:30 to 13:00 counts as 4 hours, with no reason given", "08:30 đến 13:00 ghi là 4 giờ, không giải thích"),
            after: l("Reports state the unit: 1d is 8 hours, 1w is 5 days", "Báo cáo ghi rõ đơn vị: 1d là 8 giờ, 1w là 5 ngày"),
          },
        ],
      },
    },
    {
      id: "hiring-gap",
      label: l("Hiring", "Tuyển dụng"),
      title: l("Hiring had no old screens to fix, so I had to choose what mattered first.", "Tuyển dụng không có màn cũ để sửa, nên phải chọn điều gì quan trọng trước."),
      body: [
        l(
          "The old menu had a Hiring item with nothing behind it. The brief listed job posts, candidates, tests and automatic emails. Any of these could have come first. I started from the question they all depend on: which round is this person in, and who has to act?",
          "Menu cũ có mục Hiring nhưng phía sau không có gì. Brief liệt kê đăng tin, quản lý ứng viên, bài test và email tự động. Phần nào cũng có thể làm trước. Mình bắt đầu từ câu hỏi mà cả bốn phần đều cần: người này đang ở vòng nào, và ai phải làm gì tiếp?",
        ),
        l(
          "That choice rests on the brief and a journey map I drew from it, not on interviews with HR or candidates. It is the least proven part of this project.",
          "Lựa chọn này dựa trên brief và journey map mình vẽ từ brief, chưa qua phỏng vấn HR hay ứng viên. Đây là phần ít được kiểm chứng nhất của dự án.",
        ),
      ],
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
        l(
          "Sorting 82 feature cards settled the menu. Time tracking left Performance and joined projects. Skills tests, first a group of their own, moved into Hiring, because for a candidate a test is simply one of the rounds.",
          "Việc xếp 82 thẻ chức năng giúp chốt menu. Ghi giờ rời khỏi Performance để đứng cùng dự án. Bài test ban đầu là một nhóm riêng, sau đó được đưa vào Hiring, vì với ứng viên, bài test chỉ là một trong các vòng.",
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
    },
    {
      id: "stop",
      label: l("Stopping a timer", "Dừng timer"),
      title: l("Decision 1: stopped does not mean correct.", "Quyết định 1: đã dừng chưa chắc đã đúng."),
      body: [
        l(
          "The first version of the new app looked tidy: start another task and the old timer stops and saves itself. It was also how a wrong number got in without anyone seeing it.",
          "Bản đầu của app mới trông rất gọn: bấm sang task khác thì timer cũ tự dừng và lưu. Đó cũng là cách một con số sai lọt vào mà không ai thấy.",
        ),
        l(
          "The app knows when you pressed the button. It does not know when you stopped working. Usually the two are close enough, so a normal Stop still saves at once, with Undo. When they are likely to differ, because the timer started on an earlier day or pushes the day past its eight hours, the app asks for the real times and keeps the timer running until you save.",
          "App biết lúc bạn bấm nút. Nó không biết lúc bạn thật sự nghỉ tay. Ngày bình thường, hai lúc đó đủ gần nhau, nên bấm Stop vẫn lưu ngay và có Undo. Khi chúng dễ lệch nhau, vì timer chạy từ hôm trước hoặc làm ngày vượt quá tám giờ, app hỏi lại giờ thật và giữ timer chạy cho đến khi bạn lưu.",
        ),
      ],
      compare: {
        before: l("First version", "Bản đầu"),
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
            "A yellow bar shows a timer running since yesterday. The employee opens Review time, changes the end time from 23:59 to 17:30 and saves 1 hour 50 minutes to the right day.",
            "Thanh màu vàng báo timer chạy từ hôm qua. Nhân viên mở Review time, sửa giờ kết thúc từ 23:59 thành 17:30 rồi lưu 1 giờ 50 phút vào đúng ngày.",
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
          "HR opens a profile after a few days away and has to work out: am I waiting for them, or are they waiting for me? The first version answered with every button at once. One of them, Accept, opened the evaluation of the next round instead of the current one, so a person could move two rounds ahead.",
          "HR mở một hồ sơ sau vài ngày và phải tự đoán: mình đang chờ họ, hay họ đang chờ mình? Bản đầu trả lời bằng cách hiện mọi nút cùng lúc. Trong đó, nút Accept mở phần đánh giá của vòng kế tiếp thay vì vòng đang xét, nên một người có thể nhảy qua hai vòng.",
        ),
        l(
          "The name of the round is not enough. “Interview” can mean waiting for a reply, finding a new time or deciding whether they pass. So the app works out the situation and says it in a sentence, with only the actions that fit. Yellow means the hiring team has to act, blue means the candidate does, and the list shows the same status.",
          "Chỉ có tên vòng thì chưa đủ. “Interview” có thể là đang chờ trả lời, cần tìm giờ khác, hoặc cần quyết định đạt hay không. Vì vậy app tự xác định tình huống, nói bằng một câu, và chỉ đưa ra những nút hợp lúc đó. Màu vàng là đội tuyển dụng cần làm, màu xanh dương là đang chờ ứng viên, và danh sách cũng ghi trạng thái đó.",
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
          "In the first version, one button marked the person as hired and sent the offer email. The app called them hired before they had read it. What gave it away was small: the Offer column always showed zero, because nobody ever stopped there.",
          "Ở bản đầu, một nút vừa ghi ứng viên là đã tuyển, vừa gửi email offer. App coi họ là người của công ty khi họ còn chưa đọc thư. Dấu hiệu lộ ra rất nhỏ: cột Offer lúc nào cũng bằng 0, vì không ai dừng lại ở đó.",
        ),
        l(
          "Between the offer and the answer there is a real wait, and only the candidate can end it. So it became a round of its own. HR reads the email before it leaves, the person stays in Offer, and only Confirm hire marks them as hired. If they already said yes on the phone, “Offer already accepted” goes straight there.",
          "Giữa lúc gửi offer và lúc có câu trả lời là một khoảng chờ thật, và chỉ ứng viên mới kết thúc được nó. Vì vậy nó thành một vòng riêng. HR đọc email trước khi gửi, ứng viên ở lại vòng Offer, và chỉ nút Confirm hire mới ghi là đã tuyển. Nếu họ đã đồng ý qua điện thoại, nút “Offer already accepted” đi thẳng tới bước đó.",
        ),
      ],
      compare: {
        before: l("First version", "Bản đầu"),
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
          "Stop also claimed the hours were right. Accept also judged the next round. Confirm hire also spoke for the candidate. The old product had numbers nobody could explain. The new one had found three more ways to create them.",
          "Stop khẳng định luôn là giờ đã đúng. Accept đánh giá luôn vòng sau. Confirm hire trả lời thay cả ứng viên. Bản cũ có những con số không ai giải thích được. App mới lại có thêm ba cách để tạo ra chúng.",
        ),
        l(
          "None of this showed on a single screen. It appeared when the new app was checked against the feature list and each flow was run from start to finish in each role, with help from AI. That is a self-check, not a test with users.",
          "Nhìn từng màn thì không thấy lỗi nào. Chúng chỉ lộ ra khi đối chiếu app mới với danh sách chức năng và chạy trọn từng luồng theo từng vai trò, có AI hỗ trợ. Đây là tự kiểm tra, không phải kiểm thử với người dùng.",
        ),
        l(
          "Confirming everything would be the easy fix, and people learn to click past it. Looking across the final flows, the app interrupts only when it is missing a fact or when the result cannot be taken back.",
          "Cách sửa dễ nhất là chỗ nào cũng hỏi lại, nhưng hỏi nhiều thì người ta bấm cho qua. Nhìn lại các luồng cuối cùng, app chỉ chen vào khi nó thiếu một thông tin, hoặc khi kết quả không rút lại được.",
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
      title: l("One component carries the rule across both flows.", "Một component mang nguyên tắc đó qua cả hai luồng."),
      body: [
        l(
          "The timer bar and the candidate’s next step are the same component with the same recipe: the state in words, then the action. Colour supports the words and never replaces them. I adapted a design system based on Ant Design v6 to peopleDesk’s colours and type; when a piece was missing, I changed the design instead of drawing a one-off.",
          "Thanh timer và bước tiếp theo của ứng viên là cùng một component với cùng công thức: trạng thái bằng chữ, rồi đến hành động. Màu chỉ hỗ trợ, không thay cho chữ. Mình tùy biến bộ design system dựa trên Ant Design v6 theo màu và chữ của peopleDesk; khi thiếu một phần, mình đổi thiết kế thay vì vẽ thêm một kiểu riêng.",
        ),
      ],
    },
    {
      id: "unproven",
      label: l("Result and limits", "Kết quả và giới hạn"),
      title: l("It runs from start to finish. Here is what could still prove me wrong.", "App chạy được từ đầu đến cuối. Đây là những điều có thể cho thấy mình sai."),
      body: [
        l(
          "Both flows work with sample data: from starting a timer to the report, and from a job post to a confirmed hire. I have no user tests and no numbers from before the redesign, so I can’t say it is faster or easier.",
          "Cả hai luồng chạy được với dữ liệu mẫu: từ lúc bấm giờ đến báo cáo, và từ tin tuyển dụng đến khi xác nhận tuyển. Mình chưa thử với người dùng và không có số liệu trước khi thiết kế lại, nên chưa thể nói bản này nhanh hơn hay dễ dùng hơn.",
        ),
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
    },
  ],
};
