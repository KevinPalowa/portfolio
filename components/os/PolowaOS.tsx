import {
  type DragEvent as ReactDragEvent,
  Fragment,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  appMeta,
  type AppId,
  desktopIcons,
  type IconTone,
  osMenus,
  type MenuId,
  osProjects,
  osVersion,
  startMenuApps,
} from "../../data/os-content";
import AboutApp from "./apps/AboutApp";
import BinApp from "./apps/BinApp";
import ContactApp from "./apps/ContactApp";
import HomelabApp from "./apps/HomelabApp";
import NowApp from "./apps/NowApp";
import ProjectsApp from "./apps/ProjectsApp";
import SystemApp from "./apps/SystemApp";
import TerminalApp from "./apps/TerminalApp";
import CommandPalette, {
  PALETTE_DRAG_TYPE,
  type PaletteCommand,
} from "./CommandPalette";
import OsWindow, { type WindowPosition } from "./OsWindow";
import styles from "./PolowaOS.module.css";

const allIds = Object.keys(appMeta) as AppId[];

function freshWindows(): Record<AppId, { open: boolean }> {
  const map = {} as Record<AppId, { open: boolean }>;
  allIds.forEach((id) => {
    map[id] = { open: appMeta[id].defaultOpen };
  });
  return map;
}

function freshMinimized(): Record<AppId, boolean> {
  const map = {} as Record<AppId, boolean>;
  allIds.forEach((id) => {
    map[id] = false;
  });
  return map;
}

const defaultOrder = () => allIds.filter((id) => appMeta[id].defaultOpen);

const defaultWinClass: Record<AppId, string> = {
  about: styles.winAbout,
  now: styles.winNow,
  projects: styles.winProjects,
  homelab: styles.winHomelab,
  contact: styles.winContact,
  terminal: styles.winTerminal,
  system: styles.winSystem,
  bin: styles.winBin,
};

const toneClass: Record<IconTone, string> = {
  amber: styles.toneAmber,
  coral: styles.toneCoral,
  mint: styles.toneMint,
  cream: styles.toneCream,
  cobalt: styles.toneCobalt,
  tan: styles.toneTan,
};

const paletteAppMeta: Record<AppId, string> = {
  about: "Profile, service record, links",
  now: "What I am working on",
  projects: "Five selected systems",
  homelab: "Palowa HomeServer",
  contact: "Open a channel",
  terminal: "Commands and history",
  system: "About this desktop",
  bin: "Trash, safely empty",
};

const toneHex: Record<IconTone, string> = {
  amber: "#F2C230",
  coral: "#F0642D",
  mint: "#7CF2B0",
  cream: "#EDE6D6",
  cobalt: "#2B4CF2",
  tan: "#C9B792",
};

export default function PolowaOS() {
  const [windows, setWindows] = useState<Record<AppId, { open: boolean }>>(
    freshWindows
  );
  const [minimized, setMinimized] =
    useState<Record<AppId, boolean>>(freshMinimized);
  const [order, setOrder] = useState<AppId[]>(defaultOrder);
  const [positions, setPositions] = useState<
    Partial<Record<AppId, WindowPosition>>
  >({});
  const [maximized, setMaximized] = useState<AppId | null>(null);
  const [activeMenu, setActiveMenu] = useState<MenuId | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [shutdown, setShutdown] = useState(false);
  const [clock, setClock] = useState("15:42");
  const [selectedProjectId, setSelectedProjectId] = useState(
    osProjects[0]?.id ?? ""
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [draggingCommand, setDraggingCommand] = useState(false);

  const menubarRef = useRef<HTMLDivElement>(null);
  const startWrapRef = useRef<HTMLDivElement>(null);

  const activeId = useMemo(() => {
    for (let i = order.length - 1; i >= 0; i -= 1) {
      const id = order[i];
      if (windows[id].open && !minimized[id]) return id;
    }
    return null;
  }, [order, windows, minimized]);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        `${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes()
        ).padStart(2, "0")}`
      );
    };
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 30000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (activeMenu === null && !startOpen && !paletteOpen) return;
    const handlePointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        activeMenu !== null &&
        menubarRef.current &&
        !menubarRef.current.contains(target)
      ) {
        setActiveMenu(null);
      }
      if (
        startOpen &&
        startWrapRef.current &&
        !startWrapRef.current.contains(target)
      ) {
        setStartOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setStartOpen(false);
        setPaletteOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [activeMenu, startOpen, paletteOpen]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (shutdown) return;
        setActiveMenu(null);
        setStartOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, [shutdown]);

  const focusApp = (id: AppId) => {
    setMinimized((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
    setOrder((prev) =>
      prev[prev.length - 1] === id ? prev : [...prev.filter((x) => x !== id), id]
    );
  };

  const openApp = (id: AppId, position?: WindowPosition) => {
    if (position) {
      setPositions((prev) => ({ ...prev, [id]: position }));
    }
    setWindows((prev) => ({ ...prev, [id]: { open: true } }));
    setMinimized((prev) => ({ ...prev, [id]: false }));
    setOrder((prev) => [...prev.filter((x) => x !== id), id]);
    setMaximized((prev) => (prev === id ? prev : null));
    setActiveMenu(null);
    setStartOpen(false);
  };

  const closeApp = (id: AppId) => {
    setWindows((prev) => ({ ...prev, [id]: { open: false } }));
    setMinimized((prev) => ({ ...prev, [id]: false }));
    setOrder((prev) => prev.filter((x) => x !== id));
    setMaximized((prev) => (prev === id ? null : prev));
  };

  const minimizeApp = (id: AppId) => {
    setMinimized((prev) => ({ ...prev, [id]: true }));
    setMaximized((prev) => (prev === id ? null : prev));
  };

  const toggleMax = (id: AppId) => {
    setMaximized((prev) => (prev === id ? null : id));
    focusApp(id);
  };

  const moveWin = (id: AppId, position: WindowPosition) => {
    setPositions((prev) => ({ ...prev, [id]: position }));
  };

  const showDesktop = () => {
    setMinimized(() => {
      const next = freshMinimized();
      allIds.forEach((id) => {
        next[id] = true;
      });
      return next;
    });
    setMaximized(null);
    setActiveMenu(null);
    setStartOpen(false);
  };

  const restoreAll = () => {
    setMinimized(freshMinimized());
    setActiveMenu(null);
    setStartOpen(false);
  };

  const resetLayout = () => {
    setPositions({});
    setMaximized(null);
    setActiveMenu(null);
    setStartOpen(false);
  };

  const closeAll = () => {
    setWindows(() => {
      const next = {} as Record<AppId, { open: boolean }>;
      allIds.forEach((id) => {
        next[id] = { open: false };
      });
      return next;
    });
    setMinimized(freshMinimized());
    setOrder([]);
    setMaximized(null);
    setActiveMenu(null);
    setStartOpen(false);
  };

  const restart = () => {
    setShutdown(false);
    setWindows(freshWindows());
    setMinimized(freshMinimized());
    setOrder(defaultOrder());
    setPositions({});
    setMaximized(null);
    setActiveMenu(null);
    setStartOpen(false);
    setPaletteOpen(false);
    setDraggingCommand(false);
  };

  const runAction = (action: string) => {
    setActiveMenu(null);
    if (action.startsWith("open:")) {
      openApp(action.slice(5) as AppId);
      return;
    }
    switch (action) {
      case "closeAll":
        closeAll();
        break;
      case "showDesktop":
        showDesktop();
        break;
      case "restoreAll":
        restoreAll();
        break;
      case "toggleMax":
        if (activeId) toggleMax(activeId);
        break;
      case "resetLayout":
        resetLayout();
        break;
      case "shutdown":
        setShutdown(true);
        setStartOpen(false);
        setPaletteOpen(false);
        setDraggingCommand(false);
        break;
      default:
        break;
    }
  };

  const renderApp = (id: AppId): ReactNode => {
    switch (id) {
      case "about":
        return <AboutApp onOpenApp={openApp} />;
      case "now":
        return <NowApp />;
      case "projects":
        return (
          <ProjectsApp
            selectedId={selectedProjectId}
            onSelect={setSelectedProjectId}
          />
        );
      case "homelab":
        return <HomelabApp onOpenApp={openApp} />;
      case "contact":
        return <ContactApp />;
      case "terminal":
        return <TerminalApp onOpenApp={openApp} onCloseApp={closeApp} />;
      case "system":
        return <SystemApp onOpenApp={openApp} />;
      case "bin":
        return <BinApp />;
      default:
        return null;
    }
  };

  const paletteCommands: PaletteCommand[] = [
    ...allIds.map((id): PaletteCommand => {
      const meta = appMeta[id];
      return {
        id: `app-${id}`,
        group: "Apps",
        label: meta.title,
        meta: paletteAppMeta[id],
        keywords: `${id} ${meta.title} ${meta.shortLabel} ${paletteAppMeta[id]}`,
        glyph: meta.glyph,
        tone: meta.tone,
        drag: { kind: "app", id },
        run: () => openApp(id),
      };
    }),
    ...osProjects.map(
      (project): PaletteCommand => ({
        id: `project-${project.id}`,
        group: "Projects",
        label: project.title,
        meta: project.technologies.slice(0, 2).join(" · "),
        keywords: `${project.title} ${project.summary} ${project.technologies.join(
          " "
        )} ${project.features.join(" ")}`,
        glyph: project.cover,
        tone: "coral",
        drag: { kind: "project", id: project.id },
        run: () => {
          setSelectedProjectId(project.id);
          openApp("projects");
        },
      })
    ),
    {
      id: "action-show-desktop",
      group: "Actions",
      label: "Show desktop",
      meta: "Minimize all windows",
      glyph: "DSK",
      run: showDesktop,
    },
    {
      id: "action-restore-all",
      group: "Actions",
      label: "Restore all windows",
      meta: "Bring minimized windows back",
      glyph: "ALL",
      run: restoreAll,
    },
    ...(activeId
      ? [
          {
            id: "action-toggle-max",
            group: "Actions" as const,
            label: `${
              maximized ? "Restore" : "Maximize"
            } active window`,
            meta: appMeta[activeId].title,
            glyph: "MAX",
            run: () => toggleMax(activeId),
          } satisfies PaletteCommand,
        ]
      : []),
    {
      id: "action-reset-layout",
      group: "Actions",
      label: "Reset window layout",
      meta: "Restore default positions",
      glyph: "LAY",
      run: resetLayout,
    },
    {
      id: "action-restart",
      group: "Actions",
      label: "Restart «redacted:secret-source»OS",
      meta: "Reset windows and layout",
      glyph: "RBT",
      run: restart,
    },
    {
      id: "action-shutdown",
      group: "Actions",
      label: "Shut down",
      meta: "Show the shut down screen",
      glyph: "OFF",
      run: () => {
        setPaletteOpen(false);
        setShutdown(true);
      },
    },
  ];

  const handleDesktopDragOver = (event: ReactDragEvent<HTMLDivElement>) => {
    if (!draggingCommand) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  };

  const handleDesktopDrop = (event: ReactDragEvent<HTMLDivElement>) => {
    if (!draggingCommand) return;
    event.preventDefault();
    setDraggingCommand(false);

    let payload: { kind?: string; id?: string };
    try {
      payload = JSON.parse(event.dataTransfer.getData(PALETTE_DRAG_TYPE));
    } catch {
      return;
    }
    if (!payload || typeof payload.id !== "string") return;

    let targetApp: AppId;
    if (payload.kind === "app") {
      if (!allIds.includes(payload.id as AppId)) return;
      targetApp = payload.id as AppId;
    } else if (payload.kind === "project") {
      if (!osProjects.some((project) => project.id === payload.id)) return;
      setSelectedProjectId(payload.id);
      targetApp = "projects";
    } else {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const meta = appMeta[targetApp];
    const width = Math.min(meta.width, Math.max(200, rect.width - 16));
    const maxX = Math.max(8, rect.width - width - 8);
    const maxY = Math.max(8, rect.height - 64);
    const x = Math.min(
      Math.max(8, event.clientX - rect.left - width / 2),
      maxX
    );
    const y = Math.min(
      Math.max(8, event.clientY - rect.top - 24),
      maxY
    );

    openApp(targetApp, { x, y });
    setPaletteOpen(false);
  };

  return (
    <>
      <h1 className="sr-only">Kevin Palowa · palowaOS</h1>
      <div className={styles.os}>
        <div className={styles.menubar} ref={menubarRef}>
          <button
            type="button"
            className={styles.brandBtn}
            onClick={() => openApp("system")}
          >
            ◈ palowaOS
          </button>
          {osMenus.map((menu) => (
            <div key={menu.id} className={styles.menuWrap}>
              <button
                type="button"
                className={`${styles.menuBtn} ${
                  activeMenu === menu.id ? styles.menuBtnOpen : ""
                }`}
                aria-haspopup="menu"
                aria-expanded={activeMenu === menu.id}
                onClick={() =>
                  setActiveMenu((prev) => (prev === menu.id ? null : menu.id))
                }
              >
                {menu.label}
              </button>
              {activeMenu === menu.id ? (
                <div
                  className={styles.menuPop}
                  role="menu"
                  aria-label={`${menu.label} menu`}
                >
                  {menu.items.map((item) => {
                    const label =
                      item.action === "toggleMax" && maximized
                        ? "Restore active window"
                        : item.label;
                    return (
                      <Fragment key={`${item.action}-${item.label}`}>
                        {item.separatorBefore ? (
                          <div className={styles.menuSep} role="separator" />
                        ) : null}
                        <button
                          type="button"
                          role="menuitem"
                          className={styles.menuItem}
                          onClick={() => runAction(item.action)}
                        >
                          {label}
                        </button>
                      </Fragment>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ))}
          <div className={styles.menubarSpacer} />
          <button
            type="button"
            className={styles.paletteBtn}
            onClick={() => {
              setActiveMenu(null);
              setStartOpen(false);
              setPaletteOpen(true);
            }}
            aria-label="Open command palette (Ctrl K)"
            title="Command palette (Ctrl K)"
          >
            <svg
              className={styles.paletteBtnIcon}
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <circle
                cx="7"
                cy="7"
                r="4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line
                x1="10.5"
                y1="10.5"
                x2="14.5"
                y2="14.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </svg>
            <kbd className={styles.paletteBtnKbd}>Ctrl K</kbd>
          </button>
          <span className={styles.clock} aria-label="Local time">
            {clock}
          </span>
        </div>

        <div
          className={`${styles.desktop} ${
            draggingCommand ? styles.desktopDrop : ""
          }`}
          onDragOver={handleDesktopDragOver}
          onDrop={handleDesktopDrop}
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) {
              setActiveMenu(null);
              setStartOpen(false);
            }
          }}
        >
          <div className={styles.desktopIcons}>
            {desktopIcons.map((id) => {
              const meta = appMeta[id];
              return (
                <button
                  key={id}
                  type="button"
                  className={styles.deskIcon}
                  onClick={() => openApp(id)}
                  aria-label={`Open ${meta.title}`}
                >
                  <span
                    className={`${styles.iconTile} ${toneClass[meta.tone]}`}
                    aria-hidden="true"
                  >
                    {meta.glyph}
                  </span>
                  <span className={styles.deskLabel}>{meta.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {allIds
            .filter((id) => windows[id].open)
            .map((id) => (
              <OsWindow
                key={id}
                id={id}
                meta={appMeta[id]}
                defaultClass={defaultWinClass[id]}
                active={id === activeId}
                minimized={!!minimized[id]}
                maximized={maximized === id}
                position={positions[id] ?? null}
                zIndex={10 + order.indexOf(id) * 2}
                onFocus={focusApp}
                onClose={closeApp}
                onMinimize={minimizeApp}
                onToggleMax={toggleMax}
                onMove={moveWin}
              >
                {renderApp(id)}
              </OsWindow>
            ))}
        </div>

        <div className={styles.taskbar}>
          <div className={styles.startWrap} ref={startWrapRef}>
            <button
              type="button"
              className={styles.startBtn}
              aria-haspopup="menu"
              aria-expanded={startOpen}
              onClick={() => setStartOpen((prev) => !prev)}
            >
              ◈ Palowa
            </button>
            {startOpen ? (
              <div
                className={styles.startMenu}
                role="menu"
                aria-label="Start menu"
              >
                <div className={styles.startSection}>Apps</div>
                {startMenuApps.map((id) => {
                  const meta = appMeta[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      role="menuitem"
                      className={styles.startItem}
                      onClick={() => openApp(id)}
                    >
                      <span
                        className={styles.startGlyph}
                        style={{ background: toneHex[meta.tone] }}
                        aria-hidden="true"
                      >
                        {meta.glyph}
                      </span>
                      {meta.title}
                    </button>
                  );
                })}
                <div className={styles.menuSep} role="separator" />
                <button
                  type="button"
                  role="menuitem"
                  className={styles.startItem}
                  onClick={restart}
                >
                  Restart
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className={styles.startItem}
                  onClick={() => {
                    setStartOpen(false);
                    setShutdown(true);
                  }}
                >
                  Shut down...
                </button>
              </div>
            ) : null}
          </div>

          <div className={styles.taskbarWindows} aria-label="Open windows">
            {order
              .filter((id) => windows[id].open)
              .map((id) => {
                const meta = appMeta[id];
                const isMin = !!minimized[id];
                const isActive = id === activeId;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`${styles.taskBtn} ${
                      isActive ? styles.taskBtnActive : ""
                    } ${isMin ? styles.taskBtnMin : ""}`}
                    aria-pressed={isActive}
                    title={
                      isActive
                        ? `Minimize ${meta.title}`
                        : `Focus ${meta.title}`
                    }
                    onClick={() => {
                      if (isActive) {
                        minimizeApp(id);
                      } else {
                        focusApp(id);
                      }
                    }}
                  >
                    {meta.shortLabel}
                  </button>
                );
              })}
          </div>

          <div className={styles.taskTray}>
            <span className={styles.taskMeta}>v{osVersion}</span>
          </div>
        </div>

        {paletteOpen && !shutdown ? (
          <CommandPalette
            commands={paletteCommands}
            onClose={() => {
              setPaletteOpen(false);
              setDraggingCommand(false);
            }}
            onDragStateChange={setDraggingCommand}
          />
        ) : null}

        {shutdown ? (
          <div
            className={styles.shutdown}
            role="dialog"
            aria-modal="true"
            aria-label="palowaOS shut down"
          >
            <div className={styles.shutdownLogo}>palowaOS</div>
            <p className={styles.shutdownText}>
              It is now safe to close this tab.
            </p>
            <div className={styles.shutdownBtns}>
              <button
                type="button"
                className={styles.btn}
                onClick={() => setShutdown(false)}
              >
                Back to desktop
              </button>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnAlt}`}
                onClick={restart}
              >
                Restart
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
