import { Router } from 'express';
import Enquiry from '../models/Enquiry.js';
import Vendor from '../models/Vendor.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();

// POST /api/enquiries — capture a lead (vendor-specific or general)
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { vendorId, name, phone, email, eventDate, guestCount, message } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required' });
    }

    let vendorName = '';
    let vendor = null;
    if (vendorId) {
      vendor = await Vendor.findById(vendorId).lean();
      vendorName = vendor?.name || '';
    }

    const enquiry = await Enquiry.create({
      vendor: vendor?._id || null,
      vendorName,
      name,
      phone,
      email: email || '',
      eventDate: eventDate || '',
      guestCount: guestCount ? Number(guestCount) : null,
      message: message || '',
    });

    res.status(201).json({
      ok: true,
      id: enquiry._id,
      message: 'Thank you! Your enquiry has been received. The team will reach out shortly.',
    });
  })
);

export default router;
