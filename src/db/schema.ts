import {
  pgTable,
  uuid,
  text,
  jsonb,
  timestamp,
  check,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";

export type WorkflowExecutionStatus =
  | "RUNNING"
  | "COMPLETED"
  | "FAILED";

export type JsonPrimitive = string | number | boolean | null;

export type JsonValue =
  | JsonPrimitive
  | JsonObject
  | JsonValue[];

export type JsonObject = {
  [key: string]: JsonValue;
};

export const workflowExecutions = pgTable(
  "workflow_executions",
  {
    id: uuid("id").primaryKey(),

    workflowName: text("workflow_name").notNull(),

    status: text("status")
      .$type<WorkflowExecutionStatus>()
      .notNull(),

    input: jsonb("input")
      .$type<JsonObject>()
      .notNull(),

    output: jsonb("output").$type<JsonObject>(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check(
      "valid_workflow_status",
      sql`${table.status} IN ('RUNNING', 'COMPLETED', 'FAILED')`,
    ),
  ],
);