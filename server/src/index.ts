import express from 'express';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import cors from 'cors';
import dotenv from 'dotenv';
import { seedDemoData } from './seed';
import authRoutes from './routes/auth';
import feedbackRoutes from './routes/feedback';
import analyticsRoutes from './routes/analytics';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Synapse AI Server Running' });
});

const startServer = async () => {
  let mongoUri = process.env.MONGO_URI as string;
  if (mongoUri.includes('dummy')) {
    const mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();
    console.log('Using In-Memory MongoDB for demo purposes');
  }

  mongoose.connect(mongoUri)
    .then(async () => {
      console.log('Connected to MongoDB');
      if (mongoUri.includes('127.0.0.1')) {
         await seedDemoData();
      }
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err);
    });
};

startServer();
