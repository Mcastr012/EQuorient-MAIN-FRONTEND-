const requiredEnvVars = ['MONGO_URI'];

export const validateEnv = (): void => {
  const missing = requiredEnvVars.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    );
  }

  if (process.env.NODE_ENV === 'production' && !process.env.OPENAI_API_KEY) {
    console.warn('Warning: OPENAI_API_KEY not set. Chat features will not work.');
  }
};
