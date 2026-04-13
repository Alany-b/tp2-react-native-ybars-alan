import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/test";

export const startDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    // await mongoose.connection.dropDatabase();
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
