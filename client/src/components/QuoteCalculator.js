import React, { useState } from 'react';
import axios from 'axios';

const estimates = {
  leak:   { emergency:[180,450], today:[120,320], week:[89,250], plan:[85,200] },
  drain:  { emergency:[150,300], today:[95,200],  week:[75,160], plan:[70,140] },
  heater: { emergency:[250,600], today:[180,450], week:[120,380], plan:[110,350] },
  pipes:  { emergency:[300,800], today:[200,500], week:[150,400], plan:[120,380] }
};

const typeMap = { '💧 Leak / Water Damage':'leak', '🚿 Blocked Drain':'drain', '🔥 Water Heater':'heater', '🔧 Pipes / Installation':'pipes' };
const urgencyMap = { '🚨 Emergency — right now':'emergency', '📅 Today or tomorrow':'today', '🗓 This week is fine':'week', '📆 Just planning ahead':'plan' };

export default function QuoteCalculator() {
  const [sel, setSel] = useState({ type: null, urgency: null, property: null });
  const [estimate, setEstimate] = useState(null);
  const [saved, setSaved] = useState(false);

  const select = (key, val) => {
    const next = { ...sel, [key]: val };
    setSel(next);
    if (next.type && next.urgency && next.property) {
      const t = typeMap[next.type];
      const u = urgencyMap[next.urgency];
      const range = estimates[t]?.[u] || [100, 300];
      setEstimate(`$${range[0]} – $${range[1]}`);
      // Save to DB
      axios.post('/api/quotes', {
        issueType: t, urgency: u, propertyType: next.property
      }).then(() => setSaved(true)).catch(() => {});
    }
  };

  const OptionBtn = ({ label, group }) => (
    <button
      onClick={() => select(group, label)}
      style={{
        background: sel[group] === label ? 'rgba(244,165,0,0.15)' : 'rgba(255,255,255,0.05)',
        border: `1.5px solid ${sel[group] === label ? 'var(--accent)' : 'rgba(255,255,255,0.1)'}`,
        color: sel[group] === label ? 'var(--accent)' : 'var(--white)',
        borderRadius: '8px', padding: '12px 16px', fontSize: '13px',
        fontWeight: '500', cursor: 'pointer', textAlign: 'left',
        fontFamily: "'DM Sans',sans-serif", transition: 'all 0.2s'
      }}
    >{label}</button>
  );

  return (
    <section style={{ padding: '80px 40px', background: 'var(--navy)' }} id="quote">
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>Instant Estimate</div>
        <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '48px', letterSpacing: '1px', marginBottom: '40px' }}>Get Your Free Quote</h2>

        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(244,165,0,0.2)', borderRadius: '16px', padding: '36px' }}>
          {[
            { label: 'What type of issue?', group: 'type', options: ['💧 Leak / Water Damage','🚿 Blocked Drain','🔥 Water Heater','🔧 Pipes / Installation'] },
            { label: 'How urgent is it?', group: 'urgency', options: ['🚨 Emergency — right now','📅 Today or tomorrow','🗓 This week is fine','📆 Just planning ahead'] },
            { label: 'Property type?', group: 'property', options: ['🏠 House','🏢 Apartment','🏪 Commercial','🏗 Construction / New Build'] }
          ].map(({ label, group, options }) => (
            <div key={group} style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>{label}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {options.map(opt => <OptionBtn key={opt} label={opt} group={group} />)}
              </div>
            </div>
          ))}

          {estimate && (
            <div style={{ background: 'var(--accent)', borderRadius: '12px', padding: '24px', marginTop: '8px' }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--navy)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Estimated Cost</div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '56px', color: 'var(--navy)', letterSpacing: '2px', lineHeight: 1 }}>{estimate}</div>
              <div style={{ fontSize: '12px', color: 'rgba(10,22,40,0.6)', marginTop: '4px' }}>Final price confirmed after free on-site inspection. No hidden fees. Ever.</div>
              <button
                onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
                style={{ width: '100%', marginTop: '16px', background: 'var(--navy)', color: 'var(--white)', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: '700', fontSize: '15px', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}
              >Book Now & Lock This Price →</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
