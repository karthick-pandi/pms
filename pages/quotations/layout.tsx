import type { ReactNode } from "react";
import styles from "./layout.module.css";

interface QuotationsLayoutProps {
  children: ReactNode;
}

export default function QuotationsLayout({ children }: QuotationsLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>Quotations</p>
          <h1>Quotations</h1>
        </div>
        <a className="btn btn-outline-primary" href="/">
          Back to login
        </a>
      </header>
      <div className={styles.container}>{children}</div>
    </div>
  );
}
