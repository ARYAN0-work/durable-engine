export type ActivityHandler<TInput = unknown, TOutput = unknown> = (
  input: TInput,
) => Promise<TOutput>;

export interface ActivityDefinition<TInput = unknown, TOutput = unknown> {
  name: string;
  handler: ActivityHandler<TInput, TOutput>;
}