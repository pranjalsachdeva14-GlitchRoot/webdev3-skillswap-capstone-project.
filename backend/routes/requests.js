const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  sendRequest,
  getReceivedRequests,
  getSentRequests,
  acceptRequest,
  rejectRequest,
  cancelRequest,
  completeRequest,
} = require('../controllers/requestController');

router.post('/', auth, sendRequest);
router.get('/received', auth, getReceivedRequests);
router.get('/sent', auth, getSentRequests);
router.put('/:id/accept', auth, acceptRequest);
router.put('/:id/reject', auth, rejectRequest);
router.put('/:id/cancel', auth, cancelRequest);
router.put('/:id/complete', auth, completeRequest);

module.exports = router;
