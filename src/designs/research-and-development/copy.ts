// The Research & Development design's own labels. Everything else on the page comes from Sanity
// (see content.ts). Titles are [plain, highlighted, plain]; the middle part is shown in lime.

export const NUMBERS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty",
];
const numberWord = (n: number) => NUMBERS[n] ?? String(n);
export const pad = (n: number) => String(n).padStart(2, "0");

export const COPY = {
  club: "TUM Blockchain Club",
  location: "Munich, Germany",
  nav: {
    "what-we-do": "What we do",
    projects: "Projects",
    team: "Team",
    partners: "Partners",
    tools: "Tools",
    "whats-next": "What's next",
  } as Record<string, string>,
  join: "How to join",
  hero: {
    kicker: "Research unit · TUM Blockchain Club",
    exploreCta: "Explore the research",
    file: "rnd.spec",
    inspect: "dept inspect --verbose",
    focus: "focus --list",
    status: "status: research active",
    stats: { subDepartments: "sub-departments", members: "members", projects: "research projects", partners: "partners" },
  },
  whatWeDo: {
    eyebrow: "What we do",
    title: ["Research that pushes", " blockchain ", "technology forward"],
    subDepartment: "Sub-department",
    howWeWorkKicker: "/ how we work",
    howWeWorkTitle: ["Alongside our studies,", "with partners."],
  },
  projects: {
    eyebrow: "Research projects",
    title: (n: number) => [n === 1 ? "One line of work, one goal:" : `${numberWord(n)} lines of work, one goal:`, " arguments we can trust", ""],
    description: "The research our members are pushing forward right now.",
    active: (n: number) => (n === 1 ? "project active" : n === 2 ? "both projects active" : "all projects active"),
    status: "ongoing",
    result: "Result",
    link: "Project page",
  },
  team: {
    eyebrow: "Team",
    title: ["The people behind", " the research", ""],
    description: (n: number) =>
      `${numberWord(n)} people work across cryptography, systems and quantitative finance — challenging each other's proofs and reading a lot of papers.`,
    photoAlt: (name: string) => `Portrait of ${name}`,
  },
  partners: {
    eyebrow: "Partners",
    title: ["Research done", " with others", ""],
    description: "Our work is developed together with university research groups and industry partners.",
    kind: "Partner",
    footer: "Ongoing collaboration",
  },
  tools: {
    eyebrow: "Tools we use",
    title: ["The everyday", " stack", ""],
    description: "The languages and tools our projects and proofs are built with.",
    count: (n: number) => `${String(n).padStart(2, "0")} tools / daily use`,
  },
  whatsNext: {
    eyebrow: "What's next",
    title: "Where the department is heading",
    description: "Topics the department is moving toward — the questions our members want to be working on over the next years.",
  },
  joinSection: {
    eyebrow: "How to join",
    title: "Do research with us, alongside your studies",
    kicker: "/ questions",
    cardTitle: "Have a question? Ask directly.",
    cardText: "About our research, a possible collaboration, a talk, or the department in general — write to us and you get a real answer from a person.",
    // The contact address in Sanity is the Head of R&D's; change this if it becomes a shared address
    button: "Contact the Head of R&D",
  },
  footer: { department: "Department", collaborate: "Collaborate" },
};

// Remix icons for the design's decoration, matched by name where the design had a specific one.
export const TOOL_ICONS: Record<string, string> = {
  rust: "ri-code-s-slash-line",
  python: "ri-terminal-box-line",
  "lean 4": "ri-check-double-line",
  lean: "ri-check-double-line",
  latex: "ri-file-text-line",
};
export const DEFAULT_TOOL_ICON = "ri-tools-line";
export const SUB_DEPARTMENT_ICONS = ["ri-lock-password-line", "ri-line-chart-line", "ri-cpu-line", "ri-git-branch-line"];
export const NEXT_ICONS = ["ri-lock-2-line", "ri-brain-line", "ri-fingerprint-line", "ri-compass-3-line"];
