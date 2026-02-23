import mongoose from "mongoose";

export async function connectDB(MONGO_URI) {
  if (!MONGO_URI) throw new Error("MONGO_URI is missing in .env");

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
}