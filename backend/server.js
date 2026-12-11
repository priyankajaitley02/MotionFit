require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDatabase = require('./config/db');
const Exercise = require('./models/Exercise');
const exerciseSeed = require('./seed/exercises');
const errorHandler = require('./middleware/error');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/exercises', require('./routes/exerciseRoutes'));
app.use('/api/assessments', require('./routes/assessmentRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));
app.use('/api/progress', require('./routes/progressRoutes'));
app.use('/api/consultations', require('./routes/consultationRoutes'));
app.use(errorHandler);

async function start() {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required');
  await connectDatabase();
  const count = await Exercise.countDocuments();
  if (count === 0) {
    await Exercise.insertMany(exerciseSeed);
    console.log('Exercise protocols seeded');
  }
  const port = Number(process.env.PORT || 5000);
  app.listen(port, () => console.log(`MOTIONFIT API running on http://localhost:${port}`));
}

start().catch(error => {
  console.error(error.message);
  process.exit(1);
});

