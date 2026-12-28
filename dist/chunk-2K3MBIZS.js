import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  PROCESS_SINGLETON_RESET_KIND,
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getMaxLogSizeMB,
  getProbeHomeIgnoreFileFailure,
  getProbeHomeRedirectEvent,
  getProcessSingletonResets,
  getSinkOptionConflicts,
  getSinkRotations,
  getSinkTruncateRefusals,
  getSinkWriteFailures,
  getTurnId,
  logLatency,
  resetSinkRotations,
  resetSinkWriteFailures
} from "./chunk-NNAUY4RR.js";
import {
  getInvalidEnvKnobs,
  isTestMode
} from "./chunk-IUOGRQO4.js";
import {
  getPathIdentityFallbacks,
  resetPathIdentityFallbacks
} from "./chunk-VKQI3QBW.js";

// dist/clients/extension-log.js
import * as path from "node:path";
var EXTENSION_LOG_FILE = path.join(getGlobalPiLensLogDir(), "extension.log");
var writer = createNdjsonLogger({
  filePath: EXTENSION_LOG_FILE,
  maxBytes: getMaxLogSizeMB() * 1024 * 1024
});
function logExtension(entry) {
  if (isTestMode())
    return;
  writer.log({
    ts: (/* @__PURE__ */ new Date()).toISOString(),
    pid: process.pid,
    turnId: getTurnId(),
    level: entry.level ?? "error",
    subsystem: entry.subsystem,
    message: entry.message,
    ...entry.metadata ? { metadata: entry.metadata } : {}
  });
}
function createSubsystemLogger(subsystem, defaultLevel = "debug") {
  const at = (level) => (message, metadata) => {
    logExtension({ subsystem, message, level, metadata });
  };
  const logger = at(defaultLevel);
  logger.error = at("error");
  logger.warn = at("warn");
  logger.debug = at("debug");
  return logger;
}
function flushExtensionLog() {
  return writer.flush();
}

// dist/clients/ledger-bounds.js
var LEDGER_FIELD_MAX = 200;
var DEGRADATION_ENTRIES_PER_KIND = 20;
function normalizeForLedger(value) {
  if (value === null || value === void 0)
    return "unknown";
  if (typeof value === "object" && !Object.hasOwn(value, "toString")) {
    const proto = Object.getPrototypeOf(value);
    if (proto === Object.prototype || proto === null || Array.isArray(value)) {
      try {
        return JSON.stringify(value) ?? "unknown";
      } catch {
        return "[unserializable object]";
      }
    }
  }
  return String(value);
}
function truncateForLedger(value) {
  const text = normalizeForLedger(value);
  return text.length > LEDGER_FIELD_MAX ? `${text.slice(0, LEDGER_FIELD_MAX)}\u2026` : text;
}

// dist/clients/degradation-ledger.js
import { createHash } from "node:crypto";
var ENTRIES_PER_KIND = DEGRADATION_ENTRIES_PER_KIND;
var MAX_DISTINCT_KINDS = 32;
var OVERFLOW_KIND = "other";
var groups = /* @__PURE__ */ new Map();
var onceKeys = /* @__PURE__ */ new Set();
var tallies = /* @__PURE__ */ new Map();
var ledgerGeneration = 0;
function getDegradationLedgerGeneration() {
  return ledgerGeneration;
}
function recordDegradation(record) {
  try {
    const kind = boundedKind(record.kind);
    const subject = subjectForLedger(record.subject);
    const reason = truncateForLedger(record.reason);
    let group = groups.get(kind);
    if (!group) {
      group = { count: 0, entries: [] };
      groups.set(kind, group);
    }
    const admitted = group.entries.length < ENTRIES_PER_KIND;
    group.count += 1;
    group.entries.push({ subject, reason });
    if (group.entries.length > ENTRIES_PER_KIND)
      group.entries.shift();
    return admitted;
  } catch (error) {
    debugLedgerFailure("record", error);
    return false;
  }
}
function recordDegradationOnce(record) {
  try {
    const { kind: rawKind, subject: rawSubject, reason, metadata, code } = record;
    const kindText = truncateForLedger(rawKind);
    const subjectText = subjectIdentity(rawSubject);
    const key = onceKey(kindText, subjectText);
    if (onceKeys.has(key))
      return false;
    onceKeys.add(key);
    const kind = boundedKind(kindText);
    const subject = subjectForLedger(subjectText);
    if (recordDegradation({ kind, subject, reason })) {
      logDurableDegradation(kind, subject, 1, metadata, code);
    }
    return true;
  } catch (error) {
    debugLedgerFailure("record-once", error);
    return false;
  }
}
function onceKey(kindText, subjectText) {
  return createHash("sha256").update(JSON.stringify([kindText, subjectText])).digest("hex");
}
function incrementDegradationCount(record) {
  try {
    const { kind: rawKind, subject: rawSubject } = record;
    const kindText = truncateForLedger(rawKind);
    const subjectText = subjectIdentity(rawSubject);
    const kind = boundedKind(kindText);
    const subject = subjectForLedger(subjectText);
    const reason = truncateForLedger(record.reason);
    const key = onceKey(kindText, subjectText);
    const count = (tallies.get(key) ?? 0) + 1;
    tallies.set(key, count);
    let group = groups.get(kind);
    if (!group) {
      group = { count: 0, entries: [] };
      groups.set(kind, group);
    }
    const existing = group.entries.findIndex((candidate) => candidate.subject === subject);
    const admitted = existing >= 0 || group.entries.length < ENTRIES_PER_KIND;
    group.count += 1;
    const entry = { subject, reason: `${reason} (count: ${count})` };
    if (existing >= 0)
      group.entries.splice(existing, 1);
    group.entries.push(entry);
    if (group.entries.length > ENTRIES_PER_KIND)
      group.entries.shift();
    if (admitted && isPowerOfTwo(count)) {
      logDurableDegradation(kind, subject, count, record.metadata, record.code);
    }
    return count === 1;
  } catch (error) {
    debugLedgerFailure("increment", error);
    return false;
  }
}
function subjectFilePath(subject) {
  const separator = subject.indexOf("\0");
  return separator === -1 ? subject : subject.slice(0, separator);
}
function logDurableDegradation(kind, subject, count, metadata, code) {
  const boundedMetadata = boundLedgerMetadata(metadata);
  logLatency({
    type: "phase",
    phase: "degradation_ledger",
    filePath: subjectFilePath(subject),
    durationMs: 0,
    metadata: {
      ...boundedMetadata,
      kind,
      subject,
      count,
      ledgerGeneration,
      // Reserved row field, written AFTER the bounded caller metadata so the
      // `MAX_METADATA_KEYS` cap cannot evict the stable code (#2418).
      ...code ? { code } : {}
    }
  });
}
var MAX_METADATA_KEYS = 8;
function boundLedgerMetadata(metadata) {
  if (!metadata)
    return {};
  const entries = Object.entries(metadata);
  const kept = entries.slice(0, MAX_METADATA_KEYS);
  const bounded = Object.fromEntries(kept.map(([key, value]) => [key, truncateForLedger(value)]));
  const dropped = entries.length - kept.length;
  if (dropped > 0)
    bounded.metadataDropped = dropped;
  return bounded;
}
function isPowerOfTwo(value) {
  return value > 0 && (value & value - 1) === 0;
}
function subjectForLedger(value) {
  const subject = truncateForLedger(value);
  return subject.trim() === "" ? "unknown" : subject;
}
function subjectIdentity(value) {
  const text = normalizeForLedger(value);
  return text.trim() === "" ? "unknown" : text;
}
function boundedKind(value) {
  const kind = truncateForLedger(value);
  if (groups.has(kind) || kind === OVERFLOW_KIND)
    return kind;
  return groups.size < MAX_DISTINCT_KINDS - 1 ? kind : OVERFLOW_KIND;
}
function getDegradationSummary() {
  const summary = [...groups.entries()].map(([kind, group]) => ({
    kind,
    count: group.count,
    droppedCount: group.count - group.entries.length,
    latestReasons: group.entries.map((entry) => ({ ...entry }))
  }));
  const identityFallbacks = getPathIdentityFallbacks();
  if (identityFallbacks.length > 0) {
    summary.push({
      kind: "path-identity-fallback",
      count: identityFallbacks.reduce((total, row) => total + row.count, 0),
      droppedCount: 0,
      latestReasons: identityFallbacks.map((row) => ({
        subject: truncateForLedger(row.code),
        reason: truncateForLedger(`${row.count} fallback(s) to an ancestor identity; first: ${row.firstPath}`)
      }))
    });
  }
  const invalidKnobs = getInvalidEnvKnobs();
  if (invalidKnobs.length > 0) {
    summary.push({
      kind: "env-knob-invalid",
      count: invalidKnobs.length,
      droppedCount: 0,
      latestReasons: invalidKnobs.map((knob) => ({
        subject: truncateForLedger(knob.name),
        reason: truncateForLedger(`"${knob.raw}" is not a ${knob.rule === "positive" ? "positive" : "non-negative"} whole number; the default applies`)
      }))
    });
  }
  const sinkFailures = getSinkWriteFailures();
  if (sinkFailures.length > 0) {
    summary.push({
      kind: "log-sink-write-failure",
      count: sinkFailures.reduce((total, sink) => total + sink.droppedCount, 0),
      droppedCount: 0,
      latestReasons: sinkFailures.map((sink) => ({
        subject: truncateForLedger(sink.file),
        reason: truncateForLedger(`${sink.droppedCount} dropped write(s) after reopen-retry failed`)
      }))
    });
  }
  const sinkRotations = getSinkRotations();
  const rotated = sinkRotations.filter((sink) => sink.rotationCount > 0);
  if (rotated.length > 0) {
    summary.push({
      kind: "log-sink-rotated",
      count: rotated.reduce((total, sink) => total + sink.rotationCount, 0),
      droppedCount: 0,
      latestReasons: rotated.map((sink) => ({
        subject: truncateForLedger(sink.file),
        reason: truncateForLedger(`${sink.rotationCount} rotation(s) at the configured byte bound`)
      }))
    });
  }
  const rotateFailed = sinkRotations.filter((sink) => sink.failureCount > 0);
  if (rotateFailed.length > 0) {
    summary.push({
      kind: "log-sink-rotate-failed",
      count: rotateFailed.reduce((total, sink) => total + sink.failureCount, 0),
      droppedCount: 0,
      latestReasons: rotateFailed.map((sink) => ({
        subject: truncateForLedger(sink.file),
        reason: truncateForLedger(`${sink.failureCount} failed rotation attempt(s); this sink is growing past its byte bound`)
      }))
    });
  }
  const optionConflicts = getSinkOptionConflicts();
  if (optionConflicts.length > 0) {
    summary.push({
      kind: "log-sink-option-conflict",
      count: optionConflicts.length,
      droppedCount: 0,
      latestReasons: optionConflicts.map((sink) => ({
        subject: truncateForLedger(sink.file),
        reason: truncateForLedger("shared writer rotation options differed across module graphs; first writer retained ownership")
      }))
    });
  }
  const truncateRefusals = getSinkTruncateRefusals();
  if (truncateRefusals.length > 0) {
    summary.push({
      kind: "log-sink-truncate-refused",
      count: truncateRefusals.reduce((total, sink) => total + sink.refusedCount, 0),
      droppedCount: 0,
      latestReasons: truncateRefusals.map((sink) => ({
        subject: truncateForLedger(sink.file),
        reason: truncateForLedger(`${sink.refusedCount} truncate call(s) refused: a test process aimed them at the real ~/.pi-lens`)
      }))
    });
  }
  const singletonResets = getProcessSingletonResets();
  if (singletonResets.length > 0) {
    summary.push({
      kind: PROCESS_SINGLETON_RESET_KIND,
      count: singletonResets.length,
      droppedCount: 0,
      latestReasons: singletonResets.map((reset) => ({
        subject: truncateForLedger(reset.family),
        reason: truncateForLedger(reset.reason)
      }))
    });
  }
  const probeHomeRedirect = getProbeHomeRedirectEvent();
  if (probeHomeRedirect) {
    summary.push({
      kind: "global-dir-probe-redirect",
      count: 1,
      droppedCount: 0,
      latestReasons: [
        {
          subject: truncateForLedger(probeHomeRedirect.probeHome),
          reason: truncateForLedger("PI_LENS_HOME unset with cwd in an agent worktree/tmp probe context, or PILENS_PROBE=1 forced it; LOGS redirected away from the real home directory (tools, bin and instances.json are unaffected)")
        }
      ]
    });
  }
  const ignoreFileFailure = getProbeHomeIgnoreFileFailure();
  if (ignoreFileFailure) {
    summary.push({
      kind: "probe-home-ignore-file-failed",
      count: 1,
      droppedCount: 0,
      latestReasons: [
        {
          subject: truncateForLedger(ignoreFileFailure.probeHome),
          reason: truncateForLedger(`could not create the probe home or its .gitignore (${ignoreFileFailure.code})`)
        }
      ]
    });
  }
  return summary;
}
function isRenderableSummary(value) {
  if (!Array.isArray(value))
    return false;
  return value.every((group) => {
    if (group === null || typeof group !== "object")
      return false;
    const candidate = group;
    return typeof candidate.kind === "string" && typeof candidate.count === "number" && Array.isArray(candidate.latestReasons) && candidate.latestReasons.every((entry) => entry !== null && typeof entry === "object" && typeof entry.subject === "string" && typeof entry.reason === "string");
  });
}
var INFORMATIONAL_DEGRADATION_KINDS = /* @__PURE__ */ new Set([
  "log-sink-rotated",
  // Project-scoped autofix dedupe is intentional, not a failed fixer (#4862).
  "deferred-autofix-duplicate-scope",
  // #2504 review round 8 (S1): both fire on the ordinary re-edit cadence
  // (a carry-forward window closing, or a session boundary) and are
  // self-healing -- the next turn's analysis or deferral re-observes the
  // file -- so a `⚠` overstates them the same way a routine log rotation
  // would.
  "actionable-warnings-inband-superseded",
  "actionable-warnings-deferred-superseded",
  // #2523: a hook await abandoned because the session is tearing down. The
  // teardown signal firing is the design working, so it is a tally; the
  // BUDGET blow-out (`hook-await-exceeded`) is the line that has to stand
  // out, and a caller's own Escape records nothing at all.
  "hook-await-abandoned",
  // #2524: can fire on a query that ultimately settles `ok` (see the kind's
  // doc comment above) and is frequent/self-healing by design — a `⚠` would
  // cry wolf on the sampler's ordinary best-effort data loss.
  "resource-sampler-scanner-escalated",
  // #1129: an ephemeral data dir for a tmp checkout is decision B working.
  "data-dir-ephemeral",
  // #2874: a successful legacy-directory migration is an upgrade tally, not
  // a call to action. The hash-only subject avoids exposing the project path.
  "data_dir_migrated",
  // #6568: the user already got the notice this row records.
  "legacy-data-dir-ignored",
  // #3498: a queued registry removal that landed is the retry working; the
  // `instance-registry-deregister-queued` beside it is the line that stands out.
  "instance-registry-child-removal-deferred",
  "instance-registry-deregister-landed",
  // #3813: a part the cap cut was kept pending for the next turn, which is
  // the cap and its re-offer working together; the agent's message carries
  // the "N held" note, and the ledger needs only the tally.
  "turn-end-sections-held",
  // #3952: both are the idle-eviction POLICY answering, not a timer that
  // failed. `lsp-idle-eviction` is the memory bound releasing a client that
  // respawns on the next request; `lsp-idle-eviction-declined` is the
  // declaration `resident` doing its job, once per server, so a
  // nominal session writes up to one row per `resident` server (the five
  // held indexers today, #5700). A `⚠` per server on every healthy session is
  // the cry-wolf shape #2505 rejected; the sibling that DOES stand out is a
  // measurement whose arm never reached the policy, and that one reads as a
  // missing row, not as a warning here.
  "lsp-idle-eviction",
  "lsp-idle-eviction-declined",
  // #5700: the open-document cap closing a cold document is the resident
  // budget working; the server reopens it on the next touch.
  "lsp-open-document-cap",
  // #5733: a group that outlived its leader at shutdown was SIGKILLed; the
  // ladder ending it is the design working.
  "held-group-outlived-leader"
]);
function renderDegradationLines(summary = getDegradationSummary()) {
  if (!isRenderableSummary(summary))
    return [];
  if (summary.length === 0)
    return [];
  return [
    "Degradations:",
    ...summary.map((group) => {
      if (INFORMATIONAL_DEGRADATION_KINDS.has(group.kind)) {
        return `  ${group.kind}: ${group.count}`;
      }
      const latest = group.latestReasons.at(-1);
      return `  \u26A0 ${group.kind}: ${group.count}${latest ? ` \u2014 ${latest.subject}: ${latest.reason}` : ""}`;
    })
  ];
}
function debugLedgerFailure(operation, error) {
  try {
    logExtension({
      subsystem: "degradation-ledger",
      level: "debug",
      message: `${operation} failed: ${error instanceof Error ? error.message : String(error)}`
    });
  } catch {
  }
}
function resetDegradationLedger() {
  groups.clear();
  onceKeys.clear();
  tallies.clear();
  ledgerGeneration++;
  resetSinkWriteFailures();
  resetSinkRotations();
  resetPathIdentityFallbacks();
}

// dist/clients/hook-budgets.js
var HOOK_WALL_BUDGET_MS = Object.freeze({
  /** Visible startup work; the user is watching a progress line. */
  session_start: 5e3,
  /** Pure bookkeeping — nothing here may await (#2523 contract). */
  turn_start: 0,
  /** Measured p50 3687 ms / p90 14246 ms today. The gap IS the issue. */
  turn_end: 3e3,
  /** Measured p90 10043 ms today, from one unbounded pipeline re-entry. */
  agent_end: 1e3,
  /** The designated place for settled-time sweeps; the widest non-edit budget. */
  agent_settled: 1e4,
  /** Measured 3000 ms auxiliary bound plus 500 ms hook overhead. */
  agent_before_settle: 3500,
  /** Read/Grep/Glob/Bash: must never await analyzer bootstrap (AC5). */
  tool_result_read_only: 500,
  /** The ONLY path the contract lets block the host, and only this long. */
  tool_result_edit: 1e4,
  /** Replacement teardown is synchronous so its successor ordering is preserved (#3881). */
  session_shutdown: 0,
  /** The maintainer amendment permits quit-only sink draining before process exit (#2523). */
  session_shutdown_quit: 500,
  /** Re-checks open blockers the transcript lost (#5905); most prompts owe none. */
  before_agent_start: 1e3,
  /** Synchronous message contribution; the host is blocked on the answer. */
  context: 0,
  /** Fork bookkeeping; the session is being replaced under it. */
  session_before_fork: 0
});
var HOOK_BUDGET_KEYS = Object.keys(HOOK_WALL_BUDGET_MS);

// dist/clients/content-stamp.js
import { createHash as createHash2 } from "node:crypto";
import * as fs from "node:fs";
var CONTENT_HASH_MAX_BYTES = 4 * 1024 * 1024;
function hashContentBytes(bytes) {
  return createHash2("sha256").update(bytes).digest("hex");
}
function hashFileBytes(filePath) {
  return hashContentBytes(fs.readFileSync(filePath));
}
function stampContentBytes(bytes, mtimeMs) {
  return {
    size: bytes.byteLength,
    mtimeMs,
    ...bytes.byteLength <= CONTENT_HASH_MAX_BYTES ? { sha256: hashContentBytes(bytes) } : {}
  };
}

export {
  logExtension,
  createSubsystemLogger,
  flushExtensionLog,
  LEDGER_FIELD_MAX,
  DEGRADATION_ENTRIES_PER_KIND,
  truncateForLedger,
  getDegradationLedgerGeneration,
  recordDegradation,
  recordDegradationOnce,
  incrementDegradationCount,
  getDegradationSummary,
  renderDegradationLines,
  resetDegradationLedger,
  HOOK_WALL_BUDGET_MS,
  CONTENT_HASH_MAX_BYTES,
  hashContentBytes,
  hashFileBytes,
  stampContentBytes
};
