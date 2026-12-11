import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ConsultationStatusBadge from '../../components/consultations/ConsultationStatusBadge';
import api from '../../services/api';

const canCancel = (status) => ['Request Submitted', 'Awaiting Doctor Confirmation'].includes(status);
const formatDate = (date) => date ? new Date(date).toLocaleString(undefined, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit'
}) : 'Not scheduled';

function ReportLink({ report, requestId }) {
  if (!report?._id) return null;
  return (
    <a className="private-report-link" href={`/api/consultations/${requestId}/files/${report._id}`}>
      <Download size={15} /><span>{report.originalName}</span><small>{(report.size / (1024 * 1024)).toFixed(2)} MB</small>
    </a>
  );
}

export default function ConsultationConfirmation() {
  const { requestId } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    let active = true;
    api.get(`/consultations/${requestId}`)
      .then(({ data }) => { if (active) setRequest(data); })
      .catch(() => { if (active) setError('This consultation request could not be loaded.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [requestId]);

  const cancelRequest = async () => {
    setUpdating(true);
    setError('');
    try {
      const { data } = await api.post(`/consultations/${request._id}/cancel`);
      setRequest((current) => ({ ...current, status: data.status }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to cancel this request.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="state-card">Loading consultation request...</div>;
  if (error && !request) return <div className="state-card"><h2>Request unavailable</h2><p>{error}</p><Link className="text-link" to="/consultations">View your requests</Link></div>;
  if (!request) return null;

  const immediate = request.timingPreference === 'AS_SOON_AS_POSSIBLE';
  const reports = [request.movementReport, ...(request.medicalReports || [])].filter(Boolean);

  return (
    <div className="consultation-page consultation-confirmation">
      <Link className="back-link" to="/consultations"><ArrowLeft size={16} /> Consultation requests</Link>
      <section className="confirmation-hero panel">
        <div className="confirmation-icon"><CheckCircle2 size={26} /></div>
        <div><span className="eyebrow">Request saved</span><h1>Your consultation request has been submitted</h1><p>This request is linked to a demo profile and has not been delivered to a clinician. Email and video features will be connected later; no email was sent and no meeting was created.</p></div>
      </section>
      {error && <p className="form-error" role="alert">{error}</p>}

      <div className="confirmation-grid">
        <section className="panel confirmation-details">
          <div className="panel-heading"><div><span className="eyebrow">Request details</span><h2>{request.doctorName}</h2></div><ConsultationStatusBadge status={request.status} /></div>
          <dl className="confirmation-facts">
            <div><dt>Specialization</dt><dd>{request.doctorSpecialization}</dd></div>
            <div><dt>Request reference</dt><dd className="reference-code">{request._id}</dd></div>
            <div><dt>Submitted</dt><dd>{formatDate(request.createdAt)}</dd></div>
            <div><dt>Timing preference</dt><dd>{immediate ? 'As soon as possible' : 'Schedule for a later date and time'}</dd></div>
            {!immediate && <div><dt>Preferred date and time</dt><dd>{formatDate(request.preferredAppointmentAt)}</dd></div>}
            {request.confirmedAppointmentAt && <div><dt>Confirmed appointment</dt><dd>{formatDate(request.confirmedAppointmentAt)}</dd></div>}
          </dl>
          <div className="confirmation-actions">
            <Link className="primary-button" to="/home">Back to MOTIONFIT</Link>
            <Link className="secondary-button" to="/consultations">All requests</Link>
            {canCancel(request.status) && <button className="cancel-request-button" type="button" disabled={updating} onClick={cancelRequest}>{updating ? 'Cancelling...' : 'Cancel request'}</button>}
          </div>
        </section>
        <aside className="confirmation-notes">
          <div className="confirmation-note panel">
            <span className="note-icon"><ArrowRight size={17} /></span>
            <div><strong>Availability needs confirmation</strong><p>An immediate request does not guarantee an immediate consultation. The doctor must confirm availability before an appointment is arranged.</p></div>
          </div>
          <div className="confirmation-note panel">
            <span className="note-icon"><ShieldCheck size={17} /></span>
            <div><strong>Your reports stay private</strong><p>Your sharing consent was recorded. Files are currently accessible only to you; secure doctor access is not connected yet.</p></div>
          </div>
        </aside>
      </div>

      <section className="panel confirmation-report-section">
        <div className="panel-heading"><div><span className="eyebrow">Private attachments</span><h2>Shared reports</h2></div></div>
        {reports.length ? <div className="private-report-list">{reports.map((report) => <ReportLink key={report._id} report={report} requestId={request._id} />)}</div> : <p className="empty-report-note">No reports were attached to this request.</p>}
      </section>
    </div>
  );
}
