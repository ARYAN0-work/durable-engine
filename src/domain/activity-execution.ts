export type ActivityExecutionStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED";

  export interface ActivityExecution {
  id: string;
  executionId: string;
  activityName: string;
  status: ActivityExecutionStatus;
  input: unknown;
  output: unknown | null;
  error: string | null;
  attempt: number;
  createdAt: Date;
  updatedAt: Date;
}