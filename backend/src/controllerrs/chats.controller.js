import chatModel from "../models/chats.model.js";
import asyncHandler from "../utils/async-handler.js";
import messageModel from "../models/messages.model.js";
import ApiResponse from "../utils/api-response.js";
import ApiError from "../utils/api-error.js";

const generateChatTitle = async (prompt) => {
  return title;
};

const sendMessage = asyncHandler(async (req, res) => {
  const { prompt } = req.body;
  const userId = req.userId;

  const { chatId } = req.params;

  let chat = null;
  chat = await chatModel.findById(chatId);
  if (!chatId) {
    const chatTitle = await generateChatTitle(prompt);
    chat = await chatModel.create({ userId, title });
  }

  return res.status(201).json(new ApiResponse(201, chat, "response generated"));
});

const getUserChats = asyncHandler(async (req, res) => {
  const userId = req.body;

  const chats = await chatModel.find({ userId });

  if (!chats || chats.length == 0) {
    throw new ApiError(404, "You don't have any chat");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, chats, "Chats fetched successfully"));
});

const getChatById = asyncHandler(async (req, res) => {
  const userId = req.body;
  const { chatId } = req.params;

  const chat = await chatModel.findOne({ _id: chatId, userId });

  if (!chat) {
    throw new ApiError(401, "unauthorized access");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, chat, "Chat fetched successfully"));
});

const getChatMessage = asyncHandler(async (req, res) => {
  const { chatId } = req.params;

  const messages = await messageModel.find({ chatId });

  return res
    .status(200)
    .json(new ApiResponse(200, messages, "Messages retrived of the chat"));
});

const deleteChatById = asyncHandler(async (req, res) => {
  const { chatId } = req.params;
  const userId = req.userId;

  const response = await chatModel.findOneAndDelete({ chatId, userId });

  if (!response) {
    throw new ApiError(403, "You are not allowed to delete this chat");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, [], "chat has been deleted successfully"));
});

const renameChat = asyncHandler(async (req, res) => {
  const { chatId } = req.params;
  const userId = req.userId;
  const { newName } = req.body;

  const response = await chatModel.findOneAndUpdate(
    { chatId, userId },
    {
      $set: {
        title: newName,
      },
    },
  );

  if (!response) {
    throw new ApiError(403, [], "You are not allowed to rename this chat");
  }

  return new ApiResponse(200, response, "Chat has been renamed successfully");
});

export {
  sendMessage,
  getUserChats,
  getChatById,
  getChatMessage,
  deleteChatById,
  renameChat,
};
