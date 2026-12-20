import jwt from "jsonwebtoken";
import asyncHandler from "../utils/async-handler";
import ApiError from "../utils/api-error";
import env from "../config/env";

const authenticationMiddleware = asyncHandler(async (req, res, next) => {
  const { accessToken } = req.cookies;

  if (!accessToken) {
    throw new ApiError(401, "You are not logged in");
  }

  const decoded = jwt.verify(accessToken, env.ACCESS_TOKEN_SECRET);

  req.userId = decoded.userId;

  next();
});

const isAuthenticated = () => {
  const userId = req.userId;
  if (!userId) {
    throw new ApiError(401, "unauthorized access");
  }

  next();
};

export { authenticationMiddleware, isAuthenticated };
