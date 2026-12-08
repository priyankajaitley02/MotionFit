import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, ClipboardCheck, Layers3, Play, TrendingUp } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { regionName } from '../../data/exercises';

export default function Home() {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);
  useEffect(() => { api.get('/assessments').then(({ data }) => setAssessments(data)).catch(() => setAssessments([])); }, []);

  const cards = [
    { label: 'Total assessments', value: assessments.length, Icon: ClipboardCheck },
    { label: 'Completed exercises', value: assessments.filter((a) => a.status === 'Completed (workflow only)').length, Icon: Layers3 },
    { label: 'Exercise categories', value: 6, Icon: ActivityIcon },
    { label: 'Last assessment', value: assessments[0] ? new Date(assessments[0].sessionDate).toLocaleDateString() : 'None yet', Icon: CalendarClock }
  ];

  return (
    <div>
      <section className="welcome-panel"><div><span className="eyebrow">Today, {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span><h1>Welcome back, {user?.fullName?.split(' ')[0]}</h1><p>MOTIONFIT helps you follow structured movement assessments and track completed activity.</p></div><Link className="primary-button" to="/exercises"><Play size={17} /> Start assessment</Link></section>
      <div className="overview-grid">{cards.map(({ label, value, Icon }) => <article className="stat-card" key={label}><div className="stat-icon"><Icon size={20} /></div><div><small>{label}</small><strong>{value}</strong></div></article>)}</div>
      <div className="dashboard-grid">
        <section className="panel"><div className="panel-heading"><div><span className="eyebrow">Quick actions</span><h2>Continue your care plan</h2></div></div><div className="quick-actions"><Link to="/exercises"><Play /> <div><strong>Start an assessment</strong><span>Choose a movement protocol</span></div><ArrowRight /></Link><Link to="/exercises"><ClipboardCheck /> <div><strong>Explore exercises</strong><span>Browse body regions</span></div><ArrowRight /></Link><Link to="/progress"><TrendingUp /> <div><strong>View progress</strong><span>Review completed activity</span></div><ArrowRight /></Link></div></section>
        <section className="panel"><div className="panel-heading"><div><span className="eyebrow">Recent activity</span><h2>Assessment sessions</h2></div><Link className="text-link" to="/history">View all</Link></div>{assessments.length ? <div className="activity-list">{assessments.slice(0, 5).map((item) => <Link className="activity-row" key={item._id} to={`/assessment-summary/${item._id}`}><div className="activity-dot"></div><div><strong>{item.movementName}</strong><span>{regionName(item.bodyRegion)} · {new Date(item.sessionDate).toLocaleDateString()}</span></div><span className="status">{item.status}</span></Link>)}</div> : <div className="empty-state"><ClipboardCheck /><h3>No assessments yet</h3><p>Start your first guided assessment to begin your activity history.</p><Link className="text-link" to="/exercises">Explore exercises <ArrowRight size={16} /></Link></div>}</section>
      </div>
    </div>
  );
}

function ActivityIcon({ size }) { return <Layers3 size={size} />; }
