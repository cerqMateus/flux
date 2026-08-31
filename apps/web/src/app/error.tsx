"use client";

import { useEffect } from "react";

import styles from "./error.module.css";

interface IErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: IErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={styles.container} role="alert">
      <div className={styles.card}>
        <p className={styles.eyebrow}>Something went wrong</p>
        <h1>Flux needs another try.</h1>
        <p className={styles.description}>
          We could not load this view. Try again, and we&apos;ll pick up where we left off.
        </p>
        <button className={styles.action} type="button" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
