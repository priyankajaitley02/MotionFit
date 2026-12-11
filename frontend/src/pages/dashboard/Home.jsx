import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, ClipboardCheck, MoveUpRight, Play, TrendingUp } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatSessionStatus, regionName } from '../../data/exercises';

export default function Home() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  useEffect(() => { api.get('/assessments').then(({ data }) => setSessions(data)).catch(() => setSessions([])); }, []);

  const cards = [
    { label: 'Movement sessions', value: sessions.length, Icon: ClipboardCheck },
    { label: 'Completed sessions', value: sessions.filter((session) => session.status === 'Completed (workflow only)').length, Icon: MoveUpRight },
    { label: 'Body regions', value: 6, Icon: TrendingUp },
    { label: 'Latest session', value: sessions[0] ? new Date(sessions[0].sessionDate).toLocaleDateString() : 'None yet', Icon: CalendarClock }
  ];

  return (
    <div>
      <section className="welcome-panel">
        <div>
          <span className="eyebrow">Today, {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          <h1>Welcome back, {user?.fullName?.split(' ')[0]}</h1>
          <p>Explore guided movement sessions and keep a record of your activity.</p>
        </div>
        <Link className="primary-button" to="/exercises"><Play size={17} /> Start a session</Link>
      </section>
      <div className="overview-grid">{cards.map(({ label, value, Icon }) => <article className="stat-card" key={label}><div className="stat-icon"><Icon size={20} /></div><div><small>{label}</small><strong>{value}</strong></div></article>)}</div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><span className="eyebrow">Quick links</span><h2>Your movement workspace</h2></div></div>
          <div className="quick-actions">
            <Link to="/exercises"><Play /><div><strong>Start a movement session</strong><span>Choose a body region to explore</span></div><ArrowRight /></Link>
            <Link to="/exercises"><ClipboardCheck /><div><strong>Movement library</strong><span>Explore all six body regions</span></div><ArrowRight /></Link>
            <Link to="/progress"><TrendingUp /><div><strong>View progress</strong><span>Review saved session activity</span></div><ArrowRight /></Link>
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><span className="eyebrow">Recent activity</span><h2>Movement sessions</h2></div><Link className="text-link" to="/history">View history</Link></div>
          {sessions.length ? (
            <div className="activity-list">{sessions.slice(0, 5).map((session) => (
              <Link className="activity-row" key={session._id} to={`/movement-session-summary/${session._id}`}>
                <div className="activity-dot" />
                <div><strong>{session.movementName}</strong><span>{regionName(session.bodyRegion)} · {new Date(session.sessionDate).toLocaleDateString()}</span></div>
                <span className="status">{formatSessionStatus(session.status)}</span>
              </Link>
            ))}</div>
          ) : (
            <div className="empty-state"><ClipboardCheck /><h3>No sessions yet</h3><p>Your saved movement sessions will appear here.</p><Link className="text-link" to="/exercises">Explore body regions <ArrowRight size={16} /></Link></div>
          )}
        </section>
      </div>
    </div>
  );
}
