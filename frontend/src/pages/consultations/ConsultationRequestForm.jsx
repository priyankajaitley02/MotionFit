import { useEffect, useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import ReportUploadField from '../../components/consultations/ReportUploadField';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const allowedTypes = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
const maximumFileSize = 5 * 1024 * 1024;
const localDate = (date) => {
  const adjusted = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return adjusted.toISOString().slice(0, 10);
};

function validateFile(file) {
  if (!allowedTypes.has(file.type)) return 'Choose a PDF, JPG, PNG, or WEBP file.';
  if (file.size > maximumFileSize) return 'Each file must be 5 MB or smaller.';
  return '';
}

export default function ConsultationRequestForm() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [minimumDate] = useState(() => localDate(new Date()));
  const [doctor, setDoctor] = useState(null);
  const [doctorLoading, setDoctorLoading] = useState(true);
  const [doctorError, setDoctorError] = useState('');
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: '',
    problemDescription: '',
    timingPreference: 'AS_SOON_AS_POSSIBLE',
    preferredDate: '',
    preferredTime: '',
    sharingAuthorized: false
  });
  const [movementReport, setMovementReport] = useState(null);
  const [medicalReports, setMedicalReports] = useState([]);
  const [uploadError, setUploadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    api.get('/consultations/doctors')
      .then(({ data }) => {
        const selected = data.find((item) => item.id === doctorId);
        if (active && selected) setDoctor(selected);
        else if (active) setDoctorError('This demo profile could not be found.');
      })
      .catch(() => { if (active) setDoctorError('Doctor profiles are unavailable right now.'); })
      .finally(() => { if (active) setDoctorLoading(false); });
    return () => { active = false; };
  }, [doctorId]);

  const updateForm = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleMovementReport = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    setUploadError('');
    if (!file) return;
    const error = validateFile(file);
    if (error) return setUploadError(error);
    setMovementReport(file);
  };

  const handleMedicalReports = (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    setUploadError('');
    if (medicalReports.length + files.length > 4) {
      return setUploadError('Attach no more than four previous medical reports.');
    }
    const error = files.map(validateFile).find(Boolean);
    if (error) return setUploadError(error);
    setMedicalReports((current) => [...current, ...files]);
  };

  const submitRequest = async (event) => {
    event.preventDefault();
    setSubmitError('');
    if (!movementReport) return setUploadError('Attach a MOTIONFIT movement report to continue.');
    if (!form.sharingAuthorized) return setSubmitError('Confirm report sharing before submitting your request.');

    let preferredAppointmentAt = '';
    if (form.timingPreference === 'SCHEDULE_LATER') {
      const selectedDate = new Date(`${form.preferredDate}T${form.preferredTime}`);
      if (!form.preferredDate || !form.preferredTime || Number.isNaN(selectedDate.getTime()) || selectedDate <= new Date()) {
        return setSubmitError('Choose a future date and time for your consultation request.');
      }
      preferredAppointmentAt = selectedDate.toISOString();
    }

    const payload = new FormData();
    payload.append('fullName', form.fullName.trim());
    payload.append('email', form.email.trim());
    payload.append('phone', form.phone.trim());
    payload.append('doctorId', doctor.id);
    payload.append('problemDescription', form.problemDescription.trim());
    payload.append('timingPreference', form.timingPreference);
    payload.append('preferredAppointmentAt', preferredAppointmentAt);
    payload.append('sharingAuthorized', String(form.sharingAuthorized));
    payload.append('movementReport', movementReport);
    medicalReports.forEach((file) => payload.append('medicalReports', file));

    setSubmitting(true);
    try {
      const { data } = await api.post('/consultations', payload);
      toast.success('Consultation request saved');
      navigate(`/consultations/${data._id}`);
    } catch (error) {
      setSubmitError(error.response?.data?.message || 'Unable to save your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (doctorLoading) return <div className="state-card">Loading consultation form...</div>;
  if (doctorError || !doctor) return <div className="state-card"><h2>Doctor unavailable</h2><p>{doctorError}</p><Link className="text-link" to="/consult-doctor">Back to doctor directory</Link></div>;

  return (
    <div className="consultation-page">
      <Link className="back-link" to={`/consult-doctor/${doctor.id}`}><ArrowLeft size={16} /> Doctor profile</Link>
      <div className="page-heading"><div><span className="eyebrow">Private request</span><h1>Request a Consultation</h1><p>Share a little about what you would like to discuss.</p></div></div>
      <div className="demo-notice compact-demo-notice" role="note">
        <ShieldCheck size={19} />
        <div><strong>Demo profile — not a verified doctor</strong><p>This request will be saved in MOTIONFIT only. It will not be sent to a clinician yet.</p></div>
      </div>
      <form className="consultation-form panel" onSubmit={submitRequest}>
        <div className="form-section">
          <div className="form-section-heading"><span>01</span><div><h2>Your details</h2><p>We pre-filled what is available from your MOTIONFIT profile.</p></div></div>
          <div className="consultation-form-grid">
            <label>Full name<input name="fullName" value={form.fullName} onChange={updateForm} minLength="2" maxLength="100" autoComplete="name" required /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} maxLength="254" autoComplete="email" required /></label>
            <label>Phone number <span className="optional-label">Optional</span><input name="phone" type="tel" value={form.phone} onChange={updateForm} pattern="[+0-9() .-]{7,24}" maxLength="24" autoComplete="tel" /></label>
            <label>Selected doctor<input value={doctor.name} disabled /><small>{doctor.specialization} · Demo profile</small></label>
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-heading"><span>02</span><div><h2>What would you like to discuss?</h2><p>Share a brief description. Do not include an emergency request.</p></div></div>
          <label className="full-width-label">Problem description<textarea name="problemDescription" value={form.problemDescription} onChange={updateForm} minLength="10" maxLength="2000" rows="5" placeholder="Describe the movement or mobility concern you would like to discuss..." required /><small>{form.problemDescription.length}/2000 characters</small></label>
        </div>

        <div className="form-section">
          <div className="form-section-heading"><span>03</span><div><h2>Consultation timing</h2><p>Choose one preference. The doctor must confirm availability.</p></div></div>
          <div className="timing-options">
            <label className={`timing-option ${form.timingPreference === 'AS_SOON_AS_POSSIBLE' ? 'selected' : ''}`}>
              <input type="radio" name="timingPreference" value="AS_SOON_AS_POSSIBLE" checked={form.timingPreference === 'AS_SOON_AS_POSSIBLE'} onChange={updateForm} />
              <span><strong>As soon as possible</strong><small>This is a preference, not an instant appointment.</small></span>
            </label>
            <label className={`timing-option ${form.timingPreference === 'SCHEDULE_LATER' ? 'selected' : ''}`}>
              <input type="radio" name="timingPreference" value="SCHEDULE_LATER" checked={form.timingPreference === 'SCHEDULE_LATER'} onChange={updateForm} />
              <span><strong>Schedule for a later date and time</strong><small>Share a preferred time for the doctor to review.</small></span>
            </label>
          </div>
          {form.timingPreference === 'SCHEDULE_LATER' && (
            <div className="schedule-fields">
              <label>Preferred date<input type="date" min={minimumDate} value={form.preferredDate} onChange={(event) => setForm((current) => ({ ...current, preferredDate: event.target.value }))} required /></label>
              <label>Preferred time<input type="time" value={form.preferredTime} onChange={(event) => setForm((current) => ({ ...current, preferredTime: event.target.value }))} required /></label>
            </div>
          )}
        </div>

        <div className="form-section">
          <div className="form-section-heading"><span>04</span><div><h2>Share reports</h2><p>PDF, JPG, PNG or WEBP · maximum 5 MB per file.</p></div></div>
          <div className="report-upload-grid">
            <ReportUploadField
              id="movement-report"
              label="MOTIONFIT movement report"
              hint="Required · Add a report file that may help explain your movement history."
              files={movementReport ? [movementReport] : []}
              required
              onChange={handleMovementReport}
              onRemove={() => setMovementReport(null)}
            />
            <ReportUploadField
              id="medical-reports"
              label="Previous medical reports"
              hint="Optional · You may attach up to four relevant documents."
              files={medicalReports}
              multiple
              onChange={handleMedicalReports}
              onRemove={(index) => setMedicalReports((current) => current.filter((_, fileIndex) => fileIndex !== index))}
            />
          </div>
          {uploadError && <p className="form-error" role="alert">{uploadError}</p>}
          <label className="sharing-consent"><input type="checkbox" name="sharingAuthorized" checked={form.sharingAuthorized} onChange={updateForm} required /><span>I authorize sharing the attached reports with the selected doctor after I submit this request.</span></label>
          <p className="privacy-note">Files are stored privately and are not exposed through public links. Doctor access and secure report sharing are not connected yet.</p>
        </div>

        {submitError && <p className="form-error form-submit-error" role="alert">{submitError}</p>}
        <div className="consultation-submit-row"><p>Submitting saves a request only; it does not book an appointment or send an email.</p><button className="primary-button" disabled={submitting}>{submitting ? 'Saving request...' : 'Submit Consultation Request'}</button></div>
      </form>
    </div>
  );
}
