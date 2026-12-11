const mongoose = require('mongoose');
const multer = require('multer');
const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const ConsultationReport = require('../models/ConsultationReport');
const ConsultationRequest = require('../models/ConsultationRequest');
const demoDoctors = require('../data/demoDoctors');

const allowedMimeTypes = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 5, fields: 12, fieldSize: 10 * 1024 },
  fileFilter(req, file, callback) {
    if (!allowedMimeTypes.has(file.mimetype)) {
      const error = new Error('Upload a PDF, JPG, PNG, or WEBP file.');
      error.status = 400;
      return callback(error);
    }
    callback(null, true);
  }
});
const attachmentUpload = upload.fields([
  { name: 'movementReport', maxCount: 1 },
  { name: 'medicalReports', maxCount: 4 }
]);
const populateReports = (query) => query
  .populate('movementReport', 'kind originalName mimeType size createdAt')
  .populate('medicalReports', 'kind originalName mimeType size createdAt');

function hasValidSignature(file) {
  const buffer = file.buffer;
  if (file.mimetype === 'application/pdf') return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
  if (file.mimetype === 'image/jpeg') return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (file.mimetype === 'image/png') return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (file.mimetype === 'image/webp') {
    return buffer.subarray(0, 4).toString('ascii') === 'RIFF'
      && buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  }
  return false;
}

function safeOriginalName(name) {
  const sanitized = name.split(/[\\/]/).pop().replace(/[^a-zA-Z0-9._ -]/g, '_').slice(0, 140);
  return sanitized || 'uploaded-report';
}

const validateRequest = [
  body('fullName').trim().isLength({ min: 2, max: 100 }).withMessage('Enter your name.'),
  body('email').isEmail().normalizeEmail().withMessage('Enter a valid email address.'),
  body('phone').optional({ checkFalsy: true }).matches(/^\+?[0-9().\-\s]{7,24}$/).withMessage('Enter a valid phone number.'),
  body('doctorId').isIn(demoDoctors.map((doctor) => doctor.id)).withMessage('Select a doctor profile.'),
  body('problemDescription').trim().isLength({ min: 10, max: 2000 }).withMessage('Describe what you would like to discuss.'),
  body('timingPreference').isIn(['AS_SOON_AS_POSSIBLE', 'SCHEDULE_LATER']).withMessage('Select a consultation timing preference.'),
  body('sharingAuthorized').equals('true').withMessage('Confirm that you authorize sharing the attached reports.'),
  body('preferredAppointmentAt').custom((value, { req }) => {
    if (req.body.timingPreference === 'AS_SOON_AS_POSSIBLE') return !value;
    const appointment = new Date(value);
    if (!value || Number.isNaN(appointment.getTime()) || appointment.getTime() <= Date.now()) {
      throw new Error('Choose a future date and time.');
    }
    return true;
  })
];

router.use(auth);

router.get('/doctors', (req, res) => {
  res.json(demoDoctors);
});

router.post('/', attachmentUpload, validateRequest, async (req, res, next) => {
  const validation = validationResult(req);
  if (!validation.isEmpty()) return res.status(400).json({ message: validation.array()[0].msg });

  const movementFile = req.files?.movementReport?.[0];
  const medicalFiles = req.files?.medicalReports || [];
  if (!movementFile) return res.status(400).json({ message: 'Attach a MOTIONFIT movement report to continue.' });

  const files = [
    { file: movementFile, kind: 'movement-report' },
    ...medicalFiles.map((file) => ({ file, kind: 'medical-report' }))
  ];
  if (files.some(({ file }) => !hasValidSignature(file))) {
    return res.status(400).json({ message: 'One or more files do not match their declared type.' });
  }

  const doctor = demoDoctors.find((item) => item.id === req.body.doctorId);
  let consultation;
  const savedReports = [];
  try {
    const preferredAppointmentAt = req.body.timingPreference === 'SCHEDULE_LATER'
      ? new Date(req.body.preferredAppointmentAt)
      : null;

    consultation = await ConsultationRequest.create({
      user: req.user._id,
      fullName: req.body.fullName,
      email: req.body.email,
      phone: req.body.phone || '',
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization,
      doctorDemoProfile: doctor.demoProfile,
      problemDescription: req.body.problemDescription,
      timingPreference: req.body.timingPreference,
      preferredAppointmentAt,
      sharingAuthorized: true,
      sharingAuthorizedAt: new Date(),
      status: 'Request Submitted'
    });

    for (const { file, kind } of files) {
      const report = await ConsultationReport.create({
        user: req.user._id,
        request: consultation._id,
        kind,
        originalName: safeOriginalName(file.originalname),
        mimeType: file.mimetype,
        size: file.size,
        data: file.buffer
      });
      savedReports.push(report._id);
      if (kind === 'movement-report') consultation.movementReport = report._id;
      else consultation.medicalReports.push(report._id);
    }
    await consultation.save();

    const response = await populateReports(
      ConsultationRequest.findOne({ _id: consultation._id, user: req.user._id })
    );
    res.status(201).json(response);
  } catch (error) {
    const cleanup = [];
    if (savedReports.length) cleanup.push(ConsultationReport.deleteMany({ _id: { $in: savedReports }, user: req.user._id }));
    if (consultation) cleanup.push(ConsultationRequest.deleteOne({ _id: consultation._id, user: req.user._id }));
    const cleanupResults = await Promise.allSettled(cleanup);
    cleanupResults.forEach((result) => {
      if (result.status === 'rejected') console.error('Consultation request cleanup failed', result.reason);
    });
    next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const requests = await populateReports(
      ConsultationRequest.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50)
    );
    res.json(requests);
  } catch (error) { next(error); }
});

router.get('/:requestId/files/:fileId', async (req, res, next) => {
  try {
    const { requestId, fileId } = req.params;
    if (!mongoose.isValidObjectId(requestId) || !mongoose.isValidObjectId(fileId)) {
      return res.status(404).json({ message: 'Report not found' });
    }
    const consultation = await ConsultationRequest.findOne({ _id: requestId, user: req.user._id });
    if (!consultation) return res.status(404).json({ message: 'Consultation request not found' });
    const report = await ConsultationReport.findOne({
      _id: fileId,
      request: consultation._id,
      user: req.user._id
    }).select('+data');
    if (!report) return res.status(404).json({ message: 'Report not found' });

    res.set({
      'Cache-Control': 'private, no-store',
      'Content-Disposition': `attachment; filename="${report.originalName}"`,
      'Content-Type': report.mimeType,
      'X-Content-Type-Options': 'nosniff'
    });
    res.send(report.data);
  } catch (error) { next(error); }
});

router.post('/:requestId/cancel', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.requestId)) {
      return res.status(404).json({ message: 'Consultation request not found' });
    }
    const consultation = await ConsultationRequest.findOne({ _id: req.params.requestId, user: req.user._id });
    if (!consultation) return res.status(404).json({ message: 'Consultation request not found' });
    if (!['Request Submitted', 'Awaiting Doctor Confirmation'].includes(consultation.status)) {
      return res.status(409).json({ message: 'This request can no longer be cancelled.' });
    }
    consultation.status = 'Cancelled';
    await consultation.save();
    res.json(consultation);
  } catch (error) { next(error); }
});

router.get('/:requestId', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.requestId)) {
      return res.status(404).json({ message: 'Consultation request not found' });
    }
    const consultation = await populateReports(
      ConsultationRequest.findOne({ _id: req.params.requestId, user: req.user._id })
    );
    if (!consultation) return res.status(404).json({ message: 'Consultation request not found' });
    res.json(consultation);
  } catch (error) { next(error); }
});

module.exports = router;
