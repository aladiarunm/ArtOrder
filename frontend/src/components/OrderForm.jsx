import { useState } from 'react';

export default function OrderForm({ onSubmit }) {
  const [form, setForm]     = useState({ customerName:'', address:'', driveLink:'' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.customerName.trim()) e.customerName = 'Name is required';
    if (!form.address.trim())      e.address      = 'Address is required';
    if (!form.driveLink.trim())    e.driveLink    = 'Drive link is required';
    else if (!form.driveLink.startsWith('https://drive.google.com'))
      e.driveLink = 'Must be a valid Google Drive link';
    return e;
  }

  async function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await onSubmit(form);
    setForm({ customerName:'', address:'', driveLink:'' });
    setErrors({});
    setLoading(false);
  }

  const set = (k, v) => { setForm(f => ({...f, [k]:v})); setErrors(e => ({...e, [k]:''})); };

  return (
    <div style={{ maxWidth:640 }}>
      <div style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.6rem', marginBottom:6 }}>Place New Order</div>
      <div style={{ color:'var(--muted)', fontSize:'0.875rem', marginBottom:28 }}>Fill in the customer details and provide a Google Drive link to the reference image</div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:32, boxShadow:'0 2px 16px rgba(0,0,0,0.07)' }}>

        <Field label="Customer Name" error={errors.customerName}>
          <input style={inp} placeholder="e.g. Alice Kumar" value={form.customerName} onChange={e => set('customerName', e.target.value)} />
        </Field>

        <Field label="Delivery Address" error={errors.address}>
          <textarea style={{ ...inp, minHeight:80, resize:'vertical' }} placeholder="Full address including city, state, pincode" value={form.address} onChange={e => set('address', e.target.value)} />
        </Field>

        <Field label="Google Drive Image Link" error={errors.driveLink}>
          <input style={inp} placeholder="https://drive.google.com/file/d/…" value={form.driveLink} onChange={e => set('driveLink', e.target.value)} />
        </Field>

        <div style={{ display:'flex', gap:10, marginTop:24 }}>
          <button style={{ padding:'10px 22px', borderRadius:7, border:'none', background: loading ? '#d9b9a9' : 'var(--accent)', color:'#fff', cursor: loading ? 'not-allowed' : 'pointer', fontFamily:'DM Sans,sans-serif', fontWeight:500 }}
            onClick={handleSubmit} disabled={loading}>
            {loading ? 'Placing…' : 'Place Order'}
          </button>
          <button style={{ padding:'10px 22px', borderRadius:7, border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', fontFamily:'DM Sans,sans-serif', fontWeight:500 }}
            onClick={() => { setForm({ customerName:'', address:'', driveLink:'' }); setErrors({}); }}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <label style={{ display:'block', fontSize:'0.8rem', fontWeight:500, letterSpacing:'0.04em', textTransform:'uppercase', color:'var(--muted)', marginBottom:6 }}>{label}</label>
      {children}
      {error && <div style={{ fontSize:'0.78rem', color:'var(--red)', marginTop:4 }}>{error}</div>}
    </div>
  );
}

const inp = { width:'100%', fontFamily:'DM Sans,sans-serif', fontSize:'0.9rem', padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:7, background:'var(--bg)', outline:'none', display:'block' };