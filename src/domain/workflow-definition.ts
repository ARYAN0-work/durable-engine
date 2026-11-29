export interface WorkflowDefinition<TInput = unknown, TOutput = unknown> {
  name: string;
  version: number;
  handler: WorkflowHandler<TInput, TOutput>;
}

export type WorkflowHandler<TInput = unknown, TOutput = unknown> = (
  input: TInput,
) => Promise<TOutput>;