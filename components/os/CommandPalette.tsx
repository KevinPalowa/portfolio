import {
  Fragment,
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { IconTone } from "../../data/os-content";
import styles from "./PolowaOS.module.css";

export interface PaletteCommand {
  id: string;
  group: "Apps" | "Projects" | "Actions";
  label: string;
  meta?: string;
  keywords?: string;
  glyph: string;
  tone?: IconTone;
  drag?: { kind: "app" | "project"; id: string };
  run: () => void;
}

interface CommandPaletteProps {
  commands: PaletteCommand[];
  onClose: () => void;
  onDragStateChange: (dragging: boolean) => void;
}

export const PALETTE_DRAG_TYPE = "application/x-palowa-command";

const toneHex: Record<IconTone, string> = {
  amber: "#F2C230",
  coral: "#F0642D",
  mint: "#7CF2B0",
  cream: "#EDE6D6",
  cobalt: "#2B4CF2",
  tan: "#C9B792",
};

export default function CommandPalette({
  commands,
  onClose,
  onDragStateChange,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const tokens = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length === 0) return commands;
    return commands.filter((command) => {
      const haystack = `${command.label} ${command.meta ?? ""} ${
        command.keywords ?? ""
      } ${command.group}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [commands, query]);

  const activeCommand = filtered[activeIndex] ?? null;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handlePointer = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handlePointer);
    return () => document.removeEventListener("mousedown", handlePointer);
  }, [onClose]);

  useEffect(() => {
    if (!activeCommand) return;
    const el = document.getElementById(`palette-opt-${activeCommand.id}`);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [activeCommand]);

  const execute = (command: PaletteCommand) => {
    command.run();
    onClose();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex((index) => (index + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex(
        (index) => (index - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeCommand) execute(activeCommand);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    }
  };

  return (
    <div className={styles.paletteOverlay}>
      <div
        ref={panelRef}
        className={styles.palettePanel}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className={styles.paletteHeader}>
          <span className={styles.palettePrompt} aria-hidden="true">
            &gt;
          </span>
          <input
            ref={inputRef}
            className={styles.paletteInput}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search apps, projects, actions..."
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={
              activeCommand ? `palette-opt-${activeCommand.id}` : undefined
            }
            aria-autocomplete="list"
            aria-label="Search commands"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          <button
            type="button"
            className={styles.paletteClose}
            onClick={onClose}
            aria-label="Close command palette"
          >
            esc
          </button>
        </div>

        <div
          className={styles.paletteList}
          id="palette-list"
          role="listbox"
          aria-label="Commands"
        >
          {filtered.length === 0 ? (
            <p className={styles.paletteEmpty}>
              No commands match &quot;{query}&quot;.
            </p>
          ) : (
            filtered.map((command, index) => {
              const previous =
                index > 0 ? filtered[index - 1].group : null;
              const isActive = index === activeIndex;
              const optionId = `palette-opt-${command.id}`;
              return (
                <Fragment key={command.id}>
                  {previous !== command.group ? (
                    <div className={styles.paletteGroup} role="presentation">
                      {command.group}
                    </div>
                  ) : null}
                  <div
                    id={optionId}
                    role="option"
                    aria-selected={isActive}
                    className={`${styles.paletteOption} ${
                      isActive ? styles.paletteOptionActive : ""
                    }`}
                    draggable={Boolean(command.drag)}
                    onMouseMove={() => {
                      if (!isActive) setActiveIndex(index);
                    }}
                    onClick={() => execute(command)}
                    onDragStart={(event) => {
                      if (!command.drag) {
                        event.preventDefault();
                        return;
                      }
                      setActiveIndex(index);
                      event.dataTransfer.setData(
                        PALETTE_DRAG_TYPE,
                        JSON.stringify({
                          kind: command.drag.kind,
                          id: command.drag.id,
                        })
                      );
                      event.dataTransfer.setData("text/plain", command.label);
                      event.dataTransfer.effectAllowed = "copy";
                      onDragStateChange(true);
                    }}
                    onDragEnd={() => onDragStateChange(false)}
                  >
                    <span
                      className={styles.paletteGlyph}
                      style={{
                        background: command.tone
                          ? toneHex[command.tone]
                          : "var(--os-bar)",
                      }}
                      aria-hidden="true"
                    >
                      {command.glyph}
                    </span>
                    <span className={styles.paletteText}>
                      <span className={styles.paletteLabel}>
                        {command.label}
                      </span>
                      {command.meta ? (
                        <span className={styles.paletteMeta}>
                          {command.meta}
                        </span>
                      ) : null}
                    </span>
                    {command.drag ? (
                      <span className={styles.paletteDragHint} aria-hidden="true">
                        drag
                      </span>
                    ) : null}
                  </div>
                </Fragment>
              );
            })
          )}
        </div>

        <div className={styles.paletteFooter}>
          <span>
            <kbd>↑↓</kbd> select
          </span>
          <span>
            <kbd>Enter</kbd> open
          </span>
          <span>
            <kbd>Esc</kbd> close
          </span>
          <span>Drag an app or project onto the desktop to open it there.</span>
        </div>
      </div>
    </div>
  );
}
