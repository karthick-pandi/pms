import styles from "./index.module.css";

const demoUsers = [
  { label: "Admin", description: "full access (all modules)" },
  { label: "CUS-001", description: "Ravi Krishnan (Tenant)" },
  { label: "CUS-002", description: "Priya Sundaram (Owner)" },
  { label: "CUS-003", description: "Aarav Mehta (Tenant)" },
];

export default function HomePage() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <div className={styles.hero}>
          <p className={styles.brand}>AUM Sol Corp</p>
          <p className={styles.subtitle}>PROPERTY MANAGEMENT SYSTEM</p>
        </div>

        <section className={styles.content}>
          <div className={styles.header}>
            <h1>Sign in to your account</h1>
            <p>Role-based access · Admin and Customer portals</p>
          </div>

          <form className={styles.form}>
            <label className={styles.field}>
              <span>USER ID</span>
              <input type="text" placeholder="ADMIN or CUS-001" />
            </label>
            <label className={styles.field}>
              <span>PASSWORD</span>
              <input type="password" placeholder="Enter your password" />
            </label>
            <button type="submit" className={styles.signInButton}>
              Sign In
            </button>
          </form>

          <div className={styles.demoCard}>
            <div className={styles.demoHeader}>DEMO CREDENTIALS</div>
            <ul className={styles.demoList}>
              {demoUsers.map((user) => (
                <li key={user.label} className={styles.demoItem}>
                  <div>
                    <p className={styles.demoName}>{user.label}</p>
                    <p className={styles.demoDesc}>{user.description}</p>
                  </div>
                  <button type="button" className={styles.demoUseButton}>
                    Use
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <p className={styles.footer}>
            Secure access · Backend-validated permissions enforced
          </p>
        </section>
      </div>
    </main>
  );
}