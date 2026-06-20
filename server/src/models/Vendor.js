import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true }, // INR
    unit: { type: String, default: 'package' }, // e.g. "per plate", "per day"
    includes: { type: [String], default: [] },
  },
  { _id: false }
);

const vendorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    categorySlug: { type: String, required: true, index: true },

    // Location
    city: { type: String, default: 'Chennai', index: true },
    area: { type: String, required: true, index: true }, // e.g. "T. Nagar"
    address: { type: String, default: '' },

    // Marketing copy
    tagline: { type: String, default: '' },
    about: { type: String, default: '' },
    highlights: { type: [String], default: [] },
    services: { type: [String], default: [] },

    // Pricing
    startingPrice: { type: Number, required: true }, // INR
    priceUnit: { type: String, default: 'package' },
    priceTier: { type: String, enum: ['$', '$$', '$$$', '$$$$'], default: '$$' },
    packages: { type: [packageSchema], default: [] },

    // Media
    coverImage: { type: String, default: '' },
    gallery: { type: [String], default: [] },

    // Social proof
    rating: { type: Number, default: 0 }, // 0–5
    reviewCount: { type: Number, default: 0 },

    // Capacity (venues) — optional
    capacityMin: { type: Number, default: null },
    capacityMax: { type: Number, default: null },

    // Contact
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    website: { type: String, default: '' },

    // Flags
    featured: { type: Boolean, default: false, index: true },
    verified: { type: Boolean, default: true },

    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

// Text index powers the global search bar.
vendorSchema.index({ name: 'text', tagline: 'text', about: 'text', area: 'text', tags: 'text' });

export default mongoose.model('Vendor', vendorSchema);
