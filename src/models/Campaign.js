import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  mediaUrl: String,
  scheduledTime: { type: Date, required: true },
  status: {
    type: String,
    enum: ['scheduled', 'in_progress', 'done'],
    default: 'scheduled',
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Campaign || mongoose.model('Campaign', campaignSchema);
