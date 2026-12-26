import { validationResult } from "express-validator";

const authValidator = (req, res) => {
  const response = validationResult(req);
};

export default authValidator;
