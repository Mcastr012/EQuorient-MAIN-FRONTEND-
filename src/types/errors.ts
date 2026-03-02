export interface MongooseError extends Error {
  keyValue?: Record<string, unknown>;
  errors?: Record<string, { message: string }>;
}
