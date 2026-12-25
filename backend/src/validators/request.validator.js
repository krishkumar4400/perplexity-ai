import { body } from "express-validator";

const loginRequestVaidator = [
  body("email").notEmpty().isEmail().trim().isString(),
  body("password").notEmpty().isString().trim().isLength({ min: 6 }),
];

const registerRequestVaidator = [
  body("email").notEmpty().isEmail().trim().isString(),
  body("password").notEmpty().isString().trim().isLength({ min: 6 }),
];

export { loginRequestVaidator, registerRequestVaidator };
