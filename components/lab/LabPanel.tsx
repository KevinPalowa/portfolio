import Link from "next/link";
import { defaultPanel, type LabEntry } from "../../data/lab-content";
import styles from "./HomeLab.module.css";

interface LabPanelProps {
  entry: LabEntry | null;
}

function isExternal(href: string) {
  return href.startsWith("http");
}

export default function LabPanel({ entry }: LabPanelProps) {
  const kicker = entry?.kicker ?? defaultPanel.kicker;
  const title = entry?.title ?? defaultPanel.title;
  const paragraphs = entry?.paragraphs ?? defaultPanel.paragraphs;
  const items = entry?.items ?? [];
  const chips = entry?.chips ?? [];
  const links = entry?.links ?? [];
  const note = entry?.note;

  return (
    <aside
      className={styles.panel}
      aria-live="polite"
      aria-atomic="true"
      aria-label="Detail panel"
    >
      <div className={styles.kicker}>{kicker}</div>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.body}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {items.length > 0 && (
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                {item.detail ? `: ${item.detail}` : null}
              </li>
            ))}
          </ul>
        )}

        {chips.length > 0 && (
          <div className={styles.chips}>
            {chips.map((chip) => (
              <span key={chip} className={styles.chip}>
                {chip}
              </span>
            ))}
          </div>
        )}

        {links.length > 0 && (
          <div className={styles.links}>
            {links.map((link) => (
              <a
                key={link.href}
                className={styles.link}
                href={link.href}
                {...(isExternal(link.href)
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        {note ? <p className={styles.note}>{note}</p> : null}
      </div>
      <div className={styles.hint}>
        Kevin Palowa · Home Lab · not a CV, a place.
        <Link className={styles.hintLink} href="/journey">
          Follow a request instead
        </Link>
        <Link className={styles.hintLink} href="/os">
          Open palowaOS
        </Link>
      </div>
    </aside>
  );
}
