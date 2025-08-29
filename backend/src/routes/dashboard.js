const express = require('express');
const {
  getAdminStats,
  getHODStats,
  getFacultyStats,
  getStudentStats
} = require('../controllers/dashboardController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/admin', authorize('admin'), getAdminStats);
router.get('/hod', authorize('hod'), getHODStats);
router.get('/faculty', authorize('faculty'), getFacultyStats);
router.get('/student', authorize('student'), getStudentStats);

module.exports = router;