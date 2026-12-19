import { useRouter } from "next/router";
import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  appMeta,
  type AppId,
  osProjects,
  termQuickCommands,
} from "../../../data/os-content";
import styles from "../PolowaOS.module.css";

interface TerminalAppProps {
  onOpenApp: (id: AppId) => void;
  onCloseApp: (id: AppId) => void;
}

interface TermLine {
  id: number;
  text: string;
  command?: boolean;
}

const validAppIds = Object.keys(appMeta) as AppId[];

function helpText() {
  return [
    "help                 show this list",
    "whoami               short profile",
    "ls                   list desktop files and apps",
    "projects             list selected systems",
    "cat about.txt        print the bio",
    "cat contact.url      print contact links",
    "open <app>           open about, now, projects, homelab, contact, terminal, system, bin",
    "date                 print local date and time",
    "home                 go to Home Lab",
    "journey              go to Request's Journey",
    "clear                clear the screen",
    "exit                 close the terminal",
  ];
}

export default function TerminalApp({
  onOpenApp,
  onCloseApp,
}: TerminalAppProps) {
  const router = useRouter();
  const [lines, setLines] = useState<TermLine[]>([
    {
      id: 0,
      text: "palowaOS 1.0 terminal. Type help or tap a quick command.",
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const nextId = useRef(1);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const pushLines = (texts: string[]) => {
    if (texts.length === 0) return;
    setLines((prev) => [
      ...prev,
      ...texts.map((text) => ({ id: nextId.current++, text })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (trimmed === "clear") {
      setLines([]);
      return;
    }
    if (trimmed === "exit") {
      onCloseApp("terminal");
      return;
    }
    if (trimmed === "home") {
      router.push("/");
      return;
    }
    if (trimmed === "journey") {
      router.push("/journey");
      return;
    }

    setLines((prev) => [
      ...prev,
      { id: nextId.current++, text: `kevin@homeserver:~$ ${trimmed}`, command: true },
    ]);

    const [command, ...args] = trimmed.split(/\s+/);
    const arg = args.join(" ");

    switch (command) {
      case "help":
        pushLines(helpText());
        break;
      case "whoami":
        pushLines([
          "kevin_palowa",
          "Cloud Support Engineer (L2) · cloud operations, telecommunications sector",
          "Frontend roots: React, Next.js, Vue. Direction: DevOps and platform engineering.",
        ]);
        break;
      case "ls":
        pushLines([
          "about.txt   now.txt   projects/   homelab/   contact.url   terminal   trash",
        ]);
        break;
      case "projects":
        pushLines(osProjects.map((project) => `- ${project.title}`));
        break;
      case "cat":
        if (arg === "about.txt") {
          pushLines([
            "Kevin Palowa · Cloud Support Engineer (L2)",
            "Cloud operations in the telecommunications sector, Jakarta (GMT+7).",
            "Frontend roots, cloud day job, aiming at DevOps and platform engineering.",
          ]);
        } else if (arg === "contact.url") {
          pushLines([
            "kevinpalowa@gmail.com",
            "LinkedIn  https://linkedin.com/in/kevinpalowa",
            "GitHub    https://github.com/KevinPalowa",
            "WhatsApp  https://wa.me/6283807065796",
          ]);
        } else {
          pushLines([`cat: ${arg || "missing file"}: no such file`]);
        }
        break;
      case "open": {
        if (validAppIds.includes(arg as AppId)) {
          onOpenApp(arg as AppId);
          pushLines([`Opening ${appMeta[arg as AppId].title}...`]);
        } else {
          pushLines([`open: unknown app '${arg || ""}'. Try: ${validAppIds.join(", ")}`]);
        }
        break;
      }
      case "date":
        pushLines([new Date().toString()]);
        break;
      case "echo":
        pushLines([arg]);
        break;
      default:
        pushLines([`command not found: ${command}. Type help.`]);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = input;
    setInput("");
    runCommand(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  return (
    <>
      <div
        ref={outputRef}
        className={styles.termWrap}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={`${styles.termLine} ${
              line.command ? styles.termCmd : ""
            }`}
          >
            {line.text}
          </div>
        ))}
      </div>

      <form className={styles.termForm} onSubmit={handleSubmit}>
        <span className={styles.termPrompt} aria-hidden="true">
          kevin@homeserver:~$
        </span>
        <input
          className={styles.termInput}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command"
          placeholder="type a command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </form>

      <div className={styles.termQuick} aria-label="Quick commands">
        {termQuickCommands.map((command) => (
          <button
            key={command}
            type="button"
            className={styles.termQuickBtn}
            onClick={() => runCommand(command)}
          >
            {command}
          </button>
        ))}
      </div>
    </>
  );
}
