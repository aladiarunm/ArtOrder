import { useState } from 'react';

const BADGE = {
  PENDING:     { background:'#fff3cd', color:'#856404' },
  IN_PROGRESS: { background:'#cce5ff', color:'#004085' },
  COMPLETED:   { background:'#d4edda', color:'#155724' },
  CANCELLED:   { background:'#f8d7da', color:'#721c24' },
};

export default function OrderTable({ orders, onStatus, onDelete }) {
  const [editId, setEditId]       = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [deleteId, setDeleteId]   = useState(null);

  function openEdit(id, status) { setEditId(id); setEditStatus(status); }
  function saveEdit() { onStatus(editId, editStatus); setEditId(null); }

  return (
    <>
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' }}>
            <thead>
              <tr>
                {['#','Customer','Address','Image','Status','Date','Actions'].map(h => (
                  <th key={h} style={{ textAlign:'left', padding:'10px 14px', fontSize:'0.75rem', fontWeight:500, letterSpacing:'0.05em', textTransform:'uppercase', color:'var(--muted)', borderBottom:'1.5px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign:'center', padding:48, color:'var(--muted)', fontStyle:'italic' }}>No orders found</td></tr>
              ) : orders.map(o => (
                <tr key={o.id} style={{ borderBottom:'1px solid var(--border)' }}>
                  <td style={{ padding:'12px 14px' }}><strong>#{o.id}</strong></td>
                  <td style={{ padding:'12px 14px' }}>{o.customerName}</td>
                  <td style={{ padding:'12px 14px', maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{o.address}</td>
                  <td style={{ padding:'12px 14px' }}><a href={o.driveLink} target="_blank" rel="noreferrer" style={{ color:'var(--accent)', fontSize:'0.8rem' }}>View ↗</a></td>
                  <td style={{ padding:'12px 14px' }}>
                    <span style={{ ...BADGE[o.status], padding:'3px 10px', borderRadius:20, fontSize:'0.72rem', fontWeight:500 }}>
                      {o.status.replace('_',' ')}
                    </span>
                  </td>
                  <td style={{ padding:'12px 14px', color:'var(--muted)', fontSize:'0.8rem' }}>
                    {new Date(o.createdAt).toLocaleDateString('en-IN',{ day:'2-digit', month:'short', year:'numeric' })}
                  </td>
                  <td style={{ padding:'12px 14px' }}>
                    <div style={{ display:'flex', gap:6 }}>
                      <button onClick={() => openEdit(o.id, o.status)} style={btnStyle}>Status</button>
                      <button onClick={() => setDeleteId(o.id)} style={{ ...btnStyle, borderColor:'#f5c6c6', color:'var(--red)' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status Modal */}
      {editId && (
        <Modal title={`Update Order #${editId}`} onClose={() => setEditId(null)}>
          <label style={labelStyle}>New Status</label>
          <select value={editStatus} onChange={e => setEditStatus(e.target.value)} style={inputStyle}>
            {['PENDING','IN_PROGRESS','COMPLETED','CANCELLED'].map(s => <option key={s}>{s}</option>)}
          </select>
          <div style={{ display:'flex', justifyContent:'flex-end', gap:10, marginTop:24 }}>
            <button style={btnStyle} onClick={() => setEditId(null)}>Cancel</button>
            <button style={btnPrimary} onClick={saveEdit}>Save</button>
          </div>
        </Modal>
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <Modal title="Delete Order" onClose={() => setDeleteId(null)}>
          <p style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Are you sure you want to delete order <strong>#{deleteId}</strong>? This cannot be undone.</p>
          <div style={{ display:'flex', justifyContent:'flex-end', gap:10, marginTop:24 }}>
            <button style={btnStyle} onClick={() => setDeleteId(null)}>Cancel</button>
            <button style={{ ...btnStyle, borderColor:'#f5c6c6', color:'var(--red)' }} onClick={() => { onDelete(deleteId); setDeleteId(null); }}>Delete</button>
          </div>
        </Modal>
      )}
    </>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.35)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:200 }} onClick={onClose}>
      <div style={{ background:'var(--surface)', borderRadius:10, padding:32, width:420, maxWidth:'95vw', boxShadow:'0 8px 40px rgba(0,0,0,0.18)' }} onClick={e => e.stopPropagation()}>
        <h3 style={{ fontFamily:'DM Serif Display,serif', fontSize:'1.2rem', marginBottom:18 }}>{title}</h3>
        {children}
      </div>
    </div>
  );
}

const btnStyle   = { padding:'6px 14px', borderRadius:7, border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', fontFamily:'DM Sans,sans-serif', fontWeight:500, fontSize:'0.78rem' };
const btnPrimary = { padding:'6px 14px', borderRadius:7, border:'none', background:'var(--accent)', color:'#fff', cursor:'pointer', fontFamily:'DM Sans,sans-serif', fontWeight:500, fontSize:'0.78rem' };
const labelStyle = { display:'block', fontSize:'0.8rem', fontWeight:500, letterSpacing:'0.04em', textTransform:'uppercase', color:'var(--muted)', marginBottom:6 };
const inputStyle = { width:'100%', fontFamily:'DM Sans,sans-serif', fontSize:'0.9rem', padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:7, background:'var(--bg)', outline:'none' };