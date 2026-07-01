require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const taskRoutes = require('./routes/taskRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// ─── Routes ───────────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use('/api/tasks', taskRoutes);

// ─── Error Handlers ───────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Database Connection ──────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

async function getMongoUri() {
  const envUri = process.env.MONGO_URI;

  // If a real URI is set in .env, use it (Atlas or local mongod)
  if (envUri && !envUri.includes('localhost')) {
    return envUri;
  }

  // Try local MongoDB first
  if (envUri && envUri.includes('localhost')) {
    // Test connectivity briefly — if it fails, fall back to in-memory
    try {
      await mongoose.connect(envUri, { serverSelectionTimeoutMS: 2000 });
      console.log('✅ Connected to local MongoDB');
      return null; // already connected
    } catch {
      console.warn('⚠️  Local MongoDB not reachable — falling back to in-memory server');
      await mongoose.disconnect();
    }
  }

  // Fall back to mongodb-memory-server (dev only)
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const memServer = await MongoMemoryServer.create();
    const uri = memServer.getUri();
    console.log('🧠 Using in-memory MongoDB (development)');
    console.log('   Note: data will be lost when server restarts');
    console.log('   Set MONGO_URI in .env to use a persistent database');

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await memServer.stop();
      process.exit(0);
    });

    return uri;
  } catch (err) {
    console.error('❌ Could not start in-memory MongoDB:', err.message);
    process.exit(1);
  }
}

async function start() {
  const uri = await getMongoUri();

  if (uri) {
    await mongoose.connect(uri);
    const safeUri = uri.replace(/\/\/[^@]+@/, '//<credentials>@');
    console.log(`✅ MongoDB connected: ${safeUri}`);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📋 Health check: http://localhost:${PORT}/api/health`);
  });
}

start().catch((err) => {
  console.error('❌ Failed to start server:', err.message);
  process.exit(1);
});

module.exports = app;
