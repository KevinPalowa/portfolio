import projects from "./projects.json";

export type AppId =
  | "about"
  | "now"
  | "projects"
  | "homelab"
  | "contact"
  | "terminal"
  | "system"
  | "bin";

export type IconTone = "amber" | "coral" | "mint" | "cream" | "cobalt" | "tan";

export interface AppMeta {
  id: AppId;
  title: string;
  shortLabel: string;
  glyph: string;
  tone: IconTone;
  width: number;
  defaultOpen: boolean;
}

export const appMeta: Record<AppId, AppMeta> = {
  about: {
    id: "about",
    title: "about.txt",
    shortLabel: "about.txt",
    glyph: "TXT",
    tone: "amber",
    width: 380,
    defaultOpen: true,
  },
  now: {
    id: "now",
    title: "now.txt",
    shortLabel: "now.txt",
    glyph: "NOW",
    tone: "cobalt",
    width: 330,
    defaultOpen: false,
  },
  projects: {
    id: "projects",
    title: "projects/",
    shortLabel: "projects/",
    glyph: "DIR",
    tone: "coral",
    width: 440,
    defaultOpen: true,
  },
  homelab: {
    id: "homelab",
    title: "homelab/",
    shortLabel: "homelab/",
    glyph: "LAB",
    tone: "mint",
    width: 360,
    defaultOpen: false,
  },
  contact: {
    id: "contact",
    title: "contact.url",
    shortLabel: "contact.url",
    glyph: "URL",
    tone: "cream",
    width: 320,
    defaultOpen: false,
  },
  terminal: {
    id: "terminal",
    title: "terminal",
    shortLabel: "terminal",
    glyph: ">_",
    tone: "amber",
    width: 380,
    defaultOpen: false,
  },
  system: {
    id: "system",
    title: "About palowaOS",
    shortLabel: "palowaOS",
    glyph: "OS",
    tone: "cream",
    width: 360,
    defaultOpen: false,
  },
  bin: {
    id: "bin",
    title: "trash",
    shortLabel: "trash",
    glyph: "BIN",
    tone: "tan",
    width: 290,
    defaultOpen: false,
  },
};

export const desktopIcons: AppId[] = [
  "about",
  "projects",
  "homelab",
  "contact",
  "terminal",
  "now",
  "bin",
];

export interface OsProject {
  id: string;
  title: string;
  summary: string;
  technologies: string[];
  features: string[];
  cover: string;
}

const projectCovers = ["EC", "FB", "HA", "CF", "LM"];

export const osProjects: OsProject[] = projects.map((project, index) => ({
  id: `project-${index + 1}`,
  title: project.title,
  summary: project.summary,
  technologies: project.technologies,
  features: project.features,
  cover: projectCovers[index] ?? "PR",
}));

export const termQuickCommands = ["help", "whoami", "ls", "projects", "clear"];

export const osVersion = "1.0";

export const systemFacts: { label: string; value: string }[] = [
  { label: "Version", value: "palowaOS 1.0" },
  { label: "Kernel", value: "Next.js 16.5.3" },
  { label: "Shell", value: "palowa-sh" },
  { label: "Display", value: "responsive, CSS shapes" },
  { label: "Telemetry", value: "none" },
  { label: "Built by", value: "Kevin Palowa" },
];

export type MenuId = "file" | "view" | "help";

export interface MenuEntry {
  label: string;
  action: string;
  shortcut?: string;
  separatorBefore?: boolean;
}

export const osMenus: { id: MenuId; label: string; items: MenuEntry[] }[] = [
  {
    id: "file",
    label: "File",
    items: [
      { label: "Open about.txt", action: "open:about" },
      { label: "Open now.txt", action: "open:now" },
      { label: "Open projects/", action: "open:projects" },
      { label: "Open homelab/", action: "open:homelab" },
      { label: "Open contact.url", action: "open:contact" },
      { label: "Open terminal", action: "open:terminal" },
      { label: "Open About palowaOS", action: "open:system", separatorBefore: true },
      { label: "Close all windows", action: "closeAll", separatorBefore: true },
    ],
  },
  {
    id: "view",
    label: "View",
    items: [
      { label: "Show desktop", action: "showDesktop" },
      { label: "Restore all windows", action: "restoreAll" },
      { label: "Maximize active window", action: "toggleMax", separatorBefore: true },
      { label: "Reset window layout", action: "resetLayout", separatorBefore: true },
    ],
  },
  {
    id: "help",
    label: "Help",
    items: [
      { label: "Home Lab", action: "goto:/" },
      { label: "Request's Journey", action: "goto:/journey" },
      { label: "About palowaOS", action: "open:system", separatorBefore: true },
      { label: "Shut down...", action: "shutdown", separatorBefore: true },
    ],
  },
];

export const startMenuApps: AppId[] = [
  "about",
  "now",
  "projects",
  "homelab",
  "contact",
  "terminal",
  "system",
  "bin",
];
