import { Router } from 'express';
import mongoose from 'mongoose';
import Review from '../models/Review.js';
import Vendor from '../models/Vendor.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();

// GET /api/reviews/:vendorId — list reviews for a vendor
router.get(
  '/:vendorId',
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.vendorId)) {
      return res.status(400).json({ error: 'Invalid vendor id' });
    }
    const reviews = await Review.find({ vendor: req.params.vendorId }).sort({ createdAt: -1 }).lean();
    res.json(reviews);
  })
);

// POST /api/reviews — create a review and refresh the vendor's rating
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { vendorId, authorName, rating, title, body } = req.body;
    if (!vendorId || !authorName || !rating || !body) {
      return res.status(400).json({ error: 'vendorId, authorName, rating and body are required' });
    }
    if (!mongoose.isValidObjectId(vendorId)) {
      return res.status(400).json({ error: 'Invalid vendor id' });
    }
    const vendor = await Vendor.findById(vendorId);
    if (!vendor) return res.status(404).json({ error: 'Vendor not found' });

    const review = await Review.create({
      vendor: vendorId,
      authorName,
      rating: Math.min(5, Math.max(1, Number(rating))),
      title: title || '',
      body,
    });

    // Recompute aggregate rating
    const agg = await Review.aggregate([
      { $match: { vendor: vendor._id } },
      { $group: { _id: '$vendor', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);
    if (agg.length) {
      vendor.rating = Math.round(agg[0].avg * 10) / 10;
      vendor.reviewCount = agg[0].count;
      await vendor.save();
    }

    res.status(201).json(review);
  })
);

export default router;
