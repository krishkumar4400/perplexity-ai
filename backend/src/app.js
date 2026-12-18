import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";

const app = express();

/**
 * @openapi
 * info:
 *   title: Perplexity API
 *   version: 1.0.0
 *   description: HTTP API for account registration and authentication.
 * servers:
 *   - url: /
 *     description: Current API server
 */

// Parse JSON request bodies, log HTTP requests, and expose request cookies.
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

/**
 * Authentication endpoints are mounted under `/api/auth`.
 * See the OpenAPI operation documentation in `routes/auth.routes.js`.
 */
app.use("/api/auth", authRouter);

export default app;
