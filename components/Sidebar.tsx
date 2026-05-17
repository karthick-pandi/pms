import styles from "./Sidebar.module.css";

const navGroups = [
  {
    title: "OVERVIEW",
    items: [{ label: "Dashboard", href: "/dashboard" }],
  },
  {
    title: "MASTER (CORE)",
    items: [
      { label: "Customer Module", href: "/customers" },
      { label: "Property Module", href: "/properties" },
      { label: "Vendor Management Module", href: "/vendors" },
    ],
  },
  {
    title: "AGREEMENTS",
    items: [
      { label: "Lease Agreement Module", href: "/leases" },
      { label: "Lease Cancellation Module", href: "/lease-cancellations" },
      { label: "Rental Agreement Module", href: "/rentals" },
      { label: "Rental Agreement Cancellation Module", href: "/rental-cancellations" },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      { label: "Maintenance Request Module", href: "/maintenance" },
      { label: "Quotation Request Module", href: "/quotations" },
      { label: "Quote Analysis Module", href: "/quote-analysis" },
      { label: "Contract Approval Module", href: "/contracts" },
      { label: "Invoicing & Payment Module", href: "/invoicing" },
    ],
  },
];

interface SidebarProps {
  activePath: string;
}

export default function Sidebar({ activePath }: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brandSection}>
        <div className={styles.brandMark}>AUM</div>
        <div>
          <p className={styles.brandTitle}>AUM Sol Corp</p>
          <p className={styles.brandTag}>A Unite for Multiple Solutions</p>
        </div>
      </div>
      <nav className={styles.nav}>
        {navGroups.map((group) => (
          <div key={group.title} className={styles.group}>
            <p className={styles.groupTitle}>{group.title}</p>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <a className={item.href === activePath ? styles.activeLink : styles.link} href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}