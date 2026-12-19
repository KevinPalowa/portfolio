import { type PointerEvent as ReactPointerEvent, type ReactNode, useRef } from "react";
import type { AppId, AppMeta } from "../../data/os-content";
import styles from "./PolowaOS.module.css";

export interface WindowPosition {
  x: number;
  y: number;
}

interface OsWindowProps {
  id: AppId;
  meta: AppMeta;
  defaultClass: string;
  active: boolean;
  minimized: boolean;
  maximized: boolean;
  position: WindowPosition | null;
  zIndex: number;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMax: (id: AppId) => void;
  onMove: (id: AppId, position: WindowPosition) => void;
  children: ReactNode;
}

export default function OsWindow({
  id,
  meta,
  defaultClass,
  active,
  minimized,
  maximized,
  position,
  zIndex,
  onFocus,
  onClose,
  onMinimize,
  onToggleMax,
  onMove,
  children,
}: OsWindowProps) {
  const winRef = useRef<HTMLDivElement>(null);
  const titleId = `os-win-title-${id}`;

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    if (maximized) return;
    if ((event.target as HTMLElement).closest("button")) return;
    if (window.matchMedia("(max-width: 760px)").matches) return;

    const el = winRef.current;
    const desktop = el?.offsetParent as HTMLElement | null;
    if (!el || !desktop) return;

    event.preventDefault();
    onFocus(id);

    const rect = el.getBoundingClientRect();
    const parentRect = desktop.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    const handleMove = (moveEvent: PointerEvent) => {
      const maxX = Math.max(0, parentRect.width - rect.width);
      const maxY = Math.max(0, parentRect.height - 32);
      const x = Math.min(
        Math.max(0, moveEvent.clientX - parentRect.left - offsetX),
        maxX
      );
      const y = Math.min(
        Math.max(0, moveEvent.clientY - parentRect.top - offsetY),
        maxY
      );
      onMove(id, { x, y });
    };

    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
  };

  const className = [
    styles.win,
    defaultClass,
    active ? styles.winActive : "",
    maximized ? styles.winMax : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={winRef}
      id={`os-win-${id}`}
      role="dialog"
      aria-labelledby={titleId}
      className={className}
      style={{
        width: meta.width,
        zIndex,
        display: minimized ? "none" : undefined,
        ...(position ? { left: position.x, top: position.y } : {}),
      }}
      onPointerDown={() => onFocus(id)}
      onFocusCapture={() => {
        if (!active) onFocus(id);
      }}
    >
      <div className={styles.titlebar} onPointerDown={startDrag}>
        <button
          type="button"
          className={`${styles.tbBtn} ${styles.tbClose}`}
          aria-label={`Close ${meta.title}`}
          onClick={(event) => {
            event.stopPropagation();
            onClose(id);
          }}
        >
          ×
        </button>
        <span id={titleId} className={styles.winTitle}>
          {meta.title}
        </span>
        <button
          type="button"
          className={styles.tbBtn}
          aria-label={`Minimize ${meta.title}`}
          onClick={(event) => {
            event.stopPropagation();
            onMinimize(id);
          }}
        >
          –
        </button>
        <button
          type="button"
          className={styles.tbBtn}
          aria-label={maximized ? `Restore ${meta.title}` : `Maximize ${meta.title}`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleMax(id);
          }}
        >
          □
        </button>
      </div>
      <div className={styles.winBody}>{children}</div>
    </div>
  );
}
