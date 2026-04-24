export default function Toast({ msg, type }) {
  if (!msg) return null;
  return (
    <div style={{
      position:'fixed', bottom:28, right:28,
      padding:'12px 20px', borderRadius:8,
      background: type === 'success' ? 'var(--green)' : 'var(--red)',
      color:'#fff', fontSize:'0.875rem', fontWeight:500,
      boxShadow:'0 4px 20px rgba(0,0,0,0.12)', zIndex:999, maxWidth:320
    }}>
      {msg}
    </div>
  );
}