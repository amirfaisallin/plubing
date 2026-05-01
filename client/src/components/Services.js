import React from 'react';

const services = [
  { icon: '💧', title: 'Leak Detection & Repair', desc: 'Hidden leaks found fast using thermal imaging. Stop water damage before it costs thousands.', price: 'From $89' },
  { icon: '🚿', title: 'Drain Cleaning', desc: 'Slow drains, blockages, backups — cleared in one visit. No mess left behind.', price: 'From $75' },
  { icon: '🔥', title: 'Water Heater Service', desc: 'Repair or replace any brand. Same-day hot water restored in most cases.', price: 'From $120' },
  { icon: '🚽', title: 'Toilet Repair & Install', desc: 'Running toilets, cracked bowls, full replacements. Done right, done fast.', price: 'From $65' },
  { icon: '🔧', title: 'Pipe Repair & Repiping', desc: 'Burst pipes, corroded lines, full home repiping. Minimal disruption guaranteed.', price: 'From $200' },
  { icon: '🚨', title: '24/7 Emergency Service', desc: 'Major leak? Pipe burst? There within 60 minutes. Any time, day or night.', price: 'Call Now — Always Available', emergency: true }
];

export default function Services() {
  return (
    <section style={{ padding: '80px 40px', background: 'var(--white)' }}>
      <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent2)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>What We Fix</div>
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '48px', color: 'var(--text)', letterSpacing: '1px', marginBottom: '10px' }}>Our Services</h2>
      <p style={{ fontSize: '16px', color: 'var(--gray)', marginBottom: '50px' }}>Every job backed by our 100% satisfaction guarantee.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
        {services.map((svc, i) => (
          <div key={i} style={{
            background: svc.emergency ? '#fff5f0' : 'var(--light)',
            border: `1px solid ${svc.emergency ? 'var(--accent2)' : 'transparent'}`,
            borderRadius: '12px', padding: '28px',
            transition: 'all 0.3s'
          }}>
            <div style={{ width: '52px', height: '52px', background: svc.emergency ? 'var(--accent2)' : 'var(--accent)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', marginBottom: '16px' }}>{svc.icon}</div>
            <h4 style={{ fontWeight: '700', fontSize: '16px', color: 'var(--text)', marginBottom: '8px' }}>{svc.title}</h4>
            <p style={{ fontSize: '13px', color: 'var(--gray)', lineHeight: 1.6, marginBottom: '12px' }}>{svc.desc}</p>
            <div style={{ fontWeight: '700', color: svc.emergency ? 'var(--accent2)' : 'var(--accent2)', fontSize: '14px' }}>{svc.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
