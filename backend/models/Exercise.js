const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  bodyRegion: { type: String, required: true, enum: ['trunk-back', 'shoulder', 'elbow', 'wrist', 'knee', 'ankle'] },
  description: { type: String, required: true },
  purpose: { type: String, required: true },
  startingPosition: { type: String, required: true },
  instructions: [{ type: String, required: true }],
  sensorPlacement: [{ type: String, required: true }],
  safetyInformation: [{ type: String, required: true }],
  estimatedDurationMinutes: { type: Number, required: true, min: 1 },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Exercise', exerciseSchema);

