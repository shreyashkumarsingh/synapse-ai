import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { User } from './models/User';
import { Feedback } from './models/Feedback';

dotenv.config();

const dummyFeedback = [
  { rawText: "The app freezes when I try to upload a PDF.", aiInsights: { category: "BUG", sentiment: "NEGATIVE", keywords: ["freeze", "pdf", "upload"] }, status: "UNREAD" },
  { rawText: "Would love a dark mode, my eyes hurt at night!", aiInsights: { category: "FEATURE", sentiment: "NEUTRAL", keywords: ["dark mode", "ui"] }, status: "PLANNED" },
  { rawText: "The new dashboard update is incredibly fast and looks great.", aiInsights: { category: "PRAISE", sentiment: "POSITIVE", keywords: ["dashboard", "speed", "ui"] }, status: "REVIEWED" },
  { rawText: "It's hard to find the logout button, it should be in the navbar.", aiInsights: { category: "UX", sentiment: "NEGATIVE", keywords: ["logout", "navigation"] }, status: "UNREAD" },
  { rawText: "Can we get an integration with Slack?", aiInsights: { category: "FEATURE", sentiment: "NEUTRAL", keywords: ["slack", "integration"] }, status: "UNREAD" }
];

export const seedDemoData = async () => {
  try {
    await User.deleteMany({});
    await Feedback.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    const admin = await User.create({
      name: 'Demo Admin',
      email: 'demo@synapse.ai',
      passwordHash
    });

    const feedbackWithUser = dummyFeedback.map(f => ({ ...f, userId: admin._id, source: 'Seed Data' }));
    await Feedback.insertMany(feedbackWithUser);

    console.log('Database Seeded Successfully!');
  } catch (error) {
    console.error('Error seeding DB:', error);
  }
};

// Only run if called directly
if (require.main === module) {
  seedDemoData().then(() => process.exit(0));
}
