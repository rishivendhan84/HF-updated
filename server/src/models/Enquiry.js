import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', default: null },
    vendorName: { type: String, default: '' },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: '' },
    eventDate: { type: String, default: '' },
    guestCount: { type: Number, default: null },
    message: { type: String, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

export default mongoose.model('Enquiry', enquirySchema);
