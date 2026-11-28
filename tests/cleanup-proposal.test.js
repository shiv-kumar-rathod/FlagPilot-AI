
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
  generateCleanupProposal
} = require("../skills/flag-debt-manager/scripts/generate-cleanup-proposal");

test("generates a safe proposal with flag evidence and pending review", () => {
  const results = [{
    id: 12,
    name: "checkout_v2",
    enabled: true,
    classification: "static_reference_detected",
    confidence: "low",
    risk: "review",
    referenceCount: 1,
    references: [{
      file: "src/checkout.js",
      line: 4,
      column: 8
    }],
    explanation: "A static match was detected.",
    recommendedAction: "Investigate runtime usage before cleanup."
  }];

  const report = generateCleanupProposal(
    results,
    new Date("2026-11-26T19:00:00.000Z"),
    {
      organisation: "Test Org",
      project: "Test Project",
      sourceDirectory: "src"
    }
  );

  assert.match(report, /checkout_v2/);
  assert.match(report, /Pending/);
  assert.match(report, /src\/checkout\.js:4:8/);
  assert.match(report, /Test Org/);
  assert.match(report, /No flag is declared safe to delete/);
  assert.match(report, /does not execute cleanup actions/);
});

test("generates a proposal when no flags are present", () => {
  const report = generateCleanupProposal([]);

  assert.match(report, /Flags requiring investigation:\*\* 0/);
  assert.match(report, /Pending for every flag/);
});

test("rejects invalid proposal results", () => {
  assert.throws(
    () => generateCleanupProposal([null]),
    /invalid flag result/
  );

  assert.throws(
    () => generateCleanupProposal([{ name: "checkout_v2" }]),
    /invalid flag result/
  );
});
