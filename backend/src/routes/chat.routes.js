import { Router } from "express";
import {
  deleteChatById,
  getChatById,
  getChatMessage,
  getUserChats,
  renameChat,
  sendMessage,
} from "../controllerrs/chats.controller";

const chatRouter = Router();

chatRouter.post("/message/:chatId", sendMessage);
chatRouter.get("/message/:chatId", getChatMessage);
chatRouter.get("/:chatId", getChatById);
chatRouter.post("/chats/user", getUserChats);
chatRouter.delete("/:chatId", deleteChatById);
chatRouter.post("/message", renameChat);
