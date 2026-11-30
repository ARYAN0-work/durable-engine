import type { ActivityExecutionStatus } from "./activity-execution.js";

const ALLOWED_TRANSITIONS: Record<
  ActivityExecutionStatus,
  readonly ActivityExecutionStatus[]
> = {
  PENDING: ["RUNNING"],
  RUNNING: ["COMPLETED", "FAILED"],
  COMPLETED: [],
  FAILED: ["PENDING"],
};

export function canTransitionActivity(
  currentStatus: ActivityExecutionStatus,
  nextStatus: ActivityExecutionStatus,
): boolean {
  return ALLOWED_TRANSITIONS[currentStatus].includes(nextStatus);
}