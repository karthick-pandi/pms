import React, { useContext, useState } from 'react';
import { useRouter } from 'next/router';
import DashboardLayout, { SessionContext, Session } from './layout';
import styles from './index.module.css';
import Modal from '../../components/Modal';
import Toast from '../../components/Toast';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Property {
  id: string;
  name: string;
  address?: string;
  status?: string;
  ownerId?: string;
}

interface Lease {
  id: string;
  customerId: string;
  propertyId: string;
  status: string;
}

interface Rental {
  id: string;
  customerId: string;
  propertyId: string;
  status: string;
}

interface MaintenanceRequest {
  id: string;
  customerId: string;
  propertyId: string;
  issue: string;
  priority: 'Low' | 'Medium' | 'High';
  status: string;
  service?: string;
}

interface Invoice {
  id: string;
  vendorId: string;
  rows?: Array<{ invoiceAmount?: number; amountPaid?: number }>;
}

interface Customer {
  id: string;
  fname: string;
  lname: string;
  type: string;
  email?: string;
}

interface Vendor {
  id: string;
  name: string;
  status: string;
}

interface AppState {
  customers: Customer[];
  properties: Property[];
  vendors: Vendor[];
  leases: Lease[];
  rentals: Rental[];
  leaseCancellations: Array<{ id: string }>;
  rentalCancellations: Array<{ id: string }>;
  maintenance: MaintenanceRequest[];
  invoices: Invoice[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function customerFullName(customers: Customer[], id: string): string {
  const c = customers.find(x => x.id === id);
  return c ? `${c.fname} ${c.lname}` : '—';
}

function propertyName(properties: Property[], id: string): string {
  return properties.find(p => p.id === id)?.name || '—';
}

function badgeClass(status: string): string {
  const map: Record<string, string> = {
    'Open': styles.badgeOpen,
    'In Progress': styles.badgeProgress,
    'Closed': styles.badgeClosed,
    'Completed': styles.badgeCompleted,
    'Active': styles.badgeActive,
    'Cancelled': styles.badgeCancelled,
    'Expired': styles.badgeExpired,
    'Pending': styles.badgePending,
    'Paid': styles.badgePaid,
    'Partially Paid': styles.badgePartial,
  };
  return map[status] || styles.badgeProgress;
}

function fmtCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

// ─── Quick Action Card ────────────────────────────────────────────────────────
interface QuickActionProps {
  title: string;
  desc: string;
  page: string;
  phase?: string;
  onNavigate: (page: string) => void;
}

function QuickAction({ title, desc, page, phase, onNavigate }: QuickActionProps) {
  return (
    <button className={styles.quickAction} onClick={() => onNavigate(page)}>
      <div className={styles.qaIcon}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </div>
      <div style={{ flex: 1 }}>
        <div className={styles.qaTitle}>
          <span>{title}</span>
          {phase && <span className={styles.phaseChip}>{phase}</span>}
        </div>
        <p className={styles.qaDesc}>{desc}</p>
      </div>
    </button>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
interface AdminDashboardProps {
  state: AppState;
  onNavigate: (page: string) => void;
}

function AdminDashboard({ state, onNavigate }: AdminDashboardProps) {
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoToast, setDemoToast] = useState(false);
  const openMaint = state.maintenance.filter(
    m => m.status !== 'Closed' && m.status !== 'Completed'
  ).length;

  const totalOutstanding = state.invoices.reduce((sum, inv) => {
    return sum + (inv.rows || []).reduce((a, r) => {
      return a + (Number(r.invoiceAmount || 0) - Number(r.amountPaid || 0));
    }, 0);
  }, 0);

  const activeLeases = state.leases.filter(l => l.status === 'Active').length;
  const activeRentals = state.rentals.filter(r => r.status === 'Active').length;
  const totalCancellations = state.leaseCancellations.length + state.rentalCancellations.length;

  const todayStr = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <div className={styles.heroLogo}>A</div>
        <div className={styles.heroText}>
          <div className={styles.heroTag}>Welcome to</div>
          <h2>AUM Sol Corp Property Management</h2>
          <div className={styles.heroSub}>A Unite for Multiple Solutions · {todayStr}</div>
        </div>
      </div>

      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.breadcrumb}>Home</div>
        <div className={styles.pageTitle}>
          Dashboard
          <small>{state.properties.length} properties registered</small>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Total Properties</div>
          <div className={styles.statValue}>{state.properties.length}</div>
          <div className={styles.statTrend}>{state.properties.filter(p => p.status === 'Occupied').length} occupied</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Active Leases</div>
          <div className={styles.statValue}>{activeLeases}</div>
          <div className={styles.statTrend}>{state.leases.length} total</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Active Rentals</div>
          <div className={styles.statValue}>{activeRentals}</div>
          <div className={styles.statTrend}>{state.rentals.length} total</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Open Maintenance</div>
          <div className={`${styles.statValue} ${styles.amber}`}>{openMaint}</div>
          <div className={styles.statTrend}>across {state.maintenance.length} requests</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Active Vendors</div>
          <div className={styles.statValue}>{state.vendors.filter(v => v.status === 'Active').length}</div>
          <div className={styles.statTrend}>{state.vendors.length} total</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Cancellations</div>
          <div className={styles.statValue}>{totalCancellations}</div>
          <div className={styles.statTrend}>{state.leaseCancellations.length} lease · {state.rentalCancellations.length} rental</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Outstanding</div>
          <div className={`${styles.statValue} ${styles.red}`} style={{ fontSize: 22 }}>{fmtCurrency(totalOutstanding)}</div>
          <div className={styles.statTrend}>across {state.invoices.length} invoices</div>
        </div>
      </div>

      {/* Demo controls */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 18, alignItems: 'center' }}>
        <button onClick={() => setDemoOpen(true)} style={{ padding: '8px 12px' }}>Open Demo Modal</button>
        <button onClick={() => setDemoToast(true)} style={{ padding: '8px 12px', background: '#111827', color: '#fff', border: 'none' }}>Show Demo Toast</button>
      </div>

      {/* Quick Actions */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <span className={styles.cardAccent}></span>
          Quick Actions
        </div>
        <div className={styles.quickActions}>
          <QuickAction title="Add Customer"      desc="Register a new tenant or owner"      page="customers"          phase="MASTER"   onNavigate={onNavigate} />
          <QuickAction title="Add Property"      desc="Onboard a new property unit"         page="properties"         phase="MASTER"   onNavigate={onNavigate} />
          <QuickAction title="Add Vendor"        desc="Onboard a new service vendor"        page="vendors"            phase="MASTER"   onNavigate={onNavigate} />
          <QuickAction title="New Lease"         desc="Create a lease agreement"            page="leases"             phase="AGREE"    onNavigate={onNavigate} />
          <QuickAction title="New Rental"        desc="Create a rental agreement"           page="rentals"            phase="AGREE"    onNavigate={onNavigate} />
          <QuickAction title="Raise Maintenance" desc="Log a service request"               page="maintenance"        phase="OPS"      onNavigate={onNavigate} />
          <QuickAction title="Create Invoice"    desc="Issue and track payments"            page="invoicing"          phase="OPS"      onNavigate={onNavigate} />
          <QuickAction title="Generate Report"   desc="Export consolidated PDF reports"     page="reports"            phase="REPORTS"  onNavigate={onNavigate} />
        </div>
      </div>

      {/* Recent Maintenance */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <span className={styles.cardAccent}></span>
          Recent Maintenance Activity
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Request</th>
                <th>Property</th>
                <th>Customer</th>
                <th>Issue</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {state.maintenance.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.emptyRow}>No maintenance requests yet</td>
                </tr>
              ) : (
                [...state.maintenance].reverse().slice(0, 5).map(m => (
                  <tr key={m.id}>
                    <td><strong>{m.id}</strong></td>
                    <td>{propertyName(state.properties, m.propertyId)}</td>
                    <td>{customerFullName(state.customers, m.customerId)}</td>
                    <td style={{ maxWidth: 280 }}>{m.issue}</td>
                    <td>
                      <span className={`${styles.badge} ${
                        m.priority === 'High' ? styles.badgeCancelled :
                        m.priority === 'Medium' ? styles.badgeOpen :
                        styles.badgeProgress
                      }`}>
                        {m.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${badgeClass(m.status)}`}>
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={demoOpen} onClose={() => setDemoOpen(false)}>
        <h3>Demo Modal</h3>
        <p>This is a demo modal from AdminDashboard.</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button onClick={() => setDemoOpen(false)}>Close</button>
          <button onClick={() => { setDemoOpen(false); setDemoToast(true); }}>Save</button>
        </div>
      </Modal>

      <Toast message="Demo saved" show={demoToast} onClose={() => setDemoToast(false)} />

    </>
  );
}

// ─── Customer Dashboard ───────────────────────────────────────────────────────
interface CustomerDashboardProps {
  state: AppState;
  session: Session;
  onNavigate: (page: string) => void;
}

function CustomerDashboard({ state, session, onNavigate }: CustomerDashboardProps) {
  const myId = session.userId || '';
  const myLeases = state.leases.filter(l => l.customerId === myId);
  const myRentals = state.rentals.filter(r => r.customerId === myId);
  const myMaintenance = state.maintenance.filter(m => m.customerId === myId);
  const myOpenMaint = myMaintenance.filter(m => m.status !== 'Closed' && m.status !== 'Completed').length;
  const myActiveLeases = myLeases.filter(l => l.status === 'Active').length;
  const myActiveRentals = myRentals.filter(r => r.status === 'Active').length;
  const myProperties = state.properties.filter(p => p.ownerId === myId).length;

  const cust = state.customers.find(c => c.id === myId);
  const initials = cust ? `${cust.fname[0]}${cust.lname[0]}`.toUpperCase() : '?';

  const todayStr = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <>
      {/* Customer Welcome Card */}
      <div className={styles.custWelcome}>
        <div className={styles.cwAvatar}>{initials}</div>
        <div className={styles.cwWelcome}>
          <h2>Welcome back, {cust ? cust.fname : 'Customer'}!</h2>
          <div className={styles.cwMeta}>
            {session.userId} · {cust?.type} · {todayStr}
          </div>
        </div>
      </div>

      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.breadcrumb}>My Portal</div>
        <div className={styles.pageTitle}>
          My Dashboard
          <small>An overview of your agreements and requests</small>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        <div className={styles.stat}>
          <div className={styles.statLabel}>My Active Leases</div>
          <div className={styles.statValue}>{myActiveLeases}</div>
          <div className={styles.statTrend}>{myLeases.length} total</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>My Active Rentals</div>
          <div className={styles.statValue}>{myActiveRentals}</div>
          <div className={styles.statTrend}>{myRentals.length} total</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>My Maintenance</div>
          <div className={`${styles.statValue} ${styles.amber}`}>{myOpenMaint}</div>
          <div className={styles.statTrend}>open of {myMaintenance.length} total</div>
        </div>
        {myProperties > 0 && (
          <div className={styles.stat}>
            <div className={styles.statLabel}>My Properties</div>
            <div className={styles.statValue}>{myProperties}</div>
            <div className={styles.statTrend}>as owner</div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <span className={styles.cardAccent}></span>
          Quick Actions
        </div>
        <div className={styles.quickActions}>
          <QuickAction title="My Leases"         desc="View your lease agreements"           page="leases"              phase="AGREE" onNavigate={onNavigate} />
          <QuickAction title="Cancel Lease"      desc="Request a lease termination"          page="lease-cancellations" phase="AGREE" onNavigate={onNavigate} />
          <QuickAction title="My Rentals"        desc="View your rental agreements"          page="rentals"             phase="AGREE" onNavigate={onNavigate} />
          <QuickAction title="Cancel Rental"     desc="Request a rental termination"         page="rental-cancellations" phase="AGREE" onNavigate={onNavigate} />
          <QuickAction title="Raise Maintenance" desc="Log a service request for property"   page="maintenance"         phase="OPS"   onNavigate={onNavigate} />
        </div>
      </div>

      {/* Recent Maintenance */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>
          <span className={styles.cardAccent}></span>
          My Recent Maintenance Requests
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Request</th>
                <th>Property</th>
                <th>Issue</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {myMaintenance.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.emptyRow}>You have no maintenance requests yet</td>
                </tr>
              ) : (
                [...myMaintenance].reverse().slice(0, 5).map(m => (
                  <tr key={m.id}>
                    <td><strong>{m.id}</strong></td>
                    <td>{propertyName(state.properties, m.propertyId)}</td>
                    <td style={{ maxWidth: 320 }}>{m.issue}</td>
                    <td>
                      <span className={`${styles.badge} ${
                        m.priority === 'High' ? styles.badgeCancelled :
                        m.priority === 'Medium' ? styles.badgeOpen :
                        styles.badgeProgress
                      }`}>
                        {m.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${badgeClass(m.status)}`}>
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// ─── Main Dashboard Page ──────────────────────────────────────────────────────
/**
 * Usage in your Next.js pages/dashboard/index.tsx:
 *
 * You need to wrap this component with DashboardLayout.
 * The `state` prop should come from your global state management
 * (Context, Redux, Zustand, SWR, etc.)
 *
 * Example _app.tsx integration:
 *
 *   import { useState } from 'react';
 *   import DashboardLayout, { Session } from '../pages/dashboard/layout';
 *
 *   const [session, setSession] = useState<Session>({ role: null, userId: null, name: null });
 *
 *   if (router.pathname.startsWith('/dashboard')) {
 *     return (
 *       <DashboardLayout session={session} setSession={setSession}>
 *         <Component {...pageProps} session={session} state={appState} />
 *       </DashboardLayout>
 *     );
 *   }
 */

interface DashboardPageProps {
  // These would be passed from _app.tsx or a state provider
  session?: Session;
  setSession?: (s: Session) => void;
  state?: AppState;
}

// Demo/default state for development
const DEFAULT_STATE: AppState = {
  customers: [],
  properties: [],
  vendors: [],
  leases: [],
  rentals: [],
  leaseCancellations: [],
  rentalCancellations: [],
  maintenance: [],
  invoices: [],
};

const DEFAULT_SESSION: Session = {
  role: 'ADMIN',
  userId: 'ADMIN',
  name: 'Administrator',
};

export default function DashboardPage({
  session = DEFAULT_SESSION,
  setSession,
  state = DEFAULT_STATE,
}: DashboardPageProps) {
  const router = useRouter();
  const contextValue = useContext(SessionContext);

  // Use context session if available (when wrapped by layout in _app.tsx)
  const activeSession = contextValue.session.role ? contextValue.session : session;

  const handleNavigate = (page: string) => {
    router.push(`/dashboard/${page}`);
  };

  const handleSetSession = setSession || contextValue.setSession;

  return (
    <DashboardLayout session={activeSession} setSession={handleSetSession}>
      <div className={styles.page}>
        {activeSession.role === 'CUSTOMER' ? (
          <CustomerDashboard
            state={state}
            session={activeSession}
            onNavigate={handleNavigate}
          />
        ) : (
          <AdminDashboard
            state={state}
            onNavigate={handleNavigate}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

/*
 * ─── Integration Guide ────────────────────────────────────────────────────────
 *
 * 1. FILE STRUCTURE (match your VS Code explorer):
 *    pages/
 *      dashboard/
 *        index.tsx          ← This file
 *        layout.tsx         ← The layout file
 *        index.module.css   ← Dashboard CSS module
 *        layout.module.css  ← Layout CSS module
 *        customers/
 *          index.tsx
 *        properties/
 *          index.tsx
 *        ... (other module pages)
 *
 * 2. FONTS — Add to pages/_document.tsx or _app.tsx:
 *    <link rel="preconnect" href="https://fonts.googleapis.com" />
 *    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
 *
 * 3. GLOBAL CSS — Add to styles/globals.css:
 *    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
 *    html, body { background: #faf7f0; color: #1a1a1a; font-family: 'Inter', sans-serif; font-size: 14px; line-height: 1.5; }
 *    h1, h2, h3, h4 { font-family: 'Fraunces', serif; font-weight: 600; letter-spacing: -0.01em; }
 *    a { text-decoration: none; }
 *
 * 4. STATE MANAGEMENT:
 *    Replace the DEFAULT_STATE with your real data from:
 *    - React Context (recommended for this app)
 *    - SWR / React Query for API data
 *    - Zustand or Redux for global state
 *
 * 5. AUTHENTICATION:
 *    - Protect routes using Next.js middleware or getServerSideProps
 *    - Store session in an HttpOnly cookie or NextAuth.js
 * ─────────────────────────────────────────────────────────────────────────────
 */