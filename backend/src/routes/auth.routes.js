import { Router } from "express";
import {
  loginUser,
  logoutUser,
  registerUser,
} from "../controllerrs/auth.controller.js";
import {
  authenticationMiddleware,
  isAuthenticated,
} from "../middlewares/auth.middleware.js";
import {
  loginRequestVaidator,
  registerRequestVaidator,
} from "../validators/request.validator.js";
import authValidator from "../middlewares/auth.validator.js";

const authRouter = Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Register a user
 *     description: Creates an account and sets HTTP-only access and refresh token cookies.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - email
 *               - password
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Alex Morgan
 *               email:
 *                 type: string
 *                 format: email
 *                 example: alex@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 writeOnly: true
 *     responses:
 *       '201':
 *         description: Account created successfully.
 *         headers:
 *           Set-Cookie:
 *             description: Sets the accessToken and refreshToken cookies. Both are HTTP-only and expire after seven days; Secure is enabled in production.
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *             example:
 *               statusCode: 201
 *               message: user has been registered successfully
 *               success: true
 *               data:
 *                 fullName: Alex Morgan
 *                 email: alex@example.com
 *       '409':
 *         description: An account with this email already exists.
 *       '400':
 *         description: The request body contains malformed JSON.
 *       '500':
 *         description: An unexpected server error occurred.
 */
authRouter.post(
  "/register",
  registerRequestVaidator,
  authValidator,
  registerUser,
);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Log in a user
 *     description: Verifies the user's credentials and sets HTTP-only access and refresh token cookies.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: alex@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 writeOnly: true
 *     responses:
 *       '201':
 *         description: Login succeeded.
 *         headers:
 *           Set-Cookie:
 *             description: Sets the accessToken and refreshToken cookies. Both are HTTP-only and expire after seven days; Secure is enabled in production.
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *             example:
 *               statusCode: 201
 *               message: user has been logged in successfully
 *               success: true
 *               data:
 *                 fullName: Alex Morgan
 *                 email: alex@example.com
 *       '401':
 *         description: The email or password is incorrect.
 *       '400':
 *         description: The request body is malformed.
 *       '500':
 *         description: An unexpected server error occurred.
 */
authRouter.post("/login", loginRequestVaidator, authValidator, loginUser);

/**
 * @openapi
 * components:
 *   schemas:
 *     ApiResponse:
 *       type: object
 *       required:
 *         - statusCode
 *         - message
 *         - success
 *         - data
 *       properties:
 *         statusCode:
 *           type: integer
 *         message:
 *           type: string
 *         success:
 *           type: boolean
 *           enum: [true]
 *         data:
 *           type: object
 *           description: User record returned by the endpoint.
 *           additionalProperties: true
 */

authRouter.post(
  "/logout",
  authenticationMiddleware,
  isAuthenticated,
  logoutUser,
);

authRouter.get("/user", authenticationMiddleware, isAuthenticated);

export default authRouter;
