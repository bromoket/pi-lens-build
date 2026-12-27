import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  cleanResult,
  faultResult,
  faultSkip,
  findingsResult,
  hasEntries
} from "./chunk-XZQX7QPD.js";
import {
  truncatedByOutputCap
} from "./chunk-MSTUA23N.js";
import {
  LEDGER_FIELD_MAX,
  incrementDegradationCount,
  truncateForLedger
} from "./chunk-DS242SNK.js";

// dist/clients/dispatch/runners/utils/spawn-outcome.js
function firstOutputLine(text, max = LEDGER_FIELD_MAX) {
  for (const line of String(text ?? "").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed)
      continue;
    return trimmed.length > max ? `${trimmed.slice(0, max)}\u2026` : trimmed;
  }
  return "";
}
function processCutShort(result) {
  return Boolean(result.error || result.signal) || (result.status ?? null) === null;
}
function spawnTimedOut(result) {
  return result.spawnFailure?.kind === "timeout" || result.failure === "timeout";
}
function classifyRunOutcome(input) {
  const { result, exitCodes, reportMissing } = input;
  const status = result.status ?? null;
  const signal = result.signal ?? null;
  const output = input.output ?? result.stdout;
  const base = {
    status,
    signal,
    firstOutputLine: firstOutputLine(result.stderr) || firstOutputLine(result.stdout) || firstOutputLine(result.error?.message),
    // Evidence carried alongside the verdict, never part of deciding it — the
    // branches below are byte-for-byte the pre-#2100 rules.
    outputCapped: truncatedByOutputCap(result)
  };
  if (processCutShort(result) || status === null) {
    return { kind: "did-not-run", ...base };
  }
  if (reportMissing) {
    return status === 0 ? { kind: "ran", ...base } : { kind: "report-missing", ...base };
  }
  if (status !== 0 && exitCodes && !exitCodes.ran.includes(status)) {
    return { kind: "rejected-invocation", ...base };
  }
  if (status !== 0 && !output?.trim()) {
    return { kind: "did-not-run", ...base };
  }
  return { kind: "ran", ...base };
}
function spawnFailedWithNoOutput(result, output = result.stdout) {
  return classifyRunOutcome({ result, output }).kind !== "ran" && !output?.trim();
}

// dist/clients/dispatch/runners/utils/tool-failure.js
function describeEnding(input) {
  if (input.outputCapped)
    return "was stopped at its output cap";
  if (input.signal)
    return `was killed by ${input.signal}`;
  if (input.status === null)
    return "did not run (spawn failure)";
  return `exited ${input.status}`;
}
function formatToolFailure(input) {
  const entries = Object.entries(input.fields ?? {}).filter(([, value]) => value !== void 0 && value !== "");
  const identity = entries.length ? `${input.tool} (${entries.map(([key, value]) => `${key}=${value}`).join(", ")})` : input.tool;
  const what = describeEnding(input);
  const missing = input.reportMissing ? "no report file" : "no output";
  const detail = firstOutputLine(input.stderr) || firstOutputLine(input.stdout) || "no stderr";
  return truncateForLedger(`${identity} ${what} with ${missing}: ${detail}`);
}
function formatRunOutcomeFailure(tool, outcome, fields) {
  return formatToolFailure({
    tool,
    status: outcome.status,
    signal: outcome.signal,
    outputCapped: outcome.outputCapped,
    stderr: outcome.firstOutputLine,
    reportMissing: outcome.kind === "report-missing",
    fields: { outcome: outcome.kind, ...fields }
  });
}
function skipUnlessToolRan(tool, input, fields) {
  const outcome = classifyRunOutcome(input);
  const kind = outcome.kind;
  if (kind === "ran")
    return null;
  incrementDegradationCount({
    kind: "runner-empty-result",
    subject: tool,
    reason: formatRunOutcomeFailure(tool, outcome, fields)
  });
  return faultSkip(kind);
}
function faultIfCutShort(result, diagnostics) {
  if (!processCutShort(result))
    return null;
  if (diagnostics.length === 0)
    return faultSkip("did-not-run");
  const hasBlocking = diagnostics.some((d) => d.semantic === "blocking");
  return {
    status: "failed",
    diagnostics: [...diagnostics],
    semantic: hasBlocking ? "blocking" : "warning",
    failureKind: "did-not-run"
  };
}
function recordParsedNothing(input) {
  const { tool, status, output, parsedCount } = input;
  if (parsedCount > 0)
    return false;
  if (!status && !(status === 0 && input.unreadable))
    return false;
  const text = output ?? "";
  if (!text.trim() && !input.unreadable)
    return false;
  const entries = Object.entries(input.fields ?? {}).filter(([, value]) => value !== void 0 && value !== "");
  const identity = entries.length ? `${tool} (${entries.map(([key, value]) => `${key}=${value}`).join(", ")})` : tool;
  incrementDegradationCount({
    kind: "runner-parsed-nothing",
    subject: tool,
    reason: truncateForLedger(`${identity} exited ${status} with ${text.length} chars of output but the parser read 0 diagnostics: ${firstOutputLine(text) || "no first line"}`)
  });
  return true;
}
function reading(kind) {
  return { kind };
}
var EMPTY_REPORT = /* @__PURE__ */ Symbol("empty report");
function isJsonObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function sameContainer(value, shape) {
  if (typeof shape === "string")
    return false;
  if ("either" in shape)
    return shape.either.some((branch) => sameContainer(value, branch));
  if ("list" in shape)
    return Array.isArray(value);
  if ("map" in shape || "fields" in shape)
    return isJsonObject(value);
  return false;
}
function conforms(value, shape) {
  switch (shape) {
    case "string":
      return typeof value === "string";
    case "text":
      return typeof value === "string" && value.trim() !== "";
    case "nonempty":
      return typeof value === "string" && value !== "";
    case "number":
      return typeof value === "number" && Number.isFinite(value);
    case "line":
      return Number.isInteger(value) && Number(value) >= 1;
    case "boolean":
      return typeof value === "boolean";
    case "unknown":
      return value !== void 0;
  }
  if ("optional" in shape)
    return value === void 0 || value === null || conforms(value, shape.optional);
  if ("nullable" in shape)
    return value === null || conforms(value, shape.nullable);
  if ("either" in shape)
    return shape.either.some((branch) => conforms(value, branch));
  if ("list" in shape)
    return Array.isArray(value) && value.every((v) => conforms(v, shape.list));
  if (!isJsonObject(value))
    return false;
  const own = new Map(Object.entries(value));
  if ("map" in shape)
    return [...own.values()].every((v) => conforms(v, shape.map));
  return Object.entries(shape.fields).every(([field, fieldShape]) => conforms(own.get(field), fieldShape));
}
var OTHER_FILE_FINDING = {
  fields: { file: "text", line: "line", message: "text" }
};
function entriesOnly(list) {
  return hasEntries(list) ? list : null;
}
function readReport(output, parse, options = {}) {
  if (!output.trim())
    return {
      diagnostics: [],
      report: reading(options.silentWhenClean ? "nothing" : "not-a-report")
    };
  let otherFiles = 0;
  let malformed = false;
  const parsed = parse(output, {
    json(text, shape) {
      let value;
      try {
        value = JSON.parse(text);
      } catch {
        return null;
      }
      if (!sameContainer(value, shape))
        return null;
      if (!conforms(value, shape)) {
        malformed = true;
        return null;
      }
      return value;
    },
    otherFile: (finding) => {
      if (conforms(finding, OTHER_FILE_FINDING))
        otherFiles += 1;
    }
  });
  if (malformed && parsed === EMPTY_REPORT)
    return { diagnostics: [], report: reading("not-a-report") };
  if (parsed === EMPTY_REPORT)
    return {
      diagnostics: [],
      report: reading(otherFiles > 0 ? "entries" : "nothing")
    };
  if (parsed === null || parsed.length === 0)
    return { diagnostics: [], report: reading("not-a-report") };
  return { diagnostics: [...parsed], report: reading("entries") };
}
var REPORT_LINE = /* @__PURE__ */ Symbol("report line");
var FINDING_SHAPED = /^\s*(?:[A-Za-z]:)?[^\s:][^:]*:\d+(?::\d+)?[:\s]/;
function readReportLines(raw, readLine) {
  const diagnostics = [];
  let read = 0;
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim())
      continue;
    const answer = readLine(line);
    if (answer === void 0) {
      if (FINDING_SHAPED.test(line))
        return null;
      continue;
    }
    read += 1;
    if (answer !== REPORT_LINE)
      diagnostics.push(answer);
  }
  if (read === 0)
    return null;
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
function parseToolRun(tool, input, parse, options = {}) {
  const streamed = options.parseStreams === void 0 ? void 0 : stdoutElseStderr(input.result);
  const classified = streamed === void 0 ? input : { ...input, output: streamed };
  const skipped = skipUnlessToolRan(tool, classified, options.fields);
  if (skipped)
    return {
      skipped,
      diagnostics: [],
      report: reading("not-a-report"),
      parsedNothing: false
    };
  const output = streamed ?? options.parseOutput ?? input.output ?? input.result.stdout ?? "";
  const { diagnostics, report } = readReport(output, parse, options);
  const parsedNothing = recordParsedNothing({
    tool,
    status: input.result.status ?? null,
    output,
    parsedCount: diagnostics.length,
    fields: options.fields
  });
  return { skipped: null, diagnostics, report, parsedNothing };
}
function stdoutElseStderr(result) {
  const stdout = result.stdout ?? "";
  if (stdout.length > 0 || result.status === 0)
    return stdout;
  return result.stderr ?? "";
}
function finishParsedRun(input) {
  const raw = `${input.result.stdout ?? ""}${input.result.stderr ?? ""}`;
  const status = input.result.status ?? null;
  if (!hasEntries(input.diagnostics)) {
    const kind = input.report?.kind ?? "not-a-report";
    if (status !== 0 && (kind === "not-a-report" || kind === "nothing")) {
      const message = kind === "nothing" ? `${input.tool} exited ${status} but its report named no finding` : `${input.tool} exited ${status} but its output could not be parsed`;
      return faultResult({ kind: "parser_error", failureMessage: message }, {
        id: `${input.tool}:parse-error:1`,
        message,
        filePath: input.ctx.filePath,
        line: 1,
        column: 1,
        tool: input.tool
      });
    }
    if (kind === "not-a-report" && !input.statusIsVerdict) {
      recordParsedNothing({
        tool: input.tool,
        status,
        output: raw,
        parsedCount: 0,
        unreadable: true
      });
      return faultSkip("report-unreadable");
    }
    return cleanResult();
  }
  const mapped = input.classify?.(input.diagnostics);
  if (mapped) {
    return findingsResult(input.diagnostics, mapped);
  }
  const hasBlocking = input.diagnostics.some((d) => d.semantic === "blocking");
  return findingsResult(input.diagnostics, {
    status: hasBlocking ? "failed" : "succeeded",
    semantic: hasBlocking ? "blocking" : "warning"
  });
}
function checkCompleted() {
  return { completed: true };
}
function checkUnchecked(unchecked) {
  return { completed: false, unchecked };
}
function finishLaneRun(input) {
  const { check, findings } = input;
  if (!hasEntries(findings)) {
    if (check.completed)
      return cleanResult(input.fields);
    const outOfEditScope = input.fields?.outOfEditScope;
    return outOfEditScope ? { ...check.unchecked, outOfEditScope } : check.unchecked;
  }
  const hasBlocking = findings.some((d) => d.semantic === "blocking");
  const mapped = input.classify?.(findings) ?? {
    status: hasBlocking ? "failed" : "succeeded",
    semantic: hasBlocking ? "blocking" : "warning"
  };
  return findingsResult(findings, mapped, check.completed ? input.fields : { ...input.fields, inconclusive: true });
}

export {
  firstOutputLine,
  spawnTimedOut,
  classifyRunOutcome,
  spawnFailedWithNoOutput,
  formatToolFailure,
  skipUnlessToolRan,
  faultIfCutShort,
  recordParsedNothing,
  EMPTY_REPORT,
  entriesOnly,
  readReport,
  REPORT_LINE,
  readReportLines,
  parseToolRun,
  finishParsedRun,
  checkCompleted,
  checkUnchecked,
  finishLaneRun
};
