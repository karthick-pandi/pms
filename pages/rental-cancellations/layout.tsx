import type { ReactNode } from 'react';
import styles from './layout.module.css';
import Shell from '../../components/Shell';

interface RentalCancellationsLayoutProps {
  children: ReactNode;
}

export default function RentalCancellationsLayout({ children }: RentalCancellationsLayoutProps) {
  return (
    <Shell activePath="/rental-cancellations">
      <div className={styles.layout}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Rental Cancellations</p>
            <h1>Rental Cancellations</h1>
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
