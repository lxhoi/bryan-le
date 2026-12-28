// Case study: Ticketmaster resale checkout redesign. Facts come from docs/ in the lxhoi/Ticketmaster repo.
// It is an independent concept with no user testing, so nothing here may claim a measured result.
// Screens of the current app are from Mobbin, with its credit bar cropped off. Every section that shows one names Mobbin in its source line. The Jul 25 deadline, today's date and the card are sample data.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/ticketmaster";
const app = 393 / 852;
const old = 900 / 1950;
const today = l("Ticketmaster today", "Ticketmaster hiện tại");
const concept = l("Concept", "Concept");

export const ticketmaster: Project = {
  slug: "ticketmaster",
  title: "Ticketmaster",
  status: l("Concept 2026", "Concept 2026"),
  summary: l(
    "A redesign concept for buying a resale ticket, so you know whether it can arrive in time before you pay for it.",
    "Concept thiết kế lại phần mua vé bán lại, để bạn biết vé có về kịp giờ hay không trước khi trả tiền.",
  ),
  art: "tiles",
  image: `${pictures}/cover.webp`,
  video: {
    src: `${pictures}/cover.mp4`,
    alt: l(
      "A line runs from today to the game at 6:38 PM on July 27. The ticket’s latest arrival moves from July 28, after the game, to July 25, before it, then to July 27, the day of the game. The line and the words change each time.",
      "Một đường thời gian chạy từ hôm nay tới trận đấu lúc 18:38 ngày 27/7. Hạn vé về lần lượt là 28/7, sau trận, rồi 25/7, trước trận, rồi 27/7, đúng ngày đấu. Đường này và câu chữ đổi theo từng trường hợp.",
    ),
  },
  thumb: { src: `${pictures}/thumb.mp4`, poster: `${pictures}/thumb.webp` },
  ratio: 4 / 3,
  meta: [
    { icon: "person", label: l("Role", "Vai trò"), value: "UX designer" },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: "iOS", note: l("Keeps the logo, black bar and blue", "Giữ logo, thanh đen và màu xanh của app") },
    { icon: "people", label: l("Relation to Ticketmaster", "Liên hệ với Ticketmaster"), value: l("Independent concept", "Concept tự làm"), note: l("Not made for, or connected to, Ticketmaster", "Không làm cho Ticketmaster và không liên kết") },
    { icon: "flask", label: l("Status", "Tình trạng"), value: l("Working prototype", "Bản chạy thử"), note: l("Not tested with users yet", "Chưa test với người dùng") },
    {
      icon: "layers", label: l("Scope", "Phạm vi"), value: l("Three moments in buying a resale ticket", "Ba thời điểm khi mua vé bán lại"),
      items: [
        { icon: "calendar", text: l("Looking at the ticket", "Xem vé") },
        { icon: "lock", text: l("Paying", "Trả tiền") },
        { icon: "clock", text: l("Waiting for the seller", "Chờ người bán gửi vé") },
      ],
    },
  ],
  sections: [
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("The game is on Jul 27. The ticket may arrive on Jul 28.", "Trận đấu ngày 27/7. Vé có thể về ngày 28/7."),
      body: [
        l("Say you buy a $10 resale ticket for Angels vs Astros, 6:38 PM on July 27. You pay now, and the seller sends the ticket later. The ticket page says it will be available by July 27. At checkout, the same ticket says July 28.", "Giả sử bạn mua một tấm vé bán lại giá $10 cho trận Angels gặp Astros, 18:38 ngày 27/7. Bạn trả tiền ngay, còn vé thì người bán gửi sau. Ở trang vé, app ghi vé có chậm nhất ngày 27/7. Sang đến checkout, vẫn tấm vé đó, app lại ghi 28/7."),
        l("If the second date is right, the ticket can arrive the day after the game, and the order says no refunds. Neither screen points this out. This concept follows one rule: anything that could make the ticket useless is shown before you pay.", "Nếu ngày thứ hai đúng thì vé có thể về sau khi trận đấu đã xong, mà đơn này lại ghi không hoàn tiền. Cả hai màn hình đều không nhắc gì tới chuyện đó. Vì vậy, concept này đi theo một nguyên tắc: điều gì có thể khiến tấm vé trở nên vô dụng thì phải cho người mua thấy trước khi trả tiền."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { label: l("Ticket page: by Jul 27", "Trang vé: chậm nhất 27/7"), image: `${pictures}/ticket-before-app.webp`, ratio: old, alt: l("Ticketmaster’s ticket page for Sec V512: Tickets Available by Mon, Jul 27, 2026, subtotal $10.00.", "Trang vé của Ticketmaster cho ghế V512: Tickets Available by Mon, Jul 27, 2026, tạm tính $10.00.") },
            { label: l("Checkout: by Jul 28", "Checkout: chậm nhất 28/7"), image: `${pictures}/checkout-before.webp`, ratio: old, alt: l("Ticketmaster’s checkout for the same seat: Tickets Available by Tue Jul 28, 2026, on the original ticket provider’s mobile app.", "Checkout của Ticketmaster cho cùng ghế: Tickets Available by Tue Jul 28, 2026, nhận trên app của nhà cung cấp vé gốc.") },
          ],
          caption: l("Same game, same seat, two dates. Why they differ is unknown; a time zone could be the cause.", "Cùng trận, cùng ghế, nhưng có hai ngày khác nhau. Mình chưa biết vì sao, cũng có thể là do múi giờ."),
        },
      ],
      source: l("Ticketmaster iOS, screens on Mobbin, viewed December 28, 2026.", "Ticketmaster iOS, xem màn hình trên Mobbin ngày 28/12/2026."),
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("Three questions decide whether the ticket works. The answers are in three places.", "Ba câu hỏi quyết định tấm vé có dùng được không, nhưng câu trả lời nằm ở ba chỗ."),
      body: [
        l("At first this looked like a story about fees: the price seemed to go from $10 to $19.75. Checking the teams and the seats showed those were two different orders inside one flow. In this order the price stays at $10 from start to finish, so the fee story was dropped.", "Ban đầu, đây trông như một câu chuyện về phí, vì giá có vẻ nhảy từ $10 lên $19.75. Tuy nhiên, khi đối chiếu lại tên đội và số ghế thì đó là hai đơn hàng khác nhau nằm chung một flow. Ở đơn này, giá vẫn là $10 từ đầu đến cuối. Vì vậy, hướng về phí bị bỏ hẳn."),
        l("What remained was time, and the conditions around it. The buyer has to put them together alone. Meanwhile a $7 insurance offer takes 211 words in the middle of checkout, and you can’t pay until you answer it.", "Vấn đề còn lại là thời gian, cùng những điều kiện đi kèm. Người mua phải tự ghép các mẩu thông tin này với nhau. Trong khi đó, phần mời mua bảo hiểm $7 dài tới 211 từ, nằm ngay giữa checkout, và bạn phải chọn có hoặc không thì mới trả tiền được."),
      ],
      compare: {
        before: today,
        after: l("What is missing", "Còn thiếu gì"),
        rows: [
          { label: l("Will it arrive in time?", "Vé có về kịp không?"), before: l("Two dates on two screens", "Hai ngày ở hai màn hình"), after: l("A comparison with the start of the game", "So sánh với giờ bắt đầu trận đấu") },
          { label: l("How do I get in?", "Vào cổng bằng gì?"), before: l("“The original ticket provider’s mobile app”", "“The original ticket provider’s mobile app”"), after: l("The name of that app", "Tên của app đó") },
          { label: l("Can I get my money back?", "Có được hoàn tiền không?"), before: l("Small print in the sixth block of checkout", "Dòng chữ nhỏ ở khối thứ sáu của checkout"), after: l("The answer, before the card details", "Câu trả lời, trước khi nhập thẻ") },
        ],
      },
      source: l("Heuristic audit of six Ticketmaster flows on Mobbin. The effect on buyers is a hypothesis, and today’s app may differ from these screens.", "Audit theo heuristic trên sáu flow của Ticketmaster trên Mobbin. Ảnh hưởng tới người mua mới là giả thuyết, và app hiện hành có thể đã khác những ảnh này."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Other apps already answer parts of this.", "Các app khác đã trả lời được phần nào?"),
      body: [
        l("Three ideas came from products that sell something you receive later. None of the screens reviewed drew the delivery date against the start of the event, so that part had to be designed.", "Có ba ý học được từ những sản phẩm bán thứ mà người mua nhận sau. Tuy nhiên, trong các màn hình đã xem, chưa có app nào đặt hạn giao vé cạnh giờ sự kiện, nên phần đó phải tự thiết kế."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What it changed", "Áp dụng vào thiết kế"),
        rows: [
          { label: "SeatGeek, StubHub", before: l("Ticket conditions sit right above the button", "Điều kiện của vé nằm ngay trên nút bấm"), after: l("Three conditions on the ticket page, and right under the amount in checkout", "Ba điều kiện hiện ở trang vé, và ngay dưới số tiền ở checkout") },
          { label: "Agoda", before: l("A policy can be drawn as a timeline", "Chính sách có thể vẽ thành một đường thời gian"), after: l("The Gate line", "Gate line, đường thời gian tới giờ vào cổng") },
          { label: l("SeatGeek, after paying", "SeatGeek, sau khi trả tiền"), before: l("It says the seller has not confirmed yet", "App nói rõ đang chờ người bán"), after: l("“The ticket isn’t here yet”, with a deadline", "“The ticket isn’t here yet”, kèm hạn cụ thể") },
        ],
      },
      source: l("SeatGeek, StubHub and Agoda, reviewed from screenshots on Mobbin.", "SeatGeek, StubHub và Agoda, xem qua ảnh chụp trên Mobbin."),
    },
    {
      id: "gate",
      label: l("The Gate line", "Gate line"),
      title: l("Decision 1: draw the deadline next to the game.", "Quyết định 1: đặt hạn vé ngay cạnh giờ đấu."),
      body: [
        l("Ticketmaster does show the date, twice. A date on its own still leaves the comparing to you. The Gate line does it: a line to scale from today to the start of the game, with everything after the start in stripes.", "Thật ra Ticketmaster có ghi ngày, thậm chí ghi hai lần. Nhưng một ngày đứng riêng thì người mua vẫn phải tự so sánh. Gate line làm việc đó thay bạn: một đường vẽ đúng tỷ lệ từ hôm nay tới giờ đấu, phần nào nằm sau giờ đấu thì có sọc."),
        l("If the seller promises the day of the game but gives no time, the app says the ticket may arrive after the game starts. If the deadline is after the game, the ticket can’t be bought at all, and the button leads to other seats. The price is real: some orders are lost, and the line takes up height on a small screen.", "Nếu người bán hẹn đúng ngày đấu mà không ghi giờ, app báo rằng vé có thể về sau khi trận bắt đầu. Còn nếu hạn nằm sau trận thì app không bán tấm vé đó nữa, nút bấm sẽ dẫn sang ghế khác. Đổi lại, sàn mất một số đơn hàng, và đường này cũng tốn thêm chiều cao trên màn hình nhỏ."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { label: l("Same day, no time given", "Đúng ngày đấu, không ghi giờ"), image: `${pictures}/ticket.webp`, ratio: app, alt: l("Ticket page with the stadium, a black line up to the game with an amber stripe past it, and the words May arrive after the game starts. The button is Continue.", "Trang vé có hình sân, đường màu đen chạy tới giờ đấu, sọc cam sau giờ đấu và dòng May arrive after the game starts. Nút là Continue.") },
            { label: l("After the game: not sold", "Sau trận: không bán"), image: `${pictures}/ticket-late.webp`, ratio: app, alt: l("Ticket page titled This ticket can miss the game, with a black line and long red stripes after the game. The only button is See other seats in V512.", "Trang vé có tiêu đề This ticket can miss the game, đường màu đen và phần sọc đỏ dài sau giờ đấu. Chỉ có nút See other seats in V512.") },
          ],
          caption: l("Words always say what the colour says, so nobody has to read the line by colour alone.", "Màu nói gì thì chữ cũng nói lại điều đó, nên không ai phải đoán nghĩa chỉ bằng màu."),
        },
        {
          phones: true,
          pair: [
            { label: l("Dropped: a receipt", "Đã bỏ: dạng hoá đơn"), image: `${pictures}/look-a.webp`, ratio: app, alt: l("Checkout as a receipt: a large $10.00 and rows for seat, arrival, entry app, refunds, card and total.", "Checkout dạng hoá đơn: số $10.00 lớn, bên dưới là các dòng ghế, hạn vé, app vào cổng, hoàn tiền, thẻ và tổng tiền.") },
            { label: l("Chosen: the Gate line", "Đã chọn: Gate line"), image: `${pictures}/checkout-after.webp`, ratio: app, alt: l("Checkout with $10.00 at the top, the card and seat, then the Gate line, entry app and refunds.", "Checkout có $10.00 ở trên cùng, thẻ và ghế, rồi tới Gate line, app vào cổng và hoàn tiền.") },
          ],
          caption: l("The receipt is shorter, but the deadline becomes one row among ten.", "Dạng hoá đơn gọn hơn, tuy nhiên hạn vé chỉ còn là một dòng lẫn giữa nhiều dòng khác."),
        },
      ],
      source: l("Audit issue UX-01. The July 25 and July 28 versions are switched by hand in the prototype.", "Vấn đề UX-01 trong audit. Các trường hợp 25/7 và 28/7 được đổi bằng tay trong bản chạy thử."),
    },
    {
      id: "checkout",
      label: l("Checkout", "Checkout"),
      title: l("Decision 2: conditions first, insurance later.", "Quyết định 2: đưa điều kiện lên trước, lùi bảo hiểm lại sau."),
      body: [
        l("The longest thing in the current checkout is a $7 insurance offer for a $10 ticket. Here the amount comes first, and right under it are the answers to three questions: when it arrives, which app opens the gate, and that there are no refunds.", "Ở checkout hiện tại, phần dài nhất lại là lời mời mua bảo hiểm $7 cho tấm vé $10. Ở bản mới, số tiền đứng đầu, và ngay bên dưới là câu trả lời cho ba câu hỏi: vé về khi nào, vào cổng bằng app nào, và đơn này không được hoàn tiền."),
        l("Insurance becomes a switch that starts off, in 19 words, with the details one tap away. Turn it on and the total goes to $17.00, in two charges. In the current screens the total stays at $10.00, because the insurer charges the card separately.", "Bảo hiểm trở thành một công tắc tắt sẵn, chỉ còn 19 từ, muốn đọc kỹ thì chạm thêm một lần. Khi bật lên, tổng tiền thành $17.00 và app ghi rõ là hai lần trừ tiền, vì công ty bảo hiểm trừ thẻ riêng."),
        l("The trade-off is with the business. All six travel apps reviewed make you choose, so a switch that starts off will probably sell less insurance. How much less has not been measured.", "Đánh đổi ở đây nằm về phía business. Cả sáu app du lịch đã xem đều bắt người dùng phải chọn có hoặc không, nên để tắt sẵn nhiều khả năng sẽ bán được ít bảo hiểm hơn. Ít hơn bao nhiêu thì chưa đo được."),
      ],
      figures: [
        {
          early: true, phones: true,
          video: `${pictures}/checkout.mp4`, image: `${pictures}/ticket.webp`, ratio: app,
          alt: l("From the ticket page to checkout. Insurance is turned on and the total becomes $17.00, then off again. The terms are ticked, $10.00 is paid, and the order says the ticket isn’t here yet.", "Đi từ trang vé sang checkout. Bật bảo hiểm thì tổng thành $17.00, rồi tắt đi. Đánh dấu đồng ý điều khoản, trả $10.00, và đơn hàng báo vé chưa về."),
          caption: l("From the ticket to the order. Recorded from the prototype, no real payment.", "Từ trang vé tới đơn hàng. Quay từ bản chạy thử, không có thanh toán thật."),
        },
        {
          phones: true,
          pair: [
            { tone: "old", label: today, say: l("You must answer the insurance offer, and marketing emails are already ticked.", "Bắt buộc trả lời phần bảo hiểm, còn ô nhận email quảng cáo thì đánh dấu sẵn."), image: `${pictures}/insurance-before.webp`, ratio: old, alt: l("Insurance text, Added by 60,766 fans in the last 3 days, a Highly recommended yes option and a no option, then a ticked box for commercial emails.", "Đoạn chữ về bảo hiểm, dòng Added by 60,766 fans in the last 3 days, lựa chọn có gắn nhãn Highly recommended, lựa chọn không, rồi ô nhận email quảng cáo đã đánh dấu.") },
            { tone: "new", label: concept, say: l("Both are off until you turn them on, and the total follows.", "Cả hai đều tắt cho tới khi bạn bật, và tổng tiền thay đổi theo."), image: `${pictures}/insured.webp`, ratio: app, alt: l("Ticket insurance is on and team emails are off. The bill lists $5.00, $5.00 and $7.00 charged by Allianz, total $17.00.", "Bảo hiểm đang bật, email của đội đang tắt. Bảng tiền ghi $5.00, $5.00 và $7.00 do Allianz trừ, tổng $17.00.") },
          ],
          caption: l("The insurance step, before and after.", "Phần bảo hiểm, trước và sau."),
        },
      ],
      compare: {
        before: today,
        after: concept,
        rows: [
          { label: l("“No refunds” appears in", "“No refunds” nằm ở"), before: l("The sixth block of checkout", "Khối thứ sáu của checkout"), after: l("The second block, above the pay button, and the ticket page", "Khối thứ hai, ngay trên nút trả tiền, và cả trang vé") },
          { label: l("Choices required to pay", "Lựa chọn bắt buộc để trả tiền"), before: "3", after: "2" },
          { label: l("Boxes ticked for you", "Ô đánh dấu sẵn"), before: "1", after: "0" },
          { label: l("Words about insurance", "Số từ về bảo hiểm"), before: "211", after: l("19, or 61 with details open", "19, hoặc 61 khi mở chi tiết") },
        ],
      },
      source: l("Audit issues UX-02 to UX-06. Ticketmaster screen from Mobbin. These are counts from the screens, not results from users.", "Vấn đề UX-02 đến UX-06 trong audit. Màn Ticketmaster lấy từ Mobbin. Đây là số đếm trên màn hình, không phải kết quả với người dùng."),
    },
    {
      id: "waiting",
      label: l("After paying", "Sau khi trả tiền"),
      title: l("Decision 3: paid does not mean you have the ticket.", "Quyết định 3: trả tiền xong chưa có nghĩa là đã có vé."),
      body: [
        l("An early wireframe ended with “You’re going to Angels vs Astros!”. It felt good, and it could be untrue, because the ticket was still with the seller. Now the screen says “You’ve paid. The ticket isn’t here yet.” and shows who has to do what, and by when.", "Wireframe đầu tiên kết thúc bằng câu “You’re going to Angels vs Astros!”. Đọc thì vui, nhưng chưa chắc đúng, vì lúc đó vé vẫn đang ở chỗ người bán. Vì vậy, màn hình mới ghi “You’ve paid. The ticket isn’t here yet.”, rồi cho biết ai cần làm gì và hạn tới khi nào."),
        l("The cost is the small celebration after buying. There is also a screen for a seller who misses the deadline. It is the weakest one: it only opens support, because Ticketmaster’s compensation policy for this case was not verified.", "Đổi lại, người mua mất đi khoảnh khắc ăn mừng nho nhỏ. Ngoài ra còn một màn hình cho trường hợp người bán trễ hạn. Đây là màn hình yếu nhất, vì mới chỉ dẫn tới phần hỗ trợ: chính sách bồi hoàn của Ticketmaster trong trường hợp này chưa được kiểm chứng."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { label: l("Waiting for the seller", "Đang chờ người bán"), image: `${pictures}/waiting.webp`, ratio: app, alt: l("You’ve paid. The ticket isn’t here yet. A picture of a ticket beside a phone that is still empty, four steps with the second one active, and the seller’s date, July 27.", "You’ve paid. The ticket isn’t here yet. Hình tấm vé cạnh chiếc điện thoại còn trống, bốn bước đang ở bước hai, và hạn của người bán là 27/7.") },
            { label: l("The seller missed the deadline", "Người bán trễ hạn"), image: `${pictures}/missed.webp`, ratio: app, alt: l("The seller missed the deadline. Nothing arrived by July 27. The button is Get help with this order.", "The seller missed the deadline. Tới hết 27/7 vẫn chưa có vé. Nút là Get help with this order.") },
          ],
          caption: l("The same steps in both cases, and the ticket is still outside the phone, so it is clear where the order stopped.", "Cả hai trường hợp đều dùng chung các bước, và tấm vé vẫn nằm ngoài điện thoại, nên nhìn là biết đơn đang dừng ở đâu."),
        },
      ],
    },
    {
      id: "reflection",
      label: l("Results and lessons", "Kết quả và bài học"),
      title: l("The prototype works. Whether people read the line correctly is still open.", "Bản chạy thử đã xong, nhưng người mua có đọc đúng đường này không thì chưa biết."),
      body: [
        l("What exists: a prototype with 23 screen states, a design system for them, and the full four-week documentation. What does not: any test with buyers. It is also unknown how many resale tickets have a deadline after the event.", "Hiện đã có bản chạy thử với 23 trạng thái màn hình, design system đi kèm và tài liệu của cả bốn tuần. Còn thiếu là phần test với người mua thật. Mình cũng chưa biết có bao nhiêu vé bán lại có hạn nằm sau giờ sự kiện."),
        l("The next step is to give both versions to five people who have bought resale tickets, then ask three questions: when is the latest it can arrive, which app opens the gate, and can you get a refund. The proposed target is four out of five getting all three right.", "Bước tiếp theo là cho năm người từng mua vé bán lại dùng cả hai bản, rồi hỏi ba câu: vé về chậm nhất khi nào, mở app nào ở cổng, và có được hoàn tiền không. Mục tiêu đề xuất là bốn trên năm người trả lời đúng cả ba."),
        l("Two lessons stay with this project. Check that two screens belong to the same order before comparing their numbers. And read the resale policy before drawing the late-seller screen, not after.", "Dự án này để lại hai bài học. Một là phải chắc hai màn hình thuộc cùng một đơn hàng rồi mới so số. Hai là nên đọc kỹ chính sách bán lại trước khi vẽ màn hình người bán trễ hạn, chứ đừng để đến sau."),
      ],
      source: l("The Ticketmaster name and logo, and the other apps, belong to their owners. Screens of the current app are from Mobbin, used for comment.", "Tên, logo Ticketmaster và các app khác thuộc về chủ sở hữu tương ứng. Ảnh app hiện tại lấy từ Mobbin, dùng để bình luận."),
    },
  ],
};
