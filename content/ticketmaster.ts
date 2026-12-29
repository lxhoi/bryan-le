// Case study: Ticketmaster resale checkout redesign. Facts come from docs/ in the lxhoi/Ticketmaster repo.
// It is an independent concept with no user testing, so nothing here may claim a measured result.
// Screens of the current app are from Mobbin, with its credit bar cropped off. Every section that shows one names Mobbin in its source line. The Jul 25 deadline, today's date and the card are sample data.

import { ticketmasterClips as clip, ticketmasterShots as shot } from "./screens";
import { ticketmasterCards } from "./cards";
import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/ticketmaster";
const today = l("Ticketmaster today", "Ticketmaster hiện tại");
const concept = l("My redesign", "Bản tôi thiết kế lại");

export const ticketmaster: Project = {
  slug: "ticketmaster",
  title: "Ticketmaster",
  status: l("Learning redesign 2026", "Redesign để học tập 2026"),
  summary: l(
    "A learning project: a redesign of buying a resale ticket, so you know whether it can arrive in time before you pay for it.",
    "Dự án học tập: thiết kế lại phần mua vé bán lại, để bạn biết vé có về kịp giờ hay không trước khi trả tiền.",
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
    { icon: "person", label: l("Role", "Vai trò"), value: "UX designer", note: l("Audit, competitor review, flows, screens", "Audit, nghiên cứu đối thủ, user flow, thiết kế màn hình") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: l("Figma, web prototype", "Figma, bản chạy thử trên web"), note: l("Prototype in HTML, CSS and JavaScript", "Bản chạy thử bằng HTML, CSS và JavaScript") },
    { icon: "talk", label: l("Brief", "Đề bài"), value: l("A four-week course outline", "Khung bài tập bốn tuần"), note: l("The app and the problem are my choice", "App và vấn đề do tôi chọn") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: "iOS", note: l("Keeps the logo, black bar and blue", "Giữ logo, thanh đen và màu xanh của app") },
    { icon: "people", label: l("Relation to Ticketmaster", "Liên hệ với Ticketmaster"), value: l("Redesign for learning", "Redesign để học tập"), note: l("Not made for, or connected to, Ticketmaster", "Không làm cho Ticketmaster, không liên quan tới sản phẩm gốc") },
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
        l("I made this redesign to learn. It has no connection to the original Ticketmaster or the company behind it.", "Đây là dự án redesign tôi làm để học tập, không liên quan gì đến dự án Ticketmaster gốc hay công ty đứng sau."),
      ],
      facts: true,
      source: l("Ticketmaster iOS, screens on Mobbin. Why the two dates differ is unknown; a time zone could be the cause.", "Ticketmaster iOS, xem trên Mobbin. Tôi chưa biết vì sao hai ngày khác nhau, cũng có thể là do múi giờ."),
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("Three questions decide whether the ticket works.", "Ba câu hỏi quyết định tấm vé có dùng được không."),
      body: [
        l("The app does have the answers, but in three places, and the buyer has to put them together. Meanwhile a $7 insurance offer takes 211 words in the middle of checkout.", "App có câu trả lời, nhưng rải ở ba chỗ và người mua phải tự ghép lại. Trong khi đó, lời mời mua bảo hiểm $7 dài tới 211 từ lại nằm ngay giữa checkout."),
        l("I nearly told a different story. The price seemed to jump from $10 to $19.75, so I started with fees. Then I checked the teams and seats: those were two separate orders. In this one the price never changes, so I dropped that direction.", "Suýt nữa tôi kể một câu chuyện khác. Ban đầu giá trông như nhảy từ $10 lên $19.75, nên tôi đi theo hướng phí ẩn. Đến khi đối chiếu tên đội và số ghế thì hóa ra đó là hai đơn khác nhau. Ở đơn này giá không hề đổi, nên tôi bỏ hẳn hướng đó."),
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
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("Who takes the risk when the ticket comes later?", "Vé về sau thì ai là người chịu rủi ro?"),
      body: [
        l("The buyer pays first and holds nothing yet. What worries them depends on why they are buying resale.", "Người mua trả tiền trước mà trong tay chưa có gì. Họ lo điều gì thì còn tùy vì sao họ mua vé bán lại."),
      ],
      compare: {
        before: l("Needs", "Cần gì"),
        after: l("So the design", "Nên thiết kế"),
        rows: [
          { label: l("Buying close to the game", "Người mua sát ngày"), before: l("To know whether it arrives before the start", "Biết vé có kịp giờ đấu không"), after: l("Shows time first, with the Gate line", "Cho thấy thời gian đầu tiên, bằng Gate line") },
          { label: l("Looking for a cheap seat", "Người săn vé rẻ"), before: l("To know exactly what will be charged", "Biết chính xác bị trừ bao nhiêu"), after: l("Keeps one amount, right beside the button", "Chỉ có một số tiền, nằm cạnh nút") },
          { label: l("First time buying resale", "Người lần đầu mua vé bán lại"), before: l("To understand why they paid and still have no ticket", "Hiểu vì sao trả tiền rồi mà chưa có vé"), after: l("Uses everyday words, no industry terms", "Dùng câu thường ngày, tránh từ của ngành") },
        ],
      },
      source: l("Personas inferred from roles in the audit. They are assumptions, nobody has been interviewed yet.", "Persona suy ra từ các vai trò trong audit. Đây là giả định, tôi chưa phỏng vấn ai."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("How do other apps talk about something that arrives later?", "Các app khác nói về thứ “trả tiền trước, nhận sau” như thế nào?"),
      body: [
        l("Each app answered a part. None of the screens I saw put the delivery date next to the start of the event, so that part I had to design.", "Mỗi app trả lời được một phần. Nhưng trong những màn hình tôi xem, chưa app nào đặt hạn giao vé cạnh giờ sự kiện, nên phần đó tôi phải tự thiết kế."),
      ],
      compare: {
        before: l("What I learned", "Tôi học được gì"),
        after: l("What I changed", "Tôi đổi gì trong thiết kế"),
        rows: [
          { label: "SeatGeek, StubHub", before: l("Ticket conditions sit right above the button", "Điều kiện của vé nằm ngay trên nút bấm"), after: l("Three conditions on the ticket page, and again under the amount in checkout", "Ba điều kiện hiện ở trang vé, và ngay dưới số tiền ở checkout") },
          { label: "Agoda", before: l("A policy can be drawn as a timeline", "Chính sách có thể vẽ thành một đường thời gian"), after: l("The Gate line, from today to the gate", "Gate line, đường thời gian từ hôm nay tới giờ vào cổng") },
          { label: l("SeatGeek, after paying", "SeatGeek, sau khi trả tiền"), before: l("It says the seller has not confirmed yet", "App nói rõ đang chờ người bán"), after: l("“The ticket isn’t here yet”, with a deadline", "“The ticket isn’t here yet”, kèm hạn cụ thể") },
        ],
      },
      source: l("SeatGeek, StubHub and Agoda, reviewed from screenshots on Mobbin.", "SeatGeek, StubHub và Agoda, xem qua ảnh chụp trên Mobbin."),
    },
    {
      id: "structure",
      label: l("Card sorting and structure", "Card sorting và IA"),
      title: l("The app sorts by department. Buyers sort by question.", "App xếp theo bộ phận, còn người mua nghĩ theo câu hỏi."),
      body: [
        l("The 33 cards use the buyer’s words, such as “Which app gets me in?”, and I sorted them into six groups. The groups came out as questions, not as delivery, payment and insurance. The three screens stay; four things moved.", "Bộ 33 thẻ viết bằng lời của người mua, ví dụ “Vào cổng bằng app nào”, tôi xếp thành sáu nhóm. Kết quả là sáu câu hỏi, chứ không phải giao vé, thanh toán, bảo hiểm như app đang chia. Ba màn hình vẫn giữ nguyên, chỉ có bốn chỗ được chuyển."),
      ],
      groups: [
        { title: l("Will this ticket work? 6 cards", "Vé này có dùng được không? 6 thẻ"), moved: true, items: [l("Arrival, entry app, refunds, now side by side", "Hạn vé, app vào cổng, hoàn tiền, giờ nằm cạnh nhau")] },
        { title: l("Where do I sit? 4 cards", "Tôi ngồi ở đâu? 4 thẻ"), items: [l("Section, row, place on the map", "Khu, hàng, vị trí trên sân")] },
        { title: l("What do I pay? 8 cards", "Tôi trả bao nhiêu? 8 thẻ"), items: [l("Total, fees, who charges the card", "Tổng tiền, phí, công ty nào trừ tiền")] },
        { title: l("Do I want anything else? 4 cards", "Tôi có muốn thêm gì không? 4 thẻ"), moved: true, items: [l("Insurance and emails, out of the main path", "Bảo hiểm và email, đưa ra khỏi luồng chính")] },
        { title: l("What do I agree to? 3 cards", "Tôi đồng ý gì? 3 thẻ"), items: [l("Terms, resale policy, privacy", "Điều khoản, chính sách bán lại, quyền riêng tư")] },
        { title: l("Where is my ticket? 8 cards", "Vé của tôi đang ở đâu? 8 thẻ"), moved: true, items: [l("Who has it, and until when", "Đang chờ ai, tới ngày nào")] },
      ],
      sort: {
        hard: {
          before: l("Could go in", "Phân vân giữa"),
          after: l("Where it went, and why", "Xếp vào đâu, vì sao"),
          rows: [
            { label: l("Can I get a refund?", "Có được hoàn tiền không"), before: l("What do I pay, or Will it work", "Tôi trả bao nhiêu, hoặc Vé có dùng được không"), after: l("Will it work. If the ticket comes late, this decides whether the money is lost", "Vé có dùng được không. Vé về trễ thì câu này quyết định bạn có mất tiền hay không") },
            { label: l("Other seats in this section", "Ghế khác trong cùng khu"), before: l("Will it work, or Where do I sit", "Vé có dùng được không, hoặc Tôi ngồi ở đâu"), after: l("Where do I sit. It only appears when the ticket would arrive after the game", "Tôi ngồi ở đâu. Chỉ hiện ra khi vé về sau giờ đấu") },
            { label: l("Who sells the insurance", "Ai bán bảo hiểm"), before: l("What do I pay, or Anything else", "Tôi trả bao nhiêu, hoặc Có muốn thêm gì không"), after: l("Anything else. You need it while deciding to add insurance; the charge is listed again with the total", "Có muốn thêm gì không. Bạn cần biết lúc cân nhắc mua, còn khoản trừ thì nhắc lại ở phần tổng tiền") },
            { label: l("Have I paid yet?", "Tôi đã trả tiền chưa"), before: l("What do I pay, or Where is my ticket", "Tôi trả bao nhiêu, hoặc Vé đang ở đâu"), after: l("Where is my ticket. You ask this after paying, while you wait", "Vé đang ở đâu. Câu này xuất hiện sau khi trả tiền, trong lúc chờ vé") },
            { label: l("The seller’s deadline", "Người bán phải gửi trước ngày nào"), before: l("Will it work, or Where is my ticket", "Vé có dùng được không, hoặc Vé đang ở đâu"), after: l("Where is my ticket. It is the same date as on the ticket page, but now you use it to wait", "Vé đang ở đâu. Cùng một ngày với hạn vé lúc mua, nhưng giờ bạn dùng nó để biết phải chờ tới khi nào") },
          ],
        },
        cards: ticketmasterCards,
      },
      compare: {
        before: l("Today", "App hiện tại"),
        after: l("Proposed structure", "IA đề xuất"),
        rows: [
          { label: l("Refunds", "Hoàn tiền"), before: l("With the total, in the last block", "Đi cùng tổng tiền, ở khối cuối"), after: l("Beside the arrival date. Both answer “will this ticket work?”", "Đứng cạnh hạn vé, vì cả hai cùng trả lời câu “vé này có dùng được không”") },
          { label: l("The three conditions", "Ba điều kiện của vé"), before: l("Spread over checkout", "Rải rác trong checkout"), after: l("On the ticket page, then again at the top of checkout", "Có ở trang vé, rồi nhắc lại ở đầu checkout") },
          { label: l("Insurance and emails", "Bảo hiểm và email"), before: l("Two blocks in the middle of paying", "Hai khối chắn giữa lúc trả tiền"), after: l("One block, Optional extras", "Gộp thành một khối Optional extras") },
          { label: l("The order", "Đơn hàng"), before: l("No screen seen for a resale ticket", "Chưa thấy màn riêng cho vé bán lại"), after: l("Four steps: paid, seller sends, you accept, the gate", "Bốn bước: đã trả, người bán gửi, bạn nhận, ra cổng") },
        ],
      },
      source: l("33 cards from the function list, which I sorted myself. This is an internal sort, not a result with participants, and it has not been validated with users.", "Bộ 33 thẻ lấy từ function list, do tôi tự xếp. Đây là bản xếp nội bộ, không phải kết quả với người tham gia, và chưa kiểm chứng với người dùng."),
      child: true,
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("The receipt was shorter. The deadline got lost in it.", "Dạng hoá đơn gọn hơn, nhưng hạn vé lại chìm mất."),
      body: [
        l("I tried checkout two ways. As a receipt, everything fits in tidy rows, and the one thing that matters most becomes one row among ten. So I chose the other: draw the deadline, and let the rest stay quiet.", "Tôi thử checkout theo hai cách. Dạng hoá đơn thì mọi thứ gọn trong từng dòng, nhưng điều quan trọng nhất lại thành một dòng lẫn giữa mười dòng khác. Vì vậy tôi chọn cách còn lại: vẽ hẳn hạn vé ra, những phần khác lùi về sau."),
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
      id: "system",
      label: "Design system",
      title: l("Green, amber and red answer one question only.", "Xanh lá, cam và đỏ chỉ trả lời đúng một câu hỏi."),
      body: [
        l("In the current app, the Place Order button and the “Great choice!” praise share the same green. If green can mean “buy” and “well done”, it can’t also mean “your ticket will arrive in time”.", "Ở app hiện tại, nút Place Order và lời khen “Great choice!” dùng chung một màu xanh lá. Xanh lá đã vừa là “mua đi” vừa là “chọn hay lắm” thì không thể nói thêm “vé sẽ về kịp”."),
        l("So buttons are blue, and green, amber and red are kept for arrival, finished steps and errors. The rest is small on purpose: 16 colours, 12 text styles and 14 components, only what three screens need.", "Vì vậy nút bấm dùng xanh dương, còn xanh lá, cam và đỏ để dành cho hạn vé, bước đã xong và lỗi. Phần còn lại tôi cố ý giữ nhỏ: 16 màu, 12 kiểu chữ và 14 component, vừa đủ cho ba màn hình."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { ...shot["ticket-ontime"], label: l("Two days early: green", "Sớm hai ngày: xanh lá") },
            { ...shot.ticket, label: l("Same day: amber stripes", "Đúng ngày đấu: sọc cam") },
          ],
          caption: l("One component, the Gate line. The colour, the stripes, the picture and the sentence change together. Jul 25 is sample data.", "Cùng một component là Gate line. Màu, sọc, hình và câu chữ cùng đổi theo. Hạn 25/7 là dữ liệu mẫu."),
        },
      ],
      compare: {
        before: l("Rule", "Nguyên tắc"),
        after: l("Why", "Vì sao"),
        rows: [
          { label: "Gate line", before: l("Drawn to scale. A date with no time counts until 11:59 PM", "Vẽ đúng tỷ lệ. Chỉ có ngày mà không có giờ thì tính tới 23:59"), after: l("Better to warn once too often than to promise a ticket that comes late", "Thà cảnh báo dư còn hơn hứa một tấm vé về trễ") },
          { label: l("Stripes", "Sọc"), before: l("Time after the start is always striped", "Phần sau giờ đấu luôn có sọc"), after: l("Clear even if you can’t tell the colours apart", "Người khó phân biệt màu vẫn hiểu được") },
          { label: l("Amber", "Màu cam"), before: l("Changed from #F2A11D to #B06000", "Đổi từ #F2A11D sang #B06000"), after: l("On white, contrast went from 2.12:1 to over 4.5:1", "Trên nền trắng, tương phản tăng từ 2,12:1 lên trên 4,5:1") },
          { label: l("Buttons", "Nút bấm"), before: l("Say what will happen: “Pay $10.00”", "Ghi rõ việc sắp xảy ra: “Pay $10.00”"), after: l("“Place Order” doesn’t say how much", "“Place Order” không cho biết trả bao nhiêu") },
        ],
      },
      palettes: [
        {
          title: l("Four colours, one job each", "Bốn màu, mỗi màu một việc"),
          colors: [
            { hex: "#024DDF", use: l("Buttons, links, the current step", "Nút, link, bước hiện tại") },
            { hex: "#0B6B3F", use: l("Arrives before the game", "Vé về trước trận") },
            { hex: "#B06000", use: l("May arrive after the start", "Có thể về sau giờ đấu") },
            { hex: "#B3171F", use: l("Arrives after the game, errors", "Về sau trận, lỗi") },
          ],
        },
      ],
      source: l("Rules borrowed from Ant Design v6: role-based names, component states, errors shown in place. The blue was sampled from the app’s screens. Typeface: Figtree. Contrast follows WCAG 2.2.", "Mượn quy tắc từ Ant Design v6: đặt tên theo vai trò, trạng thái của component, báo lỗi ngay tại chỗ. Màu xanh dương lấy mẫu từ ảnh màn hình của app. Font: Figtree. Tương phản tính theo WCAG 2.2."),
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
        l("I call it the Gate line: a line to scale from today to the start of the game. Anything after the start is striped.", "Tôi gọi đây là Gate line: một đường vẽ đúng tỷ lệ từ hôm nay tới giờ đấu. Phần nào nằm sau giờ đấu thì có sọc."),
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
            dropped: l("Making people choose yes or no, as all six travel apps I reviewed do.", "Bắt chọn có hoặc không, như cả sáu app du lịch tôi đã xem."),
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
        l("My first wireframe ended with “You’re going to Angels vs Astros!”. Nice to read, and possibly untrue: the ticket was still with the seller.", "Wireframe đầu tiên của tôi kết thúc bằng câu “You’re going to Angels vs Astros!”. Đọc thì vui, nhưng chưa chắc đúng, vì lúc đó vé vẫn đang ở chỗ người bán."),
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
            cost: l("The small celebration is gone. And the late-seller screen only leads to support, because I couldn’t verify the compensation policy.", "Mất đi khoảnh khắc ăn mừng. Màn trễ hạn cũng mới chỉ dẫn tới hỗ trợ, vì tôi chưa kiểm chứng được chính sách bồi hoàn."),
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
        l("Next, I would show both versions to five people who have bought resale tickets and ask: when is the latest it can arrive, which app opens the gate, can you get a refund? The proposed target is four out of five getting all three right.", "Bước tiếp theo, tôi muốn đưa cả hai bản cho năm người từng mua vé bán lại rồi hỏi ba câu: vé về chậm nhất khi nào, mở app nào ở cổng, có được hoàn tiền không. Mục tiêu đề xuất là bốn trên năm người trả lời đúng cả ba."),
      ],
      groups: [
        { title: l("Delivered", "Đã hoàn thành"), items: [l("Audit of six flows", "Audit sáu flow"), l("Prototype with 23 screen states", "Bản chạy thử với 23 trạng thái màn hình"), l("A design system with 14 components", "Design system với 14 component"), l("33 sorted cards and a proposed structure", "33 thẻ đã xếp nhóm và IA đề xuất")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("No test with buyers, and the personas are assumptions", "Chưa test với người mua thật, persona cũng mới là giả định"), l("The card sort is internal, not validated with users", "Card sorting là bản xếp nội bộ, chưa kiểm chứng với người dùng"), l("Unknown how many resale tickets have a deadline after the event", "Chưa biết có bao nhiêu vé bán lại có hạn nằm sau sự kiện"), l("The compensation policy is not verified", "Chưa kiểm chứng được chính sách bồi hoàn")] },
        { title: l("Lessons", "Bài học rút ra"), items: [l("Check that two screens belong to the same order before comparing their numbers", "Phải chắc hai màn hình thuộc cùng một đơn rồi mới so số"), l("Read the resale policy before drawing the late-seller screen, not after", "Đọc kỹ chính sách bán lại trước khi vẽ màn hình người bán trễ hạn")] },
      ],
      source: l("The Ticketmaster name and logo, and the other apps, belong to their owners. Screens of the current app are from Mobbin, used for comment.", "Tên, logo Ticketmaster và các app khác thuộc về chủ sở hữu tương ứng. Ảnh app hiện tại lấy từ Mobbin, dùng để bình luận."),
    },
  ],
};
