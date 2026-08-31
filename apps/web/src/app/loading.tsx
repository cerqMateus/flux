import styles from "./loading.module.css";

export default function Loading() {
  return (
    <main className={styles.container} aria-busy="true" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      <p>Loading Flux…</p>
    </main>
  );
}
