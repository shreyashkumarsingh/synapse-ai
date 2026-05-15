import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  source: { type: String, default: 'Manual' },
  rawText: { type: String, required: true },
  aiInsights: {
    category: { type: String, enum: ['BUG', 'FEATURE', 'UX', 'PRAISE', 'UNCATEGORIZED'], default: 'UNCATEGORIZED' },
    sentiment: { type: String, enum: ['POSITIVE', 'NEUTRAL', 'NEGATIVE', 'UNKNOWN'], default: 'UNKNOWN' },
    keywords: [{ type: String }]
  },
  status: { type: String, enum: ['UNREAD', 'REVIEWED', 'PLANNED'], default: 'UNREAD' },
}, { timestamps: true });

export const Feedback = mongoose.model('Feedback', feedbackSchema);
