import React from 'react';

const styles = {
  bar: {
    background: 'var(--accent2)',
    padding: '10px 20px',
    textAlign: 'center',
    fontSize: '13px',
    fontWeight: '600',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    letterSpacing: '0.04em'
  },
  nav: {
    background: 'rgba(10,22,40,0.97)',
    backdropFilter: 'blur(10px)',
    padding: '16px 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid rgba(244,165,0,0.2)'
  },
  logo: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: '28px',
    color: 'var(--accent)',
    letterSpacing: '2px'
  },
  phone: {
    background: 'var(--accent)',
    color: 'var(--navy)',
    padding: '10px 20px',
    borderRadius: '6px',
    fontWeight: '700',
    fontSize: '14px',
    textDecoration: 'none'
  }
};

export default function Navbar() {
  return (
    <>
      <div style={styles.bar}>
        🚨 24/7 Emergency Plumbing — Call Now:{' '}
        <a href="tel:+15125550199" style={{ color: 'white', fontWeight: '800' }}>
          (512) 555-0199
        </a>
      </div>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          Swift<span style={{ color: 'var(--white)' }}>Flow</span> Plumbing
        </div>
        <a href="tel:+15125550199" style={styles.phone}>📞 (512) 555-0199</a>
      </nav>
    </>
  );
}
