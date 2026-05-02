const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { uploadDir } = require('./utils/helpers');
const connectDB = require('./config/db');
const destinationRoutes = require('./routes/destinationRoutes');

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5001);
const FRONTEND_ORIGINS = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173,http://localhost:4300,http://localhost:4200')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const isAllowedOrigin = (origin) => {
  if (!origin || FRONTEND_ORIGINS.includes(origin)) {
    return true;
  }

  try {
    const { hostname, protocol } = new URL(origin);
    return (
      protocol === 'http:' &&
      ['localhost', '127.0.0.1', '::1'].includes(hostname)
    );
  } catch {
    return false;
  }
};

app.use(cors({
  origin: (origin, callback) => {
    if (isAllowedOrigin(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`Origin not allowed by CORS: ${origin}`));
  },
}));
app.use(express.json({ limit: '12mb' }));
app.use('/uploads', express.static(uploadDir));

// Health Route
app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'Sikkim monastery tourism information API',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    frontendOrigins: FRONTEND_ORIGINS,
  });
});

// API Routes
app.use('/api/destinations', destinationRoutes);

// Connect to Database and start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`TravelHub API running on http://localhost:${PORT}`);
  });
});
