import type { ReactNode } from "react";
import styles from "./layout.module.css";

interface MaintenanceLayoutProps {
  children: ReactNode;
}

export default function MaintenanceLayout({ children }: MaintenanceLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>Maintenance</p>
          <h1>Maintenance</h1>
        </div>
        <a className="btn btn-outline-primary" href="/">
          Back to login
        </a>
      </header>
      <div className={styles.container}>{children}</div>
    </div>
  );
}
