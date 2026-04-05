const db = require('../db/memory');
const bcrypt = require('bcryptjs');

exports.dashboard = async (req, res) => {
  try {
    let users = 0, providers = 0, requests = 0, completed = 0;
    for (let u of db.users.values()) {
      if (u.role === 'user') users++;
      else if (u.role === 'provider') providers++;
    }
    for (let r of db.requests.values()) {
      requests++;
      if (r.status === 'done') completed++;
    }
    res.json({ users, providers, requests, completed });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.listProviders = async (req, res) => {
  try {
    const providers = [];
    for (let user of db.users.values()) {
      if (user.role === 'provider') {
        providers.push({ id: user.id, name: user.name, email: user.email, location: user.location });
      }
    }
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.createProvider = async (req, res) => {
  try {
    const { name, email, password, location } = req.body;
    for (let u of db.users.values()) {
      if (u.email === email) return res.status(400).json({ message: 'Email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const id = `${db.getNextUserId()}`;
    const user = { id, name, email, password: hash, role: 'provider', location: location || '', earnings: 0, createdAt: new Date() };
    db.users.set(id, user);
    res.status(201).json({ id, name, email, location });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateProvider = async (req, res) => {
  try {
    const provider = db.users.get(req.params.id);
    if (!provider || provider.role !== 'provider') return res.status(404).json({ message: 'Provider not found' });

    provider.name = req.body.name || provider.name;
    provider.location = req.body.location || provider.location;
    db.users.set(req.params.id, provider);
    res.json(provider);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteProvider = async (req, res) => {
  try {
    const provider = db.users.get(req.params.id);
    if (!provider || provider.role !== 'provider') return res.status(404).json({ message: 'Provider not found' });
    db.users.delete(req.params.id);
    res.json({ message: 'Provider deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
