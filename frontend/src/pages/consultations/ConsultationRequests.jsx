import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CalendarClock, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ConsultationStatusBadge from '../../components/consultations/ConsultationStatusBadge';
import api from '../../services/api';

const canCancel = (status) => ['Request Submitted', 'Awaiting Doctor Confirmation'].includes(status);
const formatDate = (date) => new Date(date).toLocaleString(undefined, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit'
});

export default function ConsultationRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState('');

  const loadRequests = useCallback(() => {
    api.get('/consultations')
      .then(({ data }) => setRequests(data))
      .catch(() => setError('Your consultation requests could not be loaded.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadRequests(); }, [loadRequests]);

  const cancelRequest = async (requestId) => {
    setUpdatingId(requestId);
    setError('');
    try {
      await api.post(`/consultations/${requestId}/cancel`);
      setRequests((current) => current.map((request) => (
        request._id === requestId ? { ...request, status: 'Cancelled' } : request
      )));
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to cancel this request.');
    } finally {
      setUpdatingId('');
    }
  };

  return (
    <div className="consultation-page">
      <div className="page-heading">
        <div><span className="eyebrow">Your activity</span><h1>Consultation Requests</h1><p>Review request details and their latest saved status.</p></div>
        <Link className="secondary-button" to="/consult-doctor">Browse demo profiles</Link>
      </div>
      {error && <div className="request-error" role="alert">{error}<button type="button" onClick={() => { setLoading(true); setError(''); loadRequests(); }}>Try again</button></div>}
      {loading ? <div className="state-card">Loading your requests...</div> : requests.length === 0 ? (
        <div className="consultation-empty panel"><CalendarClock size={27} /><h2>No consultation requests yet</h2><p>Requests you submit will appear here with their current status.</p><Link className="primary-button" to="/consult-doctor">Consult a Doctor</Link></div>
      ) : (
        <div className="consultation-request-list full-request-list">
          {requests.map((request) => (
            <article className="consultation-request-card panel" key={request._id}>
              <div className="consultation-request-main">
                <div><span className="eyebrow">{request.doctorSpecialization}</span><h2>{request.doctorName}</h2><p>Submitted {formatDate(request.createdAt)}</p></div>
                <ConsultationStatusBadge status={request.status} />
              </div>
              <div className="request-card-meta">
                <span>{request.timingPreference === 'AS_SOON_AS_POSSIBLE' ? 'As soon as possible' : `Preferred: ${formatDate(request.preferredAppointmentAt)}`}</span>
                <span>{request.movementReport?.originalName || 'Movement report attached'}</span>
              </div>
              <div className="request-card-actions">
                <Link className="text-link" to={`/consultations/${request._id}`}>View request <ArrowRight size={15} /></Link>
                {canCancel(request.status) && <button className="cancel-request-button" type="button" disabled={updatingId === request._id} onClick={() => cancelRequest(request._id)}><XCircle size={15} />{updatingId === request._id ? 'Cancelling...' : 'Cancel request'}</button>}
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="integration-notice">Email notifications and video consultations are not connected yet. Saving a request does not book an appointment.</p>
    </div>
  );
}
