import { Router } from "express";

import {
  createExecutionController,
  getExecutionController,
} from "../controllers/execution.controller.js";

import { validateBody } from "../middlewares/validate.middleware.js";
import { createExecutionSchema } from "../schemas/execution.schema.js";

const router: ReturnType<typeof Router> = Router();

router.post(
  "/",
  validateBody(createExecutionSchema),
  createExecutionController,
);

router.get("/:id", getExecutionController);

export default router;