const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createReview, getReviewsForUser } = require('../controllers/reviewController');

router.post('/', auth, createReview);
router.get('/user/:userId', auth, getReviewsForUser);

module.exports = router;
