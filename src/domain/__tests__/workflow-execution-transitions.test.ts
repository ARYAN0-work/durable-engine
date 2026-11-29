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

  it("rejects COMPLETED to RUNNING", () => {
    expect(canTransitionExecution("COMPLETED", "RUNNING")).toBe(false);
  });
  
  it("rejects FAILED to COMPLETED", () => {
    expect(canTransitionExecution("FAILED", "COMPLETED")).toBe(false);
  });
  
  it("rejects CANCELLED to RUNNING", () => {
    expect(canTransitionExecution("CANCELLED", "RUNNING")).toBe(false);
  });

});