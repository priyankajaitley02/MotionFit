import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnatomyIllustration from '../../components/common/AnatomyIllustration';
import { regions } from '../../data/exercises';

export default function ExerciseLibrary() {
  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Movement library</span>
          <h1>Choose a body region</h1>
          <p>Explore a guided movement session for an area of your body.</p>
        </div>
      </div>
      <div className="region-grid">
        {regions.map((region) => (
          <article className="region-card" key={region.id}>
            <AnatomyIllustration region={region.id} className="region-art" />
            <div className="region-card-body">
              <h2>{region.name}</h2>
              <p>{region.description}</p>
              <Link className="region-action" to={`/exercises/${region.id}`}>
                Explore <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
