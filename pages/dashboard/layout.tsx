import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from './layout.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────
export interface Session {
  role: 'ADMIN' | 'CUSTOMER' | null;
  userId: string | null;
  name: string | null;
}

interface SearchHit {
  type: string;
  id: string;
  label: string;
  sub: string;
  page: string;
}

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

// ─── Navigation config ────────────────────────────────────────────────────────
const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { page: 'dashboard', label: 'Dashboard', roles: ['ADMIN', 'CUSTOMER'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
          <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
        </svg>
      )},
    ],
  },
  {
    label: 'Master (Core)',
    items: [
      { page: 'customers', label: 'Customer Module', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      )},
      { page: 'properties', label: 'Property Module', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>
        </svg>
      )},
      { page: 'vendors', label: 'Vendor Management Module', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        </svg>
      )},
    ],
  },
  {
    label: 'Agreements',
    items: [
      { page: 'leases', label: 'Lease Agreement Module', roles: ['ADMIN', 'CUSTOMER'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/>
          <line x1="9" y1="17" x2="15" y2="17"/>
        </svg>
      )},
      { page: 'lease-cancellations', label: 'Lease Cancellation Module', roles: ['ADMIN', 'CUSTOMER'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="9" y1="14" x2="15" y2="14"/><line x1="15" y1="14" x2="9" y2="20"/>
          <line x1="9" y1="14" x2="15" y2="20"/>
        </svg>
      )},
      { page: 'rentals', label: 'Rental Agreement Module', roles: ['ADMIN', 'CUSTOMER'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>
          <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
        </svg>
      )},
      { page: 'rental-cancellations', label: 'Rental Agreement Cancellation Module', roles: ['ADMIN', 'CUSTOMER'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
        </svg>
      )},
    ],
  },
  {
    label: 'Operations',
    items: [
      { page: 'maintenance', label: 'Maintenance Request Module', roles: ['ADMIN', 'CUSTOMER'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      )},
      { page: 'quotations', label: 'Quotation Request Module', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
        </svg>
      )},
      { page: 'quote-analysis', label: 'Quote Analysis Module', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/>
          <line x1="6" y1="20" x2="6" y2="16"/>
        </svg>
      )},
      { page: 'contracts', label: 'Contract Approval Module', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M9 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-4"/>
          <polyline points="9 11 12 14 15 11"/><line x1="12" y1="2" x2="12" y2="14"/>
        </svg>
      )},
      { page: 'invoicing', label: 'Invoicing & Payment Module', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      )},
    ],
  },
  {
    label: 'Reports',
    items: [
      { page: 'reports', label: 'All Module Reports', roles: ['ADMIN'], icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="8" y1="17" x2="8" y2="13"/><line x1="12" y1="17" x2="12" y2="11"/>
          <line x1="16" y1="17" x2="16" y2="14"/>
        </svg>
      )},
    ],
  },
];

// ─── Context ──────────────────────────────────────────────────────────────────
export const SessionContext = React.createContext<{
  session: Session;
  setSession: (s: Session) => void;
  addToast: (msg: string, type?: Toast['type']) => void;
}>({
  session: { role: null, userId: null, name: null },
  setSession: () => {},
  addToast: () => {},
});

// ─── Layout Component ─────────────────────────────────────────────────────────
interface LayoutProps {
  children: React.ReactNode;
  session: Session;
  setSession: (s: Session) => void;
}

export default function DashboardLayout({ children, session, setSession }: LayoutProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchHit[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastCounter = useRef(0);
  const searchRef = useRef<HTMLDivElement>(null);

  const addToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = ++toastCounter.current;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3100);
  }, []);

  // Close search on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearch(false);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  // Mock search — in production this would query your API/state
  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (q.length < 2) { setShowSearch(false); return; }
    // Placeholder hits — replace with real data lookup
    const hits: SearchHit[] = [
      { type: 'Customer', id: 'CUS-001', label: 'Ravi Krishnan', sub: 'ravi@example.com', page: 'customers' },
      { type: 'Property', id: 'PROP-001', label: 'Sunshine Villa', sub: 'Chennai, TN', page: 'properties' },
    ].filter(h =>
      h.label.toLowerCase().includes(q.toLowerCase()) ||
      h.id.toLowerCase().includes(q.toLowerCase())
    );
    setSearchResults(hits);
    setShowSearch(hits.length > 0);
  };

  const handleLogout = () => {
    setSession({ role: null, userId: null, name: null });
    router.push('/login');
  };

  const currentPage = router.pathname.split('/').pop() || 'dashboard';
  const initials = session.name
    ? session.name.split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  return (
    <SessionContext.Provider value={{ session, setSession, addToast }}>
      <div className={styles.root}>
        {/* ── Top Bar ── */}
        <header className={styles.topbar}>
          <div className={styles.brand}>
            <button className={styles.menuToggle} onClick={() => setSidebarOpen(o => !o)} aria-label="Toggle menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <div className={styles.brandMark}>
              {/* Replace src with actual logo path */}
              <span style={{ color: '#c9a961', fontWeight: 800, fontSize: 18, fontFamily: 'Fraunces, serif' }}>A</span>
            </div>
            <div className={styles.brandText}>
              <h1>AUM Sol Corp</h1>
              <small>A Unite for Multiple Solutions</small>
            </div>
          </div>

          {/* Global Search */}
          <div className={styles.globalSearch} ref={searchRef}>
            <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <input
              type="text"
              placeholder="Search customers, properties, vendors…"
              value={searchQuery}
              onChange={e => handleSearch(e.target.value)}
              onFocus={() => searchQuery.length >= 2 && setShowSearch(true)}
              autoComplete="off"
            />
            {showSearch && searchResults.length > 0 && (
              <div className={styles.searchResults}>
                {searchResults.map(hit => (
                  <div
                    key={hit.id}
                    className={styles.searchItem}
                    onClick={() => {
                      router.push(`/dashboard/${hit.page}`);
                      setShowSearch(false);
                      setSearchQuery('');
                    }}
                  >
                    <span className={styles.searchTag}>{hit.type}</span>
                    <div className={styles.searchText}>
                      <strong>{hit.label}</strong> <span style={{ fontSize: 10.5, color: '#6b6b6b' }}>{hit.id}</span>
                      <div className={styles.searchSub}>{hit.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {showSearch && searchResults.length === 0 && searchQuery.length >= 2 && (
              <div className={styles.searchResults}>
                <div className={styles.searchEmpty}>No matches for "{searchQuery}"</div>
              </div>
            )}
          </div>

          {/* User Info */}
          <div className={styles.userInfo}>
            {session.name && (
              <div className={styles.userNameBlock}>
                <span className={styles.uname}>{session.name}</span>
                <span className={styles.uid}>{session.userId}</span>
              </div>
            )}
            {session.role && (
              <span className={`${styles.roleBadge} ${session.role === 'ADMIN' ? styles.admin : styles.customer}`}>
                {session.role}
              </span>
            )}
            <div className={styles.avatar}>{initials}</div>
            <button className={styles.btnLogout} onClick={handleLogout}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Sign Out
            </button>
          </div>
        </header>

        {/* ── Body ── */}
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
            {NAV_GROUPS.map(group => {
              const visibleItems = group.items.filter(
                item => !session.role || item.roles.includes(session.role)
              );
              if (!visibleItems.length) return null;
              return (
                <div key={group.label} className={styles.phaseGroup}>
                  <div className={styles.phaseLabel}>{group.label}</div>
                  {visibleItems.map(item => (
                    <Link
                      key={item.page}
                      href={`/dashboard/${item.page}`}
                      className={`${styles.navItem} ${currentPage === item.page || router.pathname.endsWith(item.page) ? styles.active : ''}`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className={styles.navIcon}>{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              );
            })}
          </aside>

          {/* Main Content */}
          <main className={styles.main}>
            {children}
          </main>
        </div>

        {/* ── Toast Container ── */}
        <div className={styles.toastContainer}>
          {toasts.map(t => (
            <div key={t.id} className={`${styles.toast} ${styles[t.type]}`}>
              <span>{t.type === 'success' ? '✓' : t.type === 'error' ? '⚠' : 'ℹ'}</span>
              <span>{t.message}</span>
            </div>
          ))}
        </div>
      </div>
    </SessionContext.Provider>
  );
}