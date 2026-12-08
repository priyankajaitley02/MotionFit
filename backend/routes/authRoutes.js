const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const auth = require('../middleware/auth');

function validate(req) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const error = new Error(result.array()[0].msg);
    error.status = 400;
    throw error;
  }
}

function issueCookie(res, user) {
  const token = jwt.sign({ sub: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

router.post('/register',
  body('fullName').trim().isLength({ min: 2 }).withMessage('Full name is required'),
  body('email').isEmail().normalizeEmail().withMessage('A valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  async (req, res, next) => {
    try {
      validate(req);
      const { fullName, email, password } = req.body;
      const existing = await User.findOne({ email });
      if (existing) return res.status(409).json({ message: 'An account with this email already exists' });
      const passwordHash = await bcrypt.hash(password, 12);
      const user = await User.create({ fullName, email, passwordHash });
      issueCookie(res, user);
      res.status(201).json({ user: { id: user._id, fullName: user.fullName, email: user.email, createdAt: user.createdAt } });
    } catch (error) { next(error); }
  });

router.post('/login',
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
  async (req, res, next) => {
    try {
      validate(req);
      const user = await User.findOne({ email: req.body.email }).select('+passwordHash');
      if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
      issueCookie(res, user);
      res.json({ user: { id: user._id, fullName: user.fullName, email: user.email, createdAt: user.createdAt } });
    } catch (error) { next(error); }
  });

router.get('/me', auth, (req, res) => {
  res.json({ user: req.user });
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
});

router.post('/forgot-password', (req, res) => {
  res.status(501).json({ message: 'Password recovery is not configured. Please contact an administrator.' });
});

module.exports = router;

