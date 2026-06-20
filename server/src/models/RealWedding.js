import mongoose from 'mongoose';

const realWeddingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    couple: { type: String, required: true }, // e.g. "Aarthi & Karthik"
    city: { type: String, default: 'Chennai' },
    venueName: { type: String, default: '' },
    story: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    gallery: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    featuredVendors: { type: [String], default: [] }, // vendor names credited
  },
  { timestamps: true }
);

export default mongoose.model('RealWedding', realWeddingSchema);
