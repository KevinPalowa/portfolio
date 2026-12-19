import { useSyncExternalStore } from "react";

export type ColorSchemeId = "teal" | "midnight" | "sunset" | "arcade";

export interface ColorScheme {
  id: ColorSchemeId;
  label: string;
  description: string;
  swatches: string[];
}

export const colorSchemes: ColorScheme[] = [
  {
    id: "teal",
    label: "Teal",
    description: "Warm cream windows on a teal desktop.",
    swatches: ["#2f6f6a", "#ede6d6", "#f2c230", "#f0642d", "#1b1a17"],
  },
  {
    id: "midnight",
    label: "Midnight",
    description: "Deep navy surfaces with cool bright accents.",
    swatches: ["#0b1220", "#162033", "#f7c948", "#ff6b4a", "#e6edf7"],
  },
  {
    id: "sunset",
    label: "Sunset",
    description: "Brick desktop, warm paper, amber highlights.",
    swatches: ["#8a3b2e", "#f3e3c3", "#ffb703", "#e04f2b", "#2a1710"],
  },
  {
    id: "arcade",
    label: "Arcade",
    description: "Deep purple with neon pink, amber, and mint.",
    swatches: ["#231942", "#2e254f", "#ffd166", "#ff5c8a", "#f0e9ff"],
  },
];

const STORAGE_KEY = "kp-os-color-scheme";

let current: ColorSchemeId = "teal";
let initialized = false;
const listeners = new Set<() => void>();

function isColorSchemeId(value: string | null): value is ColorSchemeId {
  return colorSchemes.some((scheme) => scheme.id === value);
}

function applyScheme(id: ColorSchemeId) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.osScheme = id;
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

function initStore() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isColorSchemeId(stored)) current = stored;
  } catch {
    // Storage can be disabled; fall back to the default scheme.
  }
  applyScheme(current);
}

export function getColorScheme(id: ColorSchemeId): ColorScheme {
  return colorSchemes.find((scheme) => scheme.id === id) ?? colorSchemes[0];
}

export function setColorScheme(id: ColorSchemeId) {
  if (!isColorSchemeId(id)) return;
  initStore();
  initialized = true;
  const changed = current !== id;
  current = id;
  applyScheme(id);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage quota or privacy mode failures.
    }
  }
  if (changed) notify();
}

export function cycleColorScheme() {
  initStore();
  const index = colorSchemes.findIndex((scheme) => scheme.id === current);
  const next = colorSchemes[(index + 1) % colorSchemes.length];
  setColorScheme(next.id);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  initStore();

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY || !isColorSchemeId(event.newValue)) return;
    if (event.newValue === current) return;
    current = event.newValue;
    applyScheme(current);
    notify();
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getSnapshot(): ColorSchemeId {
  initStore();
  return current;
}

function getServerSnapshot(): ColorSchemeId {
  return "teal";
}

export function useColorScheme(): ColorSchemeId {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
