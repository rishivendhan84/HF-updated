import { Router } from 'express';
import RealWedding from '../models/RealWedding.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();

// GET /api/real-weddings
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const items = await RealWedding.find().sort({ createdAt: -1 }).lean();
    res.json(items);
  })
);

// GET /api/real-weddings/:slug
router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const item = await RealWedding.findOne({ slug: req.params.slug }).lean();
    if (!item) return res.status(404).json({ error: 'Real wedding not found' });
    res.json(item);
  })
);

export default router;
