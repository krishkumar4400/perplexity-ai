import chatModel from "../models/chats.model.js";
import asyncHandler from "../utils/async-handler.js";
import messageModel from "../models/messages.model.js";
import ApiResponse from "../utils/api-response.js";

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

const getUserChats = asyncHandler(async (req, res) => {});

const getChatById = asyncHandler(async (req, res) => {});

const getChatMessage = asyncHandler(async (req, res) => {});

const deleteChatById = asyncHandler(async (req, res) => {});

const renameChat = asyncHandler(async (req, res) => {});

export {
  sendMessage,
  getUserChats,
  getChatById,
  getChatMessage,
  deleteChatById,
  renameChat,
};
