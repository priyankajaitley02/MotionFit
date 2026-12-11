import { Languages, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DoctorProfileCard({ doctor }) {
  return (
    <article className="doctor-card">
      <div className="doctor-card-photo">
        <img src={doctor.photoUrl} alt={`Demo portrait for ${doctor.name}`} loading="lazy" referrerPolicy="no-referrer" />
        <span className="demo-profile-badge">Demo · Not verified</span>
      </div>
      <div className="doctor-card-content">
        <div className="doctor-specialization"><Stethoscope size={15} />{doctor.specialization}</div>
        <h2>{doctor.name}</h2>
        <p className="doctor-qualification">{doctor.qualifications}</p>
        <div className="doctor-quick-facts">
          <span>{doctor.experienceYears} years' experience</span>
          <span><Languages size={14} />{doctor.languages.join(', ')}</span>
        </div>
        <p className="doctor-description">{doctor.description}</p>
        <p className="doctor-fee">{doctor.consultationFee == null ? 'Consultation fee not specified' : `Consultation fee: ${doctor.consultationFee}`}</p>
        <div className="doctor-card-actions">
          <Link className="secondary-button" to={`/consult-doctor/${doctor.id}`}>View Profile</Link>
          <Link className="primary-button" to={`/consult-doctor/${doctor.id}/request`}>Request Consultation</Link>
        </div>
      </div>
    </article>
  );
}
