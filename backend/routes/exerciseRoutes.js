const router = require('express').Router();
const auth = require('../middleware/auth');
const Exercise = require('../models/Exercise');

router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    res.json(await Exercise.find({ active: true }).sort({ bodyRegion: 1, name: 1 }));
  } catch (error) { next(error); }
});

router.get('/region/:region', async (req, res, next) => {
  try {
    res.json(await Exercise.find({ bodyRegion: req.params.region, active: true }).sort({ name: 1 }));
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const exercise = await Exercise.findOne({ $or: [{ _id: req.params.id }, { slug: req.params.id }] });
    if (!exercise) return res.status(404).json({ message: 'Exercise not found' });
    res.json(exercise);
  } catch (error) { next(error); }
});

module.exports = router;

