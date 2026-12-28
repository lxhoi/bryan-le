// Case study: Ticketmaster resale checkout redesign. Facts come from docs/ in the lxhoi/Ticketmaster repo.
// It is an independent concept with no user testing, so nothing here may claim a measured result.
// Screens of the current app are from Mobbin, with its credit bar cropped off. Every section that shows one names Mobbin in its source line. The Jul 25 deadline, today's date and the card are sample data.

import { ticketmasterClips as clip, ticketmasterShots as shot } from "./screens";
import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/ticketmaster";
const today = l("Ticketmaster today", "Ticketmaster hiện tại");
const concept = l("My redesign", "Bản mình thiết kế lại");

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
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Before, a date. After, an answer: will it arrive in time?", "Trước: một ngày để tự đoán. Sau: câu trả lời vé có kịp không."),
      body: [
        l("With a resale ticket you pay now and the seller sends it later. These three changes put the risks in front of you before you pay.", "Mua vé bán lại nghĩa là bạn trả tiền ngay, còn vé thì người bán gửi sau. Ba thay đổi dưới đây đưa những rủi ro đó ra trước mắt bạn, trước khi trả tiền."),
      ],
      highlights: {
        before: today,
        after: concept,
        items: [
          {
            to: "up-gate",
            title: l("See whether the ticket arrives before the game", "Thấy ngay vé có về trước trận đấu không"),
            before: { ...shot["ticket-before-app"], say: l("“Available by Jul 27”. The game is that evening. In time or not?", "“Available by Jul 27”. Trận đấu cũng tối hôm đó. Vậy có kịp không?") },
            after: { ...shot.ticket, say: l("“May arrive after the game starts”, drawn on one line.", "“May arrive after the game starts”, vẽ rõ trên một đường.") },
          },
          {
            to: "up-checkout",
            title: l("Read the conditions next to the amount", "Đọc được điều kiện ngay cạnh số tiền"),
            before: { ...shot["checkout-before"], say: l("Another date, Jul 28, and “the original provider’s app”. Which app?", "Lại một ngày khác, 28/7, và “app của nhà cung cấp gốc”. Là app nào?") },
            after: { ...shot["checkout-after"], say: l("When it arrives, which app opens the gate, no refunds. In one place.", "Vé về khi nào, vào cổng bằng app gì, không hoàn tiền. Tất cả ở một chỗ.") },
          },
          {
            to: "up-insurance",
            title: l("Choose the extras, instead of refusing them", "Muốn thêm gì thì bật, không phải đi từ chối"),
            before: { ...shot["insurance-before"], say: l("You must answer the insurance offer. The email box is already ticked.", "Bắt buộc trả lời phần bảo hiểm. Ô nhận email thì đánh dấu sẵn.") },
            after: { ...shot.insured, say: l("Two switches, both off until you turn them on.", "Hai công tắc, đều tắt cho tới khi bạn bật.") },
          },
        ],
      },
      source: l("Screens of the current app are from Mobbin, viewed December 28, 2026. In the last picture, insurance has been turned on to show the change.", "Màn hình app hiện tại lấy từ Mobbin, xem ngày 28/12/2026. Ở ảnh cuối, bảo hiểm đã được bật để bạn thấy thay đổi."),
    },
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("The game is on Jul 27. The ticket may arrive on Jul 28.", "Trận đấu ngày 27/7. Vé có thể về ngày 28/7."),
      body: [
        l("You buy a $10 resale ticket for Angels vs Astros, 6:38 PM on July 27. The ticket page says it arrives by July 27. At checkout, the same ticket says July 28, the day after the game, with no refunds. Neither screen points it out.", "Bạn mua một tấm vé bán lại giá $10 cho trận Angels gặp Astros, 18:38 ngày 27/7. Trang vé ghi vé về chậm nhất 27/7. Sang checkout, vẫn tấm vé đó lại ghi 28/7, tức là sau trận một ngày, mà đơn thì không hoàn tiền. Cả hai màn hình đều không nhắc gì."),
        l("So this concept follows one rule: anything that could make the ticket useless is shown before you pay.", "Vì vậy, concept này đi theo một nguyên tắc: điều gì có thể khiến tấm vé thành vô dụng thì phải cho người mua thấy trước khi trả tiền."),
      ],
      facts: true,
      source: l("Ticketmaster iOS, screens on Mobbin. Why the two dates differ is unknown; a time zone could be the cause.", "Ticketmaster iOS, xem trên Mobbin. Mình chưa biết vì sao hai ngày khác nhau, cũng có thể là do múi giờ."),
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("Three questions decide whether the ticket works.", "Ba câu hỏi quyết định tấm vé có dùng được không."),
      body: [
        l("The app does have the answers, but in three places, and the buyer has to put them together. Meanwhile a $7 insurance offer takes 211 words in the middle of checkout.", "App có câu trả lời, nhưng rải ở ba chỗ và người mua phải tự ghép lại. Trong khi đó, lời mời mua bảo hiểm $7 dài tới 211 từ lại nằm ngay giữa checkout."),
        l("I nearly told a different story. The price seemed to jump from $10 to $19.75, so I started with fees. Then I checked the teams and seats: those were two separate orders. In this one the price never changes, so I dropped that direction.", "Suýt nữa mình kể một câu chuyện khác. Ban đầu giá trông như nhảy từ $10 lên $19.75, nên mình đi theo hướng phí ẩn. Đến khi đối chiếu tên đội và số ghế thì hóa ra đó là hai đơn khác nhau. Ở đơn này giá không hề đổi, nên mình bỏ hẳn hướng đó."),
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
      title: l("How do other apps talk about something that arrives later?", "Các app khác nói về thứ “trả tiền trước, nhận sau” như thế nào?"),
      body: [
        l("Each app answered a part. None of the screens I saw put the delivery date next to the start of the event, so that part I had to design.", "Mỗi app trả lời được một phần. Nhưng trong những màn hình mình xem, chưa app nào đặt hạn giao vé cạnh giờ sự kiện, nên phần đó mình phải tự thiết kế."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What I changed", "Đổi gì trong thiết kế"),
        rows: [
          { label: "SeatGeek, StubHub", before: l("Ticket conditions sit right above the button", "Điều kiện của vé nằm ngay trên nút bấm"), after: l("Three conditions on the ticket page, and again under the amount in checkout", "Ba điều kiện hiện ở trang vé, và ngay dưới số tiền ở checkout") },
          { label: "Agoda", before: l("A policy can be drawn as a timeline", "Chính sách có thể vẽ thành một đường thời gian"), after: l("The Gate line, from today to the gate", "Gate line, đường thời gian từ hôm nay tới giờ vào cổng") },
          { label: l("SeatGeek, after paying", "SeatGeek, sau khi trả tiền"), before: l("It says the seller has not confirmed yet", "App nói rõ đang chờ người bán"), after: l("“The ticket isn’t here yet”, with a deadline", "“The ticket isn’t here yet”, kèm hạn cụ thể") },
        ],
      },
      source: l("SeatGeek, StubHub and Agoda, reviewed from screenshots on Mobbin.", "SeatGeek, StubHub và Agoda, xem qua ảnh chụp trên Mobbin."),
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("The receipt was shorter. The deadline got lost in it.", "Dạng hoá đơn gọn hơn, nhưng hạn vé lại chìm mất."),
      body: [
        l("I tried checkout two ways. As a receipt, everything fits in tidy rows, and the one thing that matters most becomes one row among ten. So I chose the other: draw the deadline, and let the rest stay quiet.", "Mình thử checkout theo hai cách. Dạng hoá đơn thì mọi thứ gọn trong từng dòng, nhưng điều quan trọng nhất lại thành một dòng lẫn giữa mười dòng khác. Vì vậy mình chọn cách còn lại: vẽ hẳn hạn vé ra, những phần khác lùi về sau."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { ...shot["look-a"], label: l("Dropped: a receipt", "Đã bỏ: dạng hoá đơn") },
            { ...shot["checkout-after"], label: l("Chosen: the Gate line", "Đã chọn: Gate line") },
          ],
          caption: l("The same order in both. Look for the arrival date.", "Cùng một đơn hàng. Bạn thử tìm hạn vé ở mỗi bên xem."),
        },
      ],
    },
    {
      id: "solution",
      label: l("Design solution", "Giải pháp thiết kế"),
      title: l("Three moments: looking, paying, waiting.", "Ba thời điểm: xem vé, trả tiền và chờ vé."),
      body: [
        l("Each has one decision. In the pairs, the dashed box marks the problem and the gold box marks the answer.", "Mỗi thời điểm có một quyết định. Trong mỗi cặp ảnh, khung nét đứt là chỗ có vấn đề, khung vàng là câu trả lời ở bản mới."),
      ],
    },
    {
      id: "gate",
      label: l("Looking at the ticket", "Xem vé"),
      title: l("Decision 1: draw the deadline next to the game.", "Quyết định 1: đặt hạn vé ngay cạnh giờ đấu."),
      body: [
        l("I call it the Gate line: a line to scale from today to the start of the game. Anything after the start is striped.", "Mình gọi đây là Gate line: một đường vẽ đúng tỷ lệ từ hôm nay tới giờ đấu. Phần nào nằm sau giờ đấu thì có sọc."),
      ],
      figures: [
        {
          id: "up-gate", phones: true,
          pair: [
            { ...shot["ticket-before-app"], label: today, tone: "old", say: l("A date on its own. You do the comparing.", "Một ngày đứng riêng, bạn phải tự so sánh.") },
            { ...shot.ticket, label: concept, tone: "new", say: l("The date against the game, in words and on a line.", "Hạn vé đặt cạnh giờ đấu, bằng cả chữ và hình.") },
          ],
          decision: {
            problem: l("Ticketmaster shows the date twice, but never says what it means for the game.", "Ticketmaster ghi ngày tới hai lần, nhưng không nói ngày đó có kịp trận đấu không."),
            choice: l("Compare for the buyer. If the deadline is after the game, the ticket isn’t sold and the button leads to other seats.", "So sánh thay người mua. Nếu hạn nằm sau trận thì app không bán vé đó nữa, nút bấm dẫn sang ghế khác."),
            dropped: l("A receipt with the date as one row.", "Dạng hoá đơn, hạn vé chỉ là một dòng."),
            cost: l("Some orders are lost, and the line takes height on a small screen.", "Sàn mất một số đơn, và đường này tốn chiều cao trên màn hình nhỏ."),
          },
        },
        {
          phones: true,
          pair: [
            { ...shot["checkout-after"], label: l("Same day: a warning, still sold", "Đúng ngày đấu: cảnh báo, vẫn bán") },
            { ...shot["ticket-late"], label: l("After the game: not sold", "Sau trận: không bán") },
          ],
          caption: l("Words always say what the colour says, so nobody has to read the line by colour alone.", "Màu nói gì thì chữ cũng nói lại điều đó, nên không ai phải đoán nghĩa chỉ bằng màu."),
        },
      ],
      source: l("Audit issue UX-01. Ticketmaster screen from Mobbin. The versions for each date are switched by hand in the prototype.", "Vấn đề UX-01 trong audit. Màn Ticketmaster lấy từ Mobbin. Các trường hợp ngày khác nhau được đổi bằng tay trong bản chạy thử."),
      child: true,
    },
    {
      id: "checkout",
      label: l("Paying", "Trả tiền"),
      title: l("Decision 2: conditions first, insurance later.", "Quyết định 2: điều kiện lên trước, bảo hiểm lùi lại sau."),
      body: [
        l("The longest thing in the current checkout is an offer for $7 of insurance on a $10 ticket. Now the amount comes first, and right under it what you are agreeing to.", "Ở checkout hiện tại, phần dài nhất lại là lời mời mua bảo hiểm $7 cho tấm vé $10. Ở bản mới, số tiền đứng đầu, ngay bên dưới là những gì bạn đang đồng ý."),
      ],
      figures: [
        {
          id: "up-checkout", phones: true,
          pair: [
            { ...shot["checkout-before"], label: today, tone: "old", say: l("A paragraph on delivery. “No refunds” is far below.", "Một đoạn văn về giao vé. “No refunds” nằm tít bên dưới.") },
            { ...shot["checkout-after"], label: concept, tone: "new", say: l("Arrival, entry app and refunds, right under the amount.", "Hạn vé, app vào cổng và hoàn tiền, ngay dưới số tiền.") },
          ],
        },
        {
          id: "up-insurance", phones: true,
          pair: [
            { ...shot["insurance-before"], label: today, tone: "old", say: l("An answer is required, and emails are ticked for you.", "Bắt buộc phải trả lời, còn email thì tự đánh dấu sẵn.") },
            { ...shot.insured, label: concept, tone: "new", say: l("Off until you turn them on, and the total follows.", "Tắt cho tới khi bạn bật, và tổng tiền đổi theo.") },
          ],
          decision: {
            problem: l("You can’t pay before answering an insurance offer of 211 words.", "Phải trả lời lời mời bảo hiểm dài 211 từ thì mới trả tiền được."),
            choice: l("A switch that starts off, in 19 words. Turn it on and the total becomes $17.00, in two charges.", "Một công tắc tắt sẵn, chỉ 19 từ. Bật lên thì tổng thành $17.00, ghi rõ là hai lần trừ tiền."),
            dropped: l("Making people choose yes or no, as all six travel apps I reviewed do.", "Bắt chọn có hoặc không, như cả sáu app du lịch mình đã xem."),
            cost: l("The business will probably sell less insurance. How much less is not measured.", "Nhiều khả năng sẽ bán được ít bảo hiểm hơn. Ít hơn bao nhiêu thì chưa đo được."),
          },
        },
        {
          ...clip.checkout, phones: true,
          caption: l("From the ticket to the order. Recorded from the prototype, no real payment.", "Từ trang vé tới đơn hàng. Quay từ bản chạy thử, không có thanh toán thật."),
        },
      ],
      compare: {
        before: today,
        after: concept,
        rows: [
          { label: l("“No refunds” appears in", "“No refunds” nằm ở"), before: l("The sixth block of checkout", "Khối thứ sáu của checkout"), after: l("The second block, and the ticket page", "Khối thứ hai, và cả trang vé") },
          { label: l("Choices required to pay", "Lựa chọn bắt buộc để trả tiền"), before: "3", after: "2" },
          { label: l("Boxes ticked for you", "Ô đánh dấu sẵn"), before: "1", after: "0" },
          { label: l("Words about insurance", "Số từ về bảo hiểm"), before: "211", after: l("19, or 61 with details open", "19, hoặc 61 khi mở chi tiết") },
        ],
      },
      source: l("Audit issues UX-02 to UX-06. Ticketmaster screens from Mobbin. These are counts from the screens, not results from users.", "Vấn đề UX-02 đến UX-06 trong audit. Màn Ticketmaster lấy từ Mobbin. Đây là số đếm trên màn hình, không phải kết quả với người dùng."),
      child: true,
    },
    {
      id: "waiting",
      label: l("Waiting for the ticket", "Chờ vé"),
      title: l("Decision 3: paid doesn’t mean you have the ticket.", "Quyết định 3: trả tiền xong chưa có nghĩa là đã có vé."),
      body: [
        l("My first wireframe ended with “You’re going to Angels vs Astros!”. Nice to read, and possibly untrue: the ticket was still with the seller.", "Wireframe đầu tiên của mình kết thúc bằng câu “You’re going to Angels vs Astros!”. Đọc thì vui, nhưng chưa chắc đúng, vì lúc đó vé vẫn đang ở chỗ người bán."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { ...shot.waiting, label: l("Waiting for the seller", "Đang chờ người bán") },
            { ...shot.missed, label: l("The seller missed the deadline", "Người bán trễ hạn") },
          ],
          caption: l("The same four steps in both cases, so it is clear where the order stopped.", "Cả hai trường hợp dùng chung bốn bước, nên nhìn là biết đơn đang dừng ở đâu."),
          decision: {
            problem: l("After paying, people may think everything is done.", "Trả tiền xong, người mua dễ nghĩ là đã xong hết."),
            choice: l("“You’ve paid. The ticket isn’t here yet.” Then who does what, and by when.", "“You’ve paid. The ticket isn’t here yet.” Sau đó là ai cần làm gì, hạn tới khi nào."),
            dropped: l("The congratulations screen.", "Màn hình chúc mừng."),
            cost: l("The small celebration is gone. And the late-seller screen only leads to support, because I couldn’t verify the compensation policy.", "Mất đi khoảnh khắc ăn mừng. Màn trễ hạn cũng mới chỉ dẫn tới hỗ trợ, vì mình chưa kiểm chứng được chính sách bồi hoàn."),
          },
        },
      ],
      child: true,
    },
    {
      id: "reflection",
      label: l("Results and lessons", "Kết quả và bài học"),
      title: l("The prototype works. Do buyers read the line correctly? Not known yet.", "Bản chạy thử đã xong. Người mua có đọc đúng không thì chưa biết."),
      body: [
        l("Next, I would show both versions to five people who have bought resale tickets and ask: when is the latest it can arrive, which app opens the gate, can you get a refund? The proposed target is four out of five getting all three right.", "Bước tiếp theo, mình muốn đưa cả hai bản cho năm người từng mua vé bán lại rồi hỏi ba câu: vé về chậm nhất khi nào, mở app nào ở cổng, có được hoàn tiền không. Mục tiêu đề xuất là bốn trên năm người trả lời đúng cả ba."),
      ],
      groups: [
        { title: l("Delivered", "Đã hoàn thành"), items: [l("Audit of six flows", "Audit sáu flow"), l("Prototype with 23 screen states", "Bản chạy thử với 23 trạng thái màn hình"), l("A design system for them", "Design system đi kèm")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("No test with buyers", "Chưa test với người mua thật"), l("Unknown how many resale tickets have a deadline after the event", "Chưa biết có bao nhiêu vé bán lại có hạn nằm sau sự kiện"), l("The compensation policy is not verified", "Chưa kiểm chứng được chính sách bồi hoàn")] },
        { title: l("Lessons", "Bài học rút ra"), items: [l("Check that two screens belong to the same order before comparing their numbers", "Phải chắc hai màn hình thuộc cùng một đơn rồi mới so số"), l("Read the resale policy before drawing the late-seller screen, not after", "Đọc kỹ chính sách bán lại trước khi vẽ màn hình người bán trễ hạn")] },
      ],
      source: l("The Ticketmaster name and logo, and the other apps, belong to their owners. Screens of the current app are from Mobbin, used for comment.", "Tên, logo Ticketmaster và các app khác thuộc về chủ sở hữu tương ứng. Ảnh app hiện tại lấy từ Mobbin, dùng để bình luận."),
    },
  ],
};
