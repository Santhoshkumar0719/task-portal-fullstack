const mongoose = require("mongoose");

/**
 * Connects to MongoDB using the URI defined in .env.
 * The process exits if the connection fails, since the API
 * cannot serve any task data without a database.
 */
const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017/task_portal";
    await mongoose.connect(uri);
    console.log(`MongoDB connected -> ${uri}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
