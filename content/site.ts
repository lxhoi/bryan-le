// All the words and pictures on the site live in this file.
// Everything below is placeholder content: replace it with your own.
//
// To use a real picture, put it in /public (for example /public/work/one.jpg)
// and set `image: "/work/one.jpg"`. Without `image`, the drawn `art` is shown.

export type Art =
  | "sun" | "orbit" | "bars" | "dots" | "tiles" | "waves" | "curve" | "steps";

export type Section = {
  id: string;
  label: string;
  title: string;
  body: string[];
  figure?: { art: Art; image?: string; caption: string };
  child?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  status: string;
  summary: string;
  art: Art;
  image?: string;
  /** Cover shape as width / height. */
  ratio: number;
  /** Set this to link the card to another site instead of a case study. */
  href?: string;
  meta: { label: string; value: string }[];
  sections: Section[];
};

export const site = {
  name: "Bryan Le",
  tagline: "Product Designer & Builder",
  description: "Portfolio of Bryan Le, product designer and builder.",
  // The live address, such as "https://example.com". Link previews need it on hosts other than Vercel.
  url: "",
  email: "hello@example.com",
  // Links with an empty url stay hidden until you fill them in.
  socials: [
    { label: "LinkedIn", url: "" },
    { label: "GitHub", url: "" },
    { label: "Instagram", url: "" },
  ],
};

const meta = [
  { label: "Role", value: "Your role" },
  { label: "Timeline", value: "Month to month, year" },
  { label: "Team", value: "Who you worked with" },
  { label: "Scope", value: "What you owned" },
];

// A case study outline shared by the placeholder projects.
// Give each project its own `sections` array as you write it.
const outline: Section[] = [
  {
    id: "overview",
    label: "Overview",
    title: "Say what changed, in one sentence.",
    body: [
      "Start with the result, then who it was for. A reader who stops here should still know what you made and why it mattered.",
    ],
  },
  {
    id: "problem",
    label: "Problem",
    title: "Show the problem before the solution.",
    body: [
      "Describe what people were trying to do and where it broke down. One real quote, recording or number does more than a paragraph of background.",
    ],
    figure: { art: "dots", caption: "Evidence: a screenshot, a journey or a chart" },
  },
  {
    id: "exploration",
    label: "Exploration",
    title: "Include the ideas you dropped.",
    body: [
      "Show two or three directions side by side and explain what each one got right.",
    ],
    figure: { art: "tiles", caption: "Early directions" },
    child: true,
  },
  {
    id: "decision",
    label: "Decision",
    title: "Explain the trade-off you chose.",
    body: [
      "Name the constraint that settled it, such as time, technology or something you learned in testing.",
    ],
    child: true,
  },
  {
    id: "solution",
    label: "Solution",
    title: "Let the final work take up space.",
    body: [
      "Use large images or short videos, with one caption each. Point at the details you would want a colleague to notice.",
    ],
    figure: { art: "steps", caption: "The final design" },
  },
  {
    id: "reflection",
    label: "Reflection",
    title: "Close with what you would do next.",
    body: ["Share the outcome you can back up, and one thing you would do differently."],
  },
];

const project = (
  p: Pick<Project, "slug" | "title" | "status" | "art" | "ratio">,
): Project => ({
  ...p,
  summary: "One line on what this project is and who it helps.",
  meta,
  sections: outline,
});

// Cards fill the two columns in turn: left, right, left, right.
export const projects: Project[] = [
  project({ slug: "project-one", title: "Project One", status: "Shipped 2026", art: "sun", ratio: 16 / 9 }),
  project({ slug: "project-two", title: "Project Two", status: "Shipped 2026", art: "orbit", ratio: 5 / 4 }),
  project({ slug: "project-three", title: "Project Three", status: "Contract 2025", art: "tiles", ratio: 13 / 9 }),
  project({ slug: "project-four", title: "Project Four", status: "Shipped 2025", art: "waves", ratio: 16 / 9 }),
  project({ slug: "project-five", title: "Project Five", status: "Concept 2025", art: "curve", ratio: 16 / 9 }),
  project({ slug: "project-six", title: "Project Six", status: "Shipped 2024", art: "bars", ratio: 13 / 9 }),
  project({ slug: "project-seven", title: "Project Seven", status: "Concept 2024", art: "dots", ratio: 5 / 4 }),
  project({ slug: "project-eight", title: "Project Eight", status: "Shipped 2023", art: "steps", ratio: 16 / 9 }),
];

export type Play = {
  title: string;
  note: string;
  category: string;
  art: Art;
  image?: string;
  ratio: number;
};

export const play: Play[] = [
  { title: "Experiment one", note: "Side project", category: "Code", art: "curve", ratio: 3 / 4 },
  { title: "Experiment two", note: "Hackathon", category: "Hackathon", art: "dots", ratio: 16 / 9 },
  { title: "Experiment three", note: "Concept", category: "Design concept", art: "sun", ratio: 1 },
  { title: "Experiment four", note: "Hackathon", category: "Hackathon", art: "steps", ratio: 4 / 3 },
  { title: "Experiment five", note: "Concept", category: "Design concept", art: "orbit", ratio: 1 },
  { title: "Experiment six", note: "Side project", category: "Code", art: "waves", ratio: 4 / 3 },
  { title: "Experiment seven", note: "Concept", category: "Design concept", art: "tiles", ratio: 4 / 5 },
  { title: "Experiment eight", note: "Side project", category: "Code", art: "bars", ratio: 16 / 9 },
];

export type Note = { text: string; from: string };

export const notes: Note[] = [
  { text: "This wall is for short notes. Edit them in content/site.ts.", from: "Placeholder" },
  { text: "A line you keep coming back to.", from: "Placeholder" },
  { text: "Something a teammate taught you.", from: "Placeholder" },
  { text: "What you are reading this month.", from: "Placeholder" },
  { text: "A small detail you noticed in a product, and why it works.", from: "Placeholder" },
  { text: "A question you have not answered yet.", from: "Placeholder" },
];

export const about = {
  intro: "Hi, I’m Bryan. I design products and build them too.",
  body: [
    "Use this paragraph for what you do now and the kind of problems you like working on.",
    "Use this one for how you got here, and what you do away from the screen.",
  ],
  experience: [
    { year: "2026", place: "Company name", role: "Your role" },
    { year: "2025", place: "Company name", role: "Your role" },
    { year: "2024", place: "Company name", role: "Your role" },
    { year: "2023", place: "School name", role: "What you studied" },
  ],
  // Set `image` on each photo to replace the drawn placeholder.
  photos: [
    { alt: "Portrait", art: "sun", ratio: 4 / 5 },
    { alt: "At work", art: "steps", ratio: 3 / 2 },
    { alt: "Travel", art: "waves", ratio: 3 / 4 },
    { alt: "Team", art: "tiles", ratio: 3 / 2 },
    { alt: "Hobby", art: "orbit", ratio: 4 / 5 },
    { alt: "Outdoors", art: "curve", ratio: 4 / 3 },
  ] as { alt: string; art: Art; image?: string; ratio: number }[],
};

// The panel behind the star icon: ready-made questions with your own answers.
export const ask = {
  title: "Ask Bryan",
  greeting: "Hey, ask away.",
  questions: [
    { q: "What are you working on now?", a: "Placeholder answer: a sentence or two on your current role or project." },
    { q: "Which project should I read first?", a: "Placeholder answer: point to the case study you are proudest of, and say why." },
    { q: "Are you open to new work?", a: "Placeholder answer: say what you are looking for and how to reach you." },
  ],
};
