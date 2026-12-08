const mongoose = require('mongoose');

const measurementSchema = new mongoose.Schema({
  maximumRom: { type: Number, default: null },
  minimumRom: { type: Number, default: null },
  totalRepetitions: { type: Number, default: null },
  completedRepetitions: { type: Number, default: null },
  incompleteRepetitions: { type: Number, default: null },
  incorrectDirectionRepetitions: { type: Number, default: null },
  irregularRepetitions: { type: Number, default: null },
  movementConsistency: { type: Number, default: null },
  movementAnalysis: { type: mongoose.Schema.Types.Mixed, default: null }
}, { _id: false });

const assessmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  exercise: { type: mongoose.Schema.Types.ObjectId, ref: 'Exercise', required: true },
  bodyRegion: { type: String, required: true },
  movementName: { type: String, required: true },
  sessionDate: { type: Date, default: Date.now },
  sessionDurationSeconds: { type: Number, default: 0, min: 0 },
  status: {
    type: String,
    enum: ['Initiated', 'In Progress', 'Completed (workflow only)', 'Cancelled'],
    default: 'Initiated'
  },
  measurements: { type: measurementSchema, default: () => ({}) }
}, { timestamps: true });

assessmentSchema.index({ user: 1, sessionDate: -1 });

module.exports = mongoose.model('Assessment', assessmentSchema);

