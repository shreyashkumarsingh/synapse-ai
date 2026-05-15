"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Feedback = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const feedbackSchema = new mongoose_1.default.Schema({
    userId: { type: mongoose_1.default.Schema.Types.ObjectId, ref: 'User', required: false },
    source: { type: String, default: 'Manual' },
    rawText: { type: String, required: true },
    aiInsights: {
        category: { type: String, enum: ['BUG', 'FEATURE', 'UX', 'PRAISE', 'UNCATEGORIZED'], default: 'UNCATEGORIZED' },
        sentiment: { type: String, enum: ['POSITIVE', 'NEUTRAL', 'NEGATIVE', 'UNKNOWN'], default: 'UNKNOWN' },
        keywords: [{ type: String }]
    },
    status: { type: String, enum: ['UNREAD', 'REVIEWED', 'PLANNED'], default: 'UNREAD' },
}, { timestamps: true });
exports.Feedback = mongoose_1.default.model('Feedback', feedbackSchema);
//# sourceMappingURL=Feedback.js.map