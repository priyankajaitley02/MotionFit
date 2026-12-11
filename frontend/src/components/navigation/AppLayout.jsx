import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity, CalendarClock, Dumbbell, Home, LogOut, Menu,
  Settings, Stethoscope, TrendingUp, UserRound, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const items = [
  { to: '/home', label: 'Overview', Icon: Home },
  { to: '/exercises', label: 'Movement Library', Icon: Dumbbell },
  { to: '/progress', label: 'Progress', Icon: TrendingUp },
  { to: '/consult-doctor', label: 'Consult a Doctor', Icon: Stethoscope },
  { to: '/history', label: 'Movement History', Icon: CalendarClock },
  { to: '/profile', label: 'My Profile', Icon: UserRound },
  { to: '/settings', label: 'Settings', Icon: Settings }
];

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Activity size={21} /></div>
          <div><strong>MOTIONFIT</strong><small>MOVE BETTER</small></div>
          <button className="sidebar-close" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav className="nav-list">
          {items.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon size={19} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="nav-item logout-item" onClick={handleLogout}>
          <LogOut size={19} /><span>Logout</span>
        </button>
      </aside>
      {open && <button className="sidebar-backdrop" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <main className="main-area">
        <header className="topbar">
          <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <div className="topbar-title">Movement Analysis Platform</div>
          <div className="profile-chip">
            <div className="avatar">{user?.fullName?.charAt(0) || 'U'}</div>
            <div><strong>{user?.fullName}</strong><small>User</small></div>
          </div>
        </header>
        <div className="page-content"><Outlet /></div>
      </main>
    </div>
  );
}

