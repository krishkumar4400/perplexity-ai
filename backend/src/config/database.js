import mongoose from "mongoose";

const connectToDB = async function () {
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (error) {
    throw new Error("Failed to connect with the database");
  }
};

export default connectToDB;
