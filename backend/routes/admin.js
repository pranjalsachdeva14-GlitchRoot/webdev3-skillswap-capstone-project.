const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const {
  getDashboardStats,
  getUsers,
  updateUserStatus,
  getReports,
  updateReportStatus,
} = require('../controllers/adminController');

// All admin routes require both auth and admin middleware
router.use(auth, admin);

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/status', updateUserStatus);
router.get('/reports', getReports);
router.put('/reports/:id/status', updateReportStatus);

module.exports = router;
