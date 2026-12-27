// Case study: Splitwise redesign. Facts come from docs/ in the lxhoi/splitwise repo.
// It is an independent concept with sample data and no user testing, so nothing here may claim a measured result.
// Screens of the current Splitwise come from Mobbin and belong to Splitwise, Inc. They are shown for commentary, unedited.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/splitwise";
const phone = 1206 / 2622;
const old = 1179 / 2676;
const before = l("Before: Splitwise 25.10.1", "Trước: Splitwise 25.10.1");
const after = l("After: my prototype", "Sau: bản chạy thử của mình");

export const splitwise: Project = {
  slug: "splitwise",
  title: "Splitwise",
  status: l("Concept 2026", "Concept 2026"),
  summary: l(
    "A redesign concept for an app that splits costs with friends, so every balance can show how it was worked out.",
    "Concept thiết kế lại app chia tiền với bạn bè, để số dư nào cũng cho thấy nó được tính ra sao.",
  ),
  art: "curve",
  image: `${pictures}/cover.webp`,
  video: {
    src: `${pictures}/cover.mp4`,
    alt: l(
      "Pieces of the prototype in turn: a balance of $95 with one step per expense, a $48 dinner whose shares change when Linh is left out, the same debts as three or six payments, and a suitcase in four pieces that closes once $95 is recorded.",
      "Lần lượt từng phần của bản chạy thử: số dư $95 với mỗi khoản chi một bậc, bữa tối $48 đổi phần từng người khi bỏ Linh ra, cùng các khoản nợ dưới dạng ba hoặc sáu lần trả, và chiếc vali bị cắt làm bốn khép lại khi ghi khoản trả $95.",
    ),
  },
  gif: `${pictures}/cover.gif`,
  ratio: 4 / 3,
  meta: [
    { icon: "person", label: l("Role", "Vai trò"), value: l("Designer, solo", "Người thiết kế, tự làm"), note: l("Audit, competitor review, flows, screens, prototype direction", "Audit, xem đối thủ, user flow, thiết kế màn, định hướng bản chạy thử") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: "Figma, SwiftUI", note: l("Claude for drafts, illustrations and the prototype’s code", "Claude để phác thảo, vẽ hình minh hoạ và viết code bản chạy thử") },
    { icon: "talk", label: l("Brief", "Đề bài"), value: l("A four-week design course", "Khoá học thiết kế bốn tuần"), note: l("The app and the problem are my choice", "App và vấn đề do mình chọn") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: "iOS", note: l("Name, icon and colours stay Splitwise’s", "Giữ tên, icon và màu của Splitwise") },
    { icon: "people", label: l("Relation to Splitwise", "Liên hệ với Splitwise"), value: l("Independent concept", "Concept tự làm"), note: l("Not made for, or connected to, Splitwise, Inc.", "Không làm cho Splitwise, Inc. và không liên kết") },
    { icon: "flask", label: l("Status", "Tình trạng"), value: l("Working prototype", "Bản chạy thử"), note: l("Sample data, not tested with users yet", "Dữ liệu mẫu, chưa thử với người dùng") },
    {
      icon: "layers", label: l("Scope", "Phạm vi"), value: l("Three things people do with shared costs", "Ba việc người dùng làm với tiền chung"),
      items: [
        { icon: "layers", text: l("Reading a balance", "Xem số dư") },
        { icon: "people", text: l("Settling up", "Thanh toán") },
        { icon: "grid", text: l("Adding an expense", "Thêm khoản chi") },
      ],
    },
  ],
  sections: [
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("The app says $148. The screen adds up to $90.", "App nói $148. Cộng cả màn hình chỉ ra $90."),
      body: [
        l("A Splitwise group screen reads “Sam L. owes you $148.00”. Add up every line listed for November and you get $90.", "Một màn hình nhóm của Splitwise ghi “Sam L. owes you $148.00”. Cộng mọi dòng của tháng 11 bên dưới thì ra $90."),
        l("The app is right. The other $58 comes from earlier months, further down. Nothing on the screen says so, and anyone who checks the sum will suspect a mistake. This concept follows one rule: any amount of money must open into the sum behind it, at the moment someone needs to trust it.", "App không sai. $58 còn lại đến từ những tháng trước, nằm phía dưới. Nhưng màn hình không nói điều đó, nên ai tự cộng sẽ nghĩ app tính nhầm. Bản thiết kế này theo một nguyên tắc: con số nào về tiền cũng phải mở ra được phép tính tạo nên nó, đúng lúc người dùng cần tin nó."),
      ],
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("The number lives in one place, the reason in another.", "Con số nằm một nơi, lý do nằm nơi khác."),
      body: [
        l("Splitwise replaces the awkward talk about who owes what. That only works if both sides believe the number. One person covered the hotel and wants the money back; the other is asked to pay and wants to know why.", "Splitwise thay cho cuộc nói chuyện khó xử về việc ai nợ ai. Điều đó chỉ đúng khi cả hai bên cùng tin con số. Người này đã trả tiền khách sạn và muốn nhận lại; người kia được yêu cầu trả và muốn biết vì sao."),
        l("I audited 65 flows of the iOS app from screenshots, 170 different screens, and logged 11 issues. Four of the major ones share a cause: the app calculates correctly but keeps the working somewhere else.", "Mình audit 65 flow của app iOS qua ảnh chụp, gồm 170 màn khác nhau, và ghi lại 11 vấn đề. Bốn vấn đề mức lớn có chung một gốc: app tính đúng, nhưng để phép tính ở nơi khác."),
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Where the answer is", "Câu trả lời nằm ở đâu"),
        rows: [
          { label: l("Why do I owe this?", "Vì sao mình nợ số này?"), before: l("A total, with no period or sum", "Một con số, không ghi khoảng thời gian hay cách tính"), after: l("Totals, partly in paid Pro statistics", "Màn Totals, một phần trong thống kê của gói Pro") },
          { label: l("Why pay this person?", "Vì sao trả người này?"), before: l("“Simplify debts”: on or off", "“Simplify debts”: bật hoặc tắt"), after: l("A video", "Một video") },
          { label: l("Is this split right?", "Chia thế này đúng chưa?"), before: l("“Paid by you and split equally”", "“Paid by you and split equally”"), after: l("Another screen, behind that button", "Màn hình khác, sau nút đó") },
          { label: l("Has money moved?", "Tiền đã chuyển chưa?"), before: l("“You paid John D.”", "“You paid John D.”"), after: l("A line shown after saving", "Một dòng chữ, hiện sau khi đã lưu") },
        ],
      },
      source: l("Heuristic audit of Splitwise iOS 25.10.1, 65 flows on Mobbin, issues UX-01 to UX-04. The effect on users is a hypothesis. The live app has been updated since.", "Audit theo heuristic trên Splitwise iOS 25.10.1, 65 flow trên Mobbin, vấn đề UX-01 đến UX-04. Tác động tới người dùng là giả thuyết. App thật đã có bản mới hơn."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Seven apps, and no one shows your own sum down to the expense.", "Bảy app, chưa thấy app nào chỉ ra phép tính của bạn tới từng khoản chi."),
      body: [
        l("I compared seven apps that split costs, each rated above 4.7 on the App Store. Five explain at least part of a balance or a payment. I found none that uses the group’s real numbers and also names the expenses behind them.", "Mình so sánh bảy app có chia tiền, đều trên 4,7 sao trên App Store. Năm app có giải thích một phần số dư hoặc khoản phải trả. Mình chưa thấy app nào vừa dùng số thật của nhóm, vừa chỉ ra các khoản chi đứng sau."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What it changed", "Đã đổi gì"),
        rows: [
          { label: l("Your numbers", "Số của chính bạn"), before: l("Buddy explains a debt with the real amounts. Venmo uses an example with invented people", "Buddy giải thích khoản nợ bằng số thật. Venmo dùng ví dụ với người không có thật"), after: l("The sum sits right under the balance", "Phép tính nằm ngay dưới số dư") },
          { label: l("The right moment", "Đúng lúc"), before: l("Vipps answers “why don’t I pay everyone who paid for me?” below its Pay button", "Vipps trả lời câu “sao mình không trả từng người đã trả hộ?” ngay dưới nút Pay"), after: l("The explanation moved from settings into Settle up", "Lời giải thích chuyển từ cài đặt vào Settle up") },
          { label: l("Shares in view", "Thấy phần từng người"), before: l("Venmo and Revolut show each person’s part on the form", "Venmo và Revolut hiện phần của từng người ngay trên form"), after: l("Shares and the new balance stay on the form", "Phần từng người và số dư mới nằm trên form") },
          { label: l("Recorded or sent", "Ghi lại hay chuyển đi"), before: l("Revolut writes “Marked as paid”", "Revolut ghi “Marked as paid”"), after: l("The button says Record, never Pay now", "Nút ghi là Record, không phải Pay now") },
        ],
      },
      source: l("Tricount, Settle Up, Venmo, Monzo, Vipps, Revolut and Buddy. Ratings checked on 25 December 2026. Reviewed from screenshots and help pages, not live accounts.", "Tricount, Settle Up, Venmo, Monzo, Vipps, Revolut và Buddy. Điểm tra ngày 25/12/2026. Xem qua ảnh chụp và trang trợ giúp, không dùng thử tài khoản."),
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("A statement is easier to check. I chose the picture.", "Sao kê dễ dò hơn. Mình vẫn chọn hình."),
      body: [
        l("I drew the same group in two ways. The first reads like a bank statement: two columns, one line per expense. It was the first recommendation, because columns are quick to check. The second turns the balance into a stepped line, one step per expense.", "Mình vẽ cùng một nhóm theo hai cách. Cách đầu đọc như sao kê ngân hàng: hai cột, mỗi khoản một dòng. Đây từng là đề xuất đầu tiên, vì dò theo cột rất nhanh. Cách thứ hai biến số dư thành một đường bậc thang, mỗi khoản chi một bậc."),
        l("I went with the line. It shows which expense pushed the balance down before you read a single row, and the rows still carry the running balance for anyone who wants to check. Whether people read it that way needs a test.", "Mình chọn đường bậc thang. Nhìn vào là thấy khoản nào kéo số dư xuống, trước khi đọc dòng nào. Từng dòng vẫn ghi số dư sau khoản đó, cho ai muốn dò lại. Người dùng có đọc được như vậy không thì phải thử mới biết."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { label: l("Dropped: a statement", "Đã bỏ: dạng sao kê"), image: `${pictures}/look-a.webp`, ratio: 393 / 852, alt: l("Early direction A: You owe the group $95, then two columns, Change and Balance, for six expenses.", "Hướng A ban đầu: bạn nợ nhóm $95, rồi hai cột Change và Balance cho sáu khoản chi.") },
            { label: l("Chosen: a line of steps", "Đã chọn: đường bậc thang"), image: `${pictures}/look-b.webp`, ratio: 393 / 852, alt: l("Early direction B: the same $95 on a dark block with a stepped line, then expenses grouped by day.", "Hướng B ban đầu: cùng số $95 trên khối đậm có đường bậc thang, rồi các khoản chi nhóm theo ngày.") },
          ],
          caption: l("Two early directions with the same data. The idea of the steps stayed; the whole look around it changed later.", "Hai hướng ban đầu với cùng dữ liệu. Ý tưởng các bậc được giữ, còn toàn bộ giao diện quanh nó về sau đã đổi."),
        },
      ],
    },
    {
      id: "balance",
      label: l("Reading a balance", "Xem số dư"),
      title: l("Decision 1: put the subtraction under the balance.", "Quyết định 1: đặt phép trừ ngay dưới số dư."),
      body: [
        l("The balance is why people open the app, and it was the hardest number to check. Now the group opens with the sum in one line: you paid $114, your share is $209, so you owe $95. Below it, each expense is one step of a line: under the dashed zero you owe, above it you are owed, and dots fill the distance. Every row also states the balance after it. The top row always matches the header.", "Số dư là lý do người dùng mở app, và cũng là con số khó kiểm tra nhất. Giờ màn nhóm mở đầu bằng phép tính trên một dòng: bạn đã trả $114, phần của bạn là $209, nên bạn nợ $95. Bên dưới, mỗi khoản chi là một bậc của đường kẻ: nằm dưới vạch 0 là bạn đang nợ, nằm trên là bạn được nhận, và các chấm lấp đầy khoảng cách đó. Dòng nào cũng ghi số dư sau khoản đó. Dòng trên cùng luôn khớp với đầu trang."),
      ],
      figures: [
        {
          early: true,
          video: `${pictures}/group.mp4`, image: `${pictures}/group.webp`, ratio: 4 / 3,
          alt: l("The Đà Lạt trip group shows You owe $95 with its sum. Steps are selected one by one and each names its expense, then the sum opens into a summary.", "Nhóm Đà Lạt trip hiện You owe $95 kèm phép tính. Từng bậc được chọn và cho biết khoản chi của nó, rồi phép tính mở ra bản tổng kết."),
          caption: l("Pick a step to see which expense it is. Tap the sum to see all its parts. Sample data.", "Chọn một bậc để biết đó là khoản nào. Bấm vào phép tính để xem đủ các phần. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: before, image: `${pictures}/group-before.webp`, ratio: old, alt: l("Splitwise group: Sam L. owes you $148.00, above a November list that adds up to $90. A floating button covers one amount.", "Màn nhóm của Splitwise: Sam L. owes you $148.00, bên trên danh sách tháng 11 cộng lại ra $90. Một nút nổi che mất một số tiền.") },
            { label: after, image: `${pictures}/group-after.webp`, ratio: phone, alt: l("Prototype group: You owe $95, You paid $114 minus your share $209, a suitcase cut into four pieces and a line with one step for each expense.", "Màn nhóm của bản chạy thử: bạn nợ $95, đã trả $114 trừ phần của mình $209, chiếc vali bị cắt làm bốn và một đường kẻ có mỗi khoản chi một bậc.") },
          ],
          caption: l("Where does the number come from? Before, a total above a list that does not add up to it. After, the sum and one step for each expense; the list below adds a running balance.", "Con số này từ đâu ra? Trước: một tổng nằm trên danh sách cộng lại không khớp. Sau: có phép tính và mỗi khoản chi một bậc; danh sách bên dưới ghi thêm số dư sau từng khoản."),
        },
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Concept", "Concept"),
        rows: [
          { label: l("Balance", "Số dư"), before: l("“Sam L. owes you $148.00”", "“Sam L. owes you $148.00”"), after: l("The amount and the sum behind it", "Con số và phép tính đứng sau nó") },
          { label: l("Each row", "Từng dòng"), before: l("What you lent or borrowed", "Bạn cho vay hoặc đã vay bao nhiêu"), after: l("The same, plus the balance after it", "Như cũ, thêm số dư sau khoản đó") },
          { label: l("The cost", "Cái giá"), before: l("You add it up yourself", "Bạn phải tự cộng"), after: l("The steps show only the latest 12 expenses; longer histories rely on the rows", "Các bậc chỉ hiện 12 khoản gần nhất; lịch sử dài hơn phải xem trong danh sách") },
        ],
      },
      source: l("Audit issue UX-01. Splitwise screen from Mobbin.", "Vấn đề UX-01 trong audit. Màn Splitwise lấy từ Mobbin."),
    },
    {
      id: "settle",
      label: l("Settling up", "Thanh toán"),
      title: l("Decision 2: explain the payment with your own debts.", "Quyết định 2: giải thích khoản phải trả bằng chính nợ của bạn."),
      body: [
        l("You owe Khoa $106, yet the app tells you to pay $95. Splitwise combines debts so a group makes fewer payments, and explains it with a video. A video can teach the rule. It can’t tell you why your number is $95.", "Bạn nợ Khoa $106, nhưng app bảo trả $95. Splitwise gộp nợ để cả nhóm chuyển tiền ít lần hơn, và giải thích bằng một video. Video dạy được quy tắc, nhưng không nói được vì sao số của bạn là $95."),
        l("So Settle up does the sum with real debts: you owe Khoa $106, Mai owes you $8, Linh owes you $3. Each line opens into the expenses behind it. Two tabs above the list, “3 payments” and “6 payments”, let the group compare both ways of paying. The list changes; everyone’s total does not.", "Vì vậy Settle up cộng bằng nợ thật: bạn nợ Khoa $106, Mai nợ bạn $8, Linh nợ bạn $3. Mỗi dòng mở ra được các khoản chi đứng sau. Hai tab ngay trên danh sách, “3 payments” và “6 payments”, cho cả nhóm so hai cách trả. Danh sách đổi, còn tổng của mỗi người thì không."),
        l("Dropping the feature would need no explanation at all, but this group would make twice as many payments. The last step changed too: the app only keeps a record, so it says that above the button, before you press it.", "Bỏ hẳn tính năng này thì khỏi phải giải thích, nhưng nhóm mẫu sẽ phải chuyển tiền gấp đôi số lần. Bước cuối cũng đổi: app chỉ ghi lại, nên nó nói điều đó ngay trên nút, trước khi bạn bấm."),
      ],
      figures: [
        {
          early: true,
          video: `${pictures}/settle.mp4`, image: `${pictures}/settle.webp`, ratio: 4 / 3,
          alt: l("Settle up shows You pay Khoa $95 and the three debts behind it. The 6 payments tab shows every debt, then 3 payments is chosen again. The Khoa line opens into its expenses, and a payment of $95 is recorded.", "Settle up hiện You pay Khoa $95 và ba khoản nợ đứng sau. Tab 6 payments hiện từng khoản nợ, rồi chọn lại 3 payments. Dòng Khoa mở ra các khoản chi, sau đó một khoản trả $95 được ghi lại."),
          caption: l("From $106 to $95, then recorded. No money moves through the app. Sample data.", "Từ $106 thành $95, rồi ghi lại. App không chuyển tiền. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: before, image: `${pictures}/settle-before.webp`, ratio: old, alt: l("Splitwise Group balances: who owes whom, and at the bottom a video thumbnail beside “Simplify debts is turned off in this group.”", "Màn Group balances của Splitwise: ai nợ ai, và ở dưới là ảnh thu nhỏ của video cạnh dòng “Simplify debts is turned off in this group.”") },
            { label: after, image: `${pictures}/settle-after.webp`, ratio: phone, alt: l("Prototype Settle up: You pay Khoa $95, with the debts of $106, $8 and $3 that make it.", "Settle up của bản chạy thử: You pay Khoa $95, kèm các khoản nợ $106, $8 và $3 tạo nên nó.") },
          ],
          caption: l("Why this person, and why this much? Before, a switch and a video. After, three debts that add up to the payment.", "Vì sao trả người này, và vì sao là số này? Trước: một công tắc và một video. Sau: ba khoản nợ cộng lại đúng bằng số phải trả."),
        },
        {
          phones: true,
          pair: [
            { label: l("Tried: bands of money", "Đã thử: dải tiền"), image: `${pictures}/map-off.webp`, ratio: phone, alt: l("An earlier Settle up: six bands of different thickness cross between payers and receivers.", "Bản Settle up trước: sáu dải dày mỏng khác nhau đan giữa người trả và người nhận.") },
            { label: l("Chosen: two tabs", "Đã chọn: hai tab"), image: `${pictures}/tab-6.webp`, ratio: phone, alt: l("Settle up with the 6 payments tab selected above one list of six payments.", "Settle up với tab 6 payments đang chọn, bên dưới là một danh sách sáu khoản trả.") },
          ],
          caption: l("I first drew who pays whom: arrows, then bands as thick as the amount. Six payments still looked like a knot. A list with two tabs says the same with less to decode.", "Ban đầu mình vẽ hình ai trả ai: mũi tên, rồi dải dày theo số tiền. Có sáu khoản thì vẫn rối. Một danh sách với hai tab nói đủ điều đó mà không cần giải mã."),
        },
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Concept", "Concept"),
        rows: [
          { label: l("Combined debts", "Gộp nợ"), before: l("On or off, with a video", "Bật hoặc tắt, kèm video"), after: l("Your debts, added up", "Các khoản nợ của bạn, cộng lại") },
          { label: l("“No money has been moved”", "“No money has been moved”"), before: l("Shown after saving", "Hiện sau khi đã lưu"), after: l("Shown above the button", "Hiện ngay trên nút") },
          { label: l("The cost", "Cái giá"), before: l("You trust the result or watch the video", "Tin kết quả, hoặc xem video"), after: l("More to read before paying, so the Record button stays fixed at the bottom", "Phải đọc nhiều hơn trước khi trả, nên nút Record luôn nằm cố định ở đáy") },
        ],
      },
      source: l("Audit issues UX-02 and UX-04. Splitwise screen from Mobbin.", "Vấn đề UX-02 và UX-04 trong audit. Màn Splitwise lấy từ Mobbin."),
    },
    {
      id: "add",
      label: l("Adding an expense", "Thêm khoản chi"),
      title: l("Decision 3: show the new balance before it is saved.", "Quyết định 3: cho thấy số dư mới trước khi lưu."),
      body: [
        l("A wrong split is easiest to fix before anyone else sees it. Splitwise’s form says “Paid by you and split equally” and leaves the amounts to another screen. You find out what you saved after you saved it.", "Chia sai thì sửa dễ nhất là trước khi người khác nhìn thấy. Form của Splitwise ghi “Paid by you and split equally”, còn số tiền từng người nằm ở màn hình khác. Lưu xong mới biết mình vừa lưu gì."),
        l("Now each person’s share sits under their photo and changes as you type. Right under the amount is the consequence: your balance goes from −⁠$95 to −⁠$59. The form has its own number pad, so the system keyboard never covers the shares while you enter the amount. I left out the original’s row of split icons, because an unnamed icon has to be pressed to be understood. A button beside the amount says how it is divided, in words.", "Giờ phần của mỗi người nằm ngay dưới ảnh của họ và đổi theo số bạn gõ. Ngay dưới số tiền là hệ quả: số dư của bạn từ −⁠$95 thành −⁠$59. Form có bàn phím số riêng, nên lúc nhập số tiền, bàn phím hệ thống không che mất phần từng người. Mình bỏ hàng icon chọn cách chia của bản cũ, vì icon không có tên thì phải bấm thử mới hiểu. Nút cạnh số tiền ghi cách chia bằng chữ."),
      ],
      figures: [
        {
          early: true,
          video: `${pictures}/add.mp4`, image: `${pictures}/add.webp`, ratio: 4 / 3,
          alt: l("A $48 dinner is typed in and each share becomes $12. Taking Linh out makes the shares $16 and changes the new balance from minus $59 to minus $63. Linh is added back and the expense is saved.", "Nhập một bữa tối $48, phần mỗi người thành $12. Bỏ Linh ra thì mỗi phần thành $16 và số dư mới đổi từ âm $59 thành âm $63. Thêm Linh lại rồi lưu."),
          caption: l("Leave someone out and both the shares and the new balance change, before saving. Sample data.", "Bỏ một người ra là phần từng người và số dư mới đổi theo, trước khi lưu. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: before, image: `${pictures}/add-before.webp`, ratio: old, alt: l("Splitwise Add an expense: Sunday Brunch, $20, and a button that says Paid by you and split equally.", "Màn Add an expense của Splitwise: Sunday Brunch, $20, và một nút ghi Paid by you and split equally.") },
            { label: after, image: `${pictures}/add-after.webp`, ratio: phone, alt: l("Prototype Add expense: $48, four people at $12 each, and the balance going from minus $95 to minus $59.", "Add expense của bản chạy thử: $48, bốn người mỗi người $12, và số dư từ âm $95 thành âm $59.") },
          ],
          caption: l("Is this split right? Before, one sentence without amounts. After, a share for each person and what it does to your balance.", "Chia thế này đúng chưa? Trước: một câu không có số tiền. Sau: phần của từng người và số dư sẽ đổi thế nào."),
        },
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Concept", "Concept"),
        rows: [
          { label: l("Each share", "Phần từng người"), before: l("On another screen", "Ở màn hình khác"), after: l("On the form, as you type", "Trên form, ngay khi gõ") },
          { label: l("Your balance", "Số dư của bạn"), before: l("Seen after saving", "Lưu xong mới thấy"), after: l("Old and new, before saving", "Số cũ và số mới, trước khi lưu") },
          { label: l("The cost", "Cái giá"), before: l("Quick to save, slow to correct", "Lưu nhanh, sửa thì lâu"), after: l("The number pad takes nearly half the screen, so repeat and receipt need a scroll", "Bàn phím số chiếm gần nửa màn, nên lặp lại và hoá đơn phải cuộn mới thấy") },
        ],
      },
      source: l("Audit issue UX-03. Splitwise screen from Mobbin.", "Vấn đề UX-03 trong audit. Màn Splitwise lấy từ Mobbin."),
    },
    {
      id: "system",
      label: l("Look and design system", "Giao diện và design system"),
      title: l("A split bill, so everything in the app gets split.", "App chia tiền, nên mọi thứ trong app đều bị chia."),
      body: [
        l("My first look was tidy and could have belonged to any finance app. I kept the features and the sums, and redid the rest twice. Splitwise’s name, icon and colours stayed: this is a new interface, not a new brand.", "Giao diện đầu tiên của mình gọn gàng, nhưng đặt vào app tài chính nào cũng hợp. Mình giữ tính năng và phép tính, làm lại phần còn lại hai lần. Tên, icon và màu của Splitwise vẫn giữ: đây là giao diện mới, không phải thương hiệu mới."),
        l("The idea comes from what the app does. Each group is an object, cut into as many pieces as it has people. While you owe or are owed, the pieces stand apart. Once you are settled up, they close. The cuts run at 30°, the angle of the facets in Splitwise’s icon.", "Ý tưởng lấy từ chính việc app làm. Mỗi nhóm là một đồ vật, bị cắt thành số mảnh bằng số người. Khi bạn còn nợ hoặc còn được nhận, các mảnh rời nhau. Trả xong thì khép lại. Vết cắt nghiêng 30°, đúng góc các mảng màu trong icon của Splitwise."),
        l("The first version of that idea shouted: solid green screens, thick outlines, a card around everything. The balance had to compete with its own frame. So I studied how Grab and Uber Eats draw objects and how Coinbase lays out money: a white screen, one large number, plain rows. The pictures became rounder and softer, and now they are the only thing on the screen with volume. The picture never carries the meaning alone; the words and the amount always say it too.", "Bản đầu của ý tưởng này quá ồn: màn hình xanh kín, viền dày, thứ gì cũng nằm trong thẻ. Số dư phải tranh chỗ với chính cái khung của nó. Vì vậy mình xem cách Grab và Uber Eats vẽ đồ vật, và cách Coinbase bày tiền: nền trắng, một con số lớn, các hàng để trần. Hình được làm tròn và mềm hơn, và giờ là thứ duy nhất có khối trên màn. Hình không bao giờ phải tự truyền đạt một mình; chữ và số tiền luôn nói đủ."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { label: l("Tried: colour everywhere", "Đã thử: màu ở mọi nơi"), image: `${pictures}/look-second.webp`, ratio: phone, alt: l("An earlier version of the group: $95 on solid green, an outlined suitcase and heavy blocks for each expense.", "Bản trước của màn nhóm: $95 trên nền xanh kín, vali viền dày và mỗi khoản chi một khối nặng.") },
            { label: l("Chosen: colour in the picture", "Đã chọn: màu nằm trong hình"), image: `${pictures}/group-after.webp`, ratio: phone, alt: l("The same group now: You owe $95 in large type on white, beside a rounded suitcase cut into four pieces and a thin stepped line.", "Cùng nhóm đó bây giờ: You owe $95 cỡ lớn trên nền trắng, cạnh chiếc vali tròn trịa bị cắt làm bốn và đường bậc thang mảnh.") },
          ],
          caption: l("Same group, same numbers, same sum. Only the look changed.", "Cùng nhóm, cùng số, cùng phép tính. Chỉ giao diện đổi."),
        },
        {
          phones: true,
          pair: [
            { label: l("You owe: four pieces, apart", "Còn nợ: bốn mảnh rời nhau"), image: `${pictures}/groups.webp`, ratio: phone, alt: l("The Groups list: each group is a card with its own cut drawing, its balance and one action.", "Danh sách nhóm: mỗi nhóm một thẻ, có hình bị cắt, số dư và một nút.") },
            { label: l("Settled up: whole again", "Đã trả xong: khép lại"), image: `${pictures}/group-settled.webp`, ratio: phone, alt: l("The Đà Lạt trip group after the payment: Settled up, and the suitcase is in one piece.", "Nhóm Đà Lạt trip sau khi trả: Settled up, chiếc vali liền lại.") },
          ],
          caption: l("Four people, four pieces. The suitcase closes when your balance reaches zero. Sample data.", "Bốn người, bốn mảnh. Vali khép lại khi số dư của bạn về 0. Dữ liệu mẫu."),
        },
      ],
      compare: {
        before: l("Rule", "Quy tắc"),
        after: l("Why", "Vì sao"),
        rows: [
          { label: l("Amounts", "Số tiền"), before: l("Always a plus or minus sign, or the words “You owe”", "Luôn có dấu cộng, trừ hoặc chữ “You owe”"), after: l("Green is the brand here, and in money apps green also means you get money back. Colour can’t say both", "Xanh lá là màu thương hiệu, mà trong app về tiền xanh lá còn có nghĩa là được nhận. Màu không nói được cả hai") },
          { label: l("Drawings", "Hình minh hoạ"), before: l("32 icons and 6 scenes share one palette, one light and one grain", "32 icon và 6 tranh dùng chung bảng màu, hướng sáng và kiểu hạt"), after: l("An earlier version gave each category its own colour, and the list looked noisy", "Một bản trước cho mỗi danh mục một màu, và danh sách nhìn rối") },
          { label: l("Orange button", "Nút cam"), before: l("Only for settling a debt, with a 19 pt bold label", "Chỉ dành cho việc trả nợ, chữ 19 pt đậm"), after: l("White on Splitwise’s orange is 3.56:1, enough for large text only", "Chữ trắng trên màu cam của Splitwise đạt 3,56:1, chỉ đủ cho chữ lớn") },
          { label: l("The cost", "Cái giá"), before: l("Pictures are 3D renders, not simple vectors", "Hình là bản dựng 3D, không phải vector đơn giản"), after: l("A new category needs a new render. Cuts stop at six, so a bigger group can’t be counted from its picture", "Thêm danh mục là phải dựng thêm hình. Hình chỉ cắt tới 6 mảnh, nên nhóm đông hơn không đếm được bằng hình") },
        ],
      },
      palettes: [
        {
          title: l("Splitwise’s colours, with one job each", "Màu của Splitwise, mỗi màu một việc"),
          colors: [
            { hex: "#1CC29F", use: l("Pictures and charts", "Hình và biểu đồ") },
            { hex: "#D9F3EC", use: l("Second button, a lighter tint of the green", "Nút phụ, sắc nhạt của màu xanh") },
            { hex: "#373B3F", use: l("Text, main button", "Chữ, nút chính") },
            { hex: "#EC5600", use: l("Settle up", "Settle up") },
          ],
        },
      ],
      source: l("Based on Ant Design v6. Colours were sampled from Splitwise’s icon and screens, plus lighter tints. Typefaces: Bricolage Grotesque for headings and amounts, Hanken Grotesk for reading. Reference apps reviewed on Mobbin, 27 December 2026; all drawings are new.", "Dựa trên Ant Design v6. Màu lấy mẫu từ icon và màn hình của Splitwise, thêm vài sắc nhạt hơn. Font: Bricolage Grotesque cho tiêu đề và số tiền, Hanken Grotesk cho phần để đọc. App tham khảo xem trên Mobbin ngày 27/12/2026; mọi hình đều vẽ mới."),
    },
    {
      id: "ai",
      label: l("Working with AI", "Làm việc với AI"),
      title: l("The AI got the sum wrong, in the screen about sums.", "AI cộng sai, ngay ở màn hình nói về phép cộng."),
      body: [
        l("Claude helped with the audit, drafted the wireframes, built the Figma file, rendered the illustrations and wrote the prototype’s code. I set the brief and the rules, chose the direction and sent work back. The first wireframes had 13 mistakes when checked against the flows and the insights.", "Claude hỗ trợ audit, phác wireframe, dựng file Figma, dựng hình minh hoạ và viết code bản chạy thử. Mình đặt đề bài và quy định, chọn hướng, và trả lại phần chưa đạt. Bản wireframe đầu có 13 lỗi khi đối chiếu với user flow và insight."),
        l("The most telling one: the screen that explains $95 listed debts that add up to $103. It looked perfectly reasonable until someone did the addition.", "Lỗi đáng nhớ nhất: màn hình giải thích số $95 lại liệt kê các khoản nợ cộng ra $103. Trông rất hợp lý, cho tới khi có người cộng lại."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { label: l("AI draft: adds up to $103", "Bản của AI: cộng ra $103"), image: `${pictures}/wire-v1.webp`, ratio: 900 / 1803, alt: l("Wireframe How we got $95: Khoa $106, Linh $5, Mai minus $8, total $95.", "Wireframe How we got $95: Khoa $106, Linh $5, Mai âm $8, tổng $95.") },
            { label: l("Corrected: 106 − 8 − 3 = 95", "Đã sửa: 106 − 8 − 3 = 95"), image: `${pictures}/wire-v2.webp`, ratio: 900 / 1803, alt: l("Corrected wireframe: You owe Khoa $106, Mai owes you minus $8, Linh owes you minus $3, You pay Khoa $95. The button says I’ve paid Khoa $95.", "Wireframe đã sửa: nợ Khoa $106, Mai nợ bạn trừ $8, Linh nợ bạn trừ $3, trả Khoa $95. Nút ghi I’ve paid Khoa $95.") },
          ],
          caption: l("The same step before and after the check. The button later became “Record $95.00”.", "Cùng một bước, trước và sau khi kiểm tra. Nút sau đó đổi thành “Record $95.00”."),
        },
      ],
      compare: {
        before: l("AI draft", "Bản của AI"),
        after: l("Changed to", "Đổi thành"),
        rows: [
          { label: l("The sum", "Phép tính"), before: l("Linh $5, the wrong amount and direction", "Linh $5, sai số tiền và sai chiều nợ"), after: l("Linh −$3, because Linh owes you", "Linh −$3, vì Linh nợ bạn") },
          { label: l("The words", "Câu chữ"), before: l("“Pay $95.00”, then “Payment sent”", "“Pay $95.00”, rồi “Payment sent”"), after: l("“Record $95.00”, then “Payment recorded”", "“Record $95.00”, rồi “Payment recorded”") },
          { label: l("Combined debts", "Gộp nợ"), before: l("A switch on its own screen, like the original", "Công tắc ở màn riêng, giống bản cũ"), after: l("Inside Settle up", "Nằm trong Settle up") },
        ],
      },
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("The sums add up. Whether people follow them is unknown.", "Phép tính đã đúng. Người dùng có hiểu không thì chưa biết."),
      body: [
        l("The prototype runs on the iPhone simulator with sample data. The money logic has automatic tests: in 300 random groups, settling either way brings everyone to zero. That proves the arithmetic, not the design. Nobody outside the project has used it.", "Bản chạy thử chạy trên iPhone giả lập với dữ liệu mẫu. Phần tính tiền có test tự động: với 300 nhóm ngẫu nhiên, trả theo cách nào thì mọi người cũng về 0. Điều đó chứng minh phép tính, không chứng minh thiết kế. Chưa có ai ngoài dự án dùng thử."),
      ],
      groups: [
        { title: l("Delivered", "Đã làm"), items: [l("Audit of 65 flows, 11 issues", "Audit 65 flow, 11 vấn đề"), l("Review of seven apps", "So sánh bảy app"), l("45 Figma screens for three features, 28 of them states and edge cases", "45 màn Figma cho ba tính năng, trong đó 28 trạng thái và edge case"), l("SwiftUI prototype", "Bản chạy thử bằng SwiftUI")] },
        { title: l("Limits", "Hạn chế"), items: [l("No interviews, so there are no personas", "Chưa phỏng vấn, nên không có persona"), l("Card sorting is prepared but not run, so the structure is a guess", "Card sorting mới chuẩn bị, chưa chạy, nên cấu trúc vẫn là giả thuyết"), l("The audit used screenshots of an older version", "Audit dựa trên ảnh của một bản cũ hơn")] },
        { title: l("What I would do differently", "Điều mình sẽ làm khác"), items: [l("Test with people before polishing. I reworked the look five times, from fonts to pictures, while the main question stayed open", "Thử với người dùng trước khi làm đẹp. Phần nhìn làm lại năm lần, từ font tới hình minh hoạ, còn câu hỏi chính vẫn bỏ ngỏ"), l("Check the numbers in a wireframe before its layout", "Kiểm tra con số trong wireframe trước khi xem bố cục"), l("See every source before ranking. My first audit stopped at 53 flows; the last 12 added four issues", "Xem hết nguồn rồi mới xếp ưu tiên. Lần audit đầu dừng ở 53 flow; 12 flow còn lại thêm bốn vấn đề")] },
      ],
    },
    {
      id: "unproven",
      label: l("Still to prove", "Cần kiểm chứng"),
      title: l("One question decides it: “Why do you owe this?”", "Một câu hỏi quyết định: “Vì sao bạn nợ số này?”"),
      body: [
        l("Next I would give both versions to five people who already share costs and ask that question. My target is that at least four can explain the number from the new screen. If they can’t, the rule was right for me and wrong for them.", "Bước tiếp theo là đưa cả hai bản cho năm người đang chia tiền chung và hỏi đúng câu đó. Mục tiêu mình đặt ra: ít nhất bốn người giải thích đúng con số khi nhìn màn hình mới. Nếu không, nguyên tắc này chỉ đúng với mình chứ không đúng với họ."),
      ],
      compare: {
        before: l("It fails if", "Sẽ sai nếu"),
        after: l("I will look for", "Mình sẽ xem"),
        rows: [
          { label: l("The sum", "Phép tính"), before: l("People read the balance and skip the line below", "Người dùng đọc số dư rồi bỏ qua dòng bên dưới"), after: l("Whether they mention what they paid and their share", "Họ có nhắc tới số đã trả và phần của mình không") },
          { label: l("The steps", "Các bậc"), before: l("It looks like decoration", "Nó trông như hình trang trí"), after: l("Whether they find the expense that cost them most", "Họ có tìm ra khoản làm mình nợ nhiều nhất không") },
          { label: l("The three debts", "Ba khoản nợ"), before: l("The list makes $95 more confusing, not less", "Danh sách làm số $95 khó hiểu hơn"), after: l("Whether they can say why Khoa gets $95 and not $106", "Họ có nói được vì sao trả Khoa $95 chứ không phải $106 không") },
          { label: l("The cut drawing", "Hình bị cắt"), before: l("Nobody links the pieces to people, or the gaps to a debt", "Không ai thấy số mảnh là số người, khe hở là còn nợ"), after: l("What they think it means before I explain it", "Họ đoán nó có nghĩa gì trước khi mình giải thích") },
        ],
      },
      source: l("Splitwise and the other apps belong to their owners. The people, trips and amounts in the prototype are invented; portraits are from Unsplash.", "Splitwise và các app khác thuộc về chủ sở hữu của chúng. Người, chuyến đi và số tiền trong bản chạy thử là dữ liệu mẫu; ảnh chân dung từ Unsplash."),
      child: true,
    },
  ],
};
