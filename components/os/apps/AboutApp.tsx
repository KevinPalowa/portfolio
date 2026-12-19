import { labEntries } from "../../../data/lab-content";
import type { AppId } from "../../../data/os-content";
import { externalProps } from "../external";
import styles from "../PolowaOS.module.css";

interface AboutAppProps {
  onOpenApp: (id: AppId) => void;
}

export default function AboutApp({ onOpenApp }: AboutAppProps) {
  const experience = labEntries.experience.items ?? [];
  const links = labEntries.about.links ?? [];

  return (
    <>
      <h3 className={styles.winHeading}>Kevin Palowa</h3>
      <p className={styles.winSub}>
        Cloud Support Engineer (L2) · cloud operations, telecommunications sector
      </p>
      {labEntries.about.paragraphs.slice(1).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <hr className={styles.divider} />
      <h4 className={styles.winSubhead}>Service record</h4>
      <ul>
        {experience.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            {item.detail ? `: ${item.detail}` : null}
          </li>
        ))}
      </ul>

      <div className={styles.winBtns}>
        <button
          type="button"
          className={styles.btn}
          onClick={() => onOpenApp("projects")}
        >
          Open projects/
        </button>
        <button
          type="button"
          className={`${styles.btn} ${styles.btnAlt}`}
          onClick={() => onOpenApp("terminal")}
        >
          Open terminal
        </button>
      </div>

      <hr className={styles.divider} />
      <div className={styles.linkList}>
        {links.map((link) => (
          <a key={link.href} href={link.href} {...externalProps(link.href)}>
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
