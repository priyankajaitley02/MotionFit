const mongoose = require('mongoose');

const consultationReportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  request: { type: mongoose.Schema.Types.ObjectId, ref: 'ConsultationRequest', required: true, index: true },
  kind: { type: String, enum: ['movement-report', 'medical-report'], required: true },
  originalName: { type: String, required: true, maxlength: 140 },
  mimeType: { type: String, enum: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'], required: true },
  size: { type: Number, required: true, min: 1, max: 5 * 1024 * 1024 },
  data: { type: Buffer, required: true, select: false }
}, { timestamps: true });

consultationReportSchema.index({ request: 1, user: 1 });

module.exports = mongoose.model('ConsultationReport', consultationReportSchema);
