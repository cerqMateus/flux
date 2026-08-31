import Link from "next/link";

import styles from "./home.module.css";

export function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Flux home">
          <span className={styles.brandMark} aria-hidden="true">
            F
          </span>
          Flux
        </Link>
        <span className={styles.status}>Workspace foundation</span>
      </header>

      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>A clearer way to move work forward</p>
          <h1 id="home-title">Make space for the work that matters.</h1>
          <p className={styles.description}>
            Flux brings projects, teams, and momentum into one calm workspace. The foundation is
            ready for the next slice.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="#workspace">
              Explore the workspace
            </Link>
            <Link className={styles.secondaryAction} href="#principles">
              See the principles
            </Link>
          </div>
        </div>

        <div className={styles.preview} id="workspace" aria-label="Workspace preview">
          <div className={styles.previewTopbar}>
            <span className={styles.previewDot} />
            <span className={styles.previewDot} />
            <span className={styles.previewDot} />
            <span className={styles.previewLabel}>My workspace</span>
          </div>
          <div className={styles.previewBody}>
            <div className={styles.previewSidebar}>
              <span className={styles.sidebarLineWide} />
              <span className={styles.sidebarLine} />
              <span className={styles.sidebarLine} />
              <span className={styles.sidebarLineShort} />
            </div>
            <div className={styles.previewContent}>
              <span className={styles.contentKicker}>This week</span>
              <span className={styles.contentTitle}>Project overview</span>
              <div className={styles.progressTrack}>
                <span className={styles.progressValue} />
              </div>
              <div className={styles.previewCards}>
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.principles} id="principles" aria-label="Flux principles">
        <p>Simple by default</p>
        <p>Visible by design</p>
        <p>Built for momentum</p>
      </section>
    </main>
  );
}
