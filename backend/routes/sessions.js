const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createSession,
  getSessions,
  updateSession,
  cancelSession,
  completeSession,
} = require('../controllers/sessionController');

router.post('/', auth, createSession);
router.get('/', auth, getSessions);
router.put('/:id', auth, updateSession);
router.put('/:id/cancel', auth, cancelSession);
router.put('/:id/complete', auth, completeSession);

module.exports = router;
