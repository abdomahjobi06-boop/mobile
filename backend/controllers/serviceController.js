const { validationResult } = require('express-validator');
const db = require('../db/memory');

exports.createRequest = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const id = `req-${db.getNextRequestId()}`;
    const newReq = {
      _id: id,
      user: req.user.id,
      provider: null,
      serviceType: req.body.serviceType,
      description: req.body.description,
      location: req.body.location,
      status: 'pending',
      price: req.body.price || 0,
      createdAt: new Date(),
      completedAt: null
    };
    db.requests.set(id, newReq);
    res.status(201).json(newReq);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.listRequestsForUser = async (req, res) => {
  try {
    const userRequests = [];
    for (let r of db.requests.values()) {
      if (r.user === req.user.id) userRequests.push(r);
    }
    res.json(userRequests.sort((a,b) => b.createdAt - a.createdAt));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.listAvailableProviders = async (req, res) => {
  try {
    const providers = [];
    for (let user of db.users.values()) {
      if (user.role === 'provider') {
        providers.push({ id: user.id, name: user.name, email: user.email, location: user.location, earnings: user.earnings });
      }
    }
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.confirmCompletion = async (req, res) => {
  try {
    const request = db.requests.get(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.user !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    request.status = 'done';
    request.completedAt = new Date();
    db.requests.set(req.params.id, request);

    const paymentId = `pay-${db.getNextPaymentId()}`;
    const payment = {
      _id: paymentId,
      serviceRequest: req.params.id,
      user: request.user,
      provider: request.provider,
      amount: request.price,
      status: 'completed',
      createdAt: new Date()
    };
    db.payments.set(paymentId, payment);

    if (request.provider) {
      const provider = db.users.get(request.provider);
      if (provider) {
        provider.earnings += request.price;
        db.users.set(request.provider, provider);
      }
    }

    res.json({ request, payment });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.rateProvider = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const request = db.requests.get(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.user !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    if (request.status !== 'done') return res.status(400).json({ message: 'Service not completed yet' });

    const reviewId = `rev-${db.getNextReviewId()}`;
    const review = {
      _id: reviewId,
      serviceRequest: req.params.id,
      user: req.user.id,
      provider: request.provider,
      rating: req.body.rating,
      comment: req.body.comment || '',
      createdAt: new Date()
    };
    db.reviews.set(reviewId, review);

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getRequestStatus = async (req, res) => {
  try {
    const request = db.requests.get(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.user !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
