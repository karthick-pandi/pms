import type { ReactNode } from "react";
import styles from "./layout.module.css";
import Shell from '../../components/Shell';

interface RentalsLayoutProps {
  children: ReactNode;
}

export default function RentalsLayout({ children }: RentalsLayoutProps) {
  return (
      <Shell activePath="/rentals">
        <div className={styles.layout}>
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>Rentals</p>
          <h1>Rentals</h1>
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
