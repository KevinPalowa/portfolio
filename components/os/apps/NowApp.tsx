import { osNow } from "../../../data/os-content";
import styles from "../PolowaOS.module.css";

export default function NowApp() {
  const entry = osNow;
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
      {entry.note ? <p className={styles.winSub}>{entry.note}</p> : null}
    </>
  );
}
