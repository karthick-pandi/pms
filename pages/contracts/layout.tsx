import type { ReactNode } from "react";
import styles from "./layout.module.css";

interface ContractsLayoutProps {
  children: ReactNode;
}

export default function ContractsLayout({ children }: ContractsLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>Contracts</p>
          <h1>Contracts</h1>
        </div>
        <a className="btn btn-outline-primary" href="/">
          Back to login
        </a>
      </header>
      <div className={styles.container}>{children}</div>
    </div>
  );
}
