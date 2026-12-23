import chatModel from "../models/chats.model.js";
import asyncHandler from "../utils/async-handler.js";
import messageModel from "../models/messages.model.js";

const generateChatTitle = async (prompt) => {
  return title;
};

const sendMessage = asyncHandler(async (req, res) => {});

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
