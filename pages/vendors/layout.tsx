import type { ReactNode } from 'react';
import styles from './layout.module.css';
import Shell from '../../components/Shell';

interface VendorsLayoutProps {
  children: ReactNode;
}

export default function VendorsLayout({ children }: VendorsLayoutProps) {
  return (
    <Shell activePath="/vendors">
      <div className={styles.layout}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Vendors</p>
            <h1>Vendors</h1>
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
