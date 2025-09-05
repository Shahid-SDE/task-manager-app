import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "taskmanager2", // 👈 use your new database name here
    });
    console.log("MongoDB connected123");
  } catch (error) {
    console.error(error);
  }
};

export default connectDB;
