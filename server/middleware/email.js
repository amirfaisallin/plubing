const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendBookingEmail = async (booking) => {
  // Email to owner
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.OWNER_EMAIL,
    subject: `🔧 New Booking: ${booking.service} — ${booking.firstName} ${booking.lastName}`,
    html: `
      <h2>New Booking Received</h2>
      <p><b>Name:</b> ${booking.firstName} ${booking.lastName}</p>
      <p><b>Phone:</b> ${booking.phone}</p>
      <p><b>Service:</b> ${booking.service}</p>
      <p><b>Date:</b> ${booking.date}</p>
      <p><b>Time:</b> ${booking.time}</p>
    `
  });
};

module.exports = { sendBookingEmail };
