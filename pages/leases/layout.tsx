import type { ReactNode } from 'react';
import styles from './layout.module.css';
import Shell from '../../components/Shell';

interface LeasesLayoutProps {
  children: ReactNode;
}

export default function LeasesLayout({ children }: LeasesLayoutProps) {
  return (
    <Shell activePath="/leases">
      <div className={styles.layout}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Leases</p>
            <h1>Leases</h1>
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
