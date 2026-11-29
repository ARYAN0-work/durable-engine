export type WorkflowExecutionStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export interface WorkflowExecution {
  id: string;
  workflowName: string;
  status: WorkflowExecutionStatus;
  input: unknown;
  output: unknown | null;
  createdAt: Date;
  updatedAt: Date;
}