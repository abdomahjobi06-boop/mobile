const express = require('express');
const { check } = require('express-validator');
const providerController = require('../controllers/providerController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/requests/pending', authenticate, authorize('provider'), providerController.getPendingRequests);
router.post('/requests/:id/accept', authenticate, authorize('provider'), providerController.acceptRequest);
router.post('/requests/:id/reject', authenticate, authorize('provider'), providerController.rejectRequest);
router.patch('/requests/:id/status', authenticate, authorize('provider'), [check('status', 'Status is required').isIn(['in-progress','done'])], providerController.updateStatus);
router.get('/earnings', authenticate, authorize('provider'), providerController.viewEarnings);

module.exports = router;
