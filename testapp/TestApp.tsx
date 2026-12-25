"use client";

import { useState } from "react";
import styles from "./testapp.module.css";

export function TestApp() {
  const [status, setStatus] = useState("Ready.");

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>testapp</h1>
        <p className={styles.description}>
          A small first web app for trying layout, type, color, and a few basic
          controls.
        </p>
        <div className={styles.actions}>
          <button
            className={`${styles.button} ${styles.primary}`}
            type="button"
            onClick={() => setStatus("Started.")}
          >
            Start
          </button>
          <button
            className={`${styles.button} ${styles.secondary}`}
            type="button"
            onClick={() => setStatus("Ready.")}
          >
            Reset
          </button>
        </div>
        <p className={styles.status} aria-live="polite">
          {status}
        </p>
      </section>
    </main>
  );
}
