import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { fileURLToPath } from "node:url";
import authRouter from "./routes/auth.routes.js";
import chatRouter from "./routes/chat.routes.js";

const app = express();

const openApiSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Perplexity API",
      version: "1.0.0",
      description: "HTTP API for account registration and authentication.",
    },
    servers: [{ url: "/" }],
  },
  apis: [
    fileURLToPath(new URL("./routes/*.js", import.meta.url)).replaceAll(
      "\\",
      "/",
    ),
  ],
});

// Parse JSON request bodies, log HTTP requests, and expose request cookies.
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

/**
 * Authentication endpoints are mounted under `/api/auth`.
 * See the OpenAPI operation documentation in `routes/auth.routes.js`.
 */
app.use("/api/auth", authRouter);

/**
 * Chat endpoints are mounted under `/api/chat`.
 * See the OpenAPI operation documentation in `routes/chat.routes.js`.
 */
app.use("/api/chats", chatRouter);

export default app;
