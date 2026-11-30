const User = require('../models/User');
const Skill = require('../models/Skill');
const ExchangeRequest = require('../models/ExchangeRequest');
const Session = require('../models/Session');
const Report = require('../models/Report');
const Review = require('../models/Review');

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalSkills, totalExchanges, completedExchanges, totalSessions, totalReviews, pendingReports, activeUsers] =
      await Promise.all([
        User.countDocuments(),
        Skill.countDocuments(),
        ExchangeRequest.countDocuments(),
        ExchangeRequest.countDocuments({ status: 'Completed' }),
        Session.countDocuments(),
        Review.countDocuments(),
        Report.countDocuments({ status: 'Pending' }),
        User.countDocuments({ isActive: true }),
      ]);

    return res.status(200).json({
      stats: {
        totalUsers,
        activeUsers,
        totalSkills,
        totalExchanges,
        completedExchanges,
        pendingExchanges: await ExchangeRequest.countDocuments({ status: 'Pending' }),
        totalSessions,
        totalReviews,
        pendingReports,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';

    const filter = {};
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (req.query.role) {
      filter.role = req.query.role;
    }

    if (req.query.isActive !== undefined) {
      filter.isActive = req.query.isActive === 'true';
    }

    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments(filter);

    return res.status(200).json({
      users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;
    if (typeof isActive !== 'boolean') {
      return res.status(400).json({ message: 'isActive must be a boolean value.' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot change status of admin users.' });
    }

    user.isActive = isActive;
    await user.save();

    return res.status(200).json({
      message: isActive ? 'User reactivated.' : 'User suspended.',
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.getReports = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const reports = await Report.find(filter)
      .populate('reporter', 'fullName email profileImage')
      .populate('reportedUser', 'fullName email profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Report.countDocuments(filter);

    return res.status(200).json({
      reports,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Reviewed', 'Resolved'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be Pending, Reviewed, or Resolved.' });
    }

    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('reporter', 'fullName email profileImage')
      .populate('reportedUser', 'fullName email profileImage');

    if (!report) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    return res.status(200).json({ message: 'Report status updated.', report });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};
