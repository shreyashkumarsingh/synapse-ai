"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Feedback_1 = require("../models/Feedback");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.get('/summary', auth_1.requireAuth, async (req, res) => {
    try {
        const totalFeedback = await Feedback_1.Feedback.countDocuments();
        // Aggregate by Category
        const categoryStats = await Feedback_1.Feedback.aggregate([
            { $group: { _id: '$aiInsights.category', count: { $sum: 1 } } }
        ]);
        // Aggregate by Sentiment
        const sentimentStats = await Feedback_1.Feedback.aggregate([
            { $group: { _id: '$aiInsights.sentiment', count: { $sum: 1 } } }
        ]);
        // Recent feedback
        const recent = await Feedback_1.Feedback.find().sort({ createdAt: -1 }).limit(5);
        res.json({
            total: totalFeedback,
            categories: categoryStats.map(c => ({ name: c._id, value: c.count })),
            sentiments: sentimentStats.map(s => ({ name: s._id, value: s.count })),
            recent
        });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=analytics.js.map