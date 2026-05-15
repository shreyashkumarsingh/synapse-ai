"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeFeedback = void 0;
const generative_ai_1 = require("@google/generative-ai");
const analyzeFeedback = async (text) => {
    try {
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'dummy_api_key_replace_me') {
            console.warn('Using fallback AI logic. Please provide a valid GEMINI_API_KEY.');
            // Fallback logic for when API key is missing
            return {
                category: text.toLowerCase().includes('bug') ? 'BUG' : 'FEATURE',
                sentiment: text.toLowerCase().includes('bad') ? 'NEGATIVE' : 'POSITIVE',
                keywords: ['fallback', 'test']
            };
        }
        const genAI = new generative_ai_1.GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", generationConfig: { responseMimeType: "application/json" } });
        const prompt = `
      You are an expert product manager. Analyze the following user feedback. 
      Respond ONLY with a valid JSON object containing exactly three keys: 
      'category' (choose from BUG, FEATURE, UX, PRAISE), 
      'sentiment' (choose from POSITIVE, NEUTRAL, NEGATIVE), 
      and 'keywords' (array of 1-3 lowercase relevant tags). 
      Feedback: "${text}"
    `;
        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        return JSON.parse(responseText);
    }
    catch (error) {
        console.error("AI Analysis failed:", error);
        return {
            category: 'UNCATEGORIZED',
            sentiment: 'UNKNOWN',
            keywords: []
        };
    }
};
exports.analyzeFeedback = analyzeFeedback;
//# sourceMappingURL=ai.service.js.map