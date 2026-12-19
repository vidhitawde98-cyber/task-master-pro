import test from "node:test";
import assert from "node:assert/strict";
import { buildPomodoroPlan } from "../src/utils/pomodoro.js";

test("180-minute example contains four short breaks and one long break", () => {
  const plan = buildPomodoroPlan(180, 25, 5, 15, 4);
  const total = plan.reduce((sum, step) => sum + step.minutes, 0);
  const focus = plan.filter(step => step.type === "focus").reduce((sum, step) => sum + step.minutes, 0);
  assert.equal(total, 180);
  assert.equal(focus, 145);
  assert.equal(plan.filter(step => step.type === "short-break").length, 4);
  assert.equal(plan.filter(step => step.type === "long-break").length, 1);
});

test("a 60-minute session includes two short breaks with 25-minute focus blocks", () => {
  const plan = buildPomodoroPlan(60, 25, 5, 15, 4);
  assert.equal(plan.reduce((sum, step) => sum + step.minutes, 0), 60);
  assert.equal(plan.filter(step => step.type === "short-break").length, 2);
});

test("short sessions do not add a break after the final focus block", () => {
  const plan = buildPomodoroPlan(15, 25, 5, 15, 4);
  assert.deepEqual(plan, [{ type: "focus", minutes: 15 }]);
});

test("invalid zero-length settings are rejected", () => {
  assert.throws(() => buildPomodoroPlan(60, 25, 0, 15, 4), /positive numbers/);
});


test("90-minute session preview uses 90 minutes, not the 180-minute example", () => {
  const plan = buildPomodoroPlan(90, 25, 5, 15, 4);
  assert.equal(plan.reduce((sum, step) => sum + step.minutes, 0), 90);
  assert.equal(plan.filter(step => step.type === "focus").reduce((sum, step) => sum + step.minutes, 0), 75);
  assert.equal(plan.filter(step => step.type === "short-break").length, 3);
  assert.equal(plan.filter(step => step.type === "long-break").length, 0);
});
