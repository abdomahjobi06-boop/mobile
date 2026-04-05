const db = require('../db/memory');

exports.getPendingRequests = async (req, res) => {
  try {
    const pending = [];
    for (let r of db.requests.values()) {
      if (r.status === 'pending') pending.push(r);
    }
    res.json(pending.sort((a,b) => b.createdAt - a.createdAt));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.acceptRequest = async (req, res) => {
  try {
    const request = db.requests.get(req.params.id);
    if (!request) return res.status(404).json({ message: 'Not found' });
    if (request.status !== 'pending') return res.status(400).json({ message: 'Request already handled' });

    request.provider = req.user.id;
    request.status = 'accepted';
    db.requests.set(req.params.id, request);
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.rejectRequest = async (req, res) => {
  try {
    const request = db.requests.get(req.params.id);
    if (!request) return res.status(404).json({ message: 'Not found' });
    if (request.status !== 'pending') return res.status(400).json({ message: 'Request already handled' });

    request.status = 'cancelled';
    db.requests.set(req.params.id, request);
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const request = db.requests.get(req.params.id);
    if (!request) return res.status(404).json({ message: 'Not found' });
    if (request.provider !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const allowed = ['in-progress', 'done'];
    const status = req.body.status;
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    request.status = status;
    if (status === 'done') request.completedAt = new Date();
    db.requests.set(req.params.id, request);
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.viewEarnings = async (req, res) => {
  try {
    let earnings = 0, completedJobs = 0;
    for (let r of db.requests.values()) {
      if (r.provider === req.user.id && r.status === 'done') {
        earnings += r.price;
        completedJobs++;
      }
    }
    res.json({ earnings, completedJobs });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
