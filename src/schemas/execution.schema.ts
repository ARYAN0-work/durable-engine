import { z } from "zod";

export const createExecutionSchema = z.object({
  workflowName: z.string().trim().min(1),
  input: z.record(z.string(), z.json()),
});

export type CreateExecutionInput = z.infer<
  typeof createExecutionSchema
>;