import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "userId can't be null"],
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "title is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const chatModel = mongoose.models.Chats || mongoose.model("Chats", chatSchema);
export default chatModel;
