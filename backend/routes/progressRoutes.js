const router = require('express').Router();
const auth = require('../middleware/auth');
const Assessment = require('../models/Assessment');

router.use(auth);

router.get('/overview', async (req, res, next) => {
  try {
    const assessments = await Assessment.find({ user: req.user._id }).sort({ sessionDate: 1 });
    const byRegion = {};
    const byDate = {};
    assessments.forEach(item => {
      byRegion[item.bodyRegion] = (byRegion[item.bodyRegion] || 0) + 1;
      const date = item.sessionDate.toISOString().slice(0, 10);
      byDate[date] = (byDate[date] || 0) + 1;
    });
    res.json({
      totalSessions: assessments.length,
      completedWorkflowSessions: assessments.filter(item => item.status === 'Completed (workflow only)').length,
      uniqueExercises: new Set(assessments.map(item => item.movementName)).size,
      regionActivity: Object.entries(byRegion).map(([region, count]) => ({ region, count })),
      frequency: Object.entries(byDate).map(([date, count]) => ({ date, count })),
      recent: assessments.slice(-5).reverse()
    });
  } catch (error) { next(error); }
});

module.exports = router;

