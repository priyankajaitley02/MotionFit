import { Link } from 'react-router-dom';
import { ArrowUpRight, Activity } from 'lucide-react';
import { regions } from '../../data/exercises';

export default function ExerciseLibrary() {
  return (
    <div>
      <div className="page-heading"><div><span className="eyebrow">Exercise library</span><h1>My Exercises</h1><p>Choose a body region to review a movement protocol.</p></div></div>
      <div className="region-grid">
        {regions.map((region, index) => (
          <article className="region-card" key={region.id}>
            <div className={`anatomy-art anatomy-${region.id}`}><div className="anatomy-ring"></div><Activity size={34} /></div>
            <div className="region-card-body"><span className="region-number">0{index + 1}</span><h2>{region.name}</h2><p>{region.description}</p><div className="protocol-count">{region.protocols.length} available protocols</div><Link className="text-link" to={`/exercises/${region.id}`}>Explore exercises <ArrowUpRight size={17} /></Link></div>
          </article>
        ))}
      </div>
    </div>
  );
}
