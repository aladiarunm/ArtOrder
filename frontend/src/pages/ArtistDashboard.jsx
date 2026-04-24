import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Toast  from '../components/Toast';
import { getAssignedOrders, updateStatus } from '../api';

const BADGE = {
  PENDING:     { background:'#fff3cd', color:'#856404' },
  IN_PROGRESS: { background:'#cce5ff', color:'#004085' },
  COMPLETED:   { background:'#d4edda', color:'#155724' },
  CANCELLED:   { background:'#f8d7da', color:'#721c24' },
};

export default function ArtistDashboard() {
  const [orders, setOrders] = useState([]);
  const [toast, setToast]   = useState(null);
  const [editId, setEditId] = useState(null);
  const [editStatus, setEditStatus] = useState('');

  useEffect(() => { fetchOrders(); }, []);

  async function fetchOrders() {
    try { const { data } = await getAssignedOrders(); setOrders(data); }
    catch { showToast('Failed to load orders', 'error'); }
  }

  async function handleUpdateStatus() {
    try {
      await updateStatus(editId, editStatus);
      showToast('Status updated!', 'success');
      setEditId(null);
      fetchOrders();
    } catch (err) {
      showToast(err.response?.data || 'Failed to update', 'error');
    }
  }

  function showToast(msg, type) {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  const stats = [
    { label:'Total Assigned', val: orders.length },
    { label:'Pending',        val: orders.filter(o => o.status==='PENDING').length },
    { label:'In Progress',    val: orders.filter(o => o.status==='IN_PROGRESS').length },
    { label:'Completed',      val: orders.filter(o => o.status==='COMPLETED').length },
  ];

  return (
    <div>
      <Navbar />
      <div style={s.container}>
        <div style={s.heading}>
          <div style={s.title}>Artist Dashboard</div>
          <div style={s.sub}>Manage your assigned art commissions</div>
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

        {/* Orders Table */}
        <div style={s.card}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <h3 style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.1rem' }}>Assigned Orders</h3>
            <button style={s.btnGhost} onClick={fetchOrders}>↺ Refresh</button>
          </div>

          {orders.length === 0 ? (
            <div style={s.empty}>No orders assigned to you yet.</div>
          ) : (
            <div style={{ overflowX:'auto' }}>
              <table style={s.table}>
                <thead>
                  <tr>{['#','Customer','Address','Image','Note','Status','Date','Action'].map(h => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} style={s.tr}>
                      <td style={s.td}><strong>#{o.id}</strong></td>
                      <td style={s.td}>{o.customer?.name}</td>
                      <td style={{...s.td, maxWidth:150, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{o.address}</td>
                      <td style={s.td}><a href={o.driveLink} target="_blank" rel="noreferrer" style={s.link}>View ↗</a></td>
                      <td style={{...s.td, maxWidth:120, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', color:'var(--muted)', fontSize:'0.8rem'}}>{o.note || '—'}</td>
                      <td style={s.td}>
                        <span style={{...BADGE[o.status], padding:'3px 10px', borderRadius:20, fontSize:'0.72rem', fontWeight:500}}>
                          {o.status?.replace('_',' ')}
                        </span>
                      </td>
                      <td style={{...s.td, color:'var(--muted)', fontSize:'0.8rem'}}>
                        {new Date(o.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}
                      </td>
                      <td style={s.td}>
                        {o.status !== 'COMPLETED' && o.status !== 'CANCELLED' && (
                          <button onClick={() => { setEditId(o.id); setEditStatus(o.status); }}
                            style={{padding:'5px 12px', borderRadius:6, border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', fontSize:'0.78rem', fontWeight:500}}>
                            Update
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
      </div>

      {/* Status Modal */}
      {editId && (
        <div style={s.modalBg} onClick={() => setEditId(null)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.2rem', marginBottom:18 }}>Update Order #{editId}</h3>
            <label style={{ display:'block', fontSize:'0.8rem', fontWeight:500, textTransform:'uppercase', color:'var(--muted)', marginBottom:6 }}>New Status</label>
            <select style={s.input} value={editStatus} onChange={e => setEditStatus(e.target.value)}>
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
            <div style={{ display:'flex', justifyContent:'flex-end', gap:10, marginTop:24 }}>
              <button style={s.btnGhost} onClick={() => setEditId(null)}>Cancel</button>
              <button style={s.btnPrimary} onClick={handleUpdateStatus}>Save</button>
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
  modalBg:    { position:'fixed', inset:0, background:'rgba(0,0,0,0.35)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:200 },
  modal:      { background:'var(--surface)', borderRadius:10, padding:32, width:400, maxWidth:'95vw', boxShadow:'0 8px 40px rgba(0,0,0,0.18)' },
};