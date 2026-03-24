const crypto = require('crypto');
const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const Razorpay = require('razorpay');

dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5001);

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || process.env.NG_APP_RAZORPAY_KEY_ID || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';
const FRONTEND_ORIGINS = (process.env.FRONTEND_ORIGINS || process.env.FRONTEND_ORIGIN || 'http://localhost:4200,http://localhost:4300')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const razorpayClient = RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET
  ? new Razorpay({ key_id: RAZORPAY_KEY_ID, key_secret: RAZORPAY_KEY_SECRET })
  : null;

const confirmedBookings = [];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || FRONTEND_ORIGINS.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`Origin not allowed by CORS: ${origin}`));
  },
  credentials: false
}));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    razorpayConfigured: Boolean(razorpayClient),
    frontendOrigins: FRONTEND_ORIGINS
  });
});

app.post('/create-order', async (req, res) => {
  try {
    if (!razorpayClient) {
      return res.status(500).json({ success: false, message: 'Razorpay server is not configured.' });
    }

    const { amount, currency = 'INR', receipt, booking, user } = req.body || {};

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid payment amount.' });
    }

    if (!booking?.destinationName || !booking?.packageName || !user?.uid) {
      return res.status(400).json({ success: false, message: 'Missing booking or user metadata.' });
    }

    const order = await razorpayClient.orders.create({
      amount: Math.round(amount),
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
      notes: {
        userId: String(user.uid),
        destination: String(booking.destinationName),
        package: String(booking.packageName),
        travelDate: String(booking.travelDate || '')
      }
    });

    return res.json({
      success: true,
      keyId: RAZORPAY_KEY_ID,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error?.message || 'Failed to create payment order.'
    });
  }
});

app.post('/verify-payment', (req, res) => {
  try {
    if (!razorpayClient) {
      return res.status(500).json({ success: false, message: 'Razorpay server is not configured.' });
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      booking,
      user
    } = req.body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Missing Razorpay payment fields.' });
    }

    if (!booking?.destinationName || !booking?.packageName || !user?.uid) {
      return res.status(400).json({ success: false, message: 'Missing booking or user details.' });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature.' });
    }

    const confirmedBooking = {
      ...booking,
      userId: user.uid,
      status: 'Confirmed',
      paymentId: razorpay_payment_id,
      paymentOrderId: razorpay_order_id,
      confirmedAt: new Date().toISOString()
    };

    confirmedBookings.unshift(confirmedBooking);

    return res.json({
      success: true,
      message: 'Payment verified and booking confirmed.',
      confirmedBooking
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error?.message || 'Payment verification failed.'
    });
  }
});

app.get('/bookings/:userId', (req, res) => {
  const { userId } = req.params;
  const bookings = confirmedBookings.filter((booking) => booking.userId === userId);
  res.json({ success: true, bookings });
});

app.listen(PORT, () => {
  console.log(`Razorpay backend running on http://localhost:${PORT}`);
});
