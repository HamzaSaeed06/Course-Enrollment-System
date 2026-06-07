import mongoose from "mongoose";
import configs from "./config.js";

const connectDB = async () => {
  try {
    await mongoose.connect(configs.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("DB Error:", err.message);
    process.exit(1);
  }
};

export default connectDB