const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getConversations,
  getMessages,
  sendMessage,
} = require('../controllers/messageController');

router.get('/conversations', auth, getConversations);
router.get('/conversations/:conversationId', auth, getMessages);
router.post('/', auth, sendMessage);

module.exports = router;
