const express = require('express');
const router = express.Router();
const Quote = require('../models/Quote');

const estimates = {
  leak:   { emergency: [180,450], today: [120,320], week: [89,250], plan: [85,200] },
  drain:  { emergency: [150,300], today: [95,200],  week: [75,160], plan: [70,140] },
  heater: { emergency: [250,600], today: [180,450], week: [120,380], plan: [110,350] },
  pipes:  { emergency: [300,800], today: [200,500], week: [150,400], plan: [120,380] }
};

// GET /api/quotes
router.get('/', async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/quotes
router.post('/', async (req, res) => {
  try {
    const { issueType, urgency, propertyType, name, phone } = req.body;
    if (!issueType || !urgency || !propertyType) {
      return res.status(400).json({ error: 'issueType, urgency, and propertyType are required' });
    }

    const range = estimates[issueType]?.[urgency] || [100, 300];
    const quote = await Quote.create({
      issueType, urgency, propertyType,
      estimateMin: range[0], estimateMax: range[1],
      name, phone
    });

    res.status(201).json({
      success: true,
      estimate: `$${range[0]} – $${range[1]}`,
      quote
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

module.exports = router;
