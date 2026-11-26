import express, { type Express } from "express";

import executionRouter from "./routes/execution.routes.js";

import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

export function createApp(): Express {
  const app = express();

  app.use(express.json());

  app.get("/", (_req, res) => {
    res.status(200).json({
      message: "Durable Engine is running",
    });
  });

  app.use("/executions", executionRouter);

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}