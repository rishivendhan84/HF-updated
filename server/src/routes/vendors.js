import { Router } from 'express';
import Vendor from '../models/Vendor.js';
import Review from '../models/Review.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();

/**
 * GET /api/vendors
 * Query params:
 *   category   category slug
 *   area       Chennai area (exact)
 *   q          free-text search
 *   minPrice / maxPrice   INR range on startingPrice
 *   minRating  minimum rating
 *   sort       'featured' | 'rating' | 'price_low' | 'price_high' | 'newest'
 *   page, limit  pagination
 */
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const {
      category,
      area,
      q,
      minPrice,
      maxPrice,
      minRating,
      sort = 'featured',
      page = 1,
      limit = 12,
    } = req.query;

    const filter = {};
    if (category) filter.categorySlug = category;
    if (area) filter.area = area;
    if (minRating) filter.rating = { $gte: Number(minRating) };
    if (minPrice || maxPrice) {
      filter.startingPrice = {};
      if (minPrice) filter.startingPrice.$gte = Number(minPrice);
      if (maxPrice) filter.startingPrice.$lte = Number(maxPrice);
    }
    if (q && q.trim()) {
      const rx = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: rx }, { tagline: rx }, { area: rx }, { tags: rx }, { about: rx }];
    }

    const sortMap = {
      featured: { featured: -1, rating: -1 },
      rating: { rating: -1, reviewCount: -1 },
      price_low: { startingPrice: 1 },
      price_high: { startingPrice: -1 },
      newest: { createdAt: -1 },
    };

    const pageNum = Math.max(1, Number(page));
    const perPage = Math.min(48, Math.max(1, Number(limit)));

    const [items, total] = await Promise.all([
      Vendor.find(filter)
        .sort(sortMap[sort] || sortMap.featured)
        .skip((pageNum - 1) * perPage)
        .limit(perPage)
        .lean(),
      Vendor.countDocuments(filter),
    ]);

    res.json({
      items,
      total,
      page: pageNum,
      pages: Math.ceil(total / perPage),
      hasMore: pageNum * perPage < total,
    });
  })
);

// GET /api/vendors/featured — for the homepage
router.get(
  '/featured',
  asyncHandler(async (req, res) => {
    const limit = Math.min(12, Number(req.query.limit) || 8);
    const items = await Vendor.find({ featured: true }).sort({ rating: -1 }).limit(limit).lean();
    res.json(items);
  })
);

// GET /api/vendors/areas — distinct Chennai areas with counts (for filters)
router.get(
  '/areas',
  asyncHandler(async (req, res) => {
    const match = {};
    if (req.query.category) match.categorySlug = req.query.category;
    const areas = await Vendor.aggregate([
      { $match: match },
      { $group: { _id: '$area', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    res.json(areas.map((a) => ({ area: a._id, count: a.count })));
  })
);

// GET /api/vendors/:slug — full detail + reviews
router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const vendor = await Vendor.findOne({ slug: req.params.slug })
      .populate('category', 'name slug icon')
      .lean();
    if (!vendor) return res.status(404).json({ error: 'Vendor not found' });

    const reviews = await Review.find({ vendor: vendor._id }).sort({ createdAt: -1 }).lean();

    // A few similar vendors in the same category
    const similar = await Vendor.find({
      categorySlug: vendor.categorySlug,
      _id: { $ne: vendor._id },
    })
      .sort({ rating: -1 })
      .limit(4)
      .lean();

    res.json({ ...vendor, reviews, similar });
  })
);

export default router;
