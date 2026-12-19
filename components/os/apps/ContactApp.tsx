import { useRef, useState } from "react";
import { labEntries } from "../../../data/lab-content";
import { externalProps } from "../external";
import styles from "../PolowaOS.module.css";

export default function ContactApp() {
  const entry = labEntries.contact;
  const links = entry.links ?? [];
  const emailLink = links.find((link) => link.href.startsWith("mailto:"));
  const email = emailLink?.label ?? "";
  const [status, setStatus] = useState<"idle" | "ok" | "fail">("idle");
  const timerRef = useRef<number | null>(null);

  const copyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setStatus("ok");
    } catch {
      setStatus("fail");
    }
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 2200);
  };

  return (
    <>
      <h3 className={styles.winHeading}>{entry.title}</h3>
      {entry.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <div className={styles.contactEmailRow}>
        <span className={styles.contactEmail}>{email}</span>
        <button type="button" className={styles.btn} onClick={copyEmail}>
          Copy email
        </button>
      </div>
      <p className={styles.copied} role="status" aria-live="polite">
        {status === "ok"
          ? "Copied to clipboard."
          : status === "fail"
            ? "Copy failed. Select the address instead."
            : ""}
      </p>

      <hr className={styles.divider} />
      <div className={styles.linkList}>
        {links.map((link) => (
          <a key={link.href} href={link.href} {...externalProps(link.href)}>
            {link.label}
          </a>
        ))}
      </div>
      {entry.note ? <p className={styles.winSub}>{entry.note}</p> : null}
    </>
  );
}
