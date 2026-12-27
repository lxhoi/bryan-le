// Case study: MyFitnessPal redesign. Facts come from docs/ in the lxhoi/myfitnesspal repo.
// It is an independent concept with sample data and no user testing, so nothing here may claim a measured result.
// Screens of the current MyFitnessPal are described, not shown. The name, logo and blue are MyFitnessPal's; food photos are from Unsplash.

import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/myfitnesspal";
const app = 721 / 1568;
const design = 393 / 852;
const clip = 588 / 1278;
const today = l("MyFitnessPal today", "MyFitnessPal hiện tại");
const concept = l("Concept", "Concept");

export const myfitnesspal: Project = {
  slug: "myfitnesspal",
  title: "MyFitnessPal",
  status: l("Concept 2026", "Concept 2026"),
  summary: l(
    "A redesign concept for a food diary, so the food you log stays visible, item by item, and yesterday’s dinner is easy to log again.",
    "Concept thiết kế lại nhật ký ăn uống. Món nào đã ghi thì nhìn là thấy, và ghi lại bữa tối hôm qua cũng dễ hơn.",
  ),
  art: "curve",
  image: `${pictures}/cover.webp`,
  video: {
    src: `${pictures}/cover.mp4`,
    alt: l(
      "Pieces of the prototype in turn: yesterday’s dinner of three items is logged and the calories left go from 722 to 95, a boiled egg and a banana are moved to Snacks, and oatmeal goes from 1 to 1.5 cups, 154 to 231 calories.",
      "Lần lượt từng phần của bản chạy thử: ghi lại bữa tối hôm qua gồm ba món và số calo còn lại từ 722 xuống 95, chuyển trứng và chuối sang Snacks, rồi tăng yến mạch từ 1 lên 1,5 cup, 154 thành 231 calo.",
    ),
  },
  gif: `${pictures}/cover.gif`,
  ratio: 4 / 3,
  meta: [
    { icon: "person", label: l("Role", "Vai trò"), value: "UX designer", note: l("Audit, competitor review, flows, screens", "Audit, nghiên cứu đối thủ, user flow, thiết kế màn hình") },
    { icon: "figma", label: l("Tools", "Công cụ"), value: "Figma, SwiftUI", note: l("Screens in Figma, prototype in SwiftUI", "Màn hình trên Figma, bản chạy thử bằng SwiftUI") },
    { icon: "talk", label: l("Brief", "Đề bài"), value: l("A four-week course outline", "Khung bài tập bốn tuần"), note: l("The app and the problem are my choice", "App và vấn đề do mình chọn") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: "iOS", note: l("Name, logo and blue stay MyFitnessPal’s", "Giữ tên, logo và màu xanh của MyFitnessPal") },
    { icon: "people", label: l("Relation to MyFitnessPal", "Liên hệ với MyFitnessPal"), value: l("Independent concept", "Concept tự làm"), note: l("Not made for, or connected to, MyFitnessPal", "Không làm cho MyFitnessPal và không liên kết") },
    { icon: "flask", label: l("Status", "Tình trạng"), value: l("Working prototype", "Bản chạy thử"), note: l("Sample data, not tested with users yet", "Dùng dữ liệu mẫu, chưa test với người dùng") },
    {
      icon: "layers", label: l("Scope", "Phạm vi"), value: l("Three things people do with food they already logged", "Ba việc người dùng làm với món đã ghi"),
      items: [
        { icon: "clock", text: l("Logging a meal again", "Ghi lại một bữa") },
        { icon: "layers", text: l("Moving items", "Chuyển món") },
        { icon: "grid", text: l("Fixing a portion", "Sửa khẩu phần") },
      ],
    },
  ],
  sections: [
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("One swipe logs ten items. The screen names one.", "Vuốt một cái là ghi mười món. Nhưng đó là mười món nào?"),
      body: [
        l("When a meal is empty, MyFitnessPal offers to log yesterday’s: “Swipe right to log yesterday’s meal again”. Under it is “Sausage and 9 more”. Swipe, and ten items go into your diary, nine of them unnamed.", "Giả sử tối nay bạn ăn lại y như hôm qua. Mở MyFitnessPal lên, app gợi ý ngay: “Swipe right to log yesterday’s meal again”, bên dưới là dòng “Sausage and 9 more”. Nghe rất tiện, vì chỉ cần vuốt một cái là mười món vào nhật ký. Nhưng ngoài món xúc xích, bạn có nhớ chín món còn lại là gì không?"),
        l("The app has many ways to put food in. Once it is in, it folds into a one-line summary that is hard to read and hard to reuse. This concept keeps every item in view, so you can read it at a glance and use it again.", "App có rất nhiều cách để ghi món. Tuy nhiên, ghi xong thì cả bữa bị gộp thành một dòng tóm tắt, vừa khó đọc, vừa khó dùng lại. Vì vậy, mình thiết kế lại nhật ký để món nào cũng nằm trong tầm mắt: nhìn qua là biết đã ăn gì, cần thì lấy ra dùng lại."),
      ],
      source: l("MyFitnessPal iOS 26.8.0, screens on Mobbin.", "MyFitnessPal iOS 26.8.0, xem màn hình trên Mobbin."),
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("Five pain points, one cause: the item disappears.", "Có năm pain point, nhưng chung một nguyên nhân: món ăn bị giấu đi."),
      body: [
        l("In April 2026 a new version with a Today tab rolled out widely. The site PiunikaWeb collected complaints: more taps, a diary behind “View All”, macros per meal that are hard to find.", "Tháng 4/2026, MyFitnessPal phát hành rộng rãi bản mới với tab Today. Trang PiunikaWeb ghi lại khá nhiều lời phàn nàn: phải chạm nhiều hơn, nhật ký bị đẩy ra sau nút “View All”, còn macro theo từng bữa thì khó tìm."),
        l("There is evidence the other way too. The app still holds 4.71 stars from 2,408,404 US ratings, though that average covers many years, and some people find the new version faster. So I don’t call it a failure. I only look at what the screen leaves out. I reviewed 76 flows from screenshots and logged 9 issues, and the five major ones share a cause.", "Vậy bản mới có tệ không? Mình không dám kết luận như vậy, vì bằng chứng ngược lại cũng có. App vẫn được 4,71 sao từ 2.408.404 lượt đánh giá ở Mỹ (dù đây là điểm cộng dồn nhiều năm), và cũng có người thấy bản mới nhanh hơn. Vì vậy, mình chỉ tập trung vào một câu hỏi: màn hình đang thiếu điều gì? Mình audit 76 flow qua ảnh chụp và ghi lại được 9 vấn đề, trong đó năm vấn đề nghiêm trọng nhất có chung một nguyên nhân."),
      ],
      compare: {
        before: today,
        after: l("What is missing", "Còn thiếu gì"),
        rows: [
          { label: l("What did I eat this morning?", "Sáng nay mình ăn gì?"), before: l("One item and a count: “Caesar Salad and 1 more”", "Tên một món, kèm số món còn lại: “Caesar Salad and 1 more”"), after: l("The other items", "Tên các món còn lại") },
          { label: l("How much protein in this meal?", "Bữa này có bao nhiêu protein?"), before: l("Macros per meal, off by default", "Có macro theo bữa, nhưng mặc định lại tắt"), after: l("The numbers, without a trip to settings", "Con số hiện sẵn, không phải vào cài đặt để bật") },
          { label: l("Log yesterday’s dinner again", "Ghi lại bữa tối hôm qua"), before: l("A swipe", "Vuốt một cái"), after: l("What the swipe will log", "Biết trước vuốt xong sẽ ghi những món nào") },
          { label: l("Copy two items to another meal", "Chép hai món sang bữa khác"), before: l("Copies the whole meal, says the help page", "Chỉ chép được cả bữa, theo trang trợ giúp"), after: l("A way to pick items", "Cách chọn riêng từng món") },
          { label: l("Undo a mistake", "Hoàn tác khi ghi nhầm"), before: l("No undo in the screens I saw", "Chưa thấy nút hoàn tác trong ảnh đã xem"), after: l("A way back", "Một đường để quay lại") },
        ],
      },
      source: l("Heuristic audit of MyFitnessPal iOS 26.8.0, issues UX-01 to UX-05. Rating from the US App Store, December 2026. The effect on users is a hypothesis, and the live app has been updated since.", "Audit theo heuristic trên MyFitnessPal iOS 26.8.0, vấn đề UX-01 đến UX-05. Điểm lấy từ App Store Mỹ, tháng 12/2026. Ảnh hưởng tới người dùng mới là giả thuyết của mình, và app thật đã có bản mới hơn."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Seven products each solve a part. I found none that solves all three.", "Đã có sản phẩm nào giải quyết trọn vẹn chuyện này chưa?"),
      body: [
        l("I compared seven products, all rated above 4.4, and looked for three things: every item readable by meal, a preview before logging again, and undo. In the screens I saw, no one has all three. Each still taught me something that changed the design.", "Để trả lời, mình xem bảy sản phẩm, sản phẩm nào cũng được trên 4,4 sao, và tìm ba thứ: đọc được từng món theo bữa, xem trước khi ghi lại, và hoàn tác. Trong những màn hình mình xem, chưa có sản phẩm nào đủ cả ba. Tuy nhiên, mỗi bên đều làm tốt một phần, và mình học được từ đó bốn điều."),
      ],
      compare: {
        before: l("What I learned", "Học được gì"),
        after: l("What it changed", "Áp dụng vào thiết kế"),
        rows: [
          { label: "MacroFactor, Ladder", before: l("Full detail does not have to be long", "Hiện đủ chi tiết không có nghĩa là màn hình phải dài"), after: l("No “View all” screen: items sit on Today", "Bỏ màn “View all”, đưa từng món lên Today") },
          { label: "BitePal, Yazio", before: l("To log again, you need to know what will be logged", "Trước khi ghi lại, người dùng cần biết sẽ ghi những gì"), after: l("A preview tray with every item selected", "Thêm một khay để xem trước, mọi món đã được chọn sẵn") },
          { label: "MacroFactor, Swiggy", before: l("People reuse items, not whole meals", "Người dùng thường dùng lại từng món, chứ không phải cả bữa"), after: l("One select mode to copy, move, save or delete", "Một chế độ chọn để chép, chuyển, lưu hoặc xoá") },
          { label: "Cal AI", before: l("Undo beats asking “are you sure?”", "Cho hoàn tác vẫn tốt hơn là hỏi “bạn chắc chưa?”"), after: l("Every change to the diary has Undo", "Thay đổi gì trên nhật ký cũng có Undo") },
        ],
      },
      source: l("MacroFactor, Yazio, Lifesum, Cal AI, Ladder, BitePal and Swiggy. Ratings checked in December 2026. Reviewed from screenshots, not live accounts.", "MacroFactor, Yazio, Lifesum, Cal AI, Ladder, BitePal và Swiggy. Điểm đánh giá xem trong tháng 12/2026. Mình xem qua ảnh chụp, chưa dùng thử bằng tài khoản thật."),
    },
    {
      id: "tray",
      label: l("A meal is a tray", "Mỗi bữa là một khay"),
      title: l("Decision 1: I gave up the neat table for a lunch tray.", "Quyết định 1: bảng số gọn gàng hơn, sao mình lại chọn khay cơm?"),
      body: [
        l("The first proposal was a ledger with four columns of numbers. It looked like the efficient choice: an estimate said it would fit 8 items on a screen, against 5 for the tray. Once both were built and counted, it was 6 against 5.", "Đề xuất đầu tiên trông như một trang sổ với bốn cột số. Nhìn vào thì có vẻ hiệu quả hơn hẳn: theo ước tính, một màn hình hiện được 8 món, trong khi kiểu khay chỉ được 5. Tuy nhiên, đến khi dựng thật và đếm lại thì con số là 6 và 5, tức là chỉ hơn đúng một món."),
        l("So I chose the tray. Each meal is a tray, each item a compartment with a photo, its portion and calories, and the meal’s macros on top. A familiar meal can be recognised from its photos, and a tray already suggests taking the same one again. The ledger is still better for comparing macros. Here, an item’s own macros take one more tap.", "Chênh nhau có vậy nên mình chọn kiểu khay. Mỗi bữa là một khay, mỗi món nằm trong một ngăn có ảnh, khẩu phần và calo, còn macro của cả bữa thì nằm trên đầu. Với những bữa quen, nhìn ảnh là nhận ra ngay, mà bản thân chiếc khay cũng gợi ý “lấy lại bữa này”. Đổi lại, nếu muốn so macro giữa các món thì trang sổ vẫn dễ hơn. Ở kiểu khay, bạn phải bấm thêm một lần mới xem được macro của riêng một món."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { label: l("Dropped: a ledger", "Đã bỏ: trang sổ"), image: `${pictures}/look-a.webp`, ratio: design, alt: l("Direction A: meals as rows with four columns, calories, carbs, fat and protein.", "Hướng A: các bữa trình bày thành hàng với bốn cột calo, carbs, fat và protein.") },
            { label: l("Chosen: a tray", "Đã chọn: chiếc khay"), image: `${pictures}/look-b.webp`, ratio: design, alt: l("The first version of direction B: meals as cream trays with drawn food in compartments.", "Bản đầu của hướng B: mỗi bữa là một khay màu kem, món ăn vẽ tay nằm trong từng ngăn.") },
          ],
          caption: l("Two early directions with the same data. The tray stayed; its colours and drawings did not.", "Hai hướng ban đầu, dùng cùng dữ liệu. Chiếc khay được giữ lại, còn màu và hình vẽ thì về sau mình đổi hết."),
        },
      ],
      compare: {
        before: today,
        after: concept,
        rows: [
          { label: l("A logged meal", "Bữa đã ghi"), before: l("“Caesar Salad and 1 more”", "“Caesar Salad and 1 more”"), after: l("Every item, with photo, portion and calories", "Đủ từng món, có ảnh, khẩu phần và calo") },
          { label: l("Macros per meal", "Macro theo bữa"), before: l("Off by default", "Mặc định đang tắt"), after: l("Always on top of the tray", "Luôn nằm trên đầu khay") },
          { label: l("The cost", "Đánh đổi"), before: l("Open another screen to see the items", "Phải mở thêm một màn hình mới thấy đủ món"), after: l("Trays take space, and the app needs photos of a great many foods", "Khay tốn chỗ hơn, và app cần có ảnh cho rất nhiều món") },
        ],
      },
      source: l("Audit issues UX-01 and UX-02. The original screens are described from Mobbin.", "Vấn đề UX-01 và UX-02 trong audit. Màn hình gốc được mô tả theo ảnh trên Mobbin."),
    },
    {
      id: "again",
      label: l("Logging a meal again", "Ghi lại một bữa"),
      title: l("Decision 2: look at yesterday’s dinner before it is logged.", "Quyết định 2: xem lại bữa tối hôm qua có gì rồi mới ghi."),
      body: [
        l("The fastest way to repeat a meal is hidden behind a swipe and doesn’t say what it will do. And if the ten items are wrong, someone has to delete them.", "Quay lại câu chuyện “Sausage and 9 more” ở đầu bài. Đây là cách nhanh nhất để ghi lại một bữa, nhưng lại nằm ẩn sau thao tác vuốt, và cũng không cho biết sẽ ghi những gì. Lỡ mười món đó không đúng thì bạn phải tự đi xoá."),
        l("Now yesterday’s tray sits inside the empty meal. Tap Log again and every item is already selected; take off what you skipped, and the total and the calories left change with it. With the sample dinner, all three items leave 95 calories. Without the broccoli, 150.", "Vì vậy, mình đặt luôn khay của hôm qua vào bữa còn trống. Khi bấm Log again, mọi món đã được chọn sẵn. Hôm nay không ăn món nào thì bạn bỏ món đó ra, tổng calo và số calo còn lại sẽ thay đổi theo. Ví dụ với bữa tối mẫu, ghi cả ba món thì còn 95 calo, còn nếu bỏ bông cải ra thì còn 150."),
        l("Keeping the swipe would be quicker when a meal repeats exactly. I still dropped it: it is easy to miss and has no room for a preview. The price is two taps instead of one swipe.", "Thật ra nếu hôm nào cũng ăn y hệt nhau thì vuốt vẫn nhanh hơn. Tuy nhiên mình vẫn bỏ, vì thao tác này rất dễ bị bỏ lỡ, lại không có chỗ để xem trước. Đổi lại, bạn phải chạm hai lần thay vì vuốt một lần."),
      ],
      figures: [
        {
          early: true, phones: true,
          video: `${pictures}/again.mp4`, image: `${pictures}/again.webp`, ratio: clip,
          alt: l("Yesterday’s dinner opens with three items selected. Taking off the broccoli leaves 150 calories, putting it back leaves 95. Three items are logged, then undone.", "Khay bữa tối hôm qua mở ra với ba món đã chọn. Bỏ bông cải thì còn 150 calo, chọn lại thì còn 95. Ghi ba món rồi bấm Undo."),
          caption: l("Take an item off, put it back, log all three, undo. Recorded from the prototype, sample data.", "Bỏ một món ra, chọn lại, ghi cả ba món rồi hoàn tác. Quay từ bản chạy thử, dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: l("The meal already has food", "Bữa này đã có món"), image: `${pictures}/has-items.webp`, ratio: app, alt: l("Log breakfast again with a notice that breakfast already has items and these will be added.", "Màn Log breakfast again, có thông báo bữa sáng đã có món và các món này sẽ được thêm vào.") },
            { label: l("Logged, with a way back", "Đã ghi, vẫn quay lại được"), image: `${pictures}/logged.webp`, ratio: app, alt: l("Today with 95 calories left and a message, 3 items logged to dinner, with an Undo button.", "Màn Today còn 95 calo và thông báo 3 items logged to dinner kèm nút Undo.") },
          ],
          caption: l("The app says when items will be added to a meal instead of replacing it, and any change can be undone right after.", "Nếu bữa đã có món, app báo trước là món mới sẽ được thêm vào chứ không thay thế. Ghi xong thấy không đúng thì bạn hoàn tác được ngay."),
        },
      ],
      source: l("Audit issues UX-03 and UX-05.", "Vấn đề UX-03 và UX-05 trong audit."),
    },
    {
      id: "select",
      label: l("Moving and fixing", "Chuyển và sửa món"),
      title: l("Decision 3: pick the two items you need, not the whole meal.", "Quyết định 3: cần hai món thì chỉ chọn hai món, không phải chép cả bữa."),
      body: [
        l("According to the help page, two items can only be copied by copying the whole meal and deleting the rest. Here you press Select, pick the items, then copy, move, save or delete them. The day and the meal they go to are on one screen.", "Theo trang trợ giúp của MyFitnessPal, muốn chép hai món thì bạn phải chép cả bữa rồi xoá bớt những món thừa. Ở bản mới, bạn bấm Select, chọn đúng món mình cần, rồi chép, chuyển, lưu hoặc xoá. Ngày và bữa muốn chuyển tới cũng nằm chung trên một màn hình."),
        l("Portions follow the same idea. The new calories show beside what is logged now, before you save. The current app also accepts a recipe with 1 kg of cocoa without a word. Here, 20 cups of oatmeal gets one question, and you can still keep it.", "Với khẩu phần, mình cũng làm theo cách đó: số calo mới hiện ngay cạnh số đang ghi, để bạn so sánh trước khi lưu. Còn nếu nhập nhầm thì sao? App hiện tại cho lưu cả một công thức có 1 kg ca cao mà không hỏi gì. Ở bản mới, nếu bạn nhập 20 cup yến mạch thì app sẽ hỏi lại một lần, và bạn vẫn có thể giữ con số đó."),
      ],
      figures: [
        {
          early: true, phones: true,
          video: `${pictures}/move.mp4`, image: `${pictures}/move.webp`, ratio: clip,
          alt: l("Select is pressed on breakfast, a boiled egg and a banana are chosen, moved to dinner, and the move is undone.", "Bấm Select ở bữa sáng, chọn trứng và chuối, chuyển sang bữa tối, rồi bấm Undo."),
          caption: l("Two items move from breakfast to dinner. The day’s total stays the same. Sample data.", "Chuyển hai món từ bữa sáng sang bữa tối, tổng calo của cả ngày không đổi. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { label: l("See it before you save", "Thấy trước khi lưu"), image: `${pictures}/portion.webp`, ratio: clip, alt: l("Oatmeal at 1.5 cups: 231 calories, now logged as 154.", "Yến mạch 1.5 cups: 231 calo, đang ghi là 154.") },
            { label: l("One question at 20 cups", "Hỏi lại khi nhập 20 cup"), image: `${pictures}/unusual.webp`, ratio: design, alt: l("Oatmeal at 20 cups with the question: 20 cups is 3,080 cal. Is that right? The buttons are Change it and Keep 20 cups.", "Yến mạch 20 cups với câu hỏi: 20 cups is 3,080 cal. Is that right? Có hai nút Change it và Keep 20 cups.") },
          ],
          caption: l("Left, the prototype. Right, the Figma design. The app asks once an item passes the whole day’s calorie goal; that threshold is an assumption.", "Bên trái là bản chạy thử, bên phải là thiết kế trên Figma. App chỉ hỏi lại khi một món vượt quá mục tiêu calo của cả ngày. Ngưỡng này mới là giả định của mình."),
        },
      ],
      compare: {
        before: today,
        after: concept,
        rows: [
          { label: l("Copy two items", "Chép hai món"), before: l("Copy the meal, delete the rest", "Chép cả bữa rồi xoá bớt"), after: l("Pick two, choose where they go", "Chọn hai món, chọn nơi đến") },
          { label: l("A strange amount", "Số lượng bất thường"), before: l("Saved without a question", "Lưu luôn mà không hỏi"), after: l("One question, and you may keep it", "Hỏi lại một lần, bạn vẫn được giữ") },
          { label: l("The cost", "Đánh đổi"), before: l("Nothing new to learn, but there is cleaning up", "Không phải học gì mới, nhưng phải tự dọn phần thừa"), after: l("One more mode to learn", "Người dùng phải làm quen thêm một chế độ") },
        ],
      },
      source: l("Audit issues UX-04 and UX-08.", "Vấn đề UX-04 và UX-08 trong audit."),
    },
    {
      id: "look",
      label: l("Look and design system", "Giao diện và design system"),
      title: l("An empty plate says you haven’t logged dinner.", "Làm sao để nhìn qua là biết mình chưa ghi bữa tối?"),
      body: [
        l("My first tray was cream and green, and stopped looking like MyFitnessPal. I went back to its logo and blue, and replaced the drawn food with photos.", "Trước hết là chuyện màu sắc. Chiếc khay đầu tiên có nền kem, chữ xanh lá, nhìn cũng ổn nhưng không còn ra MyFitnessPal nữa. Vì vậy mình quay lại dùng đúng logo và màu xanh của app, đồng thời thay món vẽ tay bằng ảnh thật."),
        l("Then the top of the screen became a table. A meal you logged is an object on it; a meal you haven’t is an empty plate. The same four objects are the icons of the four meals. I studied how Grab and Gojek use cut-out food photos and icons with volume, then had everything drawn new. It took five versions: the first was childish, and another had people in it. I kept only objects and food, and the last version renders them in 3D with soft light and a fine grain.", "Tiếp theo, mình biến phần đầu trang thành một bàn ăn. Bữa nào ghi rồi thì trên bàn có món, bữa nào chưa ghi thì chỉ có một chiếc đĩa trống. Bốn đồ vật trên bàn cũng chính là icon của bốn bữa. Mình tham khảo cách Grab và Gojek dùng ảnh món tách nền và icon có khối, còn hình trong app thì được vẽ mới hoàn toàn. Phần này phải đến bản thứ năm mới xong: bản đầu nhìn khá trẻ con, có bản lại dùng cả nhân vật. Cuối cùng mình chỉ giữ lại đồ vật và món ăn, dựng 3D với ánh sáng mềm và một lớp hạt mịn."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { label: l("Dinner is an empty plate", "Bữa tối là đĩa trống"), image: `${pictures}/today.webp`, ratio: app, alt: l("Today: 722 calories left beside a table with a pan, a salad bowl, an apple and one empty plate. Trays for breakfast and lunch below.", "Màn Today: còn 722 calo, cạnh bàn ăn có chảo trứng, bát salad, quả táo và một đĩa trống. Bên dưới là khay bữa sáng và bữa trưa.") },
            { label: l("Yesterday’s dinner", "Bữa tối hôm qua"), image: `${pictures}/preview.webp`, ratio: app, alt: l("Log dinner again: salmon, rice and broccoli selected, 627 calories, with a blue pot beside the title.", "Màn Log dinner again: cá hồi, cơm và bông cải đã chọn, 627 calo, cạnh tiêu đề là chiếc nồi xanh.") },
          ],
          caption: l("Dinner is always the blue pot, on every screen. Whether people read an empty plate as “not logged” is untested, so the words always say it too.", "Bữa tối luôn đi với chiếc nồi xanh, ở màn hình nào cũng vậy. Mình chưa test xem người dùng có hiểu đĩa trống là “chưa ghi” hay không, nên phần chữ bên cạnh luôn nói rõ điều đó."),
        },
        {
          phones: true,
          pair: [
            { label: l("Five items, one without a photo", "Năm món, một món thiếu ảnh"), image: `${pictures}/five.webp`, ratio: design, alt: l("A breakfast of five items on two rows. Homemade lentil soup shows a plate with the letter H. All four meals are on the table, with 70 calories left.", "Bữa sáng năm món trên hai hàng. Homemade lentil soup hiện chiếc đĩa có chữ H. Bàn ăn đủ cả bốn bữa, còn 70 calo.") },
            { label: l("Never logged a dinner", "Chưa từng ghi bữa tối"), image: `${pictures}/no-history.webp`, ratio: design, alt: l("Dinner shows an empty plate, No earlier dinner to log again yet, and an Add food button.", "Bữa tối hiện đĩa trống, dòng No earlier dinner to log again yet và nút Add food.") },
          ],
          caption: l("Real meals aren’t always three pretty photos. A missing photo becomes a plate with the first letter, never a photo of another food. A fourth item starts a new row, never “and 2 more”. Figma screens.", "Bữa ăn thật thì không phải lúc nào cũng có đúng ba món với ảnh đẹp. Món nào thiếu ảnh thì mình dùng chiếc đĩa có chữ cái đầu, chứ không mượn ảnh của món khác. Từ món thứ tư thì xuống hàng, không quay lại kiểu “and 2 more”. Màn hình thiết kế trên Figma."),
        },
      ],
      palettes: [
        {
          title: l("Blue acts, everything else stays quiet", "Thấy màu xanh là bấm được, phần còn lại lùi về phía sau"),
          colors: [
            { hex: "#0066EE", use: l("MyFitnessPal’s blue: header and buttons", "Màu xanh của MyFitnessPal: đầu trang và nút") },
            { hex: "#EDF4FF", use: l("Compartments", "Ngăn món") },
            { hex: "#CFE1FF", use: l("Yesterday’s tray", "Khay của hôm qua") },
            { hex: "#B3261E", use: l("Delete and input errors only", "Chỉ dành cho xoá và lỗi nhập") },
          ],
        },
      ],
      source: l("Based on Ant Design v6: 16 colours by role and 20 components. All 15 colour pairs checked pass WCAG AA. Grab and Gojek were reviewed on Mobbin; every drawing is new. Typeface: Nunito.", "Dựa trên Ant Design v6: 16 màu theo vai trò và 20 component. 15 cặp màu đã kiểm tra đều đạt WCAG AA. Grab và Gojek xem trên Mobbin, mọi hình đều vẽ mới. Font: Nunito."),
    },
    {
      id: "running",
      label: l("Running it for real", "Chạy thử trên máy"),
      title: l("The most important button was hidden behind the tab bar.", "Nút quan trọng nhất lại bị thanh tab che mất."),
      body: [
        l("I wanted to press the design, not just look at it, so it became a SwiftUI app. Pressing through it turned up five bugs that 25 finished screens had not shown. The two that mattered most were in the main feature.", "Thú thật là nhìn 25 màn hình đã vẽ xong, mình không thấy có vấn đề gì. Nhưng mình muốn bấm thử chứ không chỉ nhìn, nên thiết kế được dựng thành một app SwiftUI. Đến lúc bấm thử mới lộ ra năm lỗi, và hai lỗi đáng kể nhất lại nằm đúng ở tính năng chính."),
      ],
      compare: {
        before: l("What broke", "Lỗi ở đâu"),
        after: l("Fixed with", "Sửa thế nào"),
        rows: [
          { label: l("Opening the app", "Khi mở app"), before: l("The tab bar covered Log again. The drawings had only one screen height", "Thanh tab che mất nút Log again, vì khi vẽ chỉ có một cỡ màn hình"), after: l("A Log dinner again button at the top of the screen", "Thêm nút Log dinner again ở ngay đầu trang") },
          { label: l("A meal with food in it", "Bữa đã có món"), before: l("No way to reach Log again. The screen was drawn, the path to it was not", "Không còn đường nào vào Log again. Màn hình đích đã vẽ, nhưng đường đi tới đó thì chưa"), after: l("A Log breakfast again row in Add food", "Thêm dòng Log breakfast again trong Add food") },
        ],
      },
    },
    {
      id: "check",
      label: l("Checking the first draft", "Kiểm tra bản đầu"),
      title: l("The first tray repeated the very problem I was fixing.", "Bản khay đầu tiên lặp lại đúng vấn đề mà mình đang muốn sửa."),
      body: [
        l("Running the app was only half of the checking. Before that, the first tray was held against the project’s own checklist, and it had 8 mistakes.", "Chạy thử chỉ là một nửa của việc kiểm tra. Trước đó, bản khay đầu tiên được đối chiếu với checklist của dự án, và có tới 8 lỗi."),
        l("The most telling one: yesterday’s tray showed a single item, which is “and 9 more” all over again.", "Lỗi đáng nhớ nhất là khay của hôm qua chỉ vẽ có một món. Nói cách khác, nó lặp lại đúng chuyện “and 9 more” mà mình đang muốn sửa."),
      ],
      compare: {
        before: l("First draft", "Bản đầu"),
        after: l("Changed to", "Sửa thành"),
        rows: [
          { label: l("Yesterday’s tray", "Khay hôm qua"), before: l("One item drawn", "Chỉ vẽ một món"), after: l("Three items, a count and the total", "Đủ ba món, số món và tổng calo") },
          { label: l("Log again button", "Nút Log again"), before: l("28 pt high, hard to press", "Cao 28 pt, khó bấm"), after: l("46 pt", "Cao 46 pt") },
          { label: l("An item’s macros", "Macro của từng món"), before: l("Nowhere to see them", "Không có chỗ nào để xem"), after: l("Tap the item", "Bấm vào món để xem") },
          { label: l("Brand", "Nhận diện"), before: l("Cream, green text and an invented name", "Nền kem, chữ xanh lá và một tên app tự đặt"), after: l("MyFitnessPal’s name, logo and blue", "Tên, logo và màu xanh của MyFitnessPal") },
        ],
      },
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("The calories add up. Whether it is faster is unknown.", "Calo đã tính đúng, còn có nhanh hơn không thì mình chưa biết."),
      body: [
        l("The prototype runs on the iPhone simulator with sample data. Its calorie logic passes 12 checks, and 300 random moves leave the day’s total unchanged. That proves the arithmetic, not the design. Nobody outside the project has used it.", "Bản chạy thử đã chạy được trên iPhone giả lập với dữ liệu mẫu. Phần tính calo qua đủ 12 phép kiểm tra, và chuyển món ngẫu nhiên 300 lần thì tổng của ngày vẫn không đổi. Tuy nhiên, kết quả này chỉ cho thấy phép tính đúng, chưa nói được thiết kế có tốt hay không, vì chưa có ai ngoài dự án dùng thử."),
      ],
      groups: [
        { title: l("Delivered", "Đã làm"), items: [l("Audit of 76 flows, 9 issues", "Audit 76 flow, 9 vấn đề"), l("Review of seven products", "So sánh bảy sản phẩm"), l("25 Figma screens for three features, 15 of them states and edge cases", "25 màn Figma cho ba tính năng, trong đó có 15 trạng thái và edge case"), l("SwiftUI prototype", "Bản chạy thử bằng SwiftUI")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("The audit used screenshots of an older version, not the live app", "Audit dựa trên ảnh chụp của một bản cũ hơn, mình chưa thao tác trên app thật"), l("Card sorting is prepared but not run", "Card sorting mới chuẩn bị xong, chưa chạy"), l("Three other issues have no screens yet: promo cards, the weight prediction and the More menu", "Còn ba vấn đề mình chưa vẽ màn hình: thẻ giới thiệu, dự đoán cân nặng và mục More")] },
        { title: l("What I would do differently", "Nếu làm lại, mình sẽ"), items: [l("Count before arguing. The ledger’s big lead was one item", "Đếm thử trước rồi mới lập luận. Trang sổ tưởng hơn hẳn, hoá ra chỉ hơn một món"), l("Run it on a phone before drawing every state", "Chạy thử trên máy trước khi vẽ đủ các trạng thái"), l("Lock the logo and colours before exploring looks. I did it late and recoloured 25 screens", "Chốt logo và màu gốc trước khi tìm hướng giao diện. Lần này mình làm muộn nên phải đổi màu lại cả 25 màn hình")] },
      ],
    },
    {
      id: "unproven",
      label: l("Still to prove", "Cần kiểm chứng"),
      title: l("Next: five people, yesterday’s dinner, one item less.", "Bước tiếp theo: mời năm người ghi lại bữa tối hôm qua, bớt đi một món."),
      body: [
        l("I would give the prototype to five people and ask for three things, without help. For the first two, my target is that at least four of them manage it. For moving items, I would count taps against the real app.", "Mình muốn đưa bản chạy thử cho năm người và nhờ họ làm ba việc, không hướng dẫn gì thêm. Với hai việc đầu, mục tiêu là có ít nhất bốn người làm được. Riêng việc chuyển món thì mình sẽ đếm số lần chạm rồi so với app thật."),
      ],
      compare: {
        before: l("The task", "Nhiệm vụ"),
        after: l("It works if", "Đạt nếu"),
        rows: [
          { label: l("Reading a meal", "Đọc một bữa"), before: l("Say what was in breakfast and how much protein it had", "Nói bữa sáng gồm những món nào và có bao nhiêu protein"), after: l("They answer without leaving Today", "Họ trả lời đúng mà không cần rời màn Today") },
          { label: l("Logging again", "Ghi lại"), before: l("Log yesterday’s dinner without one item", "Ghi lại bữa tối hôm qua nhưng bớt một món"), after: l("They find the tray and take the item off", "Họ tự tìm ra chiếc khay và bỏ được món đó") },
          { label: l("Moving two items", "Chuyển hai món"), before: l("Do it here and in the real app", "Làm trên cả bản này và app thật"), after: l("It takes fewer taps here", "Bản này cần ít lần chạm hơn") },
        ],
      },
      source: l("MyFitnessPal and the other apps belong to their owners. Meals and calories in the prototype are sample data, not nutrition advice; food photos are from Unsplash.", "MyFitnessPal và các app khác thuộc về chủ sở hữu của chúng. Bữa ăn và số calo trong bản chạy thử là dữ liệu mẫu, không phải lời khuyên dinh dưỡng; ảnh món từ Unsplash."),
      child: true,
    },
  ],
};
