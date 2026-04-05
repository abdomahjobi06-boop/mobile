const express = require('express');
const { check } = require('express-validator');
const { register, login, updateProfile } = require('../controllers/authController');
const { authenticate } = require('../middlewares/authMiddleware');
const router = express.Router();

router.post('/register', [
  check('name', 'Name is required').notEmpty(),
  check('email', 'Valid email is required').isEmail(),
  check('password', 'Password 6+ chars').isLength({ min: 6 }),
  check('role', 'Role must be user/provider/admin').isIn(['user', 'provider', 'admin'])
], register);

router.post('/login', [
  check('email', 'Valid email is required').isEmail(),
  check('password', 'Password required').exists()
], login);

router.put('/profile', authenticate, [
  check('name', 'Name is required').optional().notEmpty(),
  check('email', 'Valid email is required').optional().isEmail(),
  check('password', 'Password 6+ chars').optional().isLength({ min: 6 }),
  check('role', 'Role must be user/provider/admin').optional().isIn(['user', 'provider', 'admin'])
], updateProfile);

module.exports = router;
