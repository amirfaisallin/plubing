const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
  issueType: { type: String, required: true },
  urgency: { type: String, required: true },
  propertyType: { type: String, required: true },
  estimateMin: Number,
  estimateMax: Number,
  name: String,
  phone: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quote', quoteSchema);
