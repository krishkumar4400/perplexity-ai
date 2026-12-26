import { Router } from "express";
import {
  deleteChatById,
  getChatById,
  getChatMessage,
  getUserChats,
  renameChat,
  sendMessage,
} from "../controllerrs/chats.controller.js";
import {
  authenticationMiddleware,
  isAuthenticated,
} from "../middlewares/auth.middleware.js";
import chatRequestValidator from "../validators/chats.validator.js";
import chatValidator from "../middlewares/chat.validator.js";

const chatRouter = Router();

chatRouter.post(
  "/message/:chatId",
  authenticationMiddleware,
  isAuthenticated,
  chatRequestValidator,
  chatValidator,
  sendMessage,
);

chatRouter.get(
  "/message/:chatId",
  authenticationMiddleware,
  isAuthenticated,
  getChatMessage,
);

chatRouter.get(
  "/:chatId",
  authenticationMiddleware,
  isAuthenticated,
  getChatById,
);

chatRouter.post(
  "/chats/user",
  authenticationMiddleware,
  isAuthenticated,
  getUserChats,
);

chatRouter.delete(
  "/:chatId",
  authenticationMiddleware,
  isAuthenticated,
  deleteChatById,
);

chatRouter.post(
  "/message",
  authenticationMiddleware,
  isAuthenticated,
  renameChat,
);

export default chatRouter;
