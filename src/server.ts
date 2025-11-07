import './env'; // Load .env FIRST
import app from './app';
import config from './config';
import { connectDatabase } from './config/database';

const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();

    // Start server
    app.listen(config.port, () => {
      console.log('🚀 ================================');
      console.log(`🚀 Server running on port ${config.port}`);
      console.log(`🚀 Environment: ${config.nodeEnv}`);
      console.log(`🚀 API Docs: http://localhost:${config.port}/api-docs`);
      console.log(`🚀 Mock Mode: ${config.useMockDb ? 'ON' : 'OFF'}`);
      console.log('🚀 ================================');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('👋 SIGINT signal received: closing HTTP server');
  process.exit(0);
});

startServer();
