import userModel from "../models/users.model.js";
import ApiResponse from "../utils/api-response.js";
import asyncHandler from "../utils/async-handler.js";

const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await userModel.findById(req.userId);

  return res
    .status(200)
    .json(new ApiResponse(200, user, "User has been fetched successfully"));
});

export { getCurrentUser };
