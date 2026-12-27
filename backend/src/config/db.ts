import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase(): Promise<void> {
  if (!env.mongodbUri) {
    throw new Error('MONGODB_URI is not set');
  }
  await mongoose.connect(env.mongodbUri);
  console.log('Connected to MongoDB Atlas');
}
