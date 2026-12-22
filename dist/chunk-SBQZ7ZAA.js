import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  CANONICAL_GLOBAL_CONFIG_FILE,
  CANONICAL_PROJECT_CONFIG_FILE,
  CONFIG_SCHEMA_ANCHOR_KEY,
  CONFIG_SCHEMA_ID,
  DEPRECATED_CONFIG_SURFACES,
  FRESHNESS_CADENCE_MS,
  GLOBAL_CONFIG_LOCATIONS,
  LEGACY_ROOT_LSP_KEYS,
  LSP_NAMESPACE_KEY,
  PROJECT_CONFIG_BASENAMES,
  PROJECT_CONFIG_LOCATIONS,
  STABILITY_TIER_KEY,
  configSearchDirs,
  dirMtimesStillFresh,
  errorClassName,
  findPiLensConfigMarkerInDir,
  getPiLensGlobalConfigPath,
  holdsCanonicalProjectConfig,
  isResolvedGlobalConfigPath,
  withConfigDiagnosticCode
} from "./chunk-2VV2XW2J.js";
import {
  PROCESS_SINGLETON_RESET_KIND,
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getMaxLogSizeMB,
  getProbeHomeIgnoreFileFailure,
  getProbeHomeRedirectEvent,
  getProcessSingleton,
  getProcessSingletonResets,
  getSinkOptionConflicts,
  getSinkRotations,
  getSinkTruncateRefusals,
  getSinkWriteFailures,
  getTurnId,
  logLatency,
  redactSecrets,
  resetSinkRotations,
  resetSinkWriteFailures
} from "./chunk-RW372LZX.js";
import {
  getInvalidEnvKnobs,
  isTestMode,
  toPositiveFinite
} from "./chunk-IUOGRQO4.js";
import {
  basenameForShape,
  getPathIdentityFallbacks,
  homeRelativePath,
  isUnderDir,
  isWindowsPath,
  normalizeFilePath,
  pathsEqual,
  realpathOrResolve,
  resetPathIdentityFallbacks,
  toPosix,
  toProjectRelativePath,
  walkUpDirs
} from "./chunk-IVMRJZ6O.js";
import {
  BoundedFifoMap,
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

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
function recordDegradation(record4) {
  try {
    const kind = boundedKind(record4.kind);
    const subject = subjectForLedger(record4.subject);
    const reason = truncateForLedger(record4.reason);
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
function recordDegradationOnce(record4) {
  try {
    const { kind: rawKind, subject: rawSubject, reason, metadata, code } = record4;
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
function incrementDegradationCount(record4) {
  try {
    const { kind: rawKind, subject: rawSubject } = record4;
    const kindText = truncateForLedger(rawKind);
    const subjectText = subjectIdentity(rawSubject);
    const kind = boundedKind(kindText);
    const subject = subjectForLedger(subjectText);
    const reason = truncateForLedger(record4.reason);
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
      logDurableDegradation(kind, subject, count, record4.metadata, record4.code);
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

// dist/clients/spawn-abort-scope.js
import { AsyncLocalStorage } from "node:async_hooks";
var FAMILY = "spawn-abort-scope";
var VERSION = 1;
var scopes = getProcessSingleton(FAMILY, VERSION, () => ({
  abort: new AsyncLocalStorage(),
  cooldown: new AsyncLocalStorage()
}));
var spawnAbortScope = scopes.abort;
var spawnCooldownScope = scopes.cooldown;

// dist/clients/string-utils.js
function compareOrdinal(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// dist/clients/generated-artifacts.js
import * as fs from "node:fs";
import * as path2 from "node:path";
var DEFAULT_HEADER_BYTES = 4096;
var GENERATED_DIR_NAMES = /* @__PURE__ */ new Set([
  "generated",
  "__generated__",
  "codegen",
  "__codegen__",
  "generated-sources",
  "generated_sources",
  "dist",
  "openapi-generated",
  ".openapi-generator"
]);
var GENERATED_HEADER_PATTERNS = [
  /@generated\b/i,
  /@ts-nocheck\b/i,
  /\bcode generated\b/i,
  /\bdo not edit\b/i,
  /\bautomatically generated\b/i,
  /\bthis file was generated\b/i,
  /\bgenerated by protoc\b/i,
  /\bgenerated by graphql-code-generator\b/i,
  /\bgenerated by openapi-generator\b/i,
  /\bgenerated by swagger codegen\b/i
];
var LOCKFILE_NAMES = /* @__PURE__ */ new Set([
  "package-lock.json",
  "packages.lock.json",
  "npm-shrinkwrap.json",
  "pnpm-lock.yaml",
  "yarn.lock",
  "bun.lock",
  "cargo.lock",
  "composer.lock",
  "gemfile.lock",
  "poetry.lock",
  "uv.lock",
  "go.sum"
]);
var GENERATED_FILE_PATTERNS = [
  /(^|[._-])generated([._-]|$)/i,
  /(^|[._-])gen([._-])/i,
  /_generated\.(go|rs|py|rb|java|kt|ts|tsx|js|jsx|mjs|cjs)$/i,
  /_gen\.(go|rs|py|rb|java|kt|ts|tsx|js|jsx|mjs|cjs)$/i,
  /\.pb\.(go|ts|tsx|js|jsx|mjs|cjs)$/i,
  /_pb2(_grpc)?\.py$/i,
  /\.sql\.(go|ts|js)$/i,
  /_sqlc\.go$/i,
  /\.g\.([jt]sx?|mjs|cjs|rs|go)$/i
];
var MINIFIED_BUNDLE_FILE_PATTERNS = [
  /\.min\.(js|mjs|cjs|css)$/i,
  /\.(bundle|chunk)\.(js|mjs|cjs|css)$/i
];
var DECLARATION_FILE_PATTERNS = [/\.d\.ts$/i, /\.d\.mts$/i, /\.d\.cts$/i];
function pathSegments(filePath) {
  return path2.normalize(filePath).split(/[\\/]+/).filter(Boolean);
}
function isGeneratedArtifactDirectoryName(dirName) {
  return GENERATED_DIR_NAMES.has(dirName.trim().toLowerCase());
}
function isDeclarationFile(filePath) {
  const base = basenameForShape(filePath).toLowerCase();
  return DECLARATION_FILE_PATTERNS.some((pattern) => pattern.test(base));
}
function hasStrongGeneratedArtifactPath(filePath) {
  const segments = pathSegments(filePath);
  const dirSegments = segments.slice(0, -1);
  if (dirSegments.some((segment) => isGeneratedArtifactDirectoryName(segment))) {
    return true;
  }
  const base = basenameForShape(filePath);
  if (LOCKFILE_NAMES.has(base.toLowerCase()))
    return true;
  return MINIFIED_BUNDLE_FILE_PATTERNS.some((pattern) => pattern.test(base));
}
function hasWeakGeneratedFileNamePattern(filePath) {
  const base = basenameForShape(filePath);
  return GENERATED_FILE_PATTERNS.some((pattern) => pattern.test(base));
}
function hasGeneratedArtifactContent(content) {
  const header = content.slice(0, DEFAULT_HEADER_BYTES);
  return GENERATED_HEADER_PATTERNS.some((pattern) => pattern.test(header));
}
var MACHINE_EMITTED_LINE_SHAPE_MIN_CONTENT = 2048;
var MACHINE_EMITTED_LINE_SHAPE_MEAN_THRESHOLD = 2500;
function classifyMachineEmittedLineShape(content) {
  const contentLength = content.length;
  if (contentLength < MACHINE_EMITTED_LINE_SHAPE_MIN_CONTENT) {
    return { generated: false, meanLineLength: 0 };
  }
  let nonEmptyLineTotal = 0;
  let nonEmptyLineCount = 0;
  let currentLineLength = 0;
  for (let i = 0; i < contentLength; i++) {
    const code = content.charCodeAt(i);
    if (code === 10) {
      if (currentLineLength > 0) {
        nonEmptyLineTotal += currentLineLength;
        nonEmptyLineCount += 1;
      }
      currentLineLength = 0;
    } else if (code !== 13) {
      currentLineLength += 1;
    }
  }
  if (currentLineLength > 0) {
    nonEmptyLineTotal += currentLineLength;
    nonEmptyLineCount += 1;
  }
  if (nonEmptyLineCount === 0)
    return { generated: false, meanLineLength: 0 };
  const meanLineLength = nonEmptyLineTotal / nonEmptyLineCount;
  return {
    generated: meanLineLength > MACHINE_EMITTED_LINE_SHAPE_MEAN_THRESHOLD,
    meanLineLength
  };
}
var HEADER_VERDICT_MEMO_CAP = 5e4;
var headerAnalysisMemo = new BoundedLruCache(HEADER_VERDICT_MEMO_CAP);
function readFileHeader(filePath, maxBytes = DEFAULT_HEADER_BYTES) {
  let fd;
  try {
    fd = fs.openSync(filePath, "r");
    const buffer = Buffer.alloc(Math.max(0, maxBytes));
    const bytesRead = fs.readSync(fd, buffer, 0, buffer.length, 0);
    return buffer.toString("utf8", 0, bytesRead);
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0) {
      try {
        fs.closeSync(fd);
      } catch {
      }
    }
  }
}
function analyzeFileHeader(filePath, maxBytes) {
  let key;
  try {
    const st = fs.statSync(filePath);
    key = `${st.mtimeMs}:${st.size}:${maxBytes}:${filePath}`;
  } catch {
    return void 0;
  }
  const cached = headerAnalysisMemo.get(key);
  if (cached !== void 0)
    return cached;
  const header = readFileHeader(filePath, maxBytes);
  const analysis = header === void 0 ? { banner: false, shape: { generated: false, meanLineLength: 0 } } : {
    banner: hasGeneratedArtifactContent(header),
    shape: classifyMachineEmittedLineShape(header)
  };
  headerAnalysisMemo.set(key, analysis);
  return analysis;
}
function classifyGeneratedOrArtifactDetailed(filePath, options = {}) {
  if (hasStrongGeneratedArtifactPath(filePath)) {
    return { verdict: "generated", evidence: "strong" };
  }
  if (options.includeDeclarations && isDeclarationFile(filePath)) {
    return { verdict: "generated", evidence: "strong" };
  }
  const weakNameMatch = hasWeakGeneratedFileNamePattern(filePath);
  if (options.content !== void 0) {
    if (hasGeneratedArtifactContent(options.content)) {
      return { verdict: "generated", evidence: "content" };
    }
    const shape = classifyMachineEmittedLineShape(options.content);
    if (shape.generated) {
      return {
        verdict: "generated",
        evidence: "line-shape",
        lineShapeMean: shape.meanLineLength
      };
    }
    return { verdict: weakNameMatch ? "override" : "clean" };
  }
  if (options.readContentHeader) {
    const analysis = analyzeFileHeader(filePath, options.maxHeaderBytes ?? DEFAULT_HEADER_BYTES);
    if (analysis?.banner) {
      return { verdict: "generated", evidence: "content" };
    }
    if (analysis?.shape.generated) {
      return {
        verdict: "generated",
        evidence: "line-shape",
        lineShapeMean: analysis.shape.meanLineLength
      };
    }
    return { verdict: weakNameMatch ? "override" : "clean" };
  }
  return weakNameMatch ? { verdict: "generated", evidence: "name-only" } : { verdict: "clean" };
}
function classifyGeneratedOrArtifact(filePath, options = {}) {
  return classifyGeneratedOrArtifactDetailed(filePath, options).verdict;
}
function isGeneratedOrArtifact(filePath, options = {}) {
  return classifyGeneratedOrArtifact(filePath, options) === "generated";
}

// dist/clients/file-role.js
import { dirname, win32 } from "node:path";
var RE_EXPORT_LINE = /^export\s+(type\s+)?\*\s+from\s+|^export\s*\{[^}]*\}\s+from\s+/;
function isReExportBarrel(content) {
  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("//") && !l.startsWith("*") && !l.startsWith("/*"));
  return lines.length > 0 && lines.every((l) => RE_EXPORT_LINE.test(l));
}
function isTypeStub(content) {
  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("//") && !l.startsWith("*") && !l.startsWith("/*") && l !== "{" && l !== "}");
  if (lines.length < 4)
    return false;
  const typeOnlyLines = lines.filter((l) => /^(export\s+)?(interface|type|abstract\s+class|declare\s+(class|function|const|var|let|module|namespace|enum))\s+/.test(l) || /^(import\s+type\s+|import\s+\{)/.test(l) || /^export\s+type\s+\{/.test(l));
  return typeOnlyLines.length / lines.length >= 0.75;
}
function testFileNameMatches(rawBase, base) {
  return base.includes(".test.") || base.includes(".spec.") || base.includes("_test.") || base.includes("_spec.") || base.startsWith("test_") || base.startsWith("spec_") || /(Test|Tests|TestCase)\.(java|kt|kts|cs|fs|php)$/.test(rawBase);
}
function isTestFileName(filePath) {
  const rawBase = basenameForShape(filePath);
  return testFileNameMatches(rawBase, rawBase.toLowerCase());
}
function detectFileRole(filePath, content) {
  const windowsShaped = isWindowsPath(filePath);
  const rawBase = basenameForShape(filePath);
  const base = rawBase.toLowerCase();
  const dir = toPosix(windowsShaped ? win32.dirname(filePath) : dirname(filePath)).toLowerCase();
  if (testFileNameMatches(rawBase, base) || /(^|[\\/])__tests__([\\/]|$)/.test(dir) || dir.includes("/test/") || dir.includes("/tests/") || dir.includes("/spec/") || dir.includes("/specs/") || /[/_-]tests?\/?$/.test(dir) || /[/_-]specs?\/?$/.test(dir))
    return "test";
  if (isGeneratedOrArtifact(filePath, { content, includeDeclarations: false })) {
    return "generated";
  }
  if (dir.includes("/migrations/") || dir.includes("/migration/") || /\/\d{4,}_[a-z]/.test(dir + "/" + base))
    return "migration";
  if (base.endsWith(".config.ts") || base.endsWith(".config.js") || base.endsWith(".config.mjs") || base.endsWith(".config.cjs") || base === "vite.config.ts" || base === "jest.config.ts" || base === "jest.config.js" || base === "webpack.config.js" || base === "rollup.config.js" || base === "tailwind.config.js" || base === "tailwind.config.ts" || base === "next.config.js" || base === "next.config.mjs")
    return "config";
  if (base.endsWith(".d.ts"))
    return "stub";
  if (content && isTypeStub(content))
    return "stub";
  const isIndexFile = base === "index.ts" || base === "index.tsx" || base === "index.js" || base === "index.mjs" || base === "index.cjs" || base === "index.jsx" || base === "__init__.py" || base === "mod.rs";
  if (isIndexFile) {
    if (content && isReExportBarrel(content))
      return "re-export";
    return "init";
  }
  return "source";
}

// dist/clients/path-keyed-map.js
var PathKeyedMap = class {
  normalize;
  store;
  /**
   * `maxEntries` bounds the map with insertion-order (FIFO) eviction, on
   * `BoundedFifoMap` — the repo's one eviction implementation (#2442). Omit
   * it for an unbounded map. A path-keyed map that needs a bound gets it
   * here rather than hand-rolling `keys().next().value` at the call site,
   * which is what `PartialApplyRecordStore` did before #2442's review round.
   *
   * FIFO, not LRU, and evicting AFTER the write, not before: a `set` of an
   * already-resident path is an update, and must not drop an unrelated file
   * to make room for a key that needs none.
   */
  constructor(normalize2, maxEntries) {
    this.normalize = normalize2;
    this.store = maxEntries === void 0 ? /* @__PURE__ */ new Map() : new BoundedFifoMap(maxEntries);
  }
  get size() {
    return this.store.size;
  }
  get(path5) {
    return this.store.get(this.normalize(path5))?.value;
  }
  has(path5) {
    return this.store.has(this.normalize(path5));
  }
  set(path5, value) {
    this.store.set(this.normalize(path5), { displayPath: path5, value });
    return this;
  }
  delete(path5) {
    if (this.store.delete(this.normalize(path5)))
      return true;
    for (const [key, entry] of this.store) {
      if (entry.displayPath !== path5)
        continue;
      this.store.delete(key);
      return true;
    }
    return false;
  }
  clear() {
    this.store.clear();
  }
  *keys() {
    for (const entry of this.store.values())
      yield entry.displayPath;
  }
  *values() {
    for (const entry of this.store.values())
      yield entry.value;
  }
  *entries() {
    for (const entry of this.store.values())
      yield [entry.displayPath, entry.value];
  }
  forEach(callback) {
    for (const entry of this.store.values()) {
      callback(entry.value, entry.displayPath, this);
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
};

// dist/clients/user-notify.js
var notifierGetter;
function notifyUserDegradation(message, level = "warning", options) {
  try {
    const notify = options?.notifier ?? notifierGetter?.();
    const coded = options?.code ? withConfigDiagnosticCode(message, options.code) : message;
    notify?.(coded, level);
  } catch {
  }
}

// dist/clients/config-warn.js
var SUBSYSTEM_CONFIG_LABEL = {
  "lsp-config": "LSP config",
  "lens-config": "global config",
  "project-lens-config": "project config"
};
var IGNORED_CONFIG_CODE = "PILENS_CFG_0001";
var IGNORED_CONFIG_KIND = "config-ignored";
var DEPRECATED_CONFIG_KIND = "config-deprecated";
var SUPPRESSED_NOTICE_CODE = "PILENS_CFG_0007";
var SUPPRESSED_NOTICE_KIND = "config-notice-suppressed";
var DEPRECATION_NOUN_BY_CODE = new Map(DEPRECATED_CONFIG_SURFACES.map((row) => [
  row.code,
  row.kind === "file" ? "location" : "key"
]));
var warnedIgnoredConfigs = /* @__PURE__ */ new Set();
var JSON_PARSE_POSITION = /at position (\d+) \(line (\d+) column (\d+)\)/;
function isSyntaxError(error) {
  return typeof error === "object" && error !== null && error.name === "SyntaxError" && typeof error.message === "string";
}
function lineColAt(sourceText, offset) {
  let line = 1;
  let lastNewline = -1;
  for (let i = 0; i < offset; i++) {
    if (sourceText[i] === "\n") {
      line++;
      lastNewline = i;
    }
  }
  return { line, col: offset - lastNewline };
}
function parseUnexpectedTokenMessage(message) {
  const prefix = "Unexpected token '";
  if (!message.startsWith(prefix))
    return void 0;
  const closeIdx = message.indexOf("', ", prefix.length);
  const token = message.slice(prefix.length, closeIdx);
  let rest = message.slice(closeIdx + 3);
  if (rest.startsWith("..."))
    rest = rest.slice(3);
  if (!rest.startsWith('"'))
    return void 0;
  rest = rest.slice(1);
  const truncatedSuffix = '"... is not valid JSON';
  const plainSuffix = '" is not valid JSON';
  const snippet = rest.endsWith(truncatedSuffix) ? rest.slice(0, -truncatedSuffix.length) : rest.endsWith(plainSuffix) ? rest.slice(0, -plainSuffix.length) : void 0;
  return snippet === void 0 ? void 0 : { token, snippet };
}
function locateSyntaxErrorOffset(message, sourceText) {
  const stated = JSON_PARSE_POSITION.exec(message);
  if (stated)
    return Number(stated[1]);
  const parsed = parseUnexpectedTokenMessage(message);
  if (!parsed)
    return void 0;
  const { token, snippet } = parsed;
  const snippetAt = sourceText.indexOf(snippet);
  if (snippetAt === -1 || sourceText.indexOf(snippet, snippetAt + 1) !== -1) {
    return void 0;
  }
  const tokenAt = snippet.indexOf(token);
  const onlyTokenOccurrence = tokenAt !== -1 && snippet.indexOf(token, tokenAt + 1) === -1;
  return snippetAt + (onlyTokenOccurrence ? tokenAt : 0);
}
function normalizeParseErrorReason(error, options = {}) {
  if (options.classOnly) {
    return errorClassName(error);
  }
  if (isSyntaxError(error)) {
    if (options.sourceText !== void 0) {
      const offset = locateSyntaxErrorOffset(error.message, options.sourceText);
      if (offset !== void 0) {
        const { line, col } = lineColAt(options.sourceText, offset);
        return `${error.name} at line ${line} col ${col}`;
      }
      return error.name;
    }
    const match = JSON_PARSE_POSITION.exec(error.message);
    return match ? `${error.name} at line ${match[2]} col ${match[3]}` : error.name;
  }
  const message = error instanceof Error ? error.message : String(error);
  return redactSecrets(message);
}
function degradationKindFor(suppressedNotice, deprecationNoun) {
  if (suppressedNotice)
    return SUPPRESSED_NOTICE_KIND;
  return deprecationNoun ? DEPRECATED_CONFIG_KIND : IGNORED_CONFIG_KIND;
}
function noticeMessage(options) {
  const label = SUBSYSTEM_CONFIG_LABEL[options.subsystem];
  if (options.suppressedNotice) {
    return `${label} notices for ${options.file} were summarised: ${options.reason}`;
  }
  return options.deprecationNoun ? `deprecated ${label} ${options.deprecationNoun} in ${options.file}: ${options.reason}` : `ignoring invalid ${label} ${options.file}: ${options.reason}`;
}
function warnIgnoredConfigOnce(options) {
  const { subsystem, file, key } = options;
  const code = options.code ?? IGNORED_CONFIG_CODE;
  const reason = redactSecrets(typeof options.reason === "string" ? options.reason : normalizeParseErrorReason(options.reason.parseError, {
    sourceText: options.reason.sourceText
  }));
  const suppressedNotice = code === SUPPRESSED_NOTICE_CODE;
  const deprecationNoun = suppressedNotice ? void 0 : DEPRECATION_NOUN_BY_CODE.get(code);
  recordDegradationOnce({
    kind: degradationKindFor(suppressedNotice, deprecationNoun),
    subject: key ? `${file}\0${key}` : file,
    reason,
    metadata: { subsystem, configPath: file },
    code
  });
  const latchKey = `${subsystem}\0${file}\0${key ?? ""}\0${reason}`;
  if (warnedIgnoredConfigs.has(latchKey))
    return;
  warnedIgnoredConfigs.add(latchKey);
  const message = noticeMessage({
    subsystem,
    file,
    reason,
    suppressedNotice,
    deprecationNoun
  });
  logExtension({
    subsystem,
    level: "warn",
    message: withConfigDiagnosticCode(message, code),
    metadata: { configPath: file, reason, code, ...key ? { key } : {} }
  });
  notifyUserDegradation(`pi-lens: ${message}`, "warning", { code });
}
function resetIgnoredConfigWarnCache(subsystem) {
  if (!subsystem) {
    warnedIgnoredConfigs.clear();
    return;
  }
  for (const latchKey of warnedIgnoredConfigs) {
    if (latchKey.startsWith(`${subsystem}\0`)) {
      warnedIgnoredConfigs.delete(latchKey);
    }
  }
}

// dist/clients/config-core/provenance.js
var SOURCE_TIERS = [
  "builtin",
  "global",
  "project",
  "nested-project",
  "env",
  "cli",
  "host"
];
var TIER_CLASS = {
  builtin: "default",
  global: "operator",
  project: "repo",
  "nested-project": "repo",
  env: "operator",
  cli: "operator",
  host: "operator"
};
function tierPrecedence(tier) {
  return SOURCE_TIERS.indexOf(tier);
}
function isRepoTier(tier) {
  return TIER_CLASS[tier] === "repo";
}
function isOperatorTier(tier) {
  return TIER_CLASS[tier] === "operator";
}
function provenanceView(resolved, homeDir) {
  const entries = [...resolved.provenance.values()].map((entry) => ({
    key: entry.key,
    tier: entry.tier,
    ...entry.file === void 0 ? {} : { file: homeRelativePath(entry.file, homeDir) },
    ...entry.trust === void 0 ? {} : { trust: entry.trust }
  })).sort((left, right) => compareKeys(left.key, right.key));
  return { entries };
}
function provenanceFor(resolved, pointer) {
  let candidate = pointer;
  for (; ; ) {
    const entry = resolved.provenance.get(candidate);
    if (entry)
      return entry;
    if (candidate === "")
      return void 0;
    const cut = candidate.lastIndexOf("/");
    candidate = cut <= 0 ? "" : candidate.slice(0, cut);
  }
}
function compareKeys(left, right) {
  if (left < right)
    return -1;
  return left > right ? 1 : 0;
}

// dist/clients/config-core/records.js
var MAX_MIGRATION_RECORDS = DEGRADATION_ENTRIES_PER_KIND;
var MAX_RECORD_KEY_LENGTH = 120;
var UNBOUNDED_RECORD_CODES = /* @__PURE__ */ new Set(["PILENS_CFG_0008"]);
var SUBJECT_SEPARATOR = String.fromCharCode(0);
function migrationSubject(file, key) {
  return key.length > 0 ? `${file}${SUBJECT_SEPARATOR}${key}` : file;
}
function stripControlCharacters(text) {
  let out = "";
  for (const character of text) {
    const code = character.codePointAt(0) ?? 0;
    out += code < 32 || code === 127 ? " " : character;
  }
  return out;
}
function boundedKeyLabel(key) {
  const printable = stripControlCharacters(key).trim();
  const bounded = printable.length > MAX_RECORD_KEY_LENGTH ? `${printable.slice(0, MAX_RECORD_KEY_LENGTH)}...` : printable;
  return redactSecrets(bounded);
}
function jsonTypeName(value) {
  if (value === null)
    return "null";
  if (Array.isArray(value))
    return "array";
  return typeof value;
}
var UNANCHORED_RECORD_LABEL = "(config resolution)";
var MigrationRecordCollector = class {
  kept = [];
  dropped;
  limit;
  /**
   * `priorDropped` SEEDS the drop count with records an EARLIER bound already
   * discarded before this collector saw the list (#2426 review round 6, F1).
   *
   * The shared resolution is bounded twice by construction: `resolveConfig`
   * runs its own collector across every source, and the loader then finalizes
   * what survived plus the deprecation records it composes itself. Only the
   * second bound used to be counted, so a `.pi-lens.json` whose 40 refused
   * keys were truncated to 19 told the user ONE notice had been suppressed
   * when 21 had. A suppression count that undercounts is worse than no count:
   * it tells the user the list they were shown is almost complete.
   */
  constructor(limit = MAX_MIGRATION_RECORDS, priorDropped = 0) {
    this.limit = Math.max(0, Math.trunc(limit));
    this.dropped = Math.max(0, Math.trunc(priorDropped));
  }
  add(record4) {
    if (this.kept.length >= this.limit) {
      if (UNBOUNDED_RECORD_CODES.has(record4.code)) {
        this.kept.push(record4);
        return;
      }
      this.dropped += 1;
      return;
    }
    this.kept.push(record4);
  }
  /** The retained records, oldest first. */
  get records() {
    return this.kept;
  }
  /** How many records the bound discarded. Counted, never silently zero. */
  get droppedCount() {
    return this.dropped;
  }
  /**
   * The retained records plus, when the bound discarded any, ONE record
   * counting them.
   *
   * The whole of "bound a record list and say so when it truncates" lives
   * here, and nowhere else (#2426 review round 5, F-A/F-B/S-A). Three
   * producers had grown their own copy of it — the shared resolution, the
   * project loader's unknown-key scan, and (by omission, which is how the
   * defect showed) the project loader's legacy-document enumeration, which
   * shipped its records raw and let one file's key count set the
   * notification count. A fourth producer must not have to remember any of
   * this: it calls `finalizeRecords` and is bounded.
   *
   * Two finalized lists that anchor to the SAME file and suppress the SAME
   * number of records render one notice, not two. That is the warn-once
   * latch doing its documented job: both records state the identical fact
   * about the identical file, and the user has one thing to do about it.
   */
  finalize(anchor) {
    if (this.dropped === 0)
      return this.kept;
    const file = anchor?.file ?? UNANCHORED_RECORD_LABEL;
    return [
      ...this.kept,
      {
        code: "PILENS_CFG_0007",
        file,
        key: "",
        subject: migrationSubject(file, ""),
        reason: `${this.dropped} further config notices were suppressed by the bound of ${MAX_MIGRATION_RECORDS}`,
        ...anchor?.tier === void 0 ? {} : { tier: anchor.tier }
      }
    ];
  }
};
function finalizeRecords(records, anchor, priorDropped = 0) {
  const collector = new MigrationRecordCollector(MAX_MIGRATION_RECORDS - 1, priorDropped);
  for (const record4 of records)
    collector.add(record4);
  return collector.finalize(anchor);
}

// dist/clients/lens-flag-registry.js
function globalOptInFlag(name, description, configKey) {
  return {
    name,
    description,
    configKey,
    negated: false,
    default: false,
    scope: "global"
  };
}
var LENS_FLAGS = [
  {
    name: "no-lens",
    description: "Start pi-lens disabled for this session. Re-enable with /lens-toggle. Also via lens.enabled=false in ~/.pi-lens/config.json.",
    configKey: "lens.enabled",
    negated: true,
    default: false,
    scope: "global"
  },
  {
    name: "no-lsp",
    description: "Disable unified LSP diagnostics and use language-specific fallbacks (for example pyright). Also via lsp.enabled=false in ~/.pi-lens/config.json.",
    configKey: "lsp.enabled",
    negated: true,
    default: false,
    scope: "global"
  },
  {
    name: "no-autoformat",
    description: "Disable automatic formatting entirely (deferred format runs at agent_end by default). Also via format.enabled=false in config.",
    configKey: "format.enabled",
    negated: true,
    default: false,
    scope: "project"
  },
  {
    name: "immediate-format",
    description: 'Run automatic formatting immediately after each write/edit instead of deferring to agent_end. Also via format.mode="immediate" in config.',
    configKey: "format.mode",
    negated: false,
    default: false,
    scope: "global",
    readGlobal: (config) => {
      const format = config.format;
      if (!format || typeof format !== "object")
        return void 0;
      const mode = format.mode;
      if (mode !== "immediate" && mode !== "deferred")
        return void 0;
      return mode === "immediate";
    }
  },
  {
    name: "no-autofix",
    description: "Disable auto-fixing of lint issues (Biome, Ruff, ESLint). Also via autofix.enabled=false in config.",
    configKey: "autofix.enabled",
    negated: true,
    default: false,
    scope: "project"
  },
  {
    name: "lens-package-wide-autofix",
    description: "Opt-in (#5851): allow package-wide autofixers (rust-clippy, dart-analyze) in a trusted project. Default off; without it they report diagnostics only. Also via autofix.packageWide=true in .pi-lens.json.",
    configKey: "autofix.packageWide",
    negated: false,
    default: false,
    scope: "project",
    // Consent is the project's own (#5851): only the CLI flag or the
    // project's `.pi-lens.json` opts in, never the global config.
    readGlobal: () => void 0
  },
  {
    name: "no-tests",
    description: "Disable test runner on write. Also via tests.enabled=false in ~/.pi-lens/config.json.",
    configKey: "tests.enabled",
    negated: true,
    default: false,
    scope: "global"
  },
  {
    name: "no-delta",
    description: "Disable delta mode (show all diagnostics, not just new ones). Also via delta.enabled=false in ~/.pi-lens/config.json.",
    configKey: "delta.enabled",
    negated: true,
    default: false,
    scope: "global"
  },
  {
    name: "lens-guard",
    description: "Experimental: block git commit/push when unresolved pi-lens blockers exist. Also via guard.enabled=true in ~/.pi-lens/config.json.",
    configKey: "guard.enabled",
    negated: false,
    default: false,
    scope: "global"
  },
  {
    name: "lens-checkout-guard",
    description: "Experimental: decline git commands that rewrite the working tree when another live pi-lens session shares this dirty checkout. Also via guard.sharedCheckout=true in ~/.pi-lens/config.json.",
    configKey: "guard.sharedCheckout",
    negated: false,
    default: false,
    scope: "global"
  },
  {
    name: "no-opengrep",
    description: "Disable the Opengrep security scanner (a default-on auxiliary LSP; auto-installs, uses repo rules if present, else the registry pack pi-lens refreshes into its cache, else the login-free 'auto' ruleset). Also via opengrep.enabled=false in ~/.pi-lens/config.json or a project .pi-lens.json.",
    configKey: "opengrep.enabled",
    negated: true,
    default: false,
    scope: "project"
  },
  {
    name: "no-ast-grep",
    description: "Disable the ast-grep auxiliary LSP server (default-on; serves the bundled and repo ast-grep rules). Also via astGrep.enabled=false in ~/.pi-lens/config.json or a project .pi-lens.json.",
    configKey: "astGrep.enabled",
    negated: true,
    default: false,
    scope: "project"
  },
  {
    name: "no-zizmor",
    description: "Disable the zizmor auxiliary LSP server (default-on; audits GitHub Actions workflows). Also via zizmor.enabled=false in ~/.pi-lens/config.json or a project .pi-lens.json.",
    configKey: "zizmor.enabled",
    negated: true,
    default: false,
    scope: "project"
  },
  {
    name: "no-typos",
    description: "Disable the typos auxiliary LSP server (default-on; flags known misspellings in source and Markdown). Also via typos.enabled=false in ~/.pi-lens/config.json or a project .pi-lens.json.",
    configKey: "typos.enabled",
    negated: true,
    default: false,
    scope: "project"
  },
  globalOptInFlag("lens-spotbugs", "Opt-in: run SpotBugs on Java and Kotlin files when a Java build descriptor and a compiled .class directory exist (heavyweight: JVM cold start plus whole-tree analysis). Default off. Also via spotbugs.enabled=true in ~/.pi-lens/config.json.", "spotbugs.enabled"),
  {
    name: "no-read-guard",
    description: "Disable read-before-edit behavior monitor. Also via readGuard.enabled=false in ~/.pi-lens/config.json.",
    configKey: "readGuard.enabled",
    negated: true,
    default: false,
    scope: "global"
  },
  {
    name: "no-read-expansion",
    description: "Disable automatic read widening while keeping the read-before-edit monitor active. Also via readGuard.expandReads=false in ~/.pi-lens/config.json.",
    configKey: "readGuard.expandReads",
    negated: true,
    default: false,
    scope: "global"
  },
  {
    name: "no-lens-context",
    description: "Disable automatic context injection (session-start guidance, turn-end & test findings) while keeping tools, LSP, read-guard, and formatting active. Toggle with /lens-context-toggle. Also via contextInjection.enabled=false in config or PI_LENS_NO_CONTEXT_INJECTION=1.",
    configKey: "contextInjection.enabled",
    negated: true,
    default: false,
    scope: "global",
    env: "PI_LENS_NO_CONTEXT_INJECTION"
  },
  {
    name: "lens-retain-injections",
    description: "Re-send each request's injected findings unchanged, at the same place, in every later request of the session, so an exact-prefix prompt cache (a local llama.cpp or Qwen server) keeps the whole conversation. Each retained block is labelled a snapshot; findings are still delivered once (#4743). Default off, except on when unset for anthropic-messages and claude-bridge models (#5770, #5931), for locally served models: pi's llama.cpp provider, or a base URL on this machine or its own network (#5852), and once the session's provider has served a cached prompt for the current model, read from its own usage records (#6109). contextInjection.retain=false in ~/.pi-lens/config.json opts out there, and true turns it on for every model.",
    configKey: "contextInjection.retain",
    negated: false,
    default: false,
    scope: "global"
  },
  {
    name: "lens-turn-summary",
    description: "Opt-in: persist a per-turn transcript entry summarizing diagnostics found, autofixes applied, and autoformats applied this turn (#484). Collapsed one-line, expandable in place. Default off. Also via turnSummary.enabled=true in ~/.pi-lens/config.json.",
    configKey: "turnSummary.enabled",
    negated: false,
    default: false,
    scope: "global"
  },
  {
    name: "lens-actionable-warnings",
    description: "Write turn-delta fixable warning reports and inject a short advisory. Also via actionableWarnings.enabled=true in ~/.pi-lens/config.json.",
    configKey: "actionableWarnings.enabled",
    negated: false,
    default: false,
    scope: "global"
  },
  {
    name: "lens-actionable-warning-actions",
    description: "Enrich actionable-warning reports with LSP code-action titles (requires an active language server). Also via actionableWarnings.includeLspCodeActions=true in ~/.pi-lens/config.json.",
    configKey: "actionableWarnings.includeLspCodeActions",
    negated: false,
    default: false,
    scope: "global"
  },
  {
    name: "lens-actionable-warning-autofix",
    description: "Experimental: apply conservative LSP quickfixes for actionable warnings at agent_end. Also via actionableWarnings.autoFix.enabled=true in config.",
    configKey: "actionableWarnings.autoFix.enabled",
    negated: false,
    default: false,
    scope: "project"
  },
  {
    name: "lens-actionable-warning-all",
    description: "Report every actionable warning, not just those introduced this turn. Also via actionableWarnings.deltaOnly=false in ~/.pi-lens/config.json.",
    configKey: "actionableWarnings.deltaOnly",
    negated: true,
    default: false,
    scope: "global"
  },
  globalOptInFlag("lens-warnings-as-errors", "Opt-in: treat a warning on a line this write changed as a blocker, like a compiler's -Werror, so it stops the turn and gates lens-guard until fixed. Warnings on other lines, info and hints stay advisory. Default off. Also via warningsAsErrors.enabled=true in ~/.pi-lens/config.json.", "warningsAsErrors.enabled"),
  globalOptInFlag("lens-compact-tool-line", "Opt-in (#1327): collapse a pi-lens tool's call+result rows into ONE theme-aware line (status glyph + name + summary) instead of two. Preserves expand-to-view-full-output. Default off. Also via ui.compactToolLine=true in ~/.pi-lens/config.json.", "ui.compactToolLine"),
  globalOptInFlag("lens-compact-lsp-status", "Opt-in (#3099): collapse the footer LSP status to one state glyph per group (LSP \u2713 green, LSP \u2717 red, dim LSP \u2717 when nothing is warm) instead of listing the active server names. Default off. Also via ui.compactLspStatus=true in ~/.pi-lens/config.json.", "ui.compactLspStatus"),
  globalOptInFlag("lens-hide-lsp-status", "Opt-in (#3099): publish no pi-lens-lsp footer status at all, so a host that renders extension statuses stops showing the key. Outranks lens-compact-lsp-status when both are set. Default off. Also via ui.hideLspStatus=true in ~/.pi-lens/config.json.", "ui.hideLspStatus"),
  globalOptInFlag("lens-compact-widget", "Opt-in (#3959): render the pi-lens widget as ONE summary line (languages + error/warning totals) instead of also stacking file rows, the suppressed count and blocker details below it. Default off. Also via ui.compactWidget=true in ~/.pi-lens/config.json.", "ui.compactWidget"),
  globalOptInFlag("lens-issues-status", "Opt-in: publish a compact pi-lens-issues footer status (\u25CF<N>E, !<N>W, \u26A0 <N> unchecked, \u2713 clean) projected from the widget header. Default off. Also via ui.issuesStatus=true in ~/.pi-lens/config.json.", "ui.issuesStatus"),
  {
    name: "no-lazy-tools",
    description: 'Keep every pi-lens tool active for the whole session. Same as tools.lazy=false in ~/.pi-lens/config.json; the default tools.lazy=true starts the situational tools inactive on every model, and tools.lazy="auto" only on models that support mid-conversation system messages.',
    configKey: "tools.lazy",
    negated: true,
    default: false,
    scope: "global",
    // #4687: `tools.lazy` takes a third value, "auto", which leaves this flag
    // at its default (off); only the two booleans decide it.
    readGlobal: (config) => {
      const setting = readLazyToolsSetting(config);
      return typeof setting === "boolean" ? setting : void 0;
    }
  },
  {
    name: "lens-turn-end-madge",
    description: "Run the per-turn-end madge circular-dependency check on import-changed files. Off by default: the pass only writes debug output, and user-facing madge diagnostics come from the session-start scan cache + lens_diagnostics. Also via turnEnd.madge.enabled=true in ~/.pi-lens/config.json.",
    configKey: "turnEnd.madge.enabled",
    negated: false,
    default: false,
    scope: "global"
  },
  {
    name: "lens-fallow",
    description: "Opt-in (#4929): run fallow-lsp beside the TypeScript server on JS/TS files, an advisory auxiliary LSP for unused code, duplication and cycles (auto-installs the pinned release; never blocks; knip, jscpd and madge keep running). Default off. Also via fallow.enabled=true in ~/.pi-lens/config.json.",
    configKey: "fallow.enabled",
    negated: false,
    default: false,
    scope: "global"
  },
  ...[
    "knip",
    "jscpd",
    "madge",
    "gitleaks",
    "govulncheck",
    "deadCode",
    "complexity"
  ].map((analyzer) => ({
    name: `no-${analyzer.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
    description: `Disable the ${analyzer} session-start analyzer. Also via ${analyzer}.enabled=false in config.`,
    configKey: `${analyzer}.enabled`,
    negated: true,
    default: false,
    scope: "project"
  }))
];
var byName = new Map(LENS_FLAGS.map((spec) => [spec.name, spec]));
function getLensFlagSpec(name) {
  return byName.get(name);
}
var PROJECT_SCOPED_LENS_FLAGS = LENS_FLAGS.filter((spec) => spec.scope === "project");
var GLOBAL_NON_FLAG_CONFIG_SECTIONS = [
  "ignore",
  "dispatch",
  "widget",
  "startup",
  // #5793: `opaqueScan.nonWriterTools`, the tool names a user declares never
  // write. Read at both scopes; a project file's list is honored only when pi
  // trusts the project (`clients/opaque-mutation-scan.ts`).
  "opaqueScan",
  // #195: opt-in per-language tool policy (`clients/language-config.ts`).
  // Read at both scopes.
  "languages",
  "$schema"
];
var GLOBAL_ONLY_NON_FLAG_KEYS = [
  "actionableWarnings.autoFix.maxFixes",
  "dispatch.runnerTimeoutFloorMs",
  // #5306: the explicit single-file diagnostics query's line limit. `lsp` is
  // recognized at project scope (the LSP loader's namespace), so a project file
  // carrying this is told it does nothing there.
  "lsp.queryMaxFileLines",
  // #6443: how tools reach the model is the user's choice, never a project's.
  "tools.exposure"
];
var PROJECT_NON_FLAG_CONFIG_SECTIONS = [
  "ignore",
  "rules",
  "maxProjectFiles",
  "reviewGraph",
  "trivy",
  "helm",
  "startup",
  // #5793: also a global section; see `GLOBAL_NON_FLAG_CONFIG_SECTIONS`.
  "opaqueScan",
  // #195: also a global section; see `GLOBAL_NON_FLAG_CONFIG_SECTIONS`.
  "languages",
  // `tools` is MIXED-SCOPE, and belongs here for the project-scoped half
  // (#3112). `tools.<name>.enabled` is not a registry flag at all: it is
  // hand-parsed by `readToolConfig` against `TOOL_REGISTRY` in BOTH loaders,
  // and `resolveLensToolEnabled` reads the project document's value ahead of
  // the global one — which is what `docs/settings.md` and
  // `docs/globalconfig.md` document. Deriving the project-accepted sections
  // from the flag registry alone therefore put the whole section in
  // `globalScopeOnlyKeys` (its only registry flag, `tools.lazy`, IS global)
  // and told every user of a documented per-tool override that it was being
  // ignored. The global-only half is not lost: `tools.lazy` is still reported
  // at project scope by the project loader's mixed-scope sub-key scan, which
  // derives WHICH sub-keys those are from this same registry.
  "tools"
];
var LSP_PROJECT_HONORED_KEYS = DEPRECATED_CONFIG_SURFACES.filter((row) => row.kind === "key").map((row) => row.surface);
var PROJECT_FOREIGN_CONFIG_NAMESPACES = [
  "lsp",
  "dispatch",
  // DERIVED, not restated: the four legacy root keys are exactly the
  // `kind: "key"` rows of the deprecation registry, and a hand-copied second
  // list of them would be a place for the accepted set and the removal
  // schedule to drift apart. `config-diagnostic-codes.ts` is a dependency-free
  // data leaf, so importing it keeps this module's own no-cycle property.
  ...LSP_PROJECT_HONORED_KEYS,
  "$schema"
];
var PROJECT_FOREIGN_NAMESPACE_HONORED_KEYS = /* @__PURE__ */ new Map([
  ["lsp", LSP_PROJECT_HONORED_KEYS],
  ["dispatch", ["disabledRunners"]]
]);
function flagConfigSectionKeys(flags) {
  return [...new Set(flags.map((spec) => spec.configKey.split(".")[0]))];
}
function asConfigObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function readLazyToolsSetting(config) {
  const lazy = asConfigObject(asConfigObject(config)?.tools)?.lazy;
  return lazy === true || lazy === false || lazy === "auto" ? lazy : void 0;
}
function readToolExposureSetting(config) {
  const exposure = asConfigObject(asConfigObject(config)?.tools)?.exposure;
  return exposure === "direct" || exposure === "codemode" ? exposure : void 0;
}
function resolveFlagConfigPath(raw, configKey, warnInvalid) {
  const segments = configKey.split(".");
  let source = raw;
  for (let i = 0; i < segments.length - 1; i++) {
    const object = asConfigObject(source);
    if (!object)
      return void 0;
    const segment = segments[i];
    if (!(segment in object))
      return void 0;
    const next = asConfigObject(object[segment]);
    if (!next) {
      if (warnInvalid) {
        warnInvalid(`${segments.slice(0, i + 1).join(".")} must be an object`, "PILENS_CFG_0005");
      }
      return void 0;
    }
    source = next;
  }
  const finalSource = asConfigObject(source);
  if (!finalSource)
    return void 0;
  return { source: finalSource, segments };
}
function hasFlagConfigPath(raw, configKey) {
  const resolved = resolveFlagConfigPath(raw, configKey);
  if (!resolved)
    return false;
  const leaf = resolved.segments.at(-1);
  return leaf !== void 0 && leaf in resolved.source;
}
function readFlagConfigValue(config, configKey) {
  const path5 = resolveFlagConfigPath(config, configKey);
  if (!path5)
    return void 0;
  const leaf = path5.segments[path5.segments.length - 1];
  const value = path5.source[leaf];
  return typeof value === "boolean" ? value : void 0;
}
function flagValueFromConfig(spec, configValue) {
  return spec.negated ? !configValue : configValue;
}
function assignFlagConfigSection(raw, out, configKey, warnInvalid) {
  const path5 = resolveFlagConfigPath(raw, configKey, warnInvalid);
  if (!path5)
    return;
  let target = out;
  for (const segment of path5.segments.slice(0, -1)) {
    target[segment] ??= {};
    target = target[segment];
  }
  const leaf = path5.segments[path5.segments.length - 1];
  if (leaf in path5.source && typeof path5.source[leaf] !== "boolean") {
    warnInvalid(`${configKey} must be a boolean`, "PILENS_CFG_0005");
    target[leaf] = void 0;
    return;
  }
  target[leaf] = path5.source[leaf];
}

// dist/clients/tool-config.js
var TOOL_REGISTRY = [
  {
    name: "ast_grep_search",
    piName: "ast_grep_search",
    mcpName: "pilens_ast_grep_search",
    situational: true,
    summary: "AST-aware structural code search across ~40 languages (ast-grep patterns).",
    disableable: true
  },
  {
    name: "ast_grep_replace",
    piName: "ast_grep_replace",
    mcpName: "pilens_ast_grep_replace",
    situational: true,
    summary: "AST-aware structural code rewrite/refactor (ast-grep patterns).",
    disableable: true
  },
  {
    name: "ast_grep_outline",
    piName: "ast_grep_outline",
    mcpName: void 0,
    situational: true,
    summary: "Syntax-only file/dir structure (symbols/imports/exports/members) via ast-grep outline \u2014 no index/LSP.",
    disableable: true
  },
  {
    name: "lsp_navigation",
    piName: "lsp_navigation",
    mcpName: "pilens_lsp_navigation",
    situational: true,
    summary: "IDE-style LSP navigation: definition, references, implementation, rename, call hierarchy.",
    disableable: true
  },
  {
    name: "lens_diagnostics",
    piName: "lens_diagnostics",
    mcpName: "pilens_diagnostics",
    disableable: true
  },
  {
    name: "lens_diagnostic_mark",
    piName: "lens_diagnostic_mark",
    mcpName: void 0,
    situational: true,
    summary: "Record a disposition for a diagnostic: false-positive / suppress (inline ignore comment) / defer (this session) / flagged (to fix).",
    disableable: true
  },
  {
    name: "symbol_search",
    piName: "symbol_search",
    mcpName: "pilens_symbol_search",
    disableable: true
  },
  {
    name: "module_report",
    piName: "module_report",
    mcpName: "pilens_module_report",
    disableable: true
  },
  {
    name: "project_report",
    piName: "project_report",
    mcpName: "pilens_project_report",
    disableable: true
  },
  {
    name: "read_symbol",
    piName: "read_symbol",
    mcpName: "pilens_read_symbol",
    disableable: true
  },
  {
    name: "read_enclosing",
    piName: "read_enclosing",
    mcpName: "pilens_read_enclosing",
    disableable: true
  },
  {
    name: "effective_config",
    piName: "effective_config",
    mcpName: "pilens_effective_config",
    disableable: true
  },
  {
    name: "pi_lens_activate_tools",
    piName: "pi_lens_activate_tools",
    mcpName: void 0,
    disableable: false
  },
  {
    name: "analyze",
    piName: void 0,
    mcpName: "pilens_analyze",
    disableable: true
  },
  {
    name: "health",
    piName: void 0,
    mcpName: "pilens_health",
    disableable: true
  },
  {
    name: "latency",
    piName: void 0,
    mcpName: "pilens_latency",
    disableable: true
  },
  {
    name: "project_scan",
    piName: void 0,
    mcpName: "pilens_project_scan",
    disableable: true
  },
  {
    name: "rebuild",
    piName: void 0,
    mcpName: "pilens_rebuild",
    disableable: true
  },
  {
    name: "session_start",
    piName: void 0,
    mcpName: "pilens_session_start",
    disableable: false
  },
  {
    name: "turn_end",
    piName: void 0,
    mcpName: "pilens_turn_end",
    disableable: false
  },
  {
    name: "session_end",
    piName: void 0,
    mcpName: "pilens_session_end",
    disableable: false
  }
];
var LENS_TOOL_NAMES = TOOL_REGISTRY.map((tool) => tool.name);
var PI_LENS_TOOL_NAMES = TOOL_REGISTRY.flatMap((tool) => tool.piName === void 0 ? [] : [tool.piName]);
function resolveLensToolName(name, host = "pi") {
  const entry = TOOL_REGISTRY.find((tool) => tool.name === name || tool.piName === name || tool.mcpName === name);
  if (!entry)
    return name;
  if (host === "mcp")
    return entry.mcpName;
  return entry.piName;
}
function translateGuidanceToolNames(content, host) {
  if (host === "pi")
    return content;
  let text = content;
  const piOnly = [];
  for (const entry of TOOL_REGISTRY) {
    if (typeof entry.piName === "string" && typeof entry.mcpName !== "string") {
      piOnly.push(entry.piName);
    }
  }
  text = text.replace(/\n?• Situational \(([^)]*)\): ([^.]*)\.( Use [^\n]*)?/, (_match, clause, list, hint) => {
    const kept = [];
    for (const name of list.split(", ")) {
      if (!piOnly.includes(name))
        kept.push(name);
    }
    if (kept.length === 0)
      return "";
    return `
\u2022 Situational (${clause}): ${kept.join(", ")}.${hint ?? ""}`;
  });
  const byLength = [...TOOL_REGISTRY].sort((a, b) => (b.piName?.length ?? 0) - (a.piName?.length ?? 0));
  for (const entry of byLength) {
    if (typeof entry.piName !== "string" || typeof entry.mcpName !== "string") {
      continue;
    }
    text = text.replace(new RegExp(`\\b${escapeRegExp(entry.piName)}\\b`, "g"), entry.mcpName);
  }
  return text.replace("activate via pi_lens_activate_tools if unlisted", "call directly").replace("activate via pi_lens_activate_tools", "call directly");
}
function toolRegistryEntryForMcp(name) {
  return TOOL_REGISTRY.find((tool) => tool.mcpName === name);
}
function resolveLensToolEnabled(name, globalConfig, projectConfig, cliNoTools) {
  const entry = TOOL_REGISTRY.find((tool) => tool.name === name);
  if (entry?.disableable === false)
    return true;
  const cliNames = Array.isArray(cliNoTools) ? cliNoTools : typeof cliNoTools === "string" ? cliNoTools.split(",") : [];
  if (cliNames.some((entry2) => entry2.trim() === name))
    return false;
  const project = readFlagConfigValue(projectConfig, `tools.${name}.enabled`);
  if (project !== void 0)
    return project;
  const global = readFlagConfigValue(globalConfig, `tools.${name}.enabled`);
  return global ?? true;
}
function readToolConfig(raw, warnInvalid) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    return void 0;
  const section = raw.tools;
  if (!section || typeof section !== "object" || Array.isArray(section))
    return void 0;
  const result = {};
  for (const [name, value] of Object.entries(section)) {
    if (name === "lazy" || name === "exposure")
      continue;
    const entry = TOOL_REGISTRY.find((tool) => tool.name === name);
    if (!entry) {
      warnInvalid(`unknown key "tools.${name}.enabled" is not a recognized pi-lens tool`, "PILENS_CFG_0009");
      continue;
    }
    if (!entry.disableable) {
      warnInvalid(`key "tools.${name}.enabled" cannot be disabled because it is required for the ${entry.mcpName ? "MCP session" : "pi tool activation"} contract`, "PILENS_CFG_0009");
      continue;
    }
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      warnInvalid(`tools.${name} must be an object with enabled`, "PILENS_CFG_0005");
      continue;
    }
    const enabled = value.enabled;
    if (enabled !== void 0 && typeof enabled !== "boolean") {
      warnInvalid(`tools.${name}.enabled must be a boolean`, "PILENS_CFG_0005");
      continue;
    }
    result[name] = enabled === void 0 ? {} : { enabled };
  }
  return Object.keys(result).length > 0 ? result : void 0;
}

// dist/clients/json-cache-read.js
import * as fs2 from "node:fs";
import { promises as fsPromises } from "node:fs";

// dist/clients/host-edit-normalize.js
var HOST_SMART_SINGLE_QUOTES = [8216, 8217, 8218, 8219];
var HOST_SMART_DOUBLE_QUOTES = [8220, 8221, 8222, 8223];
var HOST_UNICODE_DASHES = [
  8208,
  8209,
  8210,
  8211,
  8212,
  8213,
  8722
];
var HOST_SPECIAL_SPACES = [
  160,
  8194,
  8195,
  8196,
  8197,
  8198,
  8199,
  8200,
  8201,
  8202,
  8239,
  8287,
  12288
];
var HOST_BOM_CODE_POINT = 65279;
var charClass = (codePoints) => new RegExp(`[${String.fromCharCode(...codePoints)}]`, "g");
var SMART_SINGLE_QUOTES_RE = charClass(HOST_SMART_SINGLE_QUOTES);
var SMART_DOUBLE_QUOTES_RE = charClass(HOST_SMART_DOUBLE_QUOTES);
var UNICODE_DASHES_RE = charClass(HOST_UNICODE_DASHES);
var SPECIAL_SPACES_RE = charClass(HOST_SPECIAL_SPACES);
var BOM = String.fromCharCode(HOST_BOM_CODE_POINT);
function lineEndingAtLine(lines, line) {
  const terminated = line < lines.length - 1 ? line : line - 1;
  return lines[terminated]?.endsWith("\r") ? "\r\n" : "\n";
}
function normalizeToLF(text) {
  return text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}
function restoreLineEndings(text, ending) {
  return ending === "\r\n" ? text.replace(/\n/g, "\r\n") : text;
}
function stripBom(content) {
  return content.startsWith(BOM) ? { bom: BOM, text: content.slice(1) } : { bom: "", text: content };
}

// dist/clients/json-cache-read.js
var ProjectJsonEncodingError = class extends Error {
  encoding;
  constructor(encoding) {
    super(`the file is encoded as ${encoding}, not UTF-8; pi-lens reads UTF-8 JSON only, so it was not read. Re-save it as UTF-8`);
    this.name = "ProjectJsonEncodingError";
    this.encoding = encoding;
  }
};
function utf16Encoding(bytes) {
  const first = bytes[0];
  const second = bytes[1];
  if (first === void 0 || second === void 0)
    return void 0;
  if (first === 255 && second === 254)
    return "UTF-16LE";
  if (first === 254 && second === 255)
    return "UTF-16BE";
  if (first !== 0 && second === 0)
    return "UTF-16LE";
  if (first === 0 && second !== 0)
    return "UTF-16BE";
  return void 0;
}
function decodeJsonText(bytes, file) {
  const encoding = utf16Encoding(bytes);
  if (encoding !== void 0) {
    const error = new ProjectJsonEncodingError(encoding);
    recordDegradationOnce({
      kind: "project-json-unreadable-encoding",
      subject: file,
      reason: error.message,
      metadata: { encoding }
    });
    throw error;
  }
  return stripBom(bytes.toString("utf8")).text;
}
function parseProjectJsonBytesWithText(bytes, file, parse) {
  let text;
  try {
    text = decodeJsonText(bytes, file);
    return { read: { kind: "ok", value: parse(text) }, sourceText: text };
  } catch (error) {
    if (error instanceof ProjectJsonEncodingError) {
      return {
        read: {
          kind: "unreadable-encoding",
          encoding: error.encoding,
          error
        }
      };
    }
    return {
      read: text === void 0 ? { kind: "error", error } : { kind: "error", error, sourceText: text }
    };
  }
}
function parseProjectJsonBytes(bytes, file, parse = (text) => JSON.parse(text)) {
  return parseProjectJsonBytesWithText(bytes, file, parse).read;
}
function isMissingFile(error) {
  const code = error?.code;
  return code === "ENOENT" || code === "ENOTDIR";
}
function failedRead(error) {
  return isMissingFile(error) ? { kind: "missing" } : { kind: "error", error };
}
function readProjectJsonFile(file, parse) {
  let bytes;
  try {
    bytes = fs2.readFileSync(file);
  } catch (error) {
    return { read: failedRead(error) };
  }
  return parseProjectJsonBytesWithText(bytes, file, parse ?? ((text) => JSON.parse(text)));
}
function readProjectJson(file, parse) {
  return readProjectJsonFile(file, parse).read;
}
async function readProjectJsonAsync(file, parse) {
  let bytes;
  try {
    bytes = await fsPromises.readFile(file);
  } catch (error) {
    return failedRead(error);
  }
  return parseProjectJsonBytes(bytes, file, parse);
}
function recordOwnJsonFault(file, fault, cause, consequence, outcome) {
  recordDegradationOnce({
    kind: "own-store-unreadable",
    subject: outcome && outcome !== "refused" ? `${file}:${outcome}` : file,
    reason: `${fault} (${faultDetail(cause)}): ${consequence}`,
    metadata: outcome ? { fault, outcome } : { fault }
  });
}
function faultDetail(cause) {
  const code = cause?.code;
  if (typeof code === "string")
    return code;
  if (cause instanceof ProjectJsonEncodingError)
    return cause.encoding;
  return cause instanceof Error ? cause.name : "error";
}
function readOwnJson(file, validate2, consequence) {
  const read = readOwnJsonUnrecorded(file, validate2);
  if (read.kind !== "ok" && read.kind !== "missing") {
    recordOwnJsonFault(file, read.kind, read.cause, consequence);
  }
  return read;
}
function readOwnJsonUnrecorded(file, validate2) {
  return classifyOwnJson(readProjectJsonFile(file), validate2);
}
function classifyOwnJson(read, validate2) {
  if (read.sourceText !== void 0) {
    try {
      const value = validate2(read.read.value);
      return value === void 0 ? {
        kind: "wrong-shape",
        cause: new TypeError("the value does not have the expected shape")
      } : { kind: "ok", value, sourceText: read.sourceText };
    } catch (refusal) {
      return { kind: "wrong-shape", cause: refusal };
    }
  }
  switch (read.read.kind) {
    case "missing":
      return read.read;
    case "unreadable-encoding":
      return { kind: "unreadable", cause: read.read.error };
    case "error":
      if (read.read.sourceText === void 0) {
        return { kind: "unreadable", cause: read.read.error };
      }
      return read.read.sourceText.trim() === "" ? { kind: "missing" } : { kind: "unparseable", cause: read.read.error };
  }
}
function parseOwnJsonText(sourceText, validate2) {
  const value = validate2(JSON.parse(sourceText));
  if (value === void 0) {
    throw new TypeError("the value does not have the expected shape");
  }
  return value;
}
function readJsonCache(file, validate2, onError) {
  try {
    const parsed = JSON.parse(decodeJsonText(fs2.readFileSync(file), file));
    return validate2(parsed);
  } catch (err) {
    try {
      onError?.(err);
    } catch {
    }
    return void 0;
  }
}
async function readJsonCacheAsync(file, validate2, onError) {
  try {
    const raw = decodeJsonText(await fsPromises.readFile(file), file);
    const parsed = JSON.parse(raw);
    return validate2(parsed);
  } catch (err) {
    try {
      onError?.(err);
    } catch {
    }
    return void 0;
  }
}

// dist/clients/config-resolve.js
import { createHash as createHash2 } from "node:crypto";
import * as fs3 from "node:fs";
import * as os from "node:os";
import * as path3 from "node:path";

// dist/clients/config-core/deny.js
function provenanceOfContribution(source, key) {
  if (!source)
    return void 0;
  return {
    tier: source.tier,
    key,
    ...source.file === void 0 ? {} : { file: source.file },
    ...source.trust === void 0 ? {} : { trust: source.trust }
  };
}
function denyProvenance(contributions, resolution, key) {
  return provenanceOfContribution(contributions[resolution.winner], key);
}
function denyMemberProvenance(contributions, resolution, key) {
  const entries = [];
  resolution.memberWinners.forEach((index, position) => {
    const pointer = `${key}/${position}`;
    const entry = provenanceOfContribution(contributions[index], pointer);
    if (entry)
      entries.push(entry);
  });
  return entries;
}
var EMPTY_MEMBER_WINNERS = Object.freeze([]);
function byPrecedence(contributions) {
  return contributions.map((contribution, index) => ({ contribution, index })).sort((left, right) => tierPrecedence(left.contribution.tier) - tierPrecedence(right.contribution.tier));
}
function resolveBooleanDeny(contributions) {
  const ordered = byPrecedence(contributions);
  if (ordered.length === 0)
    return {
      value: void 0,
      winner: -1,
      denied: false,
      memberWinners: EMPTY_MEMBER_WINNERS
    };
  const denials = ordered.filter((entry) => entry.contribution.value === false);
  if (denials.length === 0) {
    const last = ordered[ordered.length - 1];
    return {
      value: last.contribution.value,
      winner: last.index,
      denied: false,
      memberWinners: EMPTY_MEMBER_WINNERS
    };
  }
  const operatorDenial = denials.find((entry) => isOperatorTier(entry.contribution.tier));
  if (operatorDenial) {
    return {
      value: false,
      winner: operatorDenial.index,
      denied: true,
      memberWinners: EMPTY_MEMBER_WINNERS
    };
  }
  const firstDenial = denials[0];
  const lift = ordered.find((entry) => entry.contribution.value === true && isOperatorTier(entry.contribution.tier) && tierPrecedence(entry.contribution.tier) > tierPrecedence(firstDenial.contribution.tier));
  if (lift) {
    return {
      value: true,
      winner: lift.index,
      denied: false,
      memberWinners: EMPTY_MEMBER_WINNERS
    };
  }
  return {
    value: false,
    winner: firstDenial.index,
    denied: true,
    memberWinners: EMPTY_MEMBER_WINNERS
  };
}
function resolveArrayDeny(contributions) {
  const ordered = byPrecedence(contributions);
  const seen = /* @__PURE__ */ new Set();
  const members = [];
  const memberWinners = [];
  let winner = -1;
  for (const entry of ordered) {
    const value = entry.contribution.value;
    if (!Array.isArray(value))
      continue;
    for (const member of value) {
      const identity = primitiveIdentity(member);
      if (identity !== void 0) {
        if (seen.has(identity))
          continue;
        seen.add(identity);
      }
      members.push(member);
      memberWinners.push(entry.index);
      if (winner === -1)
        winner = entry.index;
    }
  }
  if (winner === -1) {
    const last = ordered[ordered.length - 1];
    return {
      value: members,
      winner: last ? last.index : -1,
      denied: false,
      memberWinners
    };
  }
  return { value: members, winner, denied: members.length > 0, memberWinners };
}
function primitiveIdentity(member) {
  if (typeof member === "string")
    return `s:${member}`;
  if (typeof member === "number" || typeof member === "boolean") {
    return `p:${String(member)}`;
  }
  if (member === null)
    return "null";
  return void 0;
}

// dist/clients/config-core/safe-object.js
var MAX_CONFIG_DEPTH = 32;
var UNSAFE_CONFIG_KEYS = [
  "__proto__",
  "constructor",
  "prototype"
];
var UNSAFE_KEY_SET = new Set(UNSAFE_CONFIG_KEYS);
function isUnsafeConfigKey(name) {
  return UNSAFE_KEY_SET.has(name);
}
var UNSAFE_KEY_REASON = "config key would modify the object prototype; ignored";
function safeAssign(target, name, value) {
  if (isUnsafeConfigKey(name))
    return false;
  Object.defineProperty(target, name, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
  return true;
}

// dist/clients/config-core/schema.js
function isConfigObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
var MERGE_STRATEGY_KEY = "x-merge-strategy";
var DEFAULT_MERGE_STRATEGY = "replace";
var KEYED_PREFIX = "keyed:";
function isMergeStrategy(value) {
  if (typeof value !== "string")
    return false;
  if (value === "replace" || value === "append")
    return true;
  return value.startsWith(KEYED_PREFIX) && value.length > KEYED_PREFIX.length;
}
function mergeStrategyOf(node) {
  const declared = node?.[MERGE_STRATEGY_KEY];
  return isMergeStrategy(declared) ? declared : DEFAULT_MERGE_STRATEGY;
}
function keyedField(strategy) {
  return strategy.startsWith(KEYED_PREFIX) ? strategy.slice(KEYED_PREFIX.length) : void 0;
}
var DENY_KEY = "x-deny";
var DENY_POLICIES = ["boolean-false", "array-union"];
function isDenyPolicy(value) {
  return typeof value === "string" && DENY_POLICIES.includes(value);
}
function denyPolicyOf(node) {
  const declared = node?.[DENY_KEY];
  return isDenyPolicy(declared) ? declared : void 0;
}
function isSchemaNode(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function schemaType(node) {
  const declared = node?.type;
  return typeof declared === "string" ? declared : void 0;
}
var SCHEMA_TYPES = [
  "object",
  "array",
  "string",
  "number",
  "integer",
  "boolean",
  "null"
];
var SCHEMA_TYPE_SET = new Set(SCHEMA_TYPES);
function isKnownSchemaType(declared) {
  return declared !== void 0 && SCHEMA_TYPE_SET.has(declared);
}
function propertySchema(node, name) {
  if (!node)
    return void 0;
  const properties = node.properties;
  if (isSchemaNode(properties) && Object.hasOwn(properties, name)) {
    const child = properties[name];
    if (isSchemaNode(child))
      return child;
  }
  const patterns = node.patternProperties;
  if (isSchemaNode(patterns)) {
    for (const [pattern, child] of Object.entries(patterns)) {
      if (!isSchemaNode(child))
        continue;
      let matcher;
      try {
        matcher = new RegExp(pattern);
      } catch {
        continue;
      }
      if (matcher.test(name))
        return child;
    }
  }
  const additional = node.additionalProperties;
  if (isSchemaNode(additional))
    return additional;
  return void 0;
}
function additionalPropertyPolicy(node) {
  const declared = node?.additionalProperties;
  if (declared === true)
    return { kind: "keep" };
  if (isSchemaNode(declared))
    return { kind: "validate", schema: declared };
  return { kind: "drop" };
}
function itemsSchema(node) {
  const declared = node?.items;
  return isSchemaNode(declared) ? declared : void 0;
}

// dist/clients/config-core/merge.js
function merge(sources, schema, options = {}) {
  const ordered = [...sources].map((source, order) => ({ source, order })).sort((left, right) => {
    const byTier = tierPrecedence(left.source.tier) - tierPrecedence(right.source.tier);
    return byTier !== 0 ? byTier : left.order - right.order;
  }).map((entry, rank) => ({ source: entry.source, rank }));
  const contributions = [];
  for (const entry of ordered) {
    const value2 = entry.source.value;
    if (value2 === void 0)
      continue;
    contributions.push({ source: entry.source, value: value2, rank: entry.rank });
  }
  const provenance = /* @__PURE__ */ new Map();
  const context = {
    provenance,
    collector: options.collector ?? new MigrationRecordCollector(),
    file: options.file ?? ""
  };
  const value = mergeNode(contributions, schema, "", context, 0);
  return { value, provenance };
}
function record(context, entry) {
  const key = boundedKeyLabel(entry.key);
  context.collector.add({
    code: entry.code,
    file: context.file,
    key,
    subject: migrationSubject(context.file, key),
    reason: entry.reason
  });
}
function provenanceOf(contribution, key) {
  const { source } = contribution;
  return {
    tier: source.tier,
    key,
    ...source.file === void 0 ? {} : { file: source.file },
    ...source.trust === void 0 ? {} : { trust: source.trust }
  };
}
function stamp(context, contribution, key) {
  context.provenance.set(key, provenanceOf(contribution, key));
}
function mergeNode(contributions, schema, key, context, depth) {
  if (contributions.length === 0)
    return void 0;
  if (depth > MAX_CONFIG_DEPTH) {
    record(context, {
      code: "PILENS_CFG_0005",
      key,
      reason: `config nesting exceeds ${MAX_CONFIG_DEPTH} levels; ignored`
    });
    return void 0;
  }
  const denyPolicy = denyPolicyOf(schema);
  if (denyPolicy)
    return mergeDeny(contributions, denyPolicy, key, context);
  if (isObjectNode(schema, contributions)) {
    return mergeObject(contributions, schema, key, context, depth);
  }
  if (isArrayNode(schema, contributions)) {
    return mergeArray(contributions, schema, key, context, depth);
  }
  const winner = contributions[contributions.length - 1];
  stamp(context, winner, key);
  return winner.value;
}
function isObjectNode(schema, contributions) {
  const declared = schemaType(schema);
  if (declared === "object")
    return true;
  if (isKnownSchemaType(declared))
    return false;
  if (schema && isSchemaNode(schema.properties))
    return true;
  return contributions.every((entry) => isPlainObject(entry.value));
}
function isArrayNode(schema, contributions) {
  const declared = schemaType(schema);
  if (declared === "array")
    return true;
  if (isKnownSchemaType(declared))
    return false;
  return contributions.every((entry) => Array.isArray(entry.value));
}
function mergeDeny(contributions, policy, key, context) {
  const denyContributions = contributions.map((entry2) => ({
    tier: entry2.source.tier,
    value: entry2.value,
    ...entry2.source.file === void 0 ? {} : { file: entry2.source.file },
    ...entry2.source.trust === void 0 ? {} : { trust: entry2.source.trust }
  }));
  const resolution = policy === "boolean-false" ? resolveBooleanDeny(denyContributions) : resolveArrayDeny(denyContributions);
  const entry = denyProvenance(denyContributions, resolution, key);
  if (entry)
    context.provenance.set(key, entry);
  for (const member of denyMemberProvenance(denyContributions, resolution, key)) {
    context.provenance.set(member.key, member);
  }
  return resolution.value;
}
function mergeObject(contributions, schema, key, context, depth) {
  const objects = contributions.filter((entry) => isConfigObject(entry.value));
  if (objects.length === 0) {
    const winner = contributions[contributions.length - 1];
    stamp(context, winner, key);
    return winner.value;
  }
  const names = [];
  for (const entry of objects) {
    for (const name of Object.keys(entry.value)) {
      if (names.includes(name))
        continue;
      if (isUnsafeConfigKey(name)) {
        record(context, {
          code: "PILENS_CFG_0006",
          key: `${key}/${name}`,
          reason: UNSAFE_KEY_REASON
        });
        continue;
      }
      names.push(name);
    }
  }
  const out = {};
  for (const name of names) {
    const childKey = `${key}/${name}`;
    const childContributions = [];
    for (const entry of objects) {
      const parent = entry.value;
      if (!Object.hasOwn(parent, name))
        continue;
      childContributions.push({
        source: entry.source,
        value: parent[name],
        rank: entry.rank
      });
    }
    const merged = mergeNode(childContributions, propertySchema(schema, name), childKey, context, depth + 1);
    if (merged !== void 0)
      safeAssign(out, name, merged);
  }
  return out;
}
function mergeArray(contributions, schema, key, context, depth) {
  const arrays = contributions.filter((entry) => Array.isArray(entry.value));
  if (arrays.length === 0) {
    const winner2 = contributions[contributions.length - 1];
    stamp(context, winner2, key);
    return winner2.value;
  }
  const strategy = mergeStrategyOf(schema);
  const keyed = keyedField(strategy);
  if (keyed !== void 0) {
    return mergeKeyedArray(arrays, schema, keyed, key, context, depth);
  }
  if (strategy === "append")
    return appendArrays(arrays, key, context);
  const winner = arrays[arrays.length - 1];
  stamp(context, winner, key);
  return [...winner.value];
}
function appendArrays(arrays, key, context) {
  const out = [];
  for (const entry of arrays) {
    for (const member of entry.value) {
      stamp(context, entry, `${key}/${out.length}`);
      out.push(member);
    }
  }
  stamp(context, arrays[0], key);
  return out;
}
function mergeKeyedArray(arrays, schema, field, key, context, depth) {
  const items = itemsSchema(schema);
  const order = [];
  const groups2 = /* @__PURE__ */ new Map();
  const unkeyed = [];
  for (const entry of arrays) {
    for (const member of entry.value) {
      const identity = keyIdentity(member, field);
      const memberContribution = {
        source: entry.source,
        value: member,
        rank: entry.rank
      };
      if (identity === void 0) {
        unkeyed.push(memberContribution);
        continue;
      }
      const group = groups2.get(identity);
      if (group) {
        group.push(memberContribution);
        continue;
      }
      order.push(identity);
      groups2.set(identity, [memberContribution]);
    }
  }
  const out = [];
  const pushMerged = (group) => {
    const merged = mergeNode(group, items, `${key}/${out.length}`, context, depth + 1);
    if (merged !== void 0)
      out.push(merged);
  };
  for (const identity of order)
    pushMerged(groups2.get(identity) ?? []);
  for (const entry of unkeyed)
    pushMerged([entry]);
  stamp(context, arrays[0], key);
  return out;
}
function keyIdentity(member, field) {
  if (!isConfigObject(member))
    return void 0;
  const value = member[field];
  if (typeof value === "string")
    return `s:${value}`;
  if (typeof value === "number" && Number.isFinite(value)) {
    return `n:${String(value)}`;
  }
  return void 0;
}

// dist/clients/config-core/normalize.js
var DROPPED = /* @__PURE__ */ Symbol("dropped");
var OPEN_SCHEMA = { additionalProperties: true };
function validate(raw, schema, options = {}) {
  const collector = options.collector ?? new MigrationRecordCollector();
  const file = options.file ?? "";
  const context = {
    collector,
    file,
    tier: options.tier,
    path: []
  };
  let walked;
  try {
    walked = walk(raw, schema, context, 0, /* @__PURE__ */ new Set());
  } catch (error) {
    record2(context, {
      code: "PILENS_CFG_0005",
      key: "",
      reason: `config validation failed internally (${errorClassName(error)}); document ignored`
    });
    walked = DROPPED;
  }
  return {
    value: walked === DROPPED ? void 0 : walked,
    records: collector.records,
    droppedRecordCount: collector.droppedCount
  };
}
function pointerOf(path5) {
  return path5.length === 0 ? "" : `/${path5.join("/")}`;
}
function record2(context, entry) {
  const key = boundedKeyLabel(entry.key);
  context.collector.add({
    code: entry.code,
    file: context.file,
    key,
    subject: migrationSubject(context.file, key),
    reason: entry.reason,
    tier: context.tier
  });
}
function walk(value, schema, context, depth, onPath) {
  const pointer = pointerOf(context.path);
  if (depth > MAX_CONFIG_DEPTH) {
    record2(context, {
      code: "PILENS_CFG_0005",
      key: pointer,
      reason: `config nesting exceeds ${MAX_CONFIG_DEPTH} levels; ignored`
    });
    return DROPPED;
  }
  if (typeof value === "object" && value !== null) {
    if (onPath.has(value)) {
      record2(context, {
        code: "PILENS_CFG_0005",
        key: pointer,
        reason: "config value refers to itself; ignored"
      });
      return DROPPED;
    }
  }
  const declared = schemaType(schema);
  if (declared === "object")
    return walkObject(value, schema, context, depth, onPath);
  if (declared === "array")
    return walkArray(value, schema, context, depth, onPath);
  if (isKnownSchemaType(declared)) {
    return walkScalar(value, schema, context, declared);
  }
  return walkOpaque(value, schema, context, depth, onPath);
}
function walkOpaque(value, schema, context, depth, onPath) {
  if (isPlainObject(value)) {
    const effective = claimsChildren(schema) ? schema : OPEN_SCHEMA;
    return walkObject(value, effective, context, depth, onPath);
  }
  if (Array.isArray(value)) {
    return walkArray(value, schema, context, depth, onPath);
  }
  return walkLeaf(value, schema, context);
}
function claimsChildren(schema) {
  if (!schema)
    return false;
  return isSchemaNode(schema.properties) || isSchemaNode(schema.patternProperties) || schema.additionalProperties !== void 0;
}
function walkLeaf(value, schema, context) {
  if (!isConfigScalar(value)) {
    record2(context, {
      code: "PILENS_CFG_0005",
      key: pointerOf(context.path),
      reason: `config value is not valid JSON data (${jsonTypeName(value)}); ignored`
    });
    return DROPPED;
  }
  return checkEnum(value, schema, context) ? value : DROPPED;
}
function isConfigScalar(value) {
  if (value === null)
    return true;
  const type = typeof value;
  if (type === "string" || type === "boolean")
    return true;
  return type === "number" && Number.isFinite(value);
}
function walkObject(value, schema, context, depth, onPath) {
  if (!isPlainObject(value)) {
    record2(context, {
      code: "PILENS_CFG_0005",
      key: pointerOf(context.path),
      reason: `expected an object, got ${jsonTypeName(value)}; ignored`
    });
    return DROPPED;
  }
  const nextPath = onPath.add(value);
  const policy = additionalPropertyPolicy(schema);
  const out = {};
  for (const [name, child] of Object.entries(value)) {
    if (rejectUnsafeKey(name, context))
      continue;
    const childSchema = propertySchema(schema, name);
    let effective = childSchema;
    if (!childSchema) {
      if (policy.kind === "drop") {
        context.path.push(name);
        record2(context, {
          code: "PILENS_CFG_0004",
          key: pointerOf(context.path),
          reason: "unknown config field; ignored"
        });
        context.path.pop();
        continue;
      }
      effective = policy.kind === "validate" ? policy.schema : void 0;
    }
    context.path.push(name);
    const walked = walk(child, effective, context, depth + 1, nextPath);
    context.path.pop();
    if (walked !== DROPPED)
      safeAssign(out, name, walked);
  }
  nextPath.delete(value);
  return out;
}
function rejectUnsafeKey(name, context) {
  if (!isUnsafeConfigKey(name))
    return false;
  context.path.push(name);
  record2(context, {
    code: "PILENS_CFG_0006",
    key: pointerOf(context.path),
    reason: UNSAFE_KEY_REASON
  });
  context.path.pop();
  return true;
}
function walkArray(value, schema, context, depth, onPath) {
  if (!Array.isArray(value)) {
    record2(context, {
      code: "PILENS_CFG_0005",
      key: pointerOf(context.path),
      reason: `expected an array, got ${jsonTypeName(value)}; ignored`
    });
    return DROPPED;
  }
  const nextPath = onPath.add(value);
  const items = itemsSchema(schema);
  const out = [];
  for (const [index, entry] of value.entries()) {
    context.path.push(String(index));
    const walked = walk(entry, items, context, depth + 1, nextPath);
    context.path.pop();
    if (walked !== DROPPED)
      out.push(walked);
  }
  nextPath.delete(value);
  return out;
}
var SCALAR_CHECKS = {
  string: (value) => typeof value === "string",
  number: (value) => typeof value === "number" && Number.isFinite(value),
  integer: (value) => typeof value === "number" && Number.isInteger(value),
  boolean: (value) => typeof value === "boolean",
  null: (value) => value === null
};
function walkScalar(value, schema, context, declared) {
  const check = SCALAR_CHECKS[declared];
  if (!check(value)) {
    record2(context, {
      code: "PILENS_CFG_0005",
      key: pointerOf(context.path),
      reason: `expected ${declared}, got ${jsonTypeName(value)}; ignored`
    });
    return DROPPED;
  }
  const minLength = schema?.minLength;
  if (declared === "string" && typeof minLength === "number" && typeof value === "string" && value.length < minLength) {
    record2(context, {
      code: "PILENS_CFG_0005",
      key: pointerOf(context.path),
      reason: `string must contain at least ${minLength} character${minLength === 1 ? "" : "s"}; ignored`
    });
    return DROPPED;
  }
  return checkEnum(value, schema, context) ? value : DROPPED;
}
function checkEnum(value, schema, context) {
  const allowed = schema?.enum;
  if (!Array.isArray(allowed))
    return true;
  if (allowed.some((candidate) => Object.is(candidate, value)))
    return true;
  record2(context, {
    code: "PILENS_CFG_0005",
    key: pointerOf(context.path),
    reason: `value is not one of ${allowed.map((candidate) => JSON.stringify(candidate)).join(", ")}; ignored`
  });
  return false;
}

// dist/clients/config-core/resolve.js
function anchorSource(sources) {
  try {
    const last = sources?.[sources.length - 1];
    return last === void 0 || typeof last.file !== "string" ? void 0 : { file: last.file, tier: last.tier };
  } catch {
    return void 0;
  }
}
function resolveConfig(options) {
  const collector = new MigrationRecordCollector(options.maxRecords);
  try {
    const normalized = options.sources.map((source) => ({
      tier: source.tier,
      ...source.file === void 0 ? {} : { file: source.file },
      ...source.trust === void 0 ? {} : { trust: source.trust },
      value: validate(source.value, options.schema, {
        file: source.file ?? "",
        tier: source.tier,
        collector
      }).value
    }));
    return {
      resolved: merge(normalized, options.schema, { collector }),
      records: collector.records,
      droppedRecordCount: collector.droppedCount
    };
  } catch (error) {
    const anchor = anchorSource(options.sources);
    const file = anchor?.file ?? "";
    collector.add({
      code: "PILENS_CFG_0008",
      file,
      key: "",
      subject: migrationSubject(file, ""),
      reason: `config resolution failed internally (${errorClassName(error)}); configuration ignored`,
      ...anchor ? { tier: anchor.tier } : {}
    });
    return {
      // The empty resolution, built by the merger from no sources rather than
      // asserted into existence: `merge([])` is already "nothing resolved".
      resolved: merge([], options.schema),
      records: collector.records,
      droppedRecordCount: collector.droppedCount
    };
  }
}

// dist/clients/config-schema.js
var CONFIG_SCHEMA_DIALECT = "https://json-schema.org/draft/2020-12/schema";
function opaque(tier) {
  return { [STABILITY_TIER_KEY]: tier };
}
var LSP_KEY_TYPES = {
  servers: "object",
  serverOverrides: "object",
  disabledServers: "array",
  warmFiles: "array"
};
var LSP_KEY_DENY = {
  disabledServers: "array-union"
};
function denyAnnotation(key) {
  const policy = LSP_KEY_DENY[key];
  return policy === void 0 ? {} : { [DENY_KEY]: policy };
}
function lspServerEntryNode() {
  return {
    type: "object",
    additionalProperties: true,
    [STABILITY_TIER_KEY]: "experimental",
    properties: {
      covers: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [MERGE_STRATEGY_KEY]: "replace",
        [STABILITY_TIER_KEY]: "experimental"
      },
      name: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
      enabled: { type: "boolean", [STABILITY_TIER_KEY]: "experimental" },
      role: {
        type: "string",
        enum: ["language", "auxiliary"],
        [STABILITY_TIER_KEY]: "experimental"
      },
      // `command` accepts string here solely for the compatibility window;
      // ResolvedLspConfig makes argv the only canonical output.
      command: { [STABILITY_TIER_KEY]: "experimental" },
      args: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [STABILITY_TIER_KEY]: "experimental"
      },
      extensions: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [STABILITY_TIER_KEY]: "experimental"
      },
      rootMarkers: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [STABILITY_TIER_KEY]: "experimental"
      },
      env: {
        type: "object",
        additionalProperties: {
          type: "string",
          [STABILITY_TIER_KEY]: "experimental"
        },
        [STABILITY_TIER_KEY]: "experimental"
      },
      initializationOptions: {
        type: "object",
        additionalProperties: true,
        [STABILITY_TIER_KEY]: "experimental"
      }
    }
  };
}
function lspServerOverrideNode() {
  return {
    type: "object",
    additionalProperties: true,
    [STABILITY_TIER_KEY]: "experimental",
    properties: {
      command: { [STABILITY_TIER_KEY]: "experimental" },
      env: {
        type: "object",
        additionalProperties: {
          type: "string",
          [STABILITY_TIER_KEY]: "experimental"
        },
        [STABILITY_TIER_KEY]: "experimental"
      },
      initializationOptions: {
        type: "object",
        additionalProperties: true,
        [STABILITY_TIER_KEY]: "experimental"
      }
    }
  };
}
function lspNamespace() {
  const properties = {
    // Reserved but deliberately UNTYPED. `lens-config.ts` already rejects a
    // non-boolean here with `lsp.enabled must be a boolean` — a message that
    // names the key and the expected type — and it is the one every flag in
    // the registry shares. Declaring `type: "boolean"` would make `validate()`
    // drop the value first and replace that message with the core's generic
    // `expected boolean, got string`, which is strictly less useful. The flag
    // sections move into the schema when their diagnostics do, not before.
    enabled: { [STABILITY_TIER_KEY]: "stable" }
  };
  for (const key of LEGACY_ROOT_LSP_KEYS) {
    const declared = LSP_KEY_TYPES[key];
    properties[key] = {
      ...declared ? { type: declared } : {},
      [STABILITY_TIER_KEY]: "experimental",
      ...declared === "object" ? key === "servers" ? (
        // #3968: server entries are TYPED — each carries the covers
        // claim node — while staying open on every other field.
        { additionalProperties: lspServerEntryNode() }
      ) : key === "serverOverrides" ? { additionalProperties: lspServerOverrideNode() } : { additionalProperties: true } : {},
      ...denyAnnotation(key)
    };
  }
  return {
    type: "object",
    additionalProperties: true,
    [STABILITY_TIER_KEY]: "stable",
    properties
  };
}
function dispatchNamespace() {
  return {
    type: "object",
    additionalProperties: true,
    [STABILITY_TIER_KEY]: "stable",
    properties: {
      disabledRunners: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [DENY_KEY]: "array-union",
        [STABILITY_TIER_KEY]: "experimental"
      }
    }
  };
}
function languageEntryNode() {
  const flag = () => ({
    type: "boolean",
    [STABILITY_TIER_KEY]: "experimental"
  });
  const id = () => ({
    type: "string",
    [STABILITY_TIER_KEY]: "experimental"
  });
  const apply = () => ({
    type: "string",
    enum: ["always", "unconfigured"],
    [STABILITY_TIER_KEY]: "experimental"
  });
  return {
    type: "object",
    additionalProperties: true,
    [STABILITY_TIER_KEY]: "experimental",
    properties: {
      files: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [MERGE_STRATEGY_KEY]: "replace",
        [STABILITY_TIER_KEY]: "experimental"
      },
      lsp: {
        type: "object",
        additionalProperties: true,
        [STABILITY_TIER_KEY]: "experimental",
        properties: {
          // #195: a project cannot re-enable an LSP a farther tier turned off.
          enabled: { ...flag(), [DENY_KEY]: "boolean-false" },
          server: id(),
          apply: apply()
        }
      },
      lint: {
        type: "object",
        additionalProperties: true,
        [STABILITY_TIER_KEY]: "experimental",
        properties: {
          enabled: flag(),
          // An ordered list: the nearest tier supplies the whole list.
          tools: {
            type: "array",
            items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
            [MERGE_STRATEGY_KEY]: "replace",
            [STABILITY_TIER_KEY]: "experimental"
          },
          mode: {
            type: "string",
            enum: ["all", "fallback"],
            [STABILITY_TIER_KEY]: "experimental"
          },
          apply: apply()
        }
      },
      format: {
        type: "object",
        additionalProperties: true,
        [STABILITY_TIER_KEY]: "experimental",
        properties: { enabled: flag(), formatter: id(), apply: apply() }
      },
      autofix: {
        type: "object",
        additionalProperties: true,
        [STABILITY_TIER_KEY]: "experimental",
        properties: {
          enabled: flag(),
          // An ordered list: the nearest tier supplies the whole list.
          tools: {
            type: "array",
            items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
            [MERGE_STRATEGY_KEY]: "replace",
            [STABILITY_TIER_KEY]: "experimental"
          },
          apply: apply()
        }
      }
    }
  };
}
function rulePolicyEntryNode() {
  return {
    type: "object",
    additionalProperties: true,
    properties: {
      threshold: { type: "number", [STABILITY_TIER_KEY]: "experimental" },
      // `disable` is a denial: the union of every tier, so a nearer config
      // adds rules and never re-enables one (#5232, #2415 AC3).
      disable: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [DENY_KEY]: "array-union",
        [STABILITY_TIER_KEY]: "experimental"
      },
      // `select` is a typed list, so a non-string member is dropped as in
      // `disable` (#5250); a project file notices only a non-array or an
      // all-dropped list. It is not a denial: the nearest tier that sets a
      // key's list replaces it (the #5232 decision).
      select: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [STABILITY_TIER_KEY]: "experimental"
      },
      ignorePaths: {
        type: "array",
        items: {
          type: "string",
          minLength: 1,
          [STABILITY_TIER_KEY]: "experimental"
        },
        [MERGE_STRATEGY_KEY]: "append",
        [DENY_KEY]: "array-union",
        [STABILITY_TIER_KEY]: "experimental"
      }
    },
    [STABILITY_TIER_KEY]: "experimental"
  };
}
function buildConfigSchema() {
  const properties = {};
  for (const key of [
    ...flagConfigSectionKeys(LENS_FLAGS),
    ...GLOBAL_NON_FLAG_CONFIG_SECTIONS,
    ...PROJECT_NON_FLAG_CONFIG_SECTIONS
  ]) {
    properties[key] = opaque("stable");
  }
  properties.tools = {
    type: "object",
    additionalProperties: true,
    properties: Object.fromEntries(LENS_TOOL_NAMES.map((name) => [
      name,
      {
        type: "object",
        additionalProperties: true,
        properties: {
          enabled: { type: "boolean", [STABILITY_TIER_KEY]: "experimental" }
        },
        [STABILITY_TIER_KEY]: "experimental"
      }
    ])),
    [STABILITY_TIER_KEY]: "stable"
  };
  properties.rules = {
    type: "object",
    additionalProperties: rulePolicyEntryNode(),
    [STABILITY_TIER_KEY]: "experimental"
  };
  for (const key of PROJECT_FOREIGN_CONFIG_NAMESPACES) {
    properties[key] ??= opaque("experimental");
  }
  for (const key of [
    "fallow",
    "knip",
    "jscpd",
    "madge",
    "gitleaks",
    "govulncheck",
    "deadCode",
    "complexity"
  ]) {
    properties[key] = {
      type: "object",
      additionalProperties: true,
      properties: {
        enabled: { type: "boolean", [STABILITY_TIER_KEY]: "experimental" }
      },
      [STABILITY_TIER_KEY]: "stable"
    };
  }
  properties.startup = {
    type: "object",
    additionalProperties: true,
    properties: {
      mode: {
        type: "string",
        enum: ["quick", "full", "minimal"],
        [STABILITY_TIER_KEY]: "experimental"
      },
      scans: {
        type: "object",
        additionalProperties: true,
        properties: {
          enabled: { type: "boolean", [STABILITY_TIER_KEY]: "experimental" }
        },
        [STABILITY_TIER_KEY]: "experimental"
      }
    },
    [STABILITY_TIER_KEY]: "stable"
  };
  properties.ignore = {
    type: "array",
    items: { type: "string", [STABILITY_TIER_KEY]: "stable" },
    [STABILITY_TIER_KEY]: "stable"
  };
  properties.opaqueScan = {
    type: "object",
    properties: {
      nonWriterTools: {
        type: "array",
        items: { type: "string", [STABILITY_TIER_KEY]: "experimental" },
        [STABILITY_TIER_KEY]: "experimental"
      }
    },
    [STABILITY_TIER_KEY]: "experimental"
  };
  for (const key of LEGACY_ROOT_LSP_KEYS) {
    properties[key] = opaque("experimental");
  }
  properties[LSP_NAMESPACE_KEY] = lspNamespace();
  properties.dispatch = dispatchNamespace();
  properties.languages = {
    type: "object",
    additionalProperties: languageEntryNode(),
    [STABILITY_TIER_KEY]: "experimental"
  };
  properties[CONFIG_SCHEMA_ANCHOR_KEY] = {
    type: "string",
    description: "Identity anchor naming the schema version this config was written against.",
    [STABILITY_TIER_KEY]: "stable"
  };
  return {
    $schema: CONFIG_SCHEMA_DIALECT,
    $id: CONFIG_SCHEMA_ID,
    type: "object",
    // See shape 1 in the module doc: deliberately open, so the loaders keep
    // their own richer unknown-key diagnostics.
    additionalProperties: true,
    properties
  };
}
var PI_LENS_CONFIG_SCHEMA = buildConfigSchema();

// dist/clients/config-resolve.js
var MAX_CONFIG_BYTES = 1048576;
function readRawConfigBytes(file) {
  try {
    const stat = fs3.statSync(file);
    if (!stat.isDirectory() && stat.size > MAX_CONFIG_BYTES) {
      throw new Error(`config file exceeds maximum size of ${MAX_CONFIG_BYTES} bytes (${stat.size} bytes)`);
    }
    const bytes = fs3.readFileSync(file);
    if (bytes.byteLength > MAX_CONFIG_BYTES) {
      throw new Error(`config file exceeds maximum size of ${MAX_CONFIG_BYTES} bytes (${bytes.byteLength} bytes)`);
    }
    return bytes;
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return { status: "missing" };
    }
    return { status: "error", error };
  }
}
function parseConfigJson(bytes, file) {
  const read = parseProjectJsonBytes(bytes, file);
  if (read.kind === "ok")
    return { status: "ok", value: read.value };
  const sourceText = read.kind === "error" ? read.sourceText : void 0;
  return sourceText === void 0 ? { status: "error", error: read.error } : { status: "error", error: read.error, sourceText };
}
function readConfigDocument(file) {
  return readConfigDocumentAndDigest(file, "project").outcome;
}
function ignoreBaseDir(document, root) {
  const pathApi = isWindowsPath(root) || isWindowsPath(document.file) ? path3.win32 : path3.posix;
  let dir = document.file;
  for (const _segment of document.location.relativePath.split("/")) {
    dir = pathApi.dirname(dir);
  }
  if (pathsEqual(dir, root))
    return root;
  if (isUnderDir(dir, root)) {
    return (isWindowsPath(root) || isWindowsPath(document.file) ? path3.win32 : path3).resolve(root, toProjectRelativePath(dir, root));
  }
  const above = pathApi.resolve(root, pathApi.relative(normalizeFilePath(root), dir));
  return pathsEqual(above, dir) ? above : root;
}
function canonicalGlobalFile(options) {
  if (options.globalConfigPath !== void 0)
    return options.globalConfigPath;
  return options.globalDir === void 0 ? void 0 : path3.join(options.globalDir, CANONICAL_GLOBAL_CONFIG_FILE);
}
function readConfigDocumentAndDigest(file, tier) {
  const raw = readRawConfigBytes(file);
  if (!Buffer.isBuffer(raw)) {
    return {
      outcome: raw,
      digest: "error" in raw ? { file, tier, state: "unreadable" } : { file, tier, state: "absent" }
    };
  }
  const outcome = parseConfigJson(raw, file);
  const digest = {
    file,
    tier,
    state: "readable",
    parsed: "value" in outcome,
    sha256: createHash2("sha256").update(raw).digest("hex"),
    byteLength: raw.byteLength
  };
  return {
    outcome,
    digest
  };
}
function collectDocuments(dir, locations, tier, onReadError, digests) {
  const documents = [];
  for (const location of locations) {
    const file = path3.join(dir, location.relativePath);
    if (tier !== "global" && isResolvedGlobalConfigPath(file))
      continue;
    const { outcome, digest } = readConfigDocumentAndDigest(file, tier);
    digests?.push(digest);
    if (outcome.status === "missing")
      continue;
    if (outcome.status === "error") {
      onReadError?.({
        file,
        location,
        tier,
        error: outcome.error,
        sourceText: outcome.sourceText
      });
      continue;
    }
    documents.push({ tier, file, location, value: outcome.value });
  }
  return documents;
}
var CANONICAL_PROJECT_CONFIG_LOCATIONS = PROJECT_CONFIG_LOCATIONS.filter((location) => !location.legacy);
function collectPiLensConfigDocuments(options, digests) {
  const documents = [];
  const { globalDir, onReadError } = options;
  const globalConfigPath = canonicalGlobalFile(options);
  if (globalDir !== void 0 || globalConfigPath !== void 0) {
    for (const location of GLOBAL_CONFIG_LOCATIONS) {
      const file = location.relativePath === CANONICAL_GLOBAL_CONFIG_FILE ? globalConfigPath : globalDir === void 0 ? void 0 : path3.join(globalDir, location.relativePath);
      if (file === void 0)
        continue;
      const { outcome, digest } = readConfigDocumentAndDigest(file, "global");
      digests?.push(digest);
      if (outcome.status === "missing")
        continue;
      if (outcome.status === "error") {
        onReadError?.({
          file,
          location,
          tier: "global",
          error: outcome.error,
          sourceText: outcome.sourceText
        });
        continue;
      }
      documents.push({ tier: "global", file, location, value: outcome.value });
    }
  }
  if (options.cwd !== void 0) {
    const dirs = configSearchDirs(options.cwd, options.homeDir ?? os.homedir(), options.stopAtGitRoot === true).reverse();
    const locations = options.excludeLegacyProjectDocuments ? CANONICAL_PROJECT_CONFIG_LOCATIONS : PROJECT_CONFIG_LOCATIONS;
    const scanned = dirs.map((dir) => {
      const dirDigests = [];
      const found = collectDocuments(dir, locations, "project", onReadError, dirDigests);
      return { dir, found, dirDigests };
    });
    let seenBearing = false;
    for (const entry of scanned) {
      const tier = seenBearing ? "nested-project" : "project";
      for (const d of entry.dirDigests)
        digests?.push({ ...d, tier });
      if (entry.found.length > 0) {
        seenBearing = true;
        for (const document of entry.found)
          documents.push({ ...document, tier });
      }
    }
  }
  return documents;
}
function emptyTierCounts() {
  return Object.fromEntries(SOURCE_TIERS.map((tier) => [tier, 0]));
}
function summarizeConfigResolution(resolution, homeDir) {
  const countsByTier = emptyTierCounts();
  for (const entry of resolution.provenance.values()) {
    countsByTier[entry.tier] += 1;
  }
  return {
    documents: resolution.documents.map((document) => ({
      tier: document.tier,
      file: homeRelativePath(document.file, homeDir),
      legacy: document.location.legacy
    })),
    countsByTier,
    recordCount: resolution.records.length
  };
}
function configSourcesFingerprint(sources) {
  const hash = createHash2("sha256");
  for (const entry of sources) {
    if (entry.state === "readable") {
      hash.update(`${entry.tier}\0${entry.file}\0${entry.state}\0${entry.parsed ? "1" : "0"}\0${entry.byteLength}\0${entry.sha256}
`);
    } else {
      hash.update(`${entry.tier}\0${entry.file}\0${entry.state}
`);
    }
  }
  return hash.digest("hex");
}
function resolvePiLensConfig(options) {
  const inspectedConfigSources = [];
  const documents = collectPiLensConfigDocuments(options, inspectedConfigSources);
  const sources = configSources(documents);
  const resolution = resolveConfig({
    sources,
    schema: PI_LENS_CONFIG_SCHEMA
  });
  return {
    value: resolution.resolved.value ?? {},
    inspectedConfigSources,
    provenance: resolution.resolved.provenance,
    records: finalizeRecords(
      [
        ...resolution.records,
        ...deprecationRecords(documents, options.homeDir ?? os.homedir(), canonicalGlobalFile(options))
      ],
      documentAnchor(documents),
      // The core ALREADY truncated (#2426 review round 6, F1). Its drop count
      // is seeded here so the one `PILENS_CFG_0007` a user reads names the
      // whole truncation rather than the part this bound performed.
      resolution.droppedRecordCount
    ),
    documents
  };
}
function resolveOnePiLensConfigDocument(document, homeDir = os.homedir()) {
  const resolution = resolveConfig({
    sources: [
      { tier: document.tier, file: document.file, value: document.value }
    ],
    schema: PI_LENS_CONFIG_SCHEMA
  });
  return {
    value: resolution.resolved.value ?? {},
    records: finalizeRecords(
      [...resolution.records, ...deprecationRecords([document], homeDir)],
      documentAnchor([document]),
      // Same double bound as the multi-document path above (round 6, F1).
      resolution.droppedRecordCount
    )
  };
}
function documentAnchor(documents) {
  const last = documents[documents.length - 1];
  return last === void 0 ? void 0 : { file: last.file, tier: last.tier };
}
function projectLocationFor(file) {
  const base = path3.basename(file);
  return PROJECT_CONFIG_LOCATIONS.find((candidate) => path3.posix.basename(candidate.relativePath) === base) ?? PROJECT_CONFIG_LOCATIONS[PROJECT_CONFIG_LOCATIONS.length - 1];
}
var WINDOW_BY_SURFACE = new Map(DEPRECATED_CONFIG_SURFACES.map((row) => [row.surface, row]));
function windowSuffix(surface) {
  const row = surface === void 0 ? void 0 : WINDOW_BY_SURFACE.get(surface);
  return row ? ` (deprecated since ${row.deprecatedSince}; read for the last time before ${row.removeNotBefore})` : "";
}
function canonicalDestination(document, homeDir, globalFile) {
  if (document.tier === "global") {
    return homeRelativePath(globalFile ?? path3.join(path3.dirname(document.file), CANONICAL_GLOBAL_CONFIG_FILE), homeDir);
  }
  return CANONICAL_PROJECT_CONFIG_FILE;
}
function lspNamespaceKeyFor(document, key) {
  if (key === LSP_NAMESPACE_KEY)
    return void 0;
  if (document.location.lspScoped) {
    return recognizedKeysFor(document.location).has(key) ? key : void 0;
  }
  return LEGACY_ROOT_LSP_KEYS.includes(key) ? key : void 0;
}
function assignRaw(target, key, value) {
  Object.defineProperty(target, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function configSources(documents) {
  const sources = [];
  for (const document of documents) {
    const value = document.value;
    const namespaced = {};
    const rest = {};
    for (const key of topLevelKeys(value)) {
      const entry = value[key];
      const target = lspNamespaceKeyFor(document, key);
      if (target === void 0)
        assignRaw(rest, key, entry);
      else
        assignRaw(namespaced, target, entry);
    }
    const base = { tier: document.tier, file: document.file };
    if (Object.keys(namespaced).length === 0) {
      sources.push({ ...base, value });
      continue;
    }
    sources.push({ ...base, value: { [LSP_NAMESPACE_KEY]: namespaced } });
    sources.push({ ...base, value: rest });
  }
  return sources;
}
function canonicalKeyFor(document, key) {
  const namespaced = lspNamespaceKeyFor(document, key);
  return namespaced === void 0 ? key : `${LSP_NAMESPACE_KEY}.${namespaced}`;
}
function topLevelKeys(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? Object.keys(value) : [];
}
function schemaPropertyKeys(node) {
  const properties = node?.properties;
  return properties !== null && typeof properties === "object" && !Array.isArray(properties) ? Object.keys(properties) : [];
}
var CANONICAL_TOP_LEVEL_KEYS = new Set(schemaPropertyKeys(PI_LENS_CONFIG_SCHEMA));
var LSP_DOCUMENT_KEYS = new Set(schemaPropertyKeys(PI_LENS_CONFIG_SCHEMA.properties?.[LSP_NAMESPACE_KEY]));
function recognizedKeysFor(location) {
  return location.lspScoped ? LSP_DOCUMENT_KEYS : CANONICAL_TOP_LEVEL_KEYS;
}
function deprecationRecords(documents, homeDir, globalFile) {
  const records = [];
  for (const document of documents) {
    if (document.location.legacy) {
      const destination = canonicalDestination(document, homeDir, globalFile);
      const recognized = recognizedKeysFor(document.location);
      let unrecognized = 0;
      for (const key of topLevelKeys(document.value)) {
        if (!recognized.has(key)) {
          unrecognized += 1;
          continue;
        }
        const canonicalKey = canonicalKeyFor(document, key);
        records.push(record3({
          code: "PILENS_CFG_0003",
          file: document.file,
          key,
          canonicalKey,
          tier: document.tier,
          reason: `move "${key}" to ${destination}` + (canonicalKey === key ? "" : ` under "${canonicalKey}"`) + windowSuffix(document.location.surface)
        }));
      }
      if (unrecognized > 0) {
        const plural = unrecognized === 1 ? "it was" : "they were";
        records.push({
          code: "PILENS_CFG_0003",
          file: document.file,
          key: "",
          // An LSP-scoped legacy file moves WHOLESALE into the `lsp`
          // namespace, so naming that namespace is literally true here — and
          // it is what routes this record to the LSP loader's subsystem, the
          // same key-derived ownership every other record uses.
          ...document.location.lspScoped ? { canonicalKey: LSP_NAMESPACE_KEY } : {},
          subject: migrationSubject(document.file, ""),
          tier: document.tier,
          reason: `this file is at a deprecated location; move it to ${destination}. ` + (unrecognized === 1 ? "1 of its top-level keys is not a recognized pi-lens setting" : `${unrecognized} of its top-level keys are not recognized pi-lens settings`) + `, and ${plural} not migrated${windowSuffix(document.location.surface)}`
        });
      }
      continue;
    }
    for (const key of topLevelKeys(document.value)) {
      if (!LEGACY_ROOT_LSP_KEYS.includes(key))
        continue;
      const canonicalKey = `${LSP_NAMESPACE_KEY}.${key}`;
      records.push(record3({
        code: "PILENS_CFG_0002",
        file: document.file,
        key,
        canonicalKey,
        tier: document.tier,
        reason: `move "${key}" to "${canonicalKey}" in the same file${windowSuffix(key)}`
      }));
    }
  }
  return records;
}
function record3(input) {
  return {
    code: input.code,
    file: input.file,
    key: input.key,
    canonicalKey: input.canonicalKey,
    subject: migrationSubject(input.file, input.key),
    reason: input.reason,
    tier: input.tier
  };
}
function configRecordOwner(record4) {
  const key = record4.canonicalKey ?? record4.key;
  if (key.length === 0)
    return void 0;
  const head = (key.startsWith("/") ? key.slice(1) : key).split(/[./]/)[0] ?? "";
  if (head.length === 0)
    return void 0;
  return head === LSP_NAMESPACE_KEY || LEGACY_ROOT_LSP_KEYS.includes(head) ? "lsp" : "pi-lens";
}
function piLensSubsystemFor(tier) {
  if (tier === "global")
    return "lens-config";
  if (tier === "project" || tier === "nested-project") {
    return "project-lens-config";
  }
  return void 0;
}
function configRecordSubsystems(record4) {
  const owner = configRecordOwner(record4);
  const piLens = piLensSubsystemFor(record4.tier);
  const piLensSubsystems = piLens ? [piLens] : ["lens-config", "project-lens-config"];
  if (owner === "lsp")
    return ["lsp-config"];
  if (owner === "pi-lens")
    return piLensSubsystems;
  if (piLens)
    return [piLens];
  return ["lsp-config", ...piLensSubsystems];
}
function configFileSubsystem(location, tier) {
  if (location.lspScoped)
    return "lsp-config";
  return tier === "global" ? "lens-config" : "project-lens-config";
}
function reportConfigReadFailure(failure) {
  warnIgnoredConfigOnce({
    subsystem: configFileSubsystem(failure.location, failure.tier),
    file: failure.file,
    reason: { parseError: failure.error, sourceText: failure.sourceText }
  });
}
function reportPiLensConfigRecords(records) {
  for (const record4 of records) {
    for (const subsystem of configRecordSubsystems(record4)) {
      warnIgnoredConfigOnce({
        subsystem,
        file: record4.file,
        key: record4.key.length > 0 ? record4.key : void 0,
        reason: record4.reason,
        code: record4.code
      });
    }
  }
}
function ignoredRecordCollector(configPath, tier) {
  const noted = [];
  const note = (reason, code) => {
    let notedRecord = {
      code: "PILENS_CFG_0001",
      file: configPath,
      key: "",
      subject: migrationSubject(configPath, ""),
      reason: typeof reason === "string" ? reason : normalizeParseErrorReason(reason.parseError, {
        sourceText: reason.sourceText
      }),
      tier
    };
    if (code !== "PILENS_CFG_0001")
      notedRecord.code = code;
    noted.push(notedRecord);
  };
  return {
    note,
    records: () => finalizeRecords(noted, { file: configPath, tier })
  };
}
function lspSectionOf(value) {
  const namespace = value[LSP_NAMESPACE_KEY];
  return namespace && typeof namespace === "object" && !Array.isArray(namespace) ? namespace : {};
}

// dist/clients/project-lens-config.js
import * as fs4 from "node:fs";
import * as os2 from "node:os";
import * as path4 from "node:path";
var REVIEW_GRAPH_MAX_FILES_MIN = 100;
var REVIEW_GRAPH_MAX_FILES_MAX = 2e4;
var EMPTY_PROJECT_CONFIG = {
  ignore: [],
  ignoreScopes: [],
  rules: {},
  maxProjectFiles: void 0,
  reviewGraph: void 0,
  raw: void 0,
  configPath: void 0
};
var configCache = /* @__PURE__ */ new Map();
var discoveryCache = /* @__PURE__ */ new Map();
function loadCachedConfigFile(info, report = true) {
  const cached = configCache.get(info.path);
  if (cached && cached.mtimeMs === info.mtimeMs && cached.size === info.size) {
    if (report)
      replayConfigNotices(cached);
    return cached.config;
  }
  const parsed = parseConfigFile(info.path);
  const entry = {
    mtimeMs: info.mtimeMs,
    size: info.size,
    config: parsed.config,
    records: parsed.records,
    ignored: parsed.ignored
  };
  configCache.set(info.path, entry);
  if (report)
    replayConfigNotices(entry);
  return parsed.config;
}
function replayConfigNotices(entry) {
  reportPiLensConfigRecords(entry.records);
  for (const record4 of entry.ignored) {
    warnIgnoredConfigOnce({
      subsystem: "project-lens-config",
      file: record4.file,
      reason: record4.reason,
      code: record4.code
    });
  }
}
function reportReadFailures(failures) {
  for (const failure of failures)
    reportConfigReadFailure(failure);
}
function loadPiLensProjectConfig(startDir, preloadedInfo) {
  return readProjectConfig(startDir, preloadedInfo, true).config;
}
function loadPiLensProjectConfigWithChain(startDir, preloadedInfo) {
  return readProjectConfig(startDir, preloadedInfo, true);
}
function peekPiLensProjectConfig(startDir) {
  return readProjectConfig(startDir, void 0, false).config;
}
function readProjectConfig(startDir, preloadedInfo, report) {
  const entry = discoveryEntryFor(startDir);
  if (layeredReadApplies(entry)) {
    return {
      config: loadLayeredProjectConfig(entry, path4.resolve(startDir), report),
      chain: entry.chain
    };
  }
  const configInfo = preloadedInfo ?? freshInfoFor(entry);
  const selectedLegacyPath = configInfo?.path;
  if (report) {
    reportReadFailures(entry.readFailures);
    reportPiLensConfigRecords(entry.legacyRecords.filter((record4) => record4.file !== selectedLegacyPath));
  }
  return {
    config: configInfo ? loadCachedConfigFile(configInfo, report) : EMPTY_PROJECT_CONFIG,
    chain: entry.chain
  };
}
function layeredReadApplies(entry) {
  if (entry.canonicalSources.length === 0)
    return false;
  if (entry.canonicalSources.length >= 2)
    return true;
  const only = entry.canonicalSources[0];
  return only !== void 0 && entry.info?.path !== only.path;
}
function loadLayeredProjectConfig(entry, startDir, report) {
  if (report) {
    reportReadFailures(entry.readFailures);
    reportPiLensConfigRecords(entry.legacyRecords);
  }
  const cached = entry.layered;
  if (cached && cached.sources.length > 0 && fileStampsStillFresh(cached.sources)) {
    if (report) {
      reportReadFailures(cached.readFailures);
      replayConfigNotices(cached);
    }
    return cached.config;
  }
  const readFailures = [];
  const resolution = resolvePiLensConfig({
    cwd: startDir,
    excludeLegacyProjectDocuments: true,
    stopAtGitRoot: true,
    onReadError: (failure) => readFailures.push(failure)
  });
  if (report)
    reportReadFailures(readFailures);
  if (resolution.documents.length === 0) {
    return EMPTY_PROJECT_CONFIG;
  }
  const nearest = resolution.documents[resolution.documents.length - 1];
  if (nearest === void 0)
    return EMPTY_PROJECT_CONFIG;
  const parsed = parseLayeredProjectConfig(resolution, nearest.file);
  const sources = resolution.documents.map((document) => {
    const stat = safeFileStat(document.file);
    return {
      path: document.file,
      mtimeMs: stat?.mtimeMs ?? -1,
      size: stat?.size ?? -1
    };
  });
  entry.layered = {
    sources,
    config: parsed.config,
    records: parsed.records,
    ignored: parsed.ignored,
    readFailures
  };
  if (report)
    replayConfigNotices(entry.layered);
  return parsed.config;
}
function parseLayeredProjectConfig(resolution, configPath) {
  const { note, records: ignoredRecords } = ignoredRecordCollector(configPath, "project");
  return {
    config: parseProjectConfigFields(resolution.value, note, resolution.value, configPath, resolution.documents),
    records: resolution.records,
    ignored: ignoredRecords()
  };
}
function findPiLensConfigInDir(dir) {
  const marker = findPiLensConfigMarkerInDir(dir);
  if (!marker)
    return void 0;
  return {
    path: marker.path,
    dir: marker.dir,
    mtimeMs: marker.mtimeMs,
    size: marker.size
  };
}
function findNestedProjectMutationValue(spec, editedFilePath, projectRoot, homeDir = os2.homedir()) {
  const root = realpathOrResolve(projectRoot);
  const start = path4.dirname(realpathOrResolve(editedFilePath));
  for (const dir of walkUpDirs(start, { homeDir })) {
    if (!isUnderDir(dir, root))
      break;
    const config = loadPiLensConfigInDir(dir);
    const enabled = readFlagConfigValue(config, spec.configKey);
    if (enabled !== void 0)
      return { value: enabled, dir };
    if (dir === root)
      break;
  }
  return void 0;
}
function loadPiLensConfigInDir(dir) {
  const info = findPiLensConfigInDir(dir);
  if (!info)
    return EMPTY_PROJECT_CONFIG;
  if (path4.basename(info.path) !== CANONICAL_PROJECT_CONFIG_FILE && holdsCanonicalProjectConfig(dir)) {
    return EMPTY_PROJECT_CONFIG;
  }
  return loadCachedConfigFile(info);
}
function discoveryEntryFor(startDir) {
  const cacheKey = path4.resolve(startDir);
  const cached = discoveryCache.get(cacheKey);
  if (cached && discoveryCacheStillFresh(cached))
    return cached;
  const discovered = discoverPiLensProjectConfig(cacheKey);
  discoveryCache.set(cacheKey, discovered);
  return discovered;
}
function findPiLensProjectConfig(startDir) {
  return freshInfoFor(discoveryEntryFor(startDir));
}
function freshInfoFor(entry) {
  if (!entry.info)
    return void 0;
  const stat = safeFileStat(entry.info.path);
  if (!stat?.isFile())
    return entry.info;
  return { ...entry.info, mtimeMs: stat.mtimeMs, size: stat.size };
}
function safeFileStat(filePath) {
  try {
    return fs4.statSync(filePath);
  } catch {
    return void 0;
  }
}
function safeDirMtimeMs(dir) {
  try {
    return fs4.statSync(dir).mtimeMs;
  } catch {
    return -1;
  }
}
function discoveryCacheStillFresh(entry) {
  if (!dirMtimesStillFresh(entry.dirMtimes)) {
    return false;
  }
  if (Date.now() - entry.checkedAtMs >= FRESHNESS_CADENCE_MS) {
    return false;
  }
  return fileStampsStillFresh(entry.legacySources);
}
function fileStampsStillFresh(sources) {
  return sources.every((source) => {
    const stat = safeFileStat(source.path);
    return stat?.isFile() === true && stat.mtimeMs === source.mtimeMs && stat.size === source.size;
  });
}
var LEGACY_PROJECT_LOCATIONS = PROJECT_CONFIG_LOCATIONS.filter((location) => location.legacy);
function discoverPiLensProjectConfig(startDir) {
  const dirMtimes = [];
  const legacyDocuments = [];
  const legacySources = [];
  const canonicalSources = [];
  const chain = [];
  const readFailures = [];
  let info;
  const searchDirs = configSearchDirs(startDir);
  const layeredDirCount = configSearchDirs(startDir, void 0, true).length;
  for (const [dirIndex, dir] of searchDirs.entries()) {
    dirMtimes.push({ dir, mtimeMs: safeDirMtimeMs(dir) });
    const canonicalCandidate = path4.join(dir, CANONICAL_PROJECT_CONFIG_FILE);
    if (dirIndex < layeredDirCount && !isResolvedGlobalConfigPath(canonicalCandidate)) {
      const canonicalStat = safeFileStat(canonicalCandidate);
      chain.push({
        path: canonicalCandidate,
        mtimeMs: canonicalStat?.mtimeMs ?? -1,
        size: canonicalStat?.size ?? -1
      });
      if (canonicalStat?.isFile()) {
        canonicalSources.push({
          path: canonicalCandidate,
          mtimeMs: canonicalStat.mtimeMs,
          size: canonicalStat.size
        });
      }
    }
    if (!info) {
      for (const name of PROJECT_CONFIG_BASENAMES) {
        const candidate = path4.join(dir, name);
        if (isResolvedGlobalConfigPath(candidate))
          continue;
        const stat = safeFileStat(candidate);
        if (stat?.isFile()) {
          info = {
            path: candidate,
            dir,
            mtimeMs: stat.mtimeMs,
            size: stat.size
          };
          break;
        }
      }
    }
    for (const location of LEGACY_PROJECT_LOCATIONS) {
      const file = path4.join(dir, location.relativePath);
      if (isResolvedGlobalConfigPath(file))
        continue;
      const stat = safeFileStat(file);
      if (!stat?.isFile())
        continue;
      legacySources.push({
        path: file,
        mtimeMs: stat.mtimeMs,
        size: stat.size
      });
      const outcome = readConfigDocument(file);
      if (outcome.status === "error") {
        readFailures.push({
          file,
          location,
          tier: "project",
          error: outcome.error,
          sourceText: outcome.sourceText
        });
        continue;
      }
      if (outcome.status !== "ok")
        continue;
      legacyDocuments.push({
        tier: "project",
        file,
        location,
        value: outcome.value
      });
    }
  }
  return {
    info,
    dirMtimes: bearingDirMtimes(dirMtimes, info, canonicalSources),
    legacyRecords: legacyDeprecationRecords(legacyDocuments),
    legacySources,
    canonicalSources,
    chain,
    readFailures,
    checkedAtMs: Date.now()
  };
}
function legacyDeprecationRecords(documents) {
  const home = os2.homedir();
  return documents.flatMap((document) => finalizeRecords(deprecationRecords([document], home), {
    file: document.file,
    tier: document.tier
  }));
}
function bearingDirMtimes(dirMtimes, info, canonicalSources) {
  let end = -1;
  if (info) {
    const bearing = dirMtimes.findIndex((entry) => entry.dir === info.dir);
    if (bearing >= 0)
      end = bearing;
  }
  const outermost = canonicalSources[canonicalSources.length - 1];
  if (outermost !== void 0) {
    const outerIndex = dirMtimes.findIndex((entry) => entry.dir === path4.dirname(outermost.path));
    if (outerIndex > end)
      end = outerIndex;
  }
  if (end >= 0)
    return dirMtimes.slice(0, end + 1);
  return dirMtimes.slice(0, 1);
}
function parseRulePolicyList(note, ruleId, key, value) {
  if (!Array.isArray(value)) {
    note(`rules.${ruleId}.${key} must be an array of strings`, "PILENS_CFG_0005");
    return { list: [], invalid: true };
  }
  const list = [];
  for (const entry of value) {
    if (typeof entry !== "string")
      continue;
    const trimmed = entry.trim();
    if (trimmed.length > 0)
      list.push(trimmed);
  }
  if (list.length === 0) {
    if (value.length > 0) {
      note(`rules.${ruleId}.${key} must contain at least one non-empty string`, "PILENS_CFG_0005");
      return { list: [], invalid: true };
    }
    return { list: [], invalid: false };
  }
  return { list, invalid: false };
}
function parseRulePathList(note, ruleId, value) {
  if (!Array.isArray(value)) {
    note(`rules.${ruleId}.ignorePaths must be an array of strings`, "PILENS_CFG_0005");
    return void 0;
  }
  const paths = value.filter((entry) => typeof entry === "string" && entry.trim().length > 0).map((entry) => entry.trim());
  if (value.length > 0 && paths.length === 0) {
    note(`rules.${ruleId}.ignorePaths must contain a non-empty string`, "PILENS_CFG_0005");
    return void 0;
  }
  return paths;
}
var NO_RECORDS = [];
function ignoreLines(value) {
  return Array.isArray(value) ? value.filter((p) => typeof p === "string") : [];
}
function parseProjectConfigFields(obj, note, raw, configPath, documents) {
  const ignore = ignoreLines(obj.ignore);
  const ignoreScopes = documents.map(({ file, location, value }) => ({
    document: { file, location },
    patterns: ignoreLines(value?.ignore)
  }));
  const mutations = {};
  for (const spec of PROJECT_SCOPED_LENS_FLAGS) {
    assignFlagConfigSection(obj, mutations, spec.configKey, note);
  }
  const toolConfig = readToolConfig(obj, note);
  const opaqueScanSection = obj.opaqueScan;
  const nonWriterTools = opaqueScanSection && typeof opaqueScanSection === "object" && !Array.isArray(opaqueScanSection) ? opaqueScanSection.nonWriterTools : void 0;
  const rules = {};
  if (obj.rules && typeof obj.rules === "object" && !Array.isArray(obj.rules)) {
    const rawRules = obj.rules;
    for (const [ruleId, ruleCfg] of Object.entries(rawRules)) {
      if (!ruleCfg || typeof ruleCfg !== "object" || Array.isArray(ruleCfg)) {
        note(`rules.${ruleId} must be an object with threshold, disable, or select; ignored`, "PILENS_CFG_0005");
        continue;
      }
      const r = ruleCfg;
      const entry = {};
      if (typeof r.threshold === "number" && Number.isFinite(r.threshold) && r.threshold > 0) {
        entry.threshold = r.threshold;
      } else if ("threshold" in r) {
        note(`rules.${ruleId}.threshold must be a positive finite number`, "PILENS_CFG_0005");
      }
      if ("disable" in r) {
        const parsed = parseRulePolicyList(note, ruleId, "disable", r.disable);
        if (!parsed.invalid && parsed.list.length > 0)
          entry.disable = parsed.list;
      }
      if ("select" in r) {
        const parsed = parseRulePolicyList(note, ruleId, "select", r.select);
        if (!parsed.invalid && parsed.list.length > 0)
          entry.select = parsed.list;
      }
      if ("ignorePaths" in r) {
        const paths = parseRulePathList(note, ruleId, r.ignorePaths);
        if (paths && paths.length > 0)
          entry.ignorePaths = paths;
      }
      if (entry.threshold !== void 0 || entry.disable || entry.select || entry.ignorePaths) {
        rules[ruleId] = entry;
      } else if (!("threshold" in r) && !("disable" in r) && !("select" in r) && !("ignorePaths" in r)) {
        note(`rules.${ruleId} has no recognized setting (threshold, disable, select); ignored`, "PILENS_CFG_0004");
      }
    }
  }
  let maxProjectFiles;
  if ("maxProjectFiles" in obj) {
    if (typeof obj.maxProjectFiles === "number" && Number.isFinite(obj.maxProjectFiles) && obj.maxProjectFiles > 0) {
      maxProjectFiles = obj.maxProjectFiles;
    } else {
      note("maxProjectFiles must be a positive finite number", "PILENS_CFG_0005");
    }
  }
  let reviewGraph;
  if (obj.reviewGraph !== void 0) {
    if (!obj.reviewGraph || typeof obj.reviewGraph !== "object" || Array.isArray(obj.reviewGraph)) {
      note("reviewGraph must be an object", "PILENS_CFG_0005");
    } else {
      const rg = obj.reviewGraph;
      if ("maxFiles" in rg) {
        const parsed = toPositiveFinite(rg.maxFiles);
        if (parsed > 0) {
          const clamped = Math.min(REVIEW_GRAPH_MAX_FILES_MAX, Math.max(REVIEW_GRAPH_MAX_FILES_MIN, Math.floor(parsed)));
          reviewGraph = { maxFiles: clamped };
        } else {
          note("reviewGraph.maxFiles must be a positive finite number", "PILENS_CFG_0005");
        }
      }
    }
  }
  let startup;
  if (obj.startup !== void 0) {
    if (!obj.startup || typeof obj.startup !== "object" || Array.isArray(obj.startup)) {
      note("startup must be an object", "PILENS_CFG_0005");
    } else {
      const section = obj.startup;
      if (section.mode === "quick" || section.mode === "full" || section.mode === "minimal") {
        startup = { mode: section.mode };
      } else if ("mode" in section) {
        note('startup.mode must be "quick", "full", or "minimal"', "PILENS_CFG_0005");
      }
      if (section.scans !== void 0) {
        if (!section.scans || typeof section.scans !== "object" || Array.isArray(section.scans)) {
          note("startup.scans must be an object", "PILENS_CFG_0005");
        } else if (typeof section.scans.enabled === "boolean") {
          startup ??= {};
          startup.scans = {
            enabled: section.scans.enabled
          };
        } else if ("enabled" in section.scans) {
          note("startup.scans.enabled must be a boolean", "PILENS_CFG_0005");
        }
      }
    }
  }
  const knownProjectKeys = /* @__PURE__ */ new Set([
    ...PROJECT_NON_FLAG_CONFIG_SECTIONS,
    ...flagConfigSectionKeys(PROJECT_SCOPED_LENS_FLAGS),
    ...PROJECT_FOREIGN_CONFIG_NAMESPACES
  ]);
  const globalScopeOnlyKeys = new Set([
    ...flagConfigSectionKeys(LENS_FLAGS),
    ...GLOBAL_NON_FLAG_CONFIG_SECTIONS
  ].filter((key) => !knownProjectKeys.has(key)));
  const projectScoped = new Set(PROJECT_SCOPED_LENS_FLAGS.map((spec) => spec.configKey));
  const globalScopeOnlyFlagKeys = LENS_FLAGS.map((spec) => spec.configKey).filter((configKey) => !projectScoped.has(configKey));
  const globalScopeOnlyDottedKeys = [
    ...globalScopeOnlyFlagKeys,
    ...GLOBAL_ONLY_NON_FLAG_KEYS
  ];
  const globalConfigLabel = homeRelativePath(getPiLensGlobalConfigPath(), os2.homedir());
  const warnUnhonoredKey = (label, globalOnly) => {
    if (!globalOnly) {
      note(`unknown key "${label}" is not a recognized pi-lens setting (check for a typo); ignored`, "PILENS_CFG_0004");
      return;
    }
    const hasCliFlag = LENS_FLAGS.some(({ configKey }) => configKey === label || configKey.startsWith(`${label}.`));
    const cliClause = hasCliFlag ? " or pass the matching CLI flag" : "";
    note(`"${label}" is a global-only pi-lens setting and is not honored in a project .pi-lens.json (set it in ${globalConfigLabel}${cliClause}); ignored`, "PILENS_CFG_0004");
  };
  for (const key of Object.keys(obj)) {
    if (knownProjectKeys.has(key))
      continue;
    warnUnhonoredKey(key, globalScopeOnlyKeys.has(key));
  }
  for (const [namespace, honored] of PROJECT_FOREIGN_NAMESPACE_HONORED_KEYS) {
    const section = obj[namespace];
    if (!section || typeof section !== "object" || Array.isArray(section)) {
      continue;
    }
    for (const key of Object.keys(section)) {
      if (honored.includes(key))
        continue;
      const dotted = `${namespace}.${key}`;
      warnUnhonoredKey(dotted, globalScopeOnlyDottedKeys.some((configKey) => configKey === dotted || configKey.startsWith(`${dotted}.`)));
    }
  }
  for (const configKey of globalScopeOnlyDottedKeys) {
    const dotIndex = configKey.indexOf(".");
    if (dotIndex < 0)
      continue;
    if (!knownProjectKeys.has(configKey.slice(0, dotIndex)))
      continue;
    if (!hasFlagConfigPath(obj, configKey))
      continue;
    warnUnhonoredKey(configKey, true);
  }
  return {
    ...toolConfig === void 0 ? {} : { tools: toolConfig },
    ...startup === void 0 ? {} : { startup },
    ...Array.isArray(nonWriterTools) ? { opaqueScan: { nonWriterTools } } : {},
    ignore,
    ignoreScopes,
    rules,
    ...mutations,
    maxProjectFiles,
    reviewGraph,
    raw,
    configPath
  };
}
function parseConfigFile(configPath) {
  const { note, records: ignoredRecords } = ignoredRecordCollector(configPath, "project");
  const outcome = readConfigDocument(configPath);
  if (outcome.status === "error") {
    note({ parseError: outcome.error, sourceText: outcome.sourceText }, "PILENS_CFG_0001");
    return {
      config: EMPTY_PROJECT_CONFIG,
      records: NO_RECORDS,
      ignored: ignoredRecords()
    };
  }
  if (outcome.status === "missing") {
    return {
      config: EMPTY_PROJECT_CONFIG,
      records: NO_RECORDS,
      ignored: NO_RECORDS
    };
  }
  if (!outcome.value || typeof outcome.value !== "object" || Array.isArray(outcome.value)) {
    note("top-level value must be an object", "PILENS_CFG_0001");
    return {
      config: EMPTY_PROJECT_CONFIG,
      records: NO_RECORDS,
      ignored: ignoredRecords()
    };
  }
  const document = {
    tier: "project",
    file: configPath,
    location: projectLocationFor(configPath),
    value: outcome.value
  };
  const resolved = resolveOnePiLensConfigDocument(document);
  const raw = resolved.value;
  const rawProject = outcome.value;
  const obj = {
    ...resolved.value,
    ...rawProject.rules !== void 0 ? { rules: rawProject.rules } : {}
  };
  const config = parseProjectConfigFields(obj, note, raw, configPath, [
    document
  ]);
  return {
    config,
    records: resolved.records.filter((record4) => !record4.key.startsWith("/rules/")),
    ignored: ignoredRecords()
  };
}

export {
  logExtension,
  createSubsystemLogger,
  flushExtensionLog,
  LEDGER_FIELD_MAX,
  truncateForLedger,
  getDegradationLedgerGeneration,
  recordDegradation,
  recordDegradationOnce,
  incrementDegradationCount,
  getDegradationSummary,
  renderDegradationLines,
  resetDegradationLedger,
  spawnAbortScope,
  spawnCooldownScope,
  compareOrdinal,
  escapeRegExp,
  isGeneratedArtifactDirectoryName,
  isDeclarationFile,
  classifyGeneratedOrArtifactDetailed,
  isTestFileName,
  detectFileRole,
  PathKeyedMap,
  notifyUserDegradation,
  warnIgnoredConfigOnce,
  resetIgnoredConfigWarnCache,
  LENS_FLAGS,
  getLensFlagSpec,
  GLOBAL_NON_FLAG_CONFIG_SECTIONS,
  PROJECT_NON_FLAG_CONFIG_SECTIONS,
  flagConfigSectionKeys,
  readLazyToolsSetting,
  readToolExposureSetting,
  readFlagConfigValue,
  flagValueFromConfig,
  assignFlagConfigSection,
  isRepoTier,
  provenanceView,
  provenanceFor,
  compareKeys,
  migrationSubject,
  boundedKeyLabel,
  finalizeRecords,
  TOOL_REGISTRY,
  LENS_TOOL_NAMES,
  resolveLensToolName,
  translateGuidanceToolNames,
  toolRegistryEntryForMcp,
  resolveLensToolEnabled,
  readToolConfig,
  lineEndingAtLine,
  normalizeToLF,
  restoreLineEndings,
  stripBom,
  readProjectJson,
  readProjectJsonAsync,
  recordOwnJsonFault,
  faultDetail,
  readOwnJson,
  readOwnJsonUnrecorded,
  parseOwnJsonText,
  readJsonCache,
  readJsonCacheAsync,
  readConfigDocument,
  ignoreBaseDir,
  summarizeConfigResolution,
  configSourcesFingerprint,
  resolvePiLensConfig,
  resolveOnePiLensConfigDocument,
  reportConfigReadFailure,
  reportPiLensConfigRecords,
  ignoredRecordCollector,
  lspSectionOf,
  loadPiLensProjectConfig,
  loadPiLensProjectConfigWithChain,
  peekPiLensProjectConfig,
  findPiLensConfigInDir,
  findNestedProjectMutationValue,
  loadPiLensConfigInDir,
  findPiLensProjectConfig
};
