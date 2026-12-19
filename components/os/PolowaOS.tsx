import Link from "next/link";
import { useRouter } from "next/router";
import {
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

const toneHex: Record<IconTone, string> = {
  amber: "#F2C230",
  coral: "#F0642D",
  mint: "#7CF2B0",
  cream: "#EDE6D6",
  cobalt: "#2B4CF2",
  tan: "#C9B792",
};

export default function PolowaOS() {
  const router = useRouter();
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
    if (activeMenu === null && !startOpen) return;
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
      }
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [activeMenu, startOpen]);

  const focusApp = (id: AppId) => {
    setMinimized((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
    setOrder((prev) =>
      prev[prev.length - 1] === id ? prev : [...prev.filter((x) => x !== id), id]
    );
  };

  const openApp = (id: AppId) => {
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
  };

  const runAction = (action: string) => {
    setActiveMenu(null);
    if (action.startsWith("open:")) {
      openApp(action.slice(5) as AppId);
      return;
    }
    if (action.startsWith("goto:")) {
      void router.push(action.slice(5));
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
        return <ProjectsApp />;
      case "homelab":
        return <HomelabApp onOpenApp={openApp} />;
      case "contact":
        return <ContactApp />;
      case "terminal":
        return <TerminalApp onOpenApp={openApp} onCloseApp={closeApp} />;
      case "system":
        return <SystemApp />;
      case "bin":
        return <BinApp />;
      default:
        return null;
    }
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
          <span className={styles.clock} aria-label="Local time">
            {clock}
          </span>
        </div>

        <div
          className={styles.desktop}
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
                <div className={styles.startSection}>Pages</div>
                <Link
                  href="/"
                  role="menuitem"
                  className={styles.startItem}
                  onClick={() => setStartOpen(false)}
                >
                  Home Lab
                </Link>
                <Link
                  href="/journey"
                  role="menuitem"
                  className={styles.startItem}
                  onClick={() => setStartOpen(false)}
                >
                  Request&apos;s Journey
                </Link>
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
            <Link href="/" className={styles.trayLink}>
              Home Lab
            </Link>
            <Link href="/journey" className={styles.trayLink}>
              Journey
            </Link>
            <span className={styles.taskMeta}>v{osVersion}</span>
          </div>
        </div>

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
