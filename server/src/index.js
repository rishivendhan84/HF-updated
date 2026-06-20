import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { connectDB, isUsingMemoryServer } from './config/db.js';
import { notFound, errorHandler } from './middleware/error.js';

import categoriesRouter from './routes/categories.js';
import vendorsRouter from './routes/vendors.js';
import reviewsRouter from './routes/reviews.js';
import enquiriesRouter from './routes/enquiries.js';
import realWeddingsRouter from './routes/realWeddings.js';
import authRouter from './routes/auth.js';

import { ensureSeeded } from './seed/seed.js';

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Light rate limit on write-heavy / public POST endpoints
const writeLimiter = rateLimit({ windowMs: 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false });
app.use(['/api/enquiries', '/api/reviews', '/api/auth'], writeLimiter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'Happy', memoryDb: isUsingMemoryServer(), time: new Date().toISOString() });
});

app.use('/api/categories', categoriesRouter);
app.use('/api/vendors', vendorsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/enquiries', enquiriesRouter);
app.use('/api/real-weddings', realWeddingsRouter);
app.use('/api/auth', authRouter);

app.use(notFound);
app.use(errorHandler);

async function start() {
  await connectDB();
  // If running on the in-memory DB (fresh each boot), seed automatically so
  // the app is browsable immediately. For a real DB this is a no-op when data exists.
  await ensureSeeded();

  app.listen(PORT, () => {
    console.log(`\n🎉 Happy API running → http://localhost:${PORT}`);
    console.log(`   Health check    → http://localhost:${PORT}/api/health\n`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
