import type { ReactNode } from "react";
import styles from "./layout.module.css";

interface InvoicingLayoutProps {
  children: ReactNode;
}

export default function InvoicingLayout({ children }: InvoicingLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>Invoicing</p>
          <h1>Invoicing</h1>
        </div>
        <a className="btn btn-outline-primary" href="/">
          Back to login
        </a>
      </header>
      <div className={styles.container}>{children}</div>
    </div>
  );
}
