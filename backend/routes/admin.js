const express = require('express');
const { check } = require('express-validator');
const adminController = require('../controllers/adminController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/dashboard', authenticate, authorize('admin'), adminController.dashboard);
router.get('/providers', authenticate, authorize('admin'), adminController.listProviders);
router.post('/providers', authenticate, authorize('admin'), [
  check('name', 'Name required').notEmpty(),
  check('email', 'Valid email required').isEmail(),
  check('password', 'Password 6+').isLength({ min: 6 })
], adminController.createProvider);
router.put('/providers/:id', authenticate, authorize('admin'), adminController.updateProvider);
router.delete('/providers/:id', authenticate, authorize('admin'), adminController.deleteProvider);

module.exports = router;
