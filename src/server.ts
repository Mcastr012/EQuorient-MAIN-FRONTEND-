import 'dotenv/config';
import app from './app';
import connectDB from './config/db';
import { validateEnv } from './config/env';

const PORT: number = parseInt(process.env['PORT'] ?? '1337', 10);

const start = async (): Promise<void> => {
  try {
    validateEnv();
    await connectDB();

    app.listen(PORT, () => {
      console.log(`EQuorient server running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', (error as Error).message);
    process.exit(1);
  }
};

start();
