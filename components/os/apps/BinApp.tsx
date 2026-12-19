import { useState } from "react";
import styles from "../PolowaOS.module.css";

export default function BinApp() {
  const [message, setMessage] = useState("Trash is empty.");
  const [clicks, setClicks] = useState(0);

  const handleEmpty = () => {
    const next = clicks + 1;
    setClicks(next);
    setMessage(
      next === 1
        ? "Still empty. Nothing to delete."
        : next === 2
          ? "Confirmed empty. The bin is doing great."
          : "Trash is empty. Nothing to delete."
    );
  };

  return (
    <>
      <h3 className={styles.winHeading}>trash</h3>
      <p className={styles.trashMessage} role="status" aria-live="polite">
        {message}
      </p>
      <div className={styles.winBtns}>
        <button type="button" className={styles.btn} onClick={handleEmpty}>
          Empty trash
        </button>
      </div>
    </>
  );
}
