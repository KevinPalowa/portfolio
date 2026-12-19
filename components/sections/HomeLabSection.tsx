import { useState } from "react";
import { labEntries, labKeys, type LabKey } from "../../data/lab-content";
import LabPanel from "../lab/LabPanel";
import LabRoom from "../lab/LabRoom";
import styles from "../lab/HomeLab.module.css";

export default function HomeLabSection() {
  const [active, setActive] = useState<LabKey | null>(null);
  const entry = active ? labEntries[active] : null;

  return (
    <section className={styles.section} aria-labelledby="home-lab-title">
      <h1 id="home-lab-title" className="sr-only">
        Kevin Palowa · Home Lab
      </h1>
      <div className={styles.roomWrap}>
        <LabRoom active={active} onSelect={setActive} />
      </div>
      <div className={styles.side}>
        <nav className={styles.mobileNav} aria-label="Objects in the room">
          {labKeys.map((key) => (
            <button
              key={key}
              type="button"
              className={styles.mobileBtn}
              aria-pressed={active === key}
              onClick={() => setActive(key)}
            >
              {labEntries[key].navLabel}
            </button>
          ))}
        </nav>
        <LabPanel entry={entry} />
      </div>
    </section>
  );
}
