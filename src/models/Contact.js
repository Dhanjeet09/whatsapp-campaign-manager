import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  phoneNumber: {
    type: String,
    required: true,
    match: [/^\+?\d{10,15}$/, 'Invalid phone number'],
  },
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Contact || mongoose.model('Contact', contactSchema);
