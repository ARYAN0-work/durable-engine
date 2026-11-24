import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";

import { client } from "../src/db/connection.ts.js";

import {
  saveWorkflowExecution,
  findWorkflowExecutionById,
} from "../src/repositories/workflow-execution-repository.js";

async function main() {
  const executionId = randomUUID();

  const execution = {
    id: executionId,
    workflowName: "payment-processing",
    status: "RUNNING" as const,
    input: {
      customerId: "customer-123",
      amount: 500,
      currency: "INR",
    },
  };

  const savedExecution = await saveWorkflowExecution(execution);

  console.log("Saved execution:");
  console.log(savedExecution);

  const retrievedExecution =
    await findWorkflowExecutionById(executionId);

  console.log("\nRetrieved execution:");
  console.log(retrievedExecution);

  assert.ok(retrievedExecution);
  assert.equal(retrievedExecution.id, executionId);
  assert.equal(
    retrievedExecution.workflowName,
    "payment-processing",
  );
  assert.deepEqual(retrievedExecution.input, execution.input);

  console.log("\nPersistence verification successful!");
}

main()
  .catch((error) => {
    console.error("Verification failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await client.end();
  });