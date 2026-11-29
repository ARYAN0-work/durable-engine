import type { WorkflowExecutionStatus } from "./workflow-execution.js";

export function canTransitionExecution(
  currentStatus: WorkflowExecutionStatus,
  nextStatus: WorkflowExecutionStatus,
): boolean {
  return ALLOWED_TRANSITIONS[currentStatus].includes(nextStatus);
}

const ALLOWED_TRANSITIONS: Record<
  WorkflowExecutionStatus,
  readonly WorkflowExecutionStatus[]
> = {
  PENDING: ["RUNNING", "CANCELLED"],
  RUNNING: ["COMPLETED", "FAILED", "CANCELLED"],
  COMPLETED: [],
  FAILED: [],
  CANCELLED: [],
};

