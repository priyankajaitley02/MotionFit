import { useEffect, useState } from 'react';
import { ArrowLeft, Languages, Stethoscope } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import api from '../../services/api';

export default function DoctorProfile() {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.get('/consultations/doctors')
      .then(({ data }) => {
        if (!active) return;
        const selected = data.find((item) => item.id === doctorId);
        if (selected) setDoctor(selected);
        else setError('This demo profile could not be found.');
      })
      .catch(() => { if (active) setError('Doctor profiles are unavailable right now.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [doctorId]);

  if (loading) return <div className="state-card">Loading doctor profile...</div>;
  if (error || !doctor) return <div className="state-card"><h2>Profile unavailable</h2><p>{error}</p><Link className="text-link" to="/consult-doctor">Back to doctor directory</Link></div>;

  return (
    <div className="consultation-page doctor-profile-page">
      <Link className="back-link" to="/consult-doctor"><ArrowLeft size={16} /> Doctor directory</Link>
      <div className="doctor-profile-layout panel">
        <div className="doctor-profile-photo">
          <img src={doctor.photoUrl} alt={`Demo portrait for ${doctor.name}`} referrerPolicy="no-referrer" />
          <span className="demo-profile-badge">Demo · Not verified</span>
        </div>
        <div className="doctor-profile-details">
          <span className="eyebrow">Sample specialist profile</span>
          <h1>{doctor.name}</h1>
          <div className="doctor-specialization doctor-profile-specialty"><Stethoscope size={16} />{doctor.specialization}</div>
          <p className="doctor-profile-description">{doctor.description}</p>
          <dl className="doctor-facts">
            <div><dt>Qualifications</dt><dd>{doctor.qualifications}</dd></div>
            <div><dt>Experience</dt><dd>{doctor.experienceYears} years</dd></div>
            <div><dt>Languages</dt><dd><Languages size={14} /> {doctor.languages.join(', ')}</dd></div>
            <div><dt>Consultation fee</dt><dd>{doctor.consultationFee == null ? 'Not specified' : doctor.consultationFee}</dd></div>
            <div><dt>Consultation format</dt><dd>Request only — availability is not connected yet</dd></div>
          </dl>
          <Link className="primary-button" to={`/consult-doctor/${doctor.id}/request`}>Request Consultation</Link>
        </div>
      </div>
      <div className="demo-disclaimer">This is a sample profile for interface demonstration. It does not represent a verified medical professional or provide medical advice.</div>
    </div>
  );
}
