const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  serviceType: { type: String, required: true },
  description: { type: String },
  location: { type: String, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'in-progress', 'done', 'cancelled'], default: 'pending' },
  price: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
