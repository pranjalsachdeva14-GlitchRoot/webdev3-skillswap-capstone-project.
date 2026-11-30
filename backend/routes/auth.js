const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { register, login, logout, getMe, registerValidation, loginValidation } = require('../controllers/authController');

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.post('/logout', logout);
router.get('/me', auth, getMe);

module.exports = router;
