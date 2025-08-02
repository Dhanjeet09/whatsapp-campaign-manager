import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true, unique: true },
  totalSent: { type: Number, default: 0 },
  totalFailed: { type: Number, default: 0 },
  totalClicked: { type: Number, default: 0 },
  lastUpdated: { type: Date, default: Date.now },
});

export default mongoose.models.Analytics || mongoose.model('Analytics', analyticsSchema);
