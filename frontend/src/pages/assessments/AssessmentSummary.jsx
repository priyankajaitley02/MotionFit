import { useEffect, useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import MovementChart from '../../components/common/MovementChart';
import api from '../../services/api';
import { formatSessionStatus, regionName } from '../../data/exercises';

const measurementFields = [
  ['Joint angle', 'jointAngle', '°'],
  ['Maximum range of motion', 'maximumRom', '°'],
  ['Minimum range of motion', 'minimumRom', '°'],
  ['Total repetitions', 'totalRepetitions', ''],
  ['Completed repetitions', 'completedRepetitions', ''],
  ['Incomplete repetitions', 'incompleteRepetitions', ''],
  ['Incorrect-direction repetitions', 'incorrectDirectionRepetitions', ''],
  ['Irregular repetitions', 'irregularRepetitions', ''],
  ['Movement consistency', 'movementConsistency', '']
];

export default function AssessmentSummary() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    api.get(`/assessments/${sessionId}`)
      .then(({ data }) => { if (active) setSession(data); })
      .catch(() => { if (active) setLoadError('This movement session could not be loaded.'); });
    return () => { active = false; };
  }, [sessionId]);

  if (loadError) return <div className="state-card"><h2>Session unavailable</h2><p>{loadError}</p><Link className="text-link" to="/history">Back to movement history</Link></div>;
  if (!session) return <div className="state-card">Loading session summary...</div>;

  const measurements = session.measurements || {};
  const duration = session.sessionDurationSeconds;

  return (
    <div className="session-summary">
      <Link className="back-link" to="/history"><ArrowLeft size={16} /> Movement history</Link>
      <div className="page-heading summary-heading">
        <div><span className="eyebrow">Session summary</span><h1>{session.movementName}</h1><p>{regionName(session.bodyRegion)} · {new Date(session.sessionDate).toLocaleString()}</p></div>
        <span className="session-state">{formatSessionStatus(session.status)}</span>
      </div>
      <div className="summary-meta">
        <div><small>Session reference</small><strong>{session._id}</strong></div>
        <div><small>Duration</small><strong>{duration ? `${duration} seconds` : 'Not recorded'}</strong></div>
        <div><small>Session date</small><strong>{new Date(session.sessionDate).toLocaleDateString()}</strong></div>
      </div>

      <section className="summary-section">
        <div className="section-title"><div><span className="eyebrow">Recorded values</span><h2>Movement data</h2></div></div>
        <div className="measurement-grid">{measurementFields.map(([label, key, suffix]) => {
          const value = measurements[key];
          return <div className="measurement-card" key={key}><small>{label}</small><strong>{value == null ? 'Not recorded' : `${value}${suffix}`}</strong></div>;
        })}</div>
      </section>

      <section className="summary-section">
        <div className="section-title"><div><span className="eyebrow">Visualization</span><h2>Movement graphs</h2></div></div>
        <div className="movement-chart-grid">
          <MovementChart title="Joint angle over time" description="Joint position throughout the session" unit="degrees" />
          <MovementChart title="Range of motion by repetition" description="Movement range for each repetition" unit="degrees" />
          <MovementChart title="Left / right comparison" description="Compare sides when paired data is available" unit="degrees" series={[{ key: 'left', name: 'Left', color: '#147d82' }, { key: 'right', name: 'Right', color: '#e3a459' }]} />
          <MovementChart title="IMU sensor readings" description="Accelerometer and gyroscope signals" unit="sensor units" series={[{ key: 'accelerometer', name: 'Accelerometer', color: '#147d82' }, { key: 'gyroscope', name: 'Gyroscope', color: '#e3a459' }]} />
        </div>
      </section>

      <section className="ai-observation panel">
        <div className="ai-icon"><Sparkles size={19} /></div>
        <div><span className="eyebrow">Movement observations</span><h2>AI analysis</h2><p>AI analysis not connected yet. No movement predictions or recommendations are available.</p></div>
        <span className="integration-label">Future integration</span>
      </section>
    </div>
  );
}
