const express = require('express');
const { check } = require('express-validator');
const serviceController = require('../controllers/serviceController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/requests', authenticate, authorize('user'), [
  check('serviceType', 'Service type required').notEmpty(),
  check('location', 'Location required').notEmpty(),
  check('price', 'Price must be number').optional().isNumeric()
], serviceController.createRequest);

router.get('/requests/me', authenticate, authorize('user'), serviceController.listRequestsForUser);
router.get('/requests/me/:id', authenticate, authorize('user','admin'), serviceController.getRequestStatus);
router.get('/providers', authenticate, authorize('user'), serviceController.listAvailableProviders);
router.post('/requests/:id/complete', authenticate, authorize('user'), serviceController.confirmCompletion);
router.post('/requests/:id/rate', authenticate, authorize('user'), [check('rating', 'Rating 1-5').isInt({min:1,max:5})], serviceController.rateProvider);

module.exports = router;
