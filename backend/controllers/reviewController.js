const Review = require('../models/Review');
const ExchangeRequest = require('../models/ExchangeRequest');
const User = require('../models/User');

exports.createReview = async (req, res) => {
  try {
    const { exchangeRequestId, rating, comment } = req.body;

    if (!exchangeRequestId || !rating) {
      return res.status(400).json({ message: 'Exchange request ID and rating are required.' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
    }

    const exchangeRequest = await ExchangeRequest.findById(exchangeRequestId);
    if (!exchangeRequest) {
      return res.status(404).json({ message: 'Exchange request not found.' });
    }

    if (exchangeRequest.status !== 'Completed') {
      return res.status(400).json({ message: 'You can only review completed exchanges.' });
    }

    const userId = req.user._id.toString();
    if (
      exchangeRequest.sender.toString() !== userId &&
      exchangeRequest.receiver.toString() !== userId
    ) {
      return res.status(403).json({ message: 'You are not a participant in this exchange.' });
    }

    // Determine who the reviewee is (the other person)
    const revieweeId =
      exchangeRequest.sender.toString() === userId
        ? exchangeRequest.receiver
        : exchangeRequest.sender;

    // Check for existing review by this user for this exchange
    const existingReview = await Review.findOne({
      reviewer: req.user._id,
      exchangeRequest: exchangeRequestId,
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this exchange.' });
    }

    const review = await Review.create({
      reviewer: req.user._id,
      reviewee: revieweeId,
      exchangeRequest: exchangeRequestId,
      rating,
      comment: comment || '',
    });

    // Update the reviewee's average rating
    const allReviews = await Review.find({ reviewee: revieweeId });
    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await User.findByIdAndUpdate(revieweeId, {
      rating: Math.round(avgRating * 10) / 10,
    });

    const populated = await Review.findById(review._id)
      .populate('reviewer', 'fullName email profileImage')
      .populate('reviewee', 'fullName email profileImage');

    return res.status(201).json({ message: 'Review submitted.', review: populated });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already reviewed this exchange.' });
    }
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.getReviewsForUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const reviews = await Review.find({ reviewee: userId })
      .populate('reviewer', 'fullName email profileImage')
      .populate('reviewee', 'fullName email profileImage')
      .populate('exchangeRequest', 'senderSkill receiverSkill')
      .sort({ createdAt: -1 });

    const averageRating =
      reviews.length > 0
        ? Math.round(
            (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10
          ) / 10
        : 0;

    return res.status(200).json({
      reviews,
      total: reviews.length,
      averageRating,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};
