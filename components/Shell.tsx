import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import styles from "./Shell.module.css";

interface ShellProps {
  children: ReactNode;
  activePath: string;
}

export default function Shell({ children, activePath }: ShellProps) {
  return (
    <div className={styles.shell}>
      <Sidebar activePath={activePath} />
      <div className={styles.mainArea}>
        <Topbar />
        <main className={styles.pageContent}>{children}</main>
      </div>
    </div>
  );
}