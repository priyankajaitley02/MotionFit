import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, ShieldCheck, Timer } from 'lucide-react';
import api from '../../services/api';
import { regionName } from '../../data/exercises';

export default function ExerciseDetail() {
  const { region, exerciseId } = useParams();
  const [exercise, setExercise] = useState(null);
  useEffect(() => {
    api.get(`/exercises/${region}-${exerciseId}`).then(({ data }) => setExercise(data)).catch(() => setExercise(null));
  }, [region, exerciseId]);

  if (!exercise) return <div className="state-card"><h2>Loading exercise protocol...</h2></div>;
  return (
    <div>
      <Link className="back-link" to={`/exercises/${region}`}><ArrowLeft size={16} /> {regionName(region)}</Link>
      <div className="exercise-detail-head">
        <div><span className="eyebrow">{regionName(region)}</span><h1>{exercise.name}</h1><p>{exercise.purpose}</p></div>
        <Link className="primary-button" to={`/assessment/${exercise._id}`}>Start assessment</Link>
      </div>
      <div className="detail-layout">
        <div className="detail-main">
          <section className="detail-section"><h2>Starting position</h2><p>{exercise.startingPosition}</p></section>
          <section className="detail-section"><h2>Movement instructions</h2><ol>{exercise.instructions.map((item) => <li key={item}>{item}</li>)}</ol></section>
        </div>
        <aside className="detail-aside">
          <div className="detail-info"><Timer /><div><small>Expected duration</small><strong>{exercise.estimatedDurationMinutes} minutes</strong></div></div>
          <div className="detail-info"><MapPin /><div><small>Sensor placement</small>{exercise.sensorPlacement.map((item) => <p key={item}>{item}</p>)}</div></div>
          <div className="detail-info safety"><ShieldCheck /><div><small>Safety precautions</small>{exercise.safetyInformation.map((item) => <p key={item}>{item}</p>)}</div></div>
        </aside>
      </div>
    </div>
  );
}
