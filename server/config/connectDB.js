import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const { MONGODB_URI, NODE_ENV } = process.env;

if (!MONGODB_URI) {
  console.error("MONGODB_URI is not defined in environment variables");
  process.exit(1);
}

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", true);

    const conn = await mongoose.connect(MONGODB_URI, {
      autoIndex: NODE_ENV !== "production", // Disable index creation in production
    });

    console.log(
      `✅ MongoDB Connected: ${conn.connection.host} | DB: ${conn.connection.name}`
    );

    // Graceful shutdown handling
    process.on("SIGINT", async () => {
      await mongoose.connection.close();
      console.log("🛑 MongoDB connection closed due to app termination");
      process.exit(0);
    });

  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error.message);

    // Retry logic (optional but recommended)
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
