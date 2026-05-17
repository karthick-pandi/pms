import CustomersLayout from './layout';
import styles from './index.module.css';

export default function CustomersPage() {
  return (
    <CustomersLayout>
      <section className={styles.panel}>
        <h2>Customers Page</h2>
        <p>This is the customers section with a page layout and Bootstrap/Tailwind styling.</p>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Summary</h3>
            <p>Quick overview of customers data.</p>
          </div>
          <div className={styles.card}>
            <h3>Actions</h3>
            <p>Use buttons or links to navigate and manage records.</p>
          </div>
        </div>
      </section>
    </CustomersLayout>
  );
}
