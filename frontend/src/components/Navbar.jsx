import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logoutUser();
    navigate('/login');
  }

  const roleColor = {
    CUSTOMER: '#2d6a4f',
    ARTIST:   '#c8602a',
    ADMIN:    '#8b5cf6',
  };

  return (
    <header style={s.header}>
      <div style={s.logo}>🎨 Art<span style={{color:'var(--accent)'}}>Order</span></div>
      <div style={s.right}>
        <span style={{...s.badge, background: roleColor[user?.role] + '22', color: roleColor[user?.role]}}>
          {user?.role}
        </span>
        <span style={s.name}>{user?.name}</span>
        <button style={s.logout} onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}

const s = {
  header:  { background:'var(--surface)', borderBottom:'1px solid var(--border)', padding:'0 40px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:100 },
  logo:    { fontFamily:'DM Serif Display,serif', fontSize:'1.4rem' },
  right:   { display:'flex', alignItems:'center', gap:12 },
  badge:   { padding:'3px 10px', borderRadius:20, fontSize:'0.75rem', fontWeight:600 },
  name:    { fontSize:'0.875rem', color:'var(--muted)' },
  logout:  { padding:'7px 16px', borderRadius:7, border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', fontSize:'0.875rem', fontWeight:500 },
};