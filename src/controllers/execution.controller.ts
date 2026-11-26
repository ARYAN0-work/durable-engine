import type { RequestHandler } from "express";
import { z } from "zod";

import {
  createExecution,
  getExecutionById,
} from "../services/execution.service.js";

export const createExecutionController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const execution = await createExecution(req.body);

    res.status(201).json(execution);
  } catch (error) {
    next(error);
  }
};

export const getExecutionController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const parsedId = z.string().uuid().safeParse(req.params.id);

    if (!parsedId.success) {
      res.status(400).json({
        error: "Invalid execution ID",
      });
      return;
    }

    const execution = await getExecutionById(parsedId.data);

    if (!execution) {
      res.status(404).json({
        error: "Workflow execution not found",
      });
      return;
    }

    res.status(200).json(execution);
  } catch (error) {
    next(error);
  }
};