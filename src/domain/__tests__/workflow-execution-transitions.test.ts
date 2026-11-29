import { describe, expect, it } from "vitest";
import { canTransitionExecution } from "../workflow-execution-transitions.js";

describe("canTransitionExecution", () => {
  it("allows PENDING to RUNNING", () => {
    expect(canTransitionExecution("PENDING", "RUNNING")).toBe(true);
  });

  it("allows PENDING to CANCELLED", () => {
    expect(canTransitionExecution("PENDING", "CANCELLED")).toBe(true);
  });
  
  it("allows RUNNING to COMPLETED", () => {
    expect(canTransitionExecution("RUNNING", "COMPLETED")).toBe(true);
  });
  
  it("allows RUNNING to FAILED", () => {
    expect(canTransitionExecution("RUNNING", "FAILED")).toBe(true);
  });
  
  it("allows RUNNING to CANCELLED", () => {
    expect(canTransitionExecution("RUNNING", "CANCELLED")).toBe(true);
  });

});