import React from 'react';

const reviews = [
  { text: '"Burst pipe at 11pm on a Sunday. SwiftFlow showed up in 45 minutes. Fixed everything and even cleaned up. Absolute lifesavers."', name: 'Marcus R.', loc: 'South Austin, TX', init: 'MR' },
  { text: '"Best plumbers I\'ve used in 10 years in Austin. Fair price, on time, professional. Booked online and got a call back in 10 minutes."', name: 'Jennifer K.', loc: 'Round Rock, TX', init: 'JK' },
  { text: '"Water heater died Thursday morning. Same-day replacement, full cleanup, $200 cheaper than the other quote I got. Won\'t use anyone else."', name: 'David T.', loc: 'Cedar Park, TX', init: 'DT' }
];

export function Reviews() {
  return (
    <section style={{ padding: '80px 40px', background: 'var(--light)' }}>
      <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent2)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>What Customers Say</div>
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '48px', color: 'var(--text)', letterSpacing: '1px', marginBottom: '50px' }}>4.9★ on Google</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
        {reviews.map((r, i) => (
          <div key={i} style={{ background: 'var(--white)', borderRadius: '12px', padding: '24px', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ color: 'var(--accent)', fontSize: '16px', marginBottom: '12px' }}>★★★★★</div>
            <p style={{ fontSize: '14px', color: 'var(--text)', lineHeight: 1.7, marginBottom: '16px' }}>{r.text}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '12px', color: 'white' }}>{r.init}</div>
              <div>
                <div style={{ fontWeight: '600', fontSize: '13px', color: 'var(--text)' }}>{r.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--gray)' }}>{r.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServiceArea() {
  const areas = ['Downtown Austin','South Austin','North Austin','Round Rock','Cedar Park','Pflugerville','Georgetown','Kyle','Buda','Leander'];
  return (
    <section style={{ padding: '80px 40px', background: 'var(--blue)', textAlign: 'center' }}>
      <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>Where We Work</div>
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '48px', letterSpacing: '1px', marginBottom: '30px' }}>Serving Greater Austin</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
        {areas.map(a => (
          <span key={a} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--white)', padding: '8px 18px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' }}>{a}</span>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', padding: '40px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <p style={{ color: 'var(--gray)', fontSize: '13px' }}>
        <span style={{ color: 'var(--accent)', fontWeight: '700' }}>SwiftFlow Plumbing</span> — Licensed & Insured in Texas (Lic #M-12345)<br />
        123 Repair Lane, Austin TX 78701 ·{' '}
        <a href="tel:+15125550199" style={{ color: 'var(--accent)', textDecoration: 'none' }}>(512) 555-0199</a>
      </p>
    </footer>
  );
}

export function StickyCall() {
  return (
    <a href="tel:+15125550199" style={{
      position: 'fixed', bottom: '24px', right: '24px',
      background: 'var(--accent2)', color: 'var(--white)',
      padding: '14px 22px', borderRadius: '50px',
      fontWeight: '700', fontSize: '14px', textDecoration: 'none',
      boxShadow: '0 8px 30px rgba(232,93,4,0.5)',
      zIndex: 999, display: 'flex', alignItems: 'center', gap: '8px'
    }}>
      📞 Emergency? Call Now
    </a>
  );
}
