import projects from "./projects.json";

export const labKeys = [
  "now",
  "experience",
  "about",
  "projects",
  "homelab",
  "contact",
] as const;

export type LabKey = (typeof labKeys)[number];

export interface LabLink {
  label: string;
  href: string;
}

export interface LabItem {
  title: string;
  detail?: string;
}

export interface LabEntry {
  /** Short tag shown above the object in the room. */
  tag: string;
  /** Label for the mobile object list. */
  navLabel: string;
  /** Accessible name for the object button. */
  ariaLabel: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  items?: LabItem[];
  chips?: string[];
  links?: LabLink[];
  note?: string;
}

export const defaultPanel = {
  kicker: "HOME SERVER",
  title: "Click around the room.",
  paragraphs: [
    "This is Palowa HomeServer as a small room. The window shows what I am doing now, the terminal runs whoami, the rack holds shipped systems, the shelf keeps the service record, the router is the homelab, and the mailbox opens contact links.",
  ],
};

export const labEntries: Record<LabKey, LabEntry> = {
  now: {
    tag: "now",
    navLabel: "Now",
    ariaLabel: "Window: what I am doing now",
    kicker: "NOW",
    title: "What I am doing now",
    paragraphs: [
      "Right now: learning workload scheduling and autoscaling on Kubernetes, tightening infrastructure as code and change workflows, and building this home lab.",
    ],
    chips: ["Kubernetes", "Autoscaling", "Terraform", "CI/CD"],
    note: "Updated December 2026.",
  },
  experience: {
    tag: "shelf",
    navLabel: "Shelf",
    ariaLabel: "Shelf: service record and stack",
    kicker: "SHELF",
    title: "Service record",
    paragraphs: [
      "Two chapters so far: frontend delivery at a digital agency, then cloud operations in the telecommunications sector.",
    ],
    items: [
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
    chips: [
      "Kubernetes",
      "Cloud networking",
      "Terraform",
      "CI/CD",
      "Observability",
      "Linux",
      "Bash",
      "Python",
      "React",
      "Next.js",
      "Vue",
      "TypeScript",
    ],
  },
  about: {
    tag: "terminal",
    navLabel: "Terminal",
    ariaLabel: "Terminal on the desk: who I am",
    kicker: "TERMINAL",
    title: "whoami",
    paragraphs: [
      "Kevin Palowa is a Cloud Support Engineer (L2) working in cloud operations in the telecommunications sector.",
      "Frontend roots: React, Next.js, and Vue. Day job: Kubernetes, cloud networking, change windows, and incident evidence. Next stop: DevOps and platform engineering.",
      "Based in Jakarta, GMT+7. Open to DevOps and cloud engineering roles.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/KevinPalowa" },
      { label: "LinkedIn", href: "https://linkedin.com/in/kevinpalowa" },
      { label: "Email", href: "mailto:kevinpalowa@gmail.com" },
    ],
  },
  projects: {
    tag: "rack",
    navLabel: "Rack",
    ariaLabel: "Server rack: selected systems",
    kicker: "RACK",
    title: "Selected systems",
    paragraphs: ["One rack unit per shipped project. Five units, five systems."],
    items: projects.map((project) => ({
      title: project.title,
      detail: project.summary,
    })),
    note: "Full writeups will live on the journey page.",
  },
  homelab: {
    tag: "router",
    navLabel: "Router",
    ariaLabel: "Router: Palowa HomeServer",
    kicker: "ROUTER",
    title: "Palowa HomeServer",
    paragraphs: [
      "A small Ubuntu 26.04 box at home. It runs a self-hosted monitoring hub and agent, a dashboard, a private tailnet, and an always-on agent runtime.",
      "Purpose: test changes before production, practice networking, and keep an eye on the machine.",
    ],
    chips: ["Ubuntu 26.04", "monitoring", "private tailnet", "agent runtime"],
  },
  contact: {
    tag: "mailbox",
    navLabel: "Mailbox",
    ariaLabel: "Mailbox: contact links",
    kicker: "MAILBOX",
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
  },
};
