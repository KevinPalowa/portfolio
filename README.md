# Kevin Palowa · palowaOS

A small retro desktop that doubles as Kevin Palowa's portfolio. Built with Next.js, React, TypeScript, and CSS shapes. Every visible button works.

## Features

- Menubar with File, View, and Help menus (outside click and Escape close them)
- Command palette (Ctrl/⌘+K): search apps, projects, and actions; arrow keys and Enter; menubar search button for pointer and mobile
- Color schemes: Teal, Midnight, Sunset, Arcade. Switch from the Appearance app, the taskbar scheme button, or the command palette. Saved in localStorage
- Desktop icons, draggable windows, close, minimize, maximize/restore, taskbar focus and restore, active window highlight
- Apps: `about.txt`, `now.txt`, `projects/` (five selectable case studies), `homelab/`, `contact.url` (copy email), `terminal`, About palowaOS, `appearance.app`, `trash`
- Working terminal: `help`, `whoami`, `ls`, `projects`, `cat about.txt`, `cat contact.url`, `open <app>`, `date`, `echo`, `clear`, `exit`, command history, quick command buttons
- Start menu with all apps, Restart, and Shut down (overlay with Back to desktop and Restart)
- Responsive down to 360px: windows become full-width sheets, taskbar stays reachable, desktop icons hide on small screens
- Reduced motion support, no telemetry, no fake metrics

## Stack

- Next.js 16.5.3 (Pages Router), React 19.3.1, TypeScript 5.9.3, Node 24
- Tailwind CSS 3, CSS Modules, next/font (Pixelify Sans, IBM Plex Mono, Instrument Sans)
- ESLint 9 flat config, pnpm 12

## Structure

```
components/os/
  PolowaOS.tsx          shell: window state, menubar, start menu, taskbar, overlay
  OsWindow.tsx          window chrome: drag, focus, close, minimize, maximize
  PolowaOS.module.css   tokens-based styling, desktop and mobile layouts
  external.ts           external link helper
  apps/                 AboutApp, NowApp, ProjectsApp, HomelabApp, ContactApp,
                        TerminalApp, SystemApp, BinApp, OsLink
data/
  os-content.ts         app metadata, menus, profile copy, terminal commands, facts
  projects.json         project list with stacks, features, links
pages/
  index.tsx             palowaOS at /
  _app.tsx              fonts + globals
  _document.tsx         document shell
  404.tsx               standalone 404 desktop panel
```

## Getting started

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm start
```

## Content

- Edit copy, menus, apps, and terminal help in `data/os-content.ts`.
- Projects pull from `data/projects.json` using `title`, `summary`, `technologies`, `features`, `links`.
- All public copy stays anonymized: no employer names, client names, or cloud provider names.

## Deployment

Vercel, Node 24 (`engines.node` is set). CI runs on pull requests to `main`. Pushing to `main` deploys.
