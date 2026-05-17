import type { ReactNode } from 'react';
import styles from './layout.module.css';
import Shell from '../../components/Shell';

interface CustomersLayoutProps {
  children: ReactNode;
}

export default function CustomersLayout({ children }: CustomersLayoutProps) {
  return (
    <Shell activePath="/customers">
      <div className={styles.layout}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Customers</p>
            <h1>Customers</h1>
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
