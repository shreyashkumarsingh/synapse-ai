import { Router, Response } from 'express';
import { Feedback } from '../models/Feedback';
import { requireAuth, AuthRequest } from '../middlewares/auth';

const router = Router();

router.get('/summary', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const totalFeedback = await Feedback.countDocuments();
    
    // Aggregate by Category
    const categoryStats = await Feedback.aggregate([
      { $group: { _id: '$aiInsights.category', count: { $sum: 1 } } }
    ]);

    // Aggregate by Sentiment
    const sentimentStats = await Feedback.aggregate([
      { $group: { _id: '$aiInsights.sentiment', count: { $sum: 1 } } }
    ]);

    // Recent feedback
    const recent = await Feedback.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      total: totalFeedback,
      categories: categoryStats.map(c => ({ name: c._id, value: c.count })),
      sentiments: sentimentStats.map(s => ({ name: s._id, value: s.count })),
      recent
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
