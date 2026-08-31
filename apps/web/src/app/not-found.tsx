import Link from "next/link";

import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <p className={styles.code}>404</p>
        <h1>Page not found</h1>
        <p className={styles.description}>
          The page you are looking for does not exist or is no longer available.
        </p>
        <Link className={styles.action} href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
