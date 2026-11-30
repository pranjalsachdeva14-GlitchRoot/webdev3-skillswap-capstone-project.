const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Report = require('../models/Report');

// Get current user's profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Update current user's profile
router.put('/profile', auth, async (req, res) => {
  try {
    const allowedUpdates = [
      'fullName', 'bio', 'institution', 'profileImage',
      'teachSkills', 'learnSkills', 'experienceLevel',
      'availability', 'learningMode',
    ];

    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({ message: 'Profile updated.', user });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Change password
router.put('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current password and new password are required.' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({ message: 'Password changed successfully.' });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Get user by ID (public)
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Search users
router.get('/', auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const filter = { _id: { $ne: req.user._id }, isActive: true };

    if (req.query.search) {
      filter.$or = [
        { fullName: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
        { teachSkills: { $regex: req.query.search, $options: 'i' } },
        { learnSkills: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    if (req.query.experienceLevel) {
      filter.experienceLevel = req.query.experienceLevel;
    }

    if (req.query.learningMode) {
      filter.learningMode = req.query.learningMode;
    }

    const users = await User.find(filter).sort({ rating: -1 }).skip(skip).limit(limit);
    const total = await User.countDocuments(filter);

    return res.status(200).json({
      users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Report a user
router.post('/:id/report', auth, async (req, res) => {
  try {
    const { reason, description } = req.body;

    if (!reason) {
      return res.status(400).json({ message: 'Reason is required.' });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot report yourself.' });
    }

    const targetUser = await User.findById(req.params.id);
    if (!targetUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const report = await Report.create({
      reporter: req.user._id,
      reportedUser: req.params.id,
      reason,
      description: description || '',
    });

    return res.status(201).json({ message: 'Report submitted.', report });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

module.exports = router;
