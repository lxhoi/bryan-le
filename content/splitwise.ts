// Case study: Splitwise redesign. Facts come from docs/ in the lxhoi/splitwise repo.
// It is an independent concept with sample data and no user testing, so nothing here may claim a measured result.
// Screens of the current Splitwise come from Mobbin and belong to Splitwise, Inc. They are shown for commentary, with the Mobbin credit bar cropped off. Every section that shows one names Mobbin in its source line.

import { splitwiseClips as clip, splitwiseShots as shot } from "./screens";
import { splitwiseCards } from "./cards";
import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/splitwise";
const before = l("Splitwise 25.10.1", "Splitwise 25.10.1");
const after = l("My redesign", "Bản tôi thiết kế lại");

export const splitwise: Project = {
  slug: "splitwise",
  title: "Splitwise",
  status: l("Learning redesign 2026", "Redesign để học tập 2026"),
  summary: l(
    "A learning project: a redesign of an app that splits costs with friends, so every balance can show how it was worked out.",
    "Dự án học tập: thiết kế lại app chia tiền với bạn bè. Nhìn vào số dư nào, bạn cũng biết nó từ đâu ra.",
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
    { icon: "talk", label: l("Brief", "Đề bài"), value: l("A four-week design course", "Khoá học thiết kế bốn tuần"), note: l("The app and the problem are my choice", "App và vấn đề do tôi chọn") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: "iOS", note: l("Name, icon and colours stay Splitwise’s", "Giữ tên, icon và màu của Splitwise") },
    { icon: "people", label: l("Relation to Splitwise", "Liên hệ với Splitwise"), value: l("Redesign for learning", "Redesign để học tập"), note: l("Not made for, or connected to, Splitwise, Inc.", "Không làm cho Splitwise, Inc., không liên quan tới sản phẩm gốc") },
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
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Before, a number to believe. After, a number you can check.", "Trước: một con số để tin. Sau: một con số để kiểm tra."),
      body: [
        l("Splitwise’s maths is right. The trouble is that it keeps the working somewhere else. Three screens changed so the reason sits next to the number.", "Splitwise tính đúng, nhưng lại để phép tính ở một chỗ khác. Tôi thiết kế lại ba màn hình để lý do nằm ngay cạnh con số."),
      ],
      highlights: {
        before,
        after,
        items: [
          {
            to: "up-balance",
            title: l("See where the balance comes from", "Nhìn số dư là biết nó từ đâu ra"),
            before: { ...shot["group-before"], say: l("It says $148. This month’s list adds up to $90.", "App báo $148. Danh sách tháng này cộng lại chỉ ra $90.") },
            after: { ...shot["group-after"], say: l("Paid $114, your share is $209, so you owe $95. One step per expense.", "Đã trả $114, phần của bạn $209, nên bạn nợ $95. Mỗi khoản chi là một bậc.") },
          },
          {
            to: "up-settle",
            title: l("Know why you pay this person this much", "Hiểu vì sao phải trả đúng người này, đúng số này"),
            before: { ...shot["settle-before"], say: l("The explanation is a switch and a video.", "Lời giải thích là một công tắc và một video.") },
            after: { ...shot["settle-after"], say: l("“Why $95.00?” Your own three debts, added up.", "“Why $95.00?” Trả lời bằng ba khoản nợ của chính bạn.") },
          },
          {
            to: "up-add",
            title: l("See each share before you save", "Thấy phần của từng người trước khi lưu"),
            before: { ...shot["add-before"], say: l("“Split equally”. How much is that each?", "“Split equally”, nhưng mỗi người bao nhiêu?") },
            after: { ...shot["add-after"], say: l("$12 each, and your balance goes from −⁠$95 to −⁠$59.", "Mỗi người $12, số dư của bạn từ −⁠$95 thành −⁠$59.") },
          },
        ],
      },
      source: l("Screens of the current app are from Mobbin, Splitwise iOS 25.10.1. The redesign uses sample data.", "Màn hình app hiện tại lấy từ Mobbin, Splitwise iOS 25.10.1. Bản thiết kế lại dùng dữ liệu mẫu."),
    },
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("The app says $148. You count $90. Who is wrong?", "App báo $148, bạn cộng ra $90. Ai sai?"),
      body: [
        l("You paid for the group. Splitwise says Sam owes you $148. You add up the November expenses right below and get $90. Nobody is wrong: the other $58 is in earlier months, further down. But the screen doesn’t say so, and anyone who checks will suspect a mistake.", "Bạn vừa trả tiền cho cả nhóm. Splitwise báo Sam nợ bạn $148, nhưng cộng các khoản tháng 11 ngay bên dưới thì chỉ được $90. Thật ra không ai sai cả: $58 còn lại nằm ở những tháng trước, phải kéo xuống mới thấy. Chỉ là màn hình không nói điều đó, nên ai cộng thử cũng dễ nghĩ app tính nhầm."),
        l("So this concept follows one rule: show an amount, and you must be able to show the sum behind it.", "Vì vậy, tôi thiết kế lại theo một nguyên tắc: đã hiện một con số về tiền thì phải cho xem được phép tính phía sau."),
        l("I made this redesign to learn. It has no connection to Splitwise, Inc. or the original Splitwise project.", "Đây là dự án redesign tôi làm để học tập, không liên quan gì đến Splitwise, Inc. hay dự án Splitwise gốc."),
      ],
      facts: true,
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("Why is a correct number hard to trust?", "Vì sao app tính đúng mà vẫn khó tin?"),
      body: [
        l("Money between friends is awkward to talk about, and Splitwise does the talking for you. That only works if both sides believe the number: the one waiting to be paid back, and the one asked to pay.", "Chuyện tiền bạc giữa bạn bè vốn khó mở lời, nên Splitwise nói thay bạn. Nhưng app chỉ giúp được khi cả hai bên cùng tin con số: người đang chờ nhận lại tiền, và người bị nhắc trả."),
        l("I audited 65 flows of the iOS app, 170 different screens, and logged 11 issues. Four of the major ones share one cause: the number is here, the reason is somewhere else.", "Tôi audit 65 flow của app iOS, tổng cộng 170 màn hình khác nhau, và ghi lại 11 vấn đề. Bốn vấn đề nghiêm trọng có chung một nguyên nhân: con số ở một nơi, lý do ở một nơi khác."),
      ],
      compare: {
        before: l("Splitwise today", "Splitwise hiện tại"),
        after: l("Where the answer is", "Muốn biết thì phải xem ở đâu"),
        rows: [
          { label: l("Why do I owe this?", "Vì sao mình nợ số này?"), before: l("A total, with no period or sum", "Chỉ có tổng, không ghi tính từ lúc nào"), after: l("Totals, partly in paid Pro statistics", "Màn Totals, một phần nằm trong gói Pro trả phí") },
          { label: l("Why pay this person?", "Vì sao trả cho người này?"), before: l("“Simplify debts”: on or off", "“Simplify debts”: bật hoặc tắt"), after: l("A video", "Một video") },
          { label: l("Is this split right?", "Chia thế này đúng chưa?"), before: l("“Paid by you and split equally”", "“Paid by you and split equally”"), after: l("Another screen, behind that button", "Một màn hình khác, sau nút đó") },
          { label: l("Has money moved?", "Tiền đã chuyển chưa?"), before: l("“You paid John D.”", "“You paid John D.”"), after: l("A line shown after saving", "Một dòng chữ, lưu xong mới hiện") },
        ],
      },
      source: l("Heuristic audit of Splitwise iOS 25.10.1 from screenshots, 65 flows on Mobbin, issues UX-01 to UX-04. The effect on users is a hypothesis. The live app has been updated since.", "Audit theo heuristic trên Splitwise iOS 25.10.1 qua ảnh chụp, 65 flow trên Mobbin, vấn đề UX-01 đến UX-04. Ảnh hưởng tới người dùng mới là giả thuyết, và app thật đã có bản mới hơn."),
    },
    {
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("One balance, three people reading it.", "Cùng một số dư, nhưng có ba kiểu người nhìn vào."),
      body: [
        l("Think of a trip with friends. One person pays for almost everything, one just wants to clear the debt, and one was invited yesterday. They open the same group with different questions.", "Thử nghĩ tới một chuyến đi chung. Có người trả trước gần hết, có người chỉ muốn trả nợ cho xong, có người mới được mời vào hôm qua. Cả ba mở cùng một nhóm, nhưng mỗi người thắc mắc một kiểu."),
      ],
      compare: {
        before: l("Needs", "Cần gì"),
        after: l("So the design", "Nên thiết kế"),
        rows: [
          { label: l("The one who pays first", "Người hay ứng tiền"), before: l("To know the group pays it all back, and to find a wrong entry fast", "Biết chắc nhóm sẽ trả đủ, và tìm nhanh khoản nhập sai"), after: l("Shows the balance after every expense in the list", "Hiện số dư sau từng khoản chi trong danh sách") },
          { label: l("The one who wants it settled", "Người muốn trả cho xong"), before: l("Who to pay, and how much", "Biết ngay trả ai, bao nhiêu"), after: l("Has one large number and one main button", "Chỉ có một số lớn và một nút chính") },
          { label: l("The one just invited", "Người mới được mời"), before: l("To understand the app without learning it", "Hiểu app mà không cần học"), after: l("Uses everyday words, with pictures that say the same", "Dùng chữ thường ngày, hình cũng nói cùng một ý") },
        ],
      },
      source: l("Personas inferred from roles in the audit. They are assumptions, nobody has been interviewed yet.", "Persona suy ra từ các vai trò trong audit. Đây là giả định, tôi chưa phỏng vấn ai."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("How do other apps explain a debt?", "Các app khác giải thích khoản nợ như thế nào?"),
      body: [
        l("I compared seven apps that split costs. Five explain at least part of a balance. None that I saw uses your real numbers and also names the expenses behind them. Still, four ideas were worth taking.", "Tôi xem bảy app có tính năng chia tiền. Năm app có giải thích ít nhất một phần số dư, nhưng tôi chưa thấy app nào vừa dùng số thật, vừa chỉ ra được khoản chi phía sau. Dù vậy, có bốn điều đáng học."),
      ],
      compare: {
        before: l("What I learned", "Tôi học được gì"),
        after: l("What I changed", "Tôi đổi gì trong thiết kế"),
        rows: [
          { label: l("Your numbers", "Dùng số của chính bạn"), before: l("Buddy explains a debt with real amounts. Venmo uses invented people", "Buddy giải thích bằng số tiền thật, Venmo lấy ví dụ người không có thật"), after: l("The sum sits right under the balance", "Phép tính nằm ngay dưới số dư") },
          { label: l("The right moment", "Giải thích đúng lúc"), before: l("Vipps answers the question right below its Pay button", "Vipps trả lời thắc mắc ngay dưới nút Pay"), after: l("The explanation moved from settings into Settle up", "Lời giải thích chuyển từ cài đặt sang Settle up") },
          { label: l("Shares in view", "Thấy phần từng người"), before: l("Venmo and Revolut show each share on the form", "Venmo và Revolut hiện phần từng người ngay trên form"), after: l("Shares and the new balance stay on the form", "Phần từng người và số dư mới luôn nằm trên form") },
          { label: l("Recorded or sent", "Ghi lại hay chuyển tiền"), before: l("Revolut writes “Marked as paid”", "Revolut ghi rõ “Marked as paid”"), after: l("The last step says Record, never “Payment sent”", "Bước cuối ghi Record, không ghi “Payment sent”") },
        ],
      },
      source: l("Tricount, Settle Up, Venmo, Monzo, Vipps, Revolut and Buddy, each above 4.7 on the App Store on 25 December 2026. Reviewed from screenshots and help pages, not live accounts.", "Tricount, Settle Up, Venmo, Monzo, Vipps, Revolut và Buddy, app nào cũng trên 4,7 sao trên App Store ngày 25/12/2026. Tôi xem qua ảnh chụp và trang trợ giúp, chưa dùng thử bằng tài khoản thật."),
    },
    {
      id: "structure",
      label: l("Card sorting and structure", "Card sorting và IA"),
      title: l("You ask “why this person?” when paying, not in settings.", "Lúc sắp trả tiền mới thắc mắc “sao lại trả người này?”, chứ không phải lúc vào cài đặt."),
      body: [
        l("Each of the 68 features became a card, and I sorted them into eight groups. The four tabs stay, because nothing yet says they should change. Three things moved.", "Mỗi chức năng một thẻ, tổng cộng 68 thẻ, tôi xếp thành tám nhóm. Bốn tab vẫn giữ nguyên, vì chưa có dữ liệu nào cho thấy cần đổi. Có ba chỗ được chuyển."),
      ],
      groups: [
        { title: l("Groups, 14 cards", "Nhóm, 14 thẻ"), items: [l("Why do I owe this, invite people, default split", "Xem vì sao tôi nợ số này, mời người vào nhóm, cách chia mặc định")] },
        { title: l("Expenses, 20 cards", "Khoản chi, 20 thẻ"), items: [l("Add an expense, change the split, find an old one", "Thêm khoản chi, đổi cách chia, tìm khoản cũ")] },
        { title: l("Settling up, 8 cards", "Thanh toán, 8 thẻ"), moved: true, items: [l("Who to pay and why", "Xem phải trả ai và vì sao"), l("Simplify debts, moved from group settings", "Gộp nợ (trước đây ở cài đặt nhóm)")] },
        { title: l("Summary, 5 cards", "Tổng kết, 5 thẻ"), moved: true, items: [l("Totals, charts and export, now together", "Tổng chi, biểu đồ, xuất dữ liệu, gom về một chỗ")] },
        { title: l("Friends, 7 cards", "Bạn bè, 7 thẻ"), items: [l("Who owes me, remind a friend", "Xem ai đang nợ tôi, nhắc bạn trả tiền")] },
        { title: l("Activity, account and sign-in, 14 cards", "Hoạt động, tài khoản và truy cập, 14 thẻ"), items: [l("Three small groups", "Ba nhóm nhỏ còn lại")] },
      ],
      sort: {
        hard: {
          before: l("Could go in", "Phân vân giữa"),
          after: l("Where it went, and why", "Xếp vào đâu, vì sao"),
          rows: [
            { label: l("Combine debts, and its on/off switch", "Gộp nợ, và nút bật/tắt gộp nợ"), before: l("Group settings or Settling up", "Cài đặt nhóm hoặc Thanh toán"), after: l("Settling up. You only wonder about it when you see who to pay", "Thanh toán. Lúc thấy tên người nhận, bạn mới thắc mắc chuyện này") },
            { label: l("See why I owe this", "Xem vì sao tôi nợ số này"), before: l("Settling up or Groups", "Thanh toán hoặc Nhóm"), after: l("Groups. The question comes from the balance at the top of the group", "Nhóm. Câu hỏi nảy ra ngay khi nhìn số dư ở đầu trang nhóm") },
            { label: l("Find an old expense", "Tìm khoản chi cũ"), before: l("Summary or Expenses", "Tổng kết hoặc Khoản chi"), after: l("Expenses. You want to open one expense, not read totals", "Khoản chi. Bạn muốn mở lại một khoản, không phải xem tổng") },
            { label: l("Default split", "Cách chia mặc định"), before: l("Expenses or Groups", "Khoản chi hoặc Nhóm"), after: l("Groups. You set it once for the whole group, in Group info", "Nhóm. Bạn đặt một lần cho cả nhóm, trong Group info") },
            { label: l("Regular settle-up reminder", "Nhắc thanh toán định kỳ"), before: l("Settling up or Groups", "Thanh toán hoặc Nhóm"), after: l("Groups. It goes to everyone on a fixed day, so it is a group setting", "Nhóm. Lời nhắc gửi cả nhóm vào ngày cố định, nên là một cài đặt của nhóm") },
            { label: l("Remind a friend to pay", "Nhắc bạn trả tiền"), before: l("Settling up or Friends", "Thanh toán hoặc Bạn bè"), after: l("Friends. You are thinking of a person, not of a payment of your own", "Bạn bè. Lúc này bạn nghĩ tới một người, không phải khoản mình cần trả") },
          ],
        },
        cards: splitwiseCards,
      },
      compare: {
        before: l("What I noticed", "Tôi nhận ra điều gì"),
        after: l("What I changed", "Tôi đổi gì trong thiết kế"),
        rows: [
          { label: l("Simplify debts", "Gộp nợ"), before: l("It is in group settings, but the question comes up when you see who to pay", "Nằm trong cài đặt nhóm, trong khi người ta chỉ thắc mắc lúc thấy tên người nhận"), after: l("It lives in Settle up", "Chuyển vào Settle up") },
          { label: l("Totals, Charts, Export", "Totals, Charts, Export"), before: l("Three buttons in a sideways-scrolling row", "Ba nút nằm trong một hàng phải cuộn ngang"), after: l("One page, Summary", "Gộp thành một trang Summary") },
          { label: l("Members and settings", "Thành viên và cài đặt"), before: l("Rarely used, yet they compete with the balance", "Ít dùng mà lại tranh chỗ với số dư"), after: l("One page, Group info", "Gộp vào trang Group info") },
        ],
      },
      source: l("68 cards from the function list, which I sorted myself. This is an internal sort, not a result with participants, and it has not been validated with users.", "Bộ 68 thẻ lấy từ function list, do tôi tự xếp. Đây là bản xếp nội bộ, không phải kết quả với người tham gia, và chưa kiểm chứng với người dùng."),
      child: true,
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("A statement is easier to check. So why a picture?", "Sao kê dễ dò hơn, vậy sao tôi lại chọn hình?"),
      body: [
        l("I drew the same group two ways: as a bank statement in two columns, and as a line with one step per expense.", "Tôi vẽ cùng một nhóm theo hai cách: một bản như sao kê ngân hàng với hai cột số, một bản là đường bậc thang, mỗi khoản chi một bậc."),
        l("I chose the steps. One look shows which expense pulled the balance down, before you read a row. Anyone who wants to check can still read the running balance in the list. Whether people read it that way needs a test.", "Tôi chọn đường bậc thang, vì chỉ cần nhìn qua là thấy khoản nào kéo số dư xuống, chưa cần đọc dòng nào. Ai muốn dò kỹ thì trong danh sách vẫn có số dư sau từng khoản. Còn người dùng có đọc được như vậy không thì phải test mới biết."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { ...shot["look-a"], label: l("Dropped: a statement", "Đã bỏ: dạng sao kê") },
            { ...shot["look-b"], label: l("Chosen: a line of steps", "Đã chọn: đường bậc thang") },
          ],
          caption: l("Two early directions with the same data. The steps stayed; the look around them changed later.", "Hai hướng ban đầu, dùng cùng dữ liệu. Ý tưởng bậc thang được giữ lại, còn giao diện thì về sau tôi làm lại."),
        },
      ],
    },
    {
      id: "system",
      label: l("Look and design system", "Giao diện và design system"),
      title: l("An app for splitting bills. So I split the pictures too.", "App để chia tiền, vậy sao không chia luôn cả hình?"),
      body: [
        l("My first look was tidy, but it could have belonged to any finance app. The new idea comes from what the app does: each group is an object, cut into as many pieces as it has people. The pieces stand apart while money is owed, and close when you are settled up.", "Giao diện đầu tiên của tôi gọn gàng, nhưng đặt vào app tài chính nào cũng hợp. Ý tưởng mới đến từ chính việc app làm: mỗi nhóm là một đồ vật, có bao nhiêu người thì cắt thành bấy nhiêu mảnh. Còn nợ thì các mảnh tách rời, trả xong thì khép lại."),
        l("The first version of this idea was too loud: green everywhere, thick outlines, the balance fighting its own frame. So I went back to white, one large number, and colour only in the picture. Splitwise’s name, icon and colours stay. The words always say what the picture says.", "Bản đầu của ý tưởng này quá ồn: nền xanh kín màn hình, viền dày, số dư phải tranh chỗ với cái khung của nó. Tôi rút về nền trắng, một con số thật lớn, màu chỉ nằm trong hình. Tên, icon và màu của Splitwise vẫn giữ nguyên, và hình nói gì thì chữ cũng nói rõ điều đó."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { ...shot["look-second"], label: l("Tried: colour everywhere", "Đã thử: màu ở mọi nơi") },
            { ...shot["group-after"], label: l("Chosen: colour in the picture", "Đã chọn: màu nằm trong hình") },
          ],
          caption: l("Same group, same numbers, same sum. Only the look changed.", "Vẫn nhóm đó, số tiền đó, phép tính đó, chỉ có giao diện thay đổi."),
        },
        {
          phones: true,
          pair: [
            { ...shot.groups, label: l("You owe: the pieces stand apart", "Còn nợ: các mảnh rời nhau") },
            { ...shot["group-settled"], label: l("Settled up: whole again", "Đã trả xong: khép lại") },
          ],
          caption: l("Four people, four pieces. The suitcase closes when your balance reaches zero. Sample data.", "Nhóm bốn người nên vali có bốn mảnh, và khép lại khi số dư của bạn về 0. Dữ liệu mẫu."),
        },
        {
          ...clip.motion,
          caption: l("The cut happens in front of you, and each group type moves in its own way. A simulation made from the app’s pictures and timings, not a recording of the app.", "Nhát cắt diễn ra ngay trước mắt, mỗi loại nhóm có một chuyển động riêng. Đây là video mô phỏng, dựng từ hình và nhịp chuyển động của app, chưa phải bản quay từ app."),
        },
      ],
      compare: {
        before: l("Rule", "Nguyên tắc"),
        after: l("Why", "Vì sao"),
        rows: [
          { label: l("Amounts", "Số tiền"), before: l("Always a plus or minus sign, or the words “You owe”", "Luôn có dấu cộng, dấu trừ hoặc chữ “You owe”"), after: l("Green is the brand, but in money apps it also means you get money back. Colour can’t say both", "Xanh lá là màu thương hiệu, mà trong app tiền thì xanh lá còn nghĩa là được nhận lại. Một màu không nói được hai ý") },
          { label: l("Drawings", "Hình minh hoạ"), before: l("32 icons and 6 scenes share one palette and one light", "32 icon và 6 tranh dùng chung bảng màu và hướng sáng"), after: l("One colour per category made the list noisy", "Tôi từng cho mỗi danh mục một màu, danh sách nhìn rất rối") },
          { label: l("Orange button", "Nút cam"), before: l("Only for settling a debt, with a 19 pt bold label", "Chỉ dùng khi trả nợ, chữ đậm 19 pt"), after: l("White on this orange is 3.56:1, enough for large text only", "Chữ trắng trên màu cam này chỉ đạt 3,56:1, đủ cho chữ lớn") },
          { label: l("The cost", "Đánh đổi"), before: l("Pictures are 3D renders", "Hình là bản dựng 3D"), after: l("A new category needs a new render. Cuts stop at six, so bigger groups can’t be counted from the picture", "Thêm danh mục là phải dựng thêm hình. Hình chỉ cắt tối đa sáu mảnh, nên nhóm đông hơn thì không đếm được") },
        ],
      },
      palettes: [
        {
          title: l("Splitwise’s colours, with one job each", "Vẫn là màu của Splitwise, mỗi màu một việc"),
          colors: [
            { hex: "#1CC29F", use: l("Pictures and charts", "Hình và biểu đồ") },
            { hex: "#D9F3EC", use: l("Second button, a lighter tint of the green", "Nút phụ, sắc nhạt của màu xanh") },
            { hex: "#373B3F", use: l("Text, main button", "Chữ, nút chính") },
            { hex: "#EC5600", use: l("Settle up", "Settle up") },
          ],
        },
      ],
      source: l("Based on Ant Design v6. Colours were sampled from Splitwise’s icon and screens, plus lighter tints. Typefaces: Bricolage Grotesque and Hanken Grotesk. Grab, Uber Eats and Coinbase reviewed on Mobbin, 27 December 2026; all drawings are new.", "Dựa trên Ant Design v6. Màu lấy mẫu từ icon và màn hình của Splitwise, thêm vài sắc nhạt hơn. Font: Bricolage Grotesque và Hanken Grotesk. Tôi tham khảo Grab, Uber Eats và Coinbase trên Mobbin ngày 27/12/2026; mọi hình đều vẽ mới."),
    },
    {
      id: "solution",
      label: l("Design solution", "Giải pháp thiết kế"),
      title: l("Three moments when someone needs to trust the number.", "Ba lúc người dùng cần tin vào con số."),
      body: [
        l("Reading a balance, paying someone back, adding an expense. In each pair, the dashed box marks the problem and the gold box marks the answer.", "Đó là khi xem số dư, khi trả nợ và khi thêm khoản chi. Trong mỗi cặp ảnh, khung nét đứt là chỗ có vấn đề, khung vàng là câu trả lời ở bản mới."),
      ],
    },
    {
      id: "balance",
      label: l("Reading a balance", "Xem số dư"),
      title: l("Decision 1: put the sum right under the balance.", "Quyết định 1: đặt phép tính ngay dưới số dư."),
      body: [
        l("Below the dashed zero you owe, above it you get money back. Each expense is one step, and each row in the list states the balance after it, so the top row always matches the header.", "Dưới vạch 0 là bạn đang nợ, trên vạch 0 là bạn được nhận lại. Mỗi khoản chi là một bậc. Trong danh sách, dòng nào cũng ghi số dư sau khoản đó, nên dòng trên cùng luôn khớp với con số ở đầu trang."),
      ],
      figures: [
        {
          id: "up-balance", phones: true,
          pair: [
            { ...shot["group-before"], label: before, tone: "old", say: l("A total above a list that doesn’t add up to it.", "Tổng nằm ngay trên một danh sách cộng lại không khớp.") },
            { ...shot["group-after"], label: after, tone: "new", say: l("The sum in one line, then a step for each expense.", "Phép tính gói trong một dòng, rồi mỗi khoản chi một bậc.") },
          ],
          decision: {
            problem: l("The balance is why people open the app, and it was the hardest number to check.", "Người dùng mở app để xem số dư, mà đây lại là con số khó kiểm tra nhất."),
            choice: l("Show paid minus share under the balance, then every expense as a step.", "Hiện số đã trả trừ phần của bạn ngay dưới số dư, rồi vẽ từng khoản chi thành bậc."),
            dropped: l("The bank statement: quick to check, but you have to read every row.", "Dạng sao kê: dò nhanh, nhưng phải đọc từng dòng."),
            cost: l("The steps hold only the latest 12 expenses. For more, scroll the list.", "Đường bậc thang chỉ hiện 12 khoản gần nhất, xa hơn thì phải kéo danh sách."),
          },
        },
        {
          ...clip.group,
          caption: l("Pick a step to see which expense it is. Tap the sum to see all its parts. Sample data.", "Chọn một bậc để biết đó là khoản nào, bấm vào phép tính để xem đầy đủ. Dữ liệu mẫu."),
        },
      ],
      source: l("Audit issue UX-01. Splitwise screen from Mobbin.", "Vấn đề UX-01 trong audit. Màn Splitwise lấy từ Mobbin."),
      child: true,
    },
    {
      id: "settle",
      label: l("Settling up", "Thanh toán"),
      title: l("Decision 2: you owe $106, so why pay $95?", "Quyết định 2: nợ $106, sao app lại bảo trả $95?"),
      body: [
        l("Because Splitwise combines debts so the group makes fewer payments. A video can teach that rule. It can’t tell you why your number is $95. So the screen does the sum with your real debts: you owe Khoa $106, Mai owes you $8, Linh owes you $3.", "Vì Splitwise gộp các khoản nợ lại để cả nhóm đỡ phải chuyển tiền nhiều lần. Video chỉ dạy được quy tắc chung, chứ không nói được vì sao con số của bạn là $95. Nên tôi cho màn hình tính bằng chính nợ của bạn: bạn nợ Khoa $106, Mai nợ bạn $8, Linh nợ bạn $3."),
      ],
      figures: [
        {
          id: "up-settle", phones: true,
          pair: [
            { ...shot["settle-before"], label: before, tone: "old", say: l("To understand, watch a video.", "Muốn hiểu thì xem video.") },
            { ...shot["settle-after"], label: after, tone: "new", say: l("Three debts that add up to the payment.", "Ba khoản nợ, cộng trừ ra đúng số phải trả.") },
          ],
          decision: {
            problem: l("The payment doesn’t match any debt people remember.", "Số phải trả không khớp với khoản nợ nào mà người dùng nhớ."),
            choice: l("Explain it with their own debts. Two tabs, “3 payments” and “6 payments”, let the group compare both ways.", "Giải thích bằng nợ của chính họ. Hai tab “3 payments” và “6 payments” để cả nhóm so sánh hai cách trả."),
            dropped: l("No combining at all: nothing to explain, but this group would pay twice as many times.", "Bỏ hẳn việc gộp nợ: khỏi giải thích, nhưng nhóm này phải chuyển tiền gấp đôi số lần."),
            cost: l("More to read before paying, so the pay button stays fixed at the bottom.", "Phải đọc nhiều hơn trước khi trả, nên nút trả được cố định ở cuối màn hình."),
          },
        },
        {
          ...clip.settle,
          caption: l("From $106 to $95, then recorded. The app keeps a record; it doesn’t move money, and it says so before you press. Sample data.", "Từ $106 thành $95, rồi ghi lại. App chỉ ghi lại chứ không chuyển tiền, và nói rõ điều đó trước khi bạn bấm. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { ...shot["map-off"], label: l("Tried: bands of money", "Đã thử: dải tiền") },
            { ...shot["tab-6"], label: l("Chosen: two tabs", "Đã chọn: hai tab") },
          ],
          caption: l("I first drew who pays whom, with bands as thick as the amount. Six payments already looked like a knot. A plain list says the same with nothing to decode.", "Ban đầu tôi vẽ ra ai trả cho ai bằng những dải dày mỏng theo số tiền. Mới sáu khoản mà hình đã rối. Một danh sách bình thường nói đủ ý mà không ai phải ngồi giải mã."),
        },
      ],
      source: l("Audit issues UX-02 and UX-04. Splitwise screen from Mobbin.", "Vấn đề UX-02 và UX-04 trong audit. Màn Splitwise lấy từ Mobbin."),
      child: true,
    },
    {
      id: "add",
      label: l("Adding an expense", "Thêm khoản chi"),
      title: l("Decision 3: show the result before it is saved.", "Quyết định 3: cho thấy kết quả trước khi bấm lưu."),
      body: [
        l("A wrong split is easiest to fix before anyone else sees it. In the current form you find out what you saved after you saved it.", "Lỡ chia sai thì sửa trước khi người khác nhìn thấy là dễ nhất. Vậy mà ở form hiện tại, lưu xong bạn mới biết mình vừa lưu gì."),
      ],
      figures: [
        {
          id: "up-add", phones: true,
          pair: [
            { ...shot["add-before"], label: before, tone: "old", say: l("One sentence, no amounts.", "Một câu, không có số tiền nào.") },
            { ...shot["add-after"], label: after, tone: "new", say: l("A share for each person, and your new balance.", "Phần của từng người, và số dư mới của bạn.") },
          ],
          decision: {
            problem: l("Each person’s share is on another screen.", "Phần của từng người nằm ở một màn hình khác."),
            choice: l("Shares sit under each photo and change as you type. The old and new balance are right under the amount.", "Phần của mỗi người nằm dưới ảnh của họ, gõ tới đâu đổi tới đó. Số dư cũ và mới nằm ngay dưới số tiền."),
            dropped: l("The original’s row of split icons. An icon without a name has to be pressed to be understood.", "Hàng icon chọn cách chia của bản cũ. Icon không có tên thì phải bấm thử mới hiểu."),
            cost: l("The number pad takes nearly half the screen, so repeat and receipt need a scroll.", "Bàn phím số chiếm gần nửa màn hình, nên muốn đặt lặp lại hay thêm hoá đơn thì phải cuộn."),
          },
        },
        {
          ...clip.add,
          caption: l("Leave someone out and both the shares and the balance change, before saving. Sample data.", "Thử bỏ một người ra: phần từng người và số dư đổi theo ngay, trước khi lưu. Dữ liệu mẫu."),
        },
      ],
      source: l("Audit issue UX-03. Splitwise screen from Mobbin.", "Vấn đề UX-03 trong audit. Màn Splitwise lấy từ Mobbin."),
      child: true,
    },
    {
      id: "check",
      label: l("Checking the first draft", "Kiểm tra bản đầu"),
      title: l("The screen that explains the sum had the sum wrong.", "Màn hình giải thích phép cộng lại cộng sai."),
      body: [
        l("Checked against the flows, the first wireframes had 13 mistakes. The one I remember most: the debts explaining $95 added up to $103. It looked fine until someone did the addition.", "Đối chiếu với user flow, bản wireframe đầu tiên có tới 13 lỗi. Lỗi tôi nhớ nhất: các khoản nợ dùng để giải thích số $95 cộng lại ra $103. Nhìn qua thì rất hợp lý, phải cộng thử mới thấy sai."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { ...shot["wire-v1"], label: l("First draft: adds up to $103", "Bản đầu: cộng ra $103") },
            { ...shot["wire-v2"], label: l("Corrected: 106 − 8 − 3 = 95", "Đã sửa: 106 − 8 − 3 = 95") },
          ],
          caption: l("The same step before and after the check. The wording changed too: “Pay” and “Payment sent” became “Record” and “Payment recorded”, because no money moves.", "Cùng một bước, trước và sau khi kiểm tra. Câu chữ cũng đổi: “Pay” và “Payment sent” thành “Record” và “Payment recorded”, vì app không chuyển tiền."),
        },
      ],
      child: true,
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("The sums add up. Whether people follow them is unknown.", "Phép tính đã đúng. Người dùng có hiểu không thì tôi chưa biết."),
      body: [
        l("The prototype runs on the iPhone simulator. In 300 random groups, settling either way brings everyone to zero. That proves the arithmetic, not the design: nobody outside the project has used it.", "Bản chạy thử đã chạy được trên iPhone giả lập. Test tự động với 300 nhóm ngẫu nhiên, trả theo cách nào thì số dư của mọi người cũng về 0. Nhưng điều này chỉ cho thấy phép tính đúng, chưa nói được thiết kế có tốt không, vì chưa có ai ngoài dự án dùng thử."),
      ],
      groups: [
        { title: l("Delivered", "Đã hoàn thành"), items: [l("Audit of 65 flows, 11 issues", "Audit 65 flow, 11 vấn đề"), l("Review of seven apps", "So sánh bảy app"), l("45 Figma screens, 28 of them states and edge cases", "45 màn Figma, trong đó 28 trạng thái và edge case"), l("SwiftUI prototype", "Bản chạy thử bằng SwiftUI")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("No interviews, so the personas are assumptions", "Chưa phỏng vấn người dùng, nên persona mới là giả định"), l("The card sort is internal, not validated with users", "Card sorting là bản xếp nội bộ, chưa kiểm chứng với người dùng"), l("The audit used screenshots of an older version", "Audit dựa trên ảnh chụp của một bản cũ hơn")] },
        { title: l("What I would do differently", "Nếu làm lại, tôi sẽ"), items: [l("Test before polishing. I reworked the look five times while the main question stayed open", "Test trước rồi mới làm đẹp. Tôi làm lại phần nhìn tới năm lần, trong khi câu hỏi chính vẫn chưa có lời đáp"), l("Check the numbers in a wireframe before its layout", "Kiểm tra con số trong wireframe trước, bố cục tính sau"), l("See every source before ranking. The last 12 flows added four issues", "Xem hết tư liệu rồi mới xếp ưu tiên. 12 flow cuối cùng cho thêm bốn vấn đề")] },
      ],
    },
    {
      id: "unproven",
      label: l("Still to prove", "Cần kiểm chứng"),
      title: l("One question decides it: “Why do you owe this?”", "Chỉ cần hỏi một câu: “Vì sao bạn nợ số tiền này?”"),
      body: [
        l("Next, I would show both versions to five people who share costs and ask that. The target: at least four can explain the number from the new screen.", "Bước tiếp theo, tôi muốn đưa cả hai bản cho năm người đang chia tiền với bạn bè và hỏi đúng câu đó. Mục tiêu là ít nhất bốn người nhìn màn hình mới và giải thích đúng con số."),
      ],
      compare: {
        before: l("I am wrong if", "Tôi sai nếu"),
        after: l("I will check", "Tôi sẽ quan sát"),
        rows: [
          { label: l("The sum", "Phép tính"), before: l("People read the balance and skip the line below", "Người dùng đọc số dư rồi bỏ qua dòng bên dưới"), after: l("Do they mention what they paid and their share?", "Họ có nhắc tới số đã trả và phần của mình không") },
          { label: l("The steps", "Các bậc"), before: l("They look like decoration", "Người dùng tưởng đó là hình trang trí"), after: l("Can they find the expense that cost them most?", "Họ có tìm được khoản làm mình nợ nhiều nhất không") },
          { label: l("The three debts", "Ba khoản nợ"), before: l("The list makes $95 more confusing", "Danh sách làm số $95 khó hiểu hơn"), after: l("Can they say why Khoa gets $95, not $106?", "Họ có nói được vì sao trả $95 chứ không phải $106 không") },
          { label: l("The cut drawing", "Hình bị cắt"), before: l("Nobody links the pieces to people", "Không ai nhận ra số mảnh là số người"), after: l("What do they think it means before I explain?", "Họ đoán hình có nghĩa gì khi tôi chưa giải thích") },
        ],
      },
      source: l("Splitwise and the other apps belong to their owners. The people, trips and amounts in the prototype are invented; portraits are from Unsplash.", "Splitwise và các app khác thuộc về chủ sở hữu của chúng. Người, chuyến đi và số tiền trong bản chạy thử là dữ liệu mẫu; ảnh chân dung từ Unsplash."),
      child: true,
    },
  ],
};
