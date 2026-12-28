import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  formatToolFailure
} from "./chunk-PLDJ4RQC.js";
import {
  scannerReportParentDir
} from "./chunk-QRCYDMSV.js";
import {
  classifyRunOutcome
} from "./chunk-532IIGQB.js";
import {
  LEDGER_FIELD_MAX
} from "./chunk-2K3MBIZS.js";

// dist/clients/report-scan.js
import * as fs from "node:fs";
import * as path from "node:path";
function withOutcomeLabel(reason, kind) {
  const suffix = ` [${kind}]`;
  const budget = LEDGER_FIELD_MAX - suffix.length;
  const bounded = reason.length > budget ? `${reason.slice(0, budget - 1)}\u2026` : reason;
  return `${bounded}${suffix}`;
}
function parseReportJson(toolName, raw) {
  try {
    return JSON.parse(raw);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`unreadable ${toolName} report: ${message}`);
  }
}
async function runReportScan(toolName, spec) {
  const scannedAt = (/* @__PURE__ */ new Date()).toISOString();
  const outDir = fs.mkdtempSync(path.join(scannerReportParentDir(), `pi-lens-${toolName}-`));
  const reportPath = path.join(outDir, `${toolName}-report.json`);
  const failed = (failure) => {
    spec.recordFailure?.(failure);
    return spec.fail(failure);
  };
  try {
    const result = await spec.spawn({ outDir, reportPath });
    const stderr = result.stderr ?? "";
    const reportExists = fs.existsSync(reportPath);
    const outcome = classifyRunOutcome({
      result,
      reportMissing: !reportExists,
      output: ""
    });
    if (result.error) {
      const message = result.error.message;
      spec.log?.(`Scan error: ${message}`);
      return failed({
        outcome: "spawn-error",
        scannedAt,
        status: result.status,
        signal: result.signal,
        stderr,
        errorMessage: message,
        ...result.failure ? { spawnFailure: result.failure } : {},
        summary: withOutcomeLabel(message, outcome.kind)
      });
    }
    if (!reportExists) {
      if (outcome.kind !== "ran") {
        const reason = formatToolFailure({
          tool: toolName,
          status: outcome.status,
          // A null exit with a signal is only explainable by the signal, and
          // the four report scanners now say it the same way (#5411).
          signal: outcome.signal,
          stderr,
          reportMissing: true,
          ...spec.failureFields ? { fields: spec.failureFields() } : {}
        });
        spec.log?.(reason);
        return failed({
          outcome: "no-report",
          scannedAt,
          status: result.status,
          signal: result.signal,
          stderr,
          summary: withOutcomeLabel(reason, outcome.kind)
        });
      }
      return spec.fail({
        outcome: "no-report",
        scannedAt,
        status: result.status,
        signal: result.signal,
        stderr,
        success: true,
        summary: stderr.trim().split("\n")[0] || "no report produced"
      });
    }
    return await spec.parse(fs.readFileSync(reportPath, "utf-8"), scannedAt, {
      status: result.status,
      signal: result.signal
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    spec.log?.(`Scan error: ${message}`);
    const failure = {
      outcome: "crashed",
      scannedAt,
      status: null,
      signal: void 0,
      stderr: "",
      summary: message.slice(0, LEDGER_FIELD_MAX)
    };
    spec.recordFailure?.(failure);
    return spec.fail(failure);
  } finally {
    try {
      fs.rmSync(outDir, { recursive: true, force: true });
    } catch {
    }
  }
}

export {
  parseReportJson,
  runReportScan
};
