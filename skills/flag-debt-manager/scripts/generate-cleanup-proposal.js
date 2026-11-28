
"use strict";

function generateCleanupProposal(results, generatedAt = new Date(), metadata = {}) {
  if (!Array.isArray(results)) {
    throw new TypeError("Proposal results must be an array.");
  }

  const lines = [
    "# FlagPilot AI - Cleanup Investigation Proposal",
    "",
    `**Generated:** ${generatedAt.toISOString()}`,
    `**Organisation:** ${metadata.organisation || "Not specified"}`,
    `**Project:** ${metadata.project || "Not specified"}`,
    `**Source directory:** ${metadata.sourceDirectory || "Not specified"}`,
    "",
    "> This is an investigation proposal, not an authorization to delete or modify flags.",
    "",
    "## Review status",
    "",
    "**Human approval:** Pending for every flag.",
    "",
    `**Flags requiring investigation:** ${results.length}`,
    "",
    "## Proposed investigations",
    ""
  ];

  for (const result of results) {
    if (
      !result ||
      typeof result.name !== "string" ||
      !Array.isArray(result.references)
    ) {
      throw new Error("Proposal contains an invalid flag result.");
    }

    lines.push(
      `### ${result.name}`,
      "",
      `- **Flag ID:** ${result.id ?? "Unknown"}`,
      `- **Enabled:** ${result.enabled === null ? "Unknown" : result.enabled}`,
      `- **Classification:** ${result.classification}`,
      `- **Confidence:** ${result.confidence}`,
      `- **Risk:** ${result.risk}`,
      `- **Static references:** ${result.referenceCount === null ? "Unknown" : result.referenceCount}`,
      "- **Human review:** Pending",
      "",
      `**Evidence:** ${result.explanation}`,
      "",
      `**Investigation required:** ${result.recommendedAction}`,
      "",
      "**Reference locations:**"
    );

    if (result.references.length === 0) {
      lines.push("- No static references detected.");
    } else {
      for (const reference of result.references) {
        const column = Number.isInteger(reference.column)
          ? `:${reference.column}`
          : "";

        lines.push(
          `- \`${reference.file}:${reference.line}${column}\``
        );
      }
    }

    lines.push("");
  }

  lines.push(
    "## Required checks before any cleanup",
    "",
    "- Verify runtime flag evaluation and actual usage.",
    "- Check dynamic references and imported constants.",
    "- Search all relevant repositories and supported languages.",
    "- Verify environment-specific configuration and SDK evaluation context.",
    "- Review identities, segments, and dependencies.",
    "- Obtain explicit human approval before any proposed change.",
    "",
    "## Safety restrictions",
    "",
    "- No flags have been changed, archived, or deleted.",
    "- No source code has been modified.",
    "- No flag is declared safe to delete.",
    "- This proposal does not execute cleanup actions.",
    ""
  );

  return lines.join("\n");
}

module.exports = { generateCleanupProposal };
