const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { sendBookingEmail } = require('../middleware/email');

// POST /api/bookings — create new booking
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, phone, service, date, time } = req.body;
    if (!firstName || !lastName || !phone || !service || !date || !time) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const booking = await Booking.create({ firstName, lastName, phone, service, date, time });

    // Send email notification (non-blocking)
    sendBookingEmail(booking).catch(err => console.log('Email error:', err));

    res.status(201).json({ success: true, message: 'Booking confirmed!', booking });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// GET /api/bookings — get all (admin use)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PATCH /api/bookings/:id — update status
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
