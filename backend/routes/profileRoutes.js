const router = require('express').Router();
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');
const User = require('../models/User');

router.use(auth);

router.get('/', (req, res) => res.json(req.user));

router.put('/', async (req, res, next) => {
  try {
    const updates = {};
    if (typeof req.body.fullName === 'string' && req.body.fullName.trim().length >= 2) {
      updates.fullName = req.body.fullName.trim();
    }
    if (req.body.notificationPreferences) {
      updates.notificationPreferences = req.body.notificationPreferences;
    }
    if (req.body.password) {
      if (req.body.password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
      updates.passwordHash = await bcrypt.hash(req.body.password, 12);
    }
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.json(user);
  } catch (error) { next(error); }
});

module.exports = router;

