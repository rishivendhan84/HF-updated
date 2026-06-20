import { Router } from 'express';
import Category from '../models/Category.js';
import Vendor from '../models/Vendor.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();

// GET /api/categories — all categories with a live vendor count
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const categories = await Category.find().sort({ order: 1, name: 1 }).lean();
    const counts = await Vendor.aggregate([
      { $group: { _id: '$categorySlug', count: { $sum: 1 } } },
    ]);
    const countMap = Object.fromEntries(counts.map((c) => [c._id, c.count]));
    res.json(categories.map((c) => ({ ...c, vendorCount: countMap[c.slug] || 0 })));
  })
);

// GET /api/categories/:slug
router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const category = await Category.findOne({ slug: req.params.slug }).lean();
    if (!category) return res.status(404).json({ error: 'Category not found' });
    const vendorCount = await Vendor.countDocuments({ categorySlug: category.slug });
    res.json({ ...category, vendorCount });
  })
);

export default router;
