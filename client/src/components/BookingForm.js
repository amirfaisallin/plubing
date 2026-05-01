import React, { useState } from 'react';
import axios from 'axios';

const s = {
  card: {
    background: 'rgba(255,255,255,0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(244,165,0,0.25)',
    borderRadius: '16px',
    padding: '32px',
    position: 'relative',
    zIndex: 2
  },
  title: { fontFamily: "'Bebas Neue',sans-serif", fontSize: '28px', color: 'var(--accent)', letterSpacing: '1px', marginBottom: '4px' },
  sub: { fontSize: '13px', color: 'var(--gray)', marginBottom: '24px' },
  label: { display: 'block', fontSize: '11px', fontWeight: '600', color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' },
  input: { width: '100%', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', padding: '11px 14px', color: 'var(--white)', fontSize: '14px', fontFamily: "'DM Sans',sans-serif", outline: 'none', marginBottom: '14px' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  btn: { width: '100%', background: 'var(--accent)', color: 'var(--navy)', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: '700', fontSize: '15px', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", marginTop: '6px' },
  success: { background: 'rgba(39,174,96,0.15)', border: '1px solid #27ae60', borderRadius: '8px', padding: '14px', textAlign: 'center', color: '#2ecc71', fontWeight: '600', marginTop: '12px' },
  error: { background: 'rgba(231,76,60,0.15)', border: '1px solid #e74c3c', borderRadius: '8px', padding: '14px', textAlign: 'center', color: '#e74c3c', fontWeight: '600', marginTop: '12px' }
};

export default function BookingForm() {
  const [form, setForm] = useState({ firstName:'', lastName:'', phone:'', service:'', date:'', time:'Morning (8–12)' });
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.firstName || !form.phone || !form.service || !form.date) {
      setStatus('error'); return;
    }
    setLoading(true);
    try {
      await axios.post('/api/bookings', form);
      setStatus('success');
      setForm({ firstName:'', lastName:'', phone:'', service:'', date:'', time:'Morning (8–12)' });
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.card} id="booking">
      <div style={s.title}>Book a Plumber</div>
      <div style={s.sub}>Confirmed in under 2 minutes. No credit card needed.</div>

      <div style={s.row}>
        <div>
          <label style={s.label}>First Name</label>
          <input style={s.input} name="firstName" value={form.firstName} onChange={handle} placeholder="John" />
        </div>
        <div>
          <label style={s.label}>Last Name</label>
          <input style={s.input} name="lastName" value={form.lastName} onChange={handle} placeholder="Smith" />
        </div>
      </div>

      <label style={s.label}>Phone Number</label>
      <input style={s.input} name="phone" value={form.phone} onChange={handle} placeholder="(512) 000-0000" />

      <label style={s.label}>Service Needed</label>
      <select style={s.input} name="service" value={form.service} onChange={handle}>
        <option value="">— Select a service —</option>
        <option>Leak Repair</option>
        <option>Drain Cleaning</option>
        <option>Water Heater</option>
        <option>Toilet Repair</option>
        <option>Pipe Installation</option>
        <option>Emergency Service</option>
      </select>

      <div style={s.row}>
        <div>
          <label style={s.label}>Date</label>
          <input style={s.input} type="date" name="date" value={form.date} onChange={handle} />
        </div>
        <div>
          <label style={s.label}>Time</label>
          <select style={s.input} name="time" value={form.time} onChange={handle}>
            <option>Morning (8–12)</option>
            <option>Afternoon (12–4)</option>
            <option>Evening (4–7)</option>
          </select>
        </div>
      </div>

      <button style={s.btn} onClick={submit} disabled={loading}>
        {loading ? 'Sending...' : '✅ Confirm Booking — It\'s Free'}
      </button>

      {status === 'success' && <div style={s.success}>🎉 Booking received! We'll call you within 15 minutes.</div>}
      {status === 'error' && <div style={s.error}>⚠️ Please fill all required fields.</div>}
    </div>
  );
}
