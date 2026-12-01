import styles from "./LoadingModal.module.css";

export default function LoadingModal() {
  return (
    <div className={styles.backdrop}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Loading"
      >
        <div className={styles.spinner}></div>

        <div className={styles.text}>
          <h2 className={styles.title}>Loading tracks...</h2>

          <p className={styles.description}>
            Please wait while we fetch the best travel trucks for you
          </p>
        </div>
      </div>
    </div>
  );
}