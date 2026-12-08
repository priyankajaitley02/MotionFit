import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ClipboardCheck } from 'lucide-react';
import api from '../../services/api';
import { regionName, exerciseSlug } from '../../data/exercises';

export default function RegionExercises() {
  const { region } = useParams();
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get(`/exercises/region/${region}`).then(({ data }) => setExercises(data)).finally(() => setLoading(false));
  }, [region]);

  return (
    <div>
      <Link className="back-link" to="/exercises"><ArrowLeft size={16} /> My Exercises</Link>
      <div className="page-heading"><div><span className="eyebrow">{regionName(region)}</span><h1>{regionName(region)} exercises</h1><p>Review a protocol before starting an assessment.</p></div></div>
      {loading ? <div className="state-card">Loading protocols...</div> : (
        <div className="exercise-list">
          {exercises.map((exercise) => (
            <Link className="exercise-row" key={exercise._id} to={`/exercises/${region}/${exerciseSlug(exercise.name)}`}>
              <div className="exercise-icon"><ClipboardCheck /></div>
              <div><h2>{exercise.name}</h2><p>{exercise.description}</p></div>
              <span className="exercise-duration">{exercise.estimatedDurationMinutes} min</span><ArrowRight />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
