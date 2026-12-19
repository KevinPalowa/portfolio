import Link from "next/link";
import { labEntries } from "../../../data/lab-content";
import type { AppId } from "../../../data/os-content";
import styles from "../PolowaOS.module.css";

interface HomelabAppProps {
  onOpenApp: (id: AppId) => void;
}

export default function HomelabApp({ onOpenApp }: HomelabAppProps) {
  const entry = labEntries.homelab;
  return (
    <>
      <h3 className={styles.winHeading}>{entry.title}</h3>
      {entry.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {entry.chips && entry.chips.length > 0 ? (
        <div className={styles.chips}>
          {entry.chips.map((chip) => (
            <span key={chip} className={styles.chip}>
              {chip}
            </span>
          ))}
        </div>
      ) : null}
      <div className={styles.winBtns}>
        <Link href="/" className={`${styles.btn} ${styles.btnBlue}`}>
          Open Home Lab
        </Link>
        <Link href="/journey" className={`${styles.btn} ${styles.btnAlt}`}>
          Request&apos;s Journey
        </Link>
        <button
          type="button"
          className={`${styles.btn} ${styles.btnAlt}`}
          onClick={() => onOpenApp("contact")}
        >
          Contact
        </button>
      </div>
    </>
  );
}
