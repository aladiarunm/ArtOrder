import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api';

export default function Register() {
  const [form, setForm]   = useState({ name:'', email:'', password:'', role:'CUSTOMER', bio:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await register(form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data || 'Registration failed');
    } finally { setLoading(false); }
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>🎨 ArtOrder</div>
        <h2 style={s.title}>Create account</h2>
        <p style={s.sub}>Join as a customer or artist</p>

        {error && <div style={s.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <Field label="Full Name">
            <input style={s.input} placeholder="Your name"
              value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          </Field>
          <Field label="Email">
            <input style={s.input} type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </Field>
          <Field label="Password">
            <input style={s.input} type="password" placeholder="Min 6 characters"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </Field>

          <Field label="I am a...">
            <div style={{ display:'flex', gap:10 }}>
              {['CUSTOMER','ARTIST'].map(r => (
                <button type="button" key={r}
                  onClick={() => setForm({...form, role: r})}
                  style={{ flex:1, padding:'10px', borderRadius:7, border:`2px solid ${form.role===r ? 'var(--accent)' : 'var(--border)'}`, background: form.role===r ? 'var(--accentl)' : 'transparent', color: form.role===r ? 'var(--accent)' : 'var(--muted)', fontWeight:500, cursor:'pointer' }}>
                  {r === 'CUSTOMER' ? '🛍 Customer' : '🎨 Artist'}
                </button>
              ))}
            </div>
          </Field>

          {form.role === 'ARTIST' && (
            <Field label="Bio (optional)">
              <textarea style={{...s.input, minHeight:70, resize:'vertical'}}
                placeholder="Tell customers about your art style..."
                value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} />
            </Field>
          )}

          <button style={{...s.btn, opacity: loading ? 0.7 : 1}} type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p style={s.foot}>Already have an account? <Link to="/login" style={s.link}>Sign in</Link></p>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:'block', fontSize:'0.8rem', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.04em', color:'var(--muted)', marginBottom:6 }}>{label}</label>
      {children}
    </div>
  );
}

const s = {
  page:  { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', padding:'24px' },
  card:  { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:16, padding:'40px 36px', width:420, maxWidth:'95vw', boxShadow:'0 4px 32px rgba(0,0,0,0.08)' },
  logo:  { fontFamily:'DM Serif Display,serif', fontSize:'1.5rem', marginBottom:24, textAlign:'center' },
  title: { fontFamily:'DM Serif Display,serif', fontSize:'1.4rem', marginBottom:6 },
  sub:   { color:'var(--muted)', fontSize:'0.875rem', marginBottom:24 },
  error: { background:'#fff0f0', border:'1px solid #fcc', color:'var(--red)', padding:'10px 14px', borderRadius:7, fontSize:'0.875rem', marginBottom:16 },
  input: { width:'100%', padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:7, background:'var(--bg)', fontSize:'0.9rem', outline:'none' },
  btn:   { width:'100%', padding:'11px', borderRadius:7, border:'none', background:'var(--accent)', color:'#fff', fontSize:'0.9rem', fontWeight:500, cursor:'pointer', marginTop:8 },
  foot:  { textAlign:'center', marginTop:20, fontSize:'0.875rem', color:'var(--muted)' },
  link:  { color:'var(--accent)', textDecoration:'none', fontWeight:500 },
};