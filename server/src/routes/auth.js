import { Router } from 'express';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { signToken, requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();

// POST /api/auth/register
router.post(
  '/register',
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'An account with this email already exists' });

    const user = new User({ name, email });
    await user.setPassword(password);
    await user.save();

    res.status(201).json({ token: signToken(user._id), user: user.toSafeJSON() });
  })
);

// POST /api/auth/login
router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const ok = await user.verifyPassword(password);
    if (!ok) return res.status(401).json({ error: 'Invalid email or password' });

    res.json({ token: signToken(user._id), user: user.toSafeJSON() });
  })
);

// GET /api/auth/me
router.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json({ user: req.user.toSafeJSON() });
  })
);

// POST /api/auth/shortlist/:vendorId — toggle a vendor in the user's shortlist
router.post(
  '/shortlist/:vendorId',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { vendorId } = req.params;
    if (!mongoose.isValidObjectId(vendorId)) return res.status(400).json({ error: 'Invalid vendor id' });

    const user = req.user;
    const idx = user.shortlist.findIndex((v) => v.toString() === vendorId);
    if (idx >= 0) user.shortlist.splice(idx, 1);
    else user.shortlist.push(vendorId);
    await user.save();

    res.json({ shortlist: user.shortlist });
  })
);

// GET /api/auth/shortlist — populated shortlist
router.get(
  '/shortlist',
  requireAuth,
  asyncHandler(async (req, res) => {
    await req.user.populate('shortlist');
    res.json(req.user.shortlist);
  })
);

export default router;
