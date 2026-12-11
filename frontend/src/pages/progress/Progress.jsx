import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { ClipboardCheck } from 'lucide-react';
import api from '../../services/api';
import { regionName } from '../../data/exercises';

export default function Progress() {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/progress/overview').then(({ data }) => setData(data)).catch(() => setData(null)); }, []);
  if (!data) return <div className="state-card">Loading progress...</div>;
  return (
    <div>
      <div className="page-heading"><div><span className="eyebrow">Activity overview</span><h1>My Progress</h1><p>Track movement sessions and saved activity.</p></div></div>
      <div className="overview-grid progress-stats"><article className="stat-card"><div className="stat-icon"><ClipboardCheck /></div><div><small>Total sessions</small><strong>{data.totalSessions}</strong></div></article><article className="stat-card"><div className="stat-icon"><ClipboardCheck /></div><div><small>Exercises performed</small><strong>{data.uniqueExercises}</strong></div></article><article className="stat-card"><div className="stat-icon"><ClipboardCheck /></div><div><small>Completed workflows</small><strong>{data.completedWorkflowSessions}</strong></div></article></div>
      {data.totalSessions === 0 ? <div className="state-card empty-progress"><ClipboardCheck /><h2>Your progress starts with your first movement session</h2><p>No movement activity has been saved yet.</p><Link className="primary-button" to="/exercises">Explore body regions</Link></div> : (
        <div className="chart-grid"><section className="panel"><div className="panel-heading"><h2>Body-region activity</h2></div><div className="chart-box"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.regionActivity}><XAxis dataKey="region" tickFormatter={(value) => regionName(value)} /><YAxis allowDecimals={false} /><Tooltip labelFormatter={(value) => regionName(value)} /><Bar dataKey="count" fill="#147d82" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></section><section className="panel"><div className="panel-heading"><h2>Movement session frequency</h2></div><div className="chart-box"><ResponsiveContainer width="100%" height="100%"><LineChart data={data.frequency}><CartesianGrid stroke="#edf1f3" /><XAxis dataKey="date" /><YAxis allowDecimals={false} /><Tooltip /><Line type="monotone" dataKey="count" stroke="#147d82" strokeWidth={2} /></LineChart></ResponsiveContainer></div></section></div>
      )}
    </div>
  );
}
