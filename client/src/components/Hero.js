import React from 'react';
import BookingForm from './BookingForm';

const s = {
  hero: {
    minHeight: '88vh',
    background: 'linear-gradient(135deg, var(--navy) 0%, var(--blue) 100%)',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
    alignItems: 'center',
    padding: '60px 40px',
    position: 'relative',
    overflow: 'hidden'
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(244,165,0,0.15)',
    border: '1px solid var(--accent)',
    color: 'var(--accent)',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: '20px'
  },
  h1: {
    fontFamily: "'Bebas Neue',sans-serif",
    fontSize: '70px',
    lineHeight: 1,
    marginBottom: '20px',
    letterSpacing: '2px'
  },
  p: { fontSize: '17px', color: 'var(--gray)', lineHeight: 1.7, marginBottom: '30px', maxWidth: '480px' },
  stats: { display: 'flex', gap: '30px', marginBottom: '30px' },
  statNum: { fontFamily: "'Bebas Neue',sans-serif", fontSize: '36px', color: 'var(--accent)' },
  statLabel: { fontSize: '11px', color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: '0.05em' },
  btnGroup: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  btnPrimary: { background: 'var(--accent)', color: 'var(--navy)', padding: '14px 28px', borderRadius: '8px', fontWeight: '700', fontSize: '15px', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" },
  btnSec: { background: 'transparent', color: 'var(--white)', padding: '14px 28px', borderRadius: '8px', fontWeight: '600', fontSize: '15px', border: '1.5px solid rgba(255,255,255,0.3)', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }
};

export default function Hero() {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section style={s.hero}>
      <div>
        <div style={s.badge}>⚡ Austin's #1 Rated Plumber</div>
        <h1 style={s.h1}>
          Fast Fixes.<br /><span style={{ color: 'var(--accent)' }}>Zero Stress.</span><br />Guaranteed.
        </h1>
        <p style={s.p}>
          Licensed & insured plumbers serving Austin, TX. We show up on time, fix it right the first time, and leave your home cleaner than we found it.
        </p>
        <div style={s.stats}>
          <div><div style={s.statNum}>2,400+</div><div style={s.statLabel}>Jobs Done</div></div>
          <div><div style={s.statNum}>4.9★</div><div style={s.statLabel}>Google Rating</div></div>
          <div><div style={s.statNum}>15min</div><div style={s.statLabel}>Avg Response</div></div>
        </div>
        <div style={s.btnGroup}>
          <button style={s.btnPrimary} onClick={() => scrollTo('booking')}>Book Online Now</button>
          <button style={s.btnSec} onClick={() => scrollTo('quote')}>Get Free Quote</button>
        </div>
      </div>
      <BookingForm />
    </section>
  );
}
