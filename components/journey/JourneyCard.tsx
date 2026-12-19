import Link from "next/link";
import { journeyIntro, type JourneyStop } from "../../data/journey-content";
import styles from "./RequestJourney.module.css";

interface JourneyCardProps {
  stop: JourneyStop | null;
  activeIndex: number | null;
}

const idleParagraph = journeyIntro.paragraph;

function isExternal(href: string) {
  return href.startsWith("http");
}

export default function JourneyCard({ stop, activeIndex }: JourneyCardProps) {
  const paragraphs = stop ? stop.paragraphs : [idleParagraph];
  const items = stop?.items ?? [];
  const chips = stop?.chips ?? [];
  const links = stop?.links ?? [];
  const handoff = stop?.handoff;

  return (
    <aside
      className={styles.card}
      aria-live="polite"
      aria-atomic="true"
      aria-label="Journey detail"
    >
      <div className={styles.cardStep}>{stop ? stop.step : "ready"}</div>
      <h2 className={styles.cardTitle}>
        {stop ? stop.title : "Packet at rest"}
      </h2>
      <div className={styles.cardBody}>
        {stop ? null : (
          <p>
            Press <strong>Send the request</strong> to start the trip. Each stop
            reveals one layer: identity, frontend work, platform skills, service
            record, and the homelab at the end.
          </p>
        )}
        {stop
          ? paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
          : null}

        {items.length > 0 ? (
          <ul className={styles.cardList}>
            {items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                {item.detail ? `: ${item.detail}` : null}
              </li>
            ))}
          </ul>
        ) : null}

        {chips.length > 0 ? (
          <div className={styles.chips}>
            {chips.map((chip) => (
              <span key={chip} className={styles.chip}>
                {chip}
              </span>
            ))}
          </div>
        ) : null}

        {links.length > 0 ? (
          <div className={styles.links}>
            {links.map((link) => (
              <a
                key={link.href}
                className={styles.link}
                href={link.href}
                {...(isExternal(link.href)
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}

        {handoff ? (
          <div className={styles.handoff}>
            <Link href={handoff.href} className={styles.handoffLink}>
              {handoff.label}
            </Link>
            {handoff.note ? (
              <p className={styles.handoffNote}>{handoff.note}</p>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className={styles.hint}>
        Kevin Palowa · Request&apos;s Journey · one request, six stops.
      </div>
    </aside>
  );
}
