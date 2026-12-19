import projects from "./projects.json";
import { labEntries } from "./lab-content";

export interface JourneyLink {
  label: string;
  href: string;
}

export interface JourneyItem {
  title: string;
  detail?: string;
}

export interface JourneyHandoff {
  label: string;
  href: string;
  note?: string;
}

export interface JourneyStop {
  id: string;
  mapLabel: string;
  displayLabel: string;
  step: string;
  title: string;
  paragraphs: string[];
  items?: JourneyItem[];
  chips?: string[];
  links?: JourneyLink[];
  handoff?: JourneyHandoff;
}

export const journeyIntro = {
  kicker: "Request's Journey · six stops",
  title: "Follow the request.",
  paragraph:
    "A hiring manager hits enter. Watch one packet travel from the browser through DNS, edge, cluster, and database, and down into the homelab.",
};

export const journeyStops: JourneyStop[] = [
  {
    id: "browser",
    mapLabel: "browser",
    displayLabel: "Browser",
    step: "01 · browser",
    title: "The request leaves the browser",
    paragraphs: [
      "A hiring manager types kevinpalowa.tech and hits enter. The browser knows nothing yet, so it asks the network where to go.",
    ],
    chips: ["GET /", "HTTP/2"],
  },
  {
    id: "dns",
    mapLabel: "dns",
    displayLabel: "DNS",
    step: "02 · dns",
    title: "DNS resolves the name",
    paragraphs: labEntries.about.paragraphs,
    chips: ["Jakarta", "GMT+7", "Open to DevOps roles"],
  },
  {
    id: "edge",
    mapLabel: "edge",
    displayLabel: "Edge",
    step: "03 · edge",
    title: "Edge serves the interface",
    paragraphs: [
      "The interface is the craft that started it: React, Next.js, Vue, TypeScript, and Tailwind. This stop is the face of the system and the work behind it.",
    ],
    items: projects.map((project) => ({
      title: project.title,
      detail: project.summary,
    })),
    chips: ["React", "Next.js", "Vue", "TypeScript", "Tailwind"],
  },
  {
    id: "cluster",
    mapLabel: "cluster",
    displayLabel: "Cluster",
    step: "04 · cluster",
    title: "Inside the cluster",
    paragraphs: [
      "Where requests get routed, watched, and changed carefully. The day-to-day platform work behind the application.",
    ],
    chips: [
      "managed Kubernetes",
      "node autoscaling",
      "load balancers",
      "VPC networking",
      "object storage",
      "log service",
      "NAT gateway",
      "private DNS",
      "edge security",
      "infrastructure as code",
      "CI/CD",
      "observability",
      "Linux",
      "Bash",
      "Python",
    ],
  },
  {
    id: "database",
    mapLabel: "database",
    displayLabel: "Database",
    step: "05 · database",
    title: "Rows from the service record",
    paragraphs: [
      "Two chapters so far: frontend delivery at a digital agency, then cloud operations in the telecommunications sector.",
    ],
    items: labEntries.experience.items,
  },
  {
    id: "homelab",
    mapLabel: "homelab",
    displayLabel: "Homelab",
    step: "06 · homelab",
    title: "Last hop: the homelab",
    paragraphs: [
      ...labEntries.homelab.paragraphs,
      "Open to DevOps and cloud engineering roles, Jakarta or remote. Email is the fastest route.",
    ],
    chips: labEntries.homelab.chips,
    links: labEntries.contact.links,
    handoff: {
      label: "Enter the Home Lab",
      href: "/",
      note: "The Home Lab is this homelab drawn as a room.",
    },
  },
];

export interface StationPoint {
  x: number;
  y: number;
}

export const stationPoints: StationPoint[] = [
  { x: 90, y: 470 },
  { x: 250, y: 200 },
  { x: 460, y: 330 },
  { x: 650, y: 150 },
  { x: 800, y: 420 },
  { x: 920, y: 230 },
];

export const stationColors = [
  "#1B1A17",
  "#2B4CF2",
  "#F0642D",
  "#178F7B",
  "#E0537B",
  "#B07A00",
];

export const stationTextColors = [
  "#1B1A17",
  "#1F35B8",
  "#B8431C",
  "#0F6B5C",
  "#A3345A",
  "#7A5500",
];

export const journeyPath =
  "M90,470 C 130,330 190,200 250,200 C 330,200 380,330 460,330 C 540,330 570,150 650,150 C 730,150 760,420 800,420 C 840,420 880,230 920,230";
