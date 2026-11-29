import type { WorkflowExecutionStatus } from "./workflow-execution.js";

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

