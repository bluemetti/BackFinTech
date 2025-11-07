export interface Config {
  nodeEnv: string;
  port: number;
  mongodbUri: string;
  useMockDb: boolean;
  corsOrigin: string;
}

const config: Config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3001', 10),
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/fintech_financing',
  useMockDb: process.env.USE_MOCK_DB === 'true',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
};

export default config;
