// Case study: Splitwise redesign. Facts come from docs/ in the lxhoi/splitwise repo.
// It is an independent concept with sample data and no user testing, so nothing here may claim a measured result.
// Screens of the current Splitwise come from Mobbin and belong to Splitwise, Inc. They are shown for commentary, with the Mobbin credit bar cropped off. Every section that shows one names Mobbin in its source line.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/splitwise";
const phone = 1206 / 2622;
const old = 900 / 1950;
const before = l("Before: Splitwise 25.10.1", "Trước: Splitwise 25.10.1");
const after = l("After: my prototype", "Sau: bản chạy thử của mình");

export const splitwise: Project = {
  slug: "splitwise",
  title: "Splitwise",
  status: l("Concept 2026", "Concept 2026"),
  summary: l(
    "A redesign concept for an app that splits costs with friends, so every balance can show how it was worked out.",
    "Concept thiết kế lại app chia tiền với bạn bè. Nhìn vào số dư nào, bạn cũng biết nó từ đâu ra.",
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
  gif: `${pictures}/thumb.webp`,
  ratio: 4 / 3,
  meta: [
    { icon: "person", label: l("Role", "Vai trò"), value: "UX designer", note: l("Audit, competitor review, flows, screens", "Audit, nghiên cứu đối thủ, user flow, thiết kế màn hình") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: "Figma, SwiftUI", note: l("Screens in Figma, prototype in SwiftUI", "Màn hình trên Figma, bản chạy thử bằng SwiftUI") },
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
      title: l("The app says $148. The screen adds up to $90.", "App báo $148, nhưng cộng lại chỉ thấy $90. Tiền chênh ở đâu ra?"),
      body: [
        l("A Splitwise group screen reads “Sam L. owes you $148.00”. Add up every line listed for November and you get $90.", "Thử tưởng tượng bạn vừa trả tiền cho cả nhóm. Mở Splitwise lên, app báo “Sam L. owes you $148.00”, tức là Sam đang nợ bạn $148. Bạn cộng thử các khoản của tháng 11 ngay bên dưới thì chỉ ra $90. Vậy app tính sai, hay bạn cộng sót?"),
        l("The app is right. The other $58 comes from earlier months, further down. Nothing on the screen says so, and anyone who checks the sum will suspect a mistake. This concept follows one rule: any amount of money must open into the sum behind it, at the moment someone needs to trust it.", "Thật ra app không sai. $58 còn lại nằm ở những tháng trước, phải kéo xuống nữa mới thấy. Tuy nhiên màn hình không hề nói điều đó, nên ai tự cộng lại cũng dễ nghĩ là app tính nhầm. Vì vậy, mình thiết kế lại theo một nguyên tắc: đã hiện một con số về tiền thì phải cho người dùng xem được phép tính phía sau, đúng lúc họ cần tin con số đó."),
      ],
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("The number lives in one place, the reason in another.", "Vì sao app tính đúng mà người dùng vẫn khó tin?"),
      body: [
        l("Splitwise replaces the awkward talk about who owes what. That only works if both sides believe the number. One person covered the hotel and wants the money back; the other is asked to pay and wants to know why.", "Chuyện ai nợ ai giữa bạn bè với nhau vốn khó mở lời, và Splitwise ra đời để nói thay bạn. Nhưng app chỉ giúp được khi cả hai bên cùng tin vào con số. Người đã trả tiền khách sạn thì muốn nhận lại tiền, còn người bị nhắc trả thì muốn biết vì sao mình phải trả từng đó."),
        l("I audited 65 flows of the iOS app from screenshots, 170 different screens, and logged 11 issues. Four of the major ones share a cause: the app calculates correctly but keeps the working somewhere else.", "Mình audit 65 flow của app iOS qua ảnh chụp, tổng cộng 170 màn hình khác nhau, và ghi lại được 11 vấn đề. Khi xếp lại, mình thấy bốn vấn đề ở mức nghiêm trọng có chung một nguyên nhân: app tính đúng, nhưng lại để phép tính ở một chỗ khác."),
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Where the answer is", "Muốn biết thì phải xem ở đâu"),
        rows: [
          { label: l("Why do I owe this?", "Vì sao mình nợ số này?"), before: l("A total, with no period or sum", "Chỉ có tổng, không ghi tính từ lúc nào hay tính ra sao"), after: l("Totals, partly in paid Pro statistics", "Màn Totals, và một phần nằm trong thống kê của gói Pro trả phí") },
          { label: l("Why pay this person?", "Vì sao lại trả cho người này?"), before: l("“Simplify debts”: on or off", "“Simplify debts”: chỉ có bật hoặc tắt"), after: l("A video", "Một video giải thích") },
          { label: l("Is this split right?", "Chia thế này đúng chưa?"), before: l("“Paid by you and split equally”", "“Paid by you and split equally”"), after: l("Another screen, behind that button", "Một màn hình khác, phải bấm vào nút đó mới thấy") },
          { label: l("Has money moved?", "Tiền đã chuyển chưa?"), before: l("“You paid John D.”", "“You paid John D.”"), after: l("A line shown after saving", "Một dòng chữ, nhưng lưu xong mới hiện") },
        ],
      },
      source: l("Heuristic audit of Splitwise iOS 25.10.1, 65 flows on Mobbin, issues UX-01 to UX-04. The effect on users is a hypothesis. The live app has been updated since.", "Audit theo heuristic trên Splitwise iOS 25.10.1, 65 flow trên Mobbin, vấn đề UX-01 đến UX-04. Ảnh hưởng tới người dùng mới là giả thuyết của mình, và app thật đã có bản mới hơn."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Seven apps, and no one shows your own sum down to the expense.", "Các app khác giải thích chuyện này như thế nào?"),
      body: [
        l("I compared seven apps that split costs, each rated above 4.7 on the App Store. Five explain at least part of a balance or a payment. I found none that uses the group’s real numbers and also names the expenses behind them.", "Mình xem bảy app có tính năng chia tiền, app nào cũng được trên 4,7 sao trên App Store. Năm app trong số đó có giải thích ít nhất một phần của số dư hoặc khoản phải trả. Tuy nhiên, mình chưa thấy app nào vừa dùng số thật của nhóm, vừa chỉ ra được những khoản chi phía sau. Dù vậy, mình vẫn học được bốn điều."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What it changed", "Áp dụng vào thiết kế"),
        rows: [
          { label: l("Your numbers", "Dùng số của chính bạn"), before: l("Buddy explains a debt with the real amounts. Venmo uses an example with invented people", "Buddy giải thích khoản nợ bằng số tiền thật, còn Venmo lấy ví dụ với những người không có thật"), after: l("The sum sits right under the balance", "Đặt phép tính ngay dưới số dư") },
          { label: l("The right moment", "Giải thích đúng lúc"), before: l("Vipps answers “why don’t I pay everyone who paid for me?” below its Pay button", "Vipps trả lời câu “sao mình không trả từng người đã trả hộ?” ngay dưới nút Pay"), after: l("The explanation moved from settings into Settle up", "Đưa lời giải thích từ phần cài đặt sang Settle up") },
          { label: l("Shares in view", "Thấy phần của từng người"), before: l("Venmo and Revolut show each person’s part on the form", "Venmo và Revolut hiện phần của từng người ngay trên form"), after: l("Shares and the new balance stay on the form", "Phần của từng người và số dư mới luôn nằm trên form") },
          { label: l("Recorded or sent", "Ghi lại hay chuyển tiền"), before: l("Revolut writes “Marked as paid”", "Revolut ghi rõ “Marked as paid”"), after: l("The button says Record, never Pay now", "Nút ghi là Record, không bao giờ ghi Pay now") },
        ],
      },
      source: l("Tricount, Settle Up, Venmo, Monzo, Vipps, Revolut and Buddy. Ratings checked on 25 December 2026. Reviewed from screenshots and help pages, not live accounts.", "Tricount, Settle Up, Venmo, Monzo, Vipps, Revolut và Buddy. Điểm đánh giá xem ngày 25/12/2026. Mình xem qua ảnh chụp và trang trợ giúp, chưa dùng thử bằng tài khoản thật."),
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("A statement is easier to check. I chose the picture.", "Sao kê dễ dò hơn, vậy sao mình lại chọn hình?"),
      body: [
        l("I drew the same group in two ways. The first reads like a bank statement: two columns, one line per expense. It was the first recommendation, because columns are quick to check. The second turns the balance into a stepped line, one step per expense.", "Mình thử hai hướng cho cùng một nhóm. Hướng đầu trông như sao kê ngân hàng: hai cột, mỗi khoản chi một dòng. Ban đầu đây là hướng được ưu tiên, vì số xếp theo cột thì dò rất nhanh. Hướng thứ hai biến số dư thành một đường bậc thang, mỗi khoản chi là một bậc."),
        l("I went with the line. It shows which expense pushed the balance down before you read a single row, and the rows still carry the running balance for anyone who wants to check. Whether people read it that way needs a test.", "Cuối cùng mình chọn đường bậc thang. Lý do là chỉ cần nhìn qua, bạn đã thấy khoản nào kéo số dư xuống mà chưa cần đọc dòng nào. Còn ai muốn dò kỹ thì từng dòng vẫn ghi số dư sau khoản đó. Tất nhiên, đây là suy nghĩ của mình, người dùng có đọc được như vậy không thì phải test mới biết."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { label: l("Dropped: a statement", "Đã bỏ: dạng sao kê"), image: `${pictures}/look-a.webp`, ratio: 393 / 852, alt: l("Early direction A: You owe the group $95, then two columns, Change and Balance, for six expenses.", "Hướng A ban đầu: bạn nợ nhóm $95, rồi hai cột Change và Balance cho sáu khoản chi.") },
            { label: l("Chosen: a line of steps", "Đã chọn: đường bậc thang"), image: `${pictures}/look-b.webp`, ratio: 393 / 852, alt: l("Early direction B: the same $95 on a dark block with a stepped line, then expenses grouped by day.", "Hướng B ban đầu: cùng số $95 trên khối đậm có đường bậc thang, rồi các khoản chi nhóm theo ngày.") },
          ],
          caption: l("Two early directions with the same data. The idea of the steps stayed; the whole look around it changed later.", "Hai hướng ban đầu, dùng cùng dữ liệu. Ý tưởng bậc thang được giữ lại, còn giao diện xung quanh thì về sau mình làm lại hết."),
        },
      ],
    },
    {
      id: "balance",
      label: l("Reading a balance", "Xem số dư"),
      title: l("Decision 1: put the subtraction under the balance.", "Quyết định 1: cho xem phép tính ngay dưới số dư."),
      body: [
        l("The balance is why people open the app, and it was the hardest number to check. Now the group opens with the sum in one line: you paid $114, your share is $209, so you owe $95. Below it, each expense is one step of a line: under the dashed zero you owe, above it you are owed, and dots fill the distance. Every row also states the balance after it. The top row always matches the header.", "Người dùng mở app chủ yếu để xem số dư, vậy mà đây lại là con số khó kiểm tra nhất. Vì vậy ở bản mới, vừa vào nhóm là bạn thấy ngay phép tính gói trong một dòng: bạn đã trả $114, phần của bạn là $209, nên bạn nợ $95. Bên dưới là đường bậc thang, mỗi khoản chi một bậc. Bậc nằm dưới vạch 0 nghĩa là bạn đang nợ, nằm trên nghĩa là bạn được nhận lại, và các chấm lấp đầy khoảng cách tới vạch 0. Trong danh sách, dòng nào cũng ghi số dư sau khoản đó, nên dòng trên cùng luôn khớp với con số ở đầu trang."),
      ],
      figures: [
        {
          early: true,
          video: `${pictures}/group.mp4`, image: `${pictures}/group.webp`, ratio: 4 / 3,
          alt: l("The Đà Lạt trip group shows You owe $95 with its sum. Steps are selected one by one and each names its expense, then the sum opens into a summary.", "Nhóm Đà Lạt trip hiện You owe $95 kèm phép tính. Từng bậc được chọn và cho biết khoản chi của nó, rồi phép tính mở ra bản tổng kết."),
          caption: l("Pick a step to see which expense it is. Tap the sum to see all its parts. Sample data.", "Chọn một bậc để biết đó là khoản nào, hoặc bấm vào phép tính để xem đầy đủ. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: before, image: `${pictures}/group-before.webp`, ratio: old, alt: l("Splitwise group: Sam L. owes you $148.00, above a November list that adds up to $90. A floating button covers one amount.", "Màn nhóm của Splitwise: Sam L. owes you $148.00, bên trên danh sách tháng 11 cộng lại ra $90. Một nút nổi che mất một số tiền.") },
            { label: after, image: `${pictures}/group-after.webp`, ratio: phone, alt: l("Prototype group: You owe $95, You paid $114 minus your share $209, a suitcase cut into four pieces and a line with one step for each expense.", "Màn nhóm của bản chạy thử: bạn nợ $95, đã trả $114 trừ phần của mình $209, chiếc vali bị cắt làm bốn và một đường kẻ có mỗi khoản chi một bậc.") },
          ],
          caption: l("Where does the number come from? Before, a total above a list that does not add up to it. After, the sum and one step for each expense; the list below adds a running balance.", "Con số này từ đâu ra? Ở bản cũ, tổng nằm ngay trên một danh sách cộng lại không khớp. Ở bản mới có sẵn phép tính và mỗi khoản chi một bậc, danh sách bên dưới còn ghi số dư sau từng khoản."),
        },
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Concept", "Concept"),
        rows: [
          { label: l("Balance", "Số dư"), before: l("“Sam L. owes you $148.00”", "“Sam L. owes you $148.00”"), after: l("The amount and the sum behind it", "Con số, kèm phép tính phía sau") },
          { label: l("Each row", "Từng dòng"), before: l("What you lent or borrowed", "Bạn cho mượn hoặc đã mượn bao nhiêu"), after: l("The same, plus the balance after it", "Vẫn như cũ, thêm số dư sau khoản đó") },
          { label: l("The cost", "Đánh đổi"), before: l("You add it up yourself", "Bạn phải tự cộng"), after: l("The steps show only the latest 12 expenses; longer histories rely on the rows", "Đường bậc thang chỉ hiện 12 khoản gần nhất, muốn xem xa hơn thì phải kéo danh sách") },
        ],
      },
      source: l("Audit issue UX-01. Splitwise screen from Mobbin.", "Vấn đề UX-01 trong audit. Màn Splitwise lấy từ Mobbin."),
    },
    {
      id: "settle",
      label: l("Settling up", "Thanh toán"),
      title: l("Decision 2: explain the payment with your own debts.", "Quyết định 2: nợ $106, sao app lại bảo trả $95?"),
      body: [
        l("You owe Khoa $106, yet the app tells you to pay $95. Splitwise combines debts so a group makes fewer payments, and explains it with a video. A video can teach the rule. It can’t tell you why your number is $95.", "Bạn nợ Khoa $106, nhưng app lại bảo bạn trả $95. Lý do là Splitwise gộp các khoản nợ lại để cả nhóm đỡ phải chuyển tiền nhiều lần. App có một video giải thích chuyện này, nhưng video chỉ dạy được quy tắc chung, chứ không trả lời được vì sao con số của bạn lại là $95."),
        l("So Settle up does the sum with real debts: you owe Khoa $106, Mai owes you $8, Linh owes you $3. Each line opens into the expenses behind it. Two tabs above the list, “3 payments” and “6 payments”, let the group compare both ways of paying. The list changes; everyone’s total does not.", "Vì vậy, ở màn Settle up mình giải thích bằng chính các khoản nợ của bạn: bạn nợ Khoa $106, Mai nợ bạn $8, Linh nợ bạn $3. Bấm vào dòng nào cũng xem được những khoản chi phía sau. Ngay trên danh sách có hai tab “3 payments” và “6 payments” để cả nhóm so sánh hai cách trả. Danh sách thì khác nhau, nhưng tổng của mỗi người vẫn giữ nguyên."),
        l("Dropping the feature would need no explanation at all, but this group would make twice as many payments. The last step changed too: the app only keeps a record, so it says that above the button, before you press it.", "Vậy sao không bỏ luôn việc gộp nợ cho dễ hiểu? Bỏ thì đúng là khỏi phải giải thích, nhưng đổi lại nhóm trong ví dụ sẽ phải chuyển tiền gấp đôi số lần. Mình cũng sửa bước cuối cùng: app chỉ ghi lại chứ không chuyển tiền giúp bạn, nên điều này được viết ngay trên nút để bạn đọc trước khi bấm."),
      ],
      figures: [
        {
          early: true,
          video: `${pictures}/settle.mp4`, image: `${pictures}/settle.webp`, ratio: 4 / 3,
          alt: l("Settle up shows You pay Khoa $95 and the three debts behind it. The 6 payments tab shows every debt, then 3 payments is chosen again. The Khoa line opens into its expenses, and a payment of $95 is recorded.", "Settle up hiện You pay Khoa $95 và ba khoản nợ đứng sau. Tab 6 payments hiện từng khoản nợ, rồi chọn lại 3 payments. Dòng Khoa mở ra các khoản chi, sau đó một khoản trả $95 được ghi lại."),
          caption: l("From $106 to $95, then recorded. No money moves through the app. Sample data.", "Từ $106 thành $95, rồi ghi lại. App không chuyển tiền thay bạn. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: before, image: `${pictures}/settle-before.webp`, ratio: old, alt: l("Splitwise Group balances: who owes whom, and at the bottom a video thumbnail beside “Simplify debts is turned off in this group.”", "Màn Group balances của Splitwise: ai nợ ai, và ở dưới là ảnh thu nhỏ của video cạnh dòng “Simplify debts is turned off in this group.”") },
            { label: after, image: `${pictures}/settle-after.webp`, ratio: phone, alt: l("Prototype Settle up: You pay Khoa $95, with the debts of $106, $8 and $3 that make it.", "Settle up của bản chạy thử: You pay Khoa $95, kèm các khoản nợ $106, $8 và $3 tạo nên nó.") },
          ],
          caption: l("Why this person, and why this much? Before, a switch and a video. After, three debts that add up to the payment.", "Vì sao trả cho người này, và vì sao là số tiền này? Bản cũ có một công tắc và một video. Bản mới có ba khoản nợ, cộng trừ lại ra đúng số phải trả."),
        },
        {
          phones: true,
          pair: [
            { label: l("Tried: bands of money", "Đã thử: dải tiền"), image: `${pictures}/map-off.webp`, ratio: phone, alt: l("An earlier Settle up: six bands of different thickness cross between payers and receivers.", "Bản Settle up trước: sáu dải dày mỏng khác nhau đan giữa người trả và người nhận.") },
            { label: l("Chosen: two tabs", "Đã chọn: hai tab"), image: `${pictures}/tab-6.webp`, ratio: phone, alt: l("Settle up with the 6 payments tab selected above one list of six payments.", "Settle up với tab 6 payments đang chọn, bên dưới là một danh sách sáu khoản trả.") },
          ],
          caption: l("I first drew who pays whom: arrows, then bands as thick as the amount. Six payments still looked like a knot. A list with two tabs says the same with less to decode.", "Ban đầu mình muốn vẽ ra ai trả cho ai: lúc đầu dùng mũi tên, sau đó là những dải dày mỏng theo số tiền. Tuy nhiên, mới có sáu khoản mà hình đã rối. Vì vậy mình quay về một danh sách với hai tab, vẫn đủ ý mà người dùng không phải ngồi giải mã."),
        },
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Concept", "Concept"),
        rows: [
          { label: l("Combined debts", "Gộp nợ"), before: l("On or off, with a video", "Bật hoặc tắt, kèm video"), after: l("Your debts, added up", "Các khoản nợ của chính bạn, cộng trừ ra kết quả") },
          { label: l("“No money has been moved”", "“No money has been moved”"), before: l("Shown after saving", "Hiện sau khi đã lưu"), after: l("Shown above the button", "Hiện ngay trên nút") },
          { label: l("The cost", "Đánh đổi"), before: l("You trust the result or watch the video", "Phải tin vào kết quả, hoặc xem hết video"), after: l("More to read before paying, so the Record button stays fixed at the bottom", "Phải đọc nhiều hơn trước khi trả, nên mình cố định nút Record ở cuối màn hình") },
        ],
      },
      source: l("Audit issues UX-02 and UX-04. Splitwise screen from Mobbin.", "Vấn đề UX-02 và UX-04 trong audit. Màn Splitwise lấy từ Mobbin."),
    },
    {
      id: "add",
      label: l("Adding an expense", "Thêm khoản chi"),
      title: l("Decision 3: show the new balance before it is saved.", "Quyết định 3: cho thấy số dư mới trước khi bấm lưu."),
      body: [
        l("A wrong split is easiest to fix before anyone else sees it. Splitwise’s form says “Paid by you and split equally” and leaves the amounts to another screen. You find out what you saved after you saved it.", "Lỡ chia sai thì tốt nhất là sửa trước khi người khác nhìn thấy. Tuy nhiên, form của Splitwise chỉ ghi “Paid by you and split equally”, còn mỗi người bao nhiêu thì phải sang màn hình khác mới biết. Thành ra bạn lưu xong rồi mới biết mình vừa lưu gì."),
        l("Now each person’s share sits under their photo and changes as you type. Right under the amount is the consequence: your balance goes from −⁠$95 to −⁠$59. The form has its own number pad, so the system keyboard never covers the shares while you enter the amount. I left out the original’s row of split icons, because an unnamed icon has to be pressed to be understood. A button beside the amount says how it is divided, in words.", "Ở bản mới, phần của mỗi người nằm ngay dưới ảnh của họ và thay đổi theo số bạn gõ. Ngay dưới số tiền, bạn thấy luôn số dư của mình sẽ đi từ −⁠$95 thành −⁠$59. Form dùng bàn phím số riêng, nhờ vậy khi nhập số tiền, bàn phím của hệ thống không che mất phần của từng người. Mình cũng bỏ hàng icon chọn cách chia ở bản cũ, vì icon không có tên thì phải bấm thử mới hiểu. Thay vào đó, nút cạnh số tiền ghi luôn cách chia bằng chữ."),
      ],
      figures: [
        {
          early: true,
          video: `${pictures}/add.mp4`, image: `${pictures}/add.webp`, ratio: 4 / 3,
          alt: l("A $48 dinner is typed in and each share becomes $12. Taking Linh out makes the shares $16 and changes the new balance from minus $59 to minus $63. Linh is added back and the expense is saved.", "Nhập một bữa tối $48, phần mỗi người thành $12. Bỏ Linh ra thì mỗi phần thành $16 và số dư mới đổi từ âm $59 thành âm $63. Thêm Linh lại rồi lưu."),
          caption: l("Leave someone out and both the shares and the new balance change, before saving. Sample data.", "Thử bỏ một người ra: phần của từng người và số dư mới đổi theo ngay, trước khi lưu. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: before, image: `${pictures}/add-before.webp`, ratio: old, alt: l("Splitwise Add an expense: Sunday Brunch, $20, and a button that says Paid by you and split equally.", "Màn Add an expense của Splitwise: Sunday Brunch, $20, và một nút ghi Paid by you and split equally.") },
            { label: after, image: `${pictures}/add-after.webp`, ratio: phone, alt: l("Prototype Add expense: $48, four people at $12 each, and the balance going from minus $95 to minus $59.", "Add expense của bản chạy thử: $48, bốn người mỗi người $12, và số dư từ âm $95 thành âm $59.") },
          ],
          caption: l("Is this split right? Before, one sentence without amounts. After, a share for each person and what it does to your balance.", "Chia thế này đúng chưa? Bản cũ trả lời bằng một câu không có số tiền. Bản mới cho thấy phần của từng người và số dư của bạn sẽ thay đổi ra sao."),
        },
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Concept", "Concept"),
        rows: [
          { label: l("Each share", "Phần từng người"), before: l("On another screen", "Nằm ở màn hình khác"), after: l("On the form, as you type", "Ngay trên form, gõ tới đâu thấy tới đó") },
          { label: l("Your balance", "Số dư của bạn"), before: l("Seen after saving", "Lưu xong mới thấy"), after: l("Old and new, before saving", "Thấy cả số cũ và số mới trước khi lưu") },
          { label: l("The cost", "Đánh đổi"), before: l("Quick to save, slow to correct", "Lưu thì nhanh, nhưng sai thì sửa lâu"), after: l("The number pad takes nearly half the screen, so repeat and receipt need a scroll", "Bàn phím số chiếm gần nửa màn hình, nên muốn đặt lặp lại hay thêm hoá đơn thì phải cuộn xuống") },
        ],
      },
      source: l("Audit issue UX-03. Splitwise screen from Mobbin.", "Vấn đề UX-03 trong audit. Màn Splitwise lấy từ Mobbin."),
    },
    {
      id: "system",
      label: l("Look and design system", "Giao diện và design system"),
      title: l("A split bill, so everything in the app gets split.", "App để chia tiền, vậy sao không chia luôn cả hình?"),
      body: [
        l("My first look was tidy and could have belonged to any finance app. I kept the features and the sums, and redid the rest twice. Splitwise’s name, icon and colours stayed: this is a new interface, not a new brand.", "Giao diện đầu tiên của mình khá gọn gàng, nhưng đem đặt vào app tài chính nào cũng hợp, tức là chẳng có gì riêng của Splitwise. Vì vậy mình giữ lại tính năng và phép tính, còn phần nhìn thì làm lại thêm hai lần. Tên, icon và màu của Splitwise vẫn được giữ, vì đây là giao diện mới chứ không phải thương hiệu mới."),
        l("The idea comes from what the app does. Each group is an object, cut into as many pieces as it has people. While you owe or are owed, the pieces stand apart. Once you are settled up, they close. The cuts run at 30°, the angle of the facets in Splitwise’s icon.", "Ý tưởng đến từ chính việc mà app làm: chia. Mỗi nhóm là một đồ vật, nhóm có bao nhiêu người thì đồ vật được cắt thành bấy nhiêu mảnh. Khi bạn còn nợ hoặc còn được nhận lại, các mảnh tách rời nhau, trả xong thì chúng khép lại. Vết cắt nghiêng 30°, đúng bằng góc của các mảng màu trong icon Splitwise."),
        l("The first version of that idea shouted: solid green screens, thick outlines, a card around everything. The balance had to compete with its own frame. So I studied how Grab and Uber Eats draw objects and how Coinbase lays out money: a white screen, one large number, plain rows. The pictures became rounder and softer, and now they are the only thing on the screen with volume. The picture never carries the meaning alone; the words and the amount always say it too.", "Tuy nhiên, bản đầu của ý tưởng này lại quá ồn: nền xanh kín màn hình, viền dày, cái gì cũng nằm trong thẻ, đến mức số dư phải tranh chỗ với chính cái khung của nó. Mình xem lại cách Grab và Uber Eats vẽ đồ vật, cách Coinbase trình bày số tiền, rồi rút về nền trắng, một con số thật lớn và những dòng không đóng khung. Hình minh hoạ thì tròn và mềm hơn, và là thứ duy nhất có khối trên màn hình. Mình cũng không để hình phải tự nói một mình: chữ và số tiền luôn đi kèm để nói đủ ý."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { label: l("Tried: colour everywhere", "Đã thử: màu ở mọi nơi"), image: `${pictures}/look-second.webp`, ratio: phone, alt: l("An earlier version of the group: $95 on solid green, an outlined suitcase and heavy blocks for each expense.", "Bản trước của màn nhóm: $95 trên nền xanh kín, vali viền dày và mỗi khoản chi một khối nặng.") },
            { label: l("Chosen: colour in the picture", "Đã chọn: màu nằm trong hình"), image: `${pictures}/group-after.webp`, ratio: phone, alt: l("The same group now: You owe $95 in large type on white, beside a rounded suitcase cut into four pieces and a thin stepped line.", "Cùng nhóm đó bây giờ: You owe $95 cỡ lớn trên nền trắng, cạnh chiếc vali tròn trịa bị cắt làm bốn và đường bậc thang mảnh.") },
          ],
          caption: l("Same group, same numbers, same sum. Only the look changed.", "Vẫn nhóm đó, số tiền đó, phép tính đó, chỉ có giao diện là thay đổi."),
        },
        {
          phones: true,
          pair: [
            { label: l("You owe: four pieces, apart", "Còn nợ: bốn mảnh rời nhau"), image: `${pictures}/groups.webp`, ratio: phone, alt: l("The Groups list: each group is a card with its own cut drawing, its balance and one action.", "Danh sách nhóm: mỗi nhóm một thẻ, có hình bị cắt, số dư và một nút.") },
            { label: l("Settled up: whole again", "Đã trả xong: khép lại"), image: `${pictures}/group-settled.webp`, ratio: phone, alt: l("The Đà Lạt trip group after the payment: Settled up, and the suitcase is in one piece.", "Nhóm Đà Lạt trip sau khi trả: Settled up, chiếc vali liền lại.") },
          ],
          caption: l("Four people, four pieces. The suitcase closes when your balance reaches zero. Sample data.", "Nhóm có bốn người nên vali có bốn mảnh, và khép lại khi số dư của bạn về 0. Dữ liệu mẫu."),
        },
        {
          video: `${pictures}/motion.mp4`, image: `${pictures}/motion.webp`, ratio: 4 / 3,
          alt: l("Three motions. A whole pizza is chopped into two halves beside You get back $61.50. A suitcase, cup, ticket, pin and coin float and slide past each other as the page is scrolled. Trip, Home, Couple and Other each play their own short move when chosen.", "Ba chuyển động. Chiếc pizza nguyên bị chém làm hai cạnh dòng You get back $61.50. Vali, ly cà phê, tấm vé, ghim bản đồ và đồng xu lơ lửng, trượt qua nhau khi vuốt trang. Trip, Home, Couple và Other mỗi ô có một chuyển động riêng khi được chọn."),
          caption: l("The cut happens in front of you, things float at different depths as you scroll, and each group type answers in its own way. This is a simulation made from the app’s pictures and timings, not a recording of the app.", "Nhát cắt diễn ra ngay trước mắt, các vật lơ lửng ở độ sâu khác nhau khi vuốt, và mỗi loại nhóm phản hồi theo một cách riêng. Đây là video mô phỏng, dựng từ hình và nhịp chuyển động của app, chưa phải bản quay từ app."),
        },
      ],
      compare: {
        before: l("Rule", "Quy tắc"),
        after: l("Why", "Vì sao"),
        rows: [
          { label: l("Amounts", "Số tiền"), before: l("Always a plus or minus sign, or the words “You owe”", "Luôn đi kèm dấu cộng, dấu trừ hoặc chữ “You owe”"), after: l("Green is the brand here, and in money apps green also means you get money back. Colour can’t say both", "Xanh lá là màu thương hiệu, mà trong các app về tiền thì xanh lá còn có nghĩa là được nhận lại. Một màu không thể nói cả hai ý") },
          { label: l("Drawings", "Hình minh hoạ"), before: l("32 icons and 6 scenes share one palette, one light and one grain", "32 icon và 6 tranh dùng chung bảng màu, hướng sáng và kiểu hạt"), after: l("An earlier version gave each category its own colour, and the list looked noisy", "Trước đó mình thử cho mỗi danh mục một màu, và danh sách nhìn rất rối") },
          { label: l("Orange button", "Nút cam"), before: l("Only for settling a debt, with a 19 pt bold label", "Chỉ dùng khi trả nợ, chữ đậm 19 pt"), after: l("White on Splitwise’s orange is 3.56:1, enough for large text only", "Chữ trắng trên màu cam của Splitwise chỉ đạt tương phản 3,56:1, tức là chỉ đủ cho chữ lớn") },
          { label: l("The cost", "Đánh đổi"), before: l("Pictures are 3D renders, not simple vectors", "Hình là bản dựng 3D, không phải vector đơn giản"), after: l("A new category needs a new render. Cuts stop at six, so a bigger group can’t be counted from its picture", "Thêm danh mục mới là phải dựng thêm hình. Hình cũng chỉ cắt tối đa sáu mảnh, nên nhóm đông hơn thì không đếm được qua hình") },
        ],
      },
      palettes: [
        {
          title: l("Splitwise’s colours, with one job each", "Vẫn là màu của Splitwise, nhưng mỗi màu chỉ làm một việc"),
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
      id: "check",
      label: l("Checking the first draft", "Kiểm tra bản đầu"),
      title: l("The first wireframe got the sum wrong, in the screen about sums.", "Bản wireframe đầu tiên cộng sai, ngay ở màn hình giải thích phép cộng."),
      body: [
        l("This whole concept is about numbers that explain themselves. Yet the first wireframes had 13 mistakes when checked against the flows and the insights.", "Ý tưởng của cả bài là con số nào cũng phải giải thích được. Vậy mà khi đối chiếu bản wireframe đầu tiên với user flow và insight, có tới 13 lỗi."),
        l("The most telling one: the screen that explains $95 listed debts that add up to $103. It looked perfectly reasonable until someone did the addition.", "Lỗi đáng nhớ nhất lại nằm đúng ở màn hình giải thích số $95: các khoản nợ được liệt kê cộng lại ra $103. Nhìn qua thì rất hợp lý, phải cộng thử mới thấy sai."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { label: l("First draft: adds up to $103", "Bản đầu: cộng ra $103"), image: `${pictures}/wire-v1.webp`, ratio: 900 / 1803, alt: l("Wireframe How we got $95: Khoa $106, Linh $5, Mai minus $8, total $95.", "Wireframe How we got $95: Khoa $106, Linh $5, Mai âm $8, tổng $95.") },
            { label: l("Corrected: 106 − 8 − 3 = 95", "Đã sửa: 106 − 8 − 3 = 95"), image: `${pictures}/wire-v2.webp`, ratio: 900 / 1803, alt: l("Corrected wireframe: You owe Khoa $106, Mai owes you minus $8, Linh owes you minus $3, You pay Khoa $95. The button says I’ve paid Khoa $95.", "Wireframe đã sửa: nợ Khoa $106, Mai nợ bạn trừ $8, Linh nợ bạn trừ $3, trả Khoa $95. Nút ghi I’ve paid Khoa $95.") },
          ],
          caption: l("The same step before and after the check. The button later became “Record $95.00”.", "Cùng một bước, trước và sau khi kiểm tra. Về sau nút này đổi thành “Record $95.00”."),
        },
      ],
      compare: {
        before: l("First draft", "Bản đầu"),
        after: l("Changed to", "Sửa thành"),
        rows: [
          { label: l("The sum", "Phép tính"), before: l("Linh $5, the wrong amount and direction", "Linh $5, sai số tiền và sai chiều nợ"), after: l("Linh −$3, because Linh owes you", "Linh −$3, vì Linh nợ bạn") },
          { label: l("The words", "Câu chữ"), before: l("“Pay $95.00”, then “Payment sent”", "“Pay $95.00”, rồi “Payment sent”"), after: l("“Record $95.00”, then “Payment recorded”", "“Record $95.00”, rồi “Payment recorded”") },
          { label: l("Combined debts", "Gộp nợ"), before: l("A switch on its own screen, like the original", "Một công tắc nằm ở màn hình riêng, giống app hiện tại"), after: l("Inside Settle up", "Nằm ngay trong Settle up") },
        ],
      },
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("The sums add up. Whether people follow them is unknown.", "Phép tính đã đúng, còn người dùng có hiểu không thì mình chưa biết."),
      body: [
        l("The prototype runs on the iPhone simulator with sample data. The money logic has automatic tests: in 300 random groups, settling either way brings everyone to zero. That proves the arithmetic, not the design. Nobody outside the project has used it.", "Bản chạy thử đã chạy được trên iPhone giả lập với dữ liệu mẫu. Phần tính tiền có test tự động: với 300 nhóm ngẫu nhiên, trả theo cách nào thì số dư của mọi người cũng về 0. Tuy nhiên, kết quả này chỉ cho thấy phép tính đúng, chưa nói được thiết kế có tốt hay không, vì chưa có ai ngoài dự án dùng thử."),
      ],
      groups: [
        { title: l("Delivered", "Đã làm"), items: [l("Audit of 65 flows, 11 issues", "Audit 65 flow, 11 vấn đề"), l("Review of seven apps", "So sánh bảy app"), l("45 Figma screens for three features, 28 of them states and edge cases", "45 màn Figma cho ba tính năng, trong đó 28 trạng thái và edge case"), l("SwiftUI prototype", "Bản chạy thử bằng SwiftUI")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("No interviews, so there are no personas", "Mình chưa phỏng vấn người dùng, nên bài này không có persona"), l("Card sorting is prepared but not run, so the structure is a guess", "Card sorting mới chuẩn bị xong, chưa chạy, nên cách sắp xếp hiện tại vẫn là giả thuyết"), l("The audit used screenshots of an older version", "Audit dựa trên ảnh chụp của một bản cũ hơn")] },
        { title: l("What I would do differently", "Nếu làm lại, mình sẽ"), items: [l("Test with people before polishing. I reworked the look five times, from fonts to pictures, while the main question stayed open", "Test với người dùng trước rồi mới làm đẹp. Mình làm lại phần nhìn tới năm lần, từ font tới hình minh hoạ, trong khi câu hỏi chính vẫn chưa có lời đáp"), l("Check the numbers in a wireframe before its layout", "Kiểm tra con số trong wireframe trước, bố cục tính sau"), l("See every source before ranking. My first audit stopped at 53 flows; the last 12 added four issues", "Xem hết tư liệu rồi mới xếp ưu tiên. Lần audit đầu dừng ở 53 flow, 12 flow còn lại cho thêm bốn vấn đề nữa")] },
      ],
    },
    {
      id: "unproven",
      label: l("Still to prove", "Cần kiểm chứng"),
      title: l("One question decides it: “Why do you owe this?”", "Chỉ cần hỏi một câu: “Vì sao bạn nợ số tiền này?”"),
      body: [
        l("Next I would give both versions to five people who already share costs and ask that question. My target is that at least four can explain the number from the new screen. If they can’t, the rule was right for me and wrong for them.", "Bước tiếp theo, mình muốn đưa cả hai bản cho năm người đang chia tiền chung với bạn bè và hỏi đúng câu đó. Mục tiêu là có ít nhất bốn người nhìn màn hình mới và giải thích đúng con số. Nếu không đạt thì nghĩa là nguyên tắc này chỉ đúng với mình, chứ không đúng với họ."),
      ],
      compare: {
        before: l("It fails if", "Mình sai nếu"),
        after: l("I will look for", "Khi test, mình sẽ để ý"),
        rows: [
          { label: l("The sum", "Phép tính"), before: l("People read the balance and skip the line below", "Người dùng đọc số dư rồi bỏ qua dòng ngay bên dưới"), after: l("Whether they mention what they paid and their share", "Họ có nhắc tới số tiền đã trả và phần của mình không") },
          { label: l("The steps", "Các bậc"), before: l("It looks like decoration", "Người dùng tưởng đó là hình trang trí"), after: l("Whether they find the expense that cost them most", "Họ có tìm được khoản nào làm mình nợ nhiều nhất không") },
          { label: l("The three debts", "Ba khoản nợ"), before: l("The list makes $95 more confusing, not less", "Danh sách này lại làm số $95 khó hiểu hơn"), after: l("Whether they can say why Khoa gets $95 and not $106", "Họ có nói được vì sao trả Khoa $95 chứ không phải $106 không") },
          { label: l("The cut drawing", "Hình bị cắt"), before: l("Nobody links the pieces to people, or the gaps to a debt", "Không ai nhận ra số mảnh là số người, còn khe hở là còn nợ"), after: l("What they think it means before I explain it", "Họ đoán hình đó có nghĩa gì khi mình chưa giải thích") },
        ],
      },
      source: l("Splitwise and the other apps belong to their owners. The people, trips and amounts in the prototype are invented; portraits are from Unsplash.", "Splitwise và các app khác thuộc về chủ sở hữu của chúng. Người, chuyến đi và số tiền trong bản chạy thử là dữ liệu mẫu; ảnh chân dung từ Unsplash."),
      child: true,
    },
  ],
};
