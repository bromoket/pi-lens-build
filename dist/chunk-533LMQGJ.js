import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  logReadGuardEvent,
  sanitizeCorrelationId
} from "./chunk-UTNL4XWZ.js";
import {
  beginScope,
  moveBranch,
  probeCtxActive
} from "./chunk-763B2DX2.js";
import {
  hashContentBytes,
  hashFileBytes
} from "./chunk-CIA7X2PZ.js";
import {
  semanticFor
} from "./chunk-XZQX7QPD.js";
import {
  PathKeyedMap,
  normalizeToLF
} from "./chunk-VSDBQ5L4.js";
import {
  incrementDegradationCount,
  recordDegradation,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getMaxLogSizeMB
} from "./chunk-7ZI5XSNC.js";
import {
  MAX_TIMER_DELAY_MS,
  isTestMode,
  nonNegativeIntEnv,
  positiveIntEnv
} from "./chunk-IUOGRQO4.js";
import {
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeHostToolPath,
  normalizeMapKey,
  shellDriveToNativePath
} from "./chunk-5LTTHVGG.js";
import {
  BoundedFifoMap,
  BoundedSet
} from "./chunk-J3JEGRZN.js";

// dist/clients/dispatch/utils/lsp-diagnostics.js
function lateFindingKey(d) {
  return [
    d.reportedSeverity ?? d.severity,
    d.id,
    d.rule ?? "",
    d.line ?? 0,
    d.column ?? 0,
    d.message
  ].join(":");
}
function convertLspDiagnostics(diags, filePath, options = {}) {
  const tool = options.tool ?? "lsp";
  return diags.filter((d) => d.range?.start?.line !== void 0).map((d, idx) => {
    const severityMap = {
      1: "error",
      2: "warning",
      4: "hint"
    };
    const severity = severityMap[d.severity] ?? "info";
    const semantic = d.severity === 1 || d.severity === 2 || d.severity === 3 || d.severity === 4 ? semanticFor(severity) : "none";
    const code = String(d.code ?? "unknown");
    const source = d.source ?? tool;
    const hasSuggestion = options.fixSuggestionByIndex?.has(idx) ?? false;
    return {
      id: `${tool}:${code}:${d.range.start.line}`,
      message: d.message,
      filePath,
      line: d.range.start.line + 1,
      column: d.range.start.character + 1,
      severity,
      semantic,
      tool,
      rule: `${source}:${code}`,
      fixable: hasSuggestion,
      autoFixAvailable: false,
      fixKind: hasSuggestion ? "suggestion" : void 0,
      fixSuggestion: options.fixSuggestionByIndex?.get(idx),
      scanOrigin: options.scanOrigin,
      // #4484 r2: the publishing server, so a run that leaves it
      // unconfirmed keeps its recorded blockers. Never identity.
      ...d.serverId !== void 0 && { serverId: d.serverId }
    };
  });
}

// dist/clients/bash-file-access.js
import * as path2 from "node:path";

// dist/clients/partial-edit-apply.js
import { createHash } from "node:crypto";
var MAX_APPLIED_RECORDS_PER_FILE = 8;
var MAX_APPLIED_RECORD_FILES = 64;
function editPairDigest(oldText, newText) {
  return createHash("sha256").update(JSON.stringify([oldText, newText ?? ""]), "utf8").digest("hex");
}
var PartialApplyRecordStore = class {
  // Bounded on the PathKeyedMap itself (#2442): the file axis used to
  // hand-roll `keys().next().value` here, which also evicted an unrelated
  // file when a path ALREADY in the map was re-recorded at capacity.
  files = new PathKeyedMap(normalizeMapKey, MAX_APPLIED_RECORD_FILES);
  find(filePath, oldText, newText) {
    if (!oldText)
      return void 0;
    const pairDigest = editPairDigest(oldText, newText);
    const records = this.files.get(filePath) ?? [];
    return records.find((r) => r.pairDigest === pairDigest);
  }
  record(filePath, oldText, newText, contentHash) {
    if (!oldText)
      return;
    const pairDigest = editPairDigest(oldText, newText);
    const records = this.files.get(filePath) ?? [];
    const existing = records.findIndex((r) => r.pairDigest === pairDigest);
    if (existing >= 0)
      records.splice(existing, 1);
    const entry = {
      pairDigest,
      contentHash: contentHash ?? hashFile(filePath),
      appliedAtMs: Date.now()
    };
    if (records.length >= MAX_APPLIED_RECORDS_PER_FILE)
      records.shift();
    records.push(entry);
    this.files.set(filePath, records);
  }
  /**
   * Stamps the post-afterWrite file hash onto an existing record so a later
   * identical retry against the formatter-rewritten file is still recognized as
   * already-applied (#2402). No-op when the pair was never recorded.
   */
  noteAfterWriteHash(filePath, oldText, newText, afterWriteContentHash) {
    if (!oldText)
      return;
    const pairDigest = editPairDigest(oldText, newText);
    const record = this.files.get(filePath)?.find((r) => r.pairDigest === pairDigest);
    if (record)
      record.afterWriteContentHash = afterWriteContentHash;
  }
  clear() {
    this.files.clear();
  }
  get fileCount() {
    return this.files.size;
  }
};
function hashFile(filePath) {
  try {
    return hashFileBytes(filePath);
  } catch {
    return void 0;
  }
}

// dist/clients/read-guard.js
import { constants as bufferConstants } from "node:buffer";
import * as fs2 from "node:fs";

// dist/clients/file-time.js
import * as fs from "node:fs";
import * as path from "node:path";
var globalState = {
  reads: /* @__PURE__ */ new Map()
};
var FileTime = class {
  sessionID;
  constructor(sessionID) {
    this.sessionID = sessionID;
  }
  /**
   * Record a file read with current stats
   * Call this after ANY file modification (including formatting)
   */
  read(filePath) {
    const absolutePath = path.resolve(filePath);
    const stamp = createStamp(absolutePath);
    let sessionReads = globalState.reads.get(this.sessionID);
    if (!sessionReads) {
      sessionReads = /* @__PURE__ */ new Map();
      globalState.reads.set(this.sessionID, sessionReads);
    }
    sessionReads.set(absolutePath, stamp);
    return stamp;
  }
  /**
   * Get last recorded stamp for a file
   */
  get(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    return sessionReads?.get(absolutePath);
  }
  /**
   * Assert file hasn't changed since last read
   * Throws error if file modified externally - forces agent to re-read
   */
  assert(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    const recorded = sessionReads?.get(absolutePath);
    if (!recorded) {
      throw new FileTimeError(`You must read file ${absolutePath} before modifying it. Use the read tool first.`, absolutePath, "not-read");
    }
    const current = createStamp(absolutePath);
    const changed = current.mtime !== recorded.mtime || current.ctime !== recorded.ctime || current.size !== recorded.size;
    if (changed) {
      throw new FileTimeError(`File ${absolutePath} has been modified since it was last read.
Last modification: ${new Date(current.mtime ?? Date.now()).toISOString()}
Last read: ${recorded.readAt.toISOString()}

Please read the file again before modifying it.`, absolutePath, "modified");
    }
  }
  /**
   * Check if file has changed (non-throwing version of assert)
   */
  hasChanged(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    const recorded = sessionReads?.get(absolutePath);
    if (!recorded)
      return true;
    const current = createStamp(absolutePath);
    return current.mtime !== recorded.mtime || current.ctime !== recorded.ctime || current.size !== recorded.size;
  }
  /**
   * Clear all tracked files for this session
   */
  clear() {
    globalState.reads.delete(this.sessionID);
  }
  /**
   * Clear specific file tracking
   */
  clearFile(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    sessionReads?.delete(absolutePath);
  }
};
var FileTimeError = class extends Error {
  filePath;
  reason;
  constructor(message, filePath, reason) {
    super(message);
    this.name = "FileTimeError";
    this.filePath = filePath;
    this.reason = reason;
  }
};
function createStamp(filePath) {
  try {
    const stats = fs.statSync(filePath);
    return {
      readAt: /* @__PURE__ */ new Date(),
      mtime: stats.mtime.getTime(),
      ctime: stats.ctime.getTime(),
      size: stats.size
    };
  } catch {
    return {
      readAt: /* @__PURE__ */ new Date(),
      mtime: void 0,
      ctime: void 0,
      size: void 0
    };
  }
}
function createFileTime(sessionID) {
  return new FileTime(sessionID);
}
function clearAllSessions() {
  globalState.reads.clear();
}

// dist/clients/read-guard.js
var READ_GUARD_STATE_VERSION = 2;
var DEFAULT_CONFIG = {
  enabled: true,
  mode: "block",
  contextLines: 3,
  exemptions: [
    { pattern: "*.md", mode: "warn" },
    { pattern: "*.txt", mode: "allow" },
    { pattern: "*.log", mode: "allow" }
  ]
};
var READ_HASH_MAX_LINES = positiveIntEnv("PI_LENS_READ_GUARD_HASH_MAX_LINES", 3e3);
var READ_BINDING_MAX_BYTES = 4 * 1024 * 1024;
var ABSENT_SIZE = -1;
function observeAuthoredBytes(filePath, knownHash, authoredRanges) {
  try {
    const stat = fs2.statSync(filePath);
    const hash = knownHash !== void 0 ? knownHash : stat.size <= READ_BINDING_MAX_BYTES ? hashFileBytes(filePath) : void 0;
    return {
      size: stat.size,
      mtimeMs: stat.mtimeMs,
      ctimeMs: stat.ctimeMs,
      ...hash !== void 0 && { hash },
      ...authoredRanges !== void 0 && { authoredRanges },
      ...authoredRanges !== void 0 && {
        authoredLineCount: splitLines(fs2.readFileSync(filePath, "utf-8")).length
      }
    };
  } catch {
    return { size: ABSENT_SIZE, mtimeMs: 0, ctimeMs: 0 };
  }
}
function composeAuthoredRanges(previous, next, nextLineCount) {
  const ranges = previous.authoredLineCount !== void 0 && nextLineCount === previous.authoredLineCount ? [...previous.authoredRanges ?? [], ...next] : next;
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of sorted) {
    const last = merged.at(-1);
    if (last && start <= last[1] + 1)
      last[1] = Math.max(last[1], end);
    else
      merged.push([start, end]);
  }
  return merged;
}
function authoredRangeCovers(authored, touchedLines, editRanges) {
  if (authored.authoredRanges === void 0)
    return true;
  const requested = requestedEditRanges(touchedLines, editRanges);
  return requested !== void 0 && requested.every(([start, end]) => authored.authoredRanges.some(([authoredStart, authoredEnd]) => start >= authoredStart && end <= authoredEnd));
}
function requestedEditRanges(touchedLines, editRanges) {
  if (editRanges !== void 0 && editRanges.length > 0)
    return editRanges;
  return touchedLines ? [touchedLines] : void 0;
}
function isValidAuthoredRanges(value) {
  return Array.isArray(value) && value.every((range) => Array.isArray(range) && range.length === 2 && Number.isFinite(range[0]) && Number.isFinite(range[1]));
}
function authoredBytesIntact(filePath, authored) {
  let stat;
  try {
    stat = fs2.statSync(filePath);
  } catch {
    return authored.size === ABSENT_SIZE;
  }
  if (stat.size === authored.size && stat.mtimeMs === authored.mtimeMs && stat.ctimeMs === authored.ctimeMs)
    return true;
  if (authored.hash === void 0 || stat.size !== authored.size)
    return false;
  try {
    if (hashFileBytes(filePath) !== authored.hash)
      return false;
  } catch {
    return false;
  }
  authored.mtimeMs = stat.mtimeMs;
  authored.ctimeMs = stat.ctimeMs;
  return true;
}
var READ_GUARD_MAX_FILES = 256;
var READ_GUARD_MAX_RECORDS_PER_FILE = 128;
var NO_TRIM = {
  evictedCount: 0,
  evictedCreditCount: 0,
  evictedGenuineCount: 0
};
function enforceRecordCapForFile(records) {
  if (records.length <= READ_GUARD_MAX_RECORDS_PER_FILE)
    return NO_TRIM;
  const excess = records.length - READ_GUARD_MAX_RECORDS_PER_FILE;
  const evicted = /* @__PURE__ */ new Set();
  let evictedCreditCount = 0;
  for (let i = 0; i < records.length && evicted.size < excess; i++) {
    if (records[i].searchCredit !== void 0) {
      evicted.add(i);
      evictedCreditCount++;
    }
  }
  for (let i = 0; i < records.length && evicted.size < excess; i++) {
    evicted.add(i);
  }
  const kept = records.filter((_, i) => !evicted.has(i));
  records.length = 0;
  for (const record of kept)
    records.push(record);
  return {
    evictedCount: excess,
    evictedCreditCount,
    evictedGenuineCount: excess - evictedCreditCount
  };
}
var READ_GUARD_MAX_EDITS_PER_FILE = 256;
var READ_GUARD_MAX_UNCONSUMED_FILES = 4096;
var READ_GUARD_MAX_AUTHORED_FILES = READ_GUARD_MAX_UNCONSUMED_FILES;
var READ_GUARD_MAX_CHECKED_CALLS = 16;
var READ_GUARD_MAX_CHECKED_PATHS_PER_CALL = 128;
var READ_GUARD_IDLE_EVICT_MS_DEFAULT = 30 * 6e4;
function captureReadContentBinding(filePath, offset, limit) {
  try {
    if (fs2.statSync(filePath).size > READ_BINDING_MAX_BYTES)
      return void 0;
    const content = fs2.readFileSync(filePath, "utf-8");
    const lines = splitLinesThrough(content, READ_HASH_MAX_LINES + 1);
    if (lines.length <= READ_HASH_MAX_LINES) {
      return {
        hash: hashContentBytes(Buffer.from(content, "utf8")),
        fullFile: true,
        offset: 1,
        limit: lines.length
      };
    }
    const scopedOffset = Math.max(1, offset);
    const scopedLimit = Math.min(Math.max(0, limit), READ_HASH_MAX_LINES);
    if (scopedLimit === 0)
      return void 0;
    const rangeLines = splitLinesThrough(content, scopedOffset - 1 + scopedLimit);
    const scopedContent = rangeLines.slice(scopedOffset - 1, scopedOffset - 1 + scopedLimit).join("\n");
    return {
      hash: hashContentBytes(Buffer.from(scopedContent, "utf8")),
      fullFile: false,
      offset: scopedOffset,
      limit: scopedLimit
    };
  } catch {
    return void 0;
  }
}
function _currentContentMatchesBindingForTests(filePath, binding) {
  try {
    const content = fs2.readFileSync(filePath, "utf-8");
    const boundContent = binding.fullFile ? content : splitLines(content).slice(binding.offset - 1, binding.offset - 1 + binding.limit).join("\n");
    return hashContentBytes(Buffer.from(boundContent, "utf8")) === binding.hash;
  } catch {
    return false;
  }
}
var currentContentMatchesBinding = _currentContentMatchesBindingForTests;
var RELOCATION_WINDOW_MIN = positiveIntEnv("PI_LENS_READ_GUARD_RELOCATION_WINDOW_MIN", 40);
var RELOCATION_WINDOW_PER_EDIT = nonNegativeIntEnv("PI_LENS_READ_GUARD_RELOCATION_WINDOW_PER_EDIT", 20);
var RELOCATION_WINDOW_MAX = Math.max(RELOCATION_WINDOW_MIN, positiveIntEnv("PI_LENS_READ_GUARD_RELOCATION_WINDOW_MAX", 400));
function splitLines(text) {
  return normalizeToLF(text).split("\n");
}
function readLinesOrNone(filePath) {
  try {
    return splitLines(fs2.readFileSync(filePath, "utf-8"));
  } catch {
    return [];
  }
}
function splitLinesThrough(text, maxLines) {
  if (maxLines <= 0)
    return [];
  const folded = normalizeToLF(text);
  const lines = [];
  let start = 0;
  while (lines.length < maxLines) {
    const newline = folded.indexOf("\n", start);
    if (newline === -1) {
      lines.push(folded.slice(start));
      break;
    }
    lines.push(folded.slice(start, newline));
    start = newline + 1;
    if (start === folded.length && lines.length < maxLines) {
      lines.push("");
      break;
    }
  }
  return lines;
}
function lineContentHash(line) {
  const normalized = line.replace(/\s+/g, "");
  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    hash = Math.imul(hash ^ normalized.charCodeAt(i), 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}
function readRangeCoversLine(read, lineNo) {
  return lineNo >= read.effectiveOffset && lineNo <= read.effectiveOffset + read.effectiveLimit - 1;
}
function newestViewOfLine(reads, lineNo) {
  for (let i = reads.length - 1; i >= 0; i -= 1) {
    if (reads[i].provisional !== true && readRangeCoversLine(reads[i], lineNo)) {
      return reads[i];
    }
  }
  return void 0;
}
function hashLines(lines, firstLine) {
  const hashes = {};
  lines.forEach((line, i) => {
    hashes[firstLine + i] = lineContentHash(line);
  });
  return lines.length > 0 ? hashes : void 0;
}
var SCAN_CHUNK_BYTES = 64 * 1024;
var LF_BYTE = 10;
var CR_BYTE = 13;
var SCAN_MAX_BYTES = bufferConstants.MAX_STRING_LENGTH;
function hashedWindow(offset, limit) {
  if (limit <= 0 || limit > READ_HASH_MAX_LINES)
    return void 0;
  const first = Math.max(1, offset);
  const last = offset + limit - 1;
  return last < first ? void 0 : [first, last];
}
function scanFileLines(filePath, ranges, opts) {
  const windows = ranges.flatMap((r) => {
    const window = hashedWindow(r.offset, Math.min(r.limit, READ_HASH_MAX_LINES));
    return window ? [window] : [];
  }).sort((a, b) => a[0] - b[0]);
  let cursor = 0;
  const wanted = (lineNo) => {
    let window = windows[cursor];
    while (window && window[1] < lineNo) {
      cursor += 1;
      window = windows[cursor];
    }
    return window !== void 0 && window[0] <= lineNo;
  };
  const lastWanted = windows.reduce((max, [, last]) => Math.max(max, last), 0);
  const done = (lineNo) => !opts.count && lineNo > lastWanted;
  const lines = /* @__PURE__ */ new Map();
  let fd;
  try {
    fd = fs2.openSync(filePath, "r");
    const size = fs2.fstatSync(fd).size;
    if (size > SCAN_MAX_BYTES)
      return overByteGate(filePath, size);
    const byteBudget = size > 0 ? size : SCAN_MAX_BYTES + 1;
    const chunk = Buffer.allocUnsafe(Math.min(SCAN_CHUNK_BYTES, byteBudget));
    let consumed = 0;
    let lineNo = 1;
    let keep = wanted(lineNo);
    let parts = [];
    let crEndedChunk = false;
    const keepLine = () => lines.set(lineNo, Buffer.concat(parts).toString("utf8"));
    while (consumed < byteBudget && !done(lineNo)) {
      const n = fs2.readSync(fd, chunk, 0, Math.min(chunk.length, byteBudget - consumed), null);
      if (n === 0)
        break;
      consumed += n;
      if (consumed > SCAN_MAX_BYTES)
        return overByteGate(filePath, consumed);
      const filled = chunk.subarray(0, n);
      let start = crEndedChunk && filled[0] === LF_BYTE ? 1 : 0;
      crEndedChunk = false;
      let lastBreak = -1;
      let lf = filled.indexOf(LF_BYTE, start);
      let cr = filled.indexOf(CR_BYTE, start);
      let runStart = -1;
      let runLine = 0;
      const flushRun = (end) => {
        if (runStart < 0)
          return;
        normalizeToLF(chunk.toString("utf8", runStart, end)).split("\n").forEach((text, i) => lines.set(runLine + i, text));
        runStart = -1;
      };
      while (!done(lineNo)) {
        if (lf !== -1 && lf < start)
          lf = filled.indexOf(LF_BYTE, start);
        if (cr !== -1 && cr < start)
          cr = filled.indexOf(CR_BYTE, start);
        const crFirst = cr !== -1 && (lf === -1 || cr < lf);
        const newline = crFirst ? cr : lf;
        if (newline === -1) {
          if (keep)
            parts.push(Buffer.from(chunk.subarray(start, n)));
          break;
        }
        const width = crFirst && lf === cr + 1 ? 2 : 1;
        if (crFirst && cr === n - 1)
          crEndedChunk = true;
        if (!keep)
          flushRun(lastBreak);
        else if (parts.length > 0) {
          parts.push(chunk.subarray(start, newline));
          keepLine();
          parts = [];
        } else if (runStart < 0) {
          runStart = start;
          runLine = lineNo;
        }
        lineNo += 1;
        keep = wanted(lineNo);
        lastBreak = newline;
        start = newline + width;
      }
      flushRun(lastBreak);
    }
    if (keep && !done(lineNo))
      keepLine();
    return {
      totalLines: opts.count ? lineNo : void 0,
      hashes(offset, limit) {
        const window = hashedWindow(offset, limit);
        if (!window)
          return void 0;
        const shown = [];
        for (let n = window[0]; n <= window[1] && lines.has(n); n += 1)
          shown.push(lines.get(n));
        return hashLines(shown, window[0]);
      }
    };
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0)
      fs2.closeSync(fd);
  }
}
function overByteGate(filePath, bytes) {
  recordDegradationOnce({
    kind: "read-guard-scan-byte-gate",
    subject: filePath,
    reason: `${bytes} bytes is over the ${SCAN_MAX_BYTES}-byte read-accounting gate: one line counted, no line hashes`
  });
  return void 0;
}
function deliveredLineEvidence(text, offset) {
  const lines = splitLines(text);
  return {
    lineCount: lines.length,
    lineHashes: lines.length <= READ_HASH_MAX_LINES ? hashLines(lines, offset) : void 0
  };
}
var SNAPSHOT_LINE_SAMPLE = 20;
function hashedLinesOf(reads) {
  const lines = /* @__PURE__ */ new Set();
  for (const read of reads) {
    for (const key of Object.keys(read.lineHashes ?? {})) {
      lines.add(Number(key));
    }
  }
  return [...lines].sort((a, b) => a - b);
}
var ReadGuard = class {
  config;
  reads = /* @__PURE__ */ new Map();
  edits = /* @__PURE__ */ new Map();
  fileLastUsed = /* @__PURE__ */ new Map();
  fileIdleTimers = /* @__PURE__ */ new Map();
  /** Reads remain behavior-gating until the corresponding edit is published. */
  consumedReadFiles = /* @__PURE__ */ new Set();
  fileTime;
  exemptions = /* @__PURE__ */ new Set();
  // One-time exemptions via /lens-allow-edit
  pendingCreations = /* @__PURE__ */ new Map();
  // Files that recordWritten() has fired on this session: the only evidence
  // of session authorship, independent of filesystem mtime granularity or
  // clock skew (NFS, FAT32, etc.) and of other writers' mtimes (#3520).
  // Each holds the content identity of the bytes the conversation last
  // wrote; authorship ends (`retired`) when the disk's bytes differ (#4131).
  writtenThisSession = /* @__PURE__ */ new Map();
  // #4187 R4-1: the paths each in-flight call's own `tool_call` pre-write
  // check ran on, keyed by the call id (`noteCheckedPaths`). A write that
  // carries no bytes of its own may re-baseline an authorship ONLY for a path
  // in its own call's set, because the set a tool NAMES at `tool_call` can be
  // narrower than the set it WRITES: a rename's importers, an ast-grep folder
  // or its project default, a server-initiated `workspace/applyEdit` that has
  // no call at all. Bounded by READ_GUARD_MAX_CHECKED_CALLS (the cap lives in
  // the map's own `set`, #4570); session state, so it dies with the guard
  // every session start replaces, and a branch move clears it with the
  // authorship it licenses.
  checkedPathsByCall = new BoundedFifoMap(READ_GUARD_MAX_CHECKED_CALLS);
  // Files whose write record idle-expired (#3520): `evictFile` drops the
  // authorship with the rest of the file's state, and a later zero-read edit
  // must say so instead of "you have not read" (false for a file the agent
  // wrote). Insertion order is eviction order; a branch move clears it with
  // the authorship it describes. Session-scoped like the guard: `/new` and
  // `/fork` build a fresh one, and a `/reload` does not carry it.
  expiredWrites = new BoundedSet(READ_GUARD_MAX_FILES);
  // Existence-independent index for hasKnownPath/forgetPath (#1668 review
  // F1). `this.key()` (normalizeFilePath) branches on whether `filePath`
  // currently exists on disk, on EVERY platform since #3098 — an existing
  // file resolves to its path identity (`realpathSync.native` on both, #4689
  // on POSIX), a missing one to its nearest existing ancestor's identity
  // plus a lowercased tail on win32 and the caller's own tail on POSIX.
  // recordRead/recordWritten always key while the file is still on disk
  // (real casing); hasKnownPath/forgetPath are queried AFTER an external
  // delete already landed, when the path no longer exists — recomputing
  // `this.key()` at that point returns a DIFFERENT string for any
  // mixed-case basename (win32 `MyModule.ts` → `mymodule.ts`; POSIX
  // `Components/x.ts` held against an on-disk `components/`), so a lookup
  // against `reads`/`writtenThisSession` silently misses. This index maps
  // a purely syntactic key (`normalizeEphemeralMapKey` — slash-fold +
  // lowercase, no filesystem access, so it never depends on current disk
  // state) to the REAL key `reads`/`writtenThisSession` used at record
  // time, so a post-delete lookup finds the same entry regardless of what
  // happened to the file since. Pruned inside `evictFile` so it never
  // outlives the record it points at.
  //
  // ONLY hasKnownPath/forgetPath route through this index, because only they
  // need the real key BACK. `noteCreatedFile` (keys while the file is still
  // absent) and `recordWritten` (keys after it exists) straddle the same
  // state change, and used to do it through `this.key()` directly — a
  // spelling whose key moved orphaned the `pendingCreations` entry and the
  // creation read was never injected (#3163, pre-existing on win32 and
  // reachable on POSIX since #3098). They now key `pendingCreations` by the
  // same existence-independent `normalizeEphemeralMapKey` spelling this index
  // is keyed by; no index is needed there, since the real key is derived by
  // `recordWritten` itself at the moment it is used.
  knownPathIndex = /* @__PURE__ */ new Map();
  /** Running per-file record-cap trim totals for this session (#1913 F1). */
  trimAccumulators = /* @__PURE__ */ new Map();
  sessionId;
  /**
   * The scope whose branch epoch this guard reads (#3611). Every
   * `retainBranch` moves it (#3521). A deferred writer captures the epoch
   * before it awaits, and `recordWritten` refuses the write when a `/tree`
   * moved the conversation in between (catalog shape 22). A guard built
   * outside a coordinator owns a scope of its own.
   */
  scope;
  constructor(sessionId, config = {}, scope = beginScope({ role: "primary" })) {
    this.scope = scope;
    this.sessionId = sessionId;
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.fileTime = createFileTime(sessionId);
  }
  /**
   * Canonical Map key for a file path. Read sources arrive with mixed
   * separators/casing — the Read tool gives OS-native backslashes on Windows,
   * while LSP-expanded and search-tool reads arrive slash-normalized from URIs.
   * Keying the reads/edits/exemptions maps on the raw path made a read recorded
   * under one form invisible to an edit checked under another, producing a false
   * `zero_read` block despite the file having been read. `normalizeFilePath`
   * folds separators and Windows casing to one key and, for an absolute path,
   * answers its path identity (#4689), so a read through a link credits an
   * edit of its target and the reverse. Every map access in this class MUST
   * key through here, the tool_call license included: before #4689 the
   * license had its own realpath key (`licenseKey`) while the read credit kept
   * the spelling, so one class held two identities for one file.
   */
  key(filePath) {
    return normalizeFilePath(filePath);
  }
  idleEvictMs() {
    return positiveIntEnv("PI_LENS_READ_GUARD_IDLE_EVICT_MS", READ_GUARD_IDLE_EVICT_MS_DEFAULT, MAX_TIMER_DELAY_MS);
  }
  clearFileTimer(filePath) {
    const timer = this.fileIdleTimers.get(filePath);
    if (timer)
      clearTimeout(timer);
    this.fileIdleTimers.delete(filePath);
  }
  /**
   * #1918: `enforceRecordCapForFile` (the per-file record cap) is the only
   * `read-guard.ts` eviction path #1913 gave a bounded record. This whole-file
   * evictor has four call sites — `enforceFileCap`'s consumed-file cap, its
   * unconsumed-file cap, `touchFile`'s idle timer, and `forgetPath`'s
   * external-delete cleanup — and none of them left any trace. A live
   * regression in any of the four (e.g. a cap set too low) dropped a file's
   * read/edit history with nothing in `~/.pi-lens/read-guard.log` to show it
   * happened.
   *
   * Follows #1913's aggregate-after-first pattern for the three PRESSURE
   * reasons (cap exhaustion, external delete): `incrementDegradationCount`
   * keeps the exact per-file eviction tally (and its own power-of-two
   * milestone rows in latency.log) while the read-guard.log line fires only
   * on the rising edge, so a file evicted repeatedly across a session can't
   * flood the log.
   *
   * `idle-timeout` is deliberately excluded from the ledger tally and, for a
   * file that carried no write record, from the log line (#1918 review F2):
   * idle eviction is designed housekeeping, not a fault signal — N is
   * unbounded (every distinct file path touched that session is its own
   * ledger subject). Recording it here would grow the ledger's tally map
   * without bound and spam `pilens_health` in every healthy session, unlike
   * the other three reasons, which are rare by construction (only real
   * pressure or an explicit delete reaches them). The one exception is a
   * dropped write record (#3520): it changes the next edit's verdict, so
   * {@link noteExpiredWrite} logs it once per file, outside the ledger.
   */
  evictFile(filePath, reason) {
    this.clearFileTimer(filePath);
    this.reads.delete(filePath);
    this.edits.delete(filePath);
    this.fileLastUsed.delete(filePath);
    this.consumedReadFiles.delete(filePath);
    const droppedAuthorship = this.writtenThisSession.delete(filePath);
    for (const [syntacticKey, stored] of this.knownPathIndex) {
      if (stored === filePath)
        this.knownPathIndex.delete(syntacticKey);
    }
    if (reason === "idle-timeout") {
      if (droppedAuthorship)
        this.noteExpiredWrite(filePath);
      return;
    }
    const isRisingEdge = incrementDegradationCount({
      kind: "read-guard-file-evicted",
      subject: filePath,
      reason: `evicted (${reason})`
    });
    if (isRisingEdge) {
      logReadGuardEvent({
        event: "read_file_evicted",
        sessionId: this.sessionId,
        filePath,
        metadata: { reason }
      });
    }
  }
  /**
   * #3520: remember that an idle eviction dropped this file's write record,
   * and log it once per file (the set is the once-only gate). The set holds
   * at most `READ_GUARD_MAX_FILES` files, oldest dropped first.
   */
  noteExpiredWrite(filePath, reason = "idle-timeout") {
    if (this.expiredWrites.has(filePath))
      return;
    this.expiredWrites.add(filePath);
    if (reason === "authorship-cap") {
      const isRisingEdge = incrementDegradationCount({
        kind: "read-guard-authorship-cap",
        subject: this.sessionId,
        reason: "authorship cap evicted a live write record"
      });
      if (isRisingEdge) {
        logReadGuardEvent({
          event: "read_file_evicted",
          sessionId: this.sessionId,
          filePath,
          metadata: { reason, authorshipDropped: true }
        });
      }
      return;
    }
    logReadGuardEvent({
      event: "read_file_evicted",
      sessionId: this.sessionId,
      filePath,
      metadata: { reason, authorshipDropped: true }
    });
  }
  /**
   * #4187 R2-6: hold `writtenThisSession` at READ_GUARD_MAX_AUTHORED_FILES.
   * A retired entry blocks like no entry, so it goes first; a live one is
   * dropped least recently credited first, as an expired write (#3520).
   */
  enforceAuthorshipCap() {
    let excess = this.writtenThisSession.size - READ_GUARD_MAX_AUTHORED_FILES;
    if (excess <= 0)
      return;
    for (const [filePath, authored] of this.writtenThisSession) {
      if (excess <= 0)
        return;
      if (!authored.retired)
        continue;
      this.writtenThisSession.delete(filePath);
      excess -= 1;
    }
    for (const filePath of this.writtenThisSession.keys()) {
      if (excess <= 0)
        return;
      this.writtenThisSession.delete(filePath);
      this.noteExpiredWrite(filePath, "authorship-cap");
      excess -= 1;
    }
  }
  touchFile(filePath) {
    const now = Date.now();
    this.fileLastUsed.set(filePath, now);
    this.clearFileTimer(filePath);
    if (this.reads.has(filePath) && !this.consumedReadFiles.has(filePath))
      return;
    const stamp = now;
    const timer = setTimeout(() => {
      if (this.fileLastUsed.get(filePath) !== stamp)
        return;
      if (this.reads.has(filePath) && !this.consumedReadFiles.has(filePath))
        return;
      this.evictFile(filePath, "idle-timeout");
    }, this.idleEvictMs());
    timer.unref?.();
    this.fileIdleTimers.set(filePath, timer);
  }
  enforceFileCap() {
    while (this.reads.size > READ_GUARD_MAX_FILES) {
      const victim = [...this.reads.keys()].filter((filePath) => this.consumedReadFiles.has(filePath)).sort((a, b) => (this.fileLastUsed.get(a) ?? 0) - (this.fileLastUsed.get(b) ?? 0))[0];
      if (!victim)
        break;
      this.evictFile(victim, "file-cap-consumed");
    }
    while (this.reads.size > READ_GUARD_MAX_UNCONSUMED_FILES) {
      const victim = [...this.reads.keys()].filter((filePath) => !this.consumedReadFiles.has(filePath)).sort((a, b) => (this.fileLastUsed.get(a) ?? 0) - (this.fileLastUsed.get(b) ?? 0))[0];
      if (!victim)
        break;
      this.evictFile(victim, "file-cap-unconsumed");
    }
  }
  // --- Public API ---
  /**
   * Drop every provisional native-read capture still held. The run boundary's
   * backstop (`handleAgentEnd`): a call's capture is released when the call
   * ends ({@link dropProvisionalReadByCall}), and only a run that dies
   * between a read's tool_call and its tool_execution_end leaves one here
   * (#4185 R2-3, round 4). Returns how many it dropped.
   */
  dropProvisionalReads() {
    let dropped = 0;
    for (const [filePath, records] of this.reads) {
      const kept = records.filter((record) => {
        if (!record.provisional)
          return true;
        dropped += 1;
        return false;
      });
      if (kept.length === 0)
        this.reads.delete(filePath);
      else if (kept.length !== records.length)
        this.reads.set(filePath, kept);
    }
    return dropped;
  }
  /**
   * Drop the tool_call capture of the read call `toolCallId` (the record
   * whose `source` is `native-read:<call>:provisional`), whatever path
   * spelling the call's result carries. The delivered record supersedes it
   * ({@link recordRead}); a call that ended in error, failed by the host or
   * blocked by a later extension, releases it at tool_execution_end
   * (`handleToolExecutionEnd`), because alone it satisfied the zero-read
   * check for an oldText edit of lines the agent never saw (#4185 rounds 2
   * to 4; `formal/read-guard` FailedReadLive, BlockedReadLive). Keyed by
   * the call's own identity: a nested call's is unique where its parent's,
   * the transcript identity a record carries, is shared by every read a
   * script makes. Returns whether a capture was found.
   */
  dropProvisionalReadByCall(toolCallId) {
    for (const [filePath, records] of this.reads) {
      const source = `native-read:${toolCallId}:provisional`;
      const index = records.findIndex((record) => record.source === source);
      if (index < 0)
        continue;
      records.splice(index, 1);
      if (records.length === 0)
        this.reads.delete(filePath);
      return true;
    }
    return false;
  }
  /**
   * Record that a file was read.
   * Call this from the tool_call handler after any LSP expansion.
   */
  recordRead(record, opts) {
    const filePath = this.key(record.filePath);
    if (opts?.supersedes)
      this.dropProvisionalReadByCall(opts.supersedes.toolCallId);
    this.knownPathIndex.set(normalizeEphemeralMapKey(record.filePath), filePath);
    const { effectiveOffset: offset, effectiveLimit: limit } = record;
    const storedRecord = {
      ...record,
      filePath,
      lineHashes: record.lineHashes ?? (opts?.captureLineHashes === false || !hashedWindow(offset, limit) ? void 0 : scanFileLines(filePath, [{ offset, limit }], {
        count: false
      })?.hashes(offset, limit))
    };
    const arr = this.reads.get(storedRecord.filePath) ?? [];
    this.consumedReadFiles.delete(storedRecord.filePath);
    arr.push(storedRecord);
    this.reads.set(storedRecord.filePath, arr);
    const rawReadCountForFile = arr.length;
    const { evictedCount: evictedRecordCount, evictedCreditCount, evictedGenuineCount } = enforceRecordCapForFile(arr);
    this.touchFile(storedRecord.filePath);
    this.enforceFileCap();
    logReadGuardEvent({
      event: "read_recorded",
      sessionId: this.sessionId,
      filePath: storedRecord.filePath,
      requestedOffset: storedRecord.requestedOffset,
      requestedLimit: storedRecord.requestedLimit,
      effectiveOffset: storedRecord.effectiveOffset,
      effectiveLimit: storedRecord.effectiveLimit,
      symbol: storedRecord.enclosingSymbol?.name,
      symbolKind: storedRecord.enclosingSymbol?.kind,
      symbolStartLine: storedRecord.enclosingSymbol?.startLine,
      symbolEndLine: storedRecord.enclosingSymbol?.endLine,
      metadata: {
        expandedByLsp: storedRecord.expandedByLsp,
        turnIndex: storedRecord.turnIndex,
        writeIndex: storedRecord.writeIndex,
        readCountForFile: arr.length,
        hashLineCount: Object.keys(storedRecord.lineHashes ?? {}).length,
        ...storedRecord.source !== void 0 && {
          source: storedRecord.source
        },
        ...storedRecord.searchCredit !== void 0 && {
          searchCreditReason: storedRecord.searchCredit.reason,
          searchCreditMarginBefore: storedRecord.searchCredit.marginBefore,
          searchCreditMarginAfter: storedRecord.searchCredit.marginAfter
        },
        ...evictedRecordCount > 0 && {
          evictedRecordCount,
          rawReadCountForFile
        }
      }
    });
    if (evictedRecordCount > 0) {
      const key = storedRecord.filePath;
      const acc = this.trimAccumulators.get(key) ?? {
        totalEvicted: 0,
        evictedCreditCount: 0,
        evictedGenuineCount: 0,
        trimEventCount: 0
      };
      acc.totalEvicted += evictedRecordCount;
      acc.evictedCreditCount += evictedCreditCount;
      acc.evictedGenuineCount += evictedGenuineCount;
      acc.trimEventCount += 1;
      this.trimAccumulators.set(key, acc);
      const isRisingEdge = incrementDegradationCount({
        kind: "read-guard-record-cap-trim",
        subject: key,
        reason: `trim #${acc.trimEventCount}: evicted ${evictedRecordCount} (credit ${evictedCreditCount}, genuine ${evictedGenuineCount})`
      });
      if (isRisingEdge) {
        logReadGuardEvent({
          event: "read_cap_trimmed",
          sessionId: this.sessionId,
          filePath: storedRecord.filePath,
          metadata: {
            trimEventCount: acc.trimEventCount,
            evictedRecordCount: acc.totalEvicted,
            evictedCreditCount: acc.evictedCreditCount,
            evictedGenuineCount: acc.evictedGenuineCount,
            rawReadCountForFile
          }
        });
      }
    }
    if (opts?.stampFileTime !== false)
      this.fileTime.read(storedRecord.filePath);
  }
  /**
   * #4131: end the file's authorship when its bytes are no longer the ones the
   * conversation last wrote. Called by every guard decision that relies on
   * authorship: the zero-read edit check, and the start of a write that
   * carries no bytes of its own (a recognized bash write's tool_call, the
   * agent_end drain), which would otherwise re-baseline over the other
   * writer's bytes. Returns true when it ended the authorship here.
   */
  retireChangedAuthorship(rawFilePath) {
    return this.retireIfChanged(this.key(rawFilePath));
  }
  /**
   * #4187 R4-1: record the paths THIS call's `tool_call` pre-write check ran
   * on, so the call's own bytes-less write may advance exactly those and no
   * other path it changes. The `tool_call` handler calls it beside
   * {@link retireChangedAuthorship}: the licensed set IS the checked set.
   *
   * A call id both sides normalize with `sanitizeCorrelationId`, so a producer
   * passes the host's raw id. No id (a server-initiated `workspace/applyEdit`,
   * a drain) licenses nothing. Both caps fail closed: a path past
   * READ_GUARD_MAX_CHECKED_PATHS_PER_CALL, or one named by a call evicted
   * past READ_GUARD_MAX_CHECKED_CALLS, ends an authorship instead of
   * re-baselining it, which costs a read and never vouches for a byte the
   * conversation did not see.
   */
  noteCheckedPaths(rawToolCallId, rawPaths) {
    const toolCallId = sanitizeCorrelationId(rawToolCallId);
    if (toolCallId === void 0 || rawPaths.length === 0)
      return;
    let checked = this.checkedPathsByCall.get(toolCallId);
    if (!checked) {
      checked = /* @__PURE__ */ new Set();
      this.checkedPathsByCall.set(toolCallId, checked);
    }
    for (const rawPath of rawPaths) {
      if (checked.size >= READ_GUARD_MAX_CHECKED_PATHS_PER_CALL)
        return;
      checked.add(this.key(rawPath));
    }
  }
  /**
   * Consume whether `toolCallId`'s own `tool_call` licensed this path
   * ({@link noteCheckedPaths}). A `(call,path)` license is single-use: a
   * settled call id must not re-baseline a later writer's bytes.
   */
  consumeCheckedAtCall(toolCallId, filePath) {
    const callId = sanitizeCorrelationId(toolCallId);
    if (callId === void 0)
      return false;
    const checked = this.checkedPathsByCall.get(callId);
    const licensedPath = this.key(filePath);
    if (checked?.has(licensedPath) !== true)
      return false;
    checked.delete(licensedPath);
    if (checked.size === 0)
      this.checkedPathsByCall.delete(callId);
    return true;
  }
  /**
   * {@link retireChangedAuthorship} on a key. `writer` names a write that
   * ended it after the fact (a `bridge` write, which no pre-write check
   * guarded), so the record tells the two triggers apart.
   */
  retireIfChanged(filePath, writer2) {
    const authored = this.writtenThisSession.get(filePath);
    if (!authored || authored.retired || authoredBytesIntact(filePath, authored))
      return false;
    authored.retired = true;
    const isRisingEdge = incrementDegradationCount({
      kind: "read-guard-authorship-retired",
      subject: filePath,
      reason: "another writer changed the bytes the conversation wrote; the next edit needs a read"
    });
    if (isRisingEdge)
      logReadGuardEvent({
        event: "authorship_retired",
        sessionId: this.sessionId,
        filePath,
        metadata: {
          authoredSize: authored.size,
          hashed: authored.hash !== void 0,
          ...writer2 !== void 0 && { writer: writer2 },
          ...authored.toolCallId !== void 0 && {
            toolCallId: authored.toolCallId
          }
        }
      });
    return true;
  }
  /**
   * #3525: whether the disk may hold bytes no read or own write accounts
   * for: FileTime moved since its stamp, or there is none. An edit that
   * passes `checkEdit` then did so on other evidence (line hashes, a
   * resolved oldText), and its own write must not re-stamp FileTime.
   */
  fileTimeMoved(filePath) {
    return this.fileTime.hasChanged(this.key(filePath));
  }
  /**
   * #3524: whether another write moved the file after its last FileTime
   * stamp (a native read's tool_call takes one). False when there is no
   * stamp at all: nothing says when the delivered bytes were read.
   */
  diskMovedSinceStamp(filePath) {
    const key = this.key(filePath);
    return this.fileTime.get(key) !== void 0 && this.fileTime.hasChanged(key);
  }
  /**
   * Record a structured symbol read (the `readSymbol` engine capability / its
   * MCP mirror) as a genuine read of that symbol's line range — the
   * read-substitute tie-in for #245. `readSymbol` returns the verbatim body, so
   * an edit within [startLine, endLine] is legitimately covered, exactly like a
   * TS/LSP-expanded read that delivered the whole enclosing symbol. Line hashes
   * for the range are captured by recordRead, so the edit is also
   * snapshot-verified (drift since the symbol read still blocks).
   *
   * Intentionally NOT offered for module *outlines*: an outline shows a symbol's
   * shape (name/signature/range), not its body, so granting edit coverage from
   * it would let the agent edit lines it never saw. Only a body-delivering read
   * (readSymbol / raw Read) records coverage.
   */
  recordSymbolRead(filePath, symbol, turnIndex, writeIndex, toolCallId) {
    const span = Math.max(1, symbol.endLine - symbol.startLine + 1);
    this.recordRead({
      filePath,
      requestedOffset: symbol.startLine,
      requestedLimit: span,
      effectiveOffset: symbol.startLine,
      effectiveLimit: span,
      expandedByLsp: false,
      enclosingSymbol: {
        name: symbol.name,
        kind: symbol.kind,
        startLine: symbol.startLine,
        endLine: symbol.endLine
      },
      turnIndex,
      writeIndex,
      timestamp: Date.now(),
      ...toolCallId !== void 0 && { toolCallId }
    });
  }
  /**
   * Check if an edit should be allowed.
   * Returns verdict with action and optional reason for blocking.
   */
  checkEdit(filePath, touchedLines, editRanges, options) {
    filePath = this.key(filePath);
    if (this.reads.has(filePath) || this.edits.has(filePath))
      this.touchFile(filePath);
    if (this.exemptions.has(filePath)) {
      this.exemptions.delete(filePath);
      const verdict2 = this.allow();
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "manual_exemption"
      });
      return verdict2;
    }
    const exemptionMode = this.getExemptionMode(filePath);
    if (exemptionMode === "allow") {
      const verdict2 = this.allow();
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "pattern_exemption",
        exemptionMode
      });
      return verdict2;
    }
    const effectiveMode = exemptionMode === "warn" ? "warn" : void 0;
    const fileReads = this.reads.get(filePath);
    if (!fileReads || fileReads.length === 0) {
      this.retireChangedAuthorship(filePath);
      if (this.writtenThisSession.get(filePath)?.retired) {
        const verdict3 = this.blockOrWarn("authorship-retired", `\u{1F504} RETRYABLE \u2014 File modified since your write: \`${filePath}\` no longer holds the bytes this conversation wrote. Read it first, then retry: \`read path="${filePath}"\`.`, void 0, effectiveMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict3, {
          reasonKind: "authorship_retired"
        });
        return verdict3;
      }
      const authored = this.writtenThisSession.get(filePath);
      if (authored && authoredRangeCovers(authored, touchedLines, editRanges)) {
        if (authored.authoredRanges === void 0)
          this.injectCreationRead(filePath, 0, 0, authored.toolCallId);
        const verdict3 = this.allow();
        this.recordVerdict(filePath, "edit", touchedLines, verdict3, {
          reasonKind: "session_authored"
        });
        return verdict3;
      }
      if (authored) {
        const verdict3 = this.blockOrWarn("authorship-range", `\u{1F504} RETRYABLE \u2014 Edit without read: this write only covered part of \`${filePath}\`; read the requested lines first, then retry.`, void 0, effectiveMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict3, {
          reasonKind: "authorship_range"
        });
        return verdict3;
      }
      const writeRecordExpired = this.expiredWrites.has(filePath);
      const verdict2 = this.blockOrWarn("zero-read", writeRecordExpired ? `\u{1F504} RETRYABLE \u2014 Edit without read: the earlier write record for \`${filePath}\` expired, so it needs a read again. Read it first, then retry: \`read path="${filePath}"\`.` : `\u{1F504} RETRYABLE \u2014 Edit without read: you have not read \`${filePath}\` in this conversation. Read it first, then retry: \`read path="${filePath}"\`.`, void 0, effectiveMode);
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "zero_read",
        ...writeRecordExpired ? { writeRecordExpired } : {}
      });
      return verdict2;
    }
    const lastBoundRead = [...fileReads].reverse().find((read) => read.contentBinding !== void 0);
    if (lastBoundRead?.contentBinding && !currentContentMatchesBinding(filePath, lastBoundRead.contentBinding) && !this.newerReadSupersedesBinding(filePath, fileReads, lastBoundRead, touchedLines, editRanges)) {
      const verdict2 = this.blockOrWarn("file-modified", `\u{1F504} RETRYABLE \u2014 File modified since read

You last read \`${filePath}\` at ${new Date(lastBoundRead.timestamp).toISOString()}.
The file content no longer matches the bridge-recorded read.

Your mental model is out of sync with the actual file content.
To proceed:
  1. Re-read the file: \`read path="${filePath}"\``, void 0, effectiveMode);
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "file_modified",
        lastReadTimestamp: lastBoundRead.timestamp,
        contentBindingMismatch: true
      });
      return verdict2;
    }
    let ignoredHashStaleness = false;
    let ignoredOldTextResolvedStaleness = false;
    if (this.fileTime.hasChanged(filePath)) {
      const lastRead = fileReads[fileReads.length - 1];
      if (options?.oldTextResolved === true) {
        ignoredOldTextResolvedStaleness = true;
      } else if (this.canIgnoreStalenessByHashes(filePath, fileReads, touchedLines, editRanges)) {
        ignoredHashStaleness = true;
      } else {
        const verdict2 = this.blockOrWarn("file-modified", `\u{1F504} RETRYABLE \u2014 File modified since read

You last read \`${filePath}\` at ${new Date(lastRead.timestamp).toISOString()}.
The file has been modified on disk since then (auto-format, external tool, or previous edit).

Your mental model is out of sync with the actual file content.
To proceed:
  1. Re-read the file: \`read path="${filePath}"\``, void 0, effectiveMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
          reasonKind: "file_modified",
          lastReadTimestamp: lastRead.timestamp
        });
        return verdict2;
      }
    }
    const rangesToCheck = requestedEditRanges(touchedLines, editRanges);
    if (!rangesToCheck) {
      const verdict2 = this.allow();
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "no_line_info"
      });
      return verdict2;
    }
    const hashedLinesCache = {};
    let viaSymbol = false;
    for (const range of rangesToCheck) {
      const coverage = this.checkCoverage(filePath, range);
      if (!coverage.covered) {
        const lastRead = fileReads[fileReads.length - 1];
        const [editStart, editEnd] = range;
        const lastReadEnd = lastRead.effectiveOffset + lastRead.effectiveLimit - 1;
        const outOfRangeMode = options?.oldTextResolved ? "warn" : effectiveMode;
        const verdict2 = this.blockOrWarn("out-of-range", `\u{1F504} RETRYABLE \u2014 Edit outside read range

You read \`${filePath}\` lines ${lastRead.effectiveOffset}-${lastReadEnd}${lastRead.enclosingSymbol ? ` (${lastRead.enclosingSymbol.kind} \`${lastRead.enclosingSymbol.name}\`)` : ""}, but your edit touches lines ${editStart}-${editEnd}.

Read the relevant section first, then retry the edit:
  \`read path="${filePath}" offset=${Math.max(1, editStart - 5)} limit=${Math.min(30, editEnd - editStart + 10)}\``, {
          editRange: range,
          readRanges: fileReads.map((r) => ({
            start: r.effectiveOffset,
            end: r.effectiveOffset + r.effectiveLimit - 1
          })),
          symbolRanges: fileReads.filter((r) => r.enclosingSymbol).map((r) => ({
            name: r.enclosingSymbol.name,
            start: r.enclosingSymbol.startLine,
            end: r.enclosingSymbol.endLine
          }))
        }, outOfRangeMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
          reasonKind: "out_of_range",
          oldTextResolved: options?.oldTextResolved ?? false
        });
        return verdict2;
      }
      const snapshotValidation = this.validateRangeSnapshot(filePath, range, !!options?.skipSnapshotCheck, hashedLinesCache);
      if (snapshotValidation.shouldBlock && !options?.skipSnapshotCheck) {
        const [editStart, editEnd] = range;
        const relocation = this.findRelocation(filePath, fileReads, range);
        const relocationNote = relocation ? `

\u{1F4CD} The content you read at lines ${relocation.from[0]}-${relocation.from[1]} now appears unchanged at lines ${relocation.to[0]}-${relocation.to[1]} \u2014 it shifted position. Re-target your edit to lines ${relocation.to[0]}-${relocation.to[1]}.` : "";
        const verdict2 = this.blockOrWarn("range-stale", `\u{1F504} RETRYABLE \u2014 Edit range changed since read

You are editing \`${filePath}\` lines ${editStart}-${editEnd}, but those lines no longer match the content you read earlier.${relocationNote}

Re-read the relevant section, then retry the edit using the current line range/content:
  \`read path="${filePath}" offset=${Math.max(1, editStart - 5)} limit=${Math.min(30, editEnd - editStart + 10)}\``, {
          editRange: range,
          readRanges: fileReads.map((r) => ({
            start: r.effectiveOffset,
            end: r.effectiveOffset + r.effectiveLimit - 1
          })),
          symbolRanges: fileReads.filter((r) => r.enclosingSymbol).map((r) => ({
            name: r.enclosingSymbol.name,
            start: r.enclosingSymbol.startLine,
            end: r.enclosingSymbol.endLine
          })),
          snapshot: {
            status: snapshotValidation.status,
            mismatchedLines: snapshotValidation.mismatchedLines,
            missingLines: snapshotValidation.missingLines
          },
          ...relocation ? { relocation } : {}
        }, effectiveMode);
        if (relocation && rangesToCheck.length === 1) {
          verdict2.relocation = relocation;
        }
        this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
          reasonKind: "range_stale",
          range,
          mismatchedLines: snapshotValidation.mismatchedLines.slice(0, 20),
          relocatedTo: relocation?.to ?? null,
          relocationAutoApplyOffered: !!verdict2.relocation
        });
        return verdict2;
      }
      if (coverage.viaSymbol)
        viaSymbol = true;
    }
    const verdict = this.allow();
    this.recordVerdict(filePath, "edit", touchedLines, verdict, {
      reasonKind: ignoredOldTextResolvedStaleness ? "file_modified_oldtext_unique" : viaSymbol ? "symbol_coverage" : "range_coverage",
      viaSymbol,
      ignoredHashStaleness,
      oldTextResolved: ignoredOldTextResolvedStaleness
    });
    return verdict;
  }
  /**
   * Check if this is a new file (no existing file on disk).
   * New file writes are exempt from the guard.
   */
  isNewFile(filePath) {
    try {
      return !fs2.existsSync(filePath);
    } catch {
      return true;
    }
  }
  /**
   * Whether pi-lens has any record of this path from a read or write this
   * session (#1668). Gates external-delete detection: a path pi-lens never
   * read or wrote is one no LSP server's cache was ever told about through
   * us, so an `rm` naming it carries no signal worth checking disk for —
   * this is a lookup against state already being tracked, never a fresh
   * filesystem stat over an unbounded path set.
   *
   * MUST go through `knownPathIndex`, not `this.key(filePath)` directly
   * (#1668 review F1): this is called AFTER a bash delete has already
   * landed, when `filePath` no longer exists — `this.key()` at that point
   * returns a lowercased-tail key, not the real-casing key `recordRead`/
   * `recordWritten` stored while the file was still on disk. For a
   * mixed-case basename (`MyModule.ts`) the two keys differ and a direct
   * `this.key()` lookup always misses.
   */
  hasKnownPath(filePath) {
    const stored = this.knownPathIndex.get(normalizeEphemeralMapKey(filePath));
    return stored !== void 0 && (this.reads.has(stored) || this.writtenThisSession.has(stored));
  }
  /**
   * Every path this guard has a read or a write record for, as normalized keys
   * (#2430).
   *
   * This is the read-guard half of the observational net's TRACKED-FILE SET:
   * the files pi-lens has actually seen this session, which the `agent_settled`
   * sweep hash-checks instead of walking the workspace. It reads state already
   * held in memory and stats nothing; both backing containers are capped
   * (`READ_GUARD_MAX_UNCONSUMED_FILES`), so the result is bounded by
   * construction.
   *
   * `touchFile` is deliberately NOT called: enumerating is not using, and
   * refreshing every entry's idle clock on each sweep would make the idle
   * eviction unreachable.
   */
  getTrackedPaths() {
    const tracked = new Set(this.reads.keys());
    for (const written of this.writtenThisSession.keys())
      tracked.add(written);
    return [...tracked];
  }
  /**
   * Drop all record of a path pi-lens confirmed no longer exists on disk
   * (#1668, external delete). Without this a later write reusing the same
   * path would inherit a stale writtenThisSession/reads entry from before
   * the delete, and a repeat `rm` of the same already-gone path would keep
   * matching {@link hasKnownPath} and re-emitting a type-3 notification.
   *
   * MUST evict through `knownPathIndex`, not `this.key(filePath)` directly
   * (#1668 review F1) — same reasoning as {@link hasKnownPath}: `filePath`
   * is already gone from disk by the time this runs, so recomputing
   * `this.key()` targets the wrong (lowercased-tail) key for a mixed-case
   * basename and leaves the real entry behind un-evicted.
   */
  forgetPath(filePath) {
    const stored = this.knownPathIndex.get(normalizeEphemeralMapKey(filePath));
    this.evictFile(stored ?? this.key(filePath), "external-delete");
  }
  /**
   * Mark a file as pending creation (Write tool to a non-existing file).
   * Must be called from the tool_call handler before the write lands so
   * isNewFile() still returns true. recordWritten will inject a synthetic
   * read so immediate follow-up edits are not blocked by zero_read.
   *
   * Keyed by the existence-INDEPENDENT syntactic spelling
   * (`normalizeEphemeralMapKey`, the same key `knownPathIndex` uses), NOT by
   * `this.key()` (#3163). This entry is written while the file is still
   * ABSENT and read back by `recordWritten` once it EXISTS — the one state
   * change `normalizeFilePath` itself branches on — so a `this.key()` on each
   * side answered with two different strings for any spelling whose key moves
   * when the file appears (win32: a mixed-case basename, lower-cased in the
   * absent branch by `resolveNonExisting`; POSIX since #3098: a parent whose
   * canonical casing is adopted once `realpathSync.native` succeeds). The
   * entry was then orphaned — nothing prunes `pendingCreations` — and the
   * creation read never injected. The syntactic key never touches the
   * filesystem, so it cannot move; the REAL key the injected read needs is
   * derived by `recordWritten` itself and is not stored here.
   */
  noteCreatedFile(filePath, turnIndex, writeIndex, toolCallId) {
    this.pendingCreations.set(normalizeEphemeralMapKey(filePath), {
      turnIndex,
      writeIndex,
      ...toolCallId !== void 0 && { toolCallId }
    });
  }
  /** Disk-derived pre-image for an internal writer; no binding means no capture. */
  captureWriteBinding(rawFilePath) {
    const binding = [...this.reads.get(this.key(rawFilePath)) ?? []].reverse().find((read) => read.contentBinding)?.contentBinding;
    return binding && captureReadContentBinding(rawFilePath, binding.offset, binding.limit);
  }
  /**
   * Refresh the FileTime stamp after the model's own write lands on disk.
   * Call this from the tool_result handler so the next checkEdit on the same
   * file doesn't see "file_modified" caused by our own previous edit.
   * A deferred writer passes the `branchEpoch` it captured before awaiting;
   * a write from before a `/tree` is then not credited (#3521).
   */
  recordWritten(rawFilePath, opts) {
    if (opts?.branchEpoch !== void 0 && opts.branchEpoch !== this.currentBranchEpoch) {
      incrementDegradationCount({
        kind: "read-guard-write-after-branch-move",
        subject: "recordWritten",
        reason: `a write captured at branch epoch ${opts.branchEpoch} landed at ${this.currentBranchEpoch}; not credited to the new branch`
      });
      return;
    }
    const filePath = this.key(rawFilePath);
    this.knownPathIndex.set(normalizeEphemeralMapKey(rawFilePath), filePath);
    if (opts?.stampFileTime !== false)
      this.fileTime.read(filePath);
    const boundReads = this.reads.get(filePath) ?? [];
    const lastBoundRead = [...boundReads].reverse().find((read) => read.contentBinding !== void 0);
    if (lastBoundRead?.contentBinding && (opts?.stampFileTime !== false || opts.authorship === "whole-file") && opts?.preWriteBinding?.hash === lastBoundRead.contentBinding.hash) {
      const previousBinding = lastBoundRead.contentBinding;
      const { offset, limit } = previousBinding;
      const binding = captureReadContentBinding(filePath, offset, limit);
      for (const read of boundReads)
        delete read.contentBinding;
      if (binding !== void 0)
        lastBoundRead.contentBinding = binding.hash === opts.contentHash ? binding : previousBinding;
      if (binding === void 0 || binding.hash !== opts.contentHash)
        recordDegradationOnce({
          kind: "read-guard-binding-capture-failed",
          subject: filePath,
          reason: "post-write binding unavailable or differs from written bytes; refresh refused"
        });
    }
    this.creditAuthorship(filePath, opts);
    if (this.reads.has(filePath))
      this.consumedReadFiles.add(filePath);
    this.touchFile(filePath);
    this.enforceFileCap();
    const creationKey = normalizeEphemeralMapKey(rawFilePath);
    const creation = this.pendingCreations.get(creationKey);
    if (creation) {
      this.pendingCreations.delete(creationKey);
      this.injectCreationRead(filePath, creation.turnIndex, creation.writeIndex, creation.toolCallId, opts?.writtenContent);
    }
  }
  /**
   * Add a one-time exemption for a file.
   * Called via /lens-allow-edit command.
   */
  addExemption(filePath) {
    this.exemptions.add(this.key(filePath));
    logReadGuardEvent({
      event: "exemption_added",
      sessionId: this.sessionId,
      filePath,
      metadata: {
        source: "lens-allow-edit"
      }
    });
  }
  /**
   * Get summary statistics for /lens-health.
   */
  getSummary() {
    let totalEdits = 0;
    let totalBlocks = 0;
    let lspExpansionsHelped = 0;
    const byReason = {};
    const byFile = {};
    for (const [filePath, records] of this.edits) {
      for (const record of records) {
        totalEdits++;
        byFile[filePath] = byFile[filePath] ?? { edits: 0, blocks: 0 };
        byFile[filePath].edits++;
        if (record.verdict === "blocked") {
          totalBlocks++;
          byFile[filePath].blocks++;
        }
        if (record.reason) {
          byReason[record.reason] = (byReason[record.reason] ?? 0) + 1;
        }
        if (record.precedingReads.some((r) => r.expandedByLsp) && record.verdict === "allowed") {
          lspExpansionsHelped++;
        }
      }
    }
    return {
      totalEdits,
      totalBlocks,
      byReason,
      byFile,
      lspExpansionsHelped
    };
  }
  /**
   * Get all read records for a file (for debugging).
   */
  getReadHistory(filePath) {
    const key = this.key(filePath);
    if (this.reads.has(key))
      this.touchFile(key);
    return this.reads.get(key) ?? [];
  }
  /**
   * Whether the current bytes still match the newest full-content read binding.
   * Undefined means this file has no full-content binding to compare; callers
   * must preserve their existing uncertainty wording in that case.
   */
  contentMatchesLastRead(filePath) {
    const reads = this.getReadHistory(filePath);
    const binding = [...reads].reverse().find((read) => read.contentBinding?.fullFile)?.contentBinding;
    return binding === void 0 ? void 0 : currentContentMatchesBinding(filePath, binding);
  }
  /**
   * Session-lifetime record-cap trim totals for a file (#1913 review F1).
   * `recordRead` only writes ONE `read_cap_trimmed` read-guard.log line per
   * file per session (on the first trim), so this is the running-totals
   * surface for everything after that — the exact split this class already
   * computes on every trim, not re-derivable from `getReadHistory` alone
   * (which only shows the SURVIVING records, not what was evicted).
   */
  getTrimStats(filePath) {
    const stats = this.trimAccumulators.get(this.key(filePath));
    return stats ? { ...stats } : void 0;
  }
  /**
   * Snapshot the read-set for persistence across a session resume (#1041).
   * Mirrors widget-state's `exportWidgetState`: the Map is emitted as
   * `[key, records]` tuples, keys already in `normalizeFilePath` form. Only
   * `reads` is serialized — it is the payload `checkEdit`'s zero-read/coverage
   * checks consult. Safe to call even when the guard is disabled (an empty or
   * never-populated `reads` simply exports zero entries).
   */
  exportState() {
    return {
      version: READ_GUARD_STATE_VERSION,
      reads: [...this.reads.entries()].map(([key, records]) => [
        key,
        records.map((record) => ({ ...record }))
      ])
    };
  }
  /**
   * The files this session authored (#3612, D5): `writtenThisSession`, which
   * the zero-read check reads, each with the content identity and transcript
   * id of its write (#4131, #3603).
   */
  exportAuthorship() {
    return {
      // A released reader treats every `written` path as authored, so a
      // retired one is carried in `entries` only.
      written: [...this.writtenThisSession].flatMap(([filePath, authored]) => authored.retired ? [] : [filePath]),
      entries: [...this.writtenThisSession].map(([filePath, authored]) => ({
        filePath,
        ...authored
      }))
    };
  }
  /**
   * Restore {@link exportAuthorship}'s output for the branch this session
   * starts on (#3603): the {@link importBranch} rule, an entry is imported
   * iff its write's `toolCallId` is in `onBranch`. Its content identity
   * comes with it, so bytes another writer changed meanwhile end it at the
   * next check. A released writer's row (#3612: `written` paths only, maybe a
   * `sessionStartMs`) names no write, so it imports nothing. Null-safe on a
   * malformed payload; never throws.
   */
  importAuthorship(state, onBranch) {
    const result = { imported: 0, dropped: 0 };
    const authorship = state;
    const entries = Array.isArray(authorship?.entries) ? authorship.entries : [];
    const withEntry = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      const candidate = entry;
      if (typeof candidate?.filePath !== "string")
        continue;
      withEntry.add(candidate.filePath);
      if (typeof candidate.toolCallId !== "string" || !onBranch.has(candidate.toolCallId) || typeof candidate.size !== "number" || typeof candidate.mtimeMs !== "number" || typeof candidate.ctimeMs !== "number" || candidate.hash !== void 0 && typeof candidate.hash !== "string" || candidate.retired !== void 0 && candidate.retired !== true || candidate.authoredRanges !== void 0 && !isValidAuthoredRanges(candidate.authoredRanges) || candidate.authoredLineCount !== void 0 && typeof candidate.authoredLineCount !== "number") {
        result.dropped += 1;
        continue;
      }
      const filePath = this.key(candidate.filePath);
      this.knownPathIndex.set(normalizeEphemeralMapKey(candidate.filePath), filePath);
      this.writtenThisSession.set(filePath, {
        size: candidate.size,
        mtimeMs: candidate.mtimeMs,
        ctimeMs: candidate.ctimeMs,
        ...candidate.hash !== void 0 && { hash: candidate.hash },
        toolCallId: candidate.toolCallId,
        ...candidate.retired === true && { retired: true },
        ...candidate.authoredRanges !== void 0 && {
          authoredRanges: candidate.authoredRanges
        },
        ...candidate.authoredLineCount !== void 0 && {
          authoredLineCount: candidate.authoredLineCount
        }
      });
      result.imported += 1;
    }
    this.enforceAuthorshipCap();
    if (Array.isArray(authorship?.written)) {
      for (const filePath of authorship.written)
        if (typeof filePath === "string" && !withEntry.has(filePath))
          result.dropped += 1;
    }
    return result;
  }
  /**
   * Keep exactly the reads the conversation still shows the agent, after it
   * moved to another branch in this activation (`/tree`, #3521).
   *
   * A record stays, whole, when its `toolCallId` is in `onBranch` (the
   * `toolResult`s on the new branch); every other record is deleted. Nothing
   * is re-verified or re-stamped here: the FileTime stamps are cleared, so
   * each kept record must pass the per-line hash check against disk at the
   * next edit. A stamp taken on the abandoned branch would otherwise vouch
   * for bytes this branch never showed. Authorship follows the same rule
   * (#3603): it stays, retired or not, iff the write it came from is on the
   * branch, and its content identity still decides. Edits, idle-expiry
   * marks and pending creations came from the old branch, so they go.
   */
  retainBranch(onBranch) {
    const result = { kept: 0, dropped: 0 };
    for (const [filePath, records] of this.reads) {
      const kept = [];
      for (const read of records)
        if (read.toolCallId !== void 0 && onBranch.has(read.toolCallId))
          kept.push(read);
      result.kept += kept.length;
      result.dropped += records.length - kept.length;
      if (kept.length > 0) {
        this.reads.set(filePath, kept);
        continue;
      }
      this.reads.delete(filePath);
    }
    for (const [filePath, authored] of this.writtenThisSession)
      if (authored.toolCallId === void 0 || !onBranch.has(authored.toolCallId))
        this.writtenThisSession.delete(filePath);
    this.edits.clear();
    this.expiredWrites.clear();
    this.pendingCreations.clear();
    this.checkedPathsByCall.clear();
    this.fileTime.clear();
    moveBranch(this.scope);
    return result;
  }
  /**
   * #4942 review F8: drop this guard's own {@link FileTime} bucket, which
   * lives in a process-global map keyed by session id and outlives the
   * guard object. Called when the owning session is forgotten. Unlike
   * {@link retainBranch} it leaves the shared branch epoch alone.
   */
  releaseFileTime() {
    this.fileTime.clear();
  }
  /** The epoch a deferred writer captures before it awaits (#3521). */
  get currentBranchEpoch() {
    return this.scope.branchEpoch();
  }
  /**
   * #3676: which guard lifetime {@link currentBranchEpoch} counts in. The epoch
   * restarts at 0 in every new guard (`/fork`, `/new`, a resume), so a stamp
   * that outlives its guard, in a cache file for instance, carries this beside
   * the epoch. The scope ticket is drawn from a per-process counter that starts
   * at 1 in every process, so the pid is part of the key.
   */
  get lineageKey() {
    return `${process.pid}:${this.scope.scopeId}`;
  }
  /**
   * Load a persisted read-set (#1041) for the branch this session starts on
   * (#3521): a resume, `pi --fork`, or the fork/clone hand-off. The same rule
   * as {@link retainBranch}: a record is imported, whole, only when its
   * `toolCallId` is in `onBranch`, and without a FileTime stamp, so the
   * per-line hash check decides each edit against the current disk. The
   * guard is fresh here (`resetForSession`), so there is no older
   * conversation state to clear. A
   * record for a file that no longer exists is dropped. Version-guarded and
   * null-safe: `undefined`, a version-1 sidecar (no ids), or a malformed
   * payload loads as no reads and never throws — a throw here would abort
   * the whole session_start rehydration.
   */
  importBranch(state, onBranch) {
    const result = { imported: 0, dropped: 0 };
    if (!state || state.version !== READ_GUARD_STATE_VERSION)
      return result;
    if (!Array.isArray(state.reads))
      return result;
    for (const entry of state.reads) {
      if (!Array.isArray(entry) || entry.length !== 2)
        continue;
      const [rawPath, records] = entry;
      if (typeof rawPath !== "string")
        continue;
      if (!Array.isArray(records) || records.length === 0)
        continue;
      const filePath = this.key(rawPath);
      const exists = fs2.existsSync(filePath);
      for (const read of records) {
        const id = read?.toolCallId;
        if (!exists || typeof id !== "string" || !onBranch.has(id)) {
          result.dropped += 1;
          continue;
        }
        this.recordRead({ ...read, filePath, lineHashes: read.lineHashes ?? {} }, { stampFileTime: false });
        result.imported += 1;
      }
    }
    return result;
  }
  /**
   * Get all edit records for a file (for debugging).
   */
  getEditHistory(filePath) {
    const key = this.key(filePath);
    if (this.edits.has(key))
      this.touchFile(key);
    return this.edits.get(key) ?? [];
  }
  // --- Private helpers ---
  /**
   * #4187 R4-1: whether a write may re-baseline an EXISTING authorship over
   * the bytes it just landed. One rule, three caller classes:
   *
   * - `advanceAuthorship` omitted — the caller checked this exact path
   *   immediately before writing (a native edit's preflight, a drain's
   *   `retireChangedAuthorshipBeforeDrain`), so the only unaccounted bytes
   *   are its own. Advance.
   * - `true` — a bytes-less in-process tool write (an LSP edit, an ast-grep
   *   apply, a diagnostic-mark suppress, an observed replay). Advance only a
   *   path its OWN `tool_call` checked ({@link noteCheckedPaths}): the set a
   *   tool names can be narrower than the set it writes, and a path outside
   *   it ends the authorship instead.
   * - `false` — a record with no pre-write check at all (a co-process
   *   producer, the settled sweep). Never advance.
   *
   * A path with no entry is a first credit only when the writer supplies
   * evidence for it. Partial bridge credits retain their reported range;
   * settled-sweep drift supplies no such evidence (#4210).
   */
  mayAdvanceAuthorship(filePath, opts) {
    if (opts?.advanceAuthorship === void 0)
      return true;
    if (opts.advanceAuthorship !== true)
      return false;
    return this.consumeCheckedAtCall(opts.toolCallId, filePath);
  }
  /**
   * #4131: record the content identity of the bytes `recordWritten` just
   * credited. A retired authorship is never resumed (see
   * `AuthoredBytes.retired`).
   */
  creditAuthorship(filePath, opts) {
    const existing = this.writtenThisSession.get(filePath);
    if (!existing && opts?.allowFirstAuthorship === false)
      return;
    if (existing?.retired)
      return;
    if (existing && !this.mayAdvanceAuthorship(filePath, opts)) {
      this.retireIfChanged(filePath, "bridge");
      return;
    }
    if (opts?.authorship === "unknown" && !existing)
      return;
    const keeps = opts?.authorship !== "unknown" || (this.reads.get(filePath)?.some((read) => read.toolCallId !== void 0) ?? false);
    const nextRanges = !existing ? opts?.authoredRanges : keeps && existing.authoredRanges === void 0 ? void 0 : opts?.authoredRanges ?? [];
    const observed = observeAuthoredBytes(filePath, opts?.contentHash, nextRanges);
    const { authoredRanges: _observedRanges, ...observedWithoutRanges } = observed;
    const composedRanges = nextRanges !== void 0 && keeps && existing?.authoredRanges !== void 0 ? composeAuthoredRanges(existing, nextRanges, observed.authoredLineCount) : nextRanges;
    const toolCallId = sanitizeCorrelationId(opts?.toolCallId) ?? existing?.toolCallId;
    this.writtenThisSession.delete(filePath);
    this.writtenThisSession.set(filePath, {
      ...observedWithoutRanges,
      ...composedRanges !== void 0 ? {
        authoredRanges: composedRanges,
        ...observed.authoredLineCount !== void 0 && {
          authoredLineCount: observed.authoredLineCount
        }
      } : {},
      ...toolCallId !== void 0 && { toolCallId }
    });
    this.enforceAuthorshipCap();
  }
  /**
   * `writtenContent`, when the write's bytes are known, is the agent's view
   * of the file: hashed from it, not from a disk another writer may have
   * moved before this handler ran (#3524). Without it (the `session_authored`
   * path, #3520) the disk is all there is.
   */
  injectCreationRead(filePath, turnIndex, writeIndex, toolCallId, writtenContent) {
    let evidence;
    try {
      evidence = writtenContent !== void 0 ? deliveredLineEvidence(writtenContent, 1) : {
        lineCount: splitLines(fs2.readFileSync(filePath, "utf-8")).length,
        lineHashes: void 0
      };
    } catch {
      return;
    }
    const { lineCount, lineHashes } = evidence;
    if (lineCount === 0)
      return;
    this.recordRead({
      filePath,
      requestedOffset: 1,
      requestedLimit: lineCount,
      effectiveOffset: 1,
      effectiveLimit: lineCount,
      expandedByLsp: false,
      ...lineHashes && { lineHashes },
      turnIndex,
      writeIndex,
      timestamp: Date.now(),
      ...toolCallId !== void 0 && { toolCallId }
    });
  }
  canIgnoreStalenessByHashes(filePath, reads, touchedLines, editRanges, requireWholeFile = false) {
    let lines;
    try {
      if (requireWholeFile && fs2.statSync(filePath).size > READ_BINDING_MAX_BYTES)
        return false;
      lines = splitLines(fs2.readFileSync(filePath, "utf-8"));
    } catch {
      return false;
    }
    const rangesToCheck = requestedEditRanges(touchedLines, editRanges);
    if (!rangesToCheck) {
      if (requireWholeFile) {
        return reads.some((candidate) => candidate.provisional !== true && this.readRangeHashesStillMatch(candidate, lines, [
          1,
          lines.length > 1 && lines.at(-1) === "" ? lines.length - 1 : lines.length
        ]));
      }
      const lastRead = reads.at(-1);
      return !!lastRead && this.readHashesStillMatch(lastRead, lines);
    }
    return rangesToCheck.every(([startLine, endLine]) => {
      for (let lineNo = startLine; lineNo <= endLine; lineNo += 1) {
        const view = newestViewOfLine(reads, lineNo);
        if (!view || !this.readRangeHashesStillMatch(view, lines, [lineNo, lineNo])) {
          return false;
        }
      }
      return true;
    });
  }
  validateRangeSnapshot(filePath, [startLine, endLine], snapshotCheckSkipped, hashedLinesCache) {
    const reads = this.reads.get(filePath) ?? [];
    let currentLines;
    let nextHashed = 0;
    let runCount = 0;
    let lastView;
    let checkedLineCount = 0;
    let missingLineCount = 0;
    const missingLines = [];
    const mismatchedLines = [];
    let lineNo = startLine;
    while (lineNo <= endLine) {
      const view = newestViewOfLine(reads, lineNo);
      const expected = view?.lineHashes?.[lineNo];
      if (expected !== void 0) {
        currentLines ??= readLinesOrNone(filePath);
        if (view !== lastView)
          runCount += 1;
        lastView = view;
        checkedLineCount += 1;
        const current = currentLines[lineNo - 1];
        if (current === void 0 || lineContentHash(current) !== expected)
          mismatchedLines.push(lineNo);
        lineNo += 1;
        continue;
      }
      lastView = void 0;
      hashedLinesCache.value ??= hashedLinesOf(reads);
      let next = hashedLinesCache.value[nextHashed] ?? Number.POSITIVE_INFINITY;
      while (next <= lineNo) {
        nextHashed += 1;
        next = hashedLinesCache.value[nextHashed] ?? Number.POSITIVE_INFINITY;
      }
      const gapEnd = Math.min(next - 1, endLine);
      missingLineCount += gapEnd - lineNo + 1;
      for (let n = lineNo; n <= gapEnd && missingLines.length < SNAPSHOT_LINE_SAMPLE; n += 1)
        missingLines.push(n);
      lineNo = next;
    }
    const status = mismatchedLines.length > 0 ? "mismatch" : missingLineCount === 0 ? "match" : "unavailable";
    const shouldBlock = status === "mismatch";
    const outcome = shouldBlock ? snapshotCheckSkipped ? "bypassed-content-match" : "enforced-block" : status === "match" ? "enforced-pass" : "not-decidable";
    logReadGuardEvent({
      event: "range_snapshot_validation",
      sessionId: this.sessionId,
      filePath,
      metadata: {
        range: [startLine, endLine],
        status,
        viewRunCount: runCount,
        checkedLineCount,
        missingLineCount,
        mismatchedLineCount: mismatchedLines.length,
        missingLines,
        mismatchedLines: mismatchedLines.slice(0, SNAPSHOT_LINE_SAMPLE),
        enforced: shouldBlock || status === "match",
        outcome
      }
    });
    return { status, missingLines, mismatchedLines, shouldBlock };
  }
  readRangeHashesStillMatch(read, lines, [startLine, endLine]) {
    const hashes = read.lineHashes ?? {};
    for (let lineNo = startLine; lineNo <= endLine; lineNo += 1) {
      if (!readRangeCoversLine(read, lineNo) || hashes[lineNo] === void 0) {
        return false;
      }
      if (lineNo < 1 || lineNo > lines.length)
        return false;
      if (lineContentHash(lines[lineNo - 1] ?? "") !== hashes[lineNo]) {
        return false;
      }
    }
    return true;
  }
  /**
   * #3962: whether a read recorded AFTER `boundRead` is at least as strong
   * evidence for THIS edit as the bridge `contentBinding` it would otherwise be
   * judged against. A stale binding (its snapshot no longer matches disk) must
   * not keep blocking once a newer record has DELIVERED every edited line from
   * the current bytes: the block's own remedy ("Re-read the file") is exactly
   * what a native re-read cannot satisfy, because native records carry hashes,
   * never a binding. The rule lives here, in the evidence owner; consumers do
   * not re-derive it.
   *
   * Eligibility is deliberately narrow so the strong anchor is never dropped
   * for weak evidence: the candidate must be non-provisional (delivered), its
   * effective range must cover the line (never the context zone), it must
   * carry a read-time hash for the line, and that hash must equal the bytes on
   * disk now. A newer partial, unhashed, search-slack-only, or stale read is
   * not eligible. A producer that supplies only `editRanges` gives the range
   * the check judges; a call with no range needs hashes for every disk line.
   */
  newerReadSupersedesBinding(filePath, fileReads, boundRead, touchedLines, editRanges) {
    const rangesToCheck = requestedEditRanges(touchedLines, editRanges);
    const boundIndex = fileReads.lastIndexOf(boundRead);
    if (boundIndex < 0)
      return false;
    if (!rangesToCheck) {
      return this.canIgnoreStalenessByHashes(filePath, fileReads.slice(boundIndex + 1), touchedLines, editRanges, true);
    }
    const currentLines = readLinesOrNone(filePath);
    for (const candidate of fileReads.slice(boundIndex + 1).reverse()) {
      if (candidate.provisional === true)
        continue;
      if (rangesToCheck.every((range) => this.readRangeHashesStillMatch(candidate, currentLines, range)))
        return true;
    }
    return false;
  }
  /**
   * Content-verified relocation. When a range the agent read has drifted, find
   * where the read-time line-hash sequence for [startLine,endLine] now appears
   * in the current file. Returns the unique new location, or undefined when:
   * no recorded read captured hashes for the whole range; the sequence is too
   * short to be collision-resistant (<2 lines); or it now matches zero or
   * multiple spots. Powers a *hint* only — never a silent positional re-apply.
   */
  findRelocation(filePath, reads, [startLine, endLine]) {
    const span = endLine - startLine + 1;
    if (span < 2)
      return void 0;
    const source = newestViewOfLine(reads, startLine);
    if (!source?.lineHashes)
      return void 0;
    const wanted = [];
    for (let lineNo = startLine; lineNo <= endLine; lineNo += 1) {
      const hash = source.lineHashes[lineNo];
      if (hash === void 0 || newestViewOfLine(reads, lineNo) !== source) {
        return void 0;
      }
      wanted.push(hash);
    }
    let lines;
    try {
      lines = splitLines(fs2.readFileSync(filePath, "utf-8"));
    } catch {
      return void 0;
    }
    const currentHashes = lines.map((line) => lineContentHash(line));
    const lastStart = currentHashes.length - span;
    const matchStarts = [];
    for (let i = 0; i <= lastStart; i += 1) {
      let ok = true;
      for (let j = 0; j < span; j += 1) {
        if (currentHashes[i + j] !== wanted[j]) {
          ok = false;
          break;
        }
      }
      if (ok)
        matchStarts.push(i + 1);
    }
    let newStart;
    if (matchStarts.length === 1) {
      newStart = matchStarts[0];
    } else if (matchStarts.length > 1) {
      const appliedEdits = (this.edits.get(filePath) ?? []).filter((record) => record.verdict !== "blocked").length;
      const window = Math.min(RELOCATION_WINDOW_MAX, Math.max(RELOCATION_WINDOW_MIN, appliedEdits * RELOCATION_WINDOW_PER_EDIT));
      const lo = startLine - window;
      const hi = endLine + window;
      const local = matchStarts.filter((start) => start >= lo && start <= hi);
      if (local.length === 1)
        newStart = local[0];
    }
    if (newStart === void 0 || newStart === startLine)
      return void 0;
    return { from: [startLine, endLine], to: [newStart, newStart + span - 1] };
  }
  readHashesStillMatch(read, lines) {
    const entries = Object.entries(read.lineHashes ?? {});
    if (entries.length === 0)
      return false;
    for (const [lineText, expected] of entries) {
      const lineNo = Number(lineText);
      if (!Number.isInteger(lineNo) || lineNo < 1 || lineNo > lines.length) {
        return false;
      }
      if (lineContentHash(lines[lineNo - 1] ?? "") !== expected)
        return false;
    }
    return true;
  }
  checkCoverage(filePath, touchedLines) {
    const [editStart, editEnd] = touchedLines;
    const reads = this.reads.get(filePath) ?? [];
    for (const read of reads) {
      if (read.provisional === true)
        continue;
      const readStart = Math.max(1, read.effectiveOffset - this.config.contextLines);
      const readEnd = read.effectiveOffset + read.effectiveLimit - 1 + this.config.contextLines;
      if (editStart >= readStart && editEnd <= readEnd) {
        return { covered: true, viaSymbol: false };
      }
      if (read.enclosingSymbol) {
        const symStart = read.enclosingSymbol.startLine;
        const symEnd = read.enclosingSymbol.endLine;
        if (symStart <= editStart && symEnd >= editEnd) {
          return { covered: true, viaSymbol: true };
        }
      }
    }
    const intervals = reads.filter((read) => read.provisional !== true).map((read) => [
      Math.max(1, read.effectiveOffset - this.config.contextLines),
      read.effectiveOffset + read.effectiveLimit - 1 + this.config.contextLines
    ]);
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const [s, e] of intervals) {
      if (merged.length > 0 && s <= merged[merged.length - 1][1] + 1) {
        merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], e);
      } else {
        merged.push([s, e]);
      }
    }
    for (const [s, e] of merged) {
      if (editStart >= s && editEnd <= e) {
        return { covered: true, viaSymbol: false };
      }
    }
    return { covered: false, viaSymbol: false };
  }
  getExemptionMode(filePath) {
    for (const exemption of this.config.exemptions) {
      if (this.matchesPattern(filePath, exemption.pattern)) {
        return exemption.mode;
      }
    }
    return null;
  }
  matchesPattern(filePath, pattern) {
    if (pattern.startsWith("*")) {
      const suffix = pattern.slice(1);
      return filePath.endsWith(suffix);
    }
    if (pattern.includes("*")) {
      const collapsedPattern = pattern.replace(/\*+/g, "*");
      const regex = new RegExp(`^${collapsedPattern.replace(/\\/g, "\\\\").replace(/\./g, "\\.").replace(/\*/g, ".*")}$`);
      return regex.test(filePath);
    }
    return filePath === pattern;
  }
  blockOrWarn(_reason, message, details, overrideMode) {
    const mode = overrideMode ?? this.config.mode;
    if (mode === "warn") {
      return { action: "warn", reason: message, details };
    }
    return { action: "block", reason: message, details };
  }
  allow() {
    return { action: "allow" };
  }
  recordEdit(filePath, tool, touchedLines, verdict) {
    this.touchFile(filePath);
    const arr = this.edits.get(filePath) ?? [];
    arr.push({
      filePath,
      tool,
      touchedLines,
      precedingReads: this.reads.get(filePath) ?? [],
      verdict: mapVerdictAction(verdict.action),
      reason: verdict.reason,
      timestamp: Date.now()
    });
    if (arr.length > READ_GUARD_MAX_EDITS_PER_FILE) {
      const trimmedCount = arr.length - READ_GUARD_MAX_EDITS_PER_FILE;
      arr.splice(0, trimmedCount);
      const isRisingEdge = incrementDegradationCount({
        kind: "read-guard-edits-cap-trim",
        subject: filePath,
        reason: `trimmed ${trimmedCount} edit record(s) past cap`
      });
      if (isRisingEdge) {
        logReadGuardEvent({
          event: "edits_cap_trimmed",
          sessionId: this.sessionId,
          filePath,
          metadata: { trimmedCount, cappedLength: arr.length }
        });
      }
    }
    this.edits.set(filePath, arr);
  }
  recordVerdict(filePath, tool, touchedLines, verdict, metadata = {}) {
    const normalizedTouchedLines = touchedLines ?? [1, 1];
    this.recordEdit(filePath, tool, normalizedTouchedLines, verdict);
    const reads = this.reads.get(filePath) ?? [];
    logReadGuardEvent({
      event: verdict.action === "allow" ? "edit_allowed" : verdict.action === "warn" ? "edit_warned" : "edit_blocked",
      sessionId: this.sessionId,
      filePath,
      metadata: {
        tool,
        touchedLines: touchedLines ?? null,
        normalizedTouchedLines,
        readCount: reads.length,
        reads: reads.map((read) => ({
          requestedOffset: read.requestedOffset,
          requestedLimit: read.requestedLimit,
          effectiveOffset: read.effectiveOffset,
          effectiveLimit: read.effectiveLimit,
          expandedByLsp: read.expandedByLsp,
          enclosingSymbol: read.enclosingSymbol ?? null,
          timestamp: read.timestamp
        })),
        verdictAction: verdict.action,
        details: verdict.details,
        ...metadata
      }
    });
  }
};
function mapVerdictAction(action) {
  switch (action) {
    case "allow":
      return "allowed";
    case "block":
      return "blocked";
    case "warn":
      return "warned";
  }
}

// dist/clients/read-guard-tool-lines.js
var MAX_FAILURE_TRACKER_SIZE = 200;
var recentOldTextFailures = new BoundedFifoMap(MAX_FAILURE_TRACKER_SIZE);

// dist/clients/bash-file-access.js
var ANSI_C_ESCAPES = new Map(Object.entries({
  a: 7,
  b: 8,
  e: 27,
  E: 27,
  f: 12,
  n: 10,
  r: 13,
  t: 9,
  v: 11,
  "\\": 92,
  "'": 39,
  '"': 34,
  "?": 63
}).map(([escape, value]) => [escape.charCodeAt(0), value]));
function isDigitByte(byte, radix) {
  if (byte >= 48 && byte <= 55)
    return true;
  if (radix === 8)
    return false;
  const lower = byte | 32;
  return byte === 56 || byte === 57 || lower >= 97 && lower <= 102;
}
function utf8Sequence(codePoint) {
  if (codePoint < 128)
    return [codePoint];
  const tail = [];
  let rest = codePoint;
  let leadBits = 6;
  do {
    tail.unshift(128 | rest & 63);
    rest >>>= 6;
    leadBits--;
  } while (rest >= 1 << leadBits);
  return [65280 >> tail.length + 1 & 255 | rest, ...tail];
}
function decodeAnsiC(body) {
  const source = new TextEncoder().encode(body);
  const out = [];
  const digitsAt = (start, max, radix) => {
    let end = start;
    while (end < source.length && end - start < max && isDigitByte(source[end] ?? 0, radix))
      end++;
    return end;
  };
  const number = (start, end, radix) => Number.parseInt(new TextDecoder().decode(source.slice(start, end)), radix);
  let i = 0;
  while (i < source.length) {
    const byte = source[i] ?? 0;
    if (byte !== 92 || i + 1 >= source.length) {
      out.push(byte);
      i++;
      continue;
    }
    const escape = source[i + 1] ?? 0;
    let value = ANSI_C_ESCAPES.get(escape);
    if (value !== void 0) {
      i += 2;
    } else if (isDigitByte(escape, 8)) {
      const end = digitsAt(i + 1, 3, 8);
      value = number(i + 1, end, 8) & 255;
      i = end;
    } else if (escape === 120 || escape === 117 || escape === 85) {
      const end = digitsAt(i + 2, escape === 120 ? 2 : escape === 117 ? 4 : 8, 16);
      if (end === i + 2) {
        out.push(92, escape);
        i += 2;
        continue;
      }
      const code = number(i + 2, end, 16);
      i = end;
      if (escape === 120)
        value = code;
      else if (code === 0)
        value = 0;
      else if (code < 2147483648)
        out.push(...utf8Sequence(code));
    } else if (escape === 99 && i + 2 < source.length) {
      const control = source[i + 2] ?? 0;
      i += 3;
      if (control === 92 && source[i] === 92)
        i++;
      value = control === 63 ? 127 : control & 31;
    } else {
      out.push(92, escape);
      i += 2;
      continue;
    }
    if (value === 0)
      break;
    if (value !== void 0)
      out.push(value);
  }
  return new TextDecoder().decode(new Uint8Array(out));
}
function isShellBlank(ch) {
  return ch === " " || ch === "	";
}
function parseHeredocDelimiter(command, start) {
  let i = start;
  const stripTabs = command[i] === "-";
  if (stripTabs)
    i += 1;
  while (isShellBlank(command[i]) || command[i] === "\n")
    i += 1;
  let delimiter = "";
  let quoted = false;
  while (i < command.length && !/[ \t\n;&|<>]/.test(command[i] ?? "")) {
    const ch = command[i];
    if (ch === "$" && /['"]/.test(command[i + 1] ?? "")) {
      i += 1;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quoted = true;
      const quote = ch;
      i += 1;
      while (i < command.length && command[i] !== quote) {
        delimiter += command[i++];
      }
      if (command[i] !== quote)
        return void 0;
      i += 1;
      continue;
    }
    if (ch === "\\") {
      quoted = true;
      i += 1;
      if (i >= command.length)
        return void 0;
      delimiter += command[i++];
      continue;
    }
    delimiter += ch;
    i += 1;
  }
  if (!delimiter)
    return void 0;
  return { heredoc: { delimiter, stripTabs, quoted }, end: i - 1 };
}
function consumeHeredocBodies(command, start, heredocs) {
  let cursor = start;
  const expanding = [];
  for (const heredoc of heredocs) {
    const bodyStart = cursor;
    let found = false;
    while (cursor < command.length) {
      const lineEnd = command.indexOf("\n", cursor);
      const end = lineEnd < 0 ? command.length : lineEnd;
      let line = command.slice(cursor, end);
      if (heredoc.stripTabs)
        line = line.replace(/^\t+/, "");
      if (line === heredoc.delimiter) {
        if (!heredoc.quoted)
          expanding.push(command.slice(bodyStart, cursor));
        cursor = lineEnd < 0 ? end : end + 1;
        found = true;
        break;
      }
      cursor = lineEnd < 0 ? end : end + 1;
    }
    if (!found) {
      if (!heredoc.quoted)
        expanding.push(command.slice(bodyStart));
      return { end: command.length - 1, expanding, terminated: false };
    }
  }
  return { end: cursor - 1, expanding, terminated: true };
}
function startsWord(source, i, start, substitutionClose) {
  let before = i - 1;
  while (source[before] === "\n" && source[before - 1] === "\\")
    before -= 2;
  if (before < start)
    return true;
  if (before === substitutionClose)
    return false;
  let backslashes = 0;
  for (let k = before - 1; k >= start && source[k] === "\\"; k--)
    backslashes++;
  if (backslashes % 2 === 1)
    return false;
  return /[ \t\n;&|()]/.test(source[before] ?? "");
}
var MAX_READ_SUBSTITUTION_DEPTH = 3;
var MAX_PARSE_DEPTH = 32;
var DOUBLE_QUOTE_ESCAPES = '$`"\\\n';
var HEREDOC_ESCAPES = "$`\\\n";
function shellSubstitutions(text, options = {}) {
  const bodies = [];
  let complete = true;
  const substitution = (source, bodyStart, depth) => {
    const at = bodies.length;
    bodies.push({ body: "", depth: depth + 1 });
    if (depth + 1 > MAX_READ_SUBSTITUTION_DEPTH)
      complete = false;
    const close = scan(source, bodyStart, "command", depth + 1, true);
    bodies[at] = { body: source.slice(bodyStart, close), depth: depth + 1 };
    if (close >= source.length)
      complete = false;
    return close;
  };
  const backtick = (source, open, depth) => {
    let close = open + 1;
    let body = "";
    for (; close < source.length && source[close] !== "`"; close++) {
      const next = source[close + 1] ?? "";
      if (source[close] === "\\" && "$`\\".includes(next)) {
        body += next;
        close += 1;
      } else
        body += source[close];
    }
    if (close >= source.length)
      complete = false;
    const at = bodies.length;
    bodies.push({ body, depth: depth + 1 });
    if (depth + 1 > MAX_READ_SUBSTITUTION_DEPTH)
      complete = false;
    if (depth + 1 < MAX_PARSE_DEPTH)
      scan(body, 0, "command", depth + 1, false);
    else
      complete = false;
    bodies[at] = { body, depth: depth + 1 };
    return close;
  };
  function scan(source, start, context, depth, closesAtParen) {
    if (depth >= MAX_PARSE_DEPTH) {
      complete = false;
      return source.length;
    }
    let parens = 0;
    let substitutionClose = -1;
    let braces = 0;
    const heredocs = [];
    for (let i = start; i < source.length; i++) {
      const ch = source[i] ?? "";
      const next = source[i + 1] ?? "";
      if (ch === "\\") {
        const escapes = context === "command" ? void 0 : context === "double" ? DOUBLE_QUOTE_ESCAPES : HEREDOC_ESCAPES;
        if (escapes === void 0 || escapes.includes(next))
          i += 1;
        continue;
      }
      if (ch === "`") {
        i = backtick(source, i, depth);
        continue;
      }
      if (ch === "$" && next === "(") {
        i = substitutionClose = substitution(source, i + 2, depth);
        continue;
      }
      if (context === "double") {
        if (ch === '"')
          return i;
        continue;
      }
      if (context === "heredoc")
        continue;
      if (ch === "'") {
        const ansiC = source[i - 1] === "$";
        let close = i + 1;
        for (; close < source.length && source[close] !== "'"; close++)
          if (ansiC && source[close] === "\\")
            close += 1;
        if (close >= source.length) {
          complete = false;
          return source.length;
        }
        i = close;
        continue;
      }
      if (ch === '"') {
        i = scan(source, i + 1, "double", depth, false);
        if (i >= source.length)
          complete = false;
        continue;
      }
      if ((ch === "<" || ch === ">") && next === "(") {
        i = substitutionClose = substitution(source, i + 2, depth);
        continue;
      }
      if (ch === "$" && next === "{") {
        braces += 1;
        i += 1;
        continue;
      }
      if (ch === "}" && braces > 0) {
        braces -= 1;
        continue;
      }
      if (ch === "<" && next === "<" && source[i + 2] !== "<") {
        if (parens > 0 || braces > 0)
          complete = false;
        const parsed = parseHeredocDelimiter(source, i + 2);
        if (parsed) {
          heredocs.push(parsed.heredoc);
          i = parsed.end;
        } else
          i += 1;
        continue;
      }
      if (ch === "<" && next === "<") {
        i += 2;
        continue;
      }
      if (ch === "\n" && heredocs.length > 0) {
        const consumed = consumeHeredocBodies(source, i + 1, heredocs.splice(0));
        if (!consumed.terminated)
          complete = false;
        for (const body of consumed.expanding)
          scan(body, 0, "heredoc", depth, false);
        i = consumed.end;
        continue;
      }
      if (ch === "#" && startsWord(source, i, start, substitutionClose)) {
        const lineEnd = source.indexOf("\n", i);
        i = (lineEnd < 0 ? source.length : lineEnd) - 1;
        continue;
      }
      if (ch === "(")
        parens += 1;
      else if (ch === ")") {
        if (parens > 0)
          parens -= 1;
        else if (closesAtParen) {
          if (heredocs.length > 0)
            complete = false;
          return i;
        }
      }
    }
    return source.length;
  }
  scan(text, 0, options.heredoc ? "heredoc" : "command", 0, false);
  return { bodies, complete };
}
function shellOperands(range) {
  return range.words.map((word) => ({
    text: wordValue(word, true),
    tildeExpands: word.tildeExpands
  }));
}
function wordValue(word, asPath = false) {
  let value = "";
  for (const part of word.parts) {
    value += asPath && part.kind === "keptEscape" ? part.text.replace(/[\s\S]/g, "\\$&") : part.text;
  }
  return value;
}
function tokenizeShellCommandWithRanges(command) {
  const segments = [];
  const pendingHeredocs = [];
  let tokens = [];
  let word = "";
  let words = [];
  let parts = [];
  let part;
  let quote;
  let quoteKind = "single";
  let escaped = false;
  let dollarQuote = false;
  let escapeKept = false;
  let unsupported = false;
  let atTokenStart = true;
  const openParens = [];
  let segmentStart = 0;
  let grouping = false;
  let input = false;
  let output = false;
  let redirectWords = [];
  let redirectPending = false;
  const closePart = () => {
    if (part)
      parts.push({
        kind: part.kind,
        // An ANSI-C part holds the quoted source; bash's text is decoded.
        text: part.kind === "ansiC" ? decodeAnsiC(part.text) : part.text
      });
    part = void 0;
  };
  const addToPart = (kind, text) => {
    if (part?.kind !== kind) {
      closePart();
      part = { kind, text: "" };
    }
    part.text += text;
  };
  const flushWord = () => {
    closePart();
    if (word || parts.length > 0) {
      if (word)
        tokens.push(word);
      const [first, ...rest] = parts;
      words.push({
        parts,
        tildeExpands: first?.kind === "unquoted" && first.text?.startsWith("~") === true && (rest.length === 0 || first.text.includes("/")),
        ...rest.length === 0 && first?.kind === "unquoted" && ["(", ")", "{", "}"].includes(first.text ?? "") && { syntax: true }
      });
      redirectWords.push(redirectPending);
      redirectPending = false;
    }
    word = "";
    parts = [];
    atTokenStart = true;
  };
  const flushSegment = (terminator, end = command.length - 1, exit = "end") => {
    flushWord();
    if (words.length > 0 || unsupported)
      segments.push({
        segment: {
          tokens,
          unsupported,
          ...terminator ? { terminator } : {}
        },
        start: segmentStart,
        end,
        exit,
        grouping,
        input,
        output,
        redirectWords,
        words
      });
    tokens = [];
    words = [];
    redirectWords = [];
    grouping = false;
    input = false;
    output = false;
    unsupported = false;
    atTokenStart = true;
    segmentStart = end + 1;
  };
  for (let i = 0; i < command.length; i++) {
    const ch = command[i] ?? "";
    const next = command[i + 1];
    if (quote === "single") {
      if (ch === "'") {
        quote = void 0;
        if (quoteKind === "ansiC")
          closePart();
      } else {
        word += ch;
        addToPart(quoteKind, ch);
        if (quoteKind === "ansiC" && ch === "\\" && next !== void 0) {
          word += next;
          addToPart(quoteKind, next);
          i++;
        }
      }
      continue;
    }
    if (quote === "double") {
      if (escaped) {
        word += ch;
        if ('$`"\\'.includes(ch))
          addToPart("escaped", ch);
        else if (ch !== "\n")
          addToPart(quoteKind, `\\${ch}`);
        escaped = false;
      } else if (ch === "\\")
        escaped = true;
      else if (ch === '"')
        quote = void 0;
      else {
        word += ch;
        addToPart(quoteKind, ch);
      }
      continue;
    }
    if (escaped) {
      word += ch;
      addToPart("escaped", ch);
      escaped = false;
      atTokenStart = false;
      continue;
    }
    if (ch === "\\" && next === "\n") {
      i += 1;
      continue;
    }
    if (ch === "\\") {
      if (/[\s\\'";$|&<>]/.test(next ?? "")) {
        escaped = true;
      } else {
        word += ch;
        if (next === void 0)
          addToPart("unquoted", ch);
        else
          escapeKept = true;
      }
      atTokenStart = false;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch === "'" ? "single" : "double";
      quoteKind = ch === "'" ? dollarQuote ? "ansiC" : "single" : dollarQuote ? "locale" : "double";
      addToPart(quoteKind, "");
      dollarQuote = false;
      atTokenStart = false;
      continue;
    }
    if (ch === "#" && atTokenStart) {
      while (i + 1 < command.length && command[i + 1] !== "\n")
        i++;
      continue;
    }
    if (isShellBlank(ch)) {
      flushWord();
      continue;
    }
    if (ch === ";" || ch === "\n" || ch === "|" || ch === "&") {
      flushWord();
      if (ch === "\n" && pendingHeredocs.length > 0) {
        const heredocs = pendingHeredocs.splice(0);
        flushSegment(void 0, i, "seq");
        const consumed = consumeHeredocBodies(command, i + 1, heredocs);
        const substitutions = consumed.expanding.flatMap((body) => shellSubstitutions(body, { heredoc: true }).bodies.flatMap((found) => found.depth === 1 ? [found.body] : []));
        for (const substitution of substitutions)
          segments.push(...tokenizeShellCommandWithRanges(substitution).map((entry) => ({
            ...entry,
            start: -1,
            end: -1
          })));
        i = consumed.end;
        segmentStart = i + 1;
        continue;
      }
      let terminator;
      let exit = "seq";
      const prev = command[i - 1];
      if (ch === "|" && next === "|") {
        i++;
        exit = "or";
      } else if (ch === "&" && next === "&") {
        i++;
        exit = "and";
      } else if (ch === "|") {
        unsupported = true;
        terminator = "pipe";
        exit = "pipe";
      } else if (ch === "&") {
        unsupported = true;
        exit = prev === ">" || prev === "<" || next === ">" ? "redirect" : prev === "|" ? "pipe" : "background";
      }
      flushSegment(terminator, i, exit);
      continue;
    }
    if (ch === "<" || ch === ">") {
      closePart();
      const [digits, ...more] = parts;
      if (more.length === 0 && digits?.kind === "unquoted" && /^\d+$/.test(digits.text ?? ""))
        redirectPending = true;
      flushWord();
      redirectPending = true;
      if (ch === "<")
        input = true;
      else
        output = true;
      if (ch === "<" && next === "<" && command[i - 1] !== "<" && command[i + 2] !== "<") {
        const parsed = parseHeredocDelimiter(command, i + 2);
        if (parsed) {
          pendingHeredocs.push(parsed.heredoc);
          i = parsed.end;
          redirectPending = false;
        }
      }
      unsupported = true;
      continue;
    }
    if ("(){}`".includes(ch))
      grouping = true;
    if ((ch === "(" || ch === ")") && !escapeKept) {
      const opensSubstitution = ch === "(" && part?.kind === "unquoted" && part.text.endsWith("$");
      const closesSubstitution = ch === ")" ? openParens.pop() === true : void 0;
      if (ch === "(")
        openParens.push(opensSubstitution || command[i - 1] === "<" || command[i - 1] === ">");
      if (!opensSubstitution) {
        flushWord();
        word = ch;
        addToPart("unquoted", ch);
        flushWord();
        if (closesSubstitution)
          atTokenStart = false;
        escapeKept = false;
        continue;
      }
    }
    word += ch;
    if (escapeKept)
      addToPart("keptEscape", ch);
    else if (ch === "$" && (next === "'" || next === '"'))
      dollarQuote = true;
    else
      addToPart("unquoted", ch);
    escapeKept = false;
    atTokenStart = false;
  }
  if (quote || escaped)
    unsupported = true;
  flushSegment(void 0, command.length - 1, "end");
  return segments;
}
function operandPath(token, cwd) {
  const cleaned = token.text;
  if (!cleaned || cleaned.startsWith("-"))
    return null;
  const operand = cleaned.startsWith("~") && token.tildeExpands ? normalizeHostToolPath(cleaned) : cleaned.startsWith("\\~") ? cleaned.slice(1) : cleaned;
  return absoluteOperand(operand, cwd);
}
function absoluteOperand(operand, cwd) {
  const native = shellDriveToNativePath(operand);
  if (native !== void 0)
    return native;
  return path2.isAbsolute(operand) ? operand : path2.resolve(cwd, operand);
}
var MOVE_CLUSTER_LETTERS = new Set("abdfilnprRsvx");
function attachedTargetDirectory(text) {
  if (text.startsWith("--")) {
    if (text === "--target-directory")
      return "";
    return text.startsWith("--target-directory=") ? text.slice("--target-directory=".length) : void 0;
  }
  if (!text.startsWith("-"))
    return;
  const cluster = /^-([^t]*)t(.*)$/.exec(text);
  if (!cluster)
    return;
  for (const letter of cluster[1] ?? "") {
    if (!MOVE_CLUSTER_LETTERS.has(letter))
      return;
  }
  return cluster[2] ?? "";
}
function targetDirectoryAt(args, index) {
  const attached = attachedTargetDirectory(args[index]?.text ?? "");
  if (attached === void 0)
    return;
  if (attached !== "")
    return {
      value: { text: attached, tildeExpands: false },
      consumesNext: false
    };
  const next = args[index + 1];
  return next ? { value: next, consumesNext: true } : void 0;
}
function moveOperands(args) {
  const operands = [];
  let destinationDir = null;
  let options = true;
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (!arg)
      continue;
    if (!options || !arg.text.startsWith("-")) {
      operands.push(arg);
      continue;
    }
    if (arg.text === "--") {
      options = false;
      continue;
    }
    const option = targetDirectoryAt(args, i);
    if (!option)
      continue;
    destinationDir = option.value;
    if (option.consumesNext)
      i += 1;
  }
  const last = operands[operands.length - 1] ?? null;
  return destinationDir ? { sources: operands, destination: null, destinationDir } : { sources: operands.slice(0, -1), destination: last, destinationDir };
}
var RSYNC_VALUE_LETTERS = new Set("eBTfM@");
var TAR_VALUE_LETTERS = new Set("bCfFgHIKLNTVX");
function extractDeletedPathsFromCommand(command, cwd) {
  const out = /* @__PURE__ */ new Set();
  const add = (token) => {
    const abs = operandPath(token, cwd);
    if (abs)
      out.add(abs);
  };
  const addMoveSources = (args) => {
    for (const src of moveOperands(args).sources)
      add(src);
  };
  for (const range of tokenizeShellCommandWithRanges(command)) {
    const tokens = shellOperands(range);
    if (tokens.length === 0)
      continue;
    const verb = path2.basename(tokens[0]?.text ?? "");
    const args = tokens.slice(1);
    if (verb === "git") {
      const endOptions = args.findIndex((arg) => arg.text === "--");
      if (endOptions >= 0) {
        for (const arg of args.slice(endOptions + 1))
          if (arg.text.startsWith("-"))
            arg.text = `./${arg.text}`;
      }
    }
    if (verb === "rm") {
      for (const a of args)
        if (!a.text.startsWith("-"))
          add(a);
    } else if (verb === "git" && args[0]?.text === "rm") {
      const rmArgs = args.slice(1);
      const dashDash = rmArgs.findIndex((arg) => arg.text === "--");
      const fileArgs = dashDash >= 0 ? rmArgs.slice(dashDash + 1) : rmArgs.filter((a) => !a.text.startsWith("-"));
      for (const a of fileArgs)
        add(a);
    } else if (verb === "git" && args[0]?.text === "mv") {
      addMoveSources(args.slice(1));
    } else if (verb === "mv") {
      addMoveSources(args);
    }
  }
  return Array.from(out);
}

// dist/clients/lsp/dependency-scope.js
function judgeDependencyScope(scope, changed, namesOf) {
  const names = scope.unresolvedNames;
  if (changed !== scope.self && (scope.importsPath(changed) || names !== void 0 && names.size > 0 && namesOf(changed).some((name) => names.has(name)) || scope.implicit?.(changed) === true))
    return "in";
  return scope.implicit !== void 0 && scope.complete ? "out" : "unknown";
}

// dist/clients/live-bus-emitter.js
import * as path3 from "node:path";
var BUS_EVENTS_LOG_FILE = path3.join(getGlobalPiLensLogDir(), "bus-events.log");
var writer = createNdjsonLogger({
  filePath: BUS_EVENTS_LOG_FILE,
  maxBytes: getMaxLogSizeMB() * 1024 * 1024
});
var eventRollupCounts = /* @__PURE__ */ new Map();
function bumpRollupCount(event, outcome) {
  const existing = eventRollupCounts.get(event) ?? {
    emitted: 0,
    skipped_stale_session: 0,
    emit_failed: 0
  };
  existing[outcome] += 1;
  eventRollupCounts.set(event, existing);
}
function logBusEvent(entry) {
  if (entry.outcome === "emitted" || entry.outcome === "skipped_stale_session" || entry.outcome === "emit_failed") {
    bumpRollupCount(entry.event, entry.outcome);
  }
  if (isTestMode()) {
    return;
  }
  writer.log({ ts: (/* @__PURE__ */ new Date()).toISOString(), ...entry });
}
var STALE_CTX_MESSAGE = "This extension ctx is stale after session replacement";
function recordStaleBusFailure(subject, error) {
  const reason = String(error);
  if (!reason.includes(STALE_CTX_MESSAGE))
    return;
  recordDegradation({ kind: "bus-stale", subject, reason });
}
function createLiveBusEmitter() {
  let emit;
  let getter;
  return {
    wire(next) {
      emit = next;
      getter = void 0;
    },
    wireGetter(next) {
      getter = next;
      emit = void 0;
    },
    resolve() {
      const target = getter?.() ?? emit;
      if (!target)
        return { outcome: "unwired", ctxSource: "unwired" };
      if (typeof target === "function") {
        return { outcome: "ready", emit: target, ctxSource: "global-fallback" };
      }
      const ctxSource = "own";
      if (probeCtxActive(target.ctx) === false) {
        return { outcome: "stale-session", ctxSource };
      }
      return { outcome: "ready", emit: target.emit, ctxSource };
    },
    reset() {
      emit = void 0;
      getter = void 0;
    }
  };
}
function resolveLiveBusEmitter(liveEmitter2, entry) {
  const resolution = liveEmitter2.resolve();
  if (resolution.outcome === "stale-session") {
    logBusEvent({
      ...entry(),
      outcome: "skipped_stale_session",
      level: "info",
      ctxSource: resolution.ctxSource
    });
  }
  return resolution;
}
function createBusPublisher(liveEmitter2, options) {
  let failureLogged = false;
  let unwiredLogged = false;
  let disabledLogged = false;
  return {
    publish(call) {
      const { event } = call;
      let normalized;
      const cwd = () => {
        normalized ??= normalizeFilePath(call.cwd);
        return normalized;
      };
      const extra = call.extra ?? {};
      if (call.enabled === false) {
        if (!disabledLogged) {
          disabledLogged = true;
          logBusEvent({
            event,
            outcome: "skipped_disabled",
            cwd: cwd(),
            ...extra
          });
        }
        return;
      }
      call.whenEnabled?.();
      const resolution = resolveLiveBusEmitter(liveEmitter2, () => ({
        event,
        cwd: cwd(),
        ...extra
      }));
      if (resolution.outcome === "stale-session")
        return;
      if (resolution.outcome === "unwired") {
        if (!unwiredLogged) {
          unwiredLogged = true;
          if (options.onUnwired)
            options.onUnwired(event);
          else {
            logBusEvent({
              event,
              outcome: "skipped_unwired",
              cwd: cwd(),
              ...extra
            });
          }
        }
        return;
      }
      try {
        const payload = call.build(cwd());
        resolution.emit(event, payload);
        failureLogged = false;
        logBusEvent({
          event,
          outcome: "emitted",
          cwd: cwd(),
          ...extra,
          ...call.emittedFields?.(payload)
        });
      } catch (err) {
        logBusEvent({
          event,
          outcome: "emit_failed",
          cwd: cwd(),
          ...extra,
          error: String(err),
          ctxSource: resolution.ctxSource
        });
        if (!failureLogged) {
          failureLogged = true;
          recordStaleBusFailure(event, err);
          call.dbg?.(`${options.module}: ${event} emit failed (further failures suppressed): ${err}`);
        }
      }
    },
    reset() {
      failureLogged = false;
      unwiredLogged = false;
      disabledLogged = false;
    }
  };
}

// dist/clients/recent-touches.js
var RECENT_TOUCHES_FRESHNESS_MS = 15 * 60 * 1e3;

// dist/clients/bus-publish.js
var liveEmitter = createLiveBusEmitter();
var publisher = createBusPublisher(liveEmitter, {
  module: "bus-publish"
});
var _envCache;
function isBusPublishEnabled() {
  if (_envCache === void 0) {
    _envCache = process.env.PI_LENS_BUS_PUBLISH !== "0";
  }
  return _envCache;
}

export {
  lateFindingKey,
  convertLspDiagnostics,
  PartialApplyRecordStore,
  clearAllSessions,
  lineContentHash,
  ReadGuard,
  extractDeletedPathsFromCommand,
  createLiveBusEmitter,
  createBusPublisher,
  isBusPublishEnabled,
  judgeDependencyScope
};
