import Link from "next/link";
import { Fragment } from "react";
import { osVersion, systemFacts } from "../../../data/os-content";
import styles from "../PolowaOS.module.css";

export default function SystemApp() {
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
        <Link href="/" className={`${styles.btn} ${styles.btnBlue}`}>
          Open Home Lab
        </Link>
        <Link href="/journey" className={`${styles.btn} ${styles.btnAlt}`}>
          Request&apos;s Journey
        </Link>
      </div>
    </>
  );
}
