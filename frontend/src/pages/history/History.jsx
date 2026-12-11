import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import api from '../../services/api';
import { formatSessionStatus, regionName, regions } from '../../data/exercises';

export default function History() {
  const [assessments, setAssessments] = useState([]);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (region) params.region = region;
    api.get('/assessments', { params }).then(({ data }) => setAssessments(data)).catch(() => setAssessments([]));
  }, [search, region]);
  return (
    <div>
      <div className="page-heading"><div><span className="eyebrow">Saved records</span><h1>Movement History</h1><p>Review your saved movement sessions.</p></div></div>
      <div className="filter-bar"><div className="search-field"><Search /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search movement" /></div><select value={region} onChange={(e) => setRegion(e.target.value)}><option value="">All body regions</option>{regions.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></div>
      {assessments.length ? <div className="history-table"><div className="history-header"><span>Date</span><span>Movement</span><span>Region</span><span>Duration</span><span>Status</span><span></span></div>{assessments.map((item) => <div className="history-row" key={item._id}><span>{new Date(item.sessionDate).toLocaleDateString()}</span><strong>{item.movementName}</strong><span>{regionName(item.bodyRegion)}</span><span>{item.sessionDurationSeconds ? `${item.sessionDurationSeconds}s` : '—'}</span><span className="status">{formatSessionStatus(item.status)}</span><Link to={`/movement-session-summary/${item._id}`} aria-label={`View ${item.movementName}`}><ArrowRight /></Link></div>)}</div> : <div className="state-card"><h2>No movement sessions found</h2><p>Saved sessions matching your filters will appear here.</p></div>}
    </div>
  );
}
