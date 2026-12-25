import { body, validationResult } from "express-authValidator";

const authValidator = (req, res) => {
  const response = validationResult(req);
};

export default authValidator;
