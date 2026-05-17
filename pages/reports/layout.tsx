import type { ReactNode } from 'react';
import styles from './layout.module.css';
import Shell from '../../components/Shell';

interface ReportsLayoutProps {
  children: ReactNode;
}

export default function ReportsLayout({ children }: ReportsLayoutProps) {
  return (
    <Shell activePath="/reports">
      <div className={styles.layout}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Reports</p>
            <h1>Reports</h1>
          </div>
          <a className="btn btn-outline-primary" href="/">
            Back to login
          </a>
        </header>
        <div className={styles.container}>{children}</div>
      </div>
    </Shell>
  );
}
