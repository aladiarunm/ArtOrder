import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Toast  from '../components/Toast';
import { getMyOrders, getArtists, placeOrder, cancelOrder } from '../api';

const BADGE = {
  PENDING:     { background:'#fff3cd', color:'#856404' },
  IN_PROGRESS: { background:'#cce5ff', color:'#004085' },
  COMPLETED:   { background:'#d4edda', color:'#155724' },
  CANCELLED:   { background:'#f8d7da', color:'#721c24' },
};

export default function CustomerDashboard() {
  const [tab, setTab]       = useState('orders');
  const [orders, setOrders] = useState([]);
  const [artists, setArtists] = useState([]);
  const [form, setForm]     = useState({ artistId:'', address:'', driveLink:'', note:'' });
  const [errors, setErrors] = useState({});
  const [toast, setToast]   = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
    fetchArtists();
  }, []);

  async function fetchOrders() {
    try { const { data } = await getMyOrders(); setOrders(data); }
    catch { showToast('Failed to load orders', 'error'); }
  }

  async function fetchArtists() {
    try { const { data } = await getArtists(); setArtists(data); }
    catch { showToast('Failed to load artists', 'error'); }
  }

  function validate() {
    const e = {};
    if (!form.artistId)  e.artistId  = 'Please select an artist';
    if (!form.address.trim())   e.address   = 'Address is required';
    if (!form.driveLink.trim()) e.driveLink = 'Drive link is required';
    else if (!form.driveLink.startsWith('https://drive.google.com'))
      e.driveLink = 'Must be a valid Google Drive link';
    return e;
  }

  async function handlePlaceOrder(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await placeOrder({ ...form, artistId: Number(form.artistId) });
      showToast('Order placed successfully! 🎨', 'success');
      setForm({ artistId:'', address:'', driveLink:'', note:'' });
      setErrors({});
      setTab('orders');
      fetchOrders();
    } catch (err) {
      showToast(err.response?.data || 'Failed to place order', 'error');
    } finally { setLoading(false); }
  }

  async function handleCancel(id) {
    if (!window.confirm('Cancel this order?')) return;
    try {
      await cancelOrder(id);
      showToast('Order cancelled', 'success');
      fetchOrders();
    } catch (err) {
      showToast(err.response?.data || 'Cannot cancel this order', 'error');
    }
  }

  function showToast(msg, type) {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  return (
    <div>
      <Navbar />
      <div style={s.container}>
        <div style={s.heading}>
          <div style={s.title}>Customer Dashboard</div>
          <div style={s.sub}>Track your art orders and place new ones</div>
        </div>

        {/* Tabs */}
        <div style={s.tabs}>
          {[['orders','My Orders'],['new','+ New Order'],['artists','Browse Artists']].map(([key,label]) => (
            <button key={key} onClick={() => setTab(key)}
              style={{...s.tab, ...(tab===key ? s.tabActive : {})}}>
              {label}
            </button>
          ))}
        </div>

        {/* My Orders */}
        {tab === 'orders' && (
          <div style={s.card}>
            {orders.length === 0 ? (
              <div style={s.empty}>No orders yet. Place your first order! 🎨</div>
            ) : (
              <div style={{ overflowX:'auto' }}>
                <table style={s.table}>
                  <thead>
                    <tr>{['#','Artist','Address','Image','Status','Date','Action'].map(h => (
                      <th key={h} style={s.th}>{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id} style={s.tr}>
                        <td style={s.td}><strong>#{o.id}</strong></td>
                        <td style={s.td}>{o.artist?.name}</td>
                        <td style={{...s.td, maxWidth:160, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{o.address}</td>
                        <td style={s.td}><a href={o.driveLink} target="_blank" rel="noreferrer" style={s.link}>View ↗</a></td>
                        <td style={s.td}>
                          <span style={{...BADGE[o.status], padding:'3px 10px', borderRadius:20, fontSize:'0.72rem', fontWeight:500}}>
                            {o.status?.replace('_',' ')}
                          </span>
                        </td>
                        <td style={{...s.td, color:'var(--muted)', fontSize:'0.8rem'}}>
                          {new Date(o.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}
                        </td>
                        <td style={s.td}>
                          {o.status === 'PENDING' && (
                            <button onClick={() => handleCancel(o.id)}
                              style={{padding:'5px 12px', borderRadius:6, border:'1.5px solid #f5c6c6', color:'var(--red)', background:'transparent', cursor:'pointer', fontSize:'0.78rem'}}>
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* New Order */}
        {tab === 'new' && (
          <div style={{...s.card, maxWidth:580}}>
            <form onSubmit={handlePlaceOrder}>
              <Field label="Select Artist" error={errors.artistId}>
                <select style={s.input} value={form.artistId} onChange={e => setForm({...form, artistId: e.target.value})}>
                  <option value="">-- Choose an artist --</option>
                  {artists.map(a => (
                    <option key={a.id} value={a.id}>{a.name} {a.bio ? `— ${a.bio.substring(0,40)}` : ''}</option>
                  ))}
                </select>
              </Field>
              <Field label="Delivery Address" error={errors.address}>
                <textarea style={{...s.input, minHeight:80, resize:'vertical'}}
                  placeholder="Full address including city, state, pincode"
                  value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
              </Field>
              <Field label="Google Drive Image Link" error={errors.driveLink}>
                <input style={s.input} placeholder="https://drive.google.com/file/d/…"
                  value={form.driveLink} onChange={e => setForm({...form, driveLink: e.target.value})} />
              </Field>
              <Field label="Note to Artist (optional)" error={null}>
                <textarea style={{...s.input, minHeight:60, resize:'vertical'}}
                  placeholder="Any special instructions..."
                  value={form.note} onChange={e => setForm({...form, note: e.target.value})} />
              </Field>
              <div style={{ display:'flex', gap:10, marginTop:8 }}>
                <button type="submit" style={{...s.btnPrimary, opacity: loading ? 0.7:1}} disabled={loading}>
                  {loading ? 'Placing…' : 'Place Order'}
                </button>
                <button type="button" style={s.btnGhost} onClick={() => setForm({ artistId:'', address:'', driveLink:'', note:'' })}>
                  Clear
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Browse Artists */}
        {tab === 'artists' && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:16 }}>
            {artists.length === 0 ? (
              <div style={s.empty}>No artists available right now.</div>
            ) : artists.map(a => (
              <div key={a.id} style={s.artistCard}>
                <div style={s.artistAvatar}>{a.name.charAt(0).toUpperCase()}</div>
                <div style={s.artistName}>{a.name}</div>
                <div style={s.artistBio}>{a.bio || 'No bio provided'}</div>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:8 }}>
                  <div style={{ width:8, height:8, borderRadius:'50%', background: a.isAvailable ? 'var(--green)' : 'var(--red)' }}></div>
                  <span style={{ fontSize:'0.78rem', color:'var(--muted)' }}>{a.isAvailable ? 'Available' : 'Unavailable'}</span>
                </div>
                {a.isAvailable && (
                  <button style={{...s.btnPrimary, marginTop:12, width:'100%'}}
                    onClick={() => { setForm({...form, artistId: String(a.id)}); setTab('new'); }}>
                    Order from {a.name.split(' ')[0]}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:'block', fontSize:'0.8rem', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.04em', color:'var(--muted)', marginBottom:6 }}>{label}</label>
      {children}
      {error && <div style={{ fontSize:'0.78rem', color:'var(--red)', marginTop:4 }}>{error}</div>}
    </div>
  );
}

const s = {
  container:  { maxWidth:1100, margin:'0 auto', padding:'40px 24px' },
  heading:    { marginBottom:28 },
  title:      { fontFamily:'DM Serif Display,serif', fontSize:'1.8rem', marginBottom:4 },
  sub:        { color:'var(--muted)', fontSize:'0.875rem' },
  tabs:       { display:'flex', gap:4, marginBottom:28, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:4, width:'fit-content' },
  tab:        { padding:'8px 20px', borderRadius:7, border:'none', background:'transparent', fontSize:'0.875rem', fontWeight:500, color:'var(--muted)', cursor:'pointer' },
  tabActive:  { background:'var(--accent)', color:'#fff' },
  card:       { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:28, boxShadow:'var(--shadow)' },
  empty:      { textAlign:'center', padding:48, color:'var(--muted)', fontStyle:'italic' },
  table:      { width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' },
  th:         { textAlign:'left', padding:'10px 14px', fontSize:'0.75rem', fontWeight:500, letterSpacing:'0.05em', textTransform:'uppercase', color:'var(--muted)', borderBottom:'1.5px solid var(--border)' },
  tr:         { borderBottom:'1px solid var(--border)' },
  td:         { padding:'12px 14px', verticalAlign:'middle' },
  link:       { color:'var(--accent)', fontSize:'0.8rem', textDecoration:'none' },
  input:      { width:'100%', padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:7, background:'var(--bg)', fontSize:'0.9rem', outline:'none' },
  btnPrimary: { padding:'10px 22px', borderRadius:7, border:'none', background:'var(--accent)', color:'#fff', fontWeight:500, cursor:'pointer' },
  btnGhost:   { padding:'10px 22px', borderRadius:7, border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', fontWeight:500 },
  artistCard: { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:24, boxShadow:'var(--shadow)' },
  artistAvatar: { width:52, height:52, borderRadius:'50%', background:'var(--accentl)', color:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.4rem', fontWeight:700, marginBottom:12 },
  artistName: { fontFamily:'DM Serif Display,serif', fontSize:'1.1rem', marginBottom:6 },
  artistBio:  { fontSize:'0.85rem', color:'var(--muted)', lineHeight:1.5 },
};