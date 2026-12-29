// Case study: one page of Faire's web app, the cart that holds several brands. Facts come from docs/ in the lxhoi/faire repo and from Faire screens on Mobbin.
// It is an independent concept with no user testing, so nothing here may claim a measured result.
// Scope is the cart only. Shipping of $16 and $12, the three cloth sets and Three Bluebirds' ship time are sample data. Product photos and logos belong to the brands.

import { faireShots as shot } from "./screens";
import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/faire";
const today = l("Faire today", "Faire hiện tại");
const concept = l("My redesign", "Bản tôi thiết kế lại");

export const faire: Project = {
  slug: "faire",
  title: "Faire",
  summary: l(
    "A learning project: a redesign of one page, the wholesale cart with several brands in it, so what you tick is what gets added up and what you pay for.",
    "Dự án học tập: thiết kế lại đúng một trang, giỏ hàng sỉ chứa nhiều thương hiệu, để thứ bạn tick là thứ được cộng tiền và cũng là thứ bạn thanh toán.",
  ),
  art: "tiles",
  image: `${pictures}/thumb.webp`,
  video: {
    src: `${pictures}/thumb.mp4`,
    alt: l(
      "The new cart on desktop and phone. Brands are ticked and the total follows, a set of cloths is added to reach a brand’s minimum, then the decision flow and the phone version.",
      "Giỏ hàng mới trên máy tính và điện thoại. Tick thương hiệu thì tổng đổi theo, thêm một bộ khăn để đủ mức tối thiểu, sau đó là luồng quyết định và bản trên điện thoại.",
    ),
  },
  thumb: { src: `${pictures}/thumb.mp4`, poster: `${pictures}/thumb.webp` },
  ratio: 4 / 3,
  meta: [
    { icon: "person", label: l("Role", "Vai trò"), value: "UX designer", note: l("Audit, pattern review, flows, interface, prototype", "Audit, xem pattern, flow, giao diện, bản chạy thử") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: l("Web, desktop first", "Web, ưu tiên máy tính"), note: l("Also works down to 360 px wide", "Co được xuống màn hình rộng 360 px") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: l("Mobbin, Figma, web prototype", "Mobbin, Figma, bản chạy thử trên web"), note: l("Prototype in HTML, CSS and JavaScript", "Bản chạy thử bằng HTML, CSS và JavaScript") },
    { icon: "people", label: l("Relation to Faire", "Liên hệ với Faire"), value: l("Redesign for learning", "Redesign để học tập"), note: l("Not made for, or connected to, Faire", "Không làm cho Faire, không liên quan tới sản phẩm gốc") },
    { icon: "flask", label: l("Status", "Tình trạng"), value: l("Working prototype", "Bản chạy thử"), note: l("Some sample data, not tested with users yet", "Có dữ liệu mẫu, chưa test với người dùng") },
    {
      icon: "layers", label: l("Scope", "Phạm vi"), value: l("The cart page only", "Chỉ trang giỏ hàng"),
      items: [
        { icon: "check", text: l("Choosing brands and reading the total", "Chọn thương hiệu và đọc tổng tiền") },
        { icon: "layers", text: l("Reaching a brand’s minimum", "Thêm hàng cho đủ mức tối thiểu") },
        { icon: "screen", text: l("Seeing shipping before checkout", "Xem phí ship trước khi thanh toán") },
      ],
    },
  ],
  sections: [
    {
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("A cart whose numbers you can add up yourself.", "Một giỏ hàng mà bạn tự cộng lại được."),
      body: [
        l("Faire is a wholesale marketplace. One cart can hold several brands, and each has its own minimum order, discount and shipping. These are the three places where the new cart differs most.", "Faire là chợ bán sỉ trên web. Một giỏ có thể chứa hàng của nhiều thương hiệu, mỗi nơi có mức đặt tối thiểu, giảm giá và phí ship riêng. Đây là ba chỗ giỏ hàng mới khác bản cũ nhiều nhất."),
      ],
      highlights: {
        before: today,
        after: concept,
        items: [
          {
            to: "up-total",
            title: l("See what the total is made of", "Thấy rõ tổng tiền gồm những gì"),
            before: { ...shot["total-before"], say: l("Lady May Tallow comes to $72 and Annie B’s to $18, which makes $90. The bar says $98.", "Lady May Tallow là $72, Annie B’s là $18, cộng lại $90. Thanh dưới lại ghi $98.") },
            after: { ...shot.after, say: l("One line per ticked brand, one for the discount, one button.", "Mỗi thương hiệu được tick một dòng, giảm giá một dòng, và một nút duy nhất.") },
          },
          {
            to: "up-minimum",
            title: l("Know how to reach a brand’s minimum", "Biết cách thêm cho đủ mức tối thiểu"),
            before: { ...shot["minimum-before"], say: l("“$96 to go”, next to a locked button.", "“$96 to go”, nằm cạnh một nút bị khóa.") },
            after: { ...shot["minimum-after"], say: l("What to add is right there, and one set says it reaches the minimum.", "Hàng để thêm nằm ngay bên dưới, món nào đủ mức thì ghi rõ.") },
          },
          {
            to: "up-shipping",
            title: l("See shipping while you can still change your mind", "Thấy phí ship khi vẫn còn kịp đổi ý"),
            before: { ...shot["shipping-before"], say: l("$14 appears at checkout. The order goes from $18 to $32.", "$14 chỉ hiện ở bước thanh toán. Đơn từ $18 thành $32.") },
            after: { ...shot["shipping-after"], say: l("A ZIP code in the cart is enough for an estimate.", "Nhập mã ZIP ngay trong giỏ là có số ước tính.") },
          },
        ],
      },
      source: l("Faire screens are from Mobbin, dated January 2025 and viewed December 29, 2026. The new screens are from my prototype.", "Màn hình Faire lấy từ Mobbin, ngày trên màn hình là tháng 1/2025, xem ngày 29/12/2026. Màn hình mới chụp từ bản chạy thử của tôi."),
    },
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("Nothing is ticked, yet the cart asks for $98.", "Chưa tick gì mà giỏ hàng đã đòi $98."),
      body: [
        l("On Faire’s cart, all three brands are unticked. The bar below still says two brands are ready, shows $98 and offers to check out both. So the checkbox, the total and the button each tell you something different about what you are buying.", "Trên giỏ hàng của Faire, cả ba thương hiệu đều chưa được tick. Vậy mà thanh bên dưới vẫn báo hai thương hiệu đã sẵn sàng, ghi $98 và mời thanh toán cả hai. Ô tick, tổng tiền và nút thanh toán đang nói ba điều khác nhau về thứ bạn sắp mua."),
        l("The redesign follows one rule: what is ticked is what is added up, and what is added up is what you pay for.", "Bản thiết kế lại đi theo một nguyên tắc: thứ được tick là thứ được cộng tiền, và thứ được cộng tiền là thứ bạn thanh toán."),
        l("I made this redesign to learn. It has no connection to the original Faire or the company behind it.", "Đây là dự án redesign tôi làm để học tập, không liên quan gì đến sản phẩm Faire gốc hay công ty đứng sau."),
      ],
      facts: true,
      source: l("Read from Faire’s cart on Mobbin. I worked from screenshots, not from the live product, which may have changed since.", "Đọc từ giỏ hàng của Faire trên Mobbin. Tôi làm việc trên ảnh chụp, không thao tác trên sản phẩm thật, và giao diện hiện nay có thể đã khác."),
    },
    {
      id: "scope",
      label: l("Scope", "Phạm vi"),
      title: l("From opening the cart to pressing checkout.", "Từ lúc mở giỏ đến khi bấm thanh toán."),
      body: [
        l("Everything after the checkout button belongs to Faire. I looked at it only to see what the cart had failed to say earlier.", "Mọi thứ sau nút thanh toán vẫn là của Faire. Tôi chỉ xem các màn đó để biết giỏ hàng đã quên nói gì từ trước."),
      ],
      groups: [
        { title: l("In scope", "Trong phạm vi"), moved: true, items: [l("Ticking brands, the total and the checkout button", "Tick thương hiệu, tổng tiền và nút thanh toán"), l("Brands below their minimum order", "Thương hiệu chưa đủ mức tối thiểu"), l("Shipping estimate, save for later, undo", "Ước tính phí ship, để dành, hoàn tác")] },
        { title: l("Kept from Faire", "Giữ lại của Faire"), items: [l("Items grouped by brand", "Hàng gom theo thương hiệu"), l("The bar showing progress to the minimum", "Thanh tiến độ tới mức tối thiểu"), l("Charcoal colour, serif headings, open spacing", "Màu than, tiêu đề chữ có chân, bố cục thoáng")] },
        { title: l("Out of scope", "Ngoài phạm vi"), items: [l("Address, payment and store verification", "Địa chỉ, thanh toán và xác minh cửa hàng"), l("Product and brand pages", "Trang sản phẩm và trang thương hiệu"), l("Faire’s own mobile app", "App di động của Faire")] },
        { title: l("Not designed yet", "Chưa thiết kế"), items: [l("Searching the cart and choosing a ship date", "Tìm trong giỏ và chọn ngày giao"), l("Promo codes", "Mã khuyến mãi"), l("Carts with more than ten brands", "Giỏ có hơn mười thương hiệu")] },
      ],
      child: true,
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("It looked like too many buttons. It was the arithmetic.", "Tưởng là thừa nút, hóa ra vướng ở phép cộng."),
      body: [
        l("The person here is a small shop owner restocking from several brands. Before paying, they need two answers: who am I ordering from, and how much will it cost?", "Người dùng ở đây là chủ một cửa hàng nhỏ, nhập hàng từ nhiều thương hiệu. Trước khi trả tiền, họ cần biết hai điều: mình đang đặt của ai, và hết bao nhiêu?"),
        l("At first I took this for a tidying job, with four checkout buttons on one page. Then I tried to add up the total. With each brand opened, Annie B’s comes to $18 and Lady May Tallow to $72. That is $90, not $98. If I can’t explain the number with time to spare, I doubt a busy shop owner can.", "Ban đầu tôi nghĩ chỉ cần dọn bớt, vì một trang có tới bốn nút thanh toán. Rồi tôi thử cộng lại tổng tiền. Mở chi tiết từng thương hiệu thì Annie B’s là $18, Lady May Tallow là $72. Cộng lại được $90, không phải $98. Tôi ngồi tính kỹ mà còn không giải thích được, thì một chủ cửa hàng đang vội lại càng khó."),
      ],
      compare: {
        before: l("What the screens show", "Màn hình cho thấy gì"),
        after: l("Why it matters", "Vì sao đáng lo"),
        rows: [
          { label: l("Checkbox", "Ô tick"), before: l("Three empty boxes, and a button that says “Checkout 2 brands”", "Ba ô đều trống, còn nút ghi “Checkout 2 brands”"), after: l("You could order from a brand you didn’t mean to", "Bạn có thể đặt nhầm thương hiệu") },
          { label: l("Total", "Tổng tiền"), before: l("Brand totals make $90, the bar says $98", "Tổng từng thương hiệu cộng lại $90, thanh dưới ghi $98"), after: l("You can’t check the number before paying", "Bạn không kiểm tra được con số trước khi trả tiền") },
          { label: l("Minimum order", "Mức tối thiểu"), before: l("“$99 minimum • $96 to go” and a locked button. More items from the brand are behind “Show details”", "“$99 minimum • $96 to go” kèm nút bị khóa. Hàng khác của thương hiệu nằm sau “Show details”"), after: l("It says what is missing, not what to do", "Nói còn thiếu, nhưng không nói phải làm gì") },
          { label: l("Shipping", "Phí ship"), before: l("“TBD” in the cart, $14 at checkout", "Trong giỏ ghi “TBD”, tới bước thanh toán là $14"), after: l("$14 on an $18 order, after the address form is filled in", "Thêm $14 vào đơn $18, khi đã điền xong địa chỉ") },
        ],
      },
      source: l("Heuristic audit of Faire’s “Purchase an item” flow on Mobbin, adding up every number I could see. The effect on shop owners is a hypothesis. I don’t know how Faire arrives at $98; it may have a reason the screens don’t show.", "Audit theo heuristic trên flow “Purchase an item” của Faire ở Mobbin, cộng thử mọi con số nhìn thấy. Ảnh hưởng tới chủ cửa hàng mới là giả thuyết. Tôi không biết Faire tính ra $98 bằng cách nào, có thể có lý do mà màn hình không thể hiện."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Four carts had each solved one part.", "Bốn giỏ hàng khác, mỗi nơi đã giải được một phần."),
      body: [
        l("I looked for products that face the same questions, even if they sell something else. No single one covered everything, so I took one idea from each and left the rest.", "Tôi tìm những sản phẩm gặp cùng câu hỏi, kể cả khi họ bán thứ khác. Không nơi nào giải hết, nên tôi lấy ở mỗi nơi một ý và bỏ lại phần còn lại."),
      ],
      compare: {
        before: l("What I learned", "Tôi học được gì"),
        after: l("What I changed", "Tôi đổi gì trong thiết kế"),
        rows: [
          { label: "Klook", before: l("“Subtotal (3)” matches the three ticked items", "“Subtotal (3)” khớp đúng ba mục đang tick"), after: l("The tick drives the total and the button", "Ô tick quyết định cả tổng tiền lẫn nút thanh toán") },
          { label: "Blue Apron", before: l("“Add $5.02 to reach the $25 order minimum”", "“Add $5.02 to reach the $25 order minimum”"), after: l("“$96 to go” becomes “Add $96.00 to order from this brand”", "“$96 to go” thành “Add $96.00 to order from this brand”") },
          { label: "Instacart", before: l("Suggested items with an Add button inside the cart, but no reason given", "Gợi ý hàng có nút Add ngay trong giỏ, nhưng không nói vì sao gợi ý"), after: l("Only items from the brand that is short, marked when they reach the minimum", "Chỉ gợi ý hàng của thương hiệu đang thiếu, món nào đủ mức thì ghi rõ") },
          { label: "DoorDash", before: l("Every fee has its own line. A banner then claims savings that don’t match the discount line", "Mỗi khoản phí một dòng. Nhưng banner tiết kiệm lại không khớp với dòng giảm giá"), after: l("Separate lines, no savings banner", "Tách từng dòng, không có banner tiết kiệm") },
        ],
      },
      source: l("Klook, Blue Apron, Instacart and DoorDash, from screenshots on Mobbin.", "Klook, Blue Apron, Instacart và DoorDash, xem qua ảnh chụp trên Mobbin."),
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("One rule, and two groups of brands.", "Một nguyên tắc, hai nhóm thương hiệu."),
      body: [
        l("If the tick is the only switch, a brand that can’t be ordered yet shouldn’t have one. So the cart splits in two: brands ready to order, already ticked, and brands below their minimum, which are not in the total.", "Nếu ô tick là công tắc duy nhất thì thương hiệu chưa đặt được không nên có ô tick. Vì vậy giỏ hàng chia làm hai: nhóm sẵn sàng đặt, được tick sẵn, và nhóm chưa đủ mức tối thiểu, không tính vào tổng."),
      ],
      flows: [
        { title: l("Ordering from a brand that is ready", "Đặt hàng từ thương hiệu đã sẵn sàng"), steps: [{ text: l("Open the cart, ready brands are ticked", "Mở giỏ, thương hiệu sẵn sàng đã được tick") }, { text: l("Is this what I want to order?", "Đây có đúng là thứ tôi muốn đặt?"), ask: true }, { text: l("Untick a brand, the total changes at once", "Bỏ tick một thương hiệu, tổng đổi ngay") }, { text: l("Check out the number of brands on the button", "Thanh toán đúng số thương hiệu ghi trên nút") }] },
        { title: l("Ordering from a brand below its minimum", "Đặt hàng từ thương hiệu chưa đủ mức"), steps: [{ text: l("See how much is missing", "Thấy còn thiếu bao nhiêu") }, { text: l("Add an item from the same brand", "Thêm hàng của chính thương hiệu đó") }, { text: l("Is the minimum reached?", "Đã đủ mức chưa?"), ask: true }, { text: l("The brand moves up, ticked, with an Undo", "Thương hiệu chuyển lên nhóm trên, được tick, kèm Undo") }] },
      ],
      palettes: [
        {
          title: l("A colour only where it says something", "Chỉ dùng màu khi màu có điều cần nói"),
          colors: [
            { hex: "#333333", use: l("Text, and the one checkout button", "Chữ và nút thanh toán duy nhất") },
            { hex: "#8A4A21", use: l("Money taken off", "Khoản tiền được giảm") },
            { hex: "#40664A", use: l("Progress to the minimum", "Tiến độ tới mức tối thiểu") },
            { hex: "#A3200D", use: l("Something to fix, such as a wrong ZIP", "Lỗi cần sửa, ví dụ sai mã ZIP") },
          ],
        },
      ],
      source: l("Colours sampled from Faire screens on Mobbin, not from its brand guidelines. Newsreader and Figtree stand in for Faire’s typefaces.", "Màu lấy mẫu từ màn hình Faire trên Mobbin, không phải từ brand guideline. Newsreader và Figtree là font thay thế cho chữ của Faire."),
    },
    {
      id: "solution",
      label: l("Design solution", "Giải pháp thiết kế"),
      title: l("Three decisions about one cart.", "Ba quyết định cho một giỏ hàng."),
      body: [
        l("In the pairs, the dashed box marks the problem and the gold box marks the answer.", "Trong mỗi cặp ảnh, khung nét đứt là chỗ có vấn đề, khung vàng là câu trả lời ở bản mới."),
      ],
    },
    {
      id: "total",
      label: l("Choosing and adding up", "Chọn và cộng tiền"),
      title: l("Decision 1: one button, and it counts the ticks.", "Quyết định 1: một nút duy nhất, đếm theo ô tick."),
      body: [
        l("Brands that can be ordered start ticked. Each one is a line in the summary, and the button says how many you are paying for.", "Thương hiệu đặt được thì tick sẵn. Mỗi thương hiệu là một dòng trong bảng tóm tắt, và nút ghi rõ bạn đang trả tiền cho mấy thương hiệu."),
      ],
      figures: [
        {
          id: "up-total",
          pair: [
            { ...shot.before, label: today, tone: "old", say: l("Empty boxes on the left, “Checkout 2 brands” at the bottom.", "Bên trái là các ô trống, bên dưới là “Checkout 2 brands”.") },
            { ...shot.after, label: concept, tone: "new", say: l("Two ticks, two lines, “Check out 2 brands”.", "Hai ô tick, hai dòng tiền, “Check out 2 brands”.") },
          ],
          decision: {
            problem: l("Checkboxes and four buttons all answer “what am I buying?”, each in its own way.", "Ô tick và bốn nút thanh toán cùng trả lời câu “tôi đang mua gì”, mỗi thứ một kiểu."),
            choice: l("Ready brands start ticked, and one button follows the ticks.", "Tick sẵn thương hiệu đặt được, và một nút đi theo ô tick."),
            dropped: l("A renamed button on each brand, such as “Order only Annie B’s”. That still leaves two ways to choose.", "Giữ nút riêng ở từng thương hiệu và đổi tên thành “Order only Annie B’s”. Như vậy vẫn còn hai cách chọn hàng."),
            cost: l("Ordering from a single brand takes one more click, through a link. And a ticked brand might be ordered by someone who didn’t look.", "Muốn đặt riêng một thương hiệu thì tốn thêm một lần bấm, qua một đường link. Ngoài ra, ai không để ý có thể đặt luôn thương hiệu đã tick sẵn."),
          },
        },
        {
          ...shot.saved,
          title: l("Saving a brand for later changes the total too", "Để dành một thương hiệu thì tổng cũng đổi theo"),
          caption: l("With Lady May Tallow set aside, the cart shows $18 and one brand. In two Faire screenshots the bar still said two brands and $98 after the same step; another showed $18, so it may only be a delay.", "Để dành Lady May Tallow thì giỏ còn $18 và một thương hiệu. Ở hai ảnh chụp của Faire, sau bước này thanh dưới vẫn ghi hai thương hiệu và $98. Một ảnh khác đã ghi $18, nên có thể đó chỉ là độ trễ."),
        },
      ],
      source: l("First picture from Mobbin, the others from the prototype. My total is $108 because it applies only the 50% Welcome Offer. Faire’s screen also has a 10% code for Lady May Tallow, which I left out, so the two totals can’t be compared.", "Ảnh đầu lấy từ Mobbin, các ảnh sau chụp từ bản chạy thử. Tổng của tôi là $108 vì chỉ tính Welcome Offer 50%. Màn hình Faire còn có mã giảm 10% cho Lady May Tallow mà tôi không đưa vào, nên không thể so hai con số với nhau."),
      child: true,
    },
    {
      id: "minimum",
      label: l("Reaching the minimum", "Đủ mức tối thiểu"),
      title: l("Decision 2: say what to add, not only what is missing.", "Quyết định 2: nói cần thêm gì, đừng chỉ nói còn thiếu."),
      body: [
        l("Three Bluebirds needs $99 and has $3. It gets its own group, labelled “Not in your total”, with items from the same brand right below.", "Three Bluebirds cần $99 mà mới có $3. Thương hiệu này nằm ở nhóm riêng, ghi “Not in your total”, và ngay bên dưới là hàng của chính thương hiệu đó."),
      ],
      figures: [
        {
          id: "up-minimum",
          pair: [
            { ...shot["minimum-before"], label: today, tone: "old", say: l("A gap of $96 and a button you can’t press.", "Thiếu $96 và một nút không bấm được.") },
            { ...shot["minimum-after"], label: concept, tone: "new", say: l("Three sets to add. One is enough on its own.", "Ba bộ khăn để thêm, trong đó một bộ là đủ mức.") },
          ],
          decision: {
            problem: l("A brand that can’t be ordered sits among those that can, with only a grey button to tell them apart.", "Thương hiệu chưa đặt được nằm lẫn với các thương hiệu đã sẵn sàng, chỉ khác ở một nút màu xám."),
            choice: l("A separate group without a checkbox, and suggestions marked “reaches minimum”.", "Một nhóm riêng không có ô tick, kèm gợi ý có ghi “reaches minimum”."),
            dropped: l("Letting people tick it and showing an error at checkout. The bad news would come late again.", "Cho tick rồi báo lỗi khi thanh toán. Như vậy tin xấu lại đến muộn."),
            cost: l("The page gets longer. A cart with more than ten brands would need cards that fold, which I haven’t designed.", "Trang dài hơn. Giỏ có hơn mười thương hiệu sẽ cần thẻ thu gọn được, phần này tôi chưa thiết kế."),
          },
        },
        {
          ...shot["minimum-met"],
          title: l("Once it is enough, the brand joins the order", "Đủ mức thì thương hiệu tự vào đơn"),
          caption: l("After the starter set is added, Three Bluebirds moves up, gets its tick, and the button counts three brands.", "Thêm bộ Starter set xong, Three Bluebirds chuyển lên nhóm trên, được tick, và nút đếm thành ba thương hiệu."),
        },
      ],
      source: l("First picture from Mobbin, the others from the prototype. The three sets are sample products I made up. Their pictures are cropped from the real Sunflowers cloth and the brand’s logo.", "Ảnh đầu lấy từ Mobbin, các ảnh sau chụp từ bản chạy thử. Ba bộ khăn là sản phẩm mẫu tôi tự đặt ra, hình cắt từ ảnh khăn The Sunflowers có thật và logo của thương hiệu."),
      child: true,
    },
    {
      id: "shipping",
      label: l("Shipping", "Phí ship"),
      title: l("Decision 3: five digits instead of “TBD”.", "Quyết định 3: năm chữ số thay cho “TBD”."),
      body: [
        l("Until there is a ZIP code, the label says “Total before shipping”. With one, shipping shows for each brand and the label becomes “Estimated total”.", "Khi chưa có mã ZIP, nhãn ghi “Total before shipping”. Có rồi thì phí ship hiện theo từng thương hiệu và nhãn đổi thành “Estimated total”."),
      ],
      figures: [
        {
          id: "up-shipping",
          pair: [
            { ...shot["shipping-before"], label: today, tone: "old", say: l("Shipping shows up on the payment page.", "Tới trang thanh toán mới thấy phí ship.") },
            { ...shot["shipping-after"], label: concept, tone: "new", say: l("Shipping is in the cart, split by brand.", "Phí ship nằm trong giỏ, tách theo từng thương hiệu.") },
          ],
          decision: {
            problem: l("“TBD” hides $14 on an order that is $18 after the discount.", "“TBD” đang giấu $14, trong khi đơn sau giảm giá chỉ có $18."),
            choice: l("An optional ZIP field in the summary.", "Một ô mã ZIP trong bảng tóm tắt, không bắt buộc."),
            dropped: l("Guessing from the visitor’s location. Quicker, but wrong when the owner orders from somewhere else.", "Tự đoán theo vị trí. Nhanh hơn, nhưng sai khi chủ cửa hàng đặt từ nơi khác."),
            cost: l("One more field on the page, and an estimate can differ from the final price.", "Trang có thêm một ô phải để ý, và số ước tính có thể khác giá cuối cùng."),
          },
        },
      ],
      source: l("First picture from Mobbin, second from the prototype. The $14 for Annie B’s is Faire’s; the $16 for Lady May Tallow is sample data.", "Ảnh đầu lấy từ Mobbin, ảnh sau chụp từ bản chạy thử. $14 của Annie B’s là số trên Faire, $16 của Lady May Tallow là dữ liệu mẫu."),
      child: true,
    },
    {
      id: "reflection",
      label: l("Results and lessons", "Kết quả và bài học"),
      title: l("The numbers add up now. Whether people trust them is still to be tested.", "Các con số đã cộng được. Người dùng có tin hay không thì còn phải thử."),
      body: [
        l("Next, I would show the cart to five shop owners and ask before they press anything: who are you ordering from, and what is in this total? I would watch most closely for anyone who orders a brand they didn’t mean to, because I chose to tick brands in advance.", "Bước tiếp theo, tôi muốn đưa giỏ hàng cho năm chủ cửa hàng và hỏi trước khi họ bấm gì: bạn đang đặt của ai, và tổng này gồm những gì? Tôi sẽ để ý nhất xem có ai đặt nhầm thương hiệu không, vì chính tôi đã chọn tick sẵn."),
      ],
      compare: {
        before: today,
        after: concept,
        rows: [
          { label: l("Checkout buttons on the page", "Số nút thanh toán trên trang"), before: l("4, one of them locked", "4, một nút bị khóa"), after: "1" },
          { label: l("Brands ticked, brands on the button", "Số thương hiệu được tick, số ghi trên nút"), before: l("0 and 2", "0 và 2"), after: l("2 and 2", "2 và 2") },
          { label: l("Where shipping first appears", "Phí ship hiện lần đầu ở đâu"), before: l("Checkout", "Bước thanh toán"), after: l("Cart, after a ZIP code", "Giỏ hàng, sau khi nhập ZIP") },
        ],
      },
      groups: [
        { title: l("Delivered", "Đã hoàn thành"), items: [l("Audit of the cart, with eight issues", "Audit giỏ hàng, ghi nhận tám vấn đề"), l("28 screens in Figma, for desktop and phone", "28 màn hình trong Figma, cho máy tính và điện thoại"), l("A working prototype with 12 automated tests of the cart logic", "Bản chạy thử, có 12 bài kiểm tra tự động cho phần logic giỏ hàng")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("Not tested with shop owners", "Chưa test với chủ cửa hàng"), l("Based on screenshots, so I may have missed states Faire already handles", "Dựa trên ảnh chụp, nên có thể sót trạng thái Faire đã xử lý"), l("Brand discount codes, such as Lady May Tallow’s 10%, have no place yet", "Mã giảm giá riêng của thương hiệu, như mã 10% của Lady May Tallow, chưa có chỗ")] },
        { title: l("Lessons", "Bài học rút ra"), items: [l("Add up the numbers before moving any boxes", "Cộng thử các con số trước khi xếp lại giao diện"), l("Open every detail: the brand totals I needed were one click further in", "Mở hết phần chi tiết ra xem: tổng từng thương hiệu nằm sau đúng một lần bấm")] },
      ],
      source: l("The table counts what is on the screens; it is not a result from users. The Faire name and interface, the product photos, the brand logos and the other products named here belong to their owners. Faire screens are from Mobbin, used for comment.", "Bảng trên là số đếm trên màn hình, không phải kết quả với người dùng. Tên và giao diện Faire, ảnh sản phẩm, logo thương hiệu cùng các sản phẩm được nhắc tới thuộc về chủ sở hữu tương ứng. Ảnh màn hình Faire lấy từ Mobbin, dùng để bình luận."),
    },
  ],
};
