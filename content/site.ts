// All the words and pictures on the site live in this file.
// Everything below is placeholder content, except peopleDesk (see peopledesk.ts): replace it with your own.
//
// Words come in pairs: l("English", "Tiếng Việt"). A plain "string" shows in both languages.
//
// To use a real picture, put it in /public (for example /public/work/one.jpg)
// and set `image: "/work/one.jpg"`. Without `image`, the drawn `art` is shown.

import type { IconName } from "@/components/Icon";
import { peopledesk } from "./peopledesk";
import { l, type Text } from "./text";

export type Art =
  | "sun" | "orbit" | "bars" | "dots" | "tiles" | "waves" | "curve" | "steps";

/** A place on a screen in the pixels of a 1440 by 828 window: left, top, width, height. */
export type Area = [number, number, number, number];

/** One side of a pair. `focus` cuts the picture to a part that stays readable: left, top, width. `marks` outline what `say` is about. */
export type Side = { label: Text; image: string; alt: Text; ratio?: number; say?: Text; focus?: [number, number, number]; marks?: Area[] };

export type Figure = {
  caption?: Text;
  /** A heading above a pair, usually the question both screens should answer. */
  title?: Text;
  /** A drawn placeholder, used until there is an `image`. */
  art?: Art;
  image?: string;
  /** A silent MP4. `image` is then the picture shown before it plays. */
  video?: string;
  /** Shown above the section's table instead of below it. */
  early?: boolean;
  /** Shape of `image` as width / height. */
  ratio?: number;
  /** Two pictures to compare: first the old, then the new. */
  pair?: Side[];
  /** Puts the pair one above the other, for wide cuts. */
  stack?: boolean;
  /** The pair shows two versions of equal standing, so neither is marked as the better one. */
  same?: boolean;
  /** What `image` shows, for people who can't see it. */
  alt?: Text;
};

export type Section = {
  id: string;
  label: Text;
  /** A small tag beside the label, such as "Decision 1". */
  badge?: Text;
  title: Text;
  /** **Double stars** mark the words to read first. */
  body: Text[];
  /** The one sentence to remember, set large. */
  pull?: Text;
  /** Key numbers in a row. `accent` marks the one that matters most. */
  stats?: { value: string; text: Text; accent?: boolean }[];
  /** Amounts drawn to scale. `share` is the length, from 0 to 1. */
  bars?: { rows: { label: Text; value: Text; share: number; accent?: boolean }[]; note: Text };
  /** Cards side by side, such as one for each kind of user. */
  cards?: { icon: IconName; title: Text; rows: { label?: Text; text: Text }[] }[];
  figures?: Figure[];
  /** A table of two columns. `change` goes from worse to better, `lead` from a cause to what follows. */
  compare?: { kind: "change" | "lead"; before: Text; after: Text; rows: { label: Text; before: Text; after: Text }[] };
  /** Short lists side by side, such as the areas of a menu. `moved` gives one the accent colour. */
  groups?: { title: Text; items: Text[]; moved?: boolean; icon?: IconName }[];
  /** What the choice in this section costs. */
  cost?: Text;
  /** Colour chips with what each colour is for. */
  palettes?: { title: Text; colors: { hex: string; use: Text }[] }[];
  /** Steps of a user flow. `ask` marks a step where the app stops to ask. */
  flows?: { title: Text; steps: { text: Text; ask?: boolean }[] }[];
  /** Where the claims in this section come from. */
  source?: Text;
  child?: boolean;
};

/** One fact at the top of a case study: a short answer, then a line of detail or a row of labelled icons. */
export type Fact = { icon: IconName; label: Text; value: Text; note?: Text; items?: { icon: IconName; text: Text }[] };

export type Project = {
  slug: string;
  title: Text;
  status: Text;
  summary: Text;
  art: Art;
  image?: string;
  /** A silent MP4 at the top of the case study. `image` is then the picture shown before it plays. */
  video?: { src: string; alt: Text };
  /** An animated GIF for the card on the Work page. Visitors who ask for less motion see `image`. */
  gif?: string;
  /** Cover shape as width / height. */
  ratio: number;
  /** Set this to link the card to another site instead of a case study. */
  href?: string;
  meta: Fact[];
  sections: Section[];
};

export const site = {
  name: "Bryan Le",
  tagline: l("Product Designer & Builder", "Nhà thiết kế & phát triển sản phẩm"),
  description: l("Portfolio of Bryan Le, product designer and builder.", "Portfolio của Bryan Le, nhà thiết kế và phát triển sản phẩm."),
  // The live address, such as "https://example.com". Link previews need it on hosts other than Vercel.
  url: "",
  // Placeholder: replace with the real address.
  email: "hello@example.com",
  // Digits only, starting with the country code.
  phone: "84812914786",
  // Links with an empty url stay hidden until you fill them in.
  socials: [
    { label: "LinkedIn", url: "" },
    { label: "GitHub", url: "" },
    { label: "Instagram", url: "" },
  ],
};

// Shown at the bottom of every page and in the question panel.
export const contacts: { label: Text; url: string }[] = [
  { label: "Email", url: `mailto:${site.email}` },
  { label: "Phone", url: `tel:+${site.phone}` },
  { label: "Zalo", url: `https://zalo.me/${site.phone}` },
  { label: "WhatsApp", url: `https://wa.me/${site.phone}` },
];

const meta: Fact[] = [
  { icon: "person", label: l("Role", "Vai trò"), value: l("Your role", "Vai trò của bạn") },
  { icon: "hourglass", label: l("Timeline", "Thời gian"), value: l("Month to month, year", "Từ tháng đến tháng, năm") },
  { icon: "people", label: l("Team", "Đội ngũ"), value: l("Who you worked with", "Bạn làm cùng ai") },
  { icon: "layers", label: l("Scope", "Phạm vi"), value: l("What you owned", "Phần bạn phụ trách") },
];

// A case study outline shared by the placeholder projects.
// Give each project its own `sections` array as you write it.
const outline: Section[] = [
  {
    id: "overview",
    label: l("Overview", "Tổng quan"),
    title: l("Say what changed, in one sentence.", "Nói điều đã thay đổi, trong một câu."),
    body: [
      l("Start with the result, then who it was for. A reader who stops here should still know what you made and why it mattered.", "Bắt đầu bằng kết quả, rồi đến người được hưởng lợi. Người đọc dừng ở đây vẫn nên biết bạn đã làm gì và vì sao điều đó quan trọng."),
    ],
  },
  {
    id: "problem",
    label: l("Problem", "Vấn đề"),
    title: l("Show the problem before the solution.", "Cho thấy vấn đề trước khi nói giải pháp."),
    body: [
      l("Describe what people were trying to do and where it broke down. One real quote, recording or number does more than a paragraph of background.", "Mô tả người dùng đang cố làm gì và bị vướng ở đâu. Một câu trích dẫn, đoạn ghi hình hay con số thật có giá trị hơn cả đoạn văn bối cảnh."),
    ],
    figures: [{ art: "dots", caption: l("Evidence: a screenshot, a journey or a chart", "Bằng chứng: ảnh chụp màn hình, hành trình hoặc biểu đồ") }],
  },
  {
    id: "exploration",
    label: l("Exploration", "Khám phá"),
    title: l("Include the ideas you dropped.", "Kể cả những ý tưởng đã bỏ."),
    body: [
      l("Show two or three directions side by side and explain what each one got right.", "Đặt hai hoặc ba hướng cạnh nhau và giải thích điểm hay của từng hướng."),
    ],
    figures: [{ art: "tiles", caption: l("Early directions", "Các hướng ban đầu") }],
    child: true,
  },
  {
    id: "decision",
    label: l("Decision", "Quyết định"),
    title: l("Explain the trade-off you chose.", "Giải thích sự đánh đổi bạn đã chọn."),
    body: [
      l("Name the constraint that settled it, such as time, technology or something you learned in testing.", "Nêu ràng buộc đã quyết định lựa chọn, như thời gian, công nghệ hoặc điều bạn học được khi thử nghiệm."),
    ],
    child: true,
  },
  {
    id: "solution",
    label: l("Solution", "Giải pháp"),
    title: l("Let the final work take up space.", "Để sản phẩm cuối có không gian."),
    body: [
      l("Use large images or short videos, with one caption each. Point at the details you would want a colleague to notice.", "Dùng ảnh lớn hoặc video ngắn, mỗi cái một chú thích. Chỉ ra những chi tiết bạn muốn đồng nghiệp chú ý."),
    ],
    figures: [{ art: "steps", caption: l("The final design", "Thiết kế cuối cùng") }],
  },
  {
    id: "reflection",
    label: l("Reflection", "Nhìn lại"),
    title: l("Close with what you would do next.", "Kết bằng việc bạn sẽ làm tiếp theo."),
    body: [l("Share the outcome you can back up, and one thing you would do differently.", "Chia sẻ kết quả bạn có thể chứng minh, và một điều bạn sẽ làm khác đi.")],
  },
];

const project = (
  p: Pick<Project, "slug" | "title" | "status" | "art" | "ratio">,
): Project => ({
  ...p,
  summary: l("One line on what this project is and who it helps.", "Một câu về dự án này là gì và giúp cho ai."),
  meta,
  sections: outline,
});

// Cards fill the two columns in turn: left, right, left, right.
export const projects: Project[] = [
  peopledesk,
  project({ slug: "project-two", title: l("Project Two", "Dự án hai"), status: l("Shipped 2026", "Ra mắt 2026"), art: "orbit", ratio: 5 / 4 }),
  project({ slug: "project-three", title: l("Project Three", "Dự án ba"), status: l("Contract 2025", "Hợp đồng 2025"), art: "tiles", ratio: 13 / 9 }),
  project({ slug: "project-four", title: l("Project Four", "Dự án bốn"), status: l("Shipped 2025", "Ra mắt 2025"), art: "waves", ratio: 16 / 9 }),
  project({ slug: "project-five", title: l("Project Five", "Dự án năm"), status: l("Concept 2025", "Ý tưởng 2025"), art: "curve", ratio: 16 / 9 }),
  project({ slug: "project-six", title: l("Project Six", "Dự án sáu"), status: l("Shipped 2024", "Ra mắt 2024"), art: "bars", ratio: 13 / 9 }),
  project({ slug: "project-seven", title: l("Project Seven", "Dự án bảy"), status: l("Concept 2024", "Ý tưởng 2024"), art: "dots", ratio: 5 / 4 }),
  project({ slug: "project-eight", title: l("Project Eight", "Dự án tám"), status: l("Shipped 2023", "Ra mắt 2023"), art: "steps", ratio: 16 / 9 }),
];

export type Note = { text: Text; from: Text };

export const notes: Note[] = [
  { text: l("This wall is for short notes. Edit them in content/site.ts.", "Bức tường này dành cho ghi chú ngắn. Sửa trong content/site.ts."), from: l("Placeholder", "Nội dung mẫu") },
  { text: l("A line you keep coming back to.", "Một câu bạn luôn nhớ tới."), from: l("Placeholder", "Nội dung mẫu") },
  { text: l("Something a teammate taught you.", "Điều một đồng đội đã dạy bạn."), from: l("Placeholder", "Nội dung mẫu") },
  { text: l("What you are reading this month.", "Bạn đang đọc gì tháng này."), from: l("Placeholder", "Nội dung mẫu") },
  { text: l("A small detail you noticed in a product, and why it works.", "Một chi tiết nhỏ bạn để ý trong một sản phẩm, và vì sao nó hay."), from: l("Placeholder", "Nội dung mẫu") },
  { text: l("A question you have not answered yet.", "Một câu hỏi bạn chưa trả lời được."), from: l("Placeholder", "Nội dung mẫu") },
];

export const about = {
  intro: l("Hi, I’m Bryan. I design products and build them too.", "Chào, mình là Bryan. Mình thiết kế sản phẩm và tự tay xây dựng chúng."),
  body: [
    l("Use this paragraph for what you do now and the kind of problems you like working on.", "Dùng đoạn này để nói công việc hiện tại và loại vấn đề bạn thích giải quyết."),
    l("Use this one for how you got here, and what you do away from the screen.", "Dùng đoạn này để kể bạn đã đến đây thế nào, và bạn làm gì khi rời màn hình."),
  ],
  experience: [
    { year: "2026", place: l("Company name", "Tên công ty"), role: l("Your role", "Vai trò của bạn") },
    { year: "2025", place: l("Company name", "Tên công ty"), role: l("Your role", "Vai trò của bạn") },
    { year: "2024", place: l("Company name", "Tên công ty"), role: l("Your role", "Vai trò của bạn") },
    { year: "2023", place: l("School name", "Tên trường"), role: l("What you studied", "Ngành bạn học") },
  ],
  // Set `image` on each photo to replace the drawn placeholder.
  photos: [
    { alt: "Portrait", art: "sun", ratio: 4 / 5 },
    { alt: "At work", art: "steps", ratio: 3 / 2 },
    { alt: "Travel", art: "waves", ratio: 3 / 4 },
    { alt: l("Team", "Đội ngũ"), art: "tiles", ratio: 3 / 2 },
    { alt: "Hobby", art: "orbit", ratio: 4 / 5 },
    { alt: "Outdoors", art: "curve", ratio: 4 / 3 },
  ] as { alt: string; art: Art; image?: string; ratio: number }[],
};

// The panel behind the star icon: ready-made questions with your own answers.
export const ask = {
  title: l("Ask Bryan", "Hỏi Bryan"),
  greeting: l("Hey, ask away.", "Chào bạn, cứ hỏi nhé."),
  questions: [
    { q: l("What are you working on now?", "Bạn đang làm gì?"), a: l("Placeholder answer: a sentence or two on your current role or project.", "Câu trả lời mẫu: một hai câu về vai trò hoặc dự án hiện tại.") },
    { q: l("Which project should I read first?", "Mình nên đọc dự án nào trước?"), a: l("Placeholder answer: point to the case study you are proudest of, and say why.", "Câu trả lời mẫu: chỉ ra dự án bạn tự hào nhất và nói lý do.") },
    { q: l("Are you open to new work?", "Bạn có nhận việc mới không?"), a: l("Placeholder answer: say what you are looking for and how to reach you.", "Câu trả lời mẫu: nói bạn đang tìm gì và cách liên hệ với bạn.") },
  ],
};
