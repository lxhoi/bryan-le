// All the words and pictures on the site live in this file.
// Everything below is placeholder content, except peopleDesk, Splitwise, MyFitnessPal, Ticketmaster, Zoho CRM and Faire (see peopledesk.ts, splitwise.ts, myfitnesspal.ts, ticketmaster.ts, zoho.ts and faire.ts): replace it with your own.
//
// Words come in pairs: l("English", "Tiếng Việt"). A plain "string" shows in both languages.
//
// To use a real picture, put it in /public (for example /public/work/one.jpg)
// and set `image: "/work/one.jpg"`. Without `image`, the drawn `art` is shown.

import type { IconName } from "@/components/Icon";
import { faire } from "./faire";
import { myfitnesspal } from "./myfitnesspal";
import { peopledesk } from "./peopledesk";
import { splitwise } from "./splitwise";
import { l, type Text } from "./text";
import { ticketmaster } from "./ticketmaster";
import { zoho } from "./zoho";

export type Art =
  | "sun" | "orbit" | "bars" | "dots" | "tiles" | "waves" | "curve" | "steps";

/** A box on a picture as [x, y, width, height], in fractions of the picture. */
export type Mark = [number, number, number, number];

/** A screenshot, see screens.ts. `marks` point at the change; `crop` is the part shown up close, as [x, y, width]. */
export type Screen = { image: string; alt: Text; ratio: number; marks?: Mark[]; crop?: [number, number, number] };

/** One screen of a pair. `say` is its point in a sentence; `tone` marks the version left behind and the one that replaced it, and turns on the screen's marks. */
export type Side = Screen & { label: Text; say?: Text; tone?: "old" | "new" };

/** One upgrade, shown as two close-ups side by side. `to` is the `id` of the figure with the full screens. */
export type Highlight = { to: string; title: Text; before: Screen & { say: Text }; after: Screen & { say: Text } };

/** Why a design is the way it is, in four short answers. */
export type Decision = { problem: Text; choice: Text; dropped: Text; cost: Text };

export type Figure = {
  /** Lets a link jump to this picture. */
  id?: string;
  /** What the picture shows, as a small heading above it. */
  title?: Text;
  caption?: Text;
  /** A drawn placeholder, used until there is an `image`. */
  art?: Art;
  image?: string;
  /** A silent MP4. `image` is then the picture shown before it plays. */
  video?: string;
  /** Shown above the section's table instead of below it. */
  early?: boolean;
  /** Shape of `image` as width / height. */
  ratio?: number;
  /** Two pictures one above the other, such as before and after. Each has its own label. */
  pair?: Side[];
  /** Phone screens: a pair sits side by side, and a clip keeps the width of a phone. */
  phones?: boolean;
  /** What `image` shows, for people who can't see it. */
  alt?: Text;
  decision?: Decision;
};

/** A three-column table: a label, then two texts side by side. */
export type Compare = { before: Text; after: Text; rows: { label: Text; before: Text; after: Text }[] };

/** One group of a card sort. `true` marks a card that was hard to place. */
export type CardGroup = { title: Text; cards: [text: Text, hard?: true][] };

export type Section = {
  id: string;
  label: Text;
  title: Text;
  body: Text[];
  figures?: Figure[];
  /** Puts the project's facts (role, status, scope) in this section. */
  facts?: boolean;
  /** The biggest upgrades as close-ups. */
  highlights?: { before: Text; after: Text; items: Highlight[] };
  /** A before and after table. */
  compare?: Compare;
  /** The changes at a glance: one line each, grouped by part of the product. `to` is the `id` of the figure that shows it. */
  upgrades?: { title?: Text; before: Text; after: Text; areas: { icon: IconName; title: Text; rows: { to: string; before: Text; after: Text }[] }[] };
  /** Short lists side by side, such as the areas of a menu. `moved` gives one the accent colour. */
  groups?: { title: Text; items: Text[]; moved?: boolean }[];
  /** An internal card sort: the cards that fitted two groups, then every card by group. `compare` is then shown below it. */
  sort?: { hard: Compare; cards: CardGroup[] };
  /** Colour chips with what each colour is for. */
  palettes?: { title: Text; colors: { hex: string; use: Text }[] }[];
  /** Steps of a user flow. `ask` marks a step where the app stops to ask. */
  flows?: { title: Text; steps: { text: Text; ask?: boolean }[] }[];
  /** Where the claims in this section come from. */
  source?: Text;
  /** Belongs to the section above it, so the contents list leaves it out. */
  child?: boolean;
};

/** One fact about a project: a short answer, then a line of detail or a row of labelled icons. */
export type Fact = { icon: IconName; label: Text; value: Text; note?: Text; items?: { icon: IconName; text: Text }[] };

export type Project = {
  slug: string;
  title: Text;
  summary: Text;
  art: Art;
  image?: string;
  /** A silent MP4 at the top of the case study. `image` is then the picture shown before it plays. */
  video?: { src: string; alt: Text };
  /** An animated GIF or WebP for the card on the Work page. Visitors who ask for less motion see `image`. */
  gif?: string;
  /** A silent MP4 for the card on the Work page, used instead of `gif` when motion has to be smooth. `poster` is its first frame. */
  thumb?: { src: string; poster: string };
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

// Cards fill the two columns in turn: left, right, left, right.
export const projects: Project[] = [
  peopledesk,
  splitwise,
  myfitnesspal,
  ticketmaster,
  zoho,
  faire,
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
  intro: l("Hi, I’m Bryan. I design products and build them too.", "Chào, tôi là Bryan. Tôi thiết kế sản phẩm và tự tay xây dựng chúng."),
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
    { q: l("Which project should I read first?", "Nên đọc dự án nào trước?"), a: l("Placeholder answer: point to the case study you are proudest of, and say why.", "Câu trả lời mẫu: chỉ ra dự án bạn tự hào nhất và nói lý do.") },
    { q: l("Are you open to new work?", "Bạn có nhận việc mới không?"), a: l("Placeholder answer: say what you are looking for and how to reach you.", "Câu trả lời mẫu: nói bạn đang tìm gì và cách liên hệ với bạn.") },
  ],
};
