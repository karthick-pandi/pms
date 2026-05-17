import type { ReactNode } from 'react';
import styles from './layout.module.css';
import Shell from '../../components/Shell';

interface PropertiesLayoutProps {
  children: ReactNode;
}

export default function PropertiesLayout({ children }: PropertiesLayoutProps) {
  return (
    <Shell activePath="/properties">
      <div className={styles.layout}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Properties</p>
            <h1>Properties</h1>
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
