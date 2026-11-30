const ExchangeRequest = require('../models/ExchangeRequest');
const User = require('../models/User');
const Notification = require('../models/Notification');

const createNotification = async (userId, type, message, relatedId) => {
  try {
    await Notification.create({ user: userId, type, message, relatedId });
  } catch (err) {
    console.error('Failed to create notification:', err.message);
  }
};

exports.sendRequest = async (req, res) => {
  try {
    const { receiverId, senderSkill, receiverSkill, message } = req.body;

    if (!receiverId || !senderSkill || !receiverSkill) {
      return res.status(400).json({ message: 'Receiver, sender skill, and receiver skill are required.' });
    }

    if (receiverId === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot send a request to yourself.' });
    }

    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: 'Receiver not found.' });
    }

    // Check for existing active request between these users
    const existingRequest = await ExchangeRequest.findOne({
      $or: [
        { sender: req.user._id, receiver: receiverId },
        { sender: receiverId, receiver: req.user._id },
      ],
      status: { $in: ['Pending', 'Accepted'] },
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'An active exchange request already exists between you and this user.' });
    }

    const exchangeRequest = await ExchangeRequest.create({
      sender: req.user._id,
      receiver: receiverId,
      senderSkill,
      receiverSkill,
      message: message || '',
    });

    const populated = await ExchangeRequest.findById(exchangeRequest._id)
      .populate('sender', 'fullName email profileImage')
      .populate('receiver', 'fullName email profileImage');

    await createNotification(
      receiverId,
      'exchange_request',
      `${req.user.fullName} sent you a skill exchange request: offering "${senderSkill}" for your "${receiverSkill}"`,
      exchangeRequest._id
    );

    return res.status(201).json({ message: 'Exchange request sent.', request: populated });
  } catch (error) {
    console.error('Send request error:', error.message);
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.getReceivedRequests = async (req, res) => {
  try {
    const requests = await ExchangeRequest.find({ receiver: req.user._id })
      .populate('sender', 'fullName email profileImage rating completedExchanges teachSkills learnSkills')
      .populate('receiver', 'fullName email profileImage')
      .sort({ createdAt: -1 });

    return res.status(200).json({ requests });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.getSentRequests = async (req, res) => {
  try {
    const requests = await ExchangeRequest.find({ sender: req.user._id })
      .populate('sender', 'fullName email profileImage')
      .populate('receiver', 'fullName email profileImage rating completedExchanges teachSkills learnSkills')
      .sort({ createdAt: -1 });

    return res.status(200).json({ requests });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.acceptRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Exchange request not found.' });
    }

    if (request.receiver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the receiver can accept this request.' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ message: `Cannot accept a request with status "${request.status}".` });
    }

    request.status = 'Accepted';
    await request.save();

    const populated = await ExchangeRequest.findById(request._id)
      .populate('sender', 'fullName email profileImage')
      .populate('receiver', 'fullName email profileImage');

    await createNotification(
      request.sender,
      'request_accepted',
      `${req.user.fullName} accepted your skill exchange request!`,
      request._id
    );

    return res.status(200).json({ message: 'Request accepted.', request: populated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.rejectRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Exchange request not found.' });
    }

    if (request.receiver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the receiver can reject this request.' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ message: `Cannot reject a request with status "${request.status}".` });
    }

    request.status = 'Rejected';
    await request.save();

    const populated = await ExchangeRequest.findById(request._id)
      .populate('sender', 'fullName email profileImage')
      .populate('receiver', 'fullName email profileImage');

    await createNotification(
      request.sender,
      'request_rejected',
      `${req.user.fullName} declined your skill exchange request.`,
      request._id
    );

    return res.status(200).json({ message: 'Request rejected.', request: populated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.cancelRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Exchange request not found.' });
    }

    if (request.sender.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the sender can cancel this request.' });
    }

    if (!['Pending', 'Accepted'].includes(request.status)) {
      return res.status(400).json({ message: `Cannot cancel a request with status "${request.status}".` });
    }

    request.status = 'Cancelled';
    await request.save();

    const populated = await ExchangeRequest.findById(request._id)
      .populate('sender', 'fullName email profileImage')
      .populate('receiver', 'fullName email profileImage');

    await createNotification(
      request.receiver,
      'request_cancelled',
      `${req.user.fullName} cancelled the skill exchange request.`,
      request._id
    );

    return res.status(200).json({ message: 'Request cancelled.', request: populated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.completeRequest = async (req, res) => {
  try {
    const request = await ExchangeRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Exchange request not found.' });
    }

    const userId = req.user._id.toString();
    if (request.sender.toString() !== userId && request.receiver.toString() !== userId) {
      return res.status(403).json({ message: 'Only participants can complete this request.' });
    }

    if (request.status !== 'Accepted') {
      return res.status(400).json({ message: 'Only accepted requests can be marked as completed.' });
    }

    request.status = 'Completed';
    await request.save();

    // Increment completedExchanges for both users
    await User.findByIdAndUpdate(request.sender, { $inc: { completedExchanges: 1 } });
    await User.findByIdAndUpdate(request.receiver, { $inc: { completedExchanges: 1 } });

    const otherUserId =
      request.sender.toString() === userId ? request.receiver : request.sender;

    const populated = await ExchangeRequest.findById(request._id)
      .populate('sender', 'fullName email profileImage')
      .populate('receiver', 'fullName email profileImage');

    await createNotification(
      otherUserId,
      'request_completed',
      `${req.user.fullName} marked the skill exchange as completed!`,
      request._id
    );

    return res.status(200).json({ message: 'Exchange completed!', request: populated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};
