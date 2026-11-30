export type WorkflowExecutionEventType =
  | "WORKFLOW_STARTED"
  | "ACTIVITY_STARTED"
  | "ACTIVITY_COMPLETED"
  | "ACTIVITY_FAILED"
  | "WORKFLOW_COMPLETED"
  | "WORKFLOW_FAILED";

  export interface WorkflowExecutionEvent {
  id: string;
  executionId: string;
  sequence: number;
  type: WorkflowExecutionEventType;
  timestamp: Date;
  data: unknown;
}