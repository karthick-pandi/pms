import styles from "./Topbar.module.css";

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.brand}>AUM Sol Corp</div>
      <div className={styles.searchWrapper}>
        <input type="search" placeholder="Search customers, properties, vendors, invoices..." />
      </div>
      <div className={styles.userRow}>
        <div className={styles.account}>Administrator</div>
        <div className={styles.roleBadge}>ADMIN</div>
        <div className={styles.avatar}>A</div>
      </div>
    </header>
  );
}