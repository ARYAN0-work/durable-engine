import { randomUUID } from "node:crypto";

import {
  saveWorkflowExecution,
  findWorkflowExecutionById,
} from "../repositories/workflow-execution-repository.js";

import type { CreateExecutionInput } from "../schemas/execution.schema.js";

export async function createExecution(
  input: CreateExecutionInput,
) {
  return saveWorkflowExecution({
    id: randomUUID(),
    workflowName: input.workflowName,
    status: "RUNNING",
    input: input.input,
  });
}

export async function getExecutionById(id: string) {
  return findWorkflowExecutionById(id);
}