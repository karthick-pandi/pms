import type { ReactNode } from "react";
import styles from "./layout.module.css";

interface QuoteAnalysisLayoutProps {
  children: ReactNode;
}

export default function QuoteAnalysisLayout({ children }: QuoteAnalysisLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>Quote Analysis</p>
          <h1>Quote Analysis</h1>
        </div>
        <a className="btn btn-outline-primary" href="/">
          Back to login
        </a>
      </header>
      <div className={styles.container}>{children}</div>
    </div>
  );
}
