import mongoose from 'mongoose';

const messageLogSchema = new mongoose.Schema({
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact', required: true },
  event: { type: String, enum: ['sent', 'delivered', 'failed'], required: true },
  message: String,
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.models.MessageLog || mongoose.model('MessageLog', messageLogSchema);
