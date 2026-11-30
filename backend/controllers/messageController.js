const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

exports.getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    })
      .populate('participants', 'fullName email profileImage')
      .sort({ lastMessageAt: -1 });

    return res.status(200).json({ conversations });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found.' });
    }

    // Verify that the current user is a participant
    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (!isParticipant) {
      return res.status(403).json({ message: 'You are not a participant in this conversation.' });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const messages = await Message.find({ conversation: conversationId })
      .populate('sender', 'fullName email profileImage')
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limit);

    const total = await Message.countDocuments({ conversation: conversationId });

    // Mark messages as read by the current user
    await Message.updateMany(
      {
        conversation: conversationId,
        sender: { $ne: req.user._id },
        readBy: { $nin: [req.user._id] },
      },
      { $addToSet: { readBy: req.user._id } }
    );

    return res.status(200).json({
      messages,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, content, conversationId } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Message content is required.' });
    }

    let conversation;

    if (conversationId) {
      conversation = await Conversation.findById(conversationId);
      if (!conversation) {
        return res.status(404).json({ message: 'Conversation not found.' });
      }
      const isParticipant = conversation.participants.some(
        (p) => p.toString() === req.user._id.toString()
      );
      if (!isParticipant) {
        return res.status(403).json({ message: 'You are not a participant in this conversation.' });
      }
    } else if (receiverId) {
      if (receiverId === req.user._id.toString()) {
        return res.status(400).json({ message: 'You cannot message yourself.' });
      }
      // Find existing conversation between these two users
      conversation = await Conversation.findOne({
        participants: { $all: [req.user._id, receiverId], $size: 2 },
      });

      // Create new conversation if it doesn't exist
      if (!conversation) {
        conversation = await Conversation.create({
          participants: [req.user._id, receiverId],
        });
      }
    } else {
      return res.status(400).json({ message: 'Either conversationId or receiverId is required.' });
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user._id,
      content: content.trim(),
      readBy: [req.user._id],
    });

    // Update conversation with last message
    conversation.lastMessage = content.trim().substring(0, 100);
    conversation.lastMessageAt = new Date();
    await conversation.save();

    const populatedMessage = await Message.findById(message._id).populate(
      'sender',
      'fullName email profileImage'
    );

    return res.status(201).json({ message: populatedMessage, conversationId: conversation._id });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};
