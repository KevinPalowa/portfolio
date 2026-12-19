import { type AppId, osHomelab } from "../../../data/os-content";
import styles from "../PolowaOS.module.css";

interface HomelabAppProps {
  onOpenApp: (id: AppId) => void;
}

export default function HomelabApp({ onOpenApp }: HomelabAppProps) {
  const entry = osHomelab;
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
        <button
          type="button"
          className={styles.btn}
          onClick={() => onOpenApp("contact")}
        >
          Contact
        </button>
        <button
          type="button"
          className={`${styles.btn} ${styles.btnAlt}`}
          onClick={() => onOpenApp("terminal")}
        >
          Open terminal
        </button>
      </div>
    </>
  );
}
