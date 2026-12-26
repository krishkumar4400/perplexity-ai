import { validationResult } from "express-validator";

const chatValidator = (req, res, next) => {
  const response = validationResult(req);
};

export default chatValidator;
