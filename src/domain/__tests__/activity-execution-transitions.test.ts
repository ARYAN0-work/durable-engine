import { describe, expect, it } from "vitest";
import { canTransitionActivity } from "../activity-execution-transitions.js";

describe("Activity execution transitions", () => {
  it("allows PENDING → RUNNING", () => {
    expect(canTransitionActivity("PENDING", "RUNNING")).toBe(true);
  });

  it("allows RUNNING → COMPLETED", () => {
    expect(canTransitionActivity("RUNNING", "COMPLETED")).toBe(true);
  });

  it("allows RUNNING → FAILED", () => {
    expect(canTransitionActivity("RUNNING", "FAILED")).toBe(true);
  });

  it("allows FAILED → PENDING for retry", () => {
    expect(canTransitionActivity("FAILED", "PENDING")).toBe(true);
  });

  it("rejects PENDING → COMPLETED", () => {
    expect(canTransitionActivity("PENDING", "COMPLETED")).toBe(false);
  });

  it("rejects COMPLETED → RUNNING", () => {
    expect(canTransitionActivity("COMPLETED", "RUNNING")).toBe(false);
  });

  it("rejects FAILED → COMPLETED", () => {
    expect(canTransitionActivity("FAILED", "COMPLETED")).toBe(false);
  });
});