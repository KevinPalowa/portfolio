import projects from "./projects.json";

export type AppId =
  | "about"
  | "now"
  | "projects"
  | "homelab"
  | "contact"
  | "terminal"
  | "system"
  | "appearance"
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
  appearance: {
    id: "appearance",
    title: "appearance.app",
    shortLabel: "appearance",
    glyph: "CLR",
    tone: "cobalt",
    width: 380,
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
  "appearance",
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

export interface OsLink {
  label: string;
  href: string;
}

export interface OsExperienceItem {
  title: string;
  detail: string;
}

export const osRole =
  "Cloud Support Engineer (L2) · cloud operations, telecommunications sector";

export const osAbout: {
  paragraphs: string[];
  serviceRecord: OsExperienceItem[];
  links: OsLink[];
} = {
  paragraphs: [
    "Kevin Palowa is a Cloud Support Engineer (L2) working in cloud operations in the telecommunications sector.",
    "Frontend roots: React, Next.js, and Vue. Day job: Kubernetes, cloud networking, change windows, and incident evidence. Next stop: DevOps and platform engineering.",
    "Based in Jakarta, GMT+7. Open to DevOps and cloud engineering roles.",
  ],
  serviceRecord: [
    {
      title: "2023 to now · Cloud Support Engineer (L2)",
      detail:
        "Cloud operations in the telecommunications sector. Kubernetes and platform support, change execution, monitoring, and incident evidence.",
    },
    {
      title: "2022 to 2023 · Frontend Developer",
      detail:
        "Digital agency client work: responsive web apps, design system components, and API integration.",
    },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/KevinPalowa" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kevinpalowa" },
    { label: "Email", href: "mailto:kevinpalowa@gmail.com" },
  ],
};

export const osNow: {
  title: string;
  paragraphs: string[];
  chips: string[];
  note: string;
} = {
  title: "What I am doing now",
  paragraphs: [
    "Right now: learning workload scheduling and autoscaling on Kubernetes, tightening infrastructure as code and change workflows, and building this home lab.",
  ],
  chips: ["Kubernetes", "Autoscaling", "Terraform", "CI/CD"],
  note: "Updated December 2026.",
};

export const osHomelab: {
  title: string;
  paragraphs: string[];
  chips: string[];
} = {
  title: "Palowa HomeServer",
  paragraphs: [
    "A small Ubuntu 26.04 box at home. It runs a self-hosted monitoring hub and agent, a dashboard, a private tailnet, and an always-on agent runtime.",
    "Purpose: test changes before production, practice networking, and keep an eye on the machine.",
  ],
  chips: ["Ubuntu 26.04", "monitoring", "private tailnet", "agent runtime"],
};

export const osContact: {
  title: string;
  paragraphs: string[];
  links: OsLink[];
  note: string;
} = {
  title: "Open a channel",
  paragraphs: [
    "Open to DevOps and cloud engineering roles, Jakarta or remote. Email is the fastest route.",
  ],
  links: [
    { label: "kevinpalowa@gmail.com", href: "mailto:kevinpalowa@gmail.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kevinpalowa" },
    { label: "GitHub", href: "https://github.com/KevinPalowa" },
    { label: "WhatsApp", href: "https://wa.me/6283807065796" },
  ],
  note: "Replies within one working day.",
};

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
      { label: "About palowaOS", action: "open:system" },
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
  "appearance",
  "bin",
];
