const statusClassNames = {
  'Request Submitted': 'submitted',
  'Awaiting Doctor Confirmation': 'awaiting',
  Confirmed: 'confirmed',
  Completed: 'completed',
  Cancelled: 'cancelled'
};

export default function ConsultationStatusBadge({ status }) {
  return <span className={`consultation-status ${statusClassNames[status] || ''}`}>{status}</span>;
}
