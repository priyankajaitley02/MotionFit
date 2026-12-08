import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../services/api';
import { regionName } from '../../data/exercises';

export default function AssessmentSummary() {
  const { sessionId } = useParams();
  const [assessment, setAssessment] = useState(null);
  useEffect(() => { api.get(`/assessments/${sessionId}`).then(({ data }) => setAssessment(data)).catch(() => setAssessment(null)); }, [sessionId]);
  if (!assessment) return <div className="state-card">Loading assessment summary...</div>;
  const measurements = assessment.measurements || {};
  const fields = [
    ['Maximum ROM', measurements.maximumRom], ['Minimum ROM', measurements.minimumRom],
    ['Total repetitions', measurements.totalRepetitions], ['Completed repetitions', measurements.completedRepetitions],
    ['Incomplete repetitions', measurements.incompleteRepetitions], ['Incorrect-direction repetitions', measurements.incorrectDirectionRepetitions],
    ['Irregular repetitions', measurements.irregularRepetitions], ['Movement consistency', measurements.movementConsistency]
  ];
  return (
    <div>
      <Link className="back-link" to="/history"><ArrowLeft size={16} /> Assessment history</Link>
      <div className="page-heading"><div><span className="eyebrow">Assessment summary</span><h1>{assessment.movementName}</h1><p>{regionName(assessment.bodyRegion)} · {new Date(assessment.sessionDate).toLocaleString()}</p></div><span className="status prominent">{assessment.status}</span></div>
      <div className="summary-meta"><div><small>Assessment ID</small><strong>{assessment._id}</strong></div><div><small>Session duration</small><strong>{assessment.sessionDurationSeconds ? `${assessment.sessionDurationSeconds} seconds` : 'Not available yet'}</strong></div><div><small>Session date</small><strong>{new Date(assessment.sessionDate).toLocaleDateString()}</strong></div></div>
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">Future measurement data</span><h2>Movement analysis</h2></div></div><div className="measurement-grid">{fields.map(([label, value]) => <div className="measurement-card" key={label}><small>{label}</small><strong>{value ?? 'Not available yet'}</strong></div>)}</div><div className="analysis-empty">Graphical movement analysis will appear when compatible hardware and measurement data are available.</div></section>
    </div>
  );
}
