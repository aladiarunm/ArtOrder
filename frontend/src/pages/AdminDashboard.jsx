import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Toast  from '../components/Toast';
import { getAllOrders, getAllUsers, reassignArtist, toggleAvailability } from '../api';

const BADGE = {
  PENDING:     { background:'#fff3cd', color:'#856404' },
  IN_PROGRESS: { background:'#cce5ff', color:'#004085' },
  COMPLETED:   { background:'#d4edda', color:'#155724' },
  CANCELLED:   { background:'#f8d7da', color:'#721c24' },
};

export default function AdminDashboard() {
  const [tab, setTab]       = useState('orders');
  const [orders, setOrders] = useState([]);
  const [users, setUsers]   = useState([]);
  const [artists, setArtists] = useState([]);
  const [toast, setToast]   = useState(null);
  const [reassignId, setReassignId] = useState(null);
  const [newArtistId, setNewArtistId] = useState('');

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    try {
      const [o, u] = await Promise.all([getAllOrders(), getAllUsers()]);
      setOrders(o.data);
      setUsers(u.data);
      setArtists(u.data.filter(u => u.role === 'ARTIST'));
    } catch { showToast('Failed to load data', 'error'); }
  }

  async function handleReassign() {
    try {
      await reassignArtist(reassignId, Number(newArtistId));
      showToast('Artist reassigned!', 'success');
      setReassignId(null);
      fetchAll();
    } catch (err) {
      showToast(err.response?.data || 'Failed to reassign', 'error');
    }
  }

  async function handleToggle(userId) {
    try {
      await toggleAvailability(userId);
      showToast('Availability updated!', 'success');
      fetchAll();
    } catch { showToast('Failed to update', 'error'); }
  }

  function showToast(msg, type) {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  const stats = [
    { label:'Total Orders',   val: orders.length },
    { label:'Customers',      val: users.filter(u => u.role==='CUSTOMER').length },
    { label:'Artists',        val: users.filter(u => u.role==='ARTIST').length },
    { label:'Completed',      val: orders.filter(o => o.status==='COMPLETED').length },
  ];

  return (
    <div>
      <Navbar />
      <div style={s.container}>
        <div style={s.heading}>
          <div style={s.title}>Admin Dashboard</div>
          <div style={s.sub}>Full system overview and management</div>
        </div>

        {/* Stats */}
        <div style={s.stats}>
          {stats.map(st => (
            <div key={st.label} style={s.statCard}>
              <div style={s.statNum}>{st.val}</div>
              <div style={s.statLabel}>{st.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={s.tabs}>
          {[['orders','All Orders'],['users','All Users']].map(([key,label]) => (
            <button key={key} onClick={() => setTab(key)}
              style={{...s.tab, ...(tab===key ? s.tabActive : {})}}>
              {label}
            </button>
          ))}
        </div>

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div style={s.card}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
              <h3 style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.1rem' }}>All Orders</h3>
              <button style={s.btnGhost} onClick={fetchAll}>↺ Refresh</button>
            </div>
            <div style={{ overflowX:'auto' }}>
              <table style={s.table}>
                <thead>
                  <tr>{['#','Customer','Artist','Address','Status','Date','Reassign'].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr><td colSpan={7} style={{ textAlign:'center', padding:40, color:'var(--muted)', fontStyle:'italic' }}>No orders yet</td></tr>
                  ) : orders.map(o => (
                    <tr key={o.id} style={s.tr}>
                      <td style={s.td}><strong>#{o.id}</strong></td>
                      <td style={s.td}>{o.customer?.name}</td>
                      <td style={s.td}>{o.artist?.name}</td>
                      <td style={{...s.td, maxWidth:150, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{o.address}</td>
                      <td style={s.td}>
                        <span style={{...BADGE[o.status], padding:'3px 10px', borderRadius:20, fontSize:'0.72rem', fontWeight:500}}>
                          {o.status?.replace('_',' ')}
                        </span>
                      </td>
                      <td style={{...s.td, color:'var(--muted)', fontSize:'0.8rem'}}>
                        {new Date(o.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}
                      </td>
                      <td style={s.td}>
                        <button onClick={() => { setReassignId(o.id); setNewArtistId(''); }}
                          style={{padding:'5px 12px', borderRadius:6, border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', fontSize:'0.78rem', fontWeight:500}}>
                          Reassign
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {tab === 'users' && (
          <div style={s.card}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
              <h3 style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.1rem' }}>All Users</h3>
              <button style={s.btnGhost} onClick={fetchAll}>↺ Refresh</button>
            </div>
            <div style={{ overflowX:'auto' }}>
              <table style={s.table}>
                <thead>
                  <tr>{['#','Name','Email','Role','Available','Joined'].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} style={s.tr}>
                      <td style={s.td}><strong>#{u.id}</strong></td>
                      <td style={s.td}>{u.name}</td>
                      <td style={{...s.td, color:'var(--muted)', fontSize:'0.85rem'}}>{u.email}</td>
                      <td style={s.td}>
                        <span style={{ padding:'3px 10px', borderRadius:20, fontSize:'0.72rem', fontWeight:500,
                          background: u.role==='CUSTOMER' ? '#d4edda' : u.role==='ARTIST' ? '#fff3cd' : '#e8d5ff',
                          color:      u.role==='CUSTOMER' ? '#155724' : u.role==='ARTIST' ? '#856404' : '#6b21a8' }}>
                          {u.role}
                        </span>
                      </td>
                      <td style={s.td}>
                        {u.role === 'ARTIST' ? (
                          <button onClick={() => handleToggle(u.id)}
                            style={{ padding:'5px 12px', borderRadius:6, fontSize:'0.78rem', fontWeight:500, cursor:'pointer',
                              border: `1.5px solid ${u.isAvailable ? '#c3e6cb' : '#f5c6c6'}`,
                              background:'transparent',
                              color: u.isAvailable ? 'var(--green)' : 'var(--red)' }}>
                            {u.isAvailable ? '✓ Available' : '✗ Unavailable'}
                          </button>
                        ) : '—'}
                      </td>
                      <td style={{...s.td, color:'var(--muted)', fontSize:'0.8rem'}}>
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Reassign Modal */}
      {reassignId && (
        <div style={s.modalBg} onClick={() => setReassignId(null)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.2rem', marginBottom:18 }}>Reassign Order #{reassignId}</h3>
            <label style={{ display:'block', fontSize:'0.8rem', fontWeight:500, textTransform:'uppercase', color:'var(--muted)', marginBottom:6 }}>Select New Artist</label>
            <select style={s.input} value={newArtistId} onChange={e => setNewArtistId(e.target.value)}>
              <option value="">-- Choose artist --</option>
              {artists.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            <div style={{ display:'flex', justifyContent:'flex-end', gap:10, marginTop:24 }}>
              <button style={s.btnGhost} onClick={() => setReassignId(null)}>Cancel</button>
              <button style={s.btnPrimary} onClick={handleReassign} disabled={!newArtistId}>Save</button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  );
}

const s = {
  container:  { maxWidth:1100, margin:'0 auto', padding:'40px 24px' },
  heading:    { marginBottom:28 },
  title:      { fontFamily:'DM Serif Display,serif', fontSize:'1.8rem', marginBottom:4 },
  sub:        { color:'var(--muted)', fontSize:'0.875rem' },
  stats:      { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:28 },
  statCard:   { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:20, textAlign:'center' },
  statNum:    { fontFamily:'DM Serif Display,serif', fontSize:'2rem', color:'var(--accent)' },
  statLabel:  { fontSize:'0.75rem', color:'var(--muted)', marginTop:2 },
  tabs:       { display:'flex', gap:4, marginBottom:28, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:4, width:'fit-content' },
  tab:        { padding:'8px 20px', borderRadius:7, border:'none', background:'transparent', fontSize:'0.875rem', fontWeight:500, color:'var(--muted)', cursor:'pointer' },
  tabActive:  { background:'var(--accent)', color:'#fff' },
  card:       { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:28, boxShadow:'var(--shadow)' },
  table:      { width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' },
  th:         { textAlign:'left', padding:'10px 14px', fontSize:'0.75rem', fontWeight:500, letterSpacing:'0.05em', textTransform:'uppercase', color:'var(--muted)', borderBottom:'1.5px solid var(--border)' },
  tr:         { borderBottom:'1px solid var(--border)' },
  td:         { padding:'12px 14px', verticalAlign:'middle' },
  input:      { width:'100%', padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:7, background:'var(--bg)', fontSize:'0.9rem', outline:'none' },
  btnPrimary: { padding:'10px 22px', borderRadius:7, border:'none', background:'var(--accent)', color:'#fff', fontWeight:500, cursor:'pointer' },
  btnGhost:   { padding:'10px 22px', borderRadius:7, border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', fontWeight:500 },
  modalBg:    { position:'fixed', inset:0, background:'rgba(0,0,0,0.35)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:200 },
  modal:      { background:'var(--surface)', borderRadius:10, padding:32, width:420, maxWidth:'95vw', boxShadow:'0 8px 40px rgba(0,0,0,0.18)' },
};