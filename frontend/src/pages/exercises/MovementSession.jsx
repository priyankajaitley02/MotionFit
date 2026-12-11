import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, Check, MoveUpRight, Play, Radio, Sparkles } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AnatomyIllustration from '../../components/common/AnatomyIllustration';
import MovementChart from '../../components/common/MovementChart';
import api from '../../services/api';
import { formatSessionStatus, regionDetails, regionName } from '../../data/exercises';

const movementCharts = [
  { title: 'Joint angle over time', description: 'Joint position throughout the session', unit: 'degrees' },
  { title: 'Range of motion by repetition', description: 'Movement range for each repetition', unit: 'degrees' },
  { title: 'Left / right comparison', description: 'Compare sides when paired data is available', unit: 'degrees', series: [{ key: 'left', name: 'Left', color: '#147d82' }, { key: 'right', name: 'Right', color: '#e3a459' }] },
  { title: 'IMU sensor readings', description: 'Accelerometer and gyroscope signals', unit: 'sensor units', series: [{ key: 'accelerometer', name: 'Accelerometer', color: '#147d82' }, { key: 'gyroscope', name: 'Gyroscope', color: '#e3a459' }] }
];

const formatDuration = (value) => {
  const minutes = Math.floor(value / 60).toString().padStart(2, '0');
  const seconds = (value % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
};

function measured(value, suffix = '') {
  return value === null || value === undefined ? 'Waiting for data' : `${value}${suffix}`;
}

export default function MovementSession() {
  const params = useParams();
  return <MovementSessionContent key={`${params.region || ''}:${params.exerciseId || ''}`} />;
}

function MovementSessionContent() {
  const { region, exerciseId } = useParams();
  const navigate = useNavigate();
  const [loadedExercise, setLoadedExercise] = useState({ slug: '', exercise: null, error: '' });
  const [session, setSession] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [saving, setSaving] = useState(false);
  const [sessionError, setSessionError] = useState('');
  const startedAt = useRef(null);
  const regionInfo = regionDetails(region);
  const slug = exerciseId
    ? (region ? `${region}-${exerciseId}` : exerciseId)
    : regionInfo?.movementSlug;

  useEffect(() => {
    let active = true;
    if (!slug) return () => { active = false; };

    const request = region
      ? api.get(`/exercises/region/${region}`).then(({ data }) => {
        const selected = data.find((item) => item.slug === slug);
        if (!selected) throw new Error('Movement not found');
        return { data: selected };
      })
      : api.get(`/exercises/${slug}`);

    request
      .then(({ data }) => { if (active) setLoadedExercise({ slug, exercise: data, error: '' }); })
      .catch(() => { if (active) setLoadedExercise({ slug, exercise: null, error: 'We could not load this movement. Please try again.' }); });

    return () => { active = false; };
  }, [slug, region]);

  useEffect(() => {
    if (!session || session.status !== 'In Progress') return undefined;
    const timer = setInterval(() => {
      setSeconds(Math.floor((Date.now() - startedAt.current) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [session]);

  const startSession = async () => {
    setSaving(true);
    setSessionError('');
    try {
      const { data } = await api.post('/assessments', {
        exercise: exercise._id,
        bodyRegion: exercise.bodyRegion,
        movementName: exercise.name,
        status: 'In Progress'
      });
      startedAt.current = Date.now();
      setSeconds(0);
      setSession(data);
    } catch (error) {
      setSessionError(error.response?.data?.message || 'Unable to start this session. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const endSession = async () => {
    if (!session) return;
    const duration = Math.floor((Date.now() - startedAt.current) / 1000);
    setSaving(true);
    setSessionError('');
    try {
      const { data } = await api.patch(`/assessments/${session._id}`, {
        sessionDurationSeconds: duration,
        status: 'Completed (workflow only)'
      });
      setSeconds(duration);
      setSession(data);
    } catch (error) {
      setSessionError(error.response?.data?.message || 'Unable to save this session. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const requestMatches = loadedExercise.slug === slug;
  const exercise = requestMatches ? loadedExercise.exercise : null;
  const loadError = !slug ? 'This body region is not available.' : requestMatches ? loadedExercise.error : '';

  if (!exercise && !loadError) {
    return <div className="state-card">Loading movement session...</div>;
  }
  if (loadError) {
    return <div className="state-card"><h2>Movement unavailable</h2><p>{loadError}</p><Link className="text-link" to="/exercises">Back to movement library</Link></div>;
  }

  const measurements = session?.measurements || {};
  const complete = session?.status === 'Completed (workflow only)';
  const stats = [
    { label: 'Joint angle', value: measured(measurements.jointAngle, '°') },
    { label: 'Range of motion', value: measurements.maximumRom != null && measurements.minimumRom != null ? `${measurements.maximumRom - measurements.minimumRom}°` : 'Waiting for data' },
    { label: 'Repetitions', value: measured(measurements.completedRepetitions) },
    { label: 'Session duration', value: session ? formatDuration(complete ? session.sessionDurationSeconds : seconds) : '—' },
    { label: 'Movement consistency', value: measured(measurements.movementConsistency) }
  ];

  return (
    <div className="movement-session">
      <Link className="back-link" to="/exercises"><ArrowLeft size={16} /> Movement library</Link>
      <header className="movement-session-heading">
        <div>
          <span className="eyebrow">{regionName(exercise.bodyRegion)} movement</span>
          <h1>{exercise.name}</h1>
          <p>{exercise.purpose}</p>
        </div>
        {session && <span className={`session-state ${complete ? 'session-state-complete' : ''}`}>{complete ? <Check size={15} /> : <span className="live-dot" />}{formatSessionStatus(session.status)}</span>}
      </header>

      <section className="movement-intro panel">
        <AnatomyIllustration region={exercise.bodyRegion} className="movement-intro-art" />
        <div className="movement-intro-copy">
          <span className="eyebrow">Movement guide</span>
          <h2>{exercise.name}</h2>
          <p>{regionInfo?.description || `A guided ${exercise.name.toLowerCase()} movement.`}</p>
          <div className="joint-information"><MoveUpRight size={18} /><div><strong>{regionInfo?.joint || regionName(exercise.bodyRegion)}</strong><span>{regionInfo?.jointDescription || 'Movement of this body region'}</span></div></div>
          <div className="movement-instructions">
            <h3>How to move</h3>
            <ol>{exercise.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ol>
          </div>
          {!session && <button className="primary-button" onClick={startSession} disabled={saving}><Play size={16} />{saving ? 'Starting...' : 'Start Session'}</button>}
          {session && !complete && <button className="danger-button" onClick={endSession} disabled={saving}>{saving ? 'Saving...' : 'End Session'}</button>}
          {complete && <button className="primary-button" onClick={() => navigate(`/movement-session-summary/${session._id}`)}>View Session Summary</button>}
          {sessionError && <p className="form-error" role="alert">{sessionError}</p>}
        </div>
      </section>

      <section className="monitoring-section">
        <div className="section-title"><div><span className="eyebrow">Live movement view</span><h2>Movement monitoring</h2></div><span className="connection-pill"><span className="connection-indicator" />Waiting for sensor connection</span></div>
        <div className="monitoring-grid">
          <div className="camera-panel">
            <div className="camera-frame">
              <AnatomyIllustration region={exercise.bodyRegion} className="camera-illustration" />
              <div className="camera-placeholder"><div className="camera-symbol"><Camera /></div><strong>Camera integration coming soon</strong><span>Camera-based movement tracking is not connected.</span></div>
              <span className="camera-corner camera-corner-top" /><span className="camera-corner camera-corner-bottom" />
            </div>
            <div className="camera-caption"><span><Camera size={15} /> Camera view</span><span>Not connected</span></div>
          </div>
          <div className="sensor-panel panel">
            <div className="panel-heading"><div><h2>Sensor connection</h2><p>IMU data status</p></div><Radio size={19} /></div>
            <div className="sensor-status"><span className="connection-indicator" /><div><strong>Waiting for sensor connection</strong><small>Sensor readings will appear when hardware is connected.</small></div></div>
            <div className="sensor-table">
              <div className="sensor-table-row sensor-table-head"><span>Sensor</span><span>Signal</span><span>Reading</span></div>
              <div className="sensor-table-row"><span>Sensor signal</span><span>Waiting</span><span>—</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="data-section">
        <div className="section-title"><div><span className="eyebrow">Session data</span><h2>Movement measurements</h2></div><span className="data-note">Actual readings only</span></div>
        <div className="movement-metrics">
          {stats.map((item) => <article className="metric-card" key={item.label}><small>{item.label}</small><strong>{item.value}</strong></article>)}
        </div>
        <div className="movement-chart-grid">
          {movementCharts.map((chart) => <MovementChart key={chart.title} {...chart} />)}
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
