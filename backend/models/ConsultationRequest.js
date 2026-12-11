const mongoose = require('mongoose');

const consultationRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  fullName: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 24, default: '' },
  doctorId: { type: String, required: true, trim: true },
  doctorName: { type: String, required: true, trim: true },
  doctorSpecialization: { type: String, required: true, trim: true },
  doctorDemoProfile: { type: Boolean, default: true },
  problemDescription: { type: String, required: true, trim: true, maxlength: 2000 },
  timingPreference: {
    type: String,
    enum: ['AS_SOON_AS_POSSIBLE', 'SCHEDULE_LATER'],
    required: true
  },
  preferredAppointmentAt: { type: Date, default: null },
  confirmedAppointmentAt: { type: Date, default: null },
  sharingAuthorized: { type: Boolean, required: true, default: false },
  sharingAuthorizedAt: { type: Date, default: null },
  movementReport: { type: mongoose.Schema.Types.ObjectId, ref: 'ConsultationReport', default: null },
  medicalReports: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ConsultationReport' }],
  status: {
    type: String,
    enum: ['Request Submitted', 'Awaiting Doctor Confirmation', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Request Submitted',
    required: true
  }
}, { timestamps: true });

consultationRequestSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('ConsultationRequest', consultationRequestSchema);
