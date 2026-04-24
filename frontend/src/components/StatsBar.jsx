export default function StatsBar({ orders }) {
  const stats = [
    { label: 'Total',       val: orders.length },
    { label: 'Pending',     val: orders.filter(o => o.status === 'PENDING').length },
    { label: 'In Progress', val: orders.filter(o => o.status === 'IN_PROGRESS').length },
    { label: 'Completed',   val: orders.filter(o => o.status === 'COMPLETED').length },
  ];
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:28 }}>
      {stats.map(s => (
        <div key={s.label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:20, textAlign:'center' }}>
          <div style={{ fontFamily:'DM Serif Display,serif', fontSize:'2rem', color:'var(--accent)' }}>{s.val}</div>
          <div style={{ fontSize:'0.75rem', color:'var(--muted)', marginTop:2 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}