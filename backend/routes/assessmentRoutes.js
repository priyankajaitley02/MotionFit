const router = require('express').Router();
const auth = require('../middleware/auth');
const Assessment = require('../models/Assessment');

router.use(auth);

router.post('/', async (req, res, next) => {
  try {
    const allowed = ['exercise', 'bodyRegion', 'movementName', 'sessionDurationSeconds', 'status', 'measurements'];
    const data = {};
    allowed.forEach(key => { if (req.body[key] !== undefined) data[key] = req.body[key]; });
    data.user = req.user._id;
    data.sessionDate = new Date();
    const assessment = await Assessment.create(data);
    res.status(201).json(assessment);
  } catch (error) { next(error); }
});

router.get('/', async (req, res, next) => {
  try {
    const { region, search } = req.query;
    const filter = { user: req.user._id };
    if (region) filter.bodyRegion = region;
    if (search) filter.movementName = { $regex: search, $options: 'i' };
    const assessments = await Assessment.find(filter).populate('exercise').sort({ sessionDate: -1 });
    res.json(assessments);
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const assessment = await Assessment.findOne({ _id: req.params.id, user: req.user._id }).populate('exercise');
    if (!assessment) return res.status(404).json({ message: 'Assessment not found' });
    res.json(assessment);
  } catch (error) { next(error); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const allowed = ['sessionDurationSeconds', 'status', 'measurements'];
    const updates = {};
    allowed.forEach(key => { if (req.body[key] !== undefined) updates[key] = req.body[key]; });
    const assessment = await Assessment.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('exercise');
    if (!assessment) return res.status(404).json({ message: 'Assessment not found' });
    res.json(assessment);
  } catch (error) { next(error); }
});

module.exports = router;

