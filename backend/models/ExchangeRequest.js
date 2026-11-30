const mongoose = require('mongoose');

const exchangeRequestSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    senderSkill: {
      type: String,
      required: [true, 'Sender skill is required'],
      trim: true,
    },
    receiverSkill: {
      type: String,
      required: [true, 'Receiver skill is required'],
      trim: true,
    },
    message: {
      type: String,
      default: '',
      maxlength: [500, 'Message cannot exceed 500 characters'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected', 'Cancelled', 'Completed'],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

exchangeRequestSchema.index({ sender: 1, receiver: 1, status: 1 });

module.exports = mongoose.model('ExchangeRequest', exchangeRequestSchema);
