import type { ReactNode } from "react";
import styles from "./layout.module.css";
import Shell from '../../components/Shell';

interface LeaseCancellationsLayoutProps {
  children: ReactNode;
}

export default function LeaseCancellationsLayout({ children }: LeaseCancellationsLayoutProps) {
    return (
      <Shell activePath="/lease-cancellations">
        <div className={styles.layout}>
          <header className={styles.header}>
            <div>
              <p className={styles.subtitle}>Lease Cancellations</p>
              <h1>Lease Cancellations</h1>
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
