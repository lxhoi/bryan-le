// Case study: peopleDesk. Facts come from CASESTUDY.md and CONTEXT.md in the people-desk repo.
// The app has sample data and no user testing yet, so nothing here may claim a measured result.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/peopledesk";

export const peopledesk: Project = {
  slug: "peopledesk",
  title: "peopleDesk",
  status: l("Working prototype 2026", "Bản chạy thử 2026"),
  summary: l(
    "Redesigning time off in an HR app, so the facts behind a decision sit next to the button that makes it.",
    "Thiết kế lại phần nghỉ phép trong một app nhân sự, để thông tin cần cho quyết định nằm ngay cạnh nút bấm.",
  ),
  art: "steps",
  image: `${pictures}/cover.webp`,
  ratio: 4 / 3,
  meta: [
    { label: l("Product", "Sản phẩm"), value: l("Internal web app for HR and team operations", "Web app nội bộ cho nhân sự và vận hành team") },
    { label: l("This story covers", "Phạm vi bài này"), value: l("One leave request, from asking to approval", "Một đơn nghỉ, từ lúc xin đến lúc được duyệt") },
    { label: l("Status", "Tình trạng"), value: l("Working prototype with sample data", "Bản chạy thử, dùng dữ liệu mẫu") },
    { label: l("Evidence", "Căn cứ"), value: l("Design audit and competitor review, no user testing yet", "Audit thiết kế và xem đối thủ, chưa thử với người dùng") },
  ],
  sections: [
    {
      id: "ten-days",
      label: l("Starting point", "Điểm bắt đầu"),
      title: l("Five kinds of leave, and every one said “10 days”.", "Năm loại nghỉ, loại nào cũng ghi “10 days”."),
      body: [
        l(
          "Ten days granted, used, or left? The previous HR app did not say. On the other side of the request, the screens I audited listed leave as pending, approved or rejected, but showed no button to approve or reject it.",
          "10 ngày được cấp, đã dùng hay còn lại? App nhân sự cũ không nói rõ. Ở phía người duyệt, các màn mình audit có ghi đơn đang chờ, đã duyệt hay bị từ chối, nhưng không thấy nút nào để duyệt hoặc từ chối.",
        ),
        l(
          "The app held leave data without helping anyone decide. In peopleDesk, I followed a single request through the product and put the information and the action in the same place.",
          "App có dữ liệu nghỉ phép nhưng không giúp ai ra quyết định. Với peopleDesk, mình đi theo một đơn nghỉ qua toàn bộ sản phẩm và đưa thông tin về cùng chỗ với hành động.",
        ),
      ],
    },
    {
      id: "audit",
      label: l("Audit", "Audit"),
      title: l("The gaps were between screens.", "Chỗ hở nằm giữa các màn hình."),
      body: [
        l(
          "I audited 91 desktop screens of the previous app and logged 144 product issues: 1 critical, 119 major and 24 minor. Read one at a time, they look like small repairs. Read along the path of a leave request, they show the same break again and again: what you need to know is on one screen, and what you need to do is on another, or missing.",
          "Mình audit 91 màn desktop của app cũ và ghi lại 144 lỗi sản phẩm: 1 nghiêm trọng, 119 lớn và 24 nhỏ. Đọc từng lỗi thì giống những chỗ cần sửa lặt vặt. Đọc theo đường đi của một đơn nghỉ thì thấy cùng một chỗ đứt lặp lại: điều cần biết ở một màn, việc cần làm ở màn khác, hoặc không có.",
        ),
        l(
          "A review of BambooHR, Factorial, Clockify and Workable, from their public material, gave me the rule for the redesign: put the facts a decision needs beside the action.",
          "Khi xem BambooHR, Factorial, Clockify và Workable qua tài liệu công khai, mình rút ra quy tắc cho bản thiết kế lại: đặt thông tin cần cho quyết định ngay cạnh hành động.",
        ),
      ],
      compare: {
        before: l("Previous app", "App cũ"),
        after: "peopleDesk",
        rows: [
          { label: l("Days left", "Số ngày còn lại"), before: l("“10 days” on every type", "Loại nào cũng ghi “10 days”"), after: l("Left, used and pending, on the Overview", "Còn lại, đã dùng, đang chờ, ngay trên Overview") },
          { label: l("Asking", "Xin nghỉ"), before: l("Time off sits inside My Info, with no request button on that screen", "Time off nằm trong My Info, màn đó không có nút xin nghỉ"), after: l("From the Overview, Leave requests, or a day short of hours", "Từ Overview, Leave requests hoặc từ ngày thiếu giờ") },
          { label: l("Deciding", "Duyệt đơn"), before: l("Status only, no approve or reject button found", "Chỉ có trạng thái, không thấy nút duyệt hay từ chối"), after: l("Approve or reject on the Overview, with undo", "Duyệt hoặc từ chối ngay trên Overview, có hoàn tác") },
          { label: l("Who else is off", "Ai cũng nghỉ"), before: l("A separate calendar with names turned sideways", "Lịch riêng, tên người xoay dọc"), after: l("Written on the request", "Ghi ngay trên đơn") },
          { label: l("Half days", "Nghỉ nửa ngày"), before: l("Available", "Có"), after: l("Not built yet", "Chưa làm") },
        ],
      },
    },
    {
      id: "approve",
      label: l("Approving", "Duyệt đơn"),
      title: l("Everything needed to say yes fits on one row.", "Đủ thông tin để duyệt, gói trong một dòng."),
      body: [
        l(
          "A waiting request sits at the top of the Admin’s to-do list on the Overview. The row gives the type of leave, the dates, the number of days and who else is away then. Approve and Reject are on the same row.",
          "Đơn đang chờ nằm đầu danh sách việc trên Overview của Admin. Dòng đó ghi loại nghỉ, ngày nghỉ, số ngày và ai cũng nghỉ trong thời gian ấy. Nút Approve và Reject nằm cùng dòng.",
        ),
        l(
          "One click is quick to get wrong, so each decision can be undone from the message that confirms it. To keep the list honest, I also took out three sample tasks whose buttons only hid the row. Everything left leads to something the app can really do.",
          "Bấm một lần thì cũng dễ bấm nhầm, nên mỗi quyết định đều hoàn tác được ngay trong thông báo xác nhận. Mình cũng bỏ ba việc mẫu mà nút bấm chỉ làm ẩn dòng đi. Những việc còn lại đều dẫn tới thứ app làm được thật.",
        ),
        l(
          "The cost: the Leave requests page has not caught up. There, approval still sits in a row menu, with no undo.",
          "Cái giá: trang Leave requests chưa theo kịp. Ở đó, duyệt đơn vẫn nằm trong menu của dòng và chưa hoàn tác được.",
        ),
      ],
      figure: {
        image: `${pictures}/approve.gif`,
        still: `${pictures}/approve-still.webp`,
        ratio: 1680 / 1140,
        alt: l(
          "The Admin approves An Nguyễn’s leave on the Overview, a message confirms it, and Undo brings the request back.",
          "Admin duyệt đơn nghỉ của An Nguyễn trên Overview, thông báo xác nhận hiện ra, rồi bấm Undo để đưa đơn trở lại.",
        ),
        caption: l("Approve, then undo, without leaving the Overview. Sample data.", "Duyệt rồi hoàn tác, không cần rời Overview. Dữ liệu mẫu."),
      },
    },
    {
      id: "ask",
      label: l("Asking", "Xin nghỉ"),
      title: l("A short day is where the question comes up.", "Ngày thiếu giờ là lúc câu hỏi xuất hiện."),
      body: [
        l(
          "Seven hours logged out of eight leaves two options: log the missing hour, or ask for time off. Time tracking now says how much is missing and links to the request beside it. The form opens with that day already filled in.",
          "Ghi 7 trên 8 giờ thì có hai cách: ghi thêm giờ còn thiếu, hoặc xin nghỉ. Time tracking giờ báo rõ còn thiếu bao nhiêu và đặt link xin nghỉ ngay bên cạnh. Form mở ra với ngày đó đã điền sẵn.",
        ),
        l(
          "This link also exposes a gap. The form only takes whole days, so it cannot match a single missing hour. The previous app did offer half days, and peopleDesk needs them back.",
          "Đường link này cũng làm lộ một chỗ thiếu. Form chỉ nhận nghỉ cả ngày nên không khớp với một giờ còn thiếu. App cũ có nghỉ nửa ngày, và peopleDesk cần đưa phần này trở lại.",
        ),
      ],
      figure: {
        image: `${pictures}/request.gif`,
        still: `${pictures}/request-still.webp`,
        ratio: 1680 / 1140,
        alt: l(
          "From a day that is one hour short, an employee opens the leave form with the date filled in, types a reason and submits it. The request shows as pending.",
          "Từ ngày thiếu một giờ, nhân viên mở form xin nghỉ đã điền sẵn ngày, nhập lý do rồi gửi. Đơn hiện trạng thái đang chờ.",
        ),
        caption: l("From one hour short to a pending request. Sample data.", "Từ một giờ còn thiếu đến đơn đang chờ duyệt. Dữ liệu mẫu."),
      },
    },
    {
      id: "balance",
      label: l("Still open", "Còn bỏ ngỏ"),
      title: l("The balance is clear, but one step too early.", "Số dư đã rõ, nhưng xuất hiện sớm một bước."),
      body: [
        l(
          "“10 days” became “8 of 12 days left”, with the days used and the days waiting for approval underneath. That answers the question this story began with.",
          "“10 days” đã thành “8 of 12 days left”, bên dưới ghi số ngày đã dùng và số ngày đang chờ duyệt. Câu hỏi ở đầu bài đã có lời đáp.",
        ),
        l(
          "It is on the Overview, though, and not in the request form, where people pick their dates. By my own rule, that is the wrong place to stop. Next, the form should show the balance after the request, count working days only, and warn when two requests overlap.",
          "Nhưng số dư đang nằm trên Overview, chưa có trong form xin nghỉ, nơi người ta chọn ngày. Theo đúng quy tắc mình đặt ra thì chưa thể dừng ở đây. Bước tiếp theo, form cần cho thấy số dư sau khi gửi đơn, chỉ tính ngày làm việc và cảnh báo khi hai đơn trùng nhau.",
        ),
      ],
      figure: {
        image: `${pictures}/balance.webp`,
        ratio: 2310 / 860,
        alt: l(
          "Overview cards: a to-do list on the left, and on the right the annual leave balance, 8 of 12 days left, 2 used and 2 pending.",
          "Các thẻ trên Overview: bên trái là danh sách việc cần làm, bên phải là số dư phép năm, còn 8 trên 12 ngày, đã dùng 2 và đang chờ 2.",
        ),
        caption: l("The leave balance on the employee’s Overview. Sample policy and data.", "Số dư phép trên Overview của nhân viên. Chính sách và dữ liệu mẫu."),
      },
    },
    {
      id: "unproven",
      label: l("What I don’t know", "Điều chưa biết"),
      title: l("It works on screen. People have not tried it yet.", "Trên màn hình thì chạy được. Chưa có ai dùng thử."),
      body: [
        l(
          "Both recordings come from the running prototype. The problems come from reviewing screens, not from watching people, and I have no baseline to compare with. So I can’t say this is faster or easier.",
          "Hai đoạn ghi hình đều quay từ bản đang chạy. Các vấn đề được tìm ra khi xem màn hình, không phải khi quan sát người dùng, và mình chưa có số liệu gốc để so sánh. Vì vậy mình chưa thể nói bản này nhanh hơn hay dễ dùng hơn.",
        ),
        l(
          "The first test is small: about five people each send one request and approve one. I will note whether they finish, how often they open another screen to check something, and where they get stuck. If the rule holds, that second number should be close to zero.",
          "Bài thử đầu tiên sẽ nhỏ: khoảng năm người, mỗi người gửi một đơn và duyệt một đơn. Mình sẽ ghi lại họ có làm xong không, phải mở màn khác để kiểm tra bao nhiêu lần và kẹt ở đâu. Nếu quy tắc trên đúng, số lần mở màn khác sẽ gần bằng không.",
        ),
      ],
    },
  ],
};
