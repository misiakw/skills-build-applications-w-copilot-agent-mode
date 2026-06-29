import mongoose from 'mongoose';

const DEFAULT_MONGO_URI = 'mongodb://127.0.0.1:27017/octofit_db';

export const getMongoUri = (): string => process.env.MONGODB_URI || DEFAULT_MONGO_URI;

export const connectToDatabase = async (): Promise<string> => {
  const mongoUri = getMongoUri();
  await mongoose.connect(mongoUri);
  return mongoUri;
};

export const disconnectFromDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
};
