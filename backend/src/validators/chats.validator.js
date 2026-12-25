import { body } from "express-validator";

const chatRequestValidator = [body("prompt").notEmpty().isString().trim()];

export default chatRequestValidator;
