import { useEffect, useState } from 'react';
import { ArrowRight, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import DoctorProfileCard from '../../components/consultations/DoctorProfileCard';
import ConsultationStatusBadge from '../../components/consultations/ConsultationStatusBadge';
import api from '../../services/api';

const formatDate = (date) => new Date(date).toLocaleDateString(undefined, {
  year: 'numeric',
  month: 'short',
  day: 'numeric'
});

export default function DoctorDirectory() {
  const [doctors, setDoctors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [doctorError, setDoctorError] = useState('');
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    let active = true;
    api.get('/consultations/doctors')
      .then(({ data }) => { if (active) setDoctors(data); })
      .catch(() => { if (active) setDoctorError('Doctor profiles are unavailable right now.'); })
      .finally(() => { if (active) setLoadingDoctors(false); });
    api.get('/consultations')
      .then(({ data }) => { if (active) setRequests(data); })
      .catch(() => { if (active) setRequestError('Your consultation requests could not be loaded.'); });
    return () => { active = false; };
  }, []);

  return (
    <div className="consultation-page">
      <div className="page-heading">
        <div><span className="eyebrow">MOTIONFIT support</span><h1>Consult a Doctor</h1><p>Browse sample specialist profiles and submit a private consultation request.</p></div>
      </div>
      <div className="demo-notice" role="note">
        <Stethoscope size={20} />
        <div><strong>Demo directory — profiles are not verified</strong><p>Names, credentials and portraits are sample content only. Requests are saved securely in MOTIONFIT but are not sent to doctors yet.</p></div>
      </div>

      {doctorError ? <div className="state-card"><h2>Profiles unavailable</h2><p>{doctorError}</p></div> : loadingDoctors ? <div className="state-card">Loading doctor profiles...</div> : (
        <div className="doctor-directory-grid">
          {doctors.map((doctor) => <DoctorProfileCard key={doctor.id} doctor={doctor} />)}
        </div>
      )}

      <section className="consultation-requests-preview">
        <div className="section-title">
          <div><span className="eyebrow">Your activity</span><h2>Consultation requests</h2></div>
          <Link className="text-link" to="/consultations">View all requests <ArrowRight size={15} /></Link>
        </div>
        {requestError ? <div className="request-inline-error">{requestError}</div> : requests.length === 0 ? (
          <div className="consultation-empty panel"><p>Your submitted requests and their latest status will appear here.</p></div>
        ) : (
          <div className="consultation-request-list">
            {requests.slice(0, 3).map((request) => (
              <Link className="consultation-request-row panel" key={request._id} to={`/consultations/${request._id}`}>
                <div><strong>{request.doctorName}</strong><span>{formatDate(request.createdAt)} · {request.doctorSpecialization}</span></div>
                <ConsultationStatusBadge status={request.status} />
                <ArrowRight size={17} />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
