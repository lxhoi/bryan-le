// Case study: one feature of Zoho CRM, the activity flag in the deals list. Facts come from docs/case-study-co-nhac-viec.md in the lxhoi/zoho repo, with a Mobbin link for every count.
// It is an independent concept with no user testing, so nothing here may claim a measured result.
// Hoi asked for UX only (29/12/2026): keep Zoho's logo and interface as they are on Mobbin. The deals are Zoho's own sample data.

import { zohoShots as shot } from "./screens";
import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/zoho";
const today = l("Zoho CRM today", "Zoho CRM hiện tại");
const concept = l("My redesign", "Bản mình thiết kế lại");

export const zoho: Project = {
  slug: "zoho",
  title: "Zoho CRM",
  status: l("Concept 2026", "Concept 2026"),
  summary: l(
    "A UX redesign of one feature, the activity flag in the deals list, so an open deal with nothing planned no longer looks like a deal that is fine.",
    "Thiết kế lại UX của đúng một tính năng: cờ nhắc việc trong danh sách deal, để deal đang mở mà chưa ai lên việc không còn trông như một deal đang ổn.",
  ),
  art: "bars",
  image: `${pictures}/cover.webp`,
  video: {
    src: `${pictures}/cover.mp4`,
    alt: l(
      "Zoho’s deals list, where Chemel has no flag. The new flags appear, No activity on Chemel is clicked, a task is typed and saved, and the flag becomes Today.",
      "Danh sách deal của Zoho, Chemel không có cờ. Các cờ mới hiện ra, bấm No activity ở Chemel, gõ việc rồi lưu, cờ đổi thành Today.",
    ),
  },
  thumb: { src: `${pictures}/cover.mp4`, poster: `${pictures}/cover.webp` },
  ratio: 4 / 3,
  meta: [
    { icon: "person", label: l("Role", "Vai trò"), value: "UX designer", note: l("Audit, pattern review, interaction, prototype", "Audit, xem pattern, thiết kế tương tác, bản chạy thử") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: l("Web, desktop", "Web, máy tính"), note: l("Zoho’s logo and interface stay as they are", "Giữ nguyên logo và giao diện của Zoho") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: l("Mobbin, web prototype", "Mobbin, bản chạy thử trên web"), note: l("Prototype in HTML, CSS and JavaScript", "Bản chạy thử bằng HTML, CSS và JavaScript") },
    { icon: "people", label: l("Relation to Zoho", "Liên hệ với Zoho"), value: l("Independent concept", "Concept tự làm"), note: l("Not made for, or connected to, Zoho", "Không làm cho Zoho và không liên kết") },
    { icon: "flask", label: l("Status", "Tình trạng"), value: l("Working prototype", "Bản chạy thử"), note: l("Sample data, not tested with users yet", "Dữ liệu mẫu, chưa test với người dùng") },
    {
      icon: "layers", label: l("Scope", "Phạm vi"), value: l("One feature on one screen", "Một tính năng, trên một màn hình"),
      items: [
        { icon: "calendar", text: l("Reading the flag", "Đọc cờ") },
        { icon: "grid", text: l("Finding deals with no activity", "Tìm deal chưa có việc") },
        { icon: "check", text: l("Adding a task from the list", "Thêm việc từ danh sách") },
      ],
    },
  ],
  sections: [
    {
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Same Zoho screen. Now the empty space says something.", "Vẫn màn hình Zoho đó, nhưng giờ chỗ trống biết lên tiếng."),
      body: [
        l("The flag beside a deal’s name shows the date of its task. I kept the logo, layout, colours and wording around it, and changed only how the flag behaves.", "Lá cờ cạnh tên deal cho biết ngày của việc cần làm. Mình giữ nguyên logo, bố cục, màu sắc và mọi thứ xung quanh, chỉ thay đổi cách lá cờ hoạt động."),
      ],
      highlights: {
        before: today,
        after: concept,
        items: [
          {
            to: "up-gap",
            title: l("See which open deals have nothing planned", "Thấy ngay deal nào đang mở mà chưa có việc"),
            before: { ...shot.before, say: l("Chemel, $70,000, is two days past its closing date. No flag, no hint.", "Chemel, $70.000, đã quá hạn chốt hai ngày. Không có cờ, cũng không có dấu hiệu gì.") },
            after: { ...shot.after, say: l("“No activity”, in the same place as every other flag.", "“No activity”, nằm đúng chỗ của những lá cờ khác.") },
          },
          {
            to: "up-closed",
            title: l("Red only where there is still something to win", "Màu đỏ chỉ còn ở deal chưa chốt"),
            before: { ...shot["before-closed"], say: l("Three of the five flags are on deals already won.", "Ba trong năm lá cờ nằm ở deal đã thắng.") },
            after: { ...shot["after-closed"], say: l("The dates stay, the alarm colours go.", "Vẫn còn ngày, nhưng thôi báo động.") },
          },
          {
            to: "up-add",
            title: l("Fill the gap without leaving the list", "Lên việc luôn mà không phải rời danh sách"),
            before: { ...shot["task-before"], say: l("A separate page with ten fields. You find the record again yourself.", "Một trang riêng, mười trường. Bạn phải tự tìm lại khách hàng.") },
            after: { ...shot.add, say: l("Two fields. The deal is already filled in.", "Hai trường. Deal đã được điền sẵn.") },
          },
        ],
      },
      source: l("Zoho CRM screens are from Mobbin, viewed December 29, 2026. The redesign is drawn on the same screen, so everything outside the flags, the new tab and the task box is Zoho’s own.", "Màn hình Zoho CRM lấy từ Mobbin, xem ngày 29/12/2026. Bản mới dựng ngay trên màn hình đó, nên ngoài lá cờ, tab mới và khung thêm việc thì mọi thứ đều là của Zoho."),
    },
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("Five flags. Three of them on deals already won.", "Năm lá cờ, ba lá nằm ở deal đã thắng."),
      body: [
        l("Zoho’s sample list has 14 deals, six of them still open. Four of those six have no flag: $160,000 with nothing planned on the deal, and the screen doesn’t mention it. Meanwhile the red and orange point mostly at finished deals.", "Danh sách mẫu của Zoho có 14 deal, sáu deal còn mở. Bốn trong sáu deal đó không có cờ: tổng cộng $160.000 mà chưa có việc nào gắn với deal, và màn hình không nhắc gì. Trong khi đó, màu đỏ và cam phần lớn lại chỉ vào những deal đã xong."),
        l("So the redesign follows one rule: an open deal always shows a flag, even when what it has to say is that nothing is planned.", "Vì vậy bản thiết kế lại đi theo một nguyên tắc: deal đang mở thì luôn có cờ, kể cả khi điều cần nói là chưa có việc nào."),
      ],
      facts: true,
      source: l("Counted on Zoho CRM’s deals list on Mobbin. This is Zoho’s sample data, so it shows what the screen can hide, not how often it happens.", "Đếm trên danh sách deal của Zoho CRM ở Mobbin. Đây là dữ liệu mẫu của Zoho, nên nó cho thấy màn hình có thể giấu điều gì, chứ không cho biết chuyện này hay xảy ra tới đâu."),
    },
    {
      id: "scope",
      label: l("Scope", "Phạm vi"),
      title: l("One flag, one screen, UX only.", "Một lá cờ, một màn hình, chỉ làm UX."),
      body: [
        l("Everything I noticed but didn’t touch is listed too, so it is clear where this work stops.", "Những điều mình thấy nhưng không đụng tới cũng ghi ra đây, để rõ bài này dừng ở đâu."),
      ],
      groups: [
        { title: l("In scope", "Trong phạm vi"), moved: true, items: [l("When the flag appears and what it says", "Khi nào cờ xuất hiện và cờ nói gì"), l("A tab for open deals with no activity", "Tab riêng cho deal đang mở chưa có việc"), l("Adding a task from the flag", "Thêm việc ngay từ lá cờ")] },
        { title: l("Kept as it is", "Giữ nguyên"), items: [l("Logo, menu, top bar, colours, icons", "Logo, menu, thanh trên cùng, màu, icon"), l("Table columns, row order, filters", "Cột, thứ tự dòng, bộ lọc"), l("What green, orange and red mean on an open deal", "Ý nghĩa của xanh lá, cam và đỏ ở deal đang mở")] },
        { title: l("Out of scope", "Ngoài phạm vi"), items: [l("Workqueue, Home, the board and the deal page", "Workqueue, Home, board và trang chi tiết deal"), l("The Create Deal form", "Form Create Deal"), l("Mobile", "Bản di động")] },
        { title: l("Noticed, left open", "Đã thấy, chưa xử lý"), items: [l("Closing dates that have passed look like any other date", "Hạn chốt đã qua trông vẫn như ngày bình thường"), l("Truhlar’s task is due a day after the deal should close, and its flag is still green", "Việc của Truhlar hẹn sau hạn chốt một ngày, mà cờ vẫn xanh")] },
      ],
      child: true,
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("No flag can mean “all fine” or “forgotten”.", "Không có cờ nghĩa là đang ổn, hay là đã bị quên?"),
      body: [
        l("I compared four parts of Zoho CRM before choosing. The flag won because it hides the thing a salesperson most needs to know, on a screen made for scanning, and because it can be fixed without touching the look.", "Trước khi chọn, mình so bốn phần của Zoho CRM. Lá cờ được chọn vì nó giấu đúng điều người bán hàng cần biết nhất, lại nằm ở màn hình dùng để lướt nhanh, và sửa được mà không cần đụng tới giao diện."),
      ],
      compare: {
        before: l("What the screen shows", "Màn hình cho thấy gì"),
        after: l("Why I chose it, or not", "Vì sao chọn, hoặc không"),
        rows: [
          { label: l("Flags in the deals list", "Cờ ở danh sách deal"), before: l("4 of 6 open deals have no flag, 3 of 5 flags are on won deals", "4 trên 6 deal đang mở không có cờ, 3 trên 5 cờ nằm ở deal đã thắng"), after: l("Chosen. The gap is invisible, so nobody knows to look for it", "Chọn. Chỗ thiếu không nhìn thấy được, nên chẳng ai biết mà đi tìm") },
          { label: "Workqueue", before: l("8 tasks, no deal amount, record names cut off", "8 việc, không có giá trị deal, tên khách bị cắt"), after: l("Not chosen. It lists tasks that exist; my problem is the ones that don’t", "Không chọn. Màn này liệt kê việc đã có, còn vấn đề mình thấy là việc chưa có") },
          { label: "Create Deal", before: l("16 fields, Next Step is optional and has no date", "16 trường, Next Step không bắt buộc và không có ngày"), after: l("Not chosen. It helps only new deals, not the ones already in the list", "Không chọn. Chỉ giúp được deal mới, không giúp deal đang nằm trong danh sách") },
          { label: l("Contact page", "Trang contact"), before: l("18 related lists, 2 with a count", "18 related list, 2 mục có số đếm"), after: l("Not chosen. Slow to scan, but it doesn’t hide a deal", "Không chọn. Khó lướt, nhưng không làm sót deal") },
        ],
      },
      source: l("Heuristic audit of Zoho CRM screens on Mobbin. The effect on salespeople is a hypothesis, and Zoho’s layout can be customised.", "Audit theo heuristic trên màn hình Zoho CRM ở Mobbin. Ảnh hưởng tới người bán hàng mới là giả thuyết, và layout của Zoho có thể tùy chỉnh."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Others do warn you. Few say what is missing.", "App khác có cảnh báo, nhưng ít nơi nói rõ đang thiếu gì."),
      body: [
        l("My first diagnosis was wrong. I thought Zoho had no place for today’s work, then found Workqueue, already filtered to “Today & Overdue”. The list of tasks was there all along. What it can’t show is a task nobody created.", "Chẩn đoán đầu tiên của mình bị sai. Mình tưởng Zoho thiếu chỗ xem việc hôm nay, xem tiếp mới thấy Workqueue, lọc sẵn “Today & Overdue”. Danh sách việc vẫn luôn ở đó. Thứ nó không thể cho thấy là việc mà chưa ai tạo."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What I changed", "Đổi gì trong thiết kế"),
        rows: [
          { label: "Pipedrive", before: l("A yellow triangle on the deal, but it doesn’t say what is wrong", "Có tam giác vàng trên deal, nhưng không nói thiếu gì"), after: l("Words instead of an icon", "Dùng chữ thay vì icon") },
          { label: "HubSpot", before: l("“No activity scheduled”, in plain words", "Ghi hẳn “No activity scheduled”"), after: l("“No activity”, and you can click it", "“No activity”, và bấm vào được") },
          { label: l("Zoho itself", "Chính Zoho"), before: l("An Activities filter exists, for people who already suspect a gap", "Có bộ lọc Activities, dành cho người đã nghi là thiếu"), after: l("The gap shows by itself, no filter needed", "Chỗ thiếu tự hiện ra, không cần lọc") },
        ],
      },
      source: l("Pipedrive, HubSpot and Zoho CRM, from screenshots on Mobbin. I haven’t seen Zoho’s Activities filter opened, so its options are not verified.", "Pipedrive, HubSpot và Zoho CRM, xem qua ảnh chụp trên Mobbin. Mình chưa thấy ảnh bộ lọc Activities của Zoho lúc mở ra, nên các lựa chọn bên trong cần kiểm chứng."),
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("I redesigned the whole app first. Then I put it aside.", "Ban đầu mình vẽ lại cả app, rồi bỏ."),
      body: [
        l("The first concept had a new Today page, a new menu and a new look. It answered the question, but it also asked every Zoho user to learn a new product, and with so much changed at once you couldn’t tell which part helped.", "Concept đầu tiên có trang Today mới, menu mới, giao diện mới. Nó trả lời được câu hỏi, nhưng lại bắt người đang dùng Zoho học lại gần như một app khác. Mà đổi nhiều thứ cùng lúc thì cũng không biết phần nào thật sự có ích."),
        l("So I went back to Zoho’s own screen and asked what the smallest change could be. The answer was already there: the flag, which only needed to speak in one more case.", "Vì vậy mình quay lại màn hình của Zoho và tự hỏi thay đổi nhỏ nhất có thể là gì. Câu trả lời có sẵn ở đó: lá cờ, chỉ cần nó lên tiếng thêm trong một trường hợp nữa."),
      ],
      figures: [
        {
          pair: [
            { ...shot.today, label: l("Dropped: a new page, a new look", "Đã bỏ: trang mới, giao diện mới") },
            { ...shot.after, label: l("Chosen: Zoho’s list, with a flag that speaks up", "Đã chọn: danh sách của Zoho, với lá cờ biết lên tiếng") },
          ],
          caption: l("What is lost: the dropped version also sorted deals by urgency and added up the money at risk. This one doesn’t.", "Cái giá: bản đã bỏ còn xếp deal theo mức gấp và cộng số tiền đang chờ. Bản này thì không."),
        },
      ],
    },
    {
      id: "system",
      label: l("Interface rules", "Nguyên tắc giao diện"),
      title: l("Nothing new to learn: every part already exists in Zoho.", "Không có gì mới để học: phần nào cũng đã có trong Zoho."),
      body: [
        l("There is no new design system here. Each addition borrows a shape, colour or message that Zoho already uses.", "Bài này không có design system mới. Mỗi phần thêm vào đều mượn hình dạng, màu hoặc kiểu thông báo Zoho đang dùng."),
      ],
      compare: {
        before: l("Borrowed from Zoho", "Mượn từ Zoho"),
        after: l("Why", "Vì sao"),
        rows: [
          { label: "No activity", before: l("The flag’s shape, in the indigo of Zoho’s buttons", "Hình lá cờ, màu chàm của nút trong Zoho"), after: l("Red and orange already mean late and today. Nothing is late here, there is just something to add", "Đỏ và cam đã có nghĩa là trễ và hôm nay. Ở đây chưa có gì trễ, chỉ là còn thiếu một việc") },
          { label: l("Flag on a closed deal", "Cờ ở deal đã đóng"), before: l("The same flag, in grey", "Vẫn lá cờ đó, chuyển sang xám"), after: l("The task still exists, but it no longer decides a sale", "Việc vẫn còn, nhưng không còn quyết định deal thắng hay thua") },
          { label: l("The second tab", "Tab thứ hai"), before: l("The All Deals tab", "Tab All Deals"), after: l("All Deals is a view too, so a second view sits naturally beside it", "All Deals cũng là một view, nên view thứ hai đứng cạnh là hợp lý") },
          { label: l("The task box", "Khung thêm việc"), before: l("The Sort box, form fields and the green success message", "Khung Sort, ô nhập liệu và thông báo thành công màu xanh"), after: l("It opens beside what you clicked, like Sort does", "Mở ra ngay cạnh chỗ bạn bấm, giống như Sort") },
        ],
      },
      source: l("Shapes and colours sampled from Zoho CRM screens on Mobbin. New words are set in Figtree, the closest free typeface I found to Zoho’s.", "Hình dạng và màu lấy mẫu từ màn hình Zoho CRM trên Mobbin. Phần chữ mới dùng Figtree, font miễn phí gần với chữ của Zoho nhất mà mình tìm được."),
    },
    {
      id: "solution",
      label: l("Design solution", "Giải pháp thiết kế"),
      title: l("Three decisions about one flag.", "Ba quyết định quanh một lá cờ."),
      body: [
        l("In the pairs, the dashed box marks the problem and the gold box marks the answer.", "Trong mỗi cặp ảnh, khung nét đứt là chỗ có vấn đề, khung vàng là câu trả lời ở bản mới."),
      ],
    },
    {
      id: "gap",
      label: l("Reading the list", "Đọc danh sách"),
      title: l("Decision 1: an open deal with no activity says so.", "Quyết định 1: deal đang mở mà chưa có việc thì phải nói ra."),
      body: [
        l("Closed deals with no task stay empty, as before. Now an empty space can only mean one thing: the deal is closed and has no task left.", "Deal đã đóng mà không có việc thì vẫn để trống như cũ. Nhờ vậy, chỗ trống giờ chỉ còn một nghĩa: deal đã đóng và không còn việc."),
      ],
      figures: [
        {
          id: "up-gap",
          pair: [
            { ...shot.before, label: today, tone: "old", say: l("Four open deals look the same as finished ones.", "Bốn deal đang mở trông không khác gì deal đã xong.") },
            { ...shot.after, label: concept, tone: "new", say: l("All six open deals have a flag.", "Cả sáu deal đang mở đều có cờ.") },
          ],
          decision: {
            problem: l("The flag appears only when a task exists, so a missing task can’t be seen.", "Cờ chỉ hiện khi đã có việc, nên thiếu việc thì không ai thấy."),
            choice: l("A “No activity” flag on open deals, in the same column.", "Thêm cờ “No activity” cho deal đang mở, ở cùng một cột."),
            dropped: l("A warning icon like Pipedrive’s. You would have to guess what it warns about.", "Icon cảnh báo như Pipedrive. Bạn sẽ phải đoán nó cảnh báo điều gì."),
            cost: l("The list gets busier. If most deals have no activity, the flag is everywhere and loses its force.", "Danh sách rậm hơn. Nếu phần lớn deal đều chưa có việc thì cờ hiện khắp nơi và mất tác dụng."),
          },
        },
        {
          ...shot.gap,
          title: l("When the list is long, open the tab", "Danh sách dài thì mở tab"),
          caption: l("The tab keeps only the four open deals with no activity, and its number goes down as you fill them.", "Tab chỉ giữ lại bốn deal đang mở chưa có việc, và con số giảm dần khi bạn lên việc cho từng deal."),
        },
      ],
      source: l("First picture from Mobbin, the others from the prototype.", "Ảnh đầu lấy từ Mobbin, các ảnh sau chụp từ bản chạy thử."),
      child: true,
    },
    {
      id: "closed",
      label: l("Reading the colours", "Đọc màu"),
      title: l("Decision 2: closed deals stop raising the alarm.", "Quyết định 2: deal đã đóng thì thôi báo động."),
      body: [
        l("In the current list, only one of the four red and orange flags is on an open deal: Benton, $250,000. It looks exactly like Printing Dimensions, which was won.", "Ở danh sách hiện tại, trong bốn lá cờ đỏ và cam chỉ có một lá thuộc deal đang mở: Benton, $250.000. Lá cờ đó trông y hệt cờ của Printing Dimensions, một deal đã thắng."),
      ],
      figures: [
        {
          id: "up-closed",
          pair: [
            { ...shot["before-closed"], label: today, tone: "old", say: l("Orange and red on three won deals.", "Cam và đỏ ở ba deal đã thắng.") },
            { ...shot["after-closed"], label: concept, tone: "new", say: l("Grey there, so Benton is the only red flag left.", "Chuyển sang xám, nên cả danh sách chỉ còn cờ đỏ của Benton.") },
          ],
          decision: {
            problem: l("The same red means “you may lose this” and “there is some paperwork left”.", "Cùng một màu đỏ mà vừa là “có thể mất deal này” vừa là “còn chút việc cần dọn”."),
            choice: l("Grey on closed deals. The date stays.", "Dùng màu xám cho deal đã đóng, vẫn giữ ngày."),
            dropped: l("Removing the flag. The task still exists, and hiding it repeats the problem I am fixing.", "Bỏ hẳn cờ. Việc vẫn còn đó, giấu đi thì lại lặp đúng vấn đề mình đang sửa."),
            cost: l("A late task on a won deal, such as an invoice, is easier to miss. Teams that do a lot after the sale may want the colour back.", "Việc trễ ở deal đã thắng, ví dụ gửi hóa đơn, sẽ dễ bị sót hơn. Đội có nhiều việc sau bán hàng có thể muốn giữ màu."),
          },
        },
      ],
      source: l("First picture from Mobbin, second from the prototype.", "Ảnh đầu lấy từ Mobbin, ảnh sau chụp từ bản chạy thử."),
      child: true,
    },
    {
      id: "add",
      label: l("Filling the gap", "Lấp chỗ trống"),
      title: l("Decision 3: the flag that points out the gap also fills it.", "Quyết định 3: cờ chỉ ra chỗ thiếu thì cũng là chỗ để bổ sung."),
      body: [
        l("Seeing the gap is not enough if fixing it means leaving the list. Clicking “No activity” opens a small box, already tied to that deal.", "Thấy chỗ thiếu thôi thì chưa đủ, nếu muốn sửa lại phải rời danh sách. Bấm vào “No activity” sẽ mở một khung nhỏ, đã gắn sẵn với deal đó."),
      ],
      figures: [
        {
          id: "up-add",
          pair: [
            { ...shot["task-before"], label: today, tone: "old", say: l("Create Task: ten fields, and you pick the record yourself.", "Create Task: mười trường, và bạn tự chọn khách hàng.") },
            { ...shot.add, label: concept, tone: "new", say: l("What to do, and by when.", "Làm gì, và khi nào.") },
          ],
          decision: {
            problem: l("On the Create Task page, the link to a customer is empty and has to be looked up.", "Ở trang Create Task, phần gắn với khách hàng để trống và phải đi tìm."),
            choice: l("A box with Subject and Due Date. The rest keeps Zoho’s defaults.", "Một khung có Subject và Due Date. Phần còn lại theo mặc định của Zoho."),
            dropped: l("Opening the full form from the flag. Most of its fields aren’t needed to plan one step.", "Mở cả form đầy đủ từ lá cờ. Phần lớn các trường đó không cần khi chỉ lên một việc."),
            cost: l("No priority or reminder here, and only tasks, not calls or meetings. Some people may type anything just to clear the flag.", "Ở đây không có priority hay reminder, và chỉ tạo được task, chưa có call hay meeting. Cũng có người sẽ gõ cho có để cờ biến mất."),
          },
        },
        {
          ...shot.saved,
          title: l("After saving, you are still in the list", "Lưu xong, bạn vẫn ở trong danh sách"),
          caption: l("Chemel now has a Today flag and the tab goes from 4 to 3. The task text is an example I wrote.", "Chemel giờ có cờ Today, còn số trên tab từ 4 xuống 3. Nội dung việc là ví dụ mình tự viết."),
        },
      ],
      source: l("Zoho screen from Mobbin. Zoho may have a shorter way to add a task that Mobbin doesn’t show.", "Màn hình Zoho lấy từ Mobbin. Có thể Zoho có cách thêm việc ngắn hơn mà Mobbin không có ảnh."),
      child: true,
    },
    {
      id: "reflection",
      label: l("Results and lessons", "Kết quả và bài học"),
      title: l("The gap is visible now. Whether people act on it is not known yet.", "Chỗ thiếu đã nhìn thấy được. Người dùng có làm gì với nó không thì chưa biết."),
      body: [
        l("Next, I would show both lists to five people who sell with a CRM and ask one thing: which deal would you work on first, and why? I would time the answer and count how many mention a deal with no activity.", "Bước tiếp theo, mình muốn đưa cả hai danh sách cho năm người đang bán hàng bằng CRM và hỏi một câu: bạn sẽ xử lý deal nào trước, vì sao? Mình sẽ đo thời gian trả lời và đếm xem bao nhiêu người nhắc tới deal chưa có việc."),
      ],
      compare: {
        before: today,
        after: concept,
        rows: [
          { label: l("Open deals with a flag", "Deal đang mở có cờ"), before: l("2 of 6", "2 trên 6"), after: l("6 of 6", "6 trên 6") },
          { label: l("Red or orange flags on closed deals", "Cờ đỏ hoặc cam ở deal đã đóng"), before: "3", after: "0" },
          { label: l("Fields shown when adding a task", "Số trường khi thêm việc"), before: "10", after: "2" },
        ],
      },
      groups: [
        { title: l("Delivered", "Đã hoàn thành"), items: [l("Audit of four parts of Zoho CRM", "Audit bốn phần của Zoho CRM"), l("Rules for five kinds of flag", "Quy tắc cho năm loại cờ"), l("A prototype on Zoho’s own screen, usable by keyboard", "Bản chạy thử trên chính màn hình Zoho, dùng được bằng bàn phím")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("Not tested with salespeople, or with hundreds of deals", "Chưa test với người bán hàng, cũng chưa thử với hàng trăm deal"), l("A task saved on the account doesn’t count. King may have two, but the names are cut off in the screenshot", "Việc gắn ở account thì chưa được tính. King có thể đang có hai việc như vậy, nhưng tên trong ảnh bị cắt nên mình chưa chắc"), l("What Zoho does today when you click a flag is not verified", "Chưa kiểm chứng được hiện nay bấm vào cờ của Zoho thì có gì")] },
        { title: l("Lessons", "Bài học rút ra"), items: [l("Look at what a screen leaves out, not only at what it shows", "Xem cả thứ màn hình không nói, đừng chỉ xem thứ nó đang hiện"), l("Try the smallest change inside the current product before drawing a new one", "Thử thay đổi nhỏ nhất trong sản phẩm hiện có trước khi vẽ cái mới")] },
      ],
      source: l("The table counts what is on the screens; it is not a result from users. The Zoho CRM name, logo and interface, and the other products named here, belong to their owners. Zoho screens are from Mobbin, used for comment.", "Bảng trên là số đếm trên màn hình, không phải kết quả với người dùng. Tên, logo và giao diện Zoho CRM cùng các sản phẩm được nhắc tới thuộc về chủ sở hữu tương ứng. Ảnh màn hình Zoho lấy từ Mobbin, dùng để bình luận."),
    },
  ],
};
