import { labEntries, LabKey } from "../../data/lab-content";
import styles from "./HomeLab.module.css";

interface LabRoomProps {
  active: LabKey | null;
  onSelect: (key: LabKey) => void;
}

function objClass(base: string, isActive: boolean) {
  return [styles.obj, base, isActive ? styles.active : ""]
    .filter(Boolean)
    .join(" ");
}

export default function LabRoom({ active, onSelect }: LabRoomProps) {
  return (
    <div className={styles.room} aria-label="Palowa HomeServer room">
      <div className={styles.floor} aria-hidden="true" />
      <div className={styles.baseboard} aria-hidden="true" />

      <button
        type="button"
        className={objClass(styles.window, active === "now")}
        aria-label={labEntries.now.ariaLabel}
        aria-pressed={active === "now"}
        onClick={() => onSelect("now")}
      >
        <span className={styles.tag}>{labEntries.now.tag}</span>
        <span className={styles.glass} aria-hidden="true">
          <span className={styles.moon} />
          <span className={styles.mullionV} />
          <span className={styles.mullionH} />
        </span>
        <span className={styles.sill} aria-hidden="true" />
      </button>

      <button
        type="button"
        className={objClass(styles.shelf, active === "experience")}
        aria-label={labEntries.experience.ariaLabel}
        aria-pressed={active === "experience"}
        onClick={() => onSelect("experience")}
      >
        <span className={styles.tag}>{labEntries.experience.tag}</span>
        <span className={styles.books} aria-hidden="true">
          <i style={{ background: "#2B4CF2", height: "82%" }} />
          <i style={{ background: "#F0642D", height: "64%" }} />
          <i style={{ background: "#178F7B", height: "92%" }} />
          <i style={{ background: "#F2C230", height: "72%" }} />
          <i style={{ background: "#E0537B", height: "86%" }} />
          <i style={{ background: "#C9B792", height: "58%" }} />
        </span>
        <span className={styles.board} aria-hidden="true" />
      </button>

      <div className={styles.poster} aria-hidden="true">
        <span className={styles.posterText}>
          PALOWA
          <b>HOME LAB</b>
          EST 2021
        </span>
      </div>

      <button
        type="button"
        className={objClass(styles.desk, active === "about")}
        aria-label={labEntries.about.ariaLabel}
        aria-pressed={active === "about"}
        onClick={() => onSelect("about")}
      >
        <span className={styles.tag}>{labEntries.about.tag}</span>
        <span className={styles.deskSurface} aria-hidden="true" />
        <span
          className={`${styles.deskLeg} ${styles.deskLegL}`}
          aria-hidden="true"
        />
        <span
          className={`${styles.deskLeg} ${styles.deskLegR}`}
          aria-hidden="true"
        />
        <span className={styles.monitor} aria-hidden="true">
          <span className={styles.bezel}>
            <span className={styles.screen}>
              <span className={styles.screenPrompt}>&gt;</span> whoami
              <br />
              kevin_palowa
              <br />
              <span className={styles.screenPrompt}>&gt;</span> uptime
              <br />
              2022 → now
            </span>
          </span>
          <span className={styles.stand} />
          <span className={styles.monitorFoot} />
        </span>
        <span className={styles.keyboard} aria-hidden="true" />
      </button>

      <button
        type="button"
        className={objClass(styles.rack, active === "projects")}
        aria-label={labEntries.projects.ariaLabel}
        aria-pressed={active === "projects"}
        onClick={() => onSelect("projects")}
      >
        <span className={styles.tag}>{labEntries.projects.tag}</span>
        <span className={styles.rackBody} aria-hidden="true">
          <span className={styles.unit}>
            <span className={styles.slot} />
            <span className={styles.led} />
            <span className={`${styles.led} ${styles.ledOff}`} />
          </span>
          <span className={styles.unit}>
            <span className={`${styles.led} ${styles.ledAmber}`} />
            <span className={styles.slot} />
            <span className={styles.led} />
          </span>
          <span className={styles.unit}>
            <span className={styles.slot} />
            <span className={styles.led} />
            <span className={`${styles.led} ${styles.ledOff}`} />
          </span>
          <span className={styles.unit}>
            <span className={styles.led} />
            <span className={`${styles.led} ${styles.ledAmber}`} />
            <span className={styles.slot} />
          </span>
          <span className={styles.unit}>
            <span className={styles.slot} />
            <span className={`${styles.led} ${styles.ledOff}`} />
            <span className={styles.led} />
          </span>
        </span>
        <span className={styles.rackFeet} aria-hidden="true" />
      </button>

      <button
        type="button"
        className={objClass(styles.router, active === "homelab")}
        aria-label={labEntries.homelab.ariaLabel}
        aria-pressed={active === "homelab"}
        onClick={() => onSelect("homelab")}
      >
        <span className={styles.tag}>{labEntries.homelab.tag}</span>
        <span className={`${styles.ant} ${styles.antL}`} aria-hidden="true" />
        <span className={`${styles.ant} ${styles.antR}`} aria-hidden="true" />
        <span className={styles.routerBox} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      <button
        type="button"
        className={objClass(styles.mailbox, active === "contact")}
        aria-label={labEntries.contact.ariaLabel}
        aria-pressed={active === "contact"}
        onClick={() => onSelect("contact")}
      >
        <span className={styles.tag}>{labEntries.contact.tag}</span>
        <span className={styles.mailPost} aria-hidden="true" />
        <span className={styles.mailBox} aria-hidden="true" />
        <span className={styles.mailFlag} aria-hidden="true" />
      </button>

      <div className={styles.plant} aria-hidden="true">
        <span className={`${styles.leaf} ${styles.leafL}`} />
        <span className={`${styles.leaf} ${styles.leafM}`} />
        <span className={`${styles.leaf} ${styles.leafR}`} />
        <span className={styles.pot} />
      </div>
    </div>
  );
}
