import { Fragment } from "react";
import {
  type AppId,
  osVersion,
  systemFacts,
} from "../../../data/os-content";
import styles from "../PolowaOS.module.css";

interface SystemAppProps {
  onOpenApp: (id: AppId) => void;
}

export default function SystemApp({ onOpenApp }: SystemAppProps) {
  return (
    <>
      <h3 className={styles.systemLogo}>palowaOS {osVersion}</h3>
      <p className={styles.winSub}>A small desktop that doubles as a portfolio.</p>
      <p>
        Built with Next.js and CSS shapes. Every menu, icon, window control,
        taskbar button, terminal command, and overlay button does something.
        No telemetry and no fake metrics.
      </p>

      <dl className={styles.systemFacts}>
        {systemFacts.map((fact) => (
          <Fragment key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </Fragment>
        ))}
      </dl>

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
    </>
  );
}
