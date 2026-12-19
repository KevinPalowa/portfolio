import {
  colorSchemes,
  setColorScheme,
  useColorScheme,
} from "../colorScheme";
import styles from "../PolowaOS.module.css";

export default function AppearanceApp() {
  const current = useColorScheme();

  return (
    <>
      <h3 className={styles.winHeading}>Color scheme</h3>
      <p className={styles.winSub}>
        Pick a palette for this desktop. Saved on this device.
      </p>

      <div
        className={styles.schemeGrid}
        role="group"
        aria-label="Color schemes"
      >
        {colorSchemes.map((scheme) => {
          const active = scheme.id === current;
          return (
            <button
              key={scheme.id}
              type="button"
              className={`${styles.schemeCard} ${
                active ? styles.schemeCardActive : ""
              }`}
              aria-pressed={active}
              onClick={() => setColorScheme(scheme.id)}
            >
              <span className={styles.schemeSwatches} aria-hidden="true">
                {scheme.swatches.map((color) => (
                  <span
                    key={color}
                    className={styles.schemeSwatch}
                    style={{ background: color }}
                  />
                ))}
              </span>
              <span className={styles.schemeName}>
                {scheme.label}
                {active ? (
                  <span className={styles.schemeActiveMark}>Active</span>
                ) : null}
              </span>
              <span className={styles.schemeDesc}>{scheme.description}</span>
            </button>
          );
        })}
      </div>

      <p className={styles.winSub}>
        Tip: the command palette also switches schemes. Look for &quot;Color
        scheme&quot;.
      </p>
    </>
  );
}
