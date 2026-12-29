// Case study: MyFitnessPal redesign. Facts come from docs/ in the lxhoi/myfitnesspal repo.
// It is an independent concept with sample data and no user testing, so nothing here may claim a measured result.
// Screens of the current MyFitnessPal are from Mobbin, with its credit bar cropped off. Every section that shows one names Mobbin in its source line. The name, logo and blue are MyFitnessPal's; food photos are from Unsplash.

import { myfitnesspalClips as clip, myfitnesspalShots as shot } from "./screens";
import { myfitnesspalCards } from "./cards";
import type { Project } from "./site";
import { l } from "./text";

const pictures = "/work/myfitnesspal";
const today = l("MyFitnessPal today", "MyFitnessPal hiện tại");
const concept = l("My redesign", "Bản tôi thiết kế lại");

export const myfitnesspal: Project = {
  slug: "myfitnesspal",
  title: "MyFitnessPal",
  status: l("Learning redesign 2026", "Redesign để học tập 2026"),
  summary: l(
    "A learning project: a redesign of a food diary, so the food you log stays visible, item by item, and yesterday’s dinner is easy to log again.",
    "Dự án học tập: thiết kế lại nhật ký ăn uống. Món nào đã ghi thì nhìn là thấy, và ghi lại bữa tối hôm qua cũng dễ hơn.",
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
    { icon: "talk", label: l("Brief", "Đề bài"), value: l("A four-week course outline", "Khung bài tập bốn tuần"), note: l("The app and the problem are my choice", "App và vấn đề do tôi chọn") },
    { icon: "screen", label: l("Platform", "Nền tảng"), value: "iOS", note: l("Name, logo and blue stay MyFitnessPal’s", "Giữ tên, logo và màu xanh của MyFitnessPal") },
    { icon: "people", label: l("Relation to MyFitnessPal", "Liên hệ với MyFitnessPal"), value: l("Redesign for learning", "Redesign để học tập"), note: l("Not made for, or connected to, MyFitnessPal", "Không làm cho MyFitnessPal, không liên quan tới sản phẩm gốc") },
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
      id: "before-after",
      label: l("Before and after", "Trước và sau"),
      title: l("Before, “and 9 more”. After, every item in view.", "Trước: “and 9 more”. Sau: món nào cũng thấy."),
      body: [
        l("MyFitnessPal is good at getting food in. Once it is in, it folds into one line. Three changes keep it readable and easy to use again.", "MyFitnessPal có rất nhiều cách để ghi món. Nhưng ghi xong, cả bữa bị gộp lại thành một dòng. Ba thay đổi dưới đây giúp món đã ghi vẫn dễ đọc và dễ dùng lại."),
      ],
      highlights: {
        before: today,
        after: concept,
        items: [
          {
            to: "up-tray",
            title: l("See everything you ate, at a glance", "Nhìn qua là biết đã ăn những gì"),
            before: { ...shot["today-before"], say: l("“Caesar Salad and 1 more”. What was the other one?", "“Caesar Salad and 1 more”. Món còn lại là gì?") },
            after: { ...shot.today, say: l("Every item with its photo, portion and calories.", "Đủ từng món, có ảnh, khẩu phần và calo.") },
          },
          {
            to: "up-again",
            title: l("Know what you are about to log again", "Biết mình sắp ghi lại những món nào"),
            before: { ...shot["again-before"], say: l("Swipe, and ten items go in. Nine have no name.", "Vuốt một cái là ghi mười món, chín món không có tên.") },
            after: { ...shot.preview, say: l("Look first, take off what you skipped, then log.", "Xem trước, bỏ món không ăn, rồi mới ghi.") },
          },
          {
            to: "up-select",
            title: l("Move two items without copying the whole meal", "Chuyển đúng hai món, không phải chép cả bữa"),
            before: { ...shot["copy-before"], say: l("“Copy to” takes the whole meal.", "“Copy to” chép nguyên cả bữa.") },
            after: { ...shot["move-to"], say: l("Pick two items, then the day and the meal.", "Chọn hai món, rồi chọn ngày và bữa.") },
          },
        ],
      },
      source: l("Screens of the current app are from Mobbin, MyFitnessPal iOS. The redesign uses sample data.", "Màn hình app hiện tại lấy từ Mobbin, MyFitnessPal iOS. Bản thiết kế lại dùng dữ liệu mẫu."),
    },
    {
      id: "overview",
      label: l("Overview", "Tổng quan"),
      title: l("One swipe logs ten items. Which ten?", "Vuốt một cái là ghi mười món. Nhưng là mười món nào?"),
      body: [
        l("You are having the same breakfast as yesterday. MyFitnessPal offers: “Swipe right to log yesterday’s meal again”, and below it, “Sausage and 9 more”. Handy. But apart from the sausage, do you remember the other nine?", "Sáng nay bạn ăn y như hôm qua. MyFitnessPal gợi ý ngay: “Swipe right to log yesterday’s meal again”, bên dưới là “Sausage and 9 more”. Rất tiện. Nhưng ngoài món xúc xích, bạn có nhớ chín món còn lại là gì không?"),
        l("So this concept follows one rule: food you logged stays in view, item by item, ready to be used again.", "Vì vậy, tôi thiết kế lại nhật ký theo một nguyên tắc: món đã ghi thì luôn nhìn thấy được, từng món một, và cần là lấy ra dùng lại."),
        l("I made this redesign to learn. It has no connection to the original MyFitnessPal or the company behind it.", "Đây là dự án redesign tôi làm để học tập, không liên quan gì đến dự án MyFitnessPal gốc hay công ty đứng sau."),
      ],
      facts: true,
    },
    {
      id: "problem",
      label: l("Context and problem", "Bối cảnh và vấn đề"),
      title: l("Five pain points, one cause: the item disappears.", "Năm pain point, một nguyên nhân: món ăn bị giấu đi."),
      body: [
        l("In April 2026 a new version with a Today tab rolled out. PiunikaWeb collected complaints: more taps, a diary behind “View All”, macros per meal that are hard to find. But the app still holds 4.71 stars, and some people find it faster, so I won’t call it a failure.", "Tháng 4/2026, MyFitnessPal ra bản mới với tab Today. Trang PiunikaWeb ghi lại khá nhiều lời phàn nàn: phải chạm nhiều hơn, nhật ký bị đẩy ra sau nút “View All”, macro theo bữa thì khó tìm. Tuy vậy, app vẫn được 4,71 sao và cũng có người thấy bản mới nhanh hơn, nên tôi không kết luận là nó tệ."),
        l("I asked a narrower question: what is the screen leaving out? I audited 76 flows and logged 9 issues. The five major ones share a cause.", "Tôi chỉ hỏi một câu hẹp hơn: màn hình đang thiếu điều gì? Tôi audit 76 flow và ghi lại 9 vấn đề. Năm vấn đề nghiêm trọng nhất có chung một nguyên nhân."),
      ],
      compare: {
        before: today,
        after: l("What is missing", "Còn thiếu gì"),
        rows: [
          { label: l("What did I eat this morning?", "Sáng nay mình ăn gì?"), before: l("One item and a count", "Tên một món, kèm số món còn lại"), after: l("The other items", "Tên các món còn lại") },
          { label: l("How much protein in this meal?", "Bữa này có bao nhiêu protein?"), before: l("Macros per meal, off by default", "Có macro theo bữa, nhưng mặc định tắt"), after: l("The numbers, without a trip to settings", "Con số hiện sẵn, không phải vào cài đặt") },
          { label: l("Log yesterday’s dinner again", "Ghi lại bữa tối hôm qua"), before: l("A swipe", "Vuốt một cái"), after: l("What the swipe will log", "Vuốt xong sẽ ghi những món nào") },
          { label: l("Copy two items to another meal", "Chép hai món sang bữa khác"), before: l("Copies the whole meal", "Chỉ chép được cả bữa"), after: l("A way to pick items", "Cách chọn riêng từng món") },
          { label: l("Undo a mistake", "Hoàn tác khi ghi nhầm"), before: l("No undo in the screens I saw", "Tôi chưa thấy nút hoàn tác trong ảnh đã xem"), after: l("A way back", "Một đường để quay lại") },
        ],
      },
      source: l("Heuristic audit of MyFitnessPal iOS 26.8.0 from screenshots on Mobbin and the help pages, issues UX-01 to UX-05. Rating from 2,408,404 ratings on the US App Store, December 2026, a total over many years. The effect on users is a hypothesis, and the live app has been updated since.", "Audit theo heuristic trên MyFitnessPal iOS 26.8.0 qua ảnh chụp trên Mobbin và trang trợ giúp, vấn đề UX-01 đến UX-05. Điểm lấy từ 2.408.404 lượt đánh giá trên App Store Mỹ, tháng 12/2026, cộng dồn nhiều năm. Ảnh hưởng tới người dùng mới là giả thuyết, và app thật đã có bản mới hơn."),
    },
    {
      id: "users",
      label: l("Users", "Người dùng"),
      title: l("Same diary, three reasons to open it.", "Cùng một cuốn nhật ký, ba lý do để mở."),
      body: [
        l("Someone counting protein, someone who eats the same breakfast every day and someone back after a few months do not need the same thing from this screen.", "Người đang đếm protein, người sáng nào cũng ăn y như nhau và người bỏ app vài tháng rồi quay lại không cần cùng một thứ ở màn hình này."),
      ],
      compare: {
        before: l("Needs", "Cần gì"),
        after: l("So the design", "Nên thiết kế"),
        rows: [
          { label: l("Tracks macros", "Người theo dõi macro"), before: l("To scan protein by item and by meal", "Dò protein theo từng món, từng bữa"), after: l("Always shows the meal’s macros on top of the tray", "Luôn hiện macro của cả bữa ngay trên đầu khay") },
          { label: l("Eats the same meals", "Người ăn lặp lại"), before: l("To log a usual meal in seconds", "Ghi bữa quen trong vài giây"), after: l("Puts Log again in plain sight on an empty meal", "Đặt nút Log again ngay ở bữa còn trống") },
          { label: l("Coming back", "Người mới quay lại"), before: l("To know what is left for today", "Biết hôm nay còn được ăn bao nhiêu"), after: l("Leads with one number, the calories left", "Đặt một số chính lên đầu: calo còn lại") },
        ],
      },
      source: l("Personas inferred from roles in the audit. They are assumptions, nobody has been interviewed yet.", "Persona suy ra từ các vai trò trong audit. Đây là giả định, tôi chưa phỏng vấn ai."),
    },
    {
      id: "research",
      label: l("Research", "Khám phá"),
      title: l("Has anyone solved all of this?", "Đã có app nào giải quyết trọn vẹn chưa?"),
      body: [
        l("I looked at seven products for three things: every item readable, a preview before logging again, and undo. None that I saw has all three. Each does one part well.", "Tôi xem bảy sản phẩm và tìm ba thứ: đọc được từng món, xem trước khi ghi lại, và hoàn tác. Trong những màn hình tôi xem, chưa có sản phẩm nào đủ cả ba, nhưng mỗi bên đều làm tốt một phần."),
      ],
      compare: {
        before: l("What I learned", "Tôi học được gì"),
        after: l("What I changed", "Tôi đổi gì trong thiết kế"),
        rows: [
          { label: "MacroFactor, Ladder", before: l("Full detail doesn’t have to be long", "Đủ chi tiết không có nghĩa là phải dài"), after: l("No “View all”: items sit on Today", "Bỏ “View all”, đưa từng món lên Today") },
          { label: "BitePal, Yazio", before: l("To log again, you need to know what will be logged", "Trước khi ghi lại, cần biết sẽ ghi những gì"), after: l("A preview tray with every item selected", "Khay xem trước, mọi món đã chọn sẵn") },
          { label: "MacroFactor, Swiggy", before: l("People reuse items, not whole meals", "Người dùng dùng lại từng món, không phải cả bữa"), after: l("One select mode to copy, move, save or delete", "Một chế độ chọn để chép, chuyển, lưu hoặc xoá") },
          { label: "Cal AI", before: l("Undo beats asking “are you sure?”", "Cho hoàn tác tốt hơn là hỏi “bạn chắc chưa?”"), after: l("Every change to the diary has Undo", "Thay đổi gì trên nhật ký cũng có Undo") },
        ],
      },
      source: l("MacroFactor, Yazio, Lifesum, Cal AI, Ladder, BitePal and Swiggy, all rated above 4.4 in December 2026. Reviewed from screenshots, not live accounts.", "MacroFactor, Yazio, Lifesum, Cal AI, Ladder, BitePal và Swiggy, đều trên 4,4 sao trong tháng 12/2026. Tôi xem qua ảnh chụp, chưa dùng thử bằng tài khoản thật."),
    },
    {
      id: "structure",
      label: l("Card sorting and structure", "Card sorting và IA"),
      title: l("Five ways to log a meal again. All in different places.", "Có năm cách ghi lại một bữa, mỗi cách nằm một nơi."),
      body: [
        l("Each of the 82 features became a card, and I sorted them into six groups. The five spots in the navigation stay. What changed is how things you already logged are arranged.", "Mỗi chức năng một thẻ, tổng cộng 82 thẻ, tôi xếp thành sáu nhóm. Năm vị trí trên thanh điều hướng vẫn giữ nguyên. Chỗ thay đổi là cách sắp xếp những gì bạn đã ghi."),
      ],
      groups: [
        { title: l("Diary, 17 cards", "Nhật ký, 17 thẻ"), moved: true, items: [l("See today, item by item, and edit servings there", "Xem hôm nay, từng món một, sửa khẩu phần tại chỗ"), l("Log again, copy, move, save a meal, now together", "Ghi lại, sao chép, chuyển, lưu bữa, gom về một nhóm")] },
        { title: l("Logging food, 9 cards", "Ghi món, 9 thẻ"), items: [l("Search, barcode, voice", "Tìm món, quét mã vạch, giọng nói")] },
        { title: l("Recipes and plans, 9 cards", "Công thức và kế hoạch, 9 thẻ"), items: [l("Create a recipe, plan meals", "Tạo công thức, lên kế hoạch ăn")] },
        { title: l("Exercise and health, 17 cards", "Vận động và sức khỏe, 17 thẻ"), items: [l("Exercise, water, weight", "Vận động, nước, cân nặng")] },
        { title: l("Goals and progress, 10 cards", "Mục tiêu và tiến độ, 10 thẻ"), items: [l("Nutrition goals, progress", "Mục tiêu dinh dưỡng, tiến độ")] },
        { title: l("Account and settings, 20 cards", "Tài khoản và cài đặt, 20 thẻ"), items: [l("Profile, Premium, reminders", "Hồ sơ, Premium, lời nhắc")] },
      ],
      sort: {
        hard: {
          before: l("Could go in", "Phân vân giữa"),
          after: l("Where it went, and why", "Xếp vào đâu, vì sao"),
          rows: [
            { label: l("See macros per item and meal", "Xem macro của từng món và từng bữa"), before: l("Goals or Diary", "Mục tiêu hoặc Nhật ký"), after: l("Diary. You check macros while looking at the food, not while setting a goal", "Nhật ký. Bạn xem macro lúc nhìn món ăn, không phải lúc đặt mục tiêu") },
            { label: l("Edit a serving", "Sửa khẩu phần"), before: l("Logging food or Diary", "Ghi món hoặc Nhật ký"), after: l("Diary. It needs fixing once the item is in the day, so you now edit it right there on Today", "Nhật ký. Món đã nằm trong ngày rồi mới cần sửa, nên bản mới cho sửa ngay trên Today") },
            { label: l("Save a usual meal", "Lưu bữa thường ăn"), before: l("Recipes or Diary", "Công thức hoặc Nhật ký"), after: l("Diary. You save a meal you just logged so you can log it again", "Nhật ký. Bạn lưu bữa vừa ghi để lần sau ghi lại") },
            { label: l("Set a calorie goal per meal", "Đặt mục tiêu calo theo bữa"), before: l("Diary or Goals", "Nhật ký hoặc Mục tiêu"), after: l("Goals. It shows in the diary, but you set it once with the other goals", "Mục tiêu. Con số hiện ở nhật ký, nhưng bạn chỉ đặt một lần, cùng các mục tiêu khác") },
            { label: l("Calorie adjustment from exercise", "Điều chỉnh calo từ vận động"), before: l("Goals or Exercise", "Mục tiêu hoặc Vận động"), after: l("Exercise. The number comes from a workout, so the explanation belongs there", "Vận động. Con số này đến từ buổi tập, nên lời giải thích cũng nằm ở đó") },
            { label: l("Log water", "Ghi nước"), before: l("Logging food or Health", "Ghi món hoặc Sức khỏe"), after: l("Health, beside weight and sleep. The + menu still has a shortcut to it", "Sức khỏe, cạnh cân nặng và giấc ngủ. Menu + vẫn có lối tắt để ghi nhanh") },
            { label: l("Connect apps and devices", "Kết nối ứng dụng và thiết bị"), before: l("Exercise or Settings", "Vận động hoặc Cài đặt"), after: l("Settings. You connect once, and the data then flows to several places", "Cài đặt. Bạn kết nối một lần, sau đó dữ liệu đi về nhiều nơi") },
          ],
        },
        cards: myfitnesspalCards,
      },
      compare: {
        before: l("What I noticed", "Tôi nhận ra điều gì"),
        after: l("What I changed", "Tôi đổi gì trong thiết kế"),
        rows: [
          { label: l("The full diary", "Nhật ký đầy đủ"), before: l("It is the reason to open the app, yet it sits behind “View all”", "Là lý do mở app, vậy mà nằm sau nút “View all”"), after: l("Merged into Today, no separate screen", "Gộp thẳng vào Today, bỏ màn riêng") },
          { label: l("Logging again", "Ghi lại"), before: l("Five separate ways in", "Năm lối vào khác nhau"), after: l("One tray, from an empty meal or from select mode", "Một khay chung, mở từ bữa trống hoặc từ chế độ chọn") },
          { label: l("The macro switch", "Công tắc macro"), before: l("The same switch is in two places", "Một công tắc nằm ở hai nơi"), after: l("One place, Diary Settings", "Chỉ còn ở Diary Settings") },
        ],
      },
      source: l("82 cards from the function list, which I sorted myself. This is an internal sort, not a result with participants, and it has not been validated with users.", "Bộ 82 thẻ lấy từ function list, do tôi tự xếp. Đây là bản xếp nội bộ, không phải kết quả với người tham gia, và chưa kiểm chứng với người dùng."),
      child: true,
    },
    {
      id: "direction",
      label: l("Direction", "Định hướng"),
      title: l("The table looked more efficient. Then I counted.", "Bảng số trông hiệu quả hơn. Cho tới khi tôi đếm lại."),
      body: [
        l("The first proposal was a ledger with four columns of numbers. On paper it fit 8 items on a screen, against 5 for a tray with photos. Once both were built, it was 6 against 5.", "Đề xuất đầu tiên là một trang sổ với bốn cột số. Theo ước tính, một màn hình hiện được 8 món, còn kiểu khay có ảnh chỉ được 5. Đến khi dựng thật rồi đếm lại thì là 6 và 5."),
        l("One item of difference wasn’t worth it, so I chose the tray. You recognise a familiar meal from its photos, and a tray already suggests taking the same one again.", "Chênh nhau đúng một món thì không đáng, nên tôi chọn khay. Bữa quen thì nhìn ảnh là nhận ra, mà bản thân chiếc khay cũng gợi ý “lấy lại bữa này”."),
      ],
      figures: [
        {
          phones: true,
          pair: [
            { ...shot["look-a"], label: l("Dropped: a ledger", "Đã bỏ: trang sổ") },
            { ...shot["look-b"], label: l("Chosen: a tray", "Đã chọn: chiếc khay") },
          ],
          caption: l("Two early directions with the same data. The tray stayed; its colours and drawings did not.", "Hai hướng ban đầu, dùng cùng dữ liệu. Chiếc khay được giữ lại, còn màu và hình vẽ thì về sau tôi đổi hết."),
        },
      ],
    },
    {
      id: "look",
      label: l("Look and design system", "Giao diện và design system"),
      title: l("An empty plate says you haven’t logged dinner.", "Đĩa trống nghĩa là chưa ghi bữa tối."),
      body: [
        l("My first tray was cream and green, and no longer looked like MyFitnessPal. I went back to its logo and blue, and replaced the drawn food with photos.", "Chiếc khay đầu tiên có nền kem, chữ xanh lá, nhìn cũng ổn nhưng không còn ra MyFitnessPal. Tôi quay lại dùng đúng logo và màu xanh của app, rồi thay món vẽ tay bằng ảnh thật."),
        l("The top of the screen became a table: a meal you logged is an object on it, a meal you haven’t is an empty plate. It took five versions. The first was childish, another had people in it. I kept only objects and food.", "Phần đầu trang trở thành một bàn ăn: bữa nào ghi rồi thì có món trên bàn, bữa nào chưa ghi thì là một chiếc đĩa trống. Phần này phải đến bản thứ năm mới xong. Bản đầu nhìn trẻ con, có bản lại dùng cả nhân vật. Cuối cùng tôi chỉ giữ lại đồ vật và món ăn."),
      ],
      figures: [
        {
          early: true, phones: true,
          pair: [
            { ...shot.today, label: l("Dinner is an empty plate", "Bữa tối là đĩa trống") },
            { ...shot.preview, label: l("Yesterday’s dinner: the blue pot", "Bữa tối hôm qua: chiếc nồi xanh") },
          ],
          caption: l("Dinner is always the blue pot. Whether people read an empty plate as “not logged” is untested, so the words always say it too.", "Bữa tối luôn đi với chiếc nồi xanh. Tôi chưa test xem người dùng có hiểu đĩa trống là “chưa ghi” không, nên phần chữ luôn nói rõ điều đó."),
        },
        {
          phones: true,
          pair: [
            { ...shot.five, label: l("Five items, one without a photo", "Năm món, một món thiếu ảnh") },
            { ...shot["no-history"], label: l("Never logged a dinner", "Chưa từng ghi bữa tối") },
          ],
          caption: l("Real meals aren’t always three pretty photos. A missing photo becomes a plate with the first letter. A fourth item starts a new row, never “and 2 more”. Figma screens.", "Bữa ăn thật không phải lúc nào cũng đủ ba món với ảnh đẹp. Món thiếu ảnh thì hiện chiếc đĩa có chữ cái đầu. Từ món thứ tư thì xuống hàng, không quay lại kiểu “and 2 more”. Màn hình thiết kế trên Figma."),
        },
      ],
      palettes: [
        {
          title: l("Blue acts, everything else stays quiet", "Thấy màu xanh là bấm được, phần còn lại lùi về sau"),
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
      id: "solution",
      label: l("Design solution", "Giải pháp thiết kế"),
      title: l("Read it, log it again, fix it.", "Đọc lại, ghi lại và sửa lại."),
      body: [
        l("Three things people do with food they already logged. In each pair, the dashed box marks the problem and the gold box marks the answer.", "Đó là ba việc người dùng làm với món đã ghi. Trong mỗi cặp ảnh, khung nét đứt là chỗ có vấn đề, khung vàng là câu trả lời ở bản mới."),
      ],
    },
    {
      id: "tray",
      label: l("Reading a meal", "Đọc một bữa"),
      title: l("Decision 1: a meal is a tray, not a line of text.", "Quyết định 1: mỗi bữa là một khay, không phải một dòng chữ."),
      body: [
        l("Each item gets a compartment, and the meal’s macros sit on top of the tray.", "Mỗi món nằm trong một ngăn riêng, còn macro của cả bữa thì nằm ngay trên đầu khay."),
      ],
      figures: [
        {
          id: "up-tray", phones: true,
          pair: [
            { ...shot["today-before"], label: today, tone: "old", say: l("One name and a count. The rest is behind “View all”.", "Tên một món và một con số. Phần còn lại nằm sau “View all”.") },
            { ...shot.today, label: concept, tone: "new", say: l("Every item, right on Today.", "Đủ từng món, ngay trên Today.") },
          ],
          decision: {
            problem: l("You have to open another screen to know what you ate.", "Phải mở thêm một màn hình mới biết mình đã ăn gì."),
            choice: l("Show every item with a photo, and always show the meal’s macros.", "Hiện đủ từng món kèm ảnh, và luôn hiện macro của cả bữa."),
            dropped: l("The ledger. It is still better for comparing macros between items.", "Trang sổ, dù nó vẫn tiện hơn khi so macro giữa các món."),
            cost: l("Trays take space, an item’s own macros need one more tap, and the app needs photos of many foods.", "Khay tốn chỗ, xem macro của riêng một món phải bấm thêm một lần, và app cần ảnh cho rất nhiều món."),
          },
        },
      ],
      source: l("Audit issues UX-01 and UX-02. MyFitnessPal screen from Mobbin.", "Vấn đề UX-01 và UX-02 trong audit. Màn MyFitnessPal lấy từ Mobbin."),
      child: true,
    },
    {
      id: "again",
      label: l("Logging a meal again", "Ghi lại một bữa"),
      title: l("Decision 2: look at yesterday’s meal before it is logged.", "Quyết định 2: xem lại bữa hôm qua có gì rồi mới ghi."),
      body: [
        l("Tap Log again and every item is already selected. Take off what you skipped, and the calories left change with it. With the sample dinner, all three items leave 95 calories; without the broccoli, 150.", "Bấm Log again thì mọi món đã được chọn sẵn. Hôm nay không ăn món nào thì bỏ món đó ra, số calo còn lại đổi theo ngay. Với bữa tối mẫu, ghi cả ba món thì còn 95 calo, bỏ bông cải ra thì còn 150."),
      ],
      figures: [
        {
          id: "up-again", phones: true,
          pair: [
            { ...shot["again-before"], label: today, tone: "old", say: l("Hidden behind a swipe, and it won’t say what goes in.", "Nằm ẩn sau thao tác vuốt, cũng không nói sẽ ghi gì.") },
            { ...shot.preview, label: concept, tone: "new", say: l("Three items by name, and what they leave for today.", "Ba món có tên, và số calo còn lại hôm nay.") },
          ],
          decision: {
            problem: l("If the ten items are wrong, you delete them yourself.", "Lỡ mười món đó không đúng thì bạn phải tự đi xoá."),
            choice: l("A preview tray, then Undo right after logging.", "Một khay xem trước, và Undo ngay sau khi ghi."),
            dropped: l("The swipe. It is easy to miss and has no room for a preview.", "Thao tác vuốt. Nó dễ bị bỏ lỡ, lại không có chỗ để xem trước."),
            cost: l("Two taps instead of one swipe, slower if you eat exactly the same every day.", "Chạm hai lần thay vì vuốt một lần, chậm hơn nếu hôm nào cũng ăn y hệt."),
          },
        },
        {
          ...clip.again, phones: true,
          caption: l("Take an item off, put it back, log all three, undo. Recorded from the prototype, sample data.", "Bỏ một món ra, chọn lại, ghi cả ba món rồi hoàn tác. Quay từ bản chạy thử, dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { ...shot["has-items"], label: l("The meal already has food", "Bữa này đã có món") },
            { ...shot.logged, label: l("Logged, with a way back", "Đã ghi, vẫn quay lại được") },
          ],
          caption: l("The app says when items will be added to a meal instead of replacing it, and any change can be undone right after.", "Nếu bữa đã có món, app báo trước là món mới sẽ được thêm vào chứ không thay thế. Ghi xong thấy sai thì hoàn tác được ngay."),
        },
      ],
      source: l("Audit issues UX-03 and UX-05. MyFitnessPal screen from Mobbin.", "Vấn đề UX-03 và UX-05 trong audit. Màn MyFitnessPal lấy từ Mobbin."),
      child: true,
    },
    {
      id: "select",
      label: l("Moving and fixing", "Chuyển và sửa món"),
      title: l("Decision 3: need two items? Pick two items.", "Quyết định 3: cần hai món thì chỉ chọn hai món."),
      body: [
        l("Press Select, pick the items, then copy, move, save or delete them. The day and the meal are on one screen.", "Bấm Select, chọn đúng món mình cần, rồi chép, chuyển, lưu hoặc xoá. Ngày và bữa muốn chuyển tới nằm chung trên một màn hình."),
      ],
      figures: [
        {
          id: "up-select", phones: true,
          pair: [
            { ...shot["copy-before"], label: today, tone: "old", say: l("Copies the meal. Extra items are yours to delete.", "Chép cả bữa, món thừa thì tự xoá.") },
            { ...shot["move-to"], label: concept, tone: "new", say: l("Two items, and where they go.", "Hai món, và nơi chúng sẽ tới.") },
          ],
          decision: {
            problem: l("Two items can only be copied by copying the whole meal.", "Muốn chép hai món thì phải chép cả bữa."),
            choice: l("One select mode for copy, move, save and delete.", "Một chế độ chọn dùng chung cho chép, chuyển, lưu và xoá."),
            dropped: l("Copying whole meals only, then cleaning up.", "Chỉ cho chép cả bữa rồi tự dọn phần thừa."),
            cost: l("One more mode to learn.", "Người dùng phải làm quen thêm một chế độ."),
          },
        },
        {
          ...clip.move, phones: true,
          caption: l("Two items move from breakfast to dinner. The day’s total stays the same. Sample data.", "Chuyển hai món từ bữa sáng sang bữa tối, tổng calo của cả ngày không đổi. Dữ liệu mẫu."),
        },
        {
          phones: true,
          pair: [
            { ...shot.portion, label: l("See it before you save", "Thấy trước khi lưu") },
            { ...shot.unusual, label: l("One question at 20 cups", "Hỏi lại khi nhập 20 cup") },
          ],
          caption: l("Portions follow the same idea. The new calories sit beside the old. The current app saves a recipe with 1 kg of cocoa without a word; here an item above the whole day’s goal gets one question, and you can still keep it. That threshold is my assumption. Left, the prototype. Right, the Figma design.", "Khẩu phần cũng theo cách đó: số calo mới hiện cạnh số cũ. App hiện tại cho lưu cả công thức có 1 kg ca cao mà không hỏi gì. Ở bản mới, món nào vượt mục tiêu calo của cả ngày thì app hỏi lại một lần, và bạn vẫn được giữ. Ngưỡng này là giả định của tôi. Bên trái là bản chạy thử, bên phải là thiết kế trên Figma."),
        },
      ],
      source: l("Audit issues UX-04 and UX-08, and MyFitnessPal’s help page. MyFitnessPal screen from Mobbin.", "Vấn đề UX-04 và UX-08 trong audit, cùng trang trợ giúp của MyFitnessPal. Màn MyFitnessPal lấy từ Mobbin."),
      child: true,
    },
    {
      id: "check",
      label: l("Checking the design", "Kiểm tra thiết kế"),
      title: l("My first tray repeated the problem I was fixing.", "Bản khay đầu tiên lặp lại đúng vấn đề tôi đang sửa."),
      body: [
        l("Checked against the project’s own checklist, the first tray had 8 mistakes. Yesterday’s tray showed a single item, which is “and 9 more” all over again. Then the design became a SwiftUI app, and pressing through it turned up five bugs that 25 finished screens had not shown.", "Đối chiếu với checklist của dự án, bản khay đầu tiên có 8 lỗi. Khay của hôm qua chỉ vẽ một món, tức là lặp lại đúng chuyện “and 9 more”. Sau đó, thiết kế được dựng thành app SwiftUI. Bấm thử mới lộ ra thêm năm lỗi mà nhìn 25 màn hình đã vẽ xong thì không thấy."),
      ],
      compare: {
        before: l("What was wrong", "Lỗi ở đâu"),
        after: l("Fixed with", "Sửa thế nào"),
        rows: [
          { label: l("Yesterday’s tray", "Khay hôm qua"), before: l("One item drawn", "Chỉ vẽ một món"), after: l("Three items, a count and the total", "Đủ ba món, số món và tổng calo") },
          { label: l("Log again button", "Nút Log again"), before: l("28 pt high, hard to press", "Cao 28 pt, khó bấm"), after: l("46 pt", "Cao 46 pt") },
          { label: l("Opening the app", "Khi mở app"), before: l("The tab bar covered Log again", "Thanh tab che mất nút Log again"), after: l("A Log dinner again button at the top", "Thêm nút Log dinner again ở đầu trang") },
          { label: l("A meal with food in it", "Bữa đã có món"), before: l("No way to reach Log again", "Không còn đường nào vào Log again"), after: l("A Log breakfast again row in Add food", "Thêm dòng Log breakfast again trong Add food") },
        ],
      },
      child: true,
    },
    {
      id: "result",
      label: l("Result and lessons", "Kết quả và bài học"),
      title: l("The calories add up. Whether it is faster is unknown.", "Calo đã tính đúng. Có nhanh hơn không thì tôi chưa biết."),
      body: [
        l("The prototype runs on the iPhone simulator. Its calorie logic passes 12 checks, and 300 random moves leave the day’s total unchanged. That proves the arithmetic, not the design: nobody outside the project has used it.", "Bản chạy thử đã chạy được trên iPhone giả lập. Phần tính calo qua đủ 12 phép kiểm tra, chuyển món ngẫu nhiên 300 lần thì tổng của ngày vẫn không đổi. Nhưng điều này chỉ cho thấy phép tính đúng, chưa nói được thiết kế có tốt không, vì chưa có ai ngoài dự án dùng thử."),
      ],
      groups: [
        { title: l("Delivered", "Đã hoàn thành"), items: [l("Audit of 76 flows, 9 issues", "Audit 76 flow, 9 vấn đề"), l("Review of seven products", "So sánh bảy sản phẩm"), l("25 Figma screens, 15 of them states and edge cases", "25 màn Figma, trong đó 15 trạng thái và edge case"), l("SwiftUI prototype", "Bản chạy thử bằng SwiftUI")] },
        { title: l("Limits", "Còn hạn chế"), items: [l("The audit used screenshots of an older version, not the live app", "Audit dựa trên ảnh chụp của một bản cũ hơn, chưa thao tác trên app thật"), l("The card sort is internal and the personas are assumptions, neither validated with users", "Card sorting là bản xếp nội bộ, persona là giả định, cả hai chưa kiểm chứng với người dùng"), l("Three other issues have no screens yet: promo cards, the weight prediction and the More menu", "Còn ba vấn đề chưa vẽ màn hình: thẻ giới thiệu, dự đoán cân nặng và mục More")] },
        { title: l("What I would do differently", "Nếu làm lại, tôi sẽ"), items: [l("Count before arguing. The ledger’s big lead was one item", "Đếm thử trước rồi mới lập luận. Trang sổ tưởng hơn hẳn, hoá ra chỉ hơn một món"), l("Run it on a phone before drawing every state", "Chạy thử trên máy trước khi vẽ đủ các trạng thái"), l("Lock the logo and colours first. I did it late and recoloured 25 screens", "Chốt logo và màu gốc trước. Lần này tôi làm muộn nên phải đổi màu lại cả 25 màn hình")] },
      ],
    },
    {
      id: "unproven",
      label: l("Still to prove", "Cần kiểm chứng"),
      title: l("Next: five people, yesterday’s dinner, one item less.", "Bước tiếp theo: nhờ năm người ghi lại bữa tối hôm qua, bớt một món."),
      body: [
        l("Three tasks, no help. For the first two, the target is that at least four of five manage it. For moving items, I would count taps against the real app.", "Ba nhiệm vụ, không hướng dẫn gì thêm. Với hai việc đầu, mục tiêu là ít nhất bốn trên năm người làm được. Riêng việc chuyển món, tôi sẽ đếm số lần chạm rồi so với app thật."),
      ],
      compare: {
        before: l("The task", "Nhiệm vụ"),
        after: l("It works if", "Đạt nếu"),
        rows: [
          { label: l("Reading a meal", "Đọc một bữa"), before: l("Say what was in breakfast and how much protein it had", "Nói bữa sáng gồm món gì và có bao nhiêu protein"), after: l("They answer without leaving Today", "Trả lời đúng mà không rời màn Today") },
          { label: l("Logging again", "Ghi lại"), before: l("Log yesterday’s dinner without one item", "Ghi lại bữa tối hôm qua, bớt một món"), after: l("They find the tray and take the item off", "Tự tìm ra chiếc khay và bỏ được món đó") },
          { label: l("Moving two items", "Chuyển hai món"), before: l("Do it here and in the real app", "Làm trên cả bản này và app thật"), after: l("It takes fewer taps here", "Bản này cần ít lần chạm hơn") },
        ],
      },
      source: l("MyFitnessPal and the other apps belong to their owners. Meals and calories in the prototype are sample data, not nutrition advice; food photos are from Unsplash.", "MyFitnessPal và các app khác thuộc về chủ sở hữu của chúng. Bữa ăn và số calo trong bản chạy thử là dữ liệu mẫu, không phải lời khuyên dinh dưỡng; ảnh món từ Unsplash."),
      child: true,
    },
  ],
};
