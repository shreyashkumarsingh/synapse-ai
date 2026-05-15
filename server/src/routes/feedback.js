"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Feedback_1 = require("../models/Feedback");
const auth_1 = require("../middlewares/auth");
const ai_service_1 = require("../services/ai.service");
const router = (0, express_1.Router)();
router.get('/', auth_1.requireAuth, async (req, res) => {
    try {
        const feedback = await Feedback_1.Feedback.find().sort({ createdAt: -1 });
        res.json(feedback);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.post('/', auth_1.requireAuth, async (req, res) => {
    try {
        const { rawText, source } = req.body;
        // Call AI Service
        const aiInsights = await (0, ai_service_1.analyzeFeedback)(rawText);
        const feedback = await Feedback_1.Feedback.create({
            userId: req.user?.id,
            source: source || 'Manual',
            rawText,
            aiInsights
        });
        res.status(201).json(feedback);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.put('/:id', auth_1.requireAuth, async (req, res) => {
    try {
        const { status } = req.body;
        const feedback = await Feedback_1.Feedback.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!feedback) {
            res.status(404).json({ message: 'Not found' });
            return;
        }
        res.json(feedback);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.delete('/:id', auth_1.requireAuth, async (req, res) => {
    try {
        const feedback = await Feedback_1.Feedback.findByIdAndDelete(req.params.id);
        if (!feedback) {
            res.status(404).json({ message: 'Not found' });
            return;
        }
        res.json({ message: 'Deleted' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=feedback.js.map