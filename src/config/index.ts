export interface Config {
  nodeEnv: string;
  port: number;
  mongodbUri: string;
  useMockDb: boolean;
  corsOrigin: string;
  jwtSecret?: string;
  authServiceUrl?: string;
  useMockServices: boolean;
}

const config: Config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3001', 10),
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/fintech_financing',
  useMockDb: process.env.USE_MOCK_DB === 'true',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET?.trim() || undefined,
  authServiceUrl: process.env.AUTH_SERVICE_URL?.trim() || undefined,
  useMockServices: process.env.USE_MOCK_SERVICES === 'true',
};

export default config;
