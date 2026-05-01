import React, { useState, useEffect } from 'react';
import axios from 'axios';

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = {
  wrap: { minHeight: '100vh', background: '#0f172a', color: '#e2e8f0', fontFamily: "'DM Sans', sans-serif" },
  // Login
  loginWrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' },
  loginBox: { background: '#1e293b', border: '1px solid rgba(244,165,0,0.2)', borderRadius: '16px', padding: '48px', width: '360px' },
  loginTitle: { fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#f4a500', letterSpacing: '2px', marginBottom: '6px' },
  loginSub: { fontSize: '13px', color: '#64748b', marginBottom: '28px' },
  label: { display: 'block', fontSize: '11px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' },
  input: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '11px 14px', color: '#e2e8f0', fontSize: '14px', outline: 'none', marginBottom: '16px', fontFamily: "'DM Sans', sans-serif" },
  loginBtn: { width: '100%', background: '#f4a500', color: '#0f172a', border: 'none', padding: '13px', borderRadius: '8px', fontWeight: '700', fontSize: '15px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  // Layout
  sidebar: { width: '220px', minHeight: '100vh', background: '#1e293b', borderRight: '1px solid rgba(255,255,255,0.06)', padding: '24px 0', position: 'fixed', top: 0, left: 0, display: 'flex', flexDirection: 'column' },
  sideLogoWrap: { padding: '0 20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  sideLogo: { fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', color: '#f4a500', letterSpacing: '2px' },
  sideNav: { padding: '16px 12px', flex: 1 },
  navItem: (active) => ({ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', marginBottom: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', background: active ? 'rgba(244,165,0,0.12)' : 'transparent', color: active ? '#f4a500' : '#94a3b8', border: 'none', width: '100%', textAlign: 'left', fontFamily: "'DM Sans', sans-serif" }),
  main: { marginLeft: '220px', padding: '32px' },
  topbar: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' },
  pageTitle: { fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', letterSpacing: '1px' },
  logoutBtn: { background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  // Stat cards
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' },
  statCard: (color) => ({ background: '#1e293b', border: `1px solid ${color}22`, borderRadius: '12px', padding: '20px 24px' }),
  statNum: (color) => ({ fontFamily: "'Bebas Neue', sans-serif", fontSize: '42px', color, letterSpacing: '1px', lineHeight: 1 }),
  statLabel: { fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '4px' },
  statChange: (up) => ({ fontSize: '12px', color: up ? '#22c55e' : '#ef4444', marginTop: '6px', fontWeight: '500' }),
  // Table
  tableWrap: { background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', overflow: 'hidden' },
  tableHead: { display: 'grid', padding: '12px 20px', background: 'rgba(255,255,255,0.03)', fontSize: '11px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  tableRow: { display: 'grid', padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: '13px', alignItems: 'center' },
  badge: (status) => {
    const map = { pending: ['#f4a500','#1c1200'], confirmed: ['#22c55e','#0a1f0a'], completed: ['#3b82f6','#0a1020'], cancelled: ['#ef4444','#1f0a0a'] };
    const [bg, text] = map[status] || ['#64748b','#1a1a1a'];
    return { background: `${bg}22`, color: bg, border: `1px solid ${bg}44`, padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600', display: 'inline-block' };
  },
  selectStatus: { background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', color: '#e2e8f0', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  // Chart
  chartWrap: { background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '24px', marginBottom: '28px' },
  chartTitle: { fontSize: '14px', fontWeight: '600', color: '#94a3b8', marginBottom: '20px' },
  bar: (pct, color) => ({ height: '100%', width: `${pct}%`, background: color, borderRadius: '4px', transition: 'width 0.6s ease', minWidth: pct > 0 ? '4px' : '0' }),
  // Section title
  sectionTitle: { fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#e2e8f0' },
  filterRow: { display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' },
  filterBtn: (active) => ({ background: active ? 'rgba(244,165,0,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${active ? '#f4a500' : 'rgba(255,255,255,0.1)'}`, color: active ? '#f4a500' : '#94a3b8', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '500', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }),
  emptyState: { padding: '48px', textAlign: 'center', color: '#475569', fontSize: '14px' }
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const ADMIN_PASS = 'admin123'; // change this!

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function getMonthlyData(bookings) {
  const counts = Array(12).fill(0);
  bookings.forEach(b => {
    const m = new Date(b.createdAt).getMonth();
    counts[m]++;
  });
  return counts;
}

// ─── Login ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [pass, setPass] = useState('');
  const [err, setErr] = useState(false);
  const submit = () => {
    if (pass === ADMIN_PASS) { onLogin(); setErr(false); }
    else setErr(true);
  };
  return (
    <div style={s.loginWrap}>
      <div style={s.loginBox}>
        <div style={s.loginTitle}>Admin Panel</div>
        <div style={s.loginSub}>SwiftFlow Plumbing Dashboard</div>
        <label style={s.label}>Password</label>
        <input style={s.input} type="password" value={pass} onChange={e => setPass(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()} placeholder="Enter admin password" autoFocus />
        {err && <div style={{ color: '#ef4444', fontSize: '13px', marginBottom: '12px' }}>❌ Wrong password</div>}
        <button style={s.loginBtn} onClick={submit}>Login →</button>
        <div style={{ fontSize: '11px', color: '#334155', marginTop: '16px', textAlign: 'center' }}>Default password: admin123 (change in AdminDashboard.js)</div>
      </div>
    </div>
  );
}

// ─── Stats Cards ──────────────────────────────────────────────────────────────
function StatsCards({ bookings, quotes }) {
  const total = bookings.length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const completed = bookings.filter(b => b.status === 'completed').length;
  const pending = bookings.filter(b => b.status === 'pending').length;
  const convRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const cards = [
    { label: 'Total Bookings', value: total, color: '#f4a500', icon: '📋', change: `${quotes.length} quote requests` },
    { label: 'Pending', value: pending, color: '#f59e0b', icon: '⏳', change: 'Awaiting confirmation' },
    { label: 'Confirmed', value: confirmed, color: '#22c55e', icon: '✅', change: 'Scheduled jobs' },
    { label: 'Completion Rate', value: `${convRate}%`, color: '#3b82f6', icon: '🎯', change: `${completed} completed` },
  ];

  return (
    <div style={s.statsGrid}>
      {cards.map((c, i) => (
        <div key={i} style={s.statCard(c.color)}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>{c.icon}</div>
          <div style={s.statNum(c.color)}>{c.value}</div>
          <div style={s.statLabel}>{c.label}</div>
          <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>{c.change}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────
function BookingsChart({ bookings }) {
  const data = getMonthlyData(bookings);
  const max = Math.max(...data, 1);
  return (
    <div style={s.chartWrap}>
      <div style={s.chartTitle}>📊 Bookings Per Month</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px' }}>
        {data.map((val, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
            <div style={{ fontSize: '10px', color: '#475569' }}>{val || ''}</div>
            <div style={{ width: '100%', height: `${(val / max) * 90}%`, minHeight: val > 0 ? '6px' : '0', background: 'linear-gradient(180deg, #f4a500, #e85d04)', borderRadius: '4px 4px 0 0', transition: 'height 0.6s ease' }} />
            <div style={{ fontSize: '10px', color: '#475569' }}>{MONTHS[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Service Breakdown ────────────────────────────────────────────────────────
function ServiceBreakdown({ bookings }) {
  const counts = {};
  bookings.forEach(b => { counts[b.service] = (counts[b.service] || 0) + 1; });
  const total = bookings.length || 1;
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const colors = ['#f4a500','#e85d04','#3b82f6','#22c55e','#a855f7','#ec4899'];

  return (
    <div style={{ ...s.chartWrap, marginBottom: 0 }}>
      <div style={s.chartTitle}>🔧 Popular Services</div>
      {sorted.length === 0 && <div style={{ color: '#475569', fontSize: '13px' }}>No data yet</div>}
      {sorted.map(([service, count], i) => (
        <div key={service} style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
            <span style={{ color: '#94a3b8' }}>{service}</span>
            <span style={{ color: colors[i % colors.length], fontWeight: '600' }}>{count}</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '4px', height: '6px' }}>
            <div style={{ height: '6px', width: `${(count / total) * 100}%`, background: colors[i % colors.length], borderRadius: '4px', transition: 'width 0.6s ease' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Bookings Table ───────────────────────────────────────────────────────────
function BookingsTable({ bookings, onStatusChange }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = bookings
    .filter(b => filter === 'all' || b.status === filter)
    .filter(b => {
      const q = search.toLowerCase();
      return !q || b.firstName?.toLowerCase().includes(q) || b.lastName?.toLowerCase().includes(q) || b.phone?.includes(q) || b.service?.toLowerCase().includes(q);
    });

  const cols = '2fr 1.5fr 1.5fr 1fr 1fr 1.5fr';

  return (
    <div>
      <div style={s.filterRow}>
        {['all','pending','confirmed','completed','cancelled'].map(f => (
          <button key={f} style={s.filterBtn(filter === f)} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)} {f === 'all' ? `(${bookings.length})` : `(${bookings.filter(b => b.status === f).length})`}
          </button>
        ))}
        <input
          style={{ ...s.input, width: '200px', marginBottom: 0, padding: '6px 12px', fontSize: '13px' }}
          placeholder="🔍 Search name / phone..."
          value={search} onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div style={s.tableWrap}>
        <div style={{ ...s.tableHead, gridTemplateColumns: cols }}>
          <span>Customer</span><span>Phone</span><span>Service</span><span>Date</span><span>Time</span><span>Status</span>
        </div>
        {filtered.length === 0 && <div style={s.emptyState}>No bookings found</div>}
        {filtered.map((b, i) => (
          <div key={b._id || i} style={{ ...s.tableRow, gridTemplateColumns: cols, background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
            <span style={{ fontWeight: '500', color: '#e2e8f0' }}>{b.firstName} {b.lastName}</span>
            <span style={{ color: '#94a3b8' }}>{b.phone}</span>
            <span style={{ color: '#94a3b8' }}>{b.service}</span>
            <span style={{ color: '#94a3b8' }}>{b.date}</span>
            <span style={{ color: '#94a3b8' }}>{b.time}</span>
            <select
              style={s.selectStatus}
              value={b.status}
              onChange={e => onStatusChange(b._id, e.target.value)}
            >
              {['pending','confirmed','completed','cancelled'].map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Quotes Table ─────────────────────────────────────────────────────────────
function QuotesTable({ quotes }) {
  const cols = '1.5fr 1.5fr 1.5fr 1fr 1fr';
  return (
    <div style={s.tableWrap}>
      <div style={{ ...s.tableHead, gridTemplateColumns: cols }}>
        <span>Issue Type</span><span>Urgency</span><span>Property</span><span>Min</span><span>Max</span>
      </div>
      {quotes.length === 0 && <div style={s.emptyState}>No quote requests yet</div>}
      {quotes.map((q, i) => (
        <div key={q._id || i} style={{ ...s.tableRow, gridTemplateColumns: cols, background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
          <span style={{ color: '#e2e8f0', fontWeight: '500' }}>{q.issueType}</span>
          <span style={{ color: '#94a3b8' }}>{q.urgency}</span>
          <span style={{ color: '#94a3b8' }}>{q.propertyType}</span>
          <span style={{ color: '#22c55e', fontWeight: '600' }}>${q.estimateMin}</span>
          <span style={{ color: '#22c55e', fontWeight: '600' }}>${q.estimateMax}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('admin_auth') === 'yes');
  const [tab, setTab] = useState('dashboard');
  const [bookings, setBookings] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const login = () => { sessionStorage.setItem('admin_auth', 'yes'); setAuthed(true); };
  const logout = () => { sessionStorage.removeItem('admin_auth'); setAuthed(false); };

  useEffect(() => {
    if (!authed) return;
    Promise.all([
      axios.get('/api/bookings'),
      axios.get('/api/quotes')
    ]).then(([bRes, qRes]) => {
      setBookings(bRes.data);
      setQuotes(qRes.data);
    }).finally(() => setLoading(false));
  }, [authed]);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`/api/bookings/${id}`, { status });
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status } : b));
    } catch { alert('Failed to update status'); }
  };

  if (!authed) return <Login onLogin={login} />;

  const navItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'bookings', icon: '📋', label: 'Bookings' },
    { id: 'quotes', icon: '💬', label: 'Quote Requests' },
  ];

  return (
    <div style={s.wrap}>
      {/* Sidebar */}
      <div style={s.sidebar}>
        <div style={s.sideLogoWrap}>
          <div style={s.sideLogo}>SwiftFlow</div>
          <div style={{ fontSize: '11px', color: '#475569', marginTop: '2px' }}>Admin Panel</div>
        </div>
        <div style={s.sideNav}>
          {navItems.map(item => (
            <button key={item.id} style={s.navItem(tab === item.id)} onClick={() => setTab(item.id)}>
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </div>
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button style={{ ...s.navItem(false), color: '#ef4444' }} onClick={logout}>🚪 Logout</button>
        </div>
      </div>

      {/* Main */}
      <div style={s.main}>
        <div style={s.topbar}>
          <div style={s.pageTitle}>
            {tab === 'dashboard' && 'Dashboard'}
            {tab === 'bookings' && 'All Bookings'}
            {tab === 'quotes' && 'Quote Requests'}
          </div>
          <div style={{ fontSize: '13px', color: '#475569' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: '#475569' }}>Loading data...</div>
        ) : (
          <>
            {tab === 'dashboard' && (
              <>
                <StatsCards bookings={bookings} quotes={quotes} />
                <BookingsChart bookings={bookings} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
                  <ServiceBreakdown bookings={bookings} />
                  <div style={{ ...s.chartWrap, marginBottom: 0 }}>
                    <div style={s.chartTitle}>🕐 Recent Bookings</div>
                    {bookings.slice(0, 5).map((b, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: '500', color: '#e2e8f0' }}>{b.firstName} {b.lastName}</div>
                          <div style={{ fontSize: '12px', color: '#475569' }}>{b.service}</div>
                        </div>
                        <span style={s.badge(b.status)}>{b.status}</span>
                      </div>
                    ))}
                    {bookings.length === 0 && <div style={{ color: '#475569', fontSize: '13px' }}>No bookings yet</div>}
                  </div>
                </div>
              </>
            )}

            {tab === 'bookings' && (
              <BookingsTable bookings={bookings} onStatusChange={updateStatus} />
            )}

            {tab === 'quotes' && (
              <>
                <div style={s.sectionTitle}>Quote Requests ({quotes.length})</div>
                <QuotesTable quotes={quotes} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
