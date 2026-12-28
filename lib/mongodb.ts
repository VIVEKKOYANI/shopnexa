
import mongoose from "mongoose";

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI;

// Validate environment variable
if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

// Connection cache interface
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Global cache declaration
declare global {
  var mongooseCache: MongooseCache | undefined;
}

// Reuse existing connection cache
let cached = global.mongooseCache;

if (!cached) {
  cached = global.mongooseCache = {
    conn: null,
    promise: null,
  };
}

// Database connection function
const connectDB = async (): Promise<typeof mongoose> => {
  // Return existing connection
  if (cached!.conn) {
    return cached!.conn;
  }

  // Create new connection
  if (!cached!.promise) {
    cached!.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached!.conn = await cached!.promise;
    console.log("MongoDB Connected Successfully");

    return cached!.conn;
  } catch (error) {
    cached!.promise = null;
    console.error("MongoDB Connection Failed:", error);
    throw error;
  }
};

export default connectDB;
