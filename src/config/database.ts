import mongoose from 'mongoose';
import config from '../config';

export const connectDatabase = async (): Promise<void> => {
  if (config.useMockDb) {
    console.log('📦 Using MOCK database (no MongoDB connection)');
    return;
  }

  try {
    await mongoose.connect(config.mongodbUri);
    console.log('✅ MongoDB connected successfully');
    
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected');
    });

  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error);
    process.exit(1);
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  if (!config.useMockDb) {
    await mongoose.disconnect();
    console.log('🔌 MongoDB disconnected');
  }
};
