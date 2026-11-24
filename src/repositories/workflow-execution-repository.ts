import { eq } from "drizzle-orm";

import { db } from "../db/connection.ts.js";
import { workflowExecutions } from "../db/schema.js";

// Infer database record types directly from our Drizzle schema
export type WorkflowExecutionRecord =
  typeof workflowExecutions.$inferSelect;

export type NewWorkflowExecution =
  typeof workflowExecutions.$inferInsert;

export async function saveWorkflowExecution(
  execution: NewWorkflowExecution,
): Promise<WorkflowExecutionRecord> {
  const [savedExecution] = await db
    .insert(workflowExecutions)
    .values(execution)
    .returning();

  if (!savedExecution) {
    throw new Error("Failed to save workflow execution");
  }

  return savedExecution;
}

export async function findWorkflowExecutionById(
  id: string,
): Promise<WorkflowExecutionRecord | undefined> {
  const [execution] = await db
    .select()
    .from(workflowExecutions)
    .where(eq(workflowExecutions.id, id))
    .limit(1);

  return execution;
}