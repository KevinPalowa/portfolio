import Link from "next/link";
import { useState } from "react";
import {
  journeyIntro,
  journeyStops,
  stationColors,
  stationTextColors,
} from "../../data/journey-content";
import JourneyCard from "../journey/JourneyCard";
import JourneyMap from "../journey/JourneyMap";
import styles from "../journey/RequestJourney.module.css";

export default function JourneySection() {
  const [active, setActive] = useState<number | null>(null);
  const stop = active !== null ? journeyStops[active] : null;

  const lastIndex = journeyStops.length - 1;
  const primaryLabel =
    active === null
      ? "Send the request"
      : active >= lastIndex
        ? "Send it again"
        : "Next hop";

  const handleNext = () => {
    if (active === null) {
      setActive(0);
    } else if (active >= lastIndex) {
      setActive(0);
    } else {
      setActive(active + 1);
    }
  };

  const progress =
    active === null ? "ready" : `${String(active + 1).padStart(2, "0")} / 06`;

  return (
    <section className={styles.section} aria-labelledby="journey-title">
      <header className={styles.topbar}>
        <Link href="/" className={styles.brand}>
          Kevin Palowa
        </Link>
        <nav className={styles.topNav} aria-label="Other views">
          <Link href="/" className={styles.topLink}>
            Home Lab
          </Link>
          <Link href="/os" className={styles.topLink}>
            palowaOS
          </Link>
        </nav>
      </header>

      <div className={styles.grid}>
        <div className={styles.mapPane}>
          <div className={styles.hud}>
            <div className={styles.kicker}>{journeyIntro.kicker}</div>
            <h1 id="journey-title" className={styles.h1}>
              {journeyIntro.title}
            </h1>
            <p className={styles.lede}>{journeyIntro.paragraph}</p>
            <div className={styles.controls}>
              <button type="button" className={styles.btn} onClick={handleNext}>
                {primaryLabel}
              </button>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnAlt}`}
                onClick={() => setActive(null)}
                disabled={active === null}
              >
                Reset
              </button>
              <span className={styles.progress} aria-hidden="true">
                {progress}
              </span>
            </div>
          </div>

          <JourneyMap activeIndex={active} />

          <ol className={styles.mobileRoute} aria-label="Journey stops">
            {journeyStops.map((stopItem, index) => {
              const isActive = active === index;
              const isDone = active !== null && index < active;
              const nodeBg = isActive
                ? stationTextColors[index]
                : isDone
                  ? "#1B1A17"
                  : "var(--jr-surface)";
              const numColor =
                isActive || isDone ? "#FBF8EF" : stationTextColors[index];

              return (
                <li key={stopItem.id} className={styles.mItem}>
                  <button
                    type="button"
                    className={styles.mBtn}
                    onClick={() => setActive(index)}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Stop ${index + 1}: ${stopItem.title}`}
                  >
                    <span
                      className={styles.mNode}
                      style={{
                        background: nodeBg,
                        borderColor: stationColors[index],
                        color: numColor,
                      }}
                    >
                      {index + 1}
                    </span>
                    <span className={styles.mLabel}>
                      {stopItem.displayLabel}
                      <small>{stopItem.title}</small>
                    </span>
                  </button>
                </li>
              );
            })}
            <span
              className={`${styles.mPacket} ${
                active === null ? styles.mPacketHidden : ""
              }`}
              style={{
                top: active === null ? 28 : active * 56 + 28,
              }}
              aria-hidden="true"
            />
          </ol>
        </div>

        <div className={styles.sidePane}>
          <JourneyCard stop={stop} activeIndex={active} />
        </div>
      </div>
    </section>
  );
}
