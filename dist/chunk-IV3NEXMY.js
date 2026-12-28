import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  getLspCapableKinds
} from "./chunk-2TPMGH3W.js";
import {
  BlockerLedger,
  WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS,
  applyAuxiliarySuppressions,
  dropExcludedServers,
  enabledDefaultAuxiliaryServerIds,
  findAuxiliaryProfileForSource,
  gateCountedRecords,
  goPackageFilesToAnnounce,
  importTargetsToAnnounce,
  isOptInAuxiliaryServerId,
  recordLsp,
  retireWidgetCitedRows,
  shouldPreferPullOnlyDiagnostics,
  writeOrderToken
} from "./chunk-NLGGVIQV.js";
import {
  publishDiskChangeChunked
} from "./chunk-UUGR7GS5.js";
import {
  FILE_CHANGED,
  FILE_CREATED,
  FILE_DELETED,
  TSSERVER_REQUEST_COMMAND,
  applyWorkspaceEdit,
  attemptTsserverSyncDiagnostics,
  auxiliaryCoverageGap,
  auxiliaryPublicationEvidence,
  bindingStateLabel,
  buildScopeKey,
  canAskTsserver,
  captureAuxPublicationBacklog,
  captureRenameExpectedContent,
  classifyCascadeWaitTier,
  classifyServerWaitTier,
  composeBoundToCurrentDisk,
  createDiskBindingCache,
  createLSPClient,
  createWorkspaceDiagnosticsCacheContext,
  fetchTsserverProjectIdentity,
  getReverseDepsFromIndex,
  giveUpPendingLatePrimaryPair,
  hasDeliveredAnswer,
  hasPendingAuxiliaryCoverage,
  hashDiagnosticContent,
  isLspRequestTimeoutError,
  judgeSilence,
  killProcessTree,
  loadReverseDependencyIndexFromSnapshot,
  markPendingAuxiliaryCoverage,
  markPendingLatePrimaryCoverage,
  markPendingLatePrimaryServed,
  markUnpublishedScan,
  mergeWorkspaceTextEditsByPriority,
  napiFallbackCoveredSince,
  owedOpenIntent,
  peekLatePrimaryPairsToSettle,
  pendingPairGivenUpReason,
  primaryUnavailableCause,
  publicationLeavesErrorsOpen,
  raceToCompletion,
  recordLspMutation,
  resolvePrimaryServerForWaitPolicy,
  resolveTouchVerdict,
  summarizeWorkspaceEdit,
  touchCoverageGap,
  touchPrimaryAnswered,
  validateWorkspaceEdit,
  warmAnswerBinding,
  watchedTypeForOpen
} from "./chunk-QNKZUI6D.js";
import {
  PartialApplyRecordStore,
  ReadGuard,
  convertLspDiagnostics,
  lateFindingKey
} from "./chunk-ESIBBOZR.js";
import {
  sanitizeCorrelationId
} from "./chunk-JGDJ47YJ.js";
import {
  noteWorkspaceFileCreated,
  noteWorkspaceFilesChangedOnDisk,
  watchedEventSentAt,
  workspaceFileCreatedAtFor
} from "./chunk-WDFOTZ7B.js";
import {
  acquireWorkspaceSweepHold,
  configureLspServiceLifecycle,
  getOwnedLspService,
  peekOwnedLspService,
  resetOwnedLspService
} from "./chunk-UP57LFEG.js";
import {
  RUNTIME_CONFIG,
  exceedsLspSyncLimits
} from "./chunk-JLRXH3UO.js";
import {
  mapWithConcurrency
} from "./chunk-XQJZKKTZ.js";
import {
  emitBounded
} from "./chunk-X7XOY2JS.js";
import {
  analysisRootWriteCandidates,
  canWriteAnalysisRoot,
  resolveAnalysisRoot,
  resolveAnalysisRootPath
} from "./chunk-NQELZLCJ.js";
import {
  declinesLooseFileRoot,
  declinesProjectlessRoot,
  disabledPrimaries,
  enforceLspRootCeiling,
  getServerById,
  getServerInitOverride,
  getServersForFileWithConfig,
  getSessionRootsForTelemetry,
  getStrategy,
  hasProjectBoundaryMarker,
  isAuxiliary,
  isDirectLspCommandTemporarilyUnavailable,
  isOutsideAllSessionRoots,
  isServerDisabled,
  isTsgoLaunchVariant,
  languagePolicyForLspFile,
  logRecycle,
  measuredQuietWindowMs,
  refuseUntrustedLspExecution,
  resetClassicTsRepairGuard,
  resetLspLaunchAvailabilityGeneration,
  resolveLspServerCwd,
  serverTraits,
  withLspProjectCodePermission
} from "./chunk-BI6BTWWV.js";
import {
  EXTENSION_TO_LSP_ID,
  LANGUAGES,
  lspLanguageId,
  resolveFilenameLanguage
} from "./chunk-ZIJNEU7C.js";
import {
  diagnosticsIpcPathForCwd,
  requestWarmCodeActions,
  requestWarmDiagnostics
} from "./chunk-E3CVQW7M.js";
import {
  beginScope,
  nextOrderTurn,
  retireScope,
  scopeCell,
  scopeOfLineage,
  scopeOfSession,
  sessionCell
} from "./chunk-KA3X5C2X.js";
import {
  logSessionStart
} from "./chunk-CME6VUSD.js";
import {
  findLocalBinUpwards,
  isProjectLocalBinPath
} from "./chunk-INOLZ7JJ.js";
import {
  createSingleFlight
} from "./chunk-VFGMVQL4.js";
import {
  getProjectDataDir,
  getProjectIgnoreMatcher,
  isEphemeralCheckoutRoot,
  isExcludedDirName
} from "./chunk-LXWVPSRW.js";
import {
  PathKeyedMap,
  assertInstallAllowed,
  bounded,
  combineAbortSignals,
  compareOrdinal,
  getAmbientAbortSignal,
  getProjectTrustState,
  isLspSpawnAllowedByTrust,
  projectTrustDenialReason,
  readAdoptedProjectTrust,
  readBoundedFileAsync,
  readInstanceRegistry,
  readProjectJson,
  realIsPidAlive,
  sampleProcessTreeCpuPercent,
  selectLivePeerInstances,
  testGateRole,
  untilAborted,
  withDeadline,
  withGenerationLockSync
} from "./chunk-532IIGQB.js";
import {
  CONTENT_HASH_MAX_BYTES,
  HOOK_WALL_BUDGET_MS,
  hashContentBytes,
  incrementDegradationCount,
  recordDegradation,
  recordDegradationOnce,
  stampContentBytes
} from "./chunk-2K3MBIZS.js";
import {
  SPECIAL_FILENAMES,
  getLanguageId,
  isFileKind,
  isJstsFactFile
} from "./chunk-MODSN5ZX.js";
import {
  beginTurnContext,
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getMaxLogSizeMB,
  getProcessSingleton,
  getTurnId,
  logLatency,
  phaseFinished,
  phaseStarted,
  setTurnContextSession
} from "./chunk-NNAUY4RR.js";
import {
  MAX_TIMER_DELAY_MS,
  isLspInstallDisabled,
  isTestMode,
  nonNegativeIntEnv,
  positiveIntEnv,
  timerDelay
} from "./chunk-IUOGRQO4.js";
import {
  basenameForShape,
  isAtOrAboveHomeDir,
  isUnderDir,
  isWithinForm,
  normalizeEphemeralMapKey,
  normalizeLoggedPath,
  normalizeMapKey,
  pathToUri,
  pathsEqual,
  realpathOrResolve,
  rootsOverlap,
  toPosix,
  toProjectRelativePath,
  uriToPath,
  walkUpDirs
} from "./chunk-VKQI3QBW.js";
import {
  BoundedFifoMap,
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

// dist/clients/cascade-types.js
var CASCADE_DIAGNOSTICS_TTL_MS = 24e4;

// dist/clients/lsp/index.js
import * as nodeFs3 from "node:fs";
import fs4 from "node:fs/promises";
import path9 from "node:path";
import { URL } from "node:url";

// dist/clients/deferred-lsp-work.js
var deferredController;
var deferredWork;
function abortDeferredLspWork(reason) {
  const controller = deferredController;
  deferredController = void 0;
  deferredWork = void 0;
  controller?.abort(new Error(reason));
}
function armDeferredLspWork() {
  if (isDeferredLspWorkArmed())
    return void 0;
  const controller = new AbortController();
  deferredController = controller;
  deferredWork = void 0;
  return controller.signal;
}
function registerDeferredLspWork(signal, work) {
  if (deferredController?.signal !== signal)
    return;
  deferredWork = work;
  void work.finally(() => {
    if (deferredController?.signal !== signal)
      return;
    deferredController = void 0;
    deferredWork = void 0;
  });
}
function isDeferredLspWorkArmed() {
  return deferredController?.signal.aborted === false;
}

// dist/clients/lsp/document-drift.js
import nodeFs from "node:fs";
function fingerprintDocumentContent(content) {
  if (content.length <= 96)
    return `${content.length}:${content}`;
  return `${content.length}:${hashContentBytes(Buffer.from(content, "utf8"))}`;
}
var SKIPPED = {
  checked: 0,
  candidates: 0,
  resynced: 0,
  failed: 0,
  unchanged: 0,
  deferred: 0,
  vanished: 0,
  unheld: 0,
  tracked: 0,
  queued: /* @__PURE__ */ new Map()
};
var DRIFT_CHECK_BATCH = 64;
var DRIFT_RESYNC_BATCH = 4;
var DRIFT_TRACK_CAP = 512;
var DEFAULT_DRIFT_CHECK_INTERVAL_MS = 1e4;
var SWEEP_KEY = "open-document-drift";
function driftCheckIntervalMs() {
  return nonNegativeIntEnv("PI_LENS_LSP_DRIFT_CHECK_MS", DEFAULT_DRIFT_CHECK_INTERVAL_MS);
}
var DocumentDriftTracker = class {
  /** Insertion-ordered; the sweep cursor walks it round-robin. */
  synced = /* @__PURE__ */ new Map();
  /** Whether this tracker may drop a record while its document is still held. */
  holds;
  onCapOverflow;
  /**
   * Set by the first cap crossing of the session, so the overflow record is
   * emitted at most once per session. {@link clear} re-arms it at the session
   * boundary: a later crossing is the same session's answer, and a per-crossing
   * row would grow with every sweep rather than with the session.
   */
  capOverflowRecorded = false;
  /**
   * The last walk found no record it may evict, so the next insert into an
   * over-cap set has nothing new to learn. Cleared by {@link clear}, by a pass
   * that dropped an unheld record (see {@link evictPastCap}), and once
   * {@link DRIFT_TRACK_CAP} inserts have gone by without a walk, so a
   * population that grew while nobody looked is re-examined.
   */
  noEvictableRecord = false;
  /** Inserts that skipped the walk since the last one. */
  skipsSinceWalk = 0;
  /**
   * Git/external recovery targets waiting for the same paced resync budget,
   * each with whether its push is a save (#3828 r3). The save lives and dies
   * with the queue entry, so a deferred target keeps it and a sent one drops it.
   */
  pendingResync = /* @__PURE__ */ new Map();
  lastSweepAt = 0;
  cursor = 0;
  /**
   * At most one pass at a time (#1753's primitive). Callers fire `sweep`
   * without awaiting it from hot paths, so an overlapping call must JOIN the
   * running pass rather than double the stat load. One key: the pass is
   * workspace-wide, not per file. No `generation` hook — `clear()` is called
   * from the service reset, and a pass that settles afterwards writes into a
   * map the reset already emptied, so there is no successor for it to evict.
   */
  flight = createSingleFlight();
  constructor(options = {}) {
    this.holds = options.holdsDocument;
    this.onCapOverflow = options.onCapOverflow;
  }
  get size() {
    return this.synced.size;
  }
  peek(filePath) {
    return this.synced.get(normalizeMapKey(filePath));
  }
  /**
   * Queue known-open targets for the next ordinary paced drift pass.
   * `saved` (#3828 r3): the caller wrote these bytes to disk, so the push is a
   * save (#3405). A later enqueue without it keeps a save still queued.
   */
  enqueueResync(filePaths, options = {}) {
    for (const filePath of filePaths) {
      const key = normalizeMapKey(filePath);
      this.pendingResync.set(key, this.pendingResync.get(key) === true || options.saved === true);
    }
  }
  get pendingResyncCount() {
    return this.pendingResync.size;
  }
  /**
   * Record content that landed on EVERY server holding this document.
   *
   * The caller owns that coverage judgement — see
   * `LSPService.recordFullyCoveredSync`. `now` is the moment the sync STARTED,
   * not the moment its write landed; see {@link SyncedDocumentRecord.syncedAt}.
   */
  recordSynced(filePath, content, now = Date.now(), fingerprint = fingerprintDocumentContent(content)) {
    const key = normalizeMapKey(filePath);
    this.synced.delete(key);
    this.synced.set(key, {
      size: Buffer.byteLength(content, "utf8"),
      fingerprint,
      syncedAt: now
    });
    this.evictPastCap();
  }
  /**
   * Drop the oldest record that no live server holds, and never one it does.
   *
   * #4503: the cap used to evict by insertion order alone. A workspace sweep
   * stamps one record per project file in a single burst and leaves every one
   * of those documents open, so the 513th file's stamp silently unbound the
   * 1st: the server still held it, but no record was left to compare disk
   * against, and an untracked edit to it could never heal.
   *
   * So the walk skips every record whose document is held and evicts the first
   * one that is not. When every record is held, nothing is evicted: the set
   * stands above the cap, bounded by the held-document count rather than by an
   * arbitrary number. Nothing is stranded by that: a record the sweep proves
   * unheld is dropped by the pass itself, and the next insert after a release
   * can evict instead of skip.
   *
   * The walk costs one predicate call per tracked record — the predicate is a
   * live-client map lookup — so it runs only when it can pay off:
   * {@link noEvictableRecord} remembers a walk that found nobody to evict, and
   * the inserts that follow skip it. That memo is sound because every record
   * arrives for a document that just landed on a live server
   * ({@link recordSynced} is only called under full coverage), and the one
   * thing that makes a tracked record evictable again is a server closing the
   * document, which the pass below discovers and drops. A document may close
   * and go unnoticed between passes, so the memo re-arms after
   * {@link DRIFT_TRACK_CAP} skipped inserts: the set then stands at most one
   * cap above the held-document count the last walk saw (not the current
   * one, which may since have dropped) instead of following churn upward.
   */
  evictPastCap() {
    if (this.synced.size <= DRIFT_TRACK_CAP)
      return;
    if (this.noEvictableRecord) {
      this.skipsSinceWalk += 1;
      if (this.skipsSinceWalk < DRIFT_TRACK_CAP)
        return;
    }
    this.skipsSinceWalk = 0;
    this.noEvictableRecord = false;
    let victim;
    for (const key of this.synced.keys()) {
      if (this.isHeld(key))
        continue;
      victim = key;
      break;
    }
    if (victim !== void 0) {
      this.synced.delete(victim);
      return;
    }
    this.noEvictableRecord = true;
    if (this.capOverflowRecorded)
      return;
    this.capOverflowRecorded = true;
    this.onCapOverflow?.({
      tracked: this.synced.size,
      cap: DRIFT_TRACK_CAP
    });
  }
  isHeld(key) {
    return this.holds?.(key) === true;
  }
  forget(filePath) {
    this.synced.delete(normalizeMapKey(filePath));
  }
  /** Drop every record. Used on shutdown/session reset, where the server's view dies with it. */
  clear() {
    this.synced.clear();
    this.pendingResync.clear();
    this.cursor = 0;
    this.lastSweepAt = 0;
    this.capOverflowRecorded = false;
    this.noEvictableRecord = false;
    this.skipsSinceWalk = 0;
    this.flight.clear();
  }
  /**
   * Stat one batch of tracked documents and resync the ones whose disk state
   * no longer matches what the server holds.
   *
   * Rate-limited and single-flight: callers fire this from hot paths without
   * awaiting it, so an overlapping call must join the running pass rather than
   * double the stat load.
   */
  async sweep(deps, options = {}) {
    const now = deps.now ?? Date.now;
    if (!this.flight.has(SWEEP_KEY)) {
      const intervalMs = driftCheckIntervalMs();
      if (!options.force) {
        if (intervalMs === 0)
          return SKIPPED;
        if (now() - this.lastSweepAt < intervalMs)
          return SKIPPED;
      }
      if (this.synced.size === 0 && this.pendingResync.size === 0) {
        this.lastSweepAt = now();
        return SKIPPED;
      }
    }
    const full = options.full === true;
    if (full && this.flight.has(SWEEP_KEY))
      await this.flight.run(SWEEP_KEY, () => this.runSweep(deps, now));
    return this.flight.run(SWEEP_KEY, () => this.runSweep(deps, now, full));
  }
  async runSweep(deps, now, full = false) {
    this.lastSweepAt = now();
    const stat = deps.stat ?? defaultStat;
    const read = deps.read ?? defaultRead;
    const holds = deps.holdsDocument ?? this.holds;
    const keys = [...this.synced.keys()];
    const tracked = keys.length;
    if (this.cursor >= tracked)
      this.cursor = 0;
    const checkBatch = full ? tracked : DRIFT_CHECK_BATCH;
    const resyncBatch = full ? Number.POSITIVE_INFINITY : DRIFT_RESYNC_BATCH;
    const window = [];
    for (let i = 0; i < Math.min(checkBatch, tracked); i++) {
      window.push(keys[(this.cursor + i) % tracked]);
    }
    this.cursor = tracked === 0 ? 0 : (this.cursor + window.length) % tracked;
    let unheld = 0;
    const batch = [];
    for (const key of window) {
      const record2 = this.synced.get(key);
      if (!record2)
        continue;
      if (holds && !holds(key)) {
        this.synced.delete(key);
        unheld += 1;
        this.noEvictableRecord = false;
        this.skipsSinceWalk = 0;
        deps.onDrift?.({
          filePath: key,
          driftAgeMs: Math.max(0, now() - record2.syncedAt),
          disposition: "unheld",
          syncedSize: record2.size,
          diskSize: -1
        });
        continue;
      }
      batch.push(key);
    }
    const stats = await Promise.all(batch.map(async (key) => {
      const seen = this.synced.get(key);
      try {
        return { key, seen, stat: await stat(key) };
      } catch {
        return { key, seen, stat: void 0 };
      }
    }));
    let candidates = 0;
    let vanished = 0;
    const drifted = [];
    for (const entry of stats) {
      const record2 = entry.seen;
      if (!record2 || this.synced.get(entry.key) !== record2)
        continue;
      if (!entry.stat) {
        this.synced.delete(entry.key);
        vanished += 1;
        deps.onDrift?.({
          filePath: entry.key,
          driftAgeMs: Math.max(0, now() - record2.syncedAt),
          disposition: "vanished",
          syncedSize: record2.size,
          diskSize: -1
        });
        continue;
      }
      const sizeMoved = entry.stat.size !== record2.size;
      const mtimeMoved = Math.floor(entry.stat.mtimeMs) > record2.syncedAt;
      if (!sizeMoved && !mtimeMoved)
        continue;
      candidates += 1;
      drifted.push({
        key: entry.key,
        record: record2,
        mtimeMs: entry.stat.mtimeMs
      });
    }
    const queued = [...this.pendingResync.keys()];
    const queuedDispositions = /* @__PURE__ */ new Map();
    for (const key of queued) {
      if (holds && !holds(key)) {
        this.pendingResync.delete(key);
        unheld += 1;
        queuedDispositions.set(key, "unheld");
        continue;
      }
    }
    let resynced = 0;
    let failed = 0;
    let unchanged = 0;
    let deferred = 0;
    const resyncedKeys = /* @__PURE__ */ new Set();
    const changedOnDisk = [];
    for (const key of queued) {
      if (!this.pendingResync.has(key))
        continue;
      if (resynced >= resyncBatch) {
        deferred += 1;
        queuedDispositions.set(key, "deferred");
        deps.onDrift?.({
          filePath: key,
          driftAgeMs: 0,
          disposition: "deferred",
          syncedSize: this.synced.get(key)?.size ?? 0,
          diskSize: -1
        });
        continue;
      }
      let content;
      const readStamp = performance.now();
      try {
        content = await read(key);
      } catch {
        this.pendingResync.delete(key);
        vanished += 1;
        queuedDispositions.set(key, "vanished");
        continue;
      }
      let landed = false;
      try {
        landed = await deps.resync(key, content, 0, readStamp, this.pendingResync.get(key));
      } catch {
        landed = false;
      }
      if (!landed) {
        failed += 1;
        queuedDispositions.set(key, "failed");
        deps.onDrift?.({
          filePath: key,
          driftAgeMs: 0,
          disposition: "failed",
          syncedSize: this.synced.get(key)?.size ?? 0,
          diskSize: Buffer.byteLength(content, "utf8")
        });
        continue;
      }
      this.pendingResync.delete(key);
      resynced += 1;
      resyncedKeys.add(key);
      queuedDispositions.set(key, "resynced");
      deps.onDrift?.({
        filePath: key,
        driftAgeMs: 0,
        disposition: "resynced",
        syncedSize: this.synced.get(key)?.size ?? 0,
        diskSize: Buffer.byteLength(content, "utf8")
      });
    }
    for (const { key, record: record2, mtimeMs } of drifted) {
      if (resyncedKeys.has(key))
        continue;
      const driftAgeMs = Math.max(0, now() - record2.syncedAt);
      if (resynced >= resyncBatch) {
        deferred += 1;
        deps.onDrift?.({
          filePath: key,
          driftAgeMs,
          disposition: "deferred",
          syncedSize: record2.size,
          diskSize: -1
        });
        continue;
      }
      let content;
      const readStamp = performance.now();
      try {
        content = await read(key);
      } catch {
        if (this.synced.get(key) !== record2)
          continue;
        this.synced.delete(key);
        vanished += 1;
        continue;
      }
      if (fingerprintDocumentContent(content) === record2.fingerprint) {
        unchanged += 1;
        this.recordSynced(key, content, settledStamp(now(), mtimeMs));
        deps.onDrift?.({
          filePath: key,
          driftAgeMs,
          disposition: "unchanged",
          syncedSize: record2.size,
          diskSize: Buffer.byteLength(content, "utf8")
        });
        continue;
      }
      const diskSize = Buffer.byteLength(content, "utf8");
      let landed = false;
      try {
        landed = await deps.resync(key, content, driftAgeMs, readStamp, true);
      } catch {
        landed = false;
      }
      if (!landed) {
        failed += 1;
        deps.onDrift?.({
          filePath: key,
          driftAgeMs,
          disposition: "failed",
          syncedSize: record2.size,
          diskSize
        });
        continue;
      }
      changedOnDisk.push(key);
      resynced += 1;
      this.recordSynced(key, content, settledStamp(now(), mtimeMs));
      deps.onDrift?.({
        filePath: key,
        driftAgeMs,
        disposition: "resynced",
        syncedSize: record2.size,
        diskSize
      });
    }
    if (changedOnDisk.length > 0)
      await deps.onChangedOnDisk?.(changedOnDisk);
    return {
      checked: batch.length,
      candidates,
      resynced,
      failed,
      unchanged,
      deferred,
      vanished,
      unheld,
      tracked,
      queued: queuedDispositions
    };
  }
};
function settledStamp(now, observedMtimeMs) {
  return Math.max(now, Math.ceil(observedMtimeMs));
}
async function defaultStat(filePath) {
  const st = await nodeFs.promises.stat(filePath);
  return { size: st.size, mtimeMs: st.mtimeMs };
}
async function defaultRead(filePath) {
  return nodeFs.promises.readFile(filePath, "utf-8");
}

// dist/clients/lsp/language.js
import path from "node:path";
var LANGUAGE_EXTENSIONS = EXTENSION_TO_LSP_ID;
var BASENAME_LANGUAGE_PATTERNS = (() => {
  const lspCapableKinds = new Set(getLspCapableKinds());
  return SPECIAL_FILENAMES.filter(({ kind }) => lspCapableKinds.has(kind)).map(({ pattern, kind }) => ({
    pattern,
    languageId: getLanguageId(kind)
  }));
})();
function getBasenameLanguageId(base) {
  return BASENAME_LANGUAGE_PATTERNS.find(({ pattern }) => pattern.test(base))?.languageId;
}
function getLanguageId2(filePath) {
  const declared = resolveFilenameLanguage(filePath);
  if (declared)
    return lspLanguageId(declared);
  const ext = path.extname(filePath).toLowerCase();
  if (ext && LANGUAGE_EXTENSIONS[ext]) {
    return LANGUAGE_EXTENSIONS[ext];
  }
  const base = basenameForShape(filePath);
  return LANGUAGE_EXTENSIONS[base] ?? LANGUAGE_EXTENSIONS[base.toLowerCase()] ?? getBasenameLanguageId(base);
}

// dist/clients/lsp/language-id.js
function lspLanguageIdForFile(filePath) {
  const match = languagePolicyForLspFile(filePath);
  const entry = match === void 0 ? void 0 : LANGUAGES.find((language) => language.id === match.policy.parsed.language);
  if (entry)
    return lspLanguageId(entry);
  return getLanguageId2(filePath) ?? "plaintext";
}

// dist/clients/lsp/server-config-files.js
import { basename } from "node:path";
var CONFIG_FILE_SERVERS = /* @__PURE__ */ new Map([
  ["pyrightconfig.json", ["python"]],
  ["pyproject.toml", ["python"]],
  ["Cargo.toml", ["rust"]],
  ["go.mod", ["go"]],
  ["go.work", ["go"]]
]);
var SERVER_CONFIG_FILE_NAMES = [
  ...CONFIG_FILE_SERVERS.keys()
];
var BELOW_ROOT_CONFIG_FILE_NAMES = /* @__PURE__ */ new Set([
  "Cargo.toml",
  "go.mod"
]);
function serverIdsForConfigFile(filePath) {
  return CONFIG_FILE_SERVERS.get(basename(filePath));
}

// dist/clients/lsp/grouping.js
function aggregateServersForFile(filePath) {
  return getServersForFileWithConfig(filePath).flatMap((s) => isOptInAuxiliaryServerId(s.id) ? [] : [s]);
}
function unaskedServerIds(filePath, excluded, skippedByCheck) {
  return new Set([
    ...[...excluded ?? []].filter(isOptInAuxiliaryServerId),
    ...[...skippedByCheck].filter((id) => !excluded?.has(id) && !isOptInAuxiliaryServerId(id))
  ].filter((id) => !isServerDisabled(id, filePath)));
}
function groupFilesByPrimaryServer(files) {
  const byServer = /* @__PURE__ */ new Map();
  for (const filePath of files) {
    const servers = aggregateServersForFile(filePath);
    const primary = servers[0]?.id ?? "none";
    const group = byServer.get(primary);
    const fallbackFamilyHeads = /* @__PURE__ */ new Map();
    const familyHeads = servers.map((server) => {
      const head = server.fallbackFor ? fallbackFamilyHeads.get(server.fallbackFor) ?? server.fallbackFor : server.id;
      fallbackFamilyHeads.set(server.id, head);
      return head;
    });
    const multiServer = new Set(familyHeads).size > 1;
    if (group) {
      group.files.push(filePath);
      if (multiServer)
        group.multiServer = true;
    } else {
      byServer.set(primary, { files: [filePath], multiServer });
    }
  }
  return [...byServer.values()];
}
async function runPerServerGroups(groups, concurrency, processGroup, signal) {
  let nextGroup = 0;
  const workers = Math.min(Math.max(1, concurrency), groups.length);
  await Promise.all(Array.from({ length: workers }, async () => {
    while (!signal?.aborted) {
      const gi = nextGroup;
      nextGroup += 1;
      if (gi >= groups.length)
        break;
      await processGroup(groups[gi]);
    }
    return true;
  }));
}

// dist/clients/lsp/client-registry.js
import path2 from "node:path";

// dist/clients/lsp/spawn-history.js
var MAX_SERVER_HISTORIES = 64;
var successfulSpawnDurationMs = new BoundedFifoMap(MAX_SERVER_HISTORIES);
function recordSuccessfulLspSpawn(serverId, durationMs) {
  if (!Number.isFinite(durationMs) || durationMs < 0)
    return;
  successfulSpawnDurationMs.delete(serverId);
  successfulSpawnDurationMs.set(serverId, durationMs);
}
function getSuccessfulLspSpawnDurationMs(serverId) {
  return successfulSpawnDurationMs.get(serverId);
}

// dist/clients/lsp/client-registry.js
var ADOPTED_ROOT_CAP = 2;
var ADOPTED_ROOT_IDLE_EVICT_MS = 6e4;
function deepMergeObjects(base, override) {
  const result = { ...base };
  for (const [key, val] of Object.entries(override)) {
    if (val !== null && typeof val === "object" && !Array.isArray(val) && result[key] !== null && typeof result[key] === "object" && !Array.isArray(result[key])) {
      result[key] = deepMergeObjects(result[key], val);
    } else {
      result[key] = val;
    }
  }
  return result;
}
function parseClientKey(key) {
  const separator = key.indexOf(":");
  return separator < 0 ? { serverId: key, root: "" } : { serverId: key.slice(0, separator), root: key.slice(separator + 1) };
}
function mergeInitializationOptions(base, override) {
  if (!override)
    return base;
  if (!base)
    return override;
  return deepMergeObjects(base, override);
}
function mergeClassicInitialization(user, launched) {
  const merged = mergeInitializationOptions(user, launched);
  const userPlugins = user?.plugins;
  const launchedPlugins = launched?.plugins;
  if (merged && Array.isArray(userPlugins) && Array.isArray(launchedPlugins)) {
    const named = new Set(launchedPlugins.map((plugin) => plugin.name));
    merged.plugins = [
      ...userPlugins.filter((plugin) => !named.has(plugin?.name)),
      ...launchedPlugins
    ];
  }
  return merged;
}
var BROKEN_BASE_COOLDOWN_MS = 15e3;
var BROKEN_MAX_COOLDOWN_MS = 5 * 6e4;
var BROKEN_PERMANENT_AFTER = 5;
function slowStartRetryNotice(remainingMs) {
  const seconds = Math.max(0, Math.ceil(remainingMs / 1e3));
  return `slow to start, next try in ${seconds} s`;
}
var RUNTIME_EXIT_UPTIME_THRESHOLD_MS = 6e4;
var RUNTIME_EXIT_WINDOW_MS = 15 * 6e4;
var RUNTIME_EXIT_WINDOW_TRIP_COUNT = BROKEN_PERMANENT_AFTER;
var RUNTIME_EXIT_WINDOW_UPTIME_CEILING_MS = 10 * 6e4;
var OPTIONAL_LSP_RETRY_COOLDOWN_MS = 5 * 6e4;
var OPTIONAL_LSP_SERVER_IDS = /* @__PURE__ */ new Set();
var DEFAULT_LSP_CLIENT_CEILING = 24;
var DEFAULT_LSP_OPEN_DOCUMENT_CAP = 256;
var DEFAULT_IDLE_EVICT_MS = 20 * 6e4;
var DEFAULT_EPHEMERAL_IDLE_EVICT_MS = 6e4;
function getLspIdleEvictMs() {
  return positiveIntEnv("PI_LENS_LSP_IDLE_EVICT_MS", positiveIntEnv("PI_LENS_TS_IDLE_EVICT_MS", DEFAULT_IDLE_EVICT_MS, MAX_TIMER_DELAY_MS), MAX_TIMER_DELAY_MS);
}
function getEphemeralLspIdleEvictMs() {
  return positiveIntEnv("PI_LENS_EPHEMERAL_LSP_IDLE_EVICT_MS", DEFAULT_EPHEMERAL_IDLE_EVICT_MS, MAX_TIMER_DELAY_MS);
}
function getLspIdleEvictMsForRoot(root) {
  return isEphemeralCheckoutRoot(root) ? getEphemeralLspIdleEvictMs() : getLspIdleEvictMs();
}
function getLspClientCeiling() {
  return positiveIntEnv("PI_LENS_LSP_CLIENT_CEILING", DEFAULT_LSP_CLIENT_CEILING);
}
function getLspOpenDocumentCap() {
  return positiveIntEnv("PI_LENS_LSP_OPEN_DOCUMENT_CAP", DEFAULT_LSP_OPEN_DOCUMENT_CAP);
}
var ClientRegistry = class {
  /** Live clients, key "serverId:normalizedRoot". Shared with `LSPState.clients`. */
  clients = /* @__PURE__ */ new Map();
  /** Servers that failed to initialize, with their retry-at timestamp. */
  broken = /* @__PURE__ */ new Map();
  /** One spawn promise per key: prevents duplicate spawns. */
  inFlight = /* @__PURE__ */ new Map();
  /** Epoch ms of each key's last successful spawn. */
  clientSpawnedAt = /* @__PURE__ */ new Map();
  /**
   * Epoch ms each live client's LAUNCH began, before its process read the
   * tree (#4532 round 5, review F6). The install look compares an install
   * against this: `clientSpawnedAt` is stamped after the initialize handshake,
   * so an install that landed while the server was starting read as older
   * than the client and became the baseline. Kept apart from
   * `clientSpawnedAt` because the #1127 breaker measures post-init uptime from
   * that one. Same key and lifetime: written beside it, retired with it.
   */
  clientLaunchStartedAt = /* @__PURE__ */ new Map();
  hooks;
  sessionCwd;
  workspaceProbeLogged = /* @__PURE__ */ new Set();
  /** Foreign roots are recorded once per normalized root for this service/session. */
  warmStartLogged = /* @__PURE__ */ new Set();
  optionalFailureLogged = /* @__PURE__ */ new Set();
  /** Server/root pairs that already emitted unavailable for the current occurrence. */
  unavailableLogged = /* @__PURE__ */ new Set();
  optionalDisabled = /* @__PURE__ */ new Set();
  /**
   * #1934 review F1: what the last COMPLETED `spawnClient` call for a
   * (server, root) key decided, written by that call at every point it
   * returns without a client. This is a direct signal, deliberately NOT an
   * inference from breaker state: the "binary unavailable while installs are
   * disabled" branch sets a cooldown yet is a POLICY decline by its own
   * comment, so reading the cooldown mislabels it as a server failure.
   *
   * Not a latch, and nothing re-arms it at `session_start`. Every read sits
   * in the same microtask as the `await` of the spawn promise that just
   * wrote it, so a stale entry is unreachable: a read is always preceded by
   * its own attempt's write. Cardinality matches `state.clients` — one entry
   * per (server, root) — and a successful spawn deletes its entry.
   */
  lastSpawnVerdict = /* @__PURE__ */ new Map();
  /**
   * Consecutive NON-timeout spawn/initialize failures (crash, missing binary,
   * refused/failed initialize). These are the only start strikes that latch
   * `permanentlyBroken` at {@link BROKEN_PERMANENT_AFTER}. A slow-start timeout
   * leaves this map untouched: it neither adds a strike nor clears the streak.
   */
  failureCounts = /* @__PURE__ */ new Map();
  /** Consecutive failed/timed-out starts feeding the growing, capped pause. */
  startAttemptCounts = /* @__PURE__ */ new Map();
  /** Keys whose latest start outcome was an initialize timeout (slow start). */
  slowStartKeys = /* @__PURE__ */ new Set();
  /**
   * #1127: consecutive EARLY post-init runtime exits — a client that closed
   * unexpectedly (not via our own `shutdown()`) with an uptime under
   * {@link RUNTIME_EXIT_UPTIME_THRESHOLD_MS}. Tracked separately from
   * {@link failureCounts} because a successful spawn/initialize clears that
   * map (correct for the spawn/init failure class it was built for — see
   * `spawnClient`'s success path) but is exactly the event a crash-loop
   * server keeps producing right before it dies again; reusing the same map
   * would make every respawn erase the streak the moment it re-spawned,
   * which is the #1127 bug. This counter shares the SAME cooldown formula,
   * the SAME `state.broken`/`permanentlyBroken` maps, and the SAME
   * give-up-after-N-failures threshold as the spawn/init breaker — it is a
   * parallel counter feeding one circuit, not a second mechanism.
   */
  runtimeExitCounts = /* @__PURE__ */ new Map();
  /**
   * #1142: rolling window of recent non-intentional death timestamps
   * (`exitedAt`) per "serverId:root" key (the SAME identity as
   * {@link runtimeExitCounts} and {@link LSPState.broken} — defect shape 1) —
   * the SECOND, independent breaker trip condition that COMPOSES with the
   * {@link runtimeExitCounts} fast path. That counter only sees CONSECUTIVE
   * exits under the 60s threshold; a server that dies just PAST it every spawn
   * resets that streak forever (#1142). This window trips when
   * {@link RUNTIME_EXIT_WINDOW_TRIP_COUNT} deaths fall within
   * {@link RUNTIME_EXIT_WINDOW_MS}, regardless of each death's lifetime.
   *
   * Bounded on BOTH axes (defect shape 9): entries older than the window are
   * pruned on every record, AND the array is hard-capped at the trip count
   * (drop-oldest) — a rate trip needs only the count within the window, never
   * an unbounded history of timestamps. No timer backs it (defect shape 4): it
   * ages purely by prune-on-check, so there is nothing to `unref()` or
   * print-mode-gate. Like {@link runtimeExitCounts} it is a per-instance field,
   * so a fresh `LSPService` (via `resetLSPService`) starts empty.
   */
  runtimeExitWindow = /* @__PURE__ */ new Map();
  /** Server/root keys disabled for the rest of this session after repeated failures. */
  permanentlyBroken = /* @__PURE__ */ new Set();
  /** LRU clock for capacity eviction, keyed by the canonical server/root key. */
  clientLastUsedAt = /* @__PURE__ */ new Map();
  /** LRU of foreign project roots; kept apart from the session-root registry. */
  adoptedRootLastUsedAt = /* @__PURE__ */ new Map();
  adoptedClientKeys = /* @__PURE__ */ new Set();
  /**
   * Manager-owned use leases close the acquisition/use gap that `isBusy()`
   * cannot see: a caller may hold a selected client before its first request has
   * entered the client. Eviction skips any key with an outstanding lease.
   */
  clientLeases = /* @__PURE__ */ new Map();
  /**
   * Per-root idle eviction for servers whose registry policy is `transparent`.
   * Timers are unref'd so an idle language service cannot keep a one-shot host
   * alive, and are removed before shutdown so a concurrent request rebuilds
   * instead of receiving the retiring client.
   */
  idleEvictionTimers = /* @__PURE__ */ new Map();
  /** Serializes capacity decisions with publication into `state.inFlight`. */
  clientSpawnGate = Promise.resolve();
  /** True after shutdown() has been called; blocks new operations */
  isDestroyed = false;
  trustShutdown = new AbortController();
  /**
   * #850: teardown completion for every singleton generation retired before
   * this service was published. Only replacement services receive one; direct
   * `new LSPService()` callers and the first singleton generation stay hot-path
   * identical. Cleared after the first completed wait so warm reuse never pays
   * a permanent promise/microtask tax.
   */
  generationHandoff;
  constructor(hooks, generationHandoff, sessionCwd) {
    this.hooks = hooks;
    this.generationHandoff = generationHandoff;
    this.sessionCwd = sessionCwd;
  }
  /** Guard: return true if service is shutting down or shut down. Public so a
   *  caller holding this generation can tell a reset from "no client" (#3483). */
  checkDestroyed() {
    return this.isDestroyed;
  }
  /** The first step of `LSPService.shutdown`: block new operations. */
  markDestroyed() {
    this.isDestroyed = true;
    this.trustShutdown.abort();
    this.adoptedTrust.clear();
  }
  /** The notify-stall demotion's breaker cooldown (`LSPService.demoteForNotifyStall`). */
  coolDown(key, cooldownMs) {
    this.broken.set(key, Date.now() + cooldownMs);
  }
  /**
   * The file's class over every root this process serves: a writing class
   * (`session`, `linked-worktree`) from any root wins over `adopted`.
   *
   * #6505: a root that lexically holds the file is asked first, so an edit
   * inside a served root reads nothing for the other roots. When two holding
   * roots disagree (a worktree nested under the main checkout's
   * `.claude/worktrees/`, with both registered), the first in sort order
   * answers, so `linked-worktree` stays possible. A file no root holds still
   * visits every root, at the price of {@link analysisRootWriteCandidates} once
   * one root has answered `adopted`. Nothing is cached: every answer is read
   * from the disk on this call.
   */
  analysisRootModeForFile(filePath) {
    const roots = getSessionRootsForTelemetry(128);
    if (this.sessionCwd)
      roots.push(this.sessionCwd);
    const fileKey = normalizeMapKey(filePath);
    const holding = [];
    const others = [];
    for (const root of new Set(roots)) {
      const key = root === this.sessionCwd ? normalizeMapKey(root) : root;
      (isWithinForm(fileKey, key) ? holding : others).push(root);
    }
    let adopted = false;
    let mayWrite;
    for (const root of [...holding, ...others]) {
      if (adopted) {
        mayWrite ??= analysisRootWriteCandidates(filePath);
        if (!mayWrite(root))
          continue;
      }
      const mode = resolveAnalysisRoot(filePath, root);
      if (mode === "session" || mode === "linked-worktree")
        return mode;
      adopted ||= mode === "adopted";
    }
    return adopted ? "adopted" : "none";
  }
  fileIsOutsideRegisteredRoots(filePath) {
    return isOutsideAllSessionRoots(filePath);
  }
  admitAdoptedRoot(root, filePath) {
    if (this.analysisRootModeForFile(filePath) !== "adopted")
      return false;
    const normalized = normalizeMapKey(root);
    const liveRoots = /* @__PURE__ */ new Set();
    for (const key of this.clients.keys()) {
      if (this.adoptedClientKeys.has(key))
        liveRoots.add(parseClientKey(key).root);
    }
    for (const root2 of this.adoptedRootLastUsedAt.keys()) {
      if (!liveRoots.has(root2))
        this.adoptedRootLastUsedAt.delete(root2);
    }
    if (liveRoots.has(normalized)) {
      this.adoptedRootLastUsedAt.set(normalized, Date.now());
      return true;
    }
    if (this.adoptedRootLastUsedAt.size < ADOPTED_ROOT_CAP) {
      this.adoptedRootLastUsedAt.set(normalized, Date.now());
      return true;
    }
    this.adoptedRootLastUsedAt.set(normalized, Date.now());
    const victim = [...this.adoptedRootLastUsedAt.keys()].sort((a, b) => (this.adoptedRootLastUsedAt.get(a) ?? 0) - (this.adoptedRootLastUsedAt.get(b) ?? 0)).find((candidate) => candidate !== normalized);
    if (!victim)
      return true;
    this.adoptedRootLastUsedAt.delete(victim);
    for (const [key, client] of this.clients) {
      if (!this.adoptedClientKeys.has(key) || parseClientKey(key).root !== victim)
        continue;
      if ((this.clientLeases.get(key) ?? 0) > 0)
        continue;
      this.retireClient(key);
      void client.shutdown({ reason: "adopted-root-lru" }).catch(() => {
      });
    }
    incrementDegradationCount({
      kind: "lsp-adopted-root-evicted",
      subject: victim,
      reason: `adopted root cap ${ADOPTED_ROOT_CAP} evicted ${victim}`
    });
    return true;
  }
  /**
   * Resolve one server's client identity root. Root selection is hard-bounded
   * by the session cwd, then config-only nested roots reuse an already-hosted
   * same-server ancestor. Real nested projects retain independent clients.
   */
  async resolveServerRoot(server, filePath, onRootFailure) {
    const candidate = await resolveLspServerCwd(server, filePath, this.sessionCwd ?? process.cwd(), onRootFailure);
    if (!candidate)
      return void 0;
    const mode = this.analysisRootModeForFile(filePath);
    if (mode === "adopted") {
      const classifierRoot = resolveAnalysisRootPath(filePath, this.sessionCwd ?? process.cwd());
      if (!classifierRoot || normalizeMapKey(classifierRoot) !== normalizeMapKey(candidate))
        return void 0;
    }
    if (this.fileIsOutsideRegisteredRoots(filePath) && this.analysisRootModeForFile(filePath) !== "adopted")
      return void 0;
    const root = enforceLspRootCeiling(candidate, process.cwd(), filePath);
    if (normalizeMapKey(root) === normalizeMapKey(process.cwd()))
      return root;
    const rootKey = normalizeMapKey(root);
    const prefix = `${server.id}:`;
    let nearestAncestor;
    for (const key of /* @__PURE__ */ new Set([
      ...this.clients.keys(),
      ...this.inFlight.keys()
    ])) {
      if (!key.startsWith(prefix))
        continue;
      const ancestorKey = key.slice(prefix.length);
      if (ancestorKey === rootKey || !isWithinForm(rootKey, ancestorKey))
        continue;
      if (!nearestAncestor || ancestorKey.length > nearestAncestor.length) {
        nearestAncestor = ancestorKey;
      }
    }
    if (!nearestAncestor)
      return root;
    if (await hasProjectBoundaryMarker(root, server))
      return root;
    return this.clients.get(`${server.id}:${nearestAncestor}`)?.root ?? nearestAncestor;
  }
  async withClientSpawnGate(operation) {
    const previous = this.clientSpawnGate;
    let release;
    this.clientSpawnGate = new Promise((resolve3) => {
      release = resolve3;
    });
    await previous;
    try {
      return await operation();
    } finally {
      release();
    }
  }
  async clientKeyFor(entry, filePath) {
    const root = await this.resolveServerRoot(entry.info, filePath);
    return root ? `${entry.info.id}:${normalizeMapKey(root)}` : void 0;
  }
  async acquireClientLease(entry, filePath) {
    const key = await this.clientKeyFor(entry, filePath);
    if (!key)
      return void 0;
    return this.withClientSpawnGate(async () => {
      if (this.isDestroyed || this.clients.get(key) !== entry.client) {
        return void 0;
      }
      this.clientLeases.set(key, (this.clientLeases.get(key) ?? 0) + 1);
      return key;
    });
  }
  async acquireClientLeases(entries, filePath) {
    const keys = await Promise.all(entries.map((entry) => this.clientKeyFor(entry, filePath)));
    if (keys.some((key) => key === void 0))
      return void 0;
    const keyed = entries.map((entry, index) => [keys[index], entry]);
    return this.withClientSpawnGate(async () => {
      if (this.isDestroyed || keyed.some(([key, entry]) => this.clients.get(key) !== entry.client)) {
        return void 0;
      }
      for (const [key] of keyed) {
        this.clientLeases.set(key, (this.clientLeases.get(key) ?? 0) + 1);
      }
      return keyed.map(([key, entry]) => ({ key, server: entry.info }));
    });
  }
  releaseClientLease(key, server) {
    const remaining = (this.clientLeases.get(key) ?? 1) - 1;
    if (remaining > 0) {
      this.clientLeases.set(key, remaining);
      return;
    }
    this.clientLeases.delete(key);
    if (this.clients.has(key)) {
      this.clientLastUsedAt.set(key, Date.now());
      this.scheduleIdleEviction(key, server);
    }
  }
  async makeCapacityForClient(key) {
    const occupiedKeys = new Set(this.inFlight.keys());
    for (const [clientKey, client] of this.clients) {
      if (client.isAlive())
        occupiedKeys.add(clientKey);
    }
    const occupied = occupiedKeys.size;
    if (occupied < getLspClientCeiling())
      return true;
    const idle = [...this.clients.entries()].filter(([candidateKey, client]) => candidateKey !== key && client.isAlive() && client.isBusy?.() !== true && (this.clientLeases.get(candidateKey) ?? 0) === 0).sort(([a], [b]) => (this.clientLastUsedAt.get(a) ?? this.clientSpawnedAt.get(a) ?? 0) - (this.clientLastUsedAt.get(b) ?? this.clientSpawnedAt.get(b) ?? 0));
    const victim = idle[0];
    if (!victim) {
      logSessionStart(`lsp client ceiling ${getLspClientCeiling()}: spawn declined; all clients are in use`);
      return false;
    }
    const [victimKey, victimClient] = victim;
    this.hooks.releaseNotifyWrite(victimKey);
    await victimClient.shutdown({ reason: "client_ceiling_lru" });
    this.retireClient(victimKey);
    logSessionStart(`lsp client ceiling ${getLspClientCeiling()}: evicted idle LRU ${victimKey}`);
    return true;
  }
  clearIdleEvictionTimer(key) {
    const timer = this.idleEvictionTimers.get(key);
    if (timer)
      clearTimeout(timer);
    this.idleEvictionTimers.delete(key);
  }
  /**
   * #3585: the ONE retirement of a client generation, used by capacity
   * eviction, idle eviction, notify-stall demotion and the
   * dead-client respawn. Everything keyed to the retired client's lifetime is
   * dropped here, so a replacement starts cold: a path that forgot one entry
   * was the defect shape behind #3502 (readiness) and #3537 (timeout streak).
   * Synchronous on purpose: idle eviction publishes the cold state before it
   * awaits teardown. Callers keep only what differs per path (the shutdown
   * call and its ordering, breaker cooldowns, demotion stamps).
   */
  retireClient(key) {
    this.hooks.releaseNotifyWrite(key);
    this.clients.delete(key);
    this.clientSpawnedAt.delete(key);
    this.clientLaunchStartedAt.delete(key);
    this.hooks.forgetReadiness(key);
    this.clientLastUsedAt.delete(key);
    if (this.adoptedClientKeys.delete(key)) {
      const { root } = parseClientKey(key);
      if (![...this.adoptedClientKeys].some((candidate) => parseClientKey(candidate).root === root))
        this.adoptedRootLastUsedAt.delete(root);
    }
    this.clearIdleEvictionTimer(key);
    this.hooks.forgetNotifyBacklog(key);
  }
  scheduleIdleEviction(key, server) {
    if (server.idleEviction === "resident" && !this.adoptedClientKeys.has(key)) {
      recordDegradationOnce({
        kind: "lsp-idle-eviction-declined",
        subject: server.id,
        reason: "no idle-eviction timer: declared resident"
      });
      return;
    }
    this.clearIdleEvictionTimer(key);
    const lastUsedAt = this.clientLastUsedAt.get(key) ?? Date.now();
    const { root } = parseClientKey(key);
    const idleMs = this.adoptedClientKeys.has(key) ? ADOPTED_ROOT_IDLE_EVICT_MS : getLspIdleEvictMsForRoot(root);
    const timer = setTimeout(() => {
      this.idleEvictionTimers.delete(key);
      void this.withClientSpawnGate(async () => {
        if (this.isDestroyed)
          return;
        const client = this.clients.get(key);
        if (!client?.isAlive())
          return;
        if (client.isBusy?.() === true || (this.clientLeases.get(key) ?? 0) > 0 || (this.clientLastUsedAt.get(key) ?? 0) !== lastUsedAt) {
          this.scheduleIdleEviction(key, server);
          return;
        }
        this.retireClient(key);
        try {
          await client.shutdown({ reason: "idle_eviction" });
        } catch {
        }
        logSessionStart(`lsp idle eviction: released ${key}`);
        recordDegradation({
          kind: "lsp-idle-eviction",
          subject: key,
          reason: "idle LSP client released to bound memory"
        });
      }).catch(() => {
      });
    }, idleMs);
    timer.unref?.();
    this.idleEvictionTimers.set(key, timer);
  }
  /**
   * #4476: retire and shut down the live primary clients whose root contains
   * `root` or lies under it, after a dependency install there. The install
   * rewrote files no watched-files event can name one by one, and a server
   * that caches closed files (TypeScript 7's native server, measured) keeps
   * the old declarations until it restarts. Auxiliary scanners resolve no
   * dependencies and stay: a cold one answered the next dispatch late, and
   * the installing bash result lost its other files' results (live probe).
   * The idle-eviction sequence: the cold state is published before the
   * awaited shutdown, so a touch arriving meanwhile waits on the spawn gate
   * and gets a fresh client, which reads the new files. Shutdown is
   * best-effort, as on every eviction path: the client is already retired,
   * so a failed one leaves no stale view behind. Answers the retired keys.
   */
  async restartPrimaryClientsUnder(root) {
    const rootKey = normalizeMapKey(root);
    return this.withClientSpawnGate(async () => {
      if (this.isDestroyed)
        return [];
      const victims = [];
      for (const [key, client] of this.clients) {
        const { serverId, root: clientRoot } = parseClientKey(key);
        if (client.isAlive() && !isAuxiliary(getServerById(serverId)) && rootsOverlap(clientRoot, rootKey))
          victims.push([key, client]);
      }
      for (const [key] of victims)
        this.retireClient(key);
      await Promise.all(victims.map(([, client]) => client.shutdown({ reason: "dependency_change" }).catch(() => {
      })));
      return victims.map(([key]) => key);
    });
  }
  recordBreaker(key, reason) {
    recordDegradationOnce({ kind: "lsp-breaker", subject: key, reason });
  }
  /**
   * #4532: the roots of the live PRIMARY clients, each with the epoch ms its
   * earliest live client at that root spawned. The out-of-band install look
   * runs at these roots as well as the session's cwd, so a dependency install
   * in a LINKED WORKTREE — a root the session cwd is not under — restarts that
   * worktree's server. Read-only: never spawns and never waits.
   *
   * The earliest spawn, not the latest: `restartPrimaryClientsUnder` retires
   * every primary overlapping a root, so a root whose newer client spawned
   * after an install must not hide an older one that read the pre-install
   * tree. The epoch is the client's LAUNCH start (`clientLaunchStartedAt`):
   * the server reads the tree from its spawn on, not from the end of its
   * initialize handshake. An absent stamp reports 0, which a first look reads
   * as "no epoch" and never as "before every install".
   */
  livePrimaryClientRoots() {
    const byRoot = /* @__PURE__ */ new Map();
    for (const [key, client] of this.clients) {
      if (!client.isAlive())
        continue;
      const { serverId, root } = parseClientKey(key);
      if (!root)
        continue;
      if (isAuxiliary(getServerById(serverId)))
        continue;
      const spawnedAt = this.clientLaunchStartedAt.get(key) ?? 0;
      const prior = byRoot.get(root);
      byRoot.set(root, prior === void 0 ? spawnedAt : Math.min(prior, spawnedAt));
    }
    return [...byRoot].map(([root, spawnedAt]) => ({ root, spawnedAt }));
  }
  /**
   * #1934 review F1: record what a `spawnClient` call decided, at the point
   * it decides it. Called on EVERY path that returns without a client, so
   * "no verdict" cannot silently mean "failed".
   *
   * `"failed"` is a server failure: the spawn or the initialize handshake
   * went wrong. `"declined"` is policy or lifecycle: host trust refused the
   * binary, the service shut down mid-spawn, or the binary is absent while
   * installs are disabled. That last one sets a breaker cooldown but is NOT
   * a failure, which is exactly why the outcome cannot be inferred from
   * breaker state.
   */
  noteSpawnVerdict(key, verdict) {
    this.lastSpawnVerdict.set(key, verdict);
  }
  /**
   * {@link resolveServerRoot}, memoized against a caller-owned map so one
   * acquisition asks a given server for its root at most once (#2525).
   *
   * Resolution is cheap exactly when it SUCCEEDS: `NearestRoot` caches hits,
   * but deliberately never caches negatives (so a marker scaffolded
   * mid-session is picked up without a restart). An unrooted candidate
   * therefore re-walks to the filesystem root on every call, which is why the
   * acquisition path and the records it emits must share one resolution
   * instead of each taking their own. Without a `memo` this is a plain
   * passthrough, for callers that have no acquisition to share with.
   */
  resolveServerRootOnce(server, filePath, memo, onRootFailure) {
    if (!memo)
      return this.resolveServerRoot(server, filePath, onRootFailure);
    const pending = memo.get(server.id);
    if (pending !== void 0)
      return pending;
    const started = this.resolveServerRoot(server, filePath, onRootFailure);
    memo.set(server.id, started);
    return started;
  }
  async ensureClientForServer(filePath, server, resolvedRoots, onSpawnInFlight, onOutcome, rootMemo) {
    const acquired = await this.acquireClientForServer(filePath, server, resolvedRoots, onSpawnInFlight, onOutcome, rootMemo);
    return acquired && this.servesDocument(server, filePath, acquired.client) ? acquired : void 0;
  }
  /** #5957: warm readers and acquisitions ask the same initialized-launch predicate. */
  servesDocument(server, filePath, client) {
    const served = server.servesDocument?.(filePath, this.documentLaunches.get(client) ?? {}) ?? true;
    if (!served)
      recordDegradationOnce({
        kind: "lsp-registry-decision",
        subject: `document-declined:${server.id}:${normalizeMapKey(client.root)}`,
        reason: `document declined: ${server.id} launch ${client.getLaunchVariant() ?? "unknown"} does not serve this document without its plugin`
      });
    return served;
  }
  documentLaunches = /* @__PURE__ */ new WeakMap();
  async acquireClientForServer(filePath, server, resolvedRoots, onSpawnInFlight, onOutcome, rootMemo) {
    const handoff = this.generationHandoff;
    if (handoff) {
      await handoff;
      if (this.generationHandoff === handoff) {
        this.generationHandoff = void 0;
      }
      if (this.checkDestroyed())
        return void 0;
    }
    const root = await this.resolveServerRootOnce(server, filePath, rootMemo);
    if (!root || this.checkDestroyed())
      return void 0;
    if (!isAuxiliary(server)) {
      resolvedRoots?.set(server.id, normalizeMapKey(root));
    }
    const allowInstall = this.shouldAllowInstall(server.id);
    const normalizedRoot = normalizeMapKey(root);
    const key = `${server.id}:${normalizedRoot}`;
    if (declinesLooseFileRoot(server, root)) {
      recordDegradationOnce({
        kind: "lsp-root-declined",
        subject: key,
        reason: `LSP root declined for ${server.id}: root at or above $HOME`
      });
      this.noteSpawnVerdict(key, "declined");
      return void 0;
    }
    const adopted = this.analysisRootModeForFile(filePath) === "adopted";
    if (adopted) {
      const localCommand = server.command ?? server.projectLocalCommand ?? server.availabilityKey;
      const localBinary = localCommand ? path2.isAbsolute(localCommand) ? isProjectLocalBinPath(localCommand, root) ? localCommand : void 0 : findLocalBinUpwards(localCommand, root) : void 0;
      if (localBinary) {
        recordDegradationOnce({
          kind: "lsp-registry-decision",
          subject: `${server.id}:${normalizeMapKey(root)}`,
          reason: "project-local LSP binary refused for adopted root"
        });
        return void 0;
      }
      this.adoptedClientKeys.add(key);
      if (!this.admitAdoptedRoot(root, filePath))
        return void 0;
    }
    const isOptionalServer = OPTIONAL_LSP_SERVER_IDS.has(server.id);
    if (server.availabilityKey && isDirectLspCommandTemporarilyUnavailable(server.availabilityKey, root)) {
      emitBounded("lsp_client_skipped_unavailable_command", `${server.availabilityKey}:${normalizeMapKey(filePath)}`, {
        filePath,
        durationMs: 0,
        metadata: {
          serverId: server.id,
          command: server.availabilityKey
        }
      }, {
        ledgerKind: "lsp-client-skipped-unavailable-command",
        risingEdgePer: "identity",
        reason: `command ${server.availabilityKey} temporarily unavailable`
      });
      return void 0;
    }
    if (isOptionalServer && this.optionalDisabled.has(key)) {
      return void 0;
    }
    if (this.permanentlyBroken.has(key)) {
      emitBounded("lsp_client_skipped_broken", `${server.id}:${normalizeMapKey(filePath)}`, {
        filePath,
        durationMs: 0,
        metadata: {
          serverId: server.id,
          permanent: true
        }
      }, {
        ledgerKind: "lsp-client-skipped-broken",
        risingEdgePer: "identity",
        reason: `${server.id} latched permanently broken`
      });
      return void 0;
    }
    const reuse = (client) => {
      this.unavailableLogged.delete(key);
      this.clientLastUsedAt.set(key, Date.now());
      this.scheduleIdleEviction(key, server);
      if (!this.warmStartLogged.has(key)) {
        logSessionStart(`lsp warm-start ${server.id}: reused root=${root} file=${filePath}`);
        this.warmStartLogged.add(key);
      }
      onOutcome?.("warm-reuse");
      return { client, info: server };
    };
    const existing = this.clients.get(key);
    if (existing) {
      if (existing.isAlive() && existing.recycleDue?.() === true) {
        logRecycle(server.id, root);
        this.hooks.releaseNotifyWrite(key);
        await existing.shutdown({ reason: "recycle" });
        this.retireClient(key);
      } else if (existing.isAlive())
        return reuse(existing);
      const spawnedAt = this.clientSpawnedAt.get(key);
      const wasIntentional = existing.wasShutdownIntentional();
      const exitedAt = existing.getExitedAt();
      const uptimeMs = exitedAt != null && spawnedAt != null ? exitedAt - spawnedAt : spawnedAt != null ? Date.now() - spawnedAt : null;
      logLatency({
        type: "phase",
        phase: "lsp_server_respawn",
        filePath,
        durationMs: 0,
        metadata: {
          serverId: server.id,
          root,
          uptimeMs,
          intentional: wasIntentional
        }
      });
      this.hooks.releaseNotifyWrite(key);
      try {
        await existing.shutdown();
      } catch {
      }
      this.retireClient(key);
      this.broken.delete(key);
      if (wasIntentional) {
      } else {
        if (this.recordRuntimeExitWindow(key, exitedAt, uptimeMs)) {
          const rate = `${RUNTIME_EXIT_WINDOW_TRIP_COUNT} deaths within ${Math.round(RUNTIME_EXIT_WINDOW_MS / 6e4)}m`;
          this.broken.set(key, Math.max(this.broken.get(key) ?? 0, Date.now() + (isOptionalServer ? OPTIONAL_LSP_RETRY_COOLDOWN_MS : BROKEN_MAX_COOLDOWN_MS)));
          if (isOptionalServer) {
            this.optionalDisabled.add(key);
            this.runtimeExitWindow.delete(key);
            logSessionStart(`lsp respawn ${server.id}: optional server cooled down (windowed-rate trip: ${rate})`);
          } else {
            this.permanentlyBroken.add(key);
            this.recordBreaker(key, `windowed runtime-exit trip: ${rate}`);
            logSessionStart(`lsp respawn ${server.id}: permanently disabled (windowed-rate trip: ${rate}, uptimeMs=${uptimeMs})`);
          }
        }
        if (uptimeMs != null && uptimeMs < RUNTIME_EXIT_UPTIME_THRESHOLD_MS) {
          const rCount = (this.runtimeExitCounts.get(key) ?? 0) + 1;
          this.runtimeExitCounts.set(key, rCount);
          const rCooldown = Math.min(BROKEN_BASE_COOLDOWN_MS * 2 ** (rCount - 1), BROKEN_MAX_COOLDOWN_MS);
          this.broken.set(key, Date.now() + rCooldown);
          if (!isOptionalServer && rCount >= BROKEN_PERMANENT_AFTER) {
            this.permanentlyBroken.add(key);
            this.recordBreaker(key, `permanently disabled after ${rCount} early post-init exits`);
            logSessionStart(`lsp respawn ${server.id}: permanently disabled after ${rCount} early post-init exits (uptimeMs=${uptimeMs})`);
          } else {
            logSessionStart(`lsp respawn ${server.id}: early post-init exit ${rCount}/${BROKEN_PERMANENT_AFTER} (uptimeMs=${uptimeMs}), cooldown=${rCooldown}ms`);
          }
        } else {
          this.runtimeExitCounts.delete(key);
          const windowDeaths = this.runtimeExitWindow.get(key);
          if (windowDeaths) {
            const windowNow = exitedAt ?? Date.now();
            if (!windowDeaths.some((t) => t >= windowNow - RUNTIME_EXIT_WINDOW_MS)) {
              this.runtimeExitWindow.delete(key);
            }
          }
        }
      }
    }
    const brokenUntil = this.broken.get(key);
    if (typeof brokenUntil === "number" && brokenUntil > Date.now()) {
      emitBounded("lsp_client_skipped_broken", `${server.id}:${normalizeMapKey(filePath)}`, {
        filePath,
        durationMs: 0,
        metadata: {
          serverId: server.id,
          retryInMs: Math.max(0, brokenUntil - Date.now())
        }
      }, {
        ledgerKind: "lsp-client-skipped-broken",
        risingEdgePer: "identity",
        reason: `${server.id} in breaker cooldown`
      });
      return void 0;
    }
    if (typeof brokenUntil === "number" && brokenUntil <= Date.now()) {
      this.broken.delete(key);
      this.slowStartKeys.delete(key);
      if (isOptionalServer)
        this.optionalDisabled.delete(key);
    }
    let startedSpawn = false;
    let spawnPromise = this.inFlight.get(key);
    if (!spawnPromise) {
      const started = await this.withClientSpawnGate(async () => {
        const raced = this.inFlight.get(key);
        if (raced)
          return { promise: raced, startedSpawn: false };
        if (this.checkDestroyed())
          return void 0;
        const published = this.clients.get(key);
        if (published?.isAlive())
          return { warm: reuse(published) };
        if (!await this.makeCapacityForClient(key))
          return void 0;
        const promise = this.spawnClient(server, root, key, filePath, allowInstall);
        this.inFlight.set(key, promise);
        return { promise, startedSpawn: true };
      });
      if (!started)
        return void 0;
      if (started.warm)
        return started.warm;
      spawnPromise = started.promise;
      startedSpawn = started.startedSpawn;
    }
    onSpawnInFlight?.(server.id);
    try {
      const spawned = await spawnPromise;
      onOutcome?.(spawned ? startedSpawn ? "cold-spawn" : "cold-spawn-joined" : this.lastSpawnVerdict.get(key) === "trust-refused" ? "trust-refused" : this.lastSpawnVerdict.get(key) === "failed" ? startedSpawn ? "spawn-failure" : "spawn-failure-joined" : "declined");
      return spawned;
    } catch (err) {
      onOutcome?.("spawn-failure");
      throw err;
    } finally {
      if (this.inFlight.get(key) === spawnPromise) {
        this.inFlight.delete(key);
      }
    }
  }
  shouldAllowInstall(serverId) {
    if (!assertInstallAllowed(`lsp install: ${serverId}`))
      return false;
    return !isLspInstallDisabled();
  }
  /** Per-turn reads belong to this registry, never to a workspace store. */
  adoptedTrustTurn;
  adoptedTrust = /* @__PURE__ */ new Map();
  trustForAdoptedRoot(root) {
    const turn = getTurnId();
    if (turn === "turn:0")
      return readAdoptedProjectTrust(root, this.trustShutdown.signal);
    if (this.adoptedTrustTurn !== turn) {
      this.adoptedTrust.clear();
      this.adoptedTrustTurn = turn;
    }
    const key = normalizeMapKey(root);
    const prior = this.adoptedTrust.get(key);
    if (prior)
      return prior;
    const pending = readAdoptedProjectTrust(root, this.trustShutdown.signal);
    this.adoptedTrust.set(key, pending);
    return pending;
  }
  async spawnClient(server, root, key, filePath, allowInstall) {
    const adopted = this.analysisRootModeForFile(filePath) === "adopted";
    let refusalTrust;
    try {
      if (server.executesProjectCode === true) {
        refusalTrust = adopted ? await this.trustForAdoptedRoot(root) : getProjectTrustState();
        refuseUntrustedLspExecution({
          kind: "project-code-server",
          serverId: server.id,
          root
        }, refusalTrust);
      }
    } catch (error) {
      logSessionStart(`lsp spawn ${server.id}: refused \u2014 ${error instanceof Error ? error.message : String(error)}`);
      this.noteSpawnVerdict(key, refusalTrust === "untrusted" ? "trust-refused" : "failed");
      return void 0;
    }
    if (server.trustAllowed !== true && !isLspSpawnAllowedByTrust()) {
      logSessionStart(`lsp spawn ${server.id}: refused \u2014 ${projectTrustDenialReason()}`);
      this.noteSpawnVerdict(key, "trust-refused");
      return void 0;
    }
    if (await declinesProjectlessRoot(server, root)) {
      recordDegradationOnce({
        kind: "lsp-root-declined",
        subject: key,
        reason: `LSP spawn declined for ${server.id}: no project file at or below ${root}`
      });
      this.noteSpawnVerdict(key, "declined");
      return void 0;
    }
    const isOptionalServer = OPTIONAL_LSP_SERVER_IDS.has(server.id);
    const startedAt = Date.now();
    logSessionStart(`lsp spawn ${server.id}: start root=${root} install=${allowInstall ? "enabled" : "disabled"} file=${filePath}`);
    recordLsp(server.id, root, "spawn_start");
    try {
      const projectCodeAllowed = this.analysisRootModeForFile(filePath) !== "adopted";
      let spawned = await withLspProjectCodePermission(projectCodeAllowed, () => server.spawn(root, {
        allowInstall,
        projectCodeAllowed,
        sessionRoot: this.sessionCwd ?? process.cwd()
      }));
      const abortSpawn = (launched) => {
        const raw = launched?.process;
        if (raw?.process)
          void killProcessTree(raw.process, raw.pid, { fast: true });
        logSessionStart(`lsp spawn ${server.id}: aborted (service shut down mid-spawn)`);
        this.noteSpawnVerdict(key, "declined");
        return void 0;
      };
      if (this.isDestroyed)
        return abortSpawn(spawned);
      if (!spawned) {
        logSessionStart(`lsp spawn ${server.id}: unavailable (${Date.now() - startedAt}ms)`);
        recordLsp(server.id, root, "spawn_failed", Date.now() - startedAt);
        if (!allowInstall) {
          logSessionStart(`lsp spawn ${server.id}: unavailable with install disabled; temporary cooldown only`);
          this.slowStartKeys.delete(key);
          this.broken.set(key, Date.now() + BROKEN_BASE_COOLDOWN_MS);
          this.noteSpawnVerdict(key, "declined");
          return void 0;
        }
        const uCount = (this.failureCounts.get(key) ?? 0) + 1;
        this.failureCounts.set(key, uCount);
        const uAttempts = (this.startAttemptCounts.get(key) ?? 0) + 1;
        this.startAttemptCounts.set(key, uAttempts);
        this.slowStartKeys.delete(key);
        const uCooldown = Math.min(BROKEN_BASE_COOLDOWN_MS * 2 ** (uAttempts - 1), BROKEN_MAX_COOLDOWN_MS);
        this.broken.set(key, Date.now() + uCooldown);
        if (uCount >= BROKEN_PERMANENT_AFTER) {
          this.permanentlyBroken.add(key);
          this.recordBreaker(key, `permanently disabled after ${uCount} unavailable spawns`);
          logSessionStart(`lsp spawn ${server.id}: permanently disabled after ${uCount} failures`);
        }
        this.noteSpawnVerdict(key, "failed");
        return void 0;
      }
      const connect = async (launched) => {
        const override = getServerInitOverride(server.id, filePath);
        const mergedInit = launched.launchVariant === "classic" ? mergeClassicInitialization(override?.initializationOptions, launched.initialization) : mergeInitializationOptions(launched.initialization, override?.initializationOptions);
        this.hooks.rearmFirstContact(server.id);
        const client2 = await createLSPClient({
          serverId: server.id,
          process: launched.process,
          root,
          sessionCwd: this.sessionCwd,
          initialization: mergedInit,
          initializeTimeoutMs: server.initializeTimeoutMs,
          launchVariant: launched.launchVariant,
          settingsSection: server.settingsSection,
          // #4764: the declared role travels with the client, so a failed server
          // config can gate an auxiliary scanner's empty publications only.
          role: server.role,
          // #5131 round 2: the config-declared flag gates the echo hold; a
          // built-in row that declares `echoesOwnNotice` gets no notice.
          custom: server.custom,
          echoesOwnNotice: server.echoesOwnNotice,
          // #6230: the measured departures the evidence reading applies.
          deviations: server.deviations,
          resendRecheck: server.resendRecheck,
          onDiagnosticsPublished: (serverId) => {
            this.hooks.noteDiagnosticsPublished(serverId);
          },
          // #5700: the registry's resident budget, read per spawn.
          openDocumentCap: getLspOpenDocumentCap(),
          transportWrapper: server.transportWrapper
        });
        this.documentLaunches.set(client2, {
          ...launched.launchVariant ? { launchVariant: launched.launchVariant } : {},
          ...mergedInit ? { initialization: mergedInit } : {}
        });
        return client2;
      };
      let client;
      try {
        client = await connect(spawned);
      } catch (err) {
        const fallback = spawned.initializeFallback;
        if (!fallback)
          throw err;
        if (this.isDestroyed)
          return abortSpawn(void 0);
        const replacement = await withLspProjectCodePermission(projectCodeAllowed, () => fallback(err));
        if (!replacement)
          throw err;
        if (this.isDestroyed)
          return abortSpawn(replacement);
        spawned = replacement;
        client = await connect(spawned);
      }
      if (this.isDestroyed) {
        client.shutdown({ fast: true }).catch(() => {
        });
        logSessionStart(`lsp spawn ${server.id}: aborted (service shut down mid-initialize)`);
        this.noteSpawnVerdict(key, "declined");
        return void 0;
      }
      const wsDiag = typeof client.getWorkspaceDiagnosticsSupport === "function" ? client.getWorkspaceDiagnosticsSupport() : {
        advertised: false,
        mode: "push-only",
        diagnosticProviderKind: "unavailable"
      };
      this.clients.set(key, client);
      this.hooks.forgetReadiness(key);
      this.hooks.clearStallDemotion(key);
      this.unavailableLogged.delete(key);
      this.lastSpawnVerdict.delete(key);
      this.clientSpawnedAt.set(key, Date.now());
      this.clientLaunchStartedAt.set(key, startedAt);
      this.clientLastUsedAt.set(key, Date.now());
      this.scheduleIdleEviction(key, server);
      this.failureCounts.delete(key);
      this.startAttemptCounts.delete(key);
      this.slowStartKeys.delete(key);
      if (isOptionalServer) {
        this.optionalDisabled.delete(key);
        this.optionalFailureLogged.delete(key);
      }
      logSessionStart(`lsp spawn ${server.id}: success source=${spawned.source ?? "unknown"} (${Date.now() - startedAt}ms)`);
      const spawnDurationMs = Date.now() - startedAt;
      recordLsp(server.id, root, "spawn_success", spawnDurationMs);
      recordSuccessfulLspSpawn(server.id, spawnDurationMs);
      logLatency({
        type: "phase",
        phase: "lsp_server_spawned",
        filePath: root,
        durationMs: spawnDurationMs,
        metadata: {
          serverId: server.id,
          source: spawned.source ?? "unknown",
          launchVariant: spawned.launchVariant ?? "default",
          triggerFilePath: filePath
        }
      });
      if (!this.workspaceProbeLogged.has(key)) {
        logSessionStart(`lsp workspace-diag probe ${server.id}: advertised=${wsDiag.advertised} mode=${wsDiag.mode} provider=${wsDiag.diagnosticProviderKind}`);
        this.workspaceProbeLogged.add(key);
      }
      try {
        this.hooks.onClientReady?.(key, client, server);
      } catch {
      }
      return { client, info: server };
    } catch (err) {
      const elapsedMs = Date.now() - startedAt;
      recordLsp(server.id, root, "spawn_failed", elapsedMs);
      const timedOut = isLspRequestTimeoutError(err);
      const attempts = (this.startAttemptCounts.get(key) ?? 0) + 1;
      this.startAttemptCounts.set(key, attempts);
      const pauseMs = isOptionalServer ? OPTIONAL_LSP_RETRY_COOLDOWN_MS : Math.min(BROKEN_BASE_COOLDOWN_MS * 2 ** (attempts - 1), BROKEN_MAX_COOLDOWN_MS);
      this.broken.set(key, Date.now() + pauseMs);
      if (timedOut) {
        this.slowStartKeys.add(key);
        const notice = slowStartRetryNotice(pauseMs);
        if (!isOptionalServer || !this.optionalFailureLogged.has(key)) {
          logSessionStart(`lsp spawn ${server.id}: ${notice} (${elapsedMs}ms)`);
          if (isOptionalServer)
            this.optionalFailureLogged.add(key);
        }
        recordDegradationOnce({
          kind: "lsp-slow-start",
          subject: key,
          reason: notice
        });
        if (isOptionalServer)
          this.optionalDisabled.add(key);
        this.noteSpawnVerdict(key, "failed");
        return void 0;
      }
      this.slowStartKeys.delete(key);
      const eCount = (this.failureCounts.get(key) ?? 0) + 1;
      this.failureCounts.set(key, eCount);
      if (!isOptionalServer || !this.optionalFailureLogged.has(key)) {
        logSessionStart(`lsp spawn ${server.id}: failed (${elapsedMs}ms) error=${err instanceof Error ? err.message : String(err)}`);
        if (isOptionalServer) {
          this.optionalFailureLogged.add(key);
        }
      }
      if (!isOptionalServer && eCount >= BROKEN_PERMANENT_AFTER) {
        this.permanentlyBroken.add(key);
        this.recordBreaker(key, `permanently disabled after ${eCount} spawn/initialize failures`);
        logSessionStart(`lsp spawn ${server.id}: permanently disabled after ${eCount} failures`);
      }
      if (isOptionalServer) {
        this.optionalDisabled.add(key);
      }
      this.noteSpawnVerdict(key, "failed");
      return void 0;
    }
  }
  /**
   * Check whether the PRIMARY server for this file is currently mid-spawn
   * (`state.inFlight`, keyed `${server.id}:${normalizeMapKey(root)}` — see
   * :2413). Lets a caller whose own wait budget expires distinguish "the
   * server hasn't finished its first spawn yet" from "the server is running
   * but slow/wedged" (#1766) — a cold spawn still in flight is not a verdict
   * on a server that doesn't exist yet.
   *
   * Mirrors the `!isAuxiliary` filter getClientForFile applies at
   * :2146-2148 (kept coupled to that line intentionally): auxiliary servers
   * (opengrep, typos, …) spawn routinely and concurrently with an ALREADY
   * ALIVE primary (dispatch/runners/lsp.ts's with-auxiliary path fires one
   * per edit for most files via TYPOS_EXTENSIONS). Without this filter, an
   * unrelated auxiliary spawn would downgrade a genuinely wedged primary to
   * a benign "spawn-in-flight" verdict — the worse misreport direction.
   *
   * The touch path supplies roots resolved before acquisition. Matching the full
   * server/root key prevents another workspace's spawn from relabeling this one.
   * Root resolution is already complete, and this check stays synchronous.
   * The failure mode is limited to the matching workspace key.
   * Pure lookup — does not spawn or wait for a client.
   */
  /** Is this exact server:root key's spawn still in flight? */
  isKeyInFlight(key) {
    return this.inFlight.has(key);
  }
  isSpawnInFlight(_filePath, resolvedRoots = /* @__PURE__ */ new Map()) {
    for (const [serverId, root] of resolvedRoots) {
      if (this.inFlight.has(`${serverId}:${root}`))
        return true;
    }
    return false;
  }
  /**
   * Get status of all active clients
   */
  getStatus() {
    return Array.from(this.clients.entries()).map(([key, client]) => {
      const { serverId, root } = parseClientKey(key);
      return {
        serverId,
        root,
        connected: client.isAlive(),
        pullFailureHistory: (client.getPullFailureHistory?.() ?? []).map((entry) => ({
          ...entry,
          message: entry.message.slice(0, 200)
        }))
      };
    });
  }
  /**
   * #1142 windowed-rate breaker (composes with the {@link runtimeExitCounts}
   * fast path — see that field and {@link RUNTIME_EXIT_WINDOW_MS}).
   *
   * Records one non-intentional death and returns true iff this death pushes
   * the rolling window to {@link RUNTIME_EXIT_WINDOW_TRIP_COUNT} deaths, i.e.
   * the breaker should give up now. The caller has ALREADY excluded intentional
   * teardowns (shutdown()-driven restarts, #743 eviction, session resets,
   * generation handoffs) — only genuine crash-respawns reach here.
   *
   * Sleep-gap / long-healthy-run guard: a death whose measured lifetime exceeds
   * {@link RUNTIME_EXIT_WINDOW_UPTIME_CEILING_MS} (or is unknown) is NOT
   * recorded — a lifetime spanning a Modern-Standby suspend, or a genuinely
   * long run that crashed once, is not churn. See that constant for the
   * per-KEY structural defense this backs up.
   *
   * Bounded on both axes (defect shape 9): prune entries outside the window,
   * then hard-cap the retained array at the trip count (drop-oldest — a rate
   * trip needs only the in-window count, so earliest-evidence order is
   * irrelevant here).
   */
  recordRuntimeExitWindow(key, exitedAt, uptimeMs) {
    if (exitedAt == null || uptimeMs == null || uptimeMs > RUNTIME_EXIT_WINDOW_UPTIME_CEILING_MS) {
      return false;
    }
    const deaths = this.runtimeExitWindow.get(key) ?? [];
    deaths.push(exitedAt);
    const windowRef = Math.max(...deaths);
    const windowStart = windowRef - RUNTIME_EXIT_WINDOW_MS;
    let pruned = deaths.filter((t) => t >= windowStart);
    if (pruned.length > RUNTIME_EXIT_WINDOW_TRIP_COUNT) {
      pruned = pruned.slice(pruned.length - RUNTIME_EXIT_WINDOW_TRIP_COUNT);
    }
    this.runtimeExitWindow.set(key, pruned);
    return pruned.length >= RUNTIME_EXIT_WINDOW_TRIP_COUNT;
  }
  /**
   * Read-only circuit-breaker status, including server/root pairs that have no
   * live client and would therefore be absent from getStatus().
   *
   * #1127: `failureCounts` (non-timeout spawn/init failures) and `runtimeExitCounts`
   * (early post-init runtime exits) are two INDEPENDENT streams feeding one
   * circuit — either can trip its own cooldown/permanent-disable on its own
   * threshold, without the other. `failures` below is their SUM, purely for
   * display: it is the total churn behind whatever cooldown/permanent state
   * is showing, not a claim that both streams are at that count.
   */
  getBrokenStatus() {
    const keys = /* @__PURE__ */ new Set([...this.broken.keys(), ...this.permanentlyBroken]);
    return [...keys].map((key) => {
      return {
        ...parseClientKey(key),
        // #1127/#1142: spawn/init failures, consecutive early post-init
        // exits, and the windowed-rate stream all feed the same breaker
        // (see `runtimeExitCounts`/`runtimeExitWindow` docs). Sum spawn/init
        // failures with the LARGER of the two runtime-exit streams — a
        // single <60s death feeds BOTH runtimeExitCounts and the window, so
        // `max` avoids double-counting them, while still surfacing a
        // windowed-only trip (whose runtimeExitCounts may be 0) instead of
        // misreporting `failures: 0` behind a permanent-disable.
        failures: (this.failureCounts.get(key) ?? 0) + Math.max(this.runtimeExitCounts.get(key) ?? 0, this.runtimeExitWindow.get(key)?.length ?? 0),
        permanentlyBroken: this.permanentlyBroken.has(key),
        cooldownUntil: this.broken.get(key) ?? 0,
        ...this.slowStartKeys.has(key) && !this.permanentlyBroken.has(key) && { slowToStart: true }
      };
    });
  }
  /**
   * Count clients that are currently alive (connected and initialized).
   * Lightweight — does not spawn or wait for anything.
   */
  getAliveClientCount() {
    let count = 0;
    for (const client of this.clients.values()) {
      if (client.isAlive())
        count++;
    }
    return count;
  }
  /**
   * Distinct serverIds of currently-alive clients, ordered primary-first then
   * auxiliary (cross-cutting scanners like opengrep/ast-grep), stable within
   * each group. Deduped across roots — one warm server serving two roots
   * collapses to a single id. Lightweight: does not spawn or wait. (#267)
   */
  getAliveServerIds() {
    const primary = [];
    const aux = [];
    const seen = /* @__PURE__ */ new Set();
    for (const client of this.clients.values()) {
      if (!client.isAlive())
        continue;
      const id = client.serverId;
      if (seen.has(id))
        continue;
      seen.add(id);
      (isAuxiliary(getServerById(id)) ? aux : primary).push(id);
    }
    return [...primary, ...aux];
  }
  /**
   * The client half of `LSPService.shutdown`, in its original order: idle
   * timers, in-flight spawns, the alive count, then every client teardown.
   * Returns the count of clients alive before teardown, for `lsp_service_reset`.
   */
  async shutdownClients(options) {
    for (const key of this.idleEvictionTimers.keys()) {
      this.clearIdleEvictionTimer(key);
    }
    if (!options.processExiting && this.inFlight.size > 0) {
      const pending = Array.from(this.inFlight.values());
      this.inFlight.clear();
      const settled = await Promise.allSettled(pending);
      for (const result of settled) {
        if (result.status === "fulfilled" && result.value?.client) {
          result.value.client.shutdown({ fast: true }).catch(() => {
          });
        }
      }
    } else {
      this.inFlight.clear();
    }
    const aliveClients = this.getAliveClientCount();
    await Promise.allSettled(Array.from(this.clients.values(), (client) => Promise.resolve().then(() => client.shutdown(options))));
    return aliveClients;
  }
  /** After `lsp_service_reset`: every client generation is gone. */
  clearAfterShutdown() {
    this.clients.clear();
    this.broken.clear();
    this.lastSpawnVerdict.clear();
    this.workspaceProbeLogged.clear();
    this.warmStartLogged.clear();
  }
};

// dist/clients/lsp/aux-notify-pacer.js
var NOTIFY_BACKPRESSURE_BROKEN_AFTER = 3;
function notifyWriteBudgetMs() {
  return positiveIntEnv("PI_LENS_LSP_NOTIFY_BUDGET_MS", 2e3, MAX_TIMER_DELAY_MS);
}
var NOTIFY_WEDGED_BUDGET_MULTIPLIER = 5;
function notifyWedgedMs() {
  return notifyWriteBudgetMs() * NOTIFY_WEDGED_BUDGET_MULTIPLIER;
}
var NOTIFY_WEDGED_EWMA_MULTIPLIER = 2;
var NOTIFY_WEDGED_CAP_MS = 6e4;
function notifyWedgedCapMs() {
  return positiveIntEnv("PI_LENS_LSP_NOTIFY_WEDGED_CAP_MS", NOTIFY_WEDGED_CAP_MS, MAX_TIMER_DELAY_MS);
}
function notifyStallCpuSampleMs() {
  return positiveIntEnv("PI_LENS_LSP_NOTIFY_STALL_CPU_SAMPLE_MS", 1200);
}
var NOTIFY_STALL_CPU_BUSY_FLOOR_PERCENT = 10;
var AuxNotifyPacer = class _AuxNotifyPacer {
  registry;
  /**
   * #743: consecutive per-server notify-write timeout count, keyed by
   * "serverId:normalizedRoot" — the SAME identity as {@link LSPState.broken}
   * and {@link demonstratedReadyKeyFor}. A server that backpressures its stdin
   * write {@link NOTIFY_BACKPRESSURE_BROKEN_AFTER} times in a row is demoted
   * into the broken cooldown (see {@link recordNotifyWriteBackpressure}); any
   * successful write clears its entry.
   */
  notifyWriteBackpressureStreak = /* @__PURE__ */ new Map();
  /**
   * #2358: EWMA of one auxiliary's per-document drain latency
   * (ms per unacknowledged write), keyed by "serverId:normalizedRoot".
   *
   * Updated from DRAINED notify barriers only: the round-trip proves the
   * server processed its `outstanding` backlog, and
   * duration / outstanding is the per-write service time a single-threaded
   * scanner actually achieves under load. The breaker grants a wedged write
   * `k x ewma x unacked` of patience from it, so a slow-but-alive scanner is
   * not killed at the fixed window by construction (#2358).
   *
   * Cleared by the service teardown (via `session_start`) like the rest of
   * the breaker state; a stale throughput estimate from a previous session's
   * client must not price the next one.
   */
  auxNotifyDrainLatencyEwma = /* @__PURE__ */ new Map();
  /**
   * #1714: unacknowledged auxiliary document notifies per server key
   * ("serverId:normalizedRoot" — the same identity as every other gate here).
   *
   * `unacked` counts notifies ISSUED to this client that the server has not yet
   * been proven to have PROCESSED. It rises with each write the sweep hands over
   * and falls only when a drain barrier round-trips (see {@link paceAuxNotify}).
   * `drain` holds the one in-flight barrier so a burst shares a single
   * round-trip instead of each touch sending its own.
   *
   * `gateOpen` is the fail-open latch. A scanner that will not answer the
   * barrier inside the caller's budget has stopped being a pacing problem and
   * become a stall, which #743's write deadline, streak and wedge timer already
   * own — and they own it by DEMOTING and respawning, which pacing can never do.
   * Once latched, this gate steps aside for the rest of the client's life and
   * every notify takes the pre-#1714 path. It re-arms on the only event that
   * means the stall is over: a new client generation, which gets a new record.
   *
   * Cleared wholesale by the service teardown (`session_start` runs through it),
   * by {@link demoteForNotifyStall}, and per key whenever the client identity
   * changes, so no count can outlive the client it describes.
   */
  auxNotifyInflight = /* @__PURE__ */ new Map();
  /**
   * #1459: the ONE outstanding auxiliary notify write per server key
   * ("serverId:normalizedRoot"). A `reopenOnResync` scanner re-parses the whole
   * file on every `didOpen`, so a `clientScope: "all"` sweep that fans out
   * across a neighbour set pushes N full re-scans at it inside a few
   * milliseconds; its stdin stops draining and the #743 write deadline expires
   * for each one, which walked the breaker open in three touches. The gate keeps
   * a sweep to one in-flight resync per auxiliary: while one is outstanding the
   * next touch DEFERS its write and reports the server as uncovered instead of
   * adding to the flood. `startedAt` dates the outstanding write so a write that
   * never lands is still demoted (see {@link demoteForNotifyStall}).
   */
  outstandingAuxNotifyWrites = /* @__PURE__ */ new Map();
  /**
   * #2356: auxiliary clients removed by the notify-stall breaker are a
   * temporary absence, not a missing scanner. Keep the demotion identity after
   * deleting the client so the turn-end late-coverage probe can re-arm the
   * pending pair until a replacement is published (or its existing bounded
   * re-arm ceiling is reached). A successful replacement removes the marker.
   */
  static MAX_NOTIFY_STALL_DEMOTIONS = 50;
  notifyStallDemotions = new BoundedFifoMap(_AuxNotifyPacer.MAX_NOTIFY_STALL_DEMOTIONS);
  constructor(registry) {
    this.registry = registry;
  }
  /**
   * #6235: send one document notify to one server, paced. The caller says
   * what to send and how long it may wait; the order below is the pacer's.
   *
   * An auxiliary with a resolved key (#1459, #1714) first waits on the drain
   * barrier, then for its one resync slot from what is left of
   * `queueWaitMs`. A slot still taken past that is a deferral: nothing is
   * sent and `lsp_notify_resync_deferred` names the blocking write's age. The
   * write is then counted toward the backlog, the slot is released on the
   * write's own settle, and a write that lands late but inside the wedge
   * window retracts the timeout it was charged for. Every server (#743):
   * a write that lands clears the write-timeout streak, and one that times
   * out (not one that rejects) adds a strike.
   *
   * `send` is called inside the guard, so a synchronous throw reads as a
   * rejected write rather than rejecting the caller.
   */
  async write(request, send) {
    const { key: clientKey, entry, filePath, queueWaitMs, context } = request;
    const budget = request.budgetMs;
    const gated = isAuxiliary(entry.info) && clientKey !== void 0;
    let slot;
    if (gated && clientKey) {
      const barrierStartedAt = Date.now();
      await this.paceAuxNotify(clientKey, entry, filePath, queueWaitMs, {
        source: context.source,
        clientScope: context.clientScope
      });
      const slotWaitMs = Math.max(0, queueWaitMs - (Date.now() - barrierStartedAt));
      const claim = await this.claimAuxNotifySlot(clientKey, entry, filePath, slotWaitMs);
      if ("outstandingMs" in claim) {
        logLatency({
          type: "phase",
          phase: "lsp_notify_resync_deferred",
          filePath: normalizeMapKey(filePath),
          // The age of ANOTHER writer's outstanding write, not time this
          // caller spent (#5379).
          ageMs: claim.outstandingMs,
          metadata: {
            serverId: entry.info.id,
            source: context.source,
            clientScope: context.clientScope,
            reason: "outstanding_write",
            outstandingMs: claim.outstandingMs,
            queueWaitMs
          }
        });
        return { outcome: "deferred", outstandingMs: claim.outstandingMs };
      }
      slot = claim;
    }
    let wrote;
    let rejected = false;
    try {
      const writeStartedAt = Date.now();
      const writePromise = send();
      if (gated && clientKey) {
        this.noteAuxNotifyIssued(clientKey, entry.client);
      }
      if (slot && clientKey) {
        const client = entry.client;
        const release = slot.release;
        void writePromise.then(() => {
          release();
          const outstandingMs = Date.now() - writeStartedAt;
          if (outstandingMs > budget && outstandingMs <= this.auxNotifyWedgeBudgetMs(clientKey)) {
            this.retractNotifyWriteBackpressure(clientKey, entry.info.id, filePath, outstandingMs, client);
          }
        }, release);
      }
      wrote = await withDeadline(writePromise, {
        ms: budget,
        onTimeout: "undefined",
        onReject: "propagate"
      });
    } catch {
      rejected = true;
      slot?.release();
    }
    if (wrote === true) {
      if (clientKey)
        this.forgetStreak(clientKey);
      return { outcome: "landed" };
    }
    if (wrote === false)
      return { outcome: "superseded" };
    if (rejected)
      return { outcome: "rejected" };
    this.recordNotifyWriteBackpressure(clientKey, entry, filePath);
    return { outcome: "timedOut" };
  }
  /**
   * #6235: the workspace sweep's pre-open, which writes `didOpen` outside
   * `write` and so meets neither the slot nor the drain barrier (#1714).
   * An auxiliary already at its backlog ceiling is left out of the burst
   * (`send` is not called); otherwise a write `send` reports as delivered
   * (anything but `false`) is charged to the backlog. Pass `key` only for
   * an auxiliary whose root resolved; any other server is sent uncounted.
   */
  async preOpen(key, entry, send) {
    if (key && this.auxNotifyBacklogAtCeiling(key, entry))
      return;
    const sent = await send();
    if (key && sent !== false)
      this.noteAuxNotifyIssued(key, entry.client);
  }
  /** The client registry's hook: a retired generation's outstanding write. */
  releaseWrite(key) {
    this.releaseOutstandingAuxNotifyWrite(key);
  }
  /** Release every outstanding write (the service shutdown, before and after the clients go). */
  releaseWrites() {
    for (const [key, token] of this.outstandingAuxNotifyWrites) {
      this.releaseOutstandingAuxNotifyWrite(key, token);
    }
  }
  /** The client registry's hook: a retired generation's backlog and latency. */
  forgetBacklog(key) {
    this.auxNotifyInflight.delete(key);
    this.auxNotifyDrainLatencyEwma.delete(key);
  }
  /** #3537: a retired client's consecutive-timeout streak (`forgetReadiness`). */
  forgetStreak(key) {
    this.notifyWriteBackpressureStreak.delete(key);
  }
  /** When this key's client was demoted for a notify stall, if it still is. */
  stallDemotedAt(key) {
    return this.notifyStallDemotions.get(key);
  }
  clearStallDemotion(key) {
    this.notifyStallDemotions.delete(key);
  }
  /**
   * The service shutdown, after every client is gone. The write-timeout
   * streak is not cleared here; the registration drop (`forgetReadiness`)
   * removes it, as before #6235.
   */
  reset() {
    this.releaseWrites();
    this.notifyStallDemotions.clear();
    this.auxNotifyDrainLatencyEwma.clear();
    this.auxNotifyInflight.clear();
  }
  /** Release a notify token and its timer when its client generation retires. */
  releaseOutstandingAuxNotifyWrite(key, token) {
    const current = this.outstandingAuxNotifyWrites.get(key);
    if (!current || token !== void 0 && current !== token)
      return;
    clearTimeout(current.wedgeTimer);
    this.outstandingAuxNotifyWrites.delete(key);
    current.resolveSettled();
  }
  /**
   * #743: record one notify-write timeout for a server and, once it has stalled
   * {@link NOTIFY_BACKPRESSURE_BROKEN_AFTER} times in a row, demote it through
   * the EXISTING broken-cooldown map so subsequent sweeps stop re-paying its
   * notify budget on every file. The wedged client is also evicted: an alive
   * client is reused before the broken check in {@link ensureClientForServer},
   * so the cooldown only bites once the stale client is gone. `key` is
   * "serverId:normalizedRoot" (the broken-map identity); undefined when the
   * server's root could not be resolved, in which case there is nothing to key.
   */
  recordNotifyWriteBackpressure(key, entry, filePath) {
    if (!key)
      return;
    if (this.registry.clients.get(key) !== entry.client)
      return;
    const streak = (this.notifyWriteBackpressureStreak.get(key) ?? 0) + 1;
    if (streak < NOTIFY_BACKPRESSURE_BROKEN_AFTER) {
      this.notifyWriteBackpressureStreak.set(key, streak);
      return;
    }
    this.notifyWriteBackpressureStreak.delete(key);
    void this.demoteNotifyStallCpuGuarded(key, entry, filePath, {
      consecutiveTimeouts: NOTIFY_BACKPRESSURE_BROKEN_AFTER
    });
  }
  /**
   * #2358: liveness-guarded teardown for the STREAK ladder.
   *
   * The wedged-write path ({@link decideNotifyStallTeardown}) keeps its own
   * re-arm loop so a busy server's outstanding write stays un-torn-down; the
   * streak ladder has no write to hold — it simply does not demote, and the
   * next three timeouts re-attempt. Generation-guarded after the await so a
   * client replaced mid-sample is never demoted for a verdict about its
   * predecessor.
   */
  async demoteNotifyStallCpuGuarded(key, entry, filePath, reason) {
    if (this.registry.clients.get(key) !== entry.client)
      return;
    this.registry.clearIdleEvictionTimer(key);
    const verdict = await this.notifyStallCpuVerdict(entry);
    if (verdict.cpuVerdict === "busy") {
      if (this.registry.clients.get(key) === entry.client) {
        this.registry.scheduleIdleEviction(key, entry.info);
      }
      this.logNotifyStallCpuBusy(key, entry, filePath, 0, verdict);
      return;
    }
    if (this.registry.clients.get(key) !== entry.client)
      return;
    this.demoteForNotifyStall(key, entry, filePath, {
      ...reason,
      discriminator: "consecutive-timeouts",
      cpuVerdict: verdict.cpuVerdict
    });
  }
  /**
   * #2358: classify a stalled server's live process CPU.
   *
   * A client with no process handle (a test/mock double, a legacy client)
   * reports "unmeasured" — the caller keeps the pre-#2358 demote-at-budget
   * behavior, because there is no liveness evidence to override it. A sampled
   * process that burns a core is BUSY; anything else is FLAT, including a
   * query that failed to resolve the pid — a server we cannot measure is not
   * proven busy, and the replacement self-heal is cheap.
   */
  async notifyStallCpuVerdict(entry) {
    const pid = entry.client.getProcessPid?.();
    if (pid === void 0 || !(Number.isFinite(pid) && pid > 0)) {
      return { cpuVerdict: "unmeasured", cpuPercent: null };
    }
    const sample = await sampleProcessTreeCpuPercent(pid, notifyStallCpuSampleMs(), NOTIFY_STALL_CPU_BUSY_FLOOR_PERCENT);
    if (!sample.measured) {
      return { cpuVerdict: "unmeasured", cpuPercent: null };
    }
    if (sample.busy) {
      return { cpuVerdict: "busy", cpuPercent: sample.cpuPercent };
    }
    return { cpuVerdict: "flat", cpuPercent: sample.cpuPercent };
  }
  /**
   * #2358: one bounded row per busy defer. Not a failure record — the
   * discrimination succeeded — so it is a plain latency phase; its volume is
   * bounded by the re-arm cadence of one outstanding write (at most the wedge
   * cap divided by the budget, ~6 fires at defaults).
   */
  logNotifyStallCpuBusy(key, entry, filePath, outstandingMs, verdict, extra = {}) {
    emitBounded("lsp_notify_stall_cpu_busy", `${key}:${normalizeMapKey(filePath)}`, {
      type: "phase",
      // A still-outstanding write's age at a stall sample (#5379).
      ageMs: outstandingMs,
      metadata: {
        serverId: entry.info.id,
        clientKey: key,
        outstandingMs,
        cpuPercent: verdict.cpuPercent ?? null,
        ...extra
      }
    }, {
      ledgerKind: "lsp-notify-stall-cpu-busy",
      risingEdgePer: "identity"
    });
  }
  /**
   * #2358: the patience window a wedged auxiliary write earns.
   *
   * max(fixed floor, k x EWMA per-write latency x unacked depth), capped so a
   * busy-but-never-draining server still respawns within the cap. The EWMA
   * comes from DRAINED notify barriers (see {@link noteAuxNotifyDrainLatency});
   * with no history the fixed floor (the pre-#2358 window) stands.
   */
  auxNotifyWedgeBudgetMs(key) {
    let budgetMs = notifyWedgedMs();
    const ewma = this.auxNotifyDrainLatencyEwma.get(key);
    if (ewma !== void 0 && ewma > 0) {
      const unacked = this.auxNotifyInflight.get(key)?.unacked ?? 0;
      budgetMs = Math.max(budgetMs, NOTIFY_WEDGED_EWMA_MULTIPLIER * ewma * unacked);
    }
    return Math.min(budgetMs, notifyWedgedCapMs());
  }
  /**
   * The demotion itself, shared by the #743 consecutive-timeout streak and the
   * #1459 wedged-write rule. Both mean the same thing — this client's input path
   * is not moving — and both need the same teardown.
   */
  demoteForNotifyStall(key, entry, filePath, reason) {
    if (this.registry.clients.get(key) !== entry.client)
      return;
    this.registry.coolDown(key, BROKEN_BASE_COOLDOWN_MS);
    this.notifyStallDemotions.set(key, Date.now());
    void entry.client.shutdown().catch(() => {
    });
    this.registry.retireClient(key);
    logLatency({
      type: "phase",
      phase: "lsp_notify_backpressure_broken",
      filePath: normalizeMapKey(filePath),
      durationMs: 0,
      metadata: {
        serverId: entry.info.id,
        cooldownMs: BROKEN_BASE_COOLDOWN_MS,
        ...reason
      }
    });
  }
  /**
   * #1459: the caller's write deadline is a LATENCY bound, not a health verdict.
   * A scanner whose `didOpen` lands a second after we stopped waiting is slow,
   * not broken, so its late success retracts the timeout it was charged for.
   * Without this, three slow-but-healthy scans in a row opened the breaker and
   * blacked out the security lane for 15 s.
   */
  retractNotifyWriteBackpressure(key, serverId, filePath, outstandingMs, client) {
    if (this.registry.clients.get(key) !== client)
      return;
    const streak = this.notifyWriteBackpressureStreak.get(key);
    if (!streak)
      return;
    const streakAfter = streak - 1;
    if (streakAfter <= 0)
      this.notifyWriteBackpressureStreak.delete(key);
    else
      this.notifyWriteBackpressureStreak.set(key, streakAfter);
    logLatency({
      type: "phase",
      phase: "lsp_notify_write_late_landed",
      filePath: normalizeMapKey(filePath),
      durationMs: outstandingMs,
      metadata: { serverId, outstandingMs, streakAfter }
    });
  }
  /**
   * #1714: record that one more document notify went to this auxiliary.
   *
   * Counted at ISSUE time, not on the write's settle: the backlog the sweep
   * builds is what the server still has to read, and a write that has not landed
   * yet is part of it. A client-identity change resets the count, because a
   * respawned server carries none of its predecessor's backlog.
   */
  noteAuxNotifyIssued(key, client) {
    const record2 = this.auxNotifyInflight.get(key);
    if (record2 && record2.client === client) {
      record2.unacked += 1;
      return;
    }
    this.auxNotifyInflight.set(key, { client, unacked: 1 });
  }
  /**
   * #2358: fold one DRAINED notify barrier's per-write latency into the
   * per-key EWMA. A drained round-trip proves the server processed its
   * `outstanding` backlog after the ping; duration / outstanding is the
   * per-document service time the single-threaded scanner actually achieves
   * under load, which is exactly what a busy-server patience window must be
   * priced from (#2358's evidence: an 855 ms per-answer server with an
   * 8-write backlog, able to drain in 10-20 s while healthy).
   */
  noteAuxNotifyDrainLatency(key, durationMs, outstanding, record2) {
    if (!(outstanding > 0 && durationMs > 0))
      return;
    if (record2 && this.auxNotifyInflight.get(key) !== record2)
      return;
    const perWriteMs = durationMs / outstanding;
    const prev = this.auxNotifyDrainLatencyEwma.get(key);
    this.auxNotifyDrainLatencyEwma.set(key, prev === void 0 ? perWriteMs : 0.5 * perWriteMs + 0.5 * prev);
  }
  /**
   * #2358: decide whether a wedged notify write's teardown really fires.
   *
   * Before #2358 the breaker killed a server whose write stayed outstanding
   * past a FIXED window, conflating a dead input path with a busy scanner
   * draining a burst — the live opengrep kill at #2358's head. The decision
   * now has two guards, and the record names which one fired:
   *
   * - the window is ADAPTIVE — max(fixed floor, k x EWMA per-write latency x
   *   unacked depth), capped at {@link notifyWedgedCapMs} — so a server that
   *   historically answers in 855 ms with 8 writes queued earns 13.7 s (k=2),
   *   not 10 s;
   * - past the window, the server's process CPU is sampled twice; a BUSY
   *   server is left alone (the write stays outstanding and the caller re-arms
   *   this timer), a FLAT or unmeasured one is torn down.
   *
   * The hard cap still kills: a busy server that cannot drain inside it is
   * damaged, and the replacement is the self-heal the breaker exists to
   * provide.
   */
  async decideNotifyStallTeardown(key, entry, filePath, token) {
    if (this.registry.clients.get(key) !== entry.client || this.outstandingAuxNotifyWrites.get(key) !== token) {
      throw new Error("stale notify generation");
    }
    const outstandingMs = Date.now() - token.startedAt;
    const armedBudgetMs = token.armedBudgetMs;
    if (outstandingMs >= notifyWedgedCapMs()) {
      return {
        action: "demote",
        reason: {
          outstandingMs,
          discriminator: "cap-exceeded",
          budgetMs: armedBudgetMs
        }
      };
    }
    const verdict = await this.notifyStallCpuVerdict(entry);
    if (this.registry.clients.get(key) !== entry.client || this.outstandingAuxNotifyWrites.get(key) !== token) {
      throw new Error("stale notify generation");
    }
    if (verdict.cpuVerdict === "busy") {
      this.logNotifyStallCpuBusy(key, entry, filePath, outstandingMs, verdict, {
        budgetMs: armedBudgetMs
      });
      return { action: "rearm", budgetMs: this.auxNotifyWedgeBudgetMs(key) };
    }
    return {
      action: "demote",
      reason: {
        outstandingMs,
        discriminator: verdict.cpuVerdict === "unmeasured" ? "budget-exceeded" : "budget-exceeded-cpu-flat",
        budgetMs: armedBudgetMs,
        ewmaInputMs: this.auxNotifyDrainLatencyEwma.get(key),
        unackedDepth: this.auxNotifyInflight.get(key)?.unacked ?? 0,
        cpuVerdict: verdict.cpuVerdict,
        cpuPercent: verdict.cpuPercent ?? null
      }
    };
  }
  /**
   * #1714: is this auxiliary already holding as many documents as it may?
   *
   * Read by the sweep's PRE-OPEN pass, which writes `didOpen` directly instead
   * of going through `touchFile` and so meets neither the #1459 slot gate nor
   * the drain barrier. Pre-opening is explicitly best-effort — the file's own
   * `touchFile` opens it a moment later, through the barrier — so a backlogged
   * scanner is simply left out of the warm-up burst rather than handed a second
   * copy of every file in the chunk.
   */
  auxNotifyBacklogAtCeiling(key, entry) {
    const record2 = this.auxNotifyInflight.get(key);
    if (!record2 || record2.client !== entry.client)
      return false;
    if (record2.gateOpen)
      return false;
    return record2.unacked >= serverTraits(entry.info).notifyInflightLimit;
  }
  /**
   * #1714: hold the next notify until this auxiliary has proven it PROCESSED the
   * ones already sent. Returns when the caller may write — it never refuses.
   *
   * Under the limit there is nothing to prove, so the common case returns without
   * awaiting anything and the sweep runs at full speed. At the limit the gate
   * sends ONE request round-trip (`pingLiveness`, #1277,
   * clients/lsp/client.ts:2577).
   *
   * WHY A REPLY PROVES PROCESSING, measured rather than assumed, and declared
   * as the `replyOrdering: "single-task-ordered"` trait on the row that was
   * measured (#1722, #1756 stage 1). ast-grep-lsp is tower-lsp-server and
   * drains its message stream in order on one task, so a request written after
   * N `didOpen`s is answered after those N are scanned. Live probe against the
   * real binary, 30 real repository files:
   *
   *   idle `workspace/symbol` reply        0 ms
   *   after 30 didOpens                 2263 ms, 29 of 30 publishes already in
   *   all 30 processed                  2330 ms
   *
   *   idle `textDocument/hover` reply      1 ms
   *   after 30 didOpens                 2086 ms, 29 of 30 publishes already in
   *
   * Idle-zero to loaded-seconds, landing within one document of the whole
   * backlog, is the ordering property this gate needs; one document of slack is
   * immaterial against a ceiling of 4 to 8.
   *
   * A server that answered requests off a SEPARATE task would not give this
   * proof, and one that declares `replyOrdering: "threaded"` is therefore
   * stepped over below rather than round-tripped. What kept such a server safe
   * BEFORE the trait existed is NOT the fail-open latch: the latch never arms
   * for it. It answered the barrier instantly, `unacked` reset, and the gate
   * stayed inert for the whole sweep. Safety comes from the outcome that
   * inertness produces — the notify sequence is exactly the pre-#1714 one, and
   * #743's write deadline, backpressure streak and wedge timer own the stall
   * the same way they did before this change. The throttle buys such a server
   * nothing; it also costs it nothing. Declaring the trait reaches that same
   * end state without spending the round-trip, and `unmeasured` — the default,
   * and every server that has not been probed — keeps the barrier armed
   * exactly as before, so an unmeasured server is never granted a pacing
   * change by omission.
   *
   * The wait is bounded by the CALLER's remaining budget, never by a schedule of
   * its own: every waiter gives the shared round-trip only `waitMs`, so a caller
   * that asked for a 1 s touch still gets one.
   *
   * A waiter whose budget runs out does NOT defer the file. It latches the gate
   * open and falls through to the write. Pacing exists to stop a healthy-but-slow
   * scanner drowning; a scanner that will not answer at all is a stall, and #743's
   * write deadline, backpressure streak and wedge timer already own that case —
   * they demote and respawn it, which is the self-heal that recovered the live
   * session. Deferring instead withheld the write, accrued no strike, and left
   * the sweep with no exit.
   *
   * Fails OPEN for a client with no liveness round-trip: unmeasurable is not the
   * same as backlogged, and the codebase already reads this capability as
   * `pingLiveness?.() ?? true` (clients/lsp/client.ts:281). Every real client
   * provides it.
   */
  async paceAuxNotify(key, entry, filePath, waitMs, context) {
    const record2 = this.auxNotifyInflight.get(key);
    if (!record2)
      return;
    if (record2.client !== entry.client) {
      this.auxNotifyInflight.delete(key);
      return;
    }
    if (record2.gateOpen)
      return;
    const traits = serverTraits(entry.info);
    const limit = traits.notifyInflightLimit;
    if (record2.unacked < limit)
      return;
    const ping = traits.replyOrdering === "threaded" ? void 0 : entry.client.pingLiveness;
    if (!ping) {
      record2.unacked = 0;
      return;
    }
    if (waitMs <= 0) {
      this.openAuxNotifyGate(key, entry, filePath, context, {
        unacked: record2.unacked,
        limit,
        waitMs,
        durationMs: 0
      });
      return;
    }
    if (!record2.drain) {
      const startedAt = Date.now();
      const outstanding = record2.unacked;
      const client = entry.client;
      const barrier = (async () => {
        let drained2 = false;
        try {
          drained2 = await ping.call(client, waitMs);
        } catch {
          drained2 = false;
        }
        const current = this.auxNotifyInflight.get(key);
        if (current === record2 && current.client === client) {
          current.drain = void 0;
          if (drained2)
            current.unacked = Math.max(0, current.unacked - outstanding);
        }
        const durationMs = Date.now() - startedAt;
        if (drained2)
          this.noteAuxNotifyDrainLatency(key, durationMs, outstanding, record2);
        this.noteDrainBarrierOutcome(key, entry, filePath, context, {
          unacked: outstanding,
          limit,
          waitMs,
          durationMs,
          outcome: drained2 ? "drained" : "stalled"
        });
        return drained2;
      })();
      barrier.catch(() => {
      });
      record2.drain = barrier;
      record2.stallLogged = false;
    }
    const waitStartedAt = Date.now();
    const drained = await withDeadline(record2.drain, {
      ms: waitMs,
      onTimeout: "undefined",
      onReject: "undefined"
    });
    if (drained !== true) {
      this.openAuxNotifyGate(key, entry, filePath, context, {
        unacked: record2.unacked,
        limit,
        waitMs,
        durationMs: Date.now() - waitStartedAt
      });
    }
  }
  /**
   * #1714: stop pacing this client and hand it to the breaker.
   *
   * Latched, not cooled down — a timer here would be a schedule of this gate's
   * own, and it would race the caller's cadence. The latch clears only when the
   * record does: a demotion ({@link demoteForNotifyStall}), a client-identity
   * change, or the service teardown. Every one of those means a new server
   * process, which is the only event that makes the old backlog meaningless.
   */
  openAuxNotifyGate(key, entry, filePath, context, detail) {
    const record2 = this.auxNotifyInflight.get(key);
    if (record2 && record2.client === entry.client) {
      record2.gateOpen = true;
    }
    this.noteDrainBarrierOutcome(key, entry, filePath, context, {
      ...detail,
      outcome: "stalled"
    });
  }
  /**
   * #1714: emit at most ONE record per barrier. A stalled barrier can be
   * abandoned by every file left in the sweep, and one row per file would turn a
   * single stuck scanner into hundreds of identical records.
   */
  noteDrainBarrierOutcome(key, entry, filePath, context, detail) {
    const record2 = this.auxNotifyInflight.get(key);
    if (detail.outcome === "stalled" && record2) {
      if (record2.stallLogged)
        return;
      record2.stallLogged = true;
    }
    this.logDrainBarrier(key, entry, filePath, context, detail);
  }
  /**
   * #1714: one row per barrier, not per waiter — a burst of N notifies produces
   * at most one round-trip and one record, so the volume is bounded by the sweep
   * divided by the limit. Names the server and the file that hit the ceiling, so
   * "which scanner is falling behind" survives aggregation.
   */
  logDrainBarrier(key, entry, filePath, context, detail) {
    if (detail.outcome === "stalled") {
      incrementDegradationCount({
        kind: "lsp-notify-inflight-stall",
        subject: `${entry.info.id}:${normalizeMapKey(filePath)}`,
        reason: `notify barrier stalled with ${detail.unacked} unacknowledged writes`
      });
    }
    logLatency({
      type: "phase",
      phase: "lsp_notify_inflight_barrier",
      filePath: normalizeMapKey(filePath),
      durationMs: detail.durationMs,
      metadata: {
        serverId: entry.info.id,
        clientKey: key,
        source: context.source,
        clientScope: context.clientScope,
        ...detail
      }
    });
  }
  /**
   * #1459: take this auxiliary's resync slot, waiting up to `budgetMs` for it.
   *
   * The gate is a QUEUE, not a drop: a healthy scanner accepts a `didOpen` in
   * milliseconds, so a sweep's neighbours take their turns one after another and
   * every file still gets scanned — what the gate prevents is N simultaneous
   * full re-scans flooding one stdin. Only a scanner that cannot accept a write
   * inside the budget makes a waiter give up, and giving up is reported as a
   * coverage gap rather than pushed anyway.
   *
   * The slot is CLAIMED SYNCHRONOUSLY: the check and the insert sit in one
   * uninterrupted run of statements, and the returned handle owns the entry. A
   * version that returned "the slot looks free, go write" and let the caller
   * insert its own record after an `await` was not a gate at all — when the
   * holder's write landed, every waiter woke in the same microtask batch, each
   * read an empty map, and all of them wrote at once (measured: one write at t=0,
   * then a five-wide flood at t=50 for six touches). That is #1459's own root
   * cause rebuilt inside the fix for it.
   *
   * Returns a handle with `release()` (call on the write's settle, idempotent), or
   * a verdict naming how long the blocking write has been outstanding.
   */
  async claimAuxNotifySlot(clientKey, entry, filePath, budgetMs) {
    const deadline = Date.now() + budgetMs;
    for (; ; ) {
      const outstanding = this.outstandingAuxNotifyWrites.get(clientKey);
      if (outstanding && outstanding.client !== entry.client) {
        this.releaseOutstandingAuxNotifyWrite(clientKey, outstanding);
      } else if (outstanding) {
        const outstandingMs = Date.now() - outstanding.startedAt;
        const remainingMs = deadline - Date.now();
        if (remainingMs <= 0)
          return { outstandingMs };
        await withDeadline(outstanding.settled, {
          ms: remainingMs,
          onTimeout: "undefined",
          onReject: "undefined"
        });
        continue;
      }
      const current = this.registry.clients.get(clientKey);
      if (current !== entry.client) {
        return { outstandingMs: 0 };
      }
      let resolveSettled;
      const settled = new Promise((resolve3) => {
        resolveSettled = resolve3;
      });
      const token = {
        startedAt: Date.now(),
        client: entry.client,
        settled,
        armedBudgetMs: 0,
        // SAFETY: the handle is a torn-initialized placeholder. It is armed
        // a beat later in this same atomic claim (no await in between) and
        // thereafter only ever written by this token's own fire/release
        // closures, so the placeholder value is never read by anyone.
        wedgeTimer: void 0,
        resolveSettled: () => resolveSettled?.()
      };
      const fireWedge = async () => {
        if (this.outstandingAuxNotifyWrites.get(clientKey) !== token || this.registry.clients.get(clientKey) !== entry.client) {
          this.releaseOutstandingAuxNotifyWrite(clientKey, token);
          return;
        }
        let decision;
        try {
          decision = await this.decideNotifyStallTeardown(clientKey, entry, filePath, token);
        } catch {
          decision = {
            action: "demote",
            reason: {
              outstandingMs: Date.now() - token.startedAt,
              discriminator: "budget-exceeded",
              budgetMs: token.armedBudgetMs
            }
          };
        }
        if (this.outstandingAuxNotifyWrites.get(clientKey) !== token || this.registry.clients.get(clientKey) !== entry.client) {
          this.releaseOutstandingAuxNotifyWrite(clientKey, token);
          return;
        }
        if (decision.action === "demote") {
          this.demoteForNotifyStall(clientKey, entry, filePath, decision.reason);
          resolveSettled?.();
          return;
        }
        token.wedgeTimer = setTimeout(() => void fireWedge(), decision.budgetMs);
        token.wedgeTimer.unref?.();
      };
      token.armedBudgetMs = this.auxNotifyWedgeBudgetMs(clientKey);
      token.wedgeTimer = setTimeout(() => void fireWedge(), token.armedBudgetMs);
      token.wedgeTimer.unref?.();
      this.outstandingAuxNotifyWrites.set(clientKey, token);
      return {
        release: () => {
          this.releaseOutstandingAuxNotifyWrite(clientKey, token);
        }
      };
    }
  }
};

// dist/clients/lsp/workspace-sweep.js
import * as nodeFs2 from "node:fs";
import fs2 from "node:fs/promises";
import os from "node:os";
import path5 from "node:path";

// dist/clients/lsp/inferred-project.js
import * as path4 from "node:path";

// dist/clients/lsp/environment-gap.js
import * as fs from "node:fs";
import { isBuiltin } from "node:module";
import * as path3 from "node:path";
var ENVIRONMENT_GAP_MARKER = "no dependency install resolved for this workspace";
var ENVIRONMENT_GAP_NOTICE = `[${ENVIRONMENT_GAP_MARKER}; install the project's dependencies (npm ci, pnpm install, \u2026) and the server picks them up on its next restart]`;
var TYPESCRIPT_DIAGNOSTIC_SOURCES = /* @__PURE__ */ new Set(["typescript", "ts", "tsserver"]);
function isTypeScriptSourcedDiagnostic(d) {
  return TYPESCRIPT_DIAGNOSTIC_SOURCES.has((d.source ?? "").toLowerCase());
}
var TYPESCRIPT_SERVER_ID = "typescript";
var ENV_NODE_MODULES_WALK_MAX_LEVELS = 32;
var NODE_GLOBALS = /* @__PURE__ */ new Set([
  "process",
  "Buffer",
  "require",
  "module",
  "exports",
  "__dirname",
  "__filename",
  "global",
  "setTimeout",
  "clearTimeout",
  "setInterval",
  "clearInterval",
  "setImmediate",
  "clearImmediate",
  "queueMicrotask",
  "structuredClone",
  "URL",
  "URLSearchParams",
  "TextEncoder",
  "TextDecoder",
  "AbortController",
  "AbortSignal",
  "fetch",
  "performance"
]);
var MISSING_MODULE = /^Cannot find module '([^']+)'/;
var MISSING_NAMESPACE = /^Cannot find namespace '([^']+)'/;
var MISSING_NAME = /^Cannot find name '([^']+)'/;
var NODE_NAMESPACE = "NodeJS";
var ENVIRONMENT_GAP_CODES = /* @__PURE__ */ new Set([2307, 2503, 2304, 2580, 2591]);
var DECLARING_FIELDS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies"
];
function packageNameOf(specifier) {
  if (specifier.startsWith("@"))
    return /^@[^/]+\/[^/]+/.exec(specifier)?.[0];
  return specifier.split("/")[0];
}
var PACKAGE_NAME = /^(?:@[A-Za-z0-9~-][\w.~-]*\/)?[A-Za-z0-9~-][\w.~-]*$/;
function admitPackageName(names, name) {
  if (PACKAGE_NAME.test(name))
    names.add(name);
}
function declaredPackageNames(startDir) {
  const names = /* @__PURE__ */ new Set();
  for (const dir of walkUpDirs(startDir, {
    maxDepth: ENV_NODE_MODULES_WALK_MAX_LEVELS
  })) {
    try {
      const read = readProjectJson(path3.join(dir, "package.json"));
      if (read.kind !== "ok")
        continue;
      const manifest = read.value;
      for (const field of DECLARING_FIELDS) {
        const declared = manifest[field];
        if (typeof declared !== "object" || declared === null)
          continue;
        if (Array.isArray(declared))
          continue;
        for (const name of Object.keys(declared)) {
          admitPackageName(names, name);
          if (!name.startsWith("@types/"))
            continue;
          const stem = name.slice("@types/".length);
          admitPackageName(names, stem.includes("__") ? `@${stem.replace("__", "/")}` : stem);
        }
      }
    } catch {
    }
  }
  return names;
}
function environmentGapKind(diagnostic) {
  if (diagnostic.severity !== 1)
    return void 0;
  if (!isTypeScriptSourcedDiagnostic(diagnostic))
    return void 0;
  if (diagnostic.serverId !== void 0 && diagnostic.serverId !== TYPESCRIPT_SERVER_ID)
    return void 0;
  const code = Number(diagnostic.code);
  if (!ENVIRONMENT_GAP_CODES.has(code))
    return void 0;
  const message = diagnostic.message.trim();
  if (code === 2307) {
    const specifier = MISSING_MODULE.exec(message)?.[1];
    return specifier === void 0 ? void 0 : { code, specifier };
  }
  if (code === 2503) {
    return MISSING_NAMESPACE.exec(message)?.[1] === NODE_NAMESPACE ? { code } : void 0;
  }
  const name = MISSING_NAME.exec(message)?.[1];
  return name !== void 0 && NODE_GLOBALS.has(name) ? { code } : void 0;
}
function hasResolvableNodeModules(startDir, stat = (candidate) => fs.statSync(candidate)) {
  let last;
  for (const dir of walkUpDirs(startDir, {
    maxDepth: ENV_NODE_MODULES_WALK_MAX_LEVELS
  })) {
    last = dir;
    try {
      stat(path3.join(dir, "node_modules"));
      return true;
    } catch (err) {
      if (err?.code !== "ENOENT") {
        return true;
      }
    }
  }
  return last === void 0 || path3.dirname(last) !== last;
}
function demoteEnvironmentGapDiagnostics(diagnostics, options) {
  const candidates = /* @__PURE__ */ new Map();
  for (const diagnostic of diagnostics) {
    const kind = environmentGapKind(diagnostic);
    if (kind !== void 0)
      candidates.set(diagnostic, kind);
  }
  if (candidates.size === 0)
    return diagnostics;
  const startDir = options.startDir ?? path3.dirname(realpathOrResolve(options.filePath));
  if (hasResolvableNodeModules(startDir, options.stat))
    return diagnostics;
  let declared;
  const admitted = /* @__PURE__ */ new Map();
  for (const [diagnostic, { code, specifier }] of candidates) {
    if (specifier !== void 0 && !isBuiltin(specifier)) {
      declared ??= declaredPackageNames(startDir);
      const name = packageNameOf(specifier);
      if (name === void 0 || !declared.has(name))
        continue;
    }
    admitted.set(diagnostic, code);
  }
  if (admitted.size === 0)
    return diagnostics;
  const startedAt = Date.now();
  const counts = /* @__PURE__ */ new Map();
  const demoted = diagnostics.map((diagnostic) => {
    const kind = admitted.get(diagnostic);
    if (kind === void 0)
      return diagnostic;
    counts.set(kind, (counts.get(kind) ?? 0) + 1);
    return {
      ...diagnostic,
      severity: 2,
      message: `${diagnostic.message} ${ENVIRONMENT_GAP_NOTICE}`
    };
  });
  for (const [code, count] of counts) {
    incrementDegradationCount({
      kind: "lsp-environment-gap-demoted",
      subject: String(code),
      reason: `TS${code} from a root with no resolvable node_modules: the finding keeps its line and loses blocking authority while the dependencies are absent`,
      metadata: { code, count, filePath: options.filePath }
    });
  }
  logLatency({
    type: "phase",
    phase: "lsp_environment_gap_demote",
    filePath: options.filePath,
    durationMs: Date.now() - startedAt,
    metadata: {
      demoted: demoted.length - (diagnostics.length - admitted.size),
      considered: diagnostics.length,
      codes: [...counts.keys()].sort((a, b) => a - b).join(",")
    }
  });
  return demoted;
}

// dist/clients/lsp/inferred-project.js
var INFERRED_PROJECT_MARKER = "not in any tsconfig project \u2014 checked with inferred settings";
function isTsProjectFile(filePath) {
  return isJstsFactFile(filePath);
}
function suggestTsconfigInclude(filePath, cwd) {
  const relative = toProjectRelativePath(filePath, cwd);
  if (path4.posix.isAbsolute(relative) || /^[A-Za-z]:/.test(relative)) {
    const dir = relative.slice(0, relative.lastIndexOf("/"));
    return dir ? `${dir}/**` : relative;
  }
  const segments = relative.split("/").filter(Boolean);
  return segments.length > 1 ? `${segments[0]}/**` : relative;
}
function inferredProjectNotice(filePath, cwd) {
  return `[${INFERRED_PROJECT_MARKER}; add ${suggestTsconfigInclude(filePath, cwd)} to a tsconfig for authoritative checking]`;
}
function applyInferredProjectDemotion(diagnostics, filePath, cwd) {
  if (!diagnostics.some(isDemotableDiagnostic))
    return diagnostics;
  const notice = inferredProjectNotice(filePath, cwd);
  return diagnostics.map((d) => isDemotableDiagnostic(d) ? { ...d, severity: 2, message: `${d.message} ${notice}` } : d);
}
function isDemotableDiagnostic(d) {
  return d.severity === 1 && isTypeScriptSourcedDiagnostic(d);
}
function hasInferredProjectCandidates(diagnostics, filePath) {
  return isTsProjectFile(filePath) && diagnostics.some(isDemotableDiagnostic);
}
async function demoteInferredProjectDiagnostics(diagnostics, options) {
  const { filePath, cwd, service } = options;
  if (!hasInferredProjectCandidates(diagnostics, filePath))
    return diagnostics;
  if (options.signal?.aborted)
    return diagnostics;
  const fetchIdentity = options.fetchIdentity ?? fetchTsserverProjectIdentity;
  const cache = options.identityCache;
  let identity;
  if (cache?.has(filePath)) {
    identity = cache.get(filePath);
  } else if (service === void 0) {
    return diagnostics;
  } else {
    identity = await fetchIdentity(service, filePath);
    cache?.set(filePath, identity);
  }
  if (identity?.projectKind !== "inferred")
    return diagnostics;
  return applyInferredProjectDemotion(diagnostics, filePath, cwd);
}
async function demoteLanguageServerRows(diagnostics, options) {
  const environmentChecked = demoteEnvironmentGapDiagnostics(diagnostics, {
    filePath: options.filePath
  });
  const membership = {
    ...options,
    identityCache: options.identityCache ?? /* @__PURE__ */ new Map()
  };
  const rows = await demoteInferredProjectDiagnostics(environmentChecked, membership);
  return {
    rows,
    replayable: async () => environmentChecked === diagnostics ? rows : demoteInferredProjectDiagnostics(diagnostics, membership)
  };
}
var INFERRED_PROJECT_PROBE_BUDGET = 300;
async function demoteInferredProjectSweepResults(results, cwd, service, signal) {
  const startedAt = Date.now();
  const identityCache = /* @__PURE__ */ new Map();
  const out = [];
  let changed = false;
  let demotedFiles = 0;
  let demotedDiagnostics = 0;
  let budgetExhausted = false;
  let aborted = false;
  for (const result of results) {
    const raw = result.diagnostics ?? [];
    const diagnostics = demoteEnvironmentGapDiagnostics(raw, {
      filePath: result.filePath
    });
    const checked = diagnostics === raw ? result : { ...result, diagnostics };
    if (checked !== result)
      changed = true;
    if (signal?.aborted) {
      aborted = true;
      out.push(checked);
      continue;
    }
    if (identityCache.size >= INFERRED_PROJECT_PROBE_BUDGET && !identityCache.has(result.filePath)) {
      budgetExhausted = true;
      out.push(checked);
      continue;
    }
    const demoted = await demoteInferredProjectDiagnostics(diagnostics, {
      filePath: result.filePath,
      cwd,
      service,
      identityCache,
      signal
    });
    if (demoted === diagnostics) {
      out.push(checked);
      continue;
    }
    changed = true;
    demotedFiles += 1;
    demotedDiagnostics += demoted.filter((d, i) => d !== diagnostics[i]).length;
    out.push({ ...result, diagnostics: demoted });
  }
  if (demotedFiles > 0 || budgetExhausted || aborted) {
    logLatency({
      type: "phase",
      phase: "lsp_inferred_project_demote",
      filePath: cwd,
      durationMs: Date.now() - startedAt,
      metadata: {
        filesConsidered: results.length,
        filesProbed: identityCache.size,
        demotedFiles,
        demotedDiagnostics,
        budgetExhausted,
        aborted
      }
    });
  }
  return changed ? out : results;
}

// dist/clients/lazy-import.js
function createLazyImport(load) {
  let cached;
  return {
    get() {
      return cached ??= Promise.resolve().then(() => load()).catch((err) => {
        cached = void 0;
        throw err;
      });
    },
    resetForTests() {
      cached = void 0;
    }
  };
}

// dist/clients/lsp-lazy.js
var lazyLsp = createLazyImport(() => import("./chunk-B7ZPZXKR.js"));
function warmLspService() {
  return lazyLsp.get();
}
function loadLspService() {
  return warmLspService();
}

// dist/clients/warm-attach.js
var state = { local: true, servedDiagnosticHashes: /* @__PURE__ */ new Map() };
function record(event, cwd, reason, pid, source) {
  logLatency({
    type: "phase",
    phase: "lsp_warm_attach",
    filePath: cwd,
    durationMs: 0,
    metadata: { event, reason, incumbentPid: pid, source }
  });
}
function selectWarmAttachIncumbent(entries, cwd, now = Date.now(), isPidAlive = realIsPidAlive) {
  return selectLivePeerInstances(entries, cwd, now, isPidAlive)[0];
}
async function tryWarmAttachedDiagnostics(file, content, timeoutMs, source = "per-edit", auxiliaryServerIds, sessionId, saved) {
  if (state.local || !state.cwd || !state.incumbentPid)
    return void 0;
  const entries = await readInstanceRegistry();
  const incumbent = selectWarmAttachIncumbent(entries, state.cwd);
  if (incumbent?.pid !== state.incumbentPid) {
    promoteToLocal("incumbent-stale-or-exited");
    return void 0;
  }
  const result = await requestWarmDiagnostics(state.cwd, state.incumbentPid, file, content, timeoutMs, auxiliaryServerIds, sessionId, saved);
  if (!result.available) {
    if (result.reason === "no-listener") {
      recordDegradationOnce({
        kind: "warm-ipc-endpoint-missing",
        subject: diagnosticsIpcPathForCwd(state.cwd, state.incumbentPid),
        reason: "the registry confirms this incumbent is alive but nothing is listening on its derived endpoint \u2014 if pi-lens was upgraded while it was running, restart it"
      });
    }
    promoteToLocal(result.reason);
  } else {
    record("diagnostics-served", file, void 0, state.incumbentPid, source);
  }
  return result;
}
async function tryWarmAttachedCodeActions(file, expectedContentHash, ranges, timeoutMs) {
  if (state.local || !state.cwd || !state.incumbentPid)
    return void 0;
  const result = await requestWarmCodeActions(state.cwd, state.incumbentPid, file, expectedContentHash, ranges, timeoutMs);
  if (result.available) {
    record("code-actions-served", file, void 0, state.incumbentPid);
  } else {
    record("code-actions-skipped", file, result.reason, state.incumbentPid);
  }
  return result;
}
function isWarmAttached() {
  return !state.local && state.incumbentPid !== void 0;
}
function promoteToLocal(reason) {
  if (state.local)
    return;
  const pid = state.incumbentPid;
  state.local = true;
  state.incumbentPid = void 0;
  record("takeover", state.cwd ?? process.cwd(), reason, pid);
}

// dist/clients/lsp/workspace-sweep.js
var SCOPED_DEPENDENCY_TOUCH_MAX = 32;
function warmupTimeoutMs() {
  return positiveIntEnv("PI_LENS_LSP_WARMUP_TIMEOUT_MS", 2e4, MAX_TIMER_DELAY_MS);
}
function warmupRetryBackoffMs() {
  return nonNegativeIntEnv("PI_LENS_LSP_WARMUP_RETRY_BACKOFF_MS", 500, MAX_TIMER_DELAY_MS);
}
var SWEEP_REASON_FOR_CAUSE = {
  unstarted: "primary_unavailable",
  either: "primary_unavailable",
  trustRefused: "primary_trust_refused",
  eitherTrust: "primary_trust_mixed",
  disabled: "primary_disabled",
  disabledFallback: "primary_disabled_fallback"
};
function createSweepIndexGate() {
  const seen = /* @__PURE__ */ new Set();
  return {
    consumeFirstTouch(serverId) {
      if (seen.has(serverId))
        return false;
      seen.add(serverId);
      return true;
    }
  };
}
var WORKSPACE_DIAGNOSTICS_CONCURRENCY = 8;
var WORKSPACE_SWEEP_PREOPEN_CHUNK_SIZE = positiveIntEnv("PI_LENS_LSP_WORKSPACE_PREOPEN_CHUNK", 8);
function workspacePullBudgetMs() {
  return positiveIntEnv("PI_LENS_LSP_WORKSPACE_PULL_MS", 3e4, MAX_TIMER_DELAY_MS);
}
var DEFAULT_MAX_WORKSPACE_DIAGNOSTIC_FILES = 5e3;
function getMaxWorkspaceDiagnosticFiles() {
  return positiveIntEnv("PI_LENS_LSP_WORKSPACE_MAX_FILES", DEFAULT_MAX_WORKSPACE_DIAGNOSTIC_FILES);
}
async function collectWorkspaceDiagnosticFiles(root, maxFiles = getMaxWorkspaceDiagnosticFiles(), signal, homeDir) {
  const files = [];
  if (isAtOrAboveHomeDir(realpathOrResolve(root), realpathOrResolve(homeDir ?? os.homedir())))
    return files;
  const ignoreMatcher = getProjectIgnoreMatcher(root);
  await ignoreMatcher.ensureTrackedIndex();
  async function walk(current) {
    if (signal?.aborted || files.length >= maxFiles)
      return;
    let entries;
    try {
      entries = await nodeFs2.promises.readdir(current, {
        withFileTypes: true
      });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (signal?.aborted || files.length >= maxFiles)
        return;
      if (entry.isSymbolicLink())
        continue;
      const full = path5.join(current, entry.name);
      if (entry.isDirectory()) {
        if (isExcludedDirName(entry.name))
          continue;
        if (ignoreMatcher.isIgnored(full, true))
          continue;
        await walk(full);
      } else if (
        // #1974: the getServersForFileWithConfig lookup (an extension match
        // against the registered LSP servers; Bash's pathFilter also reads up
        // to 4 KB of the file from disk) still gates first, ahead of
        // isIgnored's per-call minimatch pattern compile — the same
        // order-independent shape as the four walkers fixed for #1974.
        entry.isFile() && getServersForFileWithConfig(full).length > 0 && !ignoreMatcher.isIgnored(full, false)
      ) {
        files.push(full);
      }
    }
  }
  await walk(root);
  return files;
}
var WorkspaceSweep = class {
  host;
  constructor(host) {
    this.host = host;
  }
  /**
   * #667: shared warm-check/ensure-warm step for BOTH `lsp_diagnostics`
   * (`tools/lsp-diagnostics.ts`'s batch/directory sweep) and
   * `lens_diagnostics mode=full` (`runWorkspaceDiagnostics` below) — one
   * implementation instead of two hand-copied ones, since both already
   * share `groupFilesByPrimaryServer`/`runPerServerGroups` (#631).
   *
   * Root cause this closes (#667): `serverCountReady:1` only proves the
   * server process spawned and passed the LSP `initialize` handshake — it
   * does NOT prove the server can usefully answer a diagnostics request
   * yet. tsserver-style servers can still be loading/indexing the project
   * internally for seconds after `initialize` resolves, and without this
   * check whichever file(s) land first in a sweep pay that cost as
   * individual per-file timeouts (observed: the first 5 files of a
   * 100-file sweep all hit the exact per-file ceiling with
   * `serverCountReady:1`, file 6 onward clean and fast).
   *
   * `representativeFile` should be one file from the group/batch about to
   * be swept — used only to resolve which server(s) serve it and, if
   * needed, to perform the warm-up touch itself.
   *
   * Cheap/no-op when every non-auxiliary server for `representativeFile`
   * has already answered a confirmed diagnostics touch earlier in THIS
   * session (`isDemonstratedReady` — set by `touchFile`): resolves
   * the server list and root(s) (no spawn, no I/O beyond that) and
   * returns immediately. Only when at least one candidate server hasn't
   * demonstrated readiness does this perform one deliberate warm-up
   * `touchFile` round trip against `representativeFile`, bounded by its
   * OWN generous budget (`warmupTimeoutMs`/`PI_LENS_LSP_WARMUP_TIMEOUT_MS`
   * — distinct from the per-file sweep budget), and waits for it to
   * settle (success, timeout, or abort) before returning. This does NOT
   * change the per-file wait budgets or confirmed/unconfirmed contract
   * (#242/#611/#634) the sweep itself uses — it only runs once, before
   * the sweep's own loop starts.
   *
   * Returns `performedWarmup: true` only when the round trip actually ran
   * (false = already warm, no-op) — tests assert on this to guard against
   * the warm-up becoming a mandatory extra round trip on every sweep.
   *
   * #744: a warm-up that TIMES OUT is no longer left as a silent dead end.
   * The old one-shot behavior left a wedged server (observed live: marksman,
   * a `workspaceIndexing` server, burned the full 20s and stayed cold) with
   * no re-warm and no skip — so every subsequent per-file touch in the sweep
   * re-paid a full per-file budget against it and timed out again, dragging
   * the whole sweep. Now: on a failed warm-up this retries exactly once (after
   * a short `warmupRetryBackoffMs` breather — the state where warm-up fails is
   * usually a server mid-relaunch/index that just needs a moment), and if the
   * retry ALSO leaves the server cold it is reported in `failedServerIds`. The
   * caller (the sweep loop) skips that server's files up front and marks them
   * unconfirmed, so per-file touches stop paying its timeout. This is a
   * sweep-scoped skip (the caller discards `failedServerIds` when the sweep
   * ends), deliberately NOT the global `broken` cooldown map: a server that is
   * merely still indexing is not broken and must not be cooldown-banned across
   * the whole session — it just wasn't ready for THIS sweep.
   *
   * "Failed warm-up" is measured per non-auxiliary server via the SAME
   * `demonstratedReady` signal `touchFile` marks on a confirmed round trip: a
   * server whose key is still absent from `demonstratedReady` after both
   * attempts never proved it can answer diagnostics, unless another rooted
   * member of its `fallbackFor` family did (#3939: a never-spawned alternate or
   * a preferred that lost to its working alternate is not a failure). Warm-up stays
   * `clientScope:"primary"` (not the sweep's `"all"`) on purpose: `"all"`
   * would additionally spawn the sweep-EXCLUDED auxiliaries
   * (`WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS`), which is work this warm-up does not
   * need. (Before #1549 it was also unsafe: `touchFile`'s `inconclusive` flag was
   * touch-wide, so one slow advisory auxiliary suppressed the `demonstratedReady`
   * marking for a perfectly healthy primary — falsely condemning it. The verdict is
   * per-server now, and the marking loop skips only the servers that did not answer
   * for themselves, so the scope choice is a cost argument rather than a
   * correctness one.) Recording per-primary-server outcomes and skipping
   * on those is the correct, non-regressing way to cover the servers the sweep
   * actually gates on (the sweep groups by primary server, so the group this
   * warms IS the one whose per-file touches would drag).
   */
  async ensureWarmForSweep(representativeFile, options = {}) {
    if (this.host.checkDestroyed() || options.signal?.aborted) {
      return { performedWarmup: false, failedServerIds: [] };
    }
    const servers = getServersForFileWithConfig(representativeFile).filter((s) => !isAuxiliary(s));
    if (servers.length === 0) {
      return { performedWarmup: false, failedServerIds: [] };
    }
    const keys = await Promise.all(servers.map((server) => this.host.demonstratedReadyKeyFor(server, representativeFile)));
    const headOf = /* @__PURE__ */ new Map();
    const familyHead = servers.map((server) => {
      const preferredHead = server.fallbackFor === void 0 ? void 0 : headOf.get(server.fallbackFor);
      const head = preferredHead ?? server.id;
      headOf.set(server.id, head);
      return head;
    });
    const isColdAt = (i) => {
      const key = keys[i];
      if (key === void 0 || this.host.isDemonstratedReady(key)) {
        return false;
      }
      return !servers.some((_, j) => {
        const peerKey = keys[j];
        return peerKey !== void 0 && familyHead[j] === familyHead[i] && this.host.isDemonstratedReady(peerKey);
      });
    };
    const alreadyWarm = servers.every((_, i) => !isColdAt(i));
    if (alreadyWarm)
      return { performedWarmup: false, failedServerIds: [] };
    const cachedColdServerIds = [];
    let allNonWarmCached = true;
    for (let i = 0; i < servers.length; i++) {
      const key = keys[i];
      if (key === void 0 || !isColdAt(i))
        continue;
      if (this.host.isDemonstratedCold(key)) {
        cachedColdServerIds.push(servers[i].id);
      } else {
        allNonWarmCached = false;
      }
    }
    if (allNonWarmCached && cachedColdServerIds.length > 0) {
      logLatency({
        type: "phase",
        phase: "lsp_sweep_warmup_cached_cold",
        filePath: representativeFile,
        durationMs: 0,
        metadata: { serverIds: cachedColdServerIds }
      });
      return {
        performedWarmup: false,
        failedServerIds: cachedColdServerIds,
        skippedFromCache: true
      };
    }
    let content;
    try {
      content = await nodeFs2.promises.readFile(representativeFile, "utf-8");
    } catch {
      return { performedWarmup: false, failedServerIds: [] };
    }
    if (options.signal?.aborted) {
      return { performedWarmup: false, failedServerIds: [] };
    }
    const timeoutMs = options.timeoutMs ?? warmupTimeoutMs();
    const rootedServerIds = [];
    const unrootedServerIds = [];
    for (let i = 0; i < servers.length; i++) {
      if (keys[i] !== void 0)
        rootedServerIds.push(servers[i].id);
      else
        unrootedServerIds.push(servers[i].id);
    }
    const unrootedCandidates = {
      count: unrootedServerIds.length,
      ids: unrootedServerIds
    };
    const stillColdServerIds = () => {
      const cold = [];
      for (let i = 0; i < servers.length; i++) {
        if (isColdAt(i))
          cold.push(servers[i].id);
      }
      return cold;
    };
    let trustRefusedCause;
    const runWarmupTouch = async (attempt) => {
      if (options.signal?.aborted)
        return;
      const startedAt = Date.now();
      logLatency({
        type: "phase",
        phase: "lsp_sweep_warmup_start",
        filePath: representativeFile,
        durationMs: 0,
        metadata: {
          serverIds: rootedServerIds,
          unrootedCandidates,
          timeoutMs,
          attempt
        }
      });
      const warmupAttempt = this.host.touchFile(representativeFile, content, {
        diagnostics: "document",
        // #3187: stays FALSE. This touch wants a verdict, not findings: its
        // `clientScope: "primary"` evidence does not speak for the auxiliaries
        // the sweep's own `clientScope: "all"` touch waits on, so collecting
        // here would prime this file's `lastKnownDiagnostics` from a narrower
        // scope than the result that follows (and an empty confirm would delete
        // a previously confirmed record). `touchFile`'s sync-confirm gates key
        // off `source` instead, so the verdict still arrives at ~grace+RTT.
        collectDiagnostics: false,
        clientScope: "primary",
        source: "lsp_sweep_warmup",
        maxClientWaitMs: timeoutMs,
        maxDiagnosticsWaitMs: timeoutMs,
        // #669: the caller's cap here is the warm-up budget for a genuinely
        // COLD server — it must act as a floor, not the usual ceiling, or
        // `perServerTimeout` silently shrinks it to the strategy's normal
        // warm-state `aggregateWaitMs` (e.g. 1000ms for typescript) instead
        // of the requested 20000ms.
        warmupOverride: true,
        // #799: only attempt 1 gets the cold-start floor — see the
        // `warmupAttempt` doc on `LSPTouchFileOptions`.
        warmupAttempt: attempt
      });
      const warmed = await untilAborted(withDeadline(warmupAttempt, {
        ms: timeoutMs,
        onTimeout: "undefined"
      }), options.signal);
      const stated = warmed?.primaryUnavailableCause;
      trustRefusedCause = stated === "trustRefused" || stated === "eitherTrust" ? stated : void 0;
      const coldServerIds = stillColdServerIds();
      logLatency({
        type: "phase",
        phase: options.signal?.aborted ? "lsp_sweep_warmup_aborted" : coldServerIds.length > 0 ? "lsp_sweep_warmup_failed" : "lsp_sweep_warmup_done",
        filePath: representativeFile,
        durationMs: Date.now() - startedAt,
        metadata: {
          serverIds: rootedServerIds,
          unrootedCandidates,
          timeoutMs,
          attempt,
          coldServerIds
        }
      });
    };
    await runWarmupTouch(1);
    let failedServerIds = stillColdServerIds();
    const warmedClients = keys.map((key) => key === void 0 ? void 0 : this.host.getRegisteredClient(key));
    if (failedServerIds.length > 0 && trustRefusedCause === void 0 && !options.signal?.aborted) {
      const backoffMs = warmupRetryBackoffMs();
      if (backoffMs > 0) {
        await untilAborted(new Promise((resolve3) => {
          const timer = setTimeout(resolve3, backoffMs);
          timer.unref?.();
        }), options.signal);
      }
      if (!options.signal?.aborted) {
        await runWarmupTouch(2);
        failedServerIds = stillColdServerIds();
      }
    }
    const abandoned = options.signal?.aborted === true || getAmbientAbortSignal()?.aborted === true;
    if (failedServerIds.length > 0 && !abandoned && trustRefusedCause === void 0) {
      for (let i = 0; i < servers.length; i++) {
        const key = keys[i];
        if (key !== void 0 && failedServerIds.includes(servers[i].id) && this.host.getRegisteredClient(key) === warmedClients[i]) {
          this.host.markDemonstratedCold(key);
        }
      }
    }
    return {
      performedWarmup: true,
      failedServerIds,
      ...trustRefusedCause !== void 0 && { trustRefusedCause }
    };
  }
  runWarmupForSweep(representativeFile, options) {
    if (this.host.ensureWarmForSweep) {
      return this.host.ensureWarmForSweep(representativeFile, options);
    }
    return this.ensureWarmForSweep(representativeFile, options);
  }
  /**
   * Actively scan every LSP-supported source file under a project root.
   * This is intentionally expensive and used only by explicit project-wide tools.
   */
  async runWorkspaceDiagnostics(cwd, options = {}) {
    const releaseSweepHold = acquireWorkspaceSweepHold();
    try {
      return await this.runWorkspaceDiagnosticsSwept(cwd, options);
    } finally {
      releaseSweepHold();
    }
  }
  async runWorkspaceDiagnosticsSwept(cwd, options = {}) {
    const startedAt = Date.now();
    const root = path5.resolve(cwd);
    const sweepExcludedServerIdsForFile = (filePath) => {
      const configExcluded = options.excludeServerIdsForFile ? options.excludeServerIdsForFile(filePath) : options.excludeServerIds;
      return /* @__PURE__ */ new Set([
        ...WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS,
        ...configExcluded ?? []
      ]);
    };
    const sweepScopeKeyForFile = (filePath) => buildScopeKey("all", [...sweepExcludedServerIdsForFile(filePath)]);
    const { signal } = options;
    void this.host.sweepDocumentDrift().catch(() => {
    });
    const maxFiles = typeof options.maxFiles === "number" && Number.isFinite(options.maxFiles) && options.maxFiles > 0 ? Math.floor(options.maxFiles) : getMaxWorkspaceDiagnosticFiles();
    const files = options.files ? options.files.slice(0, maxFiles) : await collectWorkspaceDiagnosticFiles(root, maxFiles, signal);
    const perFileMs = positiveIntEnv("PI_LENS_LSP_WORKSPACE_PER_FILE_MS", 15e3, MAX_TIMER_DELAY_MS);
    const results = [];
    let completed = 0;
    let timedOutFiles = 0;
    let lastHeartbeat = Date.now();
    const workspaceDiagnosticsCacheCtx = createWorkspaceDiagnosticsCacheContext(root, options.diskStamp);
    const scopeKeyAtTouch = /* @__PURE__ */ new Map();
    const touchScopedOpenDependencies = async (filePath) => {
      if (options.files === void 0)
        return true;
      const imports = workspaceDiagnosticsCacheCtx.importsFor(filePath);
      if (!imports)
        return false;
      const openImports = imports.filter((dependency) => this.host.hasLiveClientHoldingDocument(dependency));
      const capped = openImports.length > SCOPED_DEPENDENCY_TOUCH_MAX;
      if (capped) {
        recordDegradationOnce({
          kind: "lsp_dependency_touch_capped",
          subject: filePath,
          reason: `scoped full scan limited open import touches to ${SCOPED_DEPENDENCY_TOUCH_MAX}`
        });
      }
      await Promise.all(openImports.slice(0, SCOPED_DEPENDENCY_TOUCH_MAX).map(async (dependency) => {
        let content;
        try {
          content = await fs2.readFile(dependency, "utf8");
        } catch {
          return;
        }
        await this.host.touchFile(dependency, content, {
          diagnostics: "none",
          source: "lens_diagnostics_full_dependency",
          clientScope: "all",
          excludeServerIds: await this.host.serverIdsNotHoldingDocument(dependency)
        });
      }));
      return !capped;
    };
    const wasClean = [];
    const others = [];
    for (const filePath of files) {
      const scopeKey = sweepScopeKeyForFile(filePath);
      const group = workspaceDiagnosticsCacheCtx.wasClean(filePath, scopeKey) ? wasClean : others;
      if (!workspaceDiagnosticsCacheCtx.servesClean(filePath, scopeKey))
        group.push(filePath);
    }
    const noteScope = (filePath, scope) => workspaceDiagnosticsCacheCtx.noteImportScope(filePath, scope);
    this.host.announceCreatedFiles([...files, ...goPackageFilesToAnnounce(files)], [
      ...await importTargetsToAnnounce(root, others, noteScope),
      ...await importTargetsToAnnounce(root, wasClean, noteScope)
    ]);
    const cachedResults = [];
    const filesToTouch = [];
    const stale = (filePath) => options.mayBeStale?.(filePath) === true;
    const writeIndexByPath = /* @__PURE__ */ new Map();
    for (const filePath of files) {
      writeIndexByPath.set(normalizeMapKey(filePath), options.nextWriteIndex?.());
      const lookupScopeKey = sweepScopeKeyForFile(filePath);
      const cached = stale(filePath) ? void 0 : workspaceDiagnosticsCacheCtx.lookup(filePath, lookupScopeKey);
      if (cached && cached.binding.boundToCurrentDisk !== false) {
        const dependenciesConfirmed = await touchScopedOpenDependencies(filePath);
        if (dependenciesConfirmed) {
          scopeKeyAtTouch.set(normalizeMapKey(filePath), lookupScopeKey);
          cachedResults.push({
            filePath,
            diagnostics: cached.diagnostics,
            count: cached.count,
            // #1093: a cache hit replays an older observation — carry its
            // scan time so mode=full's footer reconcile stamps `touchedAt`
            // with when the truth was seen, not now().
            observedAt: cached.scannedAt,
            contentHash: cached.binding.contentHash,
            boundToCurrentDisk: cached.binding.boundToCurrentDisk,
            writeIndex: writeIndexByPath.get(normalizeMapKey(filePath))
          });
        } else
          filesToTouch.push(filePath);
      } else {
        filesToTouch.push(filePath);
      }
    }
    completed = cachedResults.length;
    if (cachedResults.length > 0) {
      options.onProgress?.(completed, files.length);
    }
    const cacheServedKeys = new Set(cachedResults.map((result) => normalizeMapKey(result.filePath)));
    const cachedDiagnosticsByKey = new Map(cachedResults.map((result) => [
      normalizeMapKey(result.filePath),
      result.diagnostics
    ]));
    const supersededCacheKeys = /* @__PURE__ */ new Set();
    const forgottenExtraCleanKeys = /* @__PURE__ */ new Set();
    const pullAnsweredFiles = /* @__PURE__ */ new Set();
    const scannedMtimeByFile = /* @__PURE__ */ new Map();
    const scannedSizeByFile = /* @__PURE__ */ new Map();
    const scannedAtByFile = /* @__PURE__ */ new Map();
    const noteScanStat = (filePath) => {
      scannedAtByFile.set(filePath, Date.now());
      try {
        const scanStat = nodeFs2.statSync(filePath);
        scannedMtimeByFile.set(filePath, scanStat.mtimeMs);
        scannedSizeByFile.set(filePath, scanStat.size);
      } catch {
      }
    };
    const groups = groupFilesByPrimaryServer(filesToTouch);
    const sweepIndexGate = createSweepIndexGate();
    const workspacePullEnabled = process.env.PI_LENS_LSP_WORKSPACE_PULL === "1";
    logLatency({
      type: "phase",
      phase: "lsp_workspace_diagnostics_start",
      filePath: root,
      durationMs: 0,
      metadata: {
        fileCount: files.length,
        cacheHits: cachedResults.length,
        filesToTouch: filesToTouch.length,
        maxFiles,
        perFileMs,
        serverGroups: groups.length
      }
    });
    const contentCache = /* @__PURE__ */ new Map();
    const preOpenGroupFiles = async (groupFiles) => {
      if (isWarmAttached())
        return;
      for (const filePath of groupFiles) {
        if (signal?.aborted)
          return;
        let content;
        noteScanStat(filePath);
        try {
          content = await nodeFs2.promises.readFile(filePath, "utf-8");
        } catch {
          continue;
        }
        contentCache.set(filePath, content);
        const contentHash2 = hashDiagnosticContent(content);
        const languageId = lspLanguageIdForFile(filePath);
        const preOpenAttempt = withDeadline((async () => {
          const { clients } = await this.host.getClientsForFile(filePath, sweepExcludedServerIdsForFile(filePath));
          for (const entry of clients) {
            const auxKey = isAuxiliary(entry.info) ? await this.host.demonstratedReadyKeyFor(entry.info, filePath) : void 0;
            if (this.host.shouldSkipNotify(filePath, contentHash2, entry.info.id, entry.client) && (entry.client.getDiagnosticsVersionForPath?.(filePath) ?? 0) > 0) {
              continue;
            }
            await this.host.preOpenNotify(auxKey, entry, async () => {
              try {
                return await entry.client.notify.open(filePath, content, languageId);
              } catch {
                return false;
              }
            });
          }
        })(), { ms: perFileMs, onTimeout: "undefined" });
        await untilAborted(preOpenAttempt, signal);
      }
    };
    const markServiceDestroyed = (remainingFiles) => {
      for (const filePath of remainingFiles) {
        results.push({
          filePath,
          diagnostics: [],
          count: 0,
          timedOut: true,
          unconfirmedReason: "service_destroyed",
          writeIndex: writeIndexByPath.get(normalizeMapKey(filePath))
        });
        timedOutFiles += 1;
        completed += 1;
      }
      options.onProgress?.(completed, files.length);
    };
    const processFile = async (filePath) => {
      try {
        let content = contentCache.get(filePath);
        if (content === void 0) {
          noteScanStat(filePath);
          content = await nodeFs2.promises.readFile(filePath, "utf-8");
        }
        const excludedServerIds = sweepExcludedServerIdsForFile(filePath);
        const attached = isWarmAttached() ? await tryWarmAttachedDiagnostics(filePath, content, perFileMs, "sweep", enabledDefaultAuxiliaryServerIds(excludedServerIds)) : void 0;
        if (attached && !attached.available) {
          await this.runWarmupForSweep(filePath, { signal });
        }
        scopeKeyAtTouch.set(normalizeMapKey(filePath), buildScopeKey("all", [...excludedServerIds]));
        const answer = attached?.available ? dropExcludedServers(attached.response, excludedServerIds) : void 0;
        const touchResult = answer ? {
          // #4645: the incumbent's membership answer, applied on receipt
          // through the owner's rule. This sweep records its rows into
          // the workspace cache, and an attached process has no live
          // tsserver to re-ask on a replay, so the verdict stays in the
          // rows: the form the batch cache stores (`replayable()`). The
          // environment rule still runs at render, against the install
          // state of that render.
          diags: answer.projectIdentity === void 0 ? answer.diagnostics : await demoteInferredProjectDiagnostics(answer.diagnostics, {
            filePath,
            cwd,
            identityCache: /* @__PURE__ */ new Map([
              [filePath, answer.projectIdentity]
            ])
          }),
          // #1470: the incumbent's coverage gap crosses the socket as an
          // explicit DTO field, so carry it onto the wrapper the sweep
          // reads. Dropping it here would let a partially covered
          // incumbent answer be persisted as a confirmed sweep result —
          // the same false clean this change closes on the local route.
          ...answer.unconfirmedServerIds !== void 0 && {
            unconfirmedServerIds: answer.unconfirmedServerIds
          },
          // #6105: the incumbent declined the file, so this sweep reads
          // the decline as it reads its own.
          ...answer.skipReason !== void 0 && {
            skipReason: answer.skipReason
          },
          // #6083: the incumbent's shared primary-answer verdict
          // crosses the socket as an explicit DTO field; an older
          // incumbent's confirmation stands in for it.
          primaryAnswered: touchPrimaryAnswered(answer),
          // #5030: the incumbent's content binding, read below as a local
          // touch's is. An incumbent that sends none reads as not current.
          binding: warmAnswerBinding(answer)
        } : await withDeadline(this.host.touchFile(filePath, content, {
          diagnostics: "document",
          collectDiagnostics: true,
          clientScope: "all",
          source: "lens_diagnostics_full",
          // #6547: a slow file's answer is worth this file's whole
          // budget. Cut short, the same check starts over on every
          // sweep and the file is never confirmed.
          replyDeadlineAt: Date.now() + perFileMs,
          // #584: opengrep's findings for a full sweep come from the
          // `opengrep-client.ts` CLI extractor (one project-wide scan,
          // cached, read via extractors.ts) instead — see the
          // `excludeServerIds` doc on `LSPTouchFileOptions`.
          excludeServerIds: excludedServerIds,
          // #645: lets a workspaceIndexing server (marksman) pay its
          // full wait budget only once across this whole sweep.
          sweepIndexGate
        }), { ms: perFileMs, onTimeout: "undefined" });
        const diagnostics = touchResult?.diags;
        const inconclusive = touchResult?.inconclusive === true;
        const unconfirmedServerIds2 = touchCoverageGap(touchResult);
        const coverageGap = unconfirmedServerIds2.length > 0;
        const declinedOutsideRoot = touchResult?.skipReason === "outside-project-root";
        const primaryAnswered = touchPrimaryAnswered(touchResult);
        const timedOut = touchResult === void 0 || inconclusive || declinedOutsideRoot || !primaryAnswered;
        if (timedOut)
          timedOutFiles += 1;
        const unconfirmedReason = touchResult === void 0 ? "budget" : declinedOutsideRoot ? "outside_project_root" : inconclusive ? touchResult?.inconclusiveReason === "primary-unavailable" ? SWEEP_REASON_FOR_CAUSE[touchResult.primaryUnavailableCause ?? "unstarted"] : "inconclusive" : !primaryAnswered ? "primary_no_diagnostics" : void 0;
        const rawBinding = touchResult?.binding;
        const filteredDiagnostics = diagnostics ? applyAuxiliarySuppressions(diagnostics, content, {
          fileRole: testGateRole(filePath),
          filePath,
          scanRoot: root
        }) : diagnostics;
        results.push({
          filePath,
          diagnostics: filteredDiagnostics ?? [],
          count: filteredDiagnostics?.length ?? 0,
          ...timedOut && { timedOut: true, unconfirmedReason },
          ...coverageGap && {
            unconfirmedServerIds: [...unconfirmedServerIds2]
          },
          contentHash: rawBinding?.contentHash,
          boundToCurrentDisk: rawBinding?.boundToCurrentDisk,
          writeIndex: writeIndexByPath.get(normalizeMapKey(filePath))
        });
      } catch (err) {
        results.push({
          filePath,
          diagnostics: [],
          count: 0,
          error: err instanceof Error ? err.message : String(err),
          // An errored check is exactly as inconclusive as a timed-out one —
          // no confirmed result was obtained, so reconciliation (#571) must
          // skip it the same way. #1618: distinct from every OTHER
          // `timedOut: true` reason — an `error` must never render as "didn't
          // complete within budget" (the old dead-subtraction bug in
          // tools/lens-diagnostics.ts's `unconfirmedErrored` computation).
          timedOut: true,
          unconfirmedReason: "error",
          writeIndex: writeIndexByPath.get(normalizeMapKey(filePath))
        });
      }
      completed += 1;
      options.onProgress?.(completed, files.length);
      if (Date.now() - lastHeartbeat >= 1e4) {
        lastHeartbeat = Date.now();
        logLatency({
          type: "phase",
          phase: "lsp_workspace_diagnostics_progress",
          filePath: root,
          // Cumulative elapsed at a heartbeat: the sweep has not finished, so
          // it is an age (#5379); the completed sweep logs the span.
          ageMs: Date.now() - startedAt,
          metadata: {
            completed,
            total: files.length,
            timedOutFiles,
            aborted: signal?.aborted ?? false
          }
        });
      }
    };
    const groupWorkers = Math.min(WORKSPACE_DIAGNOSTICS_CONCURRENCY, groups.length);
    const sweepPhase = phaseStarted("lsp_workspace_diagnostics_touch");
    try {
      await runPerServerGroups(groups, groupWorkers, async (group) => {
        if (signal?.aborted)
          return;
        if (this.host.checkDestroyed()) {
          markServiceDestroyed(group.files);
          return;
        }
        if (!isWarmAttached() && workspacePullEnabled && !group.multiServer) {
          const pullStartedAt = Date.now();
          const pulled = await this.tryWorkspacePull(group.files, perFileMs, cacheServedKeys);
          if (pulled) {
            const clearedExtraClean = [];
            for (const clean of pulled.extraClean) {
              const key = normalizeMapKey(clean.filePath);
              const cachedDiagnostics = cachedDiagnosticsByKey.get(key);
              if (cachedDiagnostics.some((diagnostic) => diagnostic.serverId !== pulled.pullServerId)) {
                continue;
              }
              if (cachedDiagnostics.length === 0)
                continue;
              supersededCacheKeys.add(key);
              forgottenExtraCleanKeys.add(key);
              clearedExtraClean.push(clean);
            }
            for (const result of [...pulled.results, ...clearedExtraClean]) {
              results.push({
                ...result,
                writeIndex: writeIndexByPath.get(normalizeMapKey(result.filePath))
              });
              pullAnsweredFiles.add(result.filePath);
              try {
                const pullStat = nodeFs2.statSync(result.filePath);
                scannedMtimeByFile.set(result.filePath, pullStat.mtimeMs);
                scannedSizeByFile.set(result.filePath, pullStat.size);
                scannedAtByFile.set(result.filePath, pullStartedAt);
              } catch {
              }
            }
            completed += group.files.length;
            options.onProgress?.(completed, files.length);
            return;
          }
        }
        const first = group.files[0];
        if (first && !isWarmAttached()) {
          const warmup = await this.runWarmupForSweep(first, { signal });
          if (signal?.aborted)
            return;
          if (warmup.failedServerIds.length > 0) {
            logLatency({
              type: "phase",
              phase: "lsp_sweep_group_skipped_warmup",
              filePath: first,
              durationMs: 0,
              metadata: {
                failedServerIds: warmup.failedServerIds,
                // #799: distinguishes a fresh warm-up failure from a
                // negative-cache hit (this sweep never re-attempted warm-up
                // at all — it was already known cold from earlier this
                // session).
                skippedFromCache: warmup.skippedFromCache ?? false,
                skippedFiles: group.files.length
              }
            });
            for (const filePath of group.files) {
              const { disabledServerIds, fallbackServerIds } = disabledPrimaries(filePath);
              results.push({
                filePath,
                diagnostics: [],
                count: 0,
                timedOut: true,
                unconfirmedReason: SWEEP_REASON_FOR_CAUSE[warmup.trustRefusedCause ?? primaryUnavailableCause([...warmup.failedServerIds, ...disabledServerIds], disabledServerIds, fallbackServerIds)],
                skippedWarmupFailure: true
              });
              timedOutFiles += 1;
              completed += 1;
            }
            options.onProgress?.(completed, files.length);
            return;
          }
          if (warmup.performedWarmup)
            options.onServerReady?.();
        }
        for (let chunkStart = 0; chunkStart < group.files.length; chunkStart += WORKSPACE_SWEEP_PREOPEN_CHUNK_SIZE) {
          if (signal?.aborted)
            return;
          if (this.host.checkDestroyed()) {
            markServiceDestroyed(group.files.slice(chunkStart));
            return;
          }
          const chunk = group.files.slice(chunkStart, chunkStart + WORKSPACE_SWEEP_PREOPEN_CHUNK_SIZE);
          await preOpenGroupFiles(chunk);
          for (const filePath of chunk) {
            if (signal?.aborted)
              return;
            if (this.host.checkDestroyed()) {
              markServiceDestroyed(group.files.slice(group.files.indexOf(filePath)));
              return;
            }
            await processFile(filePath);
          }
        }
      }, signal);
    } finally {
      phaseFinished(sweepPhase);
    }
    for (const [index, result] of results.entries()) {
      if (result.timedOut || result.error || !stale(result.filePath))
        continue;
      results[index] = {
        ...result,
        timedOut: true,
        unconfirmedReason: "stale_risk",
        staleRisk: true
      };
      if (!result.timedOut)
        timedOutFiles += 1;
    }
    const unconfirmedByReason = {};
    for (const result of results) {
      if (!result.timedOut)
        continue;
      const reason = result.unconfirmedReason ?? "budget";
      unconfirmedByReason[reason] = (unconfirmedByReason[reason] ?? 0) + 1;
    }
    const partiallyCoveredFiles = results.filter((result) => (result.unconfirmedServerIds?.length ?? 0) > 0).length;
    const unconfirmedServerIds = [
      ...new Set(results.flatMap((result) => result.unconfirmedServerIds ?? []))
    ].sort((a, b) => Number(a > b) - Number(a < b));
    let pullUnbound = 0;
    for (const result of results) {
      if (pullAnsweredFiles.has(result.filePath) && result.contentHash === void 0)
        pullUnbound += 1;
    }
    logLatency({
      type: "phase",
      phase: "lsp_workspace_diagnostics",
      filePath: root,
      durationMs: Date.now() - startedAt,
      metadata: {
        filesChecked: files.length,
        cacheHits: cachedResults.length,
        diagnosticCount: results.reduce((sum, result) => sum + (result?.count ?? 0), 0),
        serverGroups: groups.length,
        concurrency: groupWorkers,
        maxFiles,
        timedOutFiles,
        unconfirmedByReason,
        partiallyCoveredFiles,
        pullUnbound,
        ...unconfirmedServerIds.length > 0 && { unconfirmedServerIds },
        aborted: signal?.aborted ?? false
      }
    });
    for (const result of results) {
      const scannedAt = scannedMtimeByFile.get(result.filePath);
      if (result.error || result.timedOut || (result.unconfirmedServerIds?.length ?? 0) > 0 || scannedAt === void 0) {
        continue;
      }
      if (result.boundToCurrentDisk === false && result.contentHash === void 0) {
        continue;
      }
      if (forgottenExtraCleanKeys.has(normalizeMapKey(result.filePath)) || pullAnsweredFiles.has(result.filePath) && result.contentHash === void 0) {
        workspaceDiagnosticsCacheCtx.forget(result.filePath);
        continue;
      }
      workspaceDiagnosticsCacheCtx.record(result.filePath, scopeKeyAtTouch.get(normalizeMapKey(result.filePath)) ?? sweepScopeKeyForFile(result.filePath), result.diagnostics, scannedAt, result.contentHash, scannedSizeByFile.get(result.filePath), scannedAtByFile.get(result.filePath));
    }
    workspaceDiagnosticsCacheCtx.persist();
    const servedCacheResults = supersededCacheKeys.size === 0 ? cachedResults : cachedResults.filter((result) => !supersededCacheKeys.has(normalizeMapKey(result.filePath)));
    const freshResults = results.map((result) => ({
      ...result,
      observedAt: scannedAtByFile.get(result.filePath)
    }));
    return [...servedCacheResults, ...freshResults].filter(Boolean);
  }
  /**
   * #387 Item 2: one `workspace/diagnostic` pull covering a whole server group,
   * instead of N per-file opens. Returns per-file results (files absent from the
   * report are reported clean), or `undefined` when the server doesn't advertise
   * workspace pull / the pull fails — the caller then falls back to per-file.
   *
   * #1782: the report is project-wide, so it routinely names files this group
   * never asked about — including files this sweep already served from the
   * cache. Those answers used to be dropped on the floor: the mapping below
   * only ever looked up `groupFiles`. That is how a server can explicitly
   * re-answer a file with ZERO diagnostics while the cache and the widget keep
   * rendering its stale blockers, which is what the 2026-08-20 dogfood recorded
   * at 23:07. `reanswerFor` opts a caller into those extra answers: pass the
   * normalized keys of files served from cache, and any of them the report
   * explicitly names with zero diagnostics comes back in `extraClean` as a
   * confirmed clean result.
   *
   * Only an EXPLICIT zero-diagnostic entry qualifies. Absence from the report
   * reads as clean for `groupFiles`, which this sweep did ask about, but it is
   * genuinely UNKNOWN for a file nobody asked about — a server may report only
   * what it re-checked.
   */
  async tryWorkspacePull(groupFiles, perFileMs, reanswerFor) {
    try {
      const first = groupFiles[0];
      if (!first)
        return void 0;
      const spawned = await this.host.getClientForFile(first, perFileMs);
      if (!spawned)
        return void 0;
      const pullServerId = spawned.client.serverId;
      if (!spawned.client.getWorkspaceDiagnosticsSupport().workspaceDiagnostics) {
        return void 0;
      }
      const report = await spawned.client.requestWorkspaceDiagnostics(Math.max(perFileMs, workspacePullBudgetMs()));
      if (!report)
        return void 0;
      const byPath = /* @__PURE__ */ new Map();
      for (const entry of report) {
        byPath.set(normalizeMapKey(entry.filePath), entry);
      }
      const results = groupFiles.map((filePath) => {
        const entry = byPath.get(normalizeMapKey(filePath));
        const diagnostics = entry?.diagnostics ?? [];
        return {
          filePath,
          diagnostics,
          count: diagnostics.length,
          timedOut: false,
          contentHash: entry?.contentHash
        };
      });
      const extraClean = [];
      if (reanswerFor && reanswerFor.size > 0) {
        const asked = new Set(groupFiles.map((f) => normalizeMapKey(f)));
        const withFindings = /* @__PURE__ */ new Set();
        for (const entry of report) {
          if (entry.diagnostics.length > 0) {
            withFindings.add(normalizeMapKey(entry.filePath));
          }
        }
        for (const [key, entry] of byPath) {
          if (asked.has(key) || !reanswerFor.has(key))
            continue;
          if (entry.diagnostics.length > 0 || withFindings.has(key))
            continue;
          extraClean.push({
            filePath: entry.filePath,
            diagnostics: [],
            count: 0,
            timedOut: false,
            contentHash: entry.contentHash
          });
        }
      }
      return { results, extraClean, pullServerId };
    } catch {
      return void 0;
    }
  }
};

// dist/clients/lsp/auxiliary-lifecycle.js
function readEnvAuxGraceMs() {
  return nonNegativeIntEnv("PI_LENS_AUX_GRACE_MS", void 0);
}
var DEFAULT_AUX_GRACE_CEILING_MS = 2e3;
var MAX_ADAPTIVE_AUX_GRACE_CEILING_MS = 8e3;
var ADAPTIVE_AUX_GRACE_MARGIN_MS = 500;
function auxWaitBudgetMs(serverId, isCold, configuredCeilingMs, declaredWaitMs) {
  if (configuredCeilingMs !== void 0 || !isCold) {
    return Math.min(declaredWaitMs, configuredCeilingMs ?? DEFAULT_AUX_GRACE_CEILING_MS);
  }
  const observedSpawnMs = getSuccessfulLspSpawnDurationMs(serverId);
  if (observedSpawnMs === void 0 || observedSpawnMs <= 0) {
    return Math.min(declaredWaitMs, DEFAULT_AUX_GRACE_CEILING_MS);
  }
  return Math.min(MAX_ADAPTIVE_AUX_GRACE_CEILING_MS, Math.max(declaredWaitMs, observedSpawnMs + ADAPTIVE_AUX_GRACE_MARGIN_MS));
}

// dist/clients/cascade-logger.js
import * as path6 from "node:path";
var CASCADE_LOG_DIR = getGlobalPiLensLogDir();
var CASCADE_LOG_FILE = path6.join(CASCADE_LOG_DIR, "cascade.log");
var writer = createNdjsonLogger({
  filePath: CASCADE_LOG_FILE,
  maxBytes: getMaxLogSizeMB() * 1024 * 1024
});
function logCascade(entry) {
  if (isTestMode()) {
    return;
  }
  writer.log({
    ts: (/* @__PURE__ */ new Date()).toISOString(),
    ...entry,
    filePath: normalizeLoggedPath(entry.filePath)
  });
}
function logCascadeDelivery(run, reason, outcome, metadata = {}) {
  const latch = run.deliveryLatch ??= { recorded: false };
  if (latch.recorded)
    return;
  latch.recorded = true;
  logCascade({
    phase: "cascade_delivery",
    filePath: run.filePath,
    reason,
    metadata: { ...metadata, outcome }
  });
}

// dist/clients/quiet-window-config.js
var _enabledCache;
function isQuietWindowEnabled() {
  if (_enabledCache !== void 0)
    return _enabledCache;
  _enabledCache = process.env.PI_LENS_QUIET_WINDOW !== "0";
  return _enabledCache;
}
var DEFAULT_QUIET_WINDOW_WAIT_MS = 15e3;
function quietWindowWaitMs() {
  return positiveIntEnv("PI_LENS_QUIET_WINDOW_WAIT_MS", DEFAULT_QUIET_WINDOW_WAIT_MS);
}

// dist/clients/runtime-coordinator.js
import { randomBytes } from "node:crypto";
import * as path8 from "node:path";

// dist/clients/project-changes.js
import * as fs3 from "node:fs";
import * as path7 from "node:path";
var NormalizedSequenceMap = class extends Map {
};
function isNormalizedProjectSequenceMap(value) {
  return value instanceof NormalizedSequenceMap;
}
function getProjectChangeLogPath(cwd) {
  return path7.join(getProjectDataDir(cwd), "change-log.jsonl");
}
function parseChangeLine(line) {
  try {
    const parsed = JSON.parse(line);
    if (typeof parsed.seq !== "number")
      return void 0;
    const floor = parsed.floorRow === true;
    if (typeof parsed.fileSeq !== "number" || typeof parsed.filePath !== "string" || typeof parsed.source !== "string") {
      return void 0;
    }
    return {
      seq: parsed.seq,
      timestamp: parsed.timestamp ?? (/* @__PURE__ */ new Date(0)).toISOString(),
      sessionId: parsed.sessionId ?? "unknown",
      turnIndex: parsed.turnIndex ?? 0,
      source: parsed.source,
      filePath: parsed.filePath,
      fileSeq: parsed.fileSeq,
      changedRange: parsed.changedRange,
      ...parsed.unlocked === true ? { unlocked: true } : {},
      ...floor ? { floorRow: true } : {}
    };
  } catch {
    return void 0;
  }
}
var changeLogCursors = new BoundedFifoMap(16);
function splitLogLines(content) {
  return content.split(/\r?\n/);
}
var CHANGE_LOG_LARGE_REPLAY_BYTES = 256 * 1024;
var WORK_SLICE_MS = 8;
function yieldToEventLoop() {
  return new Promise((resolve3) => setImmediate(resolve3));
}
function sliceExpired(sliceStartedAt) {
  return Date.now() - sliceStartedAt >= WORK_SLICE_MS;
}
async function parseChangeLinesChunked(content) {
  const lines = splitLogLines(content);
  const rows = [];
  let sliceStartedAt = Date.now();
  for (let index = 0; index < lines.length; index++) {
    rows.push(parseChangeLine(lines[index]));
    if ((index & 127) === 127 && sliceExpired(sliceStartedAt)) {
      await yieldToEventLoop();
      sliceStartedAt = Date.now();
    }
  }
  return rows;
}
async function readLogBytesAsync(logPath) {
  try {
    const stat = fs3.statSync(logPath);
    return { bytes: await fs3.promises.readFile(logPath), stat };
  } catch {
    return void 0;
  }
}
function completeLineStart(bytes, line) {
  let start = 0;
  let next = 0;
  for (let seen = 0; seen < line; seen++) {
    start = next;
    next = bytes.indexOf(10, start) + 1;
    if (next === 0)
      return void 0;
  }
  return start;
}
function projectChangeLogReplayExceedsSyncBudget(cwd, base) {
  let bytes = 0;
  try {
    bytes = fs3.statSync(getProjectChangeLogPath(cwd)).size;
  } catch {
    return false;
  }
  if (bytes < CHANGE_LOG_LARGE_REPLAY_BYTES)
    return false;
  return !base || base.sinceSeq <= 0;
}
var _sequenceFoldCountForTests = 0;
function foldEntry(entry, fileSeqByPath) {
  if (entry.floorRow)
    return void 0;
  _sequenceFoldCountForTests++;
  const key = normalizeMapKey(path7.resolve(entry.filePath));
  fileSeqByPath.set(key, Math.max(fileSeqByPath.get(key) ?? 0, entry.fileSeq));
  return key;
}
function planReplay(rows, base, from) {
  const before = Math.max(0, from - 1);
  let unlockedThrough = 0;
  let logMaxSeq = 0;
  rows.forEach((entry, index) => {
    if (!entry)
      return;
    logMaxSeq = Math.max(logMaxSeq, entry.seq);
    if (entry.unlocked)
      unlockedThrough = before + index + 1;
  });
  const trusted = base !== void 0 && unlockedThrough <= (base.logEntries ?? 0) && base.sinceSeq <= logMaxSeq ? base : void 0;
  if (from > 0 && !trusted)
    return null;
  const fold = rows.filter((entry) => entry !== void 0 && (!trusted || entry.seq > trusted.sinceSeq));
  let projectSeq = Math.max(0, trusted?.projectSeq ?? 0);
  for (const entry of fold)
    projectSeq = Math.max(projectSeq, entry.seq);
  return {
    seed: trusted?.fileSeqByPath ?? [],
    fold,
    projectSeq,
    logMaxSeq,
    logEntries: before + rows.length - 1,
    // A tail read did not look at lines 1..from: `from` is the upper bound,
    // so a snapshot that folded fewer lines counts as stale.
    unlockedThrough: from > 0 ? from : unlockedThrough
  };
}
async function retireMissingPathsChunked(fileSeqByPath, keys) {
  let checked = 0;
  let sliceStartedAt = Date.now();
  for (const key of keys) {
    try {
      fs3.statSync(key);
    } catch (err) {
      const code = err.code;
      if (code === "ENOENT" || code === "ENOTDIR")
        fileSeqByPath.delete(key);
    }
    if ((++checked & 31) === 0 && sliceExpired(sliceStartedAt)) {
      await yieldToEventLoop();
      sliceStartedAt = Date.now();
    }
  }
}
async function readLatestProjectSequenceAsync(cwd, base) {
  const logPath = getProjectChangeLogPath(cwd);
  const read = await readLogBytesAsync(logPath);
  if (!read)
    return { projectSeq: 0, fileSeqByPath: new NormalizedSequenceMap() };
  const from = base && base.sinceSeq > 0 ? base.logEntries ?? 0 : 0;
  const start = from > 0 ? completeLineStart(read.bytes, from) : void 0;
  const readFrom = async (offset, line) => planReplay(await parseChangeLinesChunked(read.bytes.toString("utf-8", offset)), base, line);
  const tail = start === void 0 ? null : await readFrom(start, from);
  const plan = tail ?? await readFrom(0, 0);
  changeLogCursors.set(logPath, {
    bytes: read.bytes.lastIndexOf(10) + 1,
    maxSeq: plan.logMaxSeq,
    ino: read.stat.ino,
    dev: read.stat.dev
  });
  const fileSeqByPath = new NormalizedSequenceMap(plan.seed);
  const folded = /* @__PURE__ */ new Set();
  let sliceStartedAt = Date.now();
  for (const entry of plan.fold) {
    const key = foldEntry(entry, fileSeqByPath);
    if (key !== void 0)
      folded.add(key);
    if (sliceExpired(sliceStartedAt)) {
      await yieldToEventLoop();
      sliceStartedAt = Date.now();
    }
  }
  await retireMissingPathsChunked(fileSeqByPath, tail ? folded : fileSeqByPath.keys());
  const { projectSeq, logEntries, unlockedThrough } = plan;
  return { projectSeq, fileSeqByPath, logEntries, unlockedThrough };
}
function readChangeLogMaxSeq(logPath) {
  let fd;
  try {
    fd = fs3.openSync(logPath, "r");
  } catch (err) {
    if (err.code === "ENOENT")
      return 0;
    throw err;
  }
  try {
    const stat = fs3.fstatSync(fd);
    let cursor = changeLogCursors.get(logPath) ?? {
      bytes: 0,
      maxSeq: 0,
      ino: stat.ino,
      dev: stat.dev
    };
    if (cursor.ino !== void 0 && (cursor.ino !== stat.ino || cursor.dev !== stat.dev) || stat.size < cursor.bytes) {
      cursor = { bytes: 0, maxSeq: 0, ino: stat.ino, dev: stat.dev };
    }
    const size = stat.size;
    if (size > cursor.bytes) {
      const tail = Buffer.alloc(size - cursor.bytes);
      const read = fs3.readSync(fd, tail, 0, tail.length, cursor.bytes);
      const complete = tail.subarray(0, read).lastIndexOf(10) + 1;
      for (const line of tail.subarray(0, complete).toString("utf-8").split("\n")) {
        const entry = line.trim() ? parseChangeLine(line) : void 0;
        if (entry && entry.seq > cursor.maxSeq)
          cursor.maxSeq = entry.seq;
      }
      cursor.bytes += complete;
    }
    changeLogCursors.set(logPath, cursor);
    return cursor.maxSeq;
  } finally {
    fs3.closeSync(fd);
  }
}
var CHANGE_LOG_LOCK = { staleMs: 5e3, waitMs: 500 };
function appendProjectChangeAllocated(cwd, build) {
  appendProjectChangesAllocated(cwd, (logMaxSeq) => [build(logMaxSeq)]);
}
function appendProjectChangesAllocated(cwd, buildAll) {
  const logPath = getProjectChangeLogPath(cwd);
  fs3.mkdirSync(path7.dirname(logPath), { recursive: true });
  readChangeLogMaxSeq(logPath);
  const append = (locked) => {
    const entries = buildAll(readChangeLogMaxSeq(logPath));
    if (entries.length === 0)
      return;
    const payload = entries.map((entry) => JSON.stringify(locked ? entry : { ...entry, unlocked: true })).join("\n");
    fs3.appendFileSync(logPath, `${payload}
`, "utf-8");
  };
  const result = withGenerationLockSync(`${logPath}.locks`, CHANGE_LOG_LOCK, () => append(true));
  if (result.held)
    return;
  const code = result.cause?.code;
  incrementDegradationCount({
    kind: "change-log-lock-unavailable",
    subject: logPath,
    reason: `appended unlocked: ${code ? `lock failed (${code})` : "lock wait ran out"}`
  });
  append(false);
}

// dist/clients/metrics/complexity-baseline.js
var MAX_BASELINE_FILES = 256;
var MAX_BLOB_BYTES = 2 * 1024 * 1024;

// dist/clients/turn-summary.js
var TurnSummaryCollector = class {
  filesByKey = /* @__PURE__ */ new Map();
  getOrCreate(filePath) {
    const key = normalizeMapKey(filePath);
    let entry = this.filesByKey.get(key);
    if (!entry) {
      entry = { filePath, displayPath: filePath, events: [] };
      this.filesByKey.set(key, entry);
    }
    return entry;
  }
  record(filePath, event) {
    this.getOrCreate(filePath).events.push(event);
  }
  recordDiagnostic(filePath, args) {
    this.record(filePath, { kind: "diagnostic", ...args });
  }
  recordAutofix(filePath, args) {
    this.record(filePath, { kind: "autofix", ...args });
  }
  recordFormat(filePath, args) {
    this.record(filePath, { kind: "format", ...args });
  }
  isEmpty() {
    return this.filesByKey.size === 0;
  }
  /** Snapshot without clearing — used for tests/observability. */
  peek() {
    return [...this.filesByKey.values()];
  }
  clear() {
    this.filesByKey.clear();
  }
  /** Consume (snapshot + clear) the run's collection, building the details payload. */
  consume(turnIndex, toDisplayPath) {
    const files = [...this.filesByKey.values()].map((entry) => ({
      ...entry,
      displayPath: toDisplayPath ? toDisplayPath(entry.filePath) : entry.filePath
    }));
    this.filesByKey.clear();
    const counts = {
      diagnostics: 0,
      autofixes: 0,
      formats: 0,
      byTool: { diagnostic: {}, autofix: {}, format: {} }
    };
    for (const file of files) {
      for (const event of file.events) {
        if (event.kind === "diagnostic")
          counts.diagnostics++;
        else if (event.kind === "autofix")
          counts.autofixes++;
        else
          counts.formats++;
        const bucket = counts.byTool[event.kind];
        bucket[event.tool] = (bucket[event.tool] ?? 0) + 1;
      }
    }
    return { version: 1, turnIndex, files, counts };
  }
};

// dist/clients/model-provider.js
var KNOWN_PREFIXES = [
  ["claude-", "anthropic"],
  ["gpt-", "openai"],
  ["o1-", "openai"],
  ["o3-", "openai"],
  ["gemini-", "google"],
  ["llama-", "meta"],
  ["mistral-", "mistral"],
  ["mixtral-", "mistral"],
  ["command-", "cohere"]
];
function deriveProviderFromModelId(modelId) {
  const id = modelId?.trim().toLowerCase();
  if (!id)
    return "";
  const separators = [...id].filter((c) => c === "/" || c === ":").length;
  if (separators === 1) {
    const sep = id.includes("/") ? "/" : ":";
    const [providerPart, ...rest] = id.split(sep);
    if (providerPart && rest.join(sep).length > 0)
      return providerPart;
    return "";
  }
  if (separators > 1)
    return "";
  for (const [prefix, provider] of KNOWN_PREFIXES) {
    if (id.startsWith(prefix))
      return provider;
  }
  return "";
}

// dist/clients/runtime-coordinator.js
var MAX_PENDING_CASCADE_RUNS = 32;
function nextTelemetrySessionId() {
  const state2 = getProcessSingleton("runtime-coordinator-telemetry", 1, () => ({
    processId: randomBytes(6).toString("hex"),
    nextGeneration: 0
  }));
  return `lens-${state2.processId}-${++state2.nextGeneration}`;
}
var MAX_CUT_ADVISORY_LANES = 16;
var MAX_BLOCKED_EXPORTERS = 64;
var MAX_MUTATION_RECEIPTS = 512;
function recordViewIncomplete(cwd, cause) {
  const why = `the change log reached seq ${cause.logMaxSeq} while this runtime was at ${cause.ownSeq} (${cause.ownSeq === 0 ? "a sibling process, or a timed-out session_start read that seeded 0; see snapshot-sequence-read-timeout" : "a sibling process logged above it"})`;
  recordDegradationOnce({
    kind: "snapshot-view-incomplete",
    subject: path8.resolve(cwd),
    reason: `snapshots are stamped incomplete (never fresh) until the next seed from the change log: ${why}`
  });
}
var EMPTY_GIT_GUARD_MEMO = {
  verdict: void 0,
  firstLine: void 0
};
var TOOL_CALL_ATTRIBUTION_CAPACITY = 256;
var TOOL_CALL_ATTRIBUTION_TTL_MS = 5 * 6e4;
var TURN_WARNINGS_CELL = "turn-warnings";
function newTurnWarningsCell() {
  return { actionable: /* @__PURE__ */ new Map(), codeQuality: /* @__PURE__ */ new Map() };
}
var TURN_STATE_CELL = "turn-state";
function newTurnStateCell() {
  return {
    cascadeRuns: [],
    pendingCascadeRuns: [],
    writtenThisTurn: new PathKeyedMap(normalizeMapKey),
    autofixDemotedThisTurn: new PathKeyedMap(normalizeMapKey),
    reportedThisTurn: /* @__PURE__ */ new Set(),
    cutAdvisoryItems: new BoundedFifoMap(MAX_CUT_ADVISORY_LANES),
    blockedExporters: new BoundedFifoMap(MAX_BLOCKED_EXPORTERS)
  };
}
function cascadeCellFor(scope, create, replace = false) {
  return scopeCell(scope, TURN_STATE_CELL, create || replace ? newTurnStateCell : void 0, replace);
}
function writeCascadeCell(target, droppedKind, write) {
  const { scope, cell } = target;
  if (!scope.isLive()) {
    recordDegradationOnce({
      kind: "cascade-owner-unresolved",
      subject: "runtime-coordinator:retired",
      reason: `a ${droppedKind} for scope ${scope.scopeId} was dropped because the session scope retired`
    });
    return false;
  }
  if (cascadeCellFor(scope, false) !== cell) {
    recordDegradationOnce({
      kind: "cascade-cell-stale",
      subject: `${scope.scopeId}:${droppedKind}`,
      reason: `a ${droppedKind} for scope ${scope.scopeId} was dropped because the scope's cascade cell was replaced`
    });
    return false;
  }
  write();
  return true;
}
var RuntimeCoordinator = class {
  // #6192: `process.cwd()` is a placeholder until a session start binds the
  // root; `_projectRootBound` says whether one has.
  _projectRoot = normalizeMapKey(process.cwd());
  _projectRootBound = false;
  // #3611: the session generation is this scope's ticket, drawn from one
  // process counter, so two coordinators (two entry evaluations) never hold
  // the same number (N4). The construction scope's ticket is the
  // coordinator's id on the `session_scope_transition` row.
  _scope = beginScope({ role: "primary" });
  _coordinatorId = this._scope.scopeId;
  _sessionStartedAt = Date.now();
  _errorDebtBaseline = null;
  _pipelineCrashCounts = new PathKeyedMap(normalizeMapKey);
  _cachedExports = /* @__PURE__ */ new Map();
  _startupScansInFlight = /* @__PURE__ */ new Map();
  _turnEndCascadeSettleStarts = /* @__PURE__ */ new Map();
  _nextCascadeSettleToken = 0;
  // #6296: cascade runs and pending computes live on each session scope's
  // turn-state cell, not on the coordinator-wide fields they replaced.
  // `_turnEndCascadeSettleStarts` stays coordinator-wide: it is the shared
  // settle deadline that any in-flight compute reads, not a taken or cleared
  // record; entries are removed in settle's finally.
  _cascadeSessionStats = {
    runs: 0,
    diagnosticsSurfaced: 0,
    coldSnapshotTouches: 0
  };
  /**
   * #5087: per-file complexity baselines, keyed by
   * `complexityBaselineKey`. Bounded (LRU), and every write goes through a
   * session handle captured before the write's first await (#4220).
   */
  _complexityBaselines = new BoundedLruCache(MAX_BASELINE_FILES);
  /**
   * Path → the session scope tickets that marked it fixed in their turn.
   *
   * #6226: one coordinator serves concurrent secondary sessions, so a mark is
   * per owner. Before it was, a secondary's turn end emptied the set and the
   * primary's next edit of the same file re-ran the immediate autofix it had
   * already run; and a secondary's agent_end drain mark, owned by nobody's
   * later turn end, skipped the primary's autofix for the rest of the session.
   */
  _fixedThisTurn = new PathKeyedMap(normalizeMapKey);
  _mutationReceipts = [];
  _droppedMutationReceipts = 0;
  _projectRulesScan = {
    rules: [],
    hasCustomRules: false
  };
  /** Process-unique and monotonic across coordinator reloads (#4213). */
  _telemetrySessionId = nextTelemetrySessionId();
  _lifecycleReason;
  _hasStableSessionId = false;
  _telemetryModel = "unknown";
  // Raw model/provider identity, separate from the combined `provider/model`
  // display string above — worklog/disposition attribution (#1448) wants the
  // two fields apart, blank when the host never supplied them. `_telemetryProvider`
  // is the explicit host value when given, else derived from the model id
  // (deriveProviderFromModelId, blank on ambiguity — never guessed).
  _telemetryModelId = "";
  _telemetryProvider = "";
  // True once a host has supplied an explicit provider this session. An
  // explicit provider is never downgraded by a derivation from a later
  // model-only call; a DERIVED provider, by contrast, is re-derived on
  // every model-only call so a mid-session model switch (e.g. gpt-5-mini →
  // claude-sonnet-4-5) doesn't leave a stale provider from the old model.
  _telemetryProviderIsExplicit = false;
  _turnIndex = 0;
  /**
   * #3540 r2: the turn half of a write order token (`writeOrderToken`).
   * `beginTurn` advances it and `resetForSession` never restarts it: the
   * widget's write guards outlive a session reset (`/reload` keeps them),
   * so a later turn's token must outrank every earlier one in the process.
   * `_turnIndex` restarts per session for telemetry.
   * #3611 (N3): drawn from the process counter (`nextOrderTurn`), because a
   * `/reload` that re-evaluates the entry builds a new coordinator while the
   * widget module keeps its guards.
   */
  _writeOrderTurn = 0;
  _writeIndex = 0;
  /**
   * #3613 F2: the per-turn cap key of each concurrent session's current turn
   * (`turnKey`), and how many such turns have started. Entries go at the
   * session's shutdown (`forgetTurnSession`).
   */
  _foreignTurnKeys = /* @__PURE__ */ new Map();
  _foreignTurns = 0;
  /**
   * #3613 G1: every turn start on this coordinator, of any session, since the
   * session reset: what `_turnIndex` counted before #3613, kept for the
   * process-level turn cadences (`turnStartCount`).
   */
  _turnStarts = 0;
  _projectSeq = 0;
  // #3511: the highest logged seq this runtime's view is known to have missed
  // (a sibling process logged it above our seq); 0 when none. Cleared by a
  // seed from the log, or by a late read that covers it.
  _viewMissingThrough = 0;
  // #3511 review round 2: the change-log entries folded by this session's
  // seed or late merge. An `unlocked` entry after it may share a seq we
  // hold, so a snapshot stamped with it is judged against the log's tags.
  _viewLogEntries = 0;
  _turnStartProjectSeq = 0;
  _fileSeq = /* @__PURE__ */ new Map();
  // File key → the projectSeq value at that file's most recent bump (#451). Lets
  // the review-graph builder ask "which files changed since I last built?" and
  // skip its per-build O(project) walk+stat sweep when only pi-observed edits
  // occurred. Keyed identically to _fileSeq (normalizeMapKey + path.resolve).
  _fileLastProjectSeq = /* @__PURE__ */ new Map();
  /**
   * The commit gate's memo of the last {@link updateGitGuardStatus}: the
   * write's own verdict and output line. The records it counts are read from
   * the store at each ask (`gitGuardStatus`, #5999).
   */
  _gitGuardMemo = EMPTY_GIT_GUARD_MEMO;
  /**
   * Per project (the `cwd` whose stored record the reason is about), the
   * reason that record cannot be confirmed (#4941 r2 F1). One record per
   * repository: a failure about B must not replace, and a write about B must
   * not clear, the uncertainty about A.
   */
  _gitGuardCacheUnknown = new PathKeyedMap(normalizeMapKey);
  /**
   * #4733 r2 F12: per file, a dispatch that never answered
   * (`pipeline_crash`, `pipeline_error`). It is about that file, not the
   * persisted record, so it lives apart from the record's latch above: only
   * that file's own dispatch returning removes it, and no record write or
   * delete does. Cleared per session.
   */
  _gitGuardUnansweredDispatches = new PathKeyedMap(normalizeMapKey);
  callGraph = null;
  wordIndex = null;
  _readGuard = null;
  /**
   * #4942: the read guard of each concurrent in-process session, keyed by the
   * owner `recordSession` names (its session id, opaque here). Entries go at
   * the session's shutdown (`forgetTurnSession`) and with the coordinator's
   * own reset.
   */
  _foreignReadGuards = /* @__PURE__ */ new Map();
  _pendingDeferredMutations = new PathKeyedMap(normalizeMapKey);
  /** tool_call → tool_result path-attribution correlation (#1642). */
  _toolCallAttributions = new BoundedLruCache(TOOL_CALL_ATTRIBUTION_CAPACITY);
  /**
   * #3555: a widening rides its own correlation, with the same bound. Since
   * #4138 a read also carries a {@link ToolCallAttribution} (its origin cwd
   * is what a relative read path resolves against at tool_result); the
   * widening stays separate because it outlives a blocked call's attribution.
   */
  _readWidenings = new BoundedLruCache(TOOL_CALL_ATTRIBUTION_CAPACITY);
  /**
   * #5551: per tool call, the files `recordMutationOutcome` recorded for it
   * while its tool ran. Its `tool_result` takes the set and dispatches each
   * file, whatever the tool is named, so no producer reports its own writes
   * and no table admits it by name. A call with no `tool_result` (a blocked
   * call, a tool run outside pi) is evicted by the same bound as an
   * attribution; a set holds the files of one call.
   */
  _callWrites = new BoundedLruCache(TOOL_CALL_ATTRIBUTION_CAPACITY);
  /**
   * #5120: a call whose `edits` were rewritten to the matched subset of a
   * partly matching batch, keyed by that call's own `event.input`. pi hands
   * both hooks one `args` object per call (a fresh clone), so only that
   * call's `tool_result` finds the record: a call a later handler blocked
   * or an abort ended gets no `tool_result`, and a later call reusing its id
   * carries other `args`. The entry dies with its `args`; no id, TTL or
   * session reset is involved.
   */
  _partialApplies = /* @__PURE__ */ new WeakMap();
  _lspReadWarmState = new PathKeyedMap(normalizeMapKey);
  /**
   * #5999: the in-session blocker store, the one place a blocker is born,
   * retired and read. It takes this coordinator's session rule and turn.
   */
  blockers = new BlockerLedger({
    turnSession: (sessionId) => this.turnSession(sessionId),
    recordSession: (sessionId) => this.recordSession(sessionId),
    projectRoot: () => this.projectRoot || void 0,
    turnIndex: () => this._turnIndex,
    orderTurn: () => this._writeOrderTurn,
    retireWidgetCitedRows: (filePath, rows) => {
      retireWidgetCitedRows(filePath, rows);
    }
  });
  // #484: opt-in per-RUN summary of diagnostics/autofixes/formats,
  // accumulated across the run's turns and consumed once at the
  // agent_settled quiet window. The collector itself is always constructed
  // (cheap, empty Map) but callers gate recording behind the
  // `lens-turn-summary` flag so it's a true no-op when the feature is off.
  _turnSummary = new TurnSummaryCollector();
  // #2402/#1053: session-scoped applied-edit records for exact-retry
  // recognition. Both producers (partial-apply commit, full native-edit
  // success) write here; the preflight consults it before declaring an
  // oldText miss, so an identical retry never re-executes a committed write.
  partialApplyRecords = new PartialApplyRecordStore();
  resetForSession(startedAt = Date.now()) {
    const previous = this._scope;
    retireScope(previous, "superseded");
    this._scope = beginScope({
      role: "primary",
      parentScopeId: previous.scopeId,
      coordinatorId: this._coordinatorId
    });
    this._sessionStartedAt = startedAt;
    this._complexityBaselines.clear();
    this._pipelineCrashCounts.clear();
    this._cachedExports.clear();
    this.wordIndex = null;
    this._startupScansInFlight.clear();
    for (const run of cascadeCellFor(previous, false)?.cascadeRuns ?? []) {
      logCascadeDelivery(run, "session-reset", "dropped", {
        turn: this._turnIndex
      });
    }
    this.clearCascadeState(previous);
    this._turnEndCascadeSettleStarts.clear();
    this._cascadeSessionStats = {
      runs: 0,
      diagnosticsSurfaced: 0,
      coldSnapshotTouches: 0
    };
    this._fixedThisTurn.clear();
    this._mutationReceipts = [];
    this._droppedMutationReceipts = 0;
    this._telemetrySessionId = nextTelemetrySessionId();
    this._hasStableSessionId = false;
    this._telemetryModel = "unknown";
    this._telemetryModelId = "";
    this._telemetryProvider = "";
    this._telemetryProviderIsExplicit = false;
    this._turnIndex = 0;
    this._turnStarts = 0;
    this._writeIndex = 0;
    this._projectSeq = 0;
    this._viewMissingThrough = 0;
    this._viewLogEntries = 0;
    this._turnStartProjectSeq = 0;
    this._fileSeq.clear();
    this._fileLastProjectSeq.clear();
    this._gitGuardMemo = EMPTY_GIT_GUARD_MEMO;
    this._gitGuardCacheUnknown.clear();
    this._gitGuardUnansweredDispatches.clear();
    this._readGuard = null;
    this._foreignReadGuards.clear();
    this._pendingDeferredMutations.clear();
    this._toolCallAttributions.clear();
    this._readWidenings.clear();
    this._callWrites.clear();
    this._lspReadWarmState.clear();
    this.blockers.clear();
    this._turnSummary.clear();
    this.partialApplyRecords.clear();
  }
  get sessionStartedAt() {
    return this._sessionStartedAt;
  }
  get cascadeSessionStats() {
    return this._cascadeSessionStats;
  }
  recordCascadeRun(diagnosticsSurfaced, coldSnapshotTouches) {
    this._cascadeSessionStats.runs += 1;
    this._cascadeSessionStats.diagnosticsSurfaced += diagnosticsSurfaced;
    this._cascadeSessionStats.coldSnapshotTouches += coldSnapshotTouches;
  }
  /**
   * `blockerFile` is the file `hasBlockers` speaks for (the write's own); a
   * verdict with no file is a repository-less blocker, which every tree's
   * commit gate counts (#4941).
   */
  updateGitGuardStatus(hasBlockers, output, blockerFile) {
    this._gitGuardMemo = {
      verdict: hasBlockers ? { filePath: blockerFile } : void 0,
      firstLine: output.split("\n").map((line) => line.trim()).find((line) => line.length > 0)
    };
  }
  /**
   * The commit gate's status over the blockers `inScope` admits (every one
   * when omitted): whether any counts, and the first one's summary. #4941:
   * the gate asks for the tree being committed, so a blocker in another
   * repository neither refuses the commit nor names its file.
   */
  gitGuardStatus(inScope) {
    const { verdict, firstLine } = this._gitGuardMemo;
    const entries = gateCountedRecords(this.blockers.getInlineBlockersSnapshot());
    const counted = inScope ? entries.filter((entry) => inScope(entry.filePath)) : entries;
    const verdictCounts = verdict !== void 0 && verdict.filePath === void 0;
    if (!verdictCounts && counted.length === 0) {
      return { hasBlockers: false, summary: "" };
    }
    return {
      hasBlockers: true,
      summary: (counted.map((entry) => entry.summary).find(Boolean) ?? firstLine ?? "Unresolved blockers detected").slice(0, 160)
    };
  }
  get gitGuardHasBlockers() {
    return this.gitGuardStatus().hasBlockers;
  }
  get gitGuardSummary() {
    return this.gitGuardStatus().summary;
  }
  /** `cwd` is the project whose stored record the reason is about (#4941). */
  markGitGuardCacheUnknown(reason, cwd) {
    this._gitGuardCacheUnknown.set(cwd, reason);
  }
  /** A write or retirement of `cwd`'s record answers that project's reason only. */
  clearGitGuardCacheUnknown(cwd) {
    this._gitGuardCacheUnknown.delete(cwd);
  }
  /**
   * The first latched reason about a project `inScope` accepts, or the first
   * of all when `inScope` is absent (a command the gate cannot place in a
   * tree is judged by every project's reason).
   */
  gitGuardCacheUnknownFor(inScope) {
    for (const [cwd, reason] of this._gitGuardCacheUnknown) {
      if (!inScope || inScope(cwd))
        return reason;
    }
    return void 0;
  }
  markGitGuardDispatchUnanswered(filePath, reason) {
    this._gitGuardUnansweredDispatches.set(filePath, reason);
  }
  /** The file's dispatch returned: it answers its own latch, and only that. */
  answerGitGuardDispatch(filePath) {
    this._gitGuardUnansweredDispatches.delete(filePath);
  }
  /** Every file whose dispatch has not answered, with its reason, in order. */
  get gitGuardUnansweredDispatches() {
    return [...this._gitGuardUnansweredDispatches].map(([filePath, reason]) => ({ filePath, reason }));
  }
  /**
   * #4921: whether `sessionId`'s turn is this coordinator's own session, the
   * rule {@link beginTurn} applies: a turn with no session id of its own is
   * the coordinator's. A concurrent in-process secondary's is not.
   */
  isCoordinatorSession(sessionId) {
    return this.turnSession(sessionId) === this._telemetrySessionId;
  }
  /** #4921: the `session` a record written by `sessionId`'s turn carries. */
  recordSession(sessionId) {
    return sessionId === void 0 || this.isCoordinatorSession(sessionId) ? {} : { session: sessionId };
  }
  /**
   * Start a turn. `sessionId` is the turn's own session (its ctx's stable id);
   * omitted, or equal to this coordinator's session, the turn is the
   * coordinator's own. #3613 (S4, N2): a concurrent secondary's turn on this
   * coordinator advances only its own turn identity and its own per-turn
   * records. The turn counter, the write-order turn, the turn's change
   * window and the carried cascade runs are the primary's.
   */
  beginTurn(sessionId) {
    this._turnStarts += 1;
    const turnSession = this.turnSession(sessionId);
    const isOwnTurn = turnSession === this._telemetrySessionId;
    const ownTurnState = isOwnTurn ? cascadeCellFor(this._scope, false) : sessionCell(turnSession, TURN_STATE_CELL);
    if (ownTurnState) {
      ownTurnState.cascadeRuns = ownTurnState.cascadeRuns.flatMap((run) => {
        const carriedTurns = (run.carriedTurns ?? 0) + 1;
        if (carriedTurns > 1) {
          logCascade({
            phase: "cascade_carry_over_drop",
            filePath: run.filePath,
            neighborCount: run.neighborCount,
            diagnosticCount: run.diagnosticCount,
            metadata: { carriedTurns, turnIndex: this._turnIndex }
          });
          logCascadeDelivery(run, "carry-over-expired", "dropped", {
            turn: this._turnIndex
          });
          return [];
        }
        return [{ ...run, carriedTurns }];
      });
      ownTurnState.writtenThisTurn.clear();
      ownTurnState.autofixDemotedThisTurn.clear();
      ownTurnState.reportedThisTurn.clear();
    }
    if (!isOwnTurn) {
      beginTurnContext(turnSession);
      this._foreignTurns += 1;
      this._foreignTurnKeys.set(turnSession, this._turnIndex + this._foreignTurns / (this._foreignTurns + 1));
      this.clearTurnWarnings(turnSession);
      return;
    }
    this.clearTurnWarnings(turnSession);
    this._turnStartProjectSeq = this._projectSeq;
    this._turnIndex += 1;
    this._writeOrderTurn = nextOrderTurn();
    beginTurnContext(this._telemetrySessionId);
    this._writeIndex = 0;
  }
  /**
   * THE one mutation seam. Every producer of an in-project file mutation —
   * native write/edit, recognized bash writes, format/autofix, LSP workspace
   * edits, and (phase 2) opaque script-write recovery — records through here,
   * once: it bumps the seq store (`bumpFileSeq`), appends a bounded attributed
   * receipt, and optionally appends the durable change-log entry. Consumers
   * derive from `getFilesChangedSince` / `getMutationsSince`; no producer or
   * consumer may hand-roll a parallel bump+log pairing (#2000 phase 1).
   *
   * Receipt recording never throws; change-log append failures route to
   * `onAppendError` (default: swallowed) so telemetry cannot break dispatch.
   */
  recordProjectMutation(args) {
    let logged;
    if (args.cwd !== void 0) {
      try {
        const cwd = args.cwd;
        appendProjectChangeAllocated(cwd, (logMaxSeq) => {
          const ownSeq = this._projectSeq;
          logged = this.bumpFileSeq(args.filePath, logMaxSeq);
          if (this._viewMissingThrough > 0) {
            recordViewIncomplete(cwd, { ownSeq, logMaxSeq });
          }
          return {
            seq: logged.projectSeq,
            timestamp: (/* @__PURE__ */ new Date()).toISOString(),
            sessionId: this.turnSession(args.sessionId),
            turnIndex: this.turnIndex,
            source: args.source,
            filePath: path8.resolve(args.filePath),
            fileSeq: logged.fileSeq,
            changedRange: args.changedRange
          };
        });
      } catch (err) {
        args.onAppendError?.(err);
      }
    }
    const { projectSeq, fileSeq, key } = logged ?? this.bumpFileSeq(args.filePath);
    this.recordMutationReceipt({ projectSeq, fileSeq, key }, args.source);
    return { projectSeq, fileSeq };
  }
  /**
   * #4535: the bulk form of {@link recordProjectMutation}, for a disk change
   * pi-lens did not author that spans many paths (a publisher's recorded
   * population). It allocates from the SAME sequence, in ONE locked append:
   * `appendProjectChangesAllocated` takes the change-log lock once and writes
   * every line under it, so a 400-path HEAD move costs one lock round-trip
   * inside a hook budget instead of 400. The lock-failure semantics are the
   * single writer's: when the lock is unavailable every appended line is
   * tagged `unlocked` and one `change-log-lock-unavailable` degradation is
   * recorded for the batch. Receipts are appended per path with the same ring
   * cap and drop counter as a single mutation.
   *
   * Returns the batch's last allocated `projectSeq` (the record's seq after
   * the batch) and each path's `fileSeq` keyed by the bump's normalized key.
   * Duplicate paths are the caller's to collapse: each entry bumps.
   */
  recordProjectMutations(args) {
    let logged;
    if (args.cwd !== void 0 && args.paths.length > 0) {
      try {
        const cwd = args.cwd;
        const paths = args.paths;
        appendProjectChangesAllocated(cwd, (logMaxSeq) => {
          const ownSeq = this._projectSeq;
          const bumps2 = paths.map((filePath) => this.bumpFileSeq(filePath, logMaxSeq));
          logged = bumps2;
          if (this._viewMissingThrough > 0) {
            recordViewIncomplete(cwd, { ownSeq, logMaxSeq });
          }
          return bumps2.map((bump, index) => ({
            seq: bump.projectSeq,
            timestamp: (/* @__PURE__ */ new Date()).toISOString(),
            sessionId: this.telemetrySessionId,
            turnIndex: this.turnIndex,
            source: args.source,
            filePath: path8.resolve(paths[index]),
            fileSeq: bump.fileSeq
          }));
        });
      } catch (err) {
        args.onAppendError?.(err);
      }
    }
    const bumps = logged ?? args.paths.map((filePath) => this.bumpFileSeq(filePath));
    const fileSeqs = /* @__PURE__ */ new Map();
    for (const bump of bumps) {
      this.recordMutationReceipt({ projectSeq: bump.projectSeq, fileSeq: bump.fileSeq, key: bump.key }, args.source);
      fileSeqs.set(bump.key, bump.fileSeq);
    }
    return { projectSeq: this._projectSeq, fileSeqs };
  }
  /**
   * The receipt ring (§ {@link MutationReceipt}): one entry per bump, oldest
   * evicted at the cap and counted, never silently incomplete. One writer, so
   * the single and bulk mutation paths cannot drift apart on attribution.
   */
  recordMutationReceipt(bump, source) {
    if (this._mutationReceipts.length >= MAX_MUTATION_RECEIPTS) {
      this._mutationReceipts.shift();
      this._droppedMutationReceipts += 1;
    }
    this._mutationReceipts.push({
      seq: bump.projectSeq,
      // Reuse the bump's normalized key (a realpath syscall: ~200us on
      // Windows, ~1.8us on POSIX since #3098) — never re-derive it here.
      filePath: bump.key,
      source,
      turnIndex: this._turnIndex,
      ts: Date.now()
    });
  }
  /**
   * Attributed mutations whose seq is strictly after `seq` — the receipt-level
   * counterpart of {@link getFilesChangedSince}. Bounded: entries evicted by
   * the ring cap are gone; compare `droppedMutationReceiptCount` against zero
   * before treating the result as a complete window.
   */
  getMutationsSince(seq) {
    return this._mutationReceipts.filter((r) => r.seq > seq).map((r) => ({ ...r }));
  }
  get droppedMutationReceiptCount() {
    return this._droppedMutationReceipts;
  }
  /**
   * Atomically records write/edit ordering before debounce can coalesce it.
   *
   * Takes the classified {@link MutationKind}, not a raw tool name (#2423):
   * an edit-shaped tool pi-lens does not name still demotes this file to the
   * deferred pass, which is the safe timing.
   */
  /**
   * #6296: resolve the turn-state cell of `owner` (the session scope, or a
   * lineage handle to one). Absent, this coordinator's own scope. A retired
   * owner is dropped with one record instead of landing in another session's
   * cell; the record's subject carries the site and cause, so one once-key
   * does not swallow another site's miss. A stale dispatch capture (retired
   * scope or replaced cell) drops with one record naming the lane when it
   * carries a payload: the generation guard's `runtime-session:turn-end:<lane>`
   * row for a retired scope, or the cascade cell guard's
   * `<scopeId>:turn-end:<lane>` row for a replaced cell.
   */
  turnStateCellFor(owner, site, dropped = { hasPayload: true }) {
    let scope;
    if (owner === void 0) {
      scope = this._scope;
    } else if ("role" in owner) {
      scope = owner;
    } else if ("cell" in owner) {
      if (owner.scope.isLive() && cascadeCellFor(owner.scope, false) === owner.cell)
        return owner.cell;
      if (dropped.hasPayload) {
        const subject = dropped.lane ? `turn-end:${dropped.lane}` : `${TURN_STATE_CELL}:${site}`;
        if (!owner.scope.isLive()) {
          if (owner.life)
            owner.life.guardedWrite(subject, () => void 0);
          else
            recordDegradationOnce({
              kind: "session-scope-lookup-missed",
              subject: `${TURN_STATE_CELL}:${site}:retired`,
              reason: `a turn-state ${site} named a retired session scope, so it was dropped instead of landing in another session's turn state`
            });
        } else {
          writeCascadeCell(owner, subject, () => {
          });
        }
      }
      return void 0;
    } else {
      scope = scopeOfLineage(owner);
    }
    if (!scope) {
      recordDegradationOnce({
        kind: "session-scope-lookup-missed",
        subject: `${TURN_STATE_CELL}:${site}:unresolved`,
        reason: `a turn-state ${site} had no resolvable session scope, so it failed closed to the coordinator's own turn state`
      });
      scope = this._scope;
    }
    if (!scope.isLive()) {
      recordDegradationOnce({
        kind: "session-scope-lookup-missed",
        subject: `${TURN_STATE_CELL}:${site}:retired`,
        reason: `a turn-state ${site} named a retired session scope, so it was dropped instead of landing in another session's turn state`
      });
      return void 0;
    }
    return cascadeCellFor(scope, true);
  }
  recordMutationToolReceipt(filePath, kind, owner) {
    const cell = this.turnStateCellFor(owner, "mutation-receipt");
    if (!cell)
      return { autofixMode: kind === "edit" ? "deferred" : "immediate" };
    if (kind === "write") {
      cell.writtenThisTurn.set(filePath, true);
    } else if (cell.writtenThisTurn.has(filePath)) {
      cell.autofixDemotedThisTurn.set(filePath, true);
      this._fixedThisTurn.delete(filePath);
    }
    return {
      autofixMode: kind === "edit" || cell.autofixDemotedThisTurn.has(filePath) ? "deferred" : "immediate"
    };
  }
  /** #6296: record the file a tool_result just reported for `owner`'s turn. */
  recordReportedThisTurn(filePath, owner) {
    this.turnStateCellFor(owner, "reported-file")?.reportedThisTurn.add(filePath);
  }
  nextWriteIndex() {
    this._writeIndex += 1;
    return this._writeIndex;
  }
  peekWriteIndex() {
    return this._writeIndex;
  }
  /**
   * #3540: draw the next write index as an order token that spans turns
   * (`writeOrderToken`), for a writer whose token is compared against
   * another turn's: the widget store and the inline-blocker retire.
   */
  nextWriteOrderToken() {
    return writeOrderToken(this._writeOrderTurn, this.nextWriteIndex());
  }
  setTelemetryIdentity(identity) {
    if (identity.sessionId && identity.sessionId.trim()) {
      this._telemetrySessionId = identity.sessionId.trim();
      setTurnContextSession(this._telemetrySessionId);
    }
    const model = identity.model?.trim();
    const provider = identity.provider?.trim();
    if (model && provider) {
      this._telemetryModel = `${provider}/${model}`;
    } else if (model) {
      this._telemetryModel = model;
    } else if (provider) {
      this._telemetryModel = provider;
    }
    if (model)
      this._telemetryModelId = model;
    if (provider) {
      this._telemetryProvider = provider;
      this._telemetryProviderIsExplicit = true;
    } else if (model && !this._telemetryProviderIsExplicit) {
      this._telemetryProvider = deriveProviderFromModelId(model);
    }
  }
  get telemetrySessionId() {
    return this._telemetrySessionId;
  }
  /**
   * Pin the session identity to pi's STABLE session id and record why this
   * session started (#190). Called AFTER {@link resetForSession} (which assigns
   * a fresh random id), so the stable id — when pi provides one via
   * `ctx.sessionManager.getSessionId()` — wins and survives a quit→resume.
   */
  setSessionLifecycle(args) {
    if (args.sessionId && args.sessionId.trim()) {
      this._telemetrySessionId = args.sessionId.trim();
      this._hasStableSessionId = true;
    }
    this._lifecycleReason = args.reason;
  }
  /** Why the current session started: new | resume | fork | reload | startup. */
  get sessionLifecycleReason() {
    return this._lifecycleReason;
  }
  /** True once a stable pi session id has been pinned (vs the random fallback). */
  get hasStableSessionId() {
    return this._hasStableSessionId;
  }
  get telemetryModel() {
    return this._telemetryModel;
  }
  /** Raw model id (never the combined `provider/model` display string), blank
   * when the host hasn't reported one this session. Worklog/disposition
   * attribution (#1448) reads this, not {@link telemetryModel}. */
  get telemetryModelId() {
    return this._telemetryModelId;
  }
  /** Explicit host-reported provider, or a conservative derivation from the
   * model id (see clients/model-provider.ts), blank when neither is known. */
  get telemetryProviderId() {
    return this._telemetryProvider;
  }
  get turnIndex() {
    return this._turnIndex;
  }
  /**
   * #3613 G1: the turn starts of every session on this coordinator since the
   * session reset. A process-level turn cadence (the memory sample, the
   * smells re-check) paces on it: an integer, so its `% N` gate is met, and
   * moved by a subagent's turns, which run inside one primary turn.
   */
  get turnStartCount() {
    return this._turnStarts;
  }
  /** #3540 r2: the order turn a write token is drawn in; never restarts. */
  get writeOrderTurn() {
    return this._writeOrderTurn;
  }
  get projectSeq() {
    return this._projectSeq;
  }
  /** True when a snapshot of this runtime must not claim `projectSeq` (#3511). */
  get viewMissesLoggedEntries() {
    return this._viewMissingThrough > 0;
  }
  /** The change-log entries this session's seed or merge folded (#3511). */
  get viewLogEntries() {
    return this._viewLogEntries;
  }
  get turnStartProjectSeq() {
    return this._turnStartProjectSeq;
  }
  seedProjectSequence(projectSeq, fileSeqByPath, logEntries = 0) {
    this._projectSeq = Math.max(0, Math.floor(projectSeq));
    this._viewMissingThrough = 0;
    this._viewLogEntries = logEntries;
    this._turnStartProjectSeq = this._projectSeq;
    this._fileSeq.clear();
    this._fileLastProjectSeq.clear();
    const keysNormalized = fileSeqByPath !== void 0 && isNormalizedProjectSequenceMap(fileSeqByPath);
    for (const [filePath, seq] of fileSeqByPath ?? []) {
      const key = keysNormalized ? filePath : normalizeMapKey(path8.resolve(filePath));
      this._fileSeq.set(key, Math.max(0, seq));
    }
  }
  /**
   * #3511 review B2: fold a late sequence read (session_start's deferred one,
   * after a timed-out read seeded 0) into a session that has already
   * advanced. Unlike `seedProjectSequence` it never lowers the seq or a
   * file's seq, and keeps the in-window changed-since marks. It clears the
   * incomplete mark only when the read reaches every entry the view missed:
   * locked allocation appends entries in rising seq order, so a read whose
   * max is at or above that seq saw all of them. An unlocked entry breaks
   * that order; readers catch it by its tag after the fold point, which the
   * merge only ever advances (review round 2).
   */
  mergeProjectSequence(projectSeq, fileSeqByPath, logEntries = 0) {
    this._projectSeq = Math.max(this._projectSeq, Math.floor(projectSeq));
    this._viewLogEntries = Math.max(this._viewLogEntries, logEntries);
    const keysNormalized = isNormalizedProjectSequenceMap(fileSeqByPath);
    for (const [filePath, seq] of fileSeqByPath) {
      const key = keysNormalized ? filePath : normalizeMapKey(path8.resolve(filePath));
      this._fileSeq.set(key, Math.max(this._fileSeq.get(key) ?? 0, seq));
    }
    if (projectSeq >= this._viewMissingThrough)
      this._viewMissingThrough = 0;
  }
  bumpFileSeq(filePath, logMaxSeq = 0) {
    const key = normalizeMapKey(path8.resolve(filePath));
    if (logMaxSeq > this._projectSeq) {
      this._projectSeq = logMaxSeq;
      this._viewMissingThrough = Math.max(this._viewMissingThrough, logMaxSeq);
    }
    this._projectSeq += 1;
    const fileSeq = (this._fileSeq.get(key) ?? 0) + 1;
    this._fileSeq.set(key, fileSeq);
    this._fileLastProjectSeq.set(key, this._projectSeq);
    return { projectSeq: this._projectSeq, fileSeq, key };
  }
  /**
   * Files whose most recent bump happened AFTER `seq` — i.e. every file the
   * review graph would need to re-ingest to catch up from a build taken at
   * projectSeq `seq` (#451). Returns NORMALIZED keys (normalizeMapKey +
   * path.resolve), the same form the builder's fileSignatures map uses, so the
   * caller can compare without re-normalizing.
   */
  getFilesChangedSince(seq) {
    const changed = [];
    for (const [key, lastSeq] of this._fileLastProjectSeq) {
      if (lastSeq > seq)
        changed.push(key);
    }
    return changed;
  }
  getFileSeq(filePath) {
    return this._fileSeq.get(normalizeMapKey(path8.resolve(filePath))) ?? 0;
  }
  getFileSeqEntries() {
    return [...this._fileSeq.entries()];
  }
  get fileSeqCount() {
    return this._fileSeq.size;
  }
  get sessionGeneration() {
    return this._scope.scopeId;
  }
  /** #3611: the session scope this coordinator serves. */
  get sessionScope() {
    return this._scope;
  }
  /**
   * #3499: a handle on the current session, for a write that lands after an
   * await which can outlive the session (a fire-and-forget quiet window).
   * #3611: a `LineageHandle` on the current scope.
   */
  captureSessionGeneration() {
    return this._scope.capture();
  }
  isCurrentSession(generation) {
    return this._scope.scopeId === generation && this._scope.isLive();
  }
  markStartupScanInFlight(name, generation) {
    this._startupScansInFlight.set(name, generation);
  }
  clearStartupScanInFlight(name, generation) {
    const owner = this._startupScansInFlight.get(name);
    if (owner === generation) {
      this._startupScansInFlight.delete(name);
    }
  }
  isStartupScanInFlight(name) {
    return this._startupScansInFlight.has(name);
  }
  formatPipelineCrashNotice(filePath, err) {
    const count = (this._pipelineCrashCounts.get(filePath) ?? 0) + 1;
    this._pipelineCrashCounts.set(filePath, count);
    const message = err instanceof Error ? err.message : String(err);
    const shortMessage = message.split("\n")[0].slice(0, 220);
    const shouldSurface = count <= RUNTIME_CONFIG.crashNotice.alwaysShowFirstN || count % RUNTIME_CONFIG.crashNotice.showEveryNth === 0;
    if (!shouldSurface)
      return "";
    return [
      "\u26A0\uFE0F pi-lens pipeline crashed while analyzing this write.",
      `File: ${path8.basename(filePath)} | crash count this session: ${count}`,
      `Error: ${shortMessage}`,
      "Recovery: LSP service was reset. If this repeats, rerun with --no-lsp and report the file + stack."
    ].join("\n");
  }
  getCrashEntries() {
    return Array.from(this._pipelineCrashCounts.entries());
  }
  get projectRoot() {
    return this._projectRoot;
  }
  set projectRoot(value) {
    this._projectRoot = normalizeMapKey(value);
    this._projectRootBound = true;
  }
  /**
   * #6192: bind the root of a session that start declined, when no session
   * start has bound this coordinator yet. pi re-evaluates the extension for a
   * load its factory cache does not serve, so a declined session can be the
   * only session on its coordinator; skipping `handleSessionStart` (#473) left
   * that coordinator on the host's cwd. A root a start already bound belongs to
   * that session and stays. Returns whether this call bound it.
   */
  bindProjectRootIfUnbound(root) {
    if (this._projectRootBound)
      return false;
    this.projectRoot = root;
    return true;
  }
  get errorDebtBaseline() {
    return this._errorDebtBaseline;
  }
  set errorDebtBaseline(value) {
    this._errorDebtBaseline = value;
  }
  get cachedExports() {
    return this._cachedExports;
  }
  /**
   * #6296 F7/r5: clear a scope's cascade cell before its binding goes away by
   * replacing the cell object; in-flight captures go stale by identity while
   * the scope's own generation and its other writes stay untouched.
   */
  clearCascadeState(scope) {
    if (!cascadeCellFor(scope, false))
      return;
    cascadeCellFor(scope, true, true);
  }
  /**
   * #6296: resolve a cascade owner and capture its current cell at dispatch.
   * A missing or plain handle fails closed to the coordinator with one
   * record; a retired owner is dropped with one record.
   */
  captureCascade(owner, site) {
    let scope;
    if (owner !== void 0) {
      if ("role" in owner)
        scope = owner;
      else if ("cell" in owner)
        return owner;
      else
        scope = scopeOfLineage(owner);
    }
    if (!scope) {
      recordDegradationOnce({
        kind: "cascade-owner-unresolved",
        subject: "runtime-coordinator",
        reason: `a ${site} append had no resolvable session scope, so it failed closed to the coordinator's own turn state`
      });
      scope = this._scope;
    }
    if (!scope.isLive()) {
      recordDegradationOnce({
        kind: "cascade-owner-unresolved",
        subject: "runtime-coordinator:retired",
        reason: `a ${site} append named a retired session scope, so it was dropped instead of landing in another session's turn state`
      });
      return void 0;
    }
    const cell = cascadeCellFor(scope, true);
    return cell ? { scope, cell, life: scope.capture() } : void 0;
  }
  /** Capture the owner's cascade cell at dispatch (handler/turn entry). */
  captureCascadeCell(owner) {
    return this.captureCascade(owner, "cascade cell");
  }
  appendCascadeRun(run, owner) {
    const target = this.captureCascade(owner, "cascade run");
    if (!target)
      return;
    writeCascadeCell(target, "cascade run", () => {
      run.deliveryLatch ??= { recorded: false };
      target.cell.cascadeRuns.push(run);
    });
  }
  /**
   * #3512: `generation` is the session the compute was dispatched in, used
   * only to resolve an owner scope when no `owner` is supplied; it is not a
   * cascade fence. #6296 r5: `owner` names the session or dispatch capture
   * whose cascade cell holds the compute; absent, the generation handle's
   * captured scope answers, and a plain handle fails closed to the
   * coordinator's scope. `_filePath` is the edited file the compute belongs to.
   */
  appendCascadePromise(p, generation, _filePath, analysisRootMode = "session", owner) {
    if (!canWriteAnalysisRoot(analysisRootMode))
      return;
    const target = this.captureCascade(owner ?? generation, "cascade compute");
    if (!target)
      return;
    writeCascadeCell(target, "cascade compute", () => {
      const cell = target.cell;
      if (cell.pendingCascadeRuns.length < MAX_PENDING_CASCADE_RUNS) {
        cell.pendingCascadeRuns.push(p);
        return;
      }
      recordDegradationOnce({
        kind: "cascade-pending-cap",
        subject: "runtime-coordinator",
        reason: `deferred cascade admission capped at ${MAX_PENDING_CASCADE_RUNS}`
      });
      void p.then((run) => writeCascadeCell(target, "cascade overflow", () => {
        run.deliveryLatch ??= { recorded: false };
        target.cell.cascadeRuns.push(run);
      })).catch(() => {
      });
    });
  }
  /**
   * The active turn_end settle clock, or undefined outside that wait.
   *
   * #1462 review F-F: every cascade compute in flight on this coordinator
   * reads the SAME clock. `_turnEndCascadeSettleStarts` is keyed by settle
   * token so `settleCascadeRuns` can distinguish its own drain from a nested
   * one, but this getter always answers with the latest active window —
   * there is one turn_end per runtime, not one per caller. A cascade begun
   * moments before turn_end and one begun long before it both measure elapsed
   * time against the same start, which is correct: they are racing the same
   * settle wait and share its deadline, not separate ones.
   */
  getTurnEndCascadeSettleStart() {
    let latest;
    for (const start of this._turnEndCascadeSettleStarts.values())
      latest = start;
    return latest;
  }
  /**
   * Drain the deferred cascade computes kicked off this turn (#450), racing them
   * against a bounded wait. Fulfilled runs feed the same accumulator as inline
   * runs (appendCascadeRun). A promise still pending at the cap is retained so a
   * late-resolving compute is picked up on the next turn_end rather than lost.
   * The stored promises never reject (pipeline guarantees an "error" skip-run).
   */
  async settleCascadeRuns(maxWaitMs, settleOptions = {}, scope = this._scope) {
    const fence = settleOptions.generation ?? scope.capture();
    if (fence.guardedWrite("cascade-settle", () => true) === void 0)
      return { settled: 0, timedOut: 0 };
    if (!scope.isLive())
      return { settled: 0, timedOut: 0 };
    const cell = cascadeCellFor(scope, false);
    const pending = cell?.pendingCascadeRuns;
    if (!cell || !pending || pending.length === 0)
      return { settled: 0, timedOut: 0 };
    cell.pendingCascadeRuns = [];
    const target = { scope, cell };
    const settleToken = settleOptions.trackTurnEndClock ? ++this._nextCascadeSettleToken : void 0;
    if (settleToken !== void 0) {
      this._turnEndCascadeSettleStarts.set(settleToken, Date.now());
    }
    let settleTimer;
    try {
      const tracked = pending.map((p) => {
        const entry = { done: false, promise: p };
        entry.promise = p.then((run) => {
          entry.done = true;
          entry.run = run;
          return run;
        });
        return entry;
      });
      const timeout = new Promise((resolve3) => {
        settleTimer = setTimeout(resolve3, timerDelay(maxWaitMs));
        settleTimer.unref?.();
      });
      await Promise.race([
        Promise.allSettled(tracked.map((t) => t.promise)),
        timeout
      ]);
      let settled = 0;
      let timedOut = 0;
      for (const entry of tracked) {
        const { run } = entry;
        if (entry.done && run) {
          writeCascadeCell(target, "settle run", () => {
            run.deliveryLatch ??= { recorded: false };
            target.cell.cascadeRuns.push(run);
          });
          settled += 1;
        } else {
          writeCascadeCell(target, "settle pending", () => {
            target.cell.pendingCascadeRuns.push(entry.promise);
          });
          timedOut += 1;
        }
      }
      return { settled, timedOut };
    } finally {
      clearTimeout(settleTimer);
      if (settleToken !== void 0) {
        this._turnEndCascadeSettleStarts.delete(settleToken);
      }
    }
  }
  /**
   * #3813/#3901: park the items a lane's advisory showed and the turn-end cap
   * cut. Their producers have no queue to restore (the scan cache is
   * overwritten and the edited-file worklist retired before the cap runs), so
   * the lane re-checks each parked item against its next fresh run. Replaces
   * the lane's earlier entry. Returns the lane evicted to stay within
   * `MAX_CUT_ADVISORY_LANES`, if any.
   */
  parkCutAdvisoryItems(lane, items, owner) {
    const cell = this.turnStateCellFor(owner, "cut-advisory", {
      lane,
      hasPayload: items.length > 0
    });
    if (!cell)
      return [];
    cell.cutAdvisoryItems.delete(lane);
    if (items.length === 0)
      return [];
    return cell.cutAdvisoryItems.set(lane, [...items]).map(([key]) => key);
  }
  /** Remove and return a lane's parked items: they are offered once. */
  takeCutAdvisoryItems(lane, owner) {
    const hasPayload = owner !== void 0 && "cell" in owner ? owner.cell.cutAdvisoryItems.has(lane) : true;
    const cell = this.turnStateCellFor(owner, "cut-advisory", {
      lane,
      hasPayload
    });
    if (!cell)
      return [];
    const items = cell.cutAdvisoryItems.get(lane);
    cell.cutAdvisoryItems.delete(lane);
    return items ?? [];
  }
  consumeCascadeRuns(scope = this._scope) {
    if (!scope.isLive())
      return [];
    const cell = cascadeCellFor(scope, false);
    if (!cell)
      return [];
    const runs = cell.cascadeRuns;
    cell.cascadeRuns = [];
    return runs;
  }
  /**
   * R1 (#1443 follow-up): non-destructive peek used by turn_end's read-only
   * fast path. A carried cascade run (or one still in flight) represents a
   * DELIVERY OPPORTUNITY, not turn activity — an agent that answers a question
   * without editing anything must still get yesterday's late finding. Before
   * this, the files-empty early return skipped `settleCascadeRuns` /
   * `consumeCascadeRuns` entirely on a read-only turn, so `beginTurn`'s next
   * carry pass saw the run as having survived a turn_start with no offsetting
   * drain and dropped it — burning the one-turn carry allowance on a turn that
   * never had a chance to deliver.
   */
  hasCascadeRuns() {
    return (cascadeCellFor(this._scope, false)?.cascadeRuns.length ?? 0) > 0;
  }
  /**
   * #3613: the partition a per-turn record of `sessionId`'s turn lives in,
   * the rule {@link beginTurn} applies too: a turn with no session id of its
   * own is this coordinator's.
   */
  turnSession(sessionId) {
    return sessionId ?? this._telemetrySessionId;
  }
  /**
   * The cell holding `sessionId`'s turn's warnings. The coordinator's own turn
   * is its scope's; a concurrent session's is found by id. `create` builds it
   * on first write; without it a missing cell is `undefined`.
   */
  turnWarnings(sessionId, create) {
    const turnSession = this.turnSession(sessionId);
    const init = create ? newTurnWarningsCell : void 0;
    return turnSession === this._telemetrySessionId ? scopeCell(this._scope, TURN_WARNINGS_CELL, init) : sessionCell(turnSession, TURN_WARNINGS_CELL, init);
  }
  /** Drain both warning maps of `turnSession`; other sessions' cells are theirs. */
  clearTurnWarnings(turnSession) {
    const cell = this.turnWarnings(turnSession, false);
    cell?.actionable.clear();
    cell?.codeQuality.clear();
  }
  recordActionableWarnings(warnings, sessionId) {
    const cell = this.turnWarnings(sessionId, true);
    if (cell)
      for (const item of warnings)
        cell.actionable.set(item.id, item);
  }
  peekActionableWarnings(sessionId) {
    return [
      ...this.turnWarnings(sessionId, false)?.actionable.values() ?? []
    ];
  }
  clearActionableWarnings(sessionId) {
    this.turnWarnings(sessionId, false)?.actionable.clear();
  }
  recordCodeQualityWarnings(warnings, sessionId) {
    const cell = this.turnWarnings(sessionId, true);
    if (cell)
      for (const item of warnings)
        cell.codeQuality.set(item.id, item);
  }
  peekCodeQualityWarnings(sessionId) {
    return [
      ...this.turnWarnings(sessionId, false)?.codeQuality.values() ?? []
    ];
  }
  clearCodeQualityWarnings(sessionId) {
    this.turnWarnings(sessionId, false)?.codeQuality.clear();
  }
  /**
   * #3613 F2: the key a per-turn cap (the observed-mutation budget, a
   * bounded-telemetry `capPerTurn`) uses for the current turn of `sessionId`.
   * This coordinator's own turn is its turn index, as before; a concurrent
   * session's turn is the key its own turn start drew, so each of its turns
   * re-arms and no two sessions' turns share a cap.
   */
  turnKey(sessionId) {
    const turnSession = this.turnSession(sessionId);
    if (turnSession === this._telemetrySessionId)
      return this._turnIndex;
    return this._foreignTurnKeys.get(turnSession) ?? this._turnIndex;
  }
  /**
   * #3613 G2: whether `key` is a live turn key: this coordinator's current
   * turn, or a live concurrent session's current one.
   */
  isLiveTurnKey(key) {
    if (key === this._turnIndex)
      return true;
    for (const live of this._foreignTurnKeys.values())
      if (live === key)
        return true;
    return false;
  }
  /**
   * #3613: a concurrent session's per-turn records end with its session, so
   * a subagent that shuts down before its turn end leaves no partition
   * behind. This coordinator's own records are reset by `resetForSession`.
   */
  forgetTurnSession(sessionId) {
    const turnSession = this.turnSession(sessionId);
    const cascadeScope = scopeOfSession(turnSession) ?? (turnSession === this._telemetrySessionId ? this._scope : void 0);
    if (cascadeScope && cascadeCellFor(cascadeScope, false)) {
      this.clearCascadeState(cascadeScope);
    }
    if (turnSession === this._telemetrySessionId)
      return;
    this._foreignTurnKeys.delete(turnSession);
    this._foreignReadGuards.get(turnSession)?.releaseFileTime();
    this._foreignReadGuards.delete(turnSession);
    this.clearTurnWarnings(turnSession);
  }
  /** #484: the per-run diagnostics/autofix/format collector (accumulates
   * across turns; consumed once at the agent_settled quiet window). Always
   * present; callers gate recording behind the `lens-turn-summary` opt-in
   * flag. */
  get turnSummary() {
    return this._turnSummary;
  }
  get complexityBaselines() {
    return this._complexityBaselines;
  }
  get fixedThisTurn() {
    const facade = {
      add: (filePath, owner) => {
        const owners = this._fixedThisTurn.get(filePath);
        if (owners)
          owners.add(owner);
        else
          this._fixedThisTurn.set(filePath, /* @__PURE__ */ new Set([owner]));
        return facade;
      },
      has: (filePath, owner) => this._fixedThisTurn.get(filePath)?.has(owner) === true,
      delete: (filePath) => this._fixedThisTurn.delete(filePath),
      clear: (owner) => {
        const emptied = [];
        for (const [filePath, owners] of this._fixedThisTurn) {
          if (owners.delete(owner) && owners.size === 0)
            emptied.push(filePath);
        }
        for (const filePath of emptied)
          this._fixedThisTurn.delete(filePath);
      },
      clearAll: () => this._fixedThisTurn.clear()
    };
    return facade;
  }
  get projectRulesScan() {
    return this._projectRulesScan;
  }
  set projectRulesScan(value) {
    this._projectRulesScan = value;
  }
  get readGuard() {
    this._readGuard ??= new ReadGuard(this._telemetrySessionId, {}, this._scope);
    return this._readGuard;
  }
  /**
   * #4942: the read guard of `sessionId`'s turn, so an edit is judged by the
   * reads of the session that edits. The owner is the one `recordSession`
   * names for the inline blockers (#4921): a turn with no session id of its
   * own is the coordinator's, whose guard is {@link readGuard}; a concurrent
   * in-process secondary's is its own, built on first use.
   */
  readGuardFor(sessionId) {
    const owner = this.recordSession(sessionId).session;
    if (owner === void 0)
      return this.readGuard;
    let guard = this._foreignReadGuards.get(owner);
    if (guard === void 0) {
      guard = new ReadGuard(owner, {}, this._scope);
      this._foreignReadGuards.set(owner, guard);
    }
    return guard;
  }
  /**
   * Record the canonical target `tool_call` resolved for `toolCallId`
   * (#1642). The paired `tool_result` claims this exactly once via
   * {@link takeToolCallAttribution} instead of re-deriving a path from its
   * own diff metadata.
   */
  recordToolCallAttribution(toolCallId, attribution) {
    this._toolCallAttributions.set(toolCallId, {
      ...attribution,
      recordedAt: Date.now()
    });
  }
  /** #3555: note the widening the tool_call applied to this read. */
  recordReadWidening(toolCallId, widening) {
    this._readWidenings.set(toolCallId, widening);
  }
  /** #3555: one-shot claim of a read's widening, as with an attribution. */
  takeReadWidening(toolCallId) {
    const widening = this._readWidenings.get(toolCallId);
    this._readWidenings.delete(toolCallId);
    return widening;
  }
  /**
   * #5551: `recordMutationOutcome` recorded `filePath` for this call. The
   * id is the producer's raw one (the tool's `execute` argument); the
   * `tool_result` reads it as `resolveToolCallCorrelationId` spells it, so
   * both sides key by `sanitizeCorrelationId` (a pi-ai `call_id|item_id`
   * host id differs raw versus sanitized; review r1 F1 on #5635). The
   * result is a no-op on an id already sanitized.
   */
  noteCallWrite(rawToolCallId, filePath) {
    const toolCallId = sanitizeCorrelationId(rawToolCallId);
    if (toolCallId === void 0)
      return;
    const written = this._callWrites.get(toolCallId);
    if (written)
      written.add(filePath);
    else
      this._callWrites.set(toolCallId, /* @__PURE__ */ new Set([filePath]));
  }
  /** #5551: the files recorded for this call so far, in record order. */
  peekCallWrites(rawToolCallId) {
    const toolCallId = sanitizeCorrelationId(rawToolCallId);
    if (toolCallId === void 0)
      return [];
    return [...this._callWrites.get(toolCallId) ?? []];
  }
  /** #5551: one-shot claim of a call's files, as with an attribution. */
  takeCallWrites(rawToolCallId) {
    const written = this.peekCallWrites(rawToolCallId);
    const toolCallId = sanitizeCorrelationId(rawToolCallId);
    if (toolCallId !== void 0)
      this._callWrites.delete(toolCallId);
    return written;
  }
  /** #3523: see {@link ToolCallAttribution.editInPlace}. */
  markToolCallEditInPlace(toolCallId) {
    const attribution = this._toolCallAttributions.get(toolCallId);
    if (attribution)
      attribution.editInPlace = true;
  }
  /** #3525: see {@link ToolCallAttribution.fileTimeStale}. */
  markToolCallFileTimeStale(toolCallId) {
    const attribution = this._toolCallAttributions.get(toolCallId);
    if (attribution)
      attribution.fileTimeStale = true;
  }
  /** #5120: see {@link RuntimeCoordinator._partialApplies}. */
  markToolCallPartialApply(input, pending) {
    this._partialApplies.set(input, pending);
  }
  /**
   * #5120: the partial apply of the call whose `tool_result` carries
   * `input`. A non-object key is a miss: `WeakMap.get` answers undefined.
   */
  toolCallPartialApply(input) {
    return this._partialApplies.get(input);
  }
  /**
   * One-shot claim of a previously recorded tool-call attribution. Removed
   * on read: a given `tool_call`/`tool_result` pair correlates exactly once,
   * and leaving it behind would let a later, unrelated `tool_result` that
   * happens to reuse a stale id inherit a stranger's resolved path.
   *
   * An expired entry (older than `TOOL_CALL_ATTRIBUTION_TTL_MS`) is treated
   * as a miss and removed rather than returned — see the constant's doc.
   */
  takeToolCallAttribution(toolCallId) {
    const attribution = this._toolCallAttributions.get(toolCallId);
    if (attribution === void 0)
      return void 0;
    this._toolCallAttributions.delete(toolCallId);
    if (Date.now() - attribution.recordedAt > TOOL_CALL_ATTRIBUTION_TTL_MS) {
      return void 0;
    }
    return attribution;
  }
  /**
   * Queue one mutation kind for `filePath` at `agent_end`. Returns `true`
   * when this call created a pending entry or added a new kind, and `false`
   * for a same-kind re-touch. Callers publish each kind's first transition
   * without spamming repeated edits before `agent_end`.
   */
  deferMutation(filePath, cwd, toolName, turnStateCwd, kind, ownerSessionId, originCwd, readGuardBranchEpoch = this.readGuard.currentBranchEpoch, analysisRootMode = "session") {
    if (!canWriteAnalysisRoot(analysisRootMode))
      return false;
    const key = realpathOrResolve(filePath);
    const now = Date.now();
    const resolvedOriginCwd = originCwd ?? turnStateCwd;
    const existing = this._pendingDeferredMutations.get(key);
    if (existing) {
      existing.readGuardBranchEpoch = Math.max(existing.readGuardBranchEpoch, readGuardBranchEpoch);
      const addedKind = !existing.kinds.has(kind);
      existing.lastTouchedAt = now;
      existing.cwd = cwd;
      existing.turnStateCwd = turnStateCwd;
      existing.toolNames.add(toolName);
      existing.kinds.add(kind);
      existing.queuedTurnIndex = this._turnIndex;
      existing.queuedTurnId = `${this._telemetrySessionId}:${this._turnIndex}`;
      existing.ownerSessionId = ownerSessionId;
      existing.originCwd = resolvedOriginCwd;
      delete existing.formatRequeueAttempts;
      return addedKind;
    }
    this._pendingDeferredMutations.set(key, {
      filePath: key,
      cwd,
      turnStateCwd,
      firstTouchedAt: now,
      lastTouchedAt: now,
      toolNames: /* @__PURE__ */ new Set([toolName]),
      kinds: /* @__PURE__ */ new Set([kind]),
      queuedTurnIndex: this._turnIndex,
      queuedTurnId: `${this._telemetrySessionId}:${this._turnIndex}`,
      ownerSessionId,
      originCwd: resolvedOriginCwd,
      readGuardBranchEpoch
    });
    return true;
  }
  deferFormat(filePath, cwd, toolName, turnStateCwd, ownerSessionId, originCwd, analysisRootMode = "session") {
    return this.deferMutation(filePath, cwd, toolName, turnStateCwd, "format", ownerSessionId, originCwd, void 0, analysisRootMode);
  }
  /** Return the ownership identity of a queued format record for bus events. */
  deferredFormatIdentity(filePath) {
    const record2 = this._pendingDeferredMutations.get(filePath);
    if (!record2 || !record2.kinds.has("format"))
      return void 0;
    return {
      ownerSessionId: record2.ownerSessionId,
      turnIndex: record2.queuedTurnIndex,
      batchId: record2.queuedTurnId
    };
  }
  get pendingDeferredFormatCount() {
    return this._pendingDeferredMutations.size;
  }
  get pendingDeferredMutationCount() {
    return this._pendingDeferredMutations.size;
  }
  /**
   * Legacy unconditional drain — still exposed for any caller that
   * genuinely wants "everything, no ownership check" (and for tests). New
   * flush call sites should prefer {@link claimDeferredFormatFiles}.
   */
  consumeDeferredFormatFiles() {
    const records = [...this._pendingDeferredMutations.values()];
    this._pendingDeferredMutations.clear();
    return records;
  }
  /**
   * Ownership-filtered drain (#791). Claims and removes only the records
   * this flush is entitled to:
   *  - `ownerSessionId` unset on the record, OR `currentSessionId` unset, OR
   *    they match → claimed as "same session" (the common case, and the
   *    fail-safe default when either side lacks a stable session id).
   *  - otherwise (both known, and they differ) the record belongs to a
   *    DIFFERENT session (e.g. a concurrent in-process secondary/subagent)
   *    and is left queued for its owner's own flush — UNLESS it has sat
   *    unclaimed longer than `staleAfterMs` (the owner presumably died), in
   *    which case this flush claims it as an orphan-recovery fallback ONLY
   *    when `currentOriginCwd` (this flush's own workspace/worktree) exactly
   *    matches the record's `originCwd` (the cwd it was actually queued
   *    under, #1642 F3 — NOT `turnStateCwd`, which is always the workspace
   *    root by design and so would match every session unconditionally). A
   *    mismatch means the record belongs to a DIFFERENT checkout/worktree
   *    than the one now running `agent_end` — claiming it across that
   *    boundary is exactly how a worktree's queued edit got formatted onto
   *    the parent checkout in the reported incident. It is left queued
   *    (NOT deleted) and logged instead: a legitimate crashed-session
   *    orphan from, say, a monorepo subdir must still be claimable later by
   *    a flush whose origin actually matches, or stay visible for
   *    observability — deleting it here would drop it forever with no
   *    origin ever able to reclaim it.
   *
   * `ownedOnly` is a concurrent secondary's drain (#4943): it claims exactly
   * the records its own known session id owns. An ownerless record, another
   * session's and a stale orphan are all left for the primary, so a
   * secondary with no stable id claims nothing.
   *
   * Returns the claimed records, the left-queued mismatched-origin records,
   * and per-skipped record why it was left behind — callers use this for
   * `agent_end`'s latency-log provenance and for the "stale fallback
   * fired"/"orphan mismatch" log lines.
   */
  claimDeferredFormatFiles(currentSessionId, now, staleAfterMs, currentOriginCwd, ownedOnly = false) {
    const claimed = [];
    const staleClaimed = [];
    const deferredToOwner = [];
    const droppedOrphans = [];
    for (const [key, record2] of this._pendingDeferredMutations) {
      const sameSession = ownedOnly ? currentSessionId !== void 0 && record2.ownerSessionId === currentSessionId : record2.ownerSessionId === void 0 || currentSessionId === void 0 || record2.ownerSessionId === currentSessionId;
      if (sameSession) {
        claimed.push(record2);
        this._pendingDeferredMutations.delete(key);
        continue;
      }
      if (ownedOnly) {
        deferredToOwner.push(record2);
        continue;
      }
      const age = now - record2.lastTouchedAt;
      if (age > staleAfterMs) {
        const originMatches = currentOriginCwd === void 0 || pathsEqual(record2.originCwd, currentOriginCwd);
        if (originMatches) {
          this._pendingDeferredMutations.delete(key);
          staleClaimed.push(record2);
        } else {
          droppedOrphans.push(record2);
        }
        continue;
      }
      deferredToOwner.push(record2);
    }
    return { claimed, staleClaimed, deferredToOwner, droppedOrphans };
  }
  /** Return claimed records that were never started by an aborted drain. */
  requeueDeferredFormatFiles(records, capFormatFailures = true) {
    for (const record2 of records) {
      const formatRequeueAttempts = record2.formatRequeueAttempts ?? 0;
      if (capFormatFailures && formatRequeueAttempts >= 1) {
        recordDegradationOnce({
          kind: "formatter-requeue-dropped",
          subject: record2.filePath,
          reason: "deferred formatter failure retry cap reached"
        });
        continue;
      }
      const key = record2.filePath;
      const existing = this._pendingDeferredMutations.get(key);
      if (existing) {
        for (const kind of record2.kinds)
          existing.kinds.add(kind);
        for (const toolName of record2.toolNames)
          existing.toolNames.add(toolName);
        existing.readGuardBranchEpoch = Math.max(existing.readGuardBranchEpoch, record2.readGuardBranchEpoch);
        existing.formatRequeueAttempts = capFormatFailures ? Math.max(existing.formatRequeueAttempts ?? 0, formatRequeueAttempts + 1) : existing.formatRequeueAttempts;
        continue;
      }
      this._pendingDeferredMutations.set(key, {
        ...record2,
        ...capFormatFailures && {
          formatRequeueAttempts: formatRequeueAttempts + 1
        },
        kinds: new Set(record2.kinds),
        toolNames: new Set(record2.toolNames)
      });
    }
  }
  claimDeferredMutations(currentSessionId, now, staleAfterMs, currentOriginCwd, ownedOnly = false) {
    return this.claimDeferredFormatFiles(currentSessionId, now, staleAfterMs, currentOriginCwd, ownedOnly);
  }
  requeueDeferredMutations(records, capFormatFailures = false) {
    this.requeueDeferredFormatFiles(records, capFormatFailures);
  }
  shouldWarmLspOnRead(filePath, maxAgeMs = 12e4) {
    const state2 = this._lspReadWarmState.get(filePath);
    if (!state2)
      return true;
    return Date.now() - state2.ts > maxAgeMs;
  }
  markLspReadWarmStarted(filePath) {
    this._lspReadWarmState.set(filePath, {
      status: "warming",
      ts: Date.now()
    });
  }
  markLspReadWarmCompleted(filePath) {
    this._lspReadWarmState.set(filePath, {
      status: "ready",
      ts: Date.now()
    });
  }
  clearLspReadWarmState(filePath) {
    this._lspReadWarmState.delete(filePath);
  }
};

// dist/clients/lsp/cascade-tier.js
function classifyCascadeWaitTier2(lspService, filePath, snapshots) {
  const primary = resolvePrimaryServerForWaitPolicy(filePath, snapshots);
  if (primary?.serverId === "typescript" && isTsgoLaunchVariant(primary.snapshot?.launchVariant) && primary.snapshot?.workspaceDiagnosticsSupport?.mode === "push-only") {
    return "collect-later";
  }
  const shared = classifyCascadeWaitTier(lspService, filePath, snapshots);
  const facts = primary?.snapshot;
  if (shared === "tier3-silent" && canAskTsserver(facts?.advertisedCommands, facts?.launchVariant)) {
    return "command-pull";
  }
  return shared;
}
var _enabledCache2;
function isTierAwareCascadeEnabled() {
  if (_enabledCache2 !== void 0)
    return _enabledCache2;
  _enabledCache2 = process.env.PI_LENS_TIER_AWARE_CASCADE !== "0";
  return _enabledCache2;
}
var MAX_OUTSTANDING_TOUCHES = 256;
var OUTSTANDING_TOUCH_MAX_AGE_MS = 15 * 6e4;
var _outstandingTouches = new BoundedFifoMap(MAX_OUTSTANDING_TOUCHES);
var diskBindingCache = createDiskBindingCache();
function entryBoundToCurrentDisk(filePath, entry) {
  return diskBindingCache.boundToCurrentDisk(filePath, entry.binding ?? {}) !== false;
}
var _expiredSinceLastSweep = 0;
var _evictedSinceLastSweep = 0;
var MAX_LOGGED_PATHS = 20;
function pruneExpiredOutstandingTouches(now, guard, reads = /* @__PURE__ */ new Map()) {
  const expired = [];
  for (const [key, touch] of _outstandingTouches) {
    if (now - touch.touchedAt <= OUTSTANDING_TOUCH_MAX_AGE_MS)
      break;
    _outstandingTouches.delete(key);
    _expiredSinceLastSweep++;
    expired.push(touch);
  }
  if (expired.length === 0)
    return;
  let found = 0;
  let clean = 0;
  for (const touch of expired) {
    const outcome = readTouchedClient(touch, now, reads);
    if (!outcome)
      continue;
    if (outcome.outcome === "resolved-found")
      found++;
    else
      clean++;
    deliverResolvedOutcome(outcome, guard);
  }
  logCascade({
    phase: "cascade_tier3_expired",
    filePath: "<cascade-registry>",
    metadata: {
      count: expired.length,
      found,
      clean,
      unanswered: expired.length - found - clean,
      maxAgeCapMs: OUTSTANDING_TOUCH_MAX_AGE_MS,
      paths: expired.slice(0, MAX_LOGGED_PATHS).map((t) => t.filePath),
      ...expired.length > MAX_LOGGED_PATHS && {
        pathsTruncated: expired.length - MAX_LOGGED_PATHS
      }
    }
  });
}
function readTouchedClient(touch, now, reads) {
  const client = touch.client?.deref();
  if (!client || client.serverId !== touch.serverId)
    return void 0;
  if (client.isAlive?.() === false)
    return void 0;
  let all = reads.get(client);
  if (all === void 0) {
    all = client.getAllDiagnostics();
    reads.set(client, all);
  }
  const entry = all.get(normalizeMapKey(touch.filePath));
  if (!entry || entry.ts <= touch.touchedAt)
    return void 0;
  if (!entryBoundToCurrentDisk(touch.filePath, entry))
    return void 0;
  const found = entry.diags.length > 0;
  return {
    filePath: touch.filePath,
    serverId: touch.serverId,
    outcome: found ? "resolved-found" : "resolved-clean",
    ageMs: now - touch.touchedAt,
    diagnosticCount: entry.diags.length,
    publishedAt: entry.ts,
    touchedAt: touch.touchedAt,
    ...touch.owner ? { owner: touch.owner } : {},
    ...touch.ownerCell ? { ownerCell: touch.ownerCell } : {},
    ...found && { diagnostics: entry.diags }
  };
}
function deliverResolvedOutcome(o, guard) {
  try {
    const ownerTarget = o.owner && o.ownerCell ? { scope: o.owner, cell: o.ownerCell } : void 0;
    if (o.outcome === "resolved-found" && o.diagnostics?.length) {
      const neighbor = {
        filePath: o.filePath,
        serverId: o.serverId,
        diagnostics: o.diagnostics,
        ...o.publishedAt !== void 0 ? { publishedAt: o.publishedAt } : {},
        ...o.touchedAt !== void 0 ? { touchedAt: o.touchedAt } : {},
        ...o.owner ? { owner: o.owner } : {},
        ...o.ownerCell ? { ownerCell: o.ownerCell } : {}
      };
      const deliver = () => _reconcileOptions.onResolvedFound?.(neighbor);
      if (ownerTarget)
        writeCascadeCell(ownerTarget, "reconcile delivery", deliver);
      else if (guard)
        guard.guardedWrite(o.filePath, deliver);
      else
        deliver();
    } else if (o.outcome === "resolved-clean" && o.publishedAt != null) {
      _reconcileOptions.onResolvedClean?.({
        filePath: o.filePath,
        serverId: o.serverId,
        publishedAt: o.publishedAt
      });
    }
  } catch {
  }
}
function outstandingTouchKey(entry) {
  const pathKey = normalizeMapKey(entry.filePath);
  const ownerId = entry.owner?.scopeId;
  return ownerId === void 0 ? pathKey : `${ownerId}:${pathKey}`;
}
function recordOutstandingCascadeTouch(entry) {
  const ownerCell = entry.ownerCell ?? (entry.owner ? cascadeCellFor(entry.owner, true) : void 0);
  const withCell = entry.owner && ownerCell ? { ...entry, ownerCell } : entry;
  const insert = () => {
    const key = outstandingTouchKey(withCell);
    _outstandingTouches.delete(key);
    pruneExpiredOutstandingTouches(Date.now());
    const evicted = _outstandingTouches.set(key, withCell);
    for (let i = 0; i < evicted.length; i++) {
      _evictedSinceLastSweep++;
      incrementDegradationCount({
        kind: "cascade-tier3-backlog-evicted",
        subject: `cap=${MAX_OUTSTANDING_TOUCHES}`,
        reason: "tier-3 outstanding-touch registry hit its cap before a quiet-window reconcile drained it; the oldest touch was dropped unanswered"
      });
    }
  };
  if (withCell.owner && withCell.ownerCell) {
    writeCascadeCell({ scope: withCell.owner, cell: withCell.ownerCell }, "outstanding touch", insert);
  } else if (entry.owner) {
    recordDegradationOnce({
      kind: "cascade-owner-unresolved",
      subject: "runtime-coordinator:retired",
      reason: `an outstanding touch for scope ${entry.owner.scopeId} was dropped because the session scope retired`
    });
  } else
    insert();
}
function resetCascadeTierSessionState() {
  const dropped = _outstandingTouches.size;
  _outstandingTouches.clear();
  _expiredSinceLastSweep = 0;
  _evictedSinceLastSweep = 0;
  if (dropped > 0) {
    logCascade({
      phase: "cascade_tier3_dropped",
      filePath: "<session-reset>",
      metadata: { count: dropped }
    });
  }
}
function peekOutstandingCascadeTouches(guard) {
  const now = Date.now();
  const reads = /* @__PURE__ */ new Map();
  pruneExpiredOutstandingTouches(now, guard, reads);
  const count = _outstandingTouches.size;
  if (count === 0)
    return;
  let found = 0;
  let clean = 0;
  for (const [key, touch] of _outstandingTouches) {
    const outcome = readTouchedClient(touch, now, reads);
    if (!outcome)
      continue;
    _outstandingTouches.delete(key);
    if (outcome.outcome === "resolved-found")
      found++;
    else
      clean++;
    deliverResolvedOutcome(outcome, guard);
  }
  logCascade({
    phase: "cascade_tier3_peek",
    filePath: "<turn_end>",
    metadata: {
      count,
      found,
      clean,
      outstanding: _outstandingTouches.size
    }
  });
}
var _reconcileOptions = {};

// dist/clients/lsp/index.js
function textDocumentSaveOf(client) {
  if (typeof client.getSaveOptions !== "function")
    return void 0;
  const save = client.getSaveOptions();
  if (!save)
    return "none";
  return save.includeText ? "save+text" : "save";
}
var WORKSPACE_ATTRIBUTION_CLIENT_CAP = 16;
function destinationUriPreservingSpelling(oldUri, oldFilePath, newFilePath) {
  const canonical = new URL(pathToUri(newFilePath));
  try {
    const original = new URL(oldUri);
    const authority = /^file:\/\/([^/]*)/i.exec(oldUri)?.[1] ?? "";
    if (original.protocol !== "file:" || original.host !== "" && original.hostname !== "localhost") {
      return canonical.href;
    }
    const canonicalDestination = () => `${original.protocol}//${authority}${canonical.pathname}`;
    const oldParent = path9.resolve(path9.dirname(oldFilePath));
    const newParent = path9.resolve(path9.dirname(newFilePath));
    if (normalizeMapKey(oldParent) !== normalizeMapKey(newParent)) {
      return canonicalDestination();
    }
    const slash = original.pathname.lastIndexOf("/");
    if (slash < 0)
      return canonicalDestination();
    let rawName = canonical.pathname.slice(canonical.pathname.lastIndexOf("/") + 1);
    const oldRawName = original.pathname.slice(slash + 1);
    const oldName = decodeURIComponent(oldRawName);
    const expectedOldName = path9.basename(oldFilePath);
    if (oldName.toLowerCase() !== expectedOldName.toLowerCase()) {
      return canonicalDestination();
    }
    for (const match of oldRawName.matchAll(/%([0-9a-f]{2})/gi)) {
      const encoded = match[0];
      const decoded = String.fromCharCode(Number.parseInt(match[1], 16));
      rawName = rawName.split(decoded).join(encoded);
    }
    return `${original.protocol}//${authority}${original.pathname.slice(0, slash + 1)}${rawName}`;
  } catch {
    return canonical.href;
  }
}
var NAV_CLIENT_WAIT_TIMEOUT_MS = Math.min(nonNegativeIntEnv("PI_LENS_LSP_NAV_CLIENT_WAIT_MS", 1500) || 1500, MAX_TIMER_DELAY_MS);
var TOUCH_DEBOUNCE_MS = nonNegativeIntEnv("PI_LENS_LSP_TOUCH_DEBOUNCE_MS", 1500);
var RECENT_TOUCH_CAP = 800;
var RENAME_NOTIFY_TIMEOUT_MS = Math.max(50, positiveIntEnv("PI_LENS_LSP_RENAME_NOTIFY_TIMEOUT_MS", 1500, MAX_TIMER_DELAY_MS));
async function runRenameNotify(send, timeoutMs) {
  try {
    await withDeadline(send(), { ms: timeoutMs });
    return { ok: true };
  } catch (err) {
    const timedOut = err instanceof Error && err.message.startsWith("Timeout after");
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
      disposition: timedOut ? "timedOut" : "rejected"
    };
  }
}
function lastPushSavedOn(client, filePath) {
  const sent = client.getSentContent?.(filePath);
  return sent !== void 0 && sent.savedHash === sent.hash;
}
function documentIsOpenOn(client, filePath) {
  const probe = client.isDocumentOpen;
  if (typeof probe !== "function")
    return false;
  try {
    return probe.call(client, filePath) === true;
  } catch {
    return false;
  }
}
var repliedNullToAsk = /* @__PURE__ */ new WeakMap();
function tsserverSyncChannel(client, deadlineAt, abortSignal) {
  return {
    getAdvertisedCommands: async () => client.getAdvertisedCommands(),
    executeCommand: async (_filePath, command, args) => {
      const timeoutMs = deadlineAt === void 0 ? void 0 : deadlineAt - Date.now();
      if (timeoutMs !== void 0 && timeoutMs <= 0) {
        return { executed: false, reason: "touch deadline passed" };
      }
      const reply = await client.executeReadOnlyCommand(command, args, {
        timeoutMs,
        abortSignal
      });
      if (reply.result !== void 0)
        repliedNullToAsk.set(client, reply.result === null);
      return reply;
    },
    getSentSettings: () => client.getSentSettings?.(),
    getHeldSend: (filePath) => heldSendOn(client, filePath)
  };
}
function heldSendOn(client, filePath) {
  const hash = client?.getSentContent?.(filePath)?.hash;
  const ordinal = client?.getPublicationCountsForPath?.(filePath).sent;
  return hash !== void 0 && ordinal !== void 0 && client?.hasNotifyInFlight?.(filePath) === false ? { hash, ordinal } : void 0;
}
function readEnvDiagnosticsWaitMs() {
  return positiveIntEnv("PI_LENS_LSP_DIAGNOSTICS_MAX_WAIT_MS", void 0, MAX_TIMER_DELAY_MS);
}
var MAX_TOUCH_CANDIDATES = 8;
var DIAGNOSTICS_SEMANTIC_SETTLE_THRESHOLD_MS = nonNegativeIntEnv("PI_LENS_LSP_DIAGNOSTICS_SEMANTIC_THRESHOLD_MS", 250);
var DIAGNOSTICS_SEMANTIC_SETTLE_WAIT_MS = Math.min(nonNegativeIntEnv("PI_LENS_LSP_DIAGNOSTICS_SEMANTIC_SETTLE_MS", 400), MAX_TIMER_DELAY_MS);
var EARLY_UNBLOCK_GRACE_MS = Math.min(nonNegativeIntEnv("PI_LENS_LSP_EARLY_UNBLOCK_GRACE_MS", 400), MAX_TIMER_DELAY_MS);
function unansweredPrimaries(spawned, resolvedPrimaryRoots, filePath, trustRefusedServerIds = /* @__PURE__ */ new Set()) {
  const { disabledServerIds, fallbackServerIds } = disabledPrimaries(filePath);
  const standIns = new Set(fallbackServerIds);
  const acquired = /* @__PURE__ */ new Set();
  for (const entry of spawned) {
    if (isAuxiliary(entry.info))
      continue;
    if (entry.info.fallbackFor === void 0 || standIns.has(entry.info.id))
      return { serverIds: [], disabledServerIds: [], cause: "unstarted" };
    acquired.add(entry.info.id);
  }
  const missing = /* @__PURE__ */ new Set();
  for (const id of resolvedPrimaryRoots.keys())
    if (!acquired.has(id))
      missing.add(id);
  for (const id of disabledServerIds)
    missing.add(id);
  const serverIds = [...missing];
  return {
    serverIds,
    disabledServerIds,
    cause: primaryUnavailableCause(serverIds, disabledServerIds, fallbackServerIds, trustRefusedServerIds)
  };
}
function mergeLspDiagnostics(diagnostics) {
  const merged = [];
  const seen = /* @__PURE__ */ new Set();
  for (const diagnostic of diagnostics) {
    const key = [
      diagnostic.range.start.line,
      diagnostic.range.start.character,
      diagnostic.message
    ].join(":");
    if (seen.has(key))
      continue;
    seen.add(key);
    merged.push(diagnostic);
  }
  return merged;
}
function attributeDiagnostics(serverId, diagnostics) {
  return diagnostics.map((diagnostic) => ({ ...diagnostic, serverId }));
}
function primaryServerWaitFloorMs(filePath, maxWaitMs) {
  const serverWaitOverrideMs = getServersForFileWithConfig(filePath).filter((s) => !isAuxiliary(s)).reduce((max, server) => Math.max(max, server.clientWaitTimeoutMs ?? 0), 0);
  return Math.max(maxWaitMs ?? 0, serverWaitOverrideMs);
}
var GONE_STAMP = { size: -1, mtimeMs: 0 };
function isGone(filePath) {
  try {
    return nodeFs3.statSync(filePath, { throwIfNoEntry: false }) === void 0;
  } catch {
    return false;
  }
}
var LSPService = class _LSPService {
  static MAX_SIBLING_ANNOUNCEMENTS = 1024;
  /** Four roots at the closed-file look's own cap (`SOURCE_WALK_MAX_FILES`). */
  static MAX_UNHELD_STAMPS = 8e4;
  static MAX_GONE_RUST_MODULES = 256;
  /** File reads in flight while closed files are compared by their bytes. */
  static CLOSED_FILE_READS = 16;
  /** Bytes one closed-file pass reads; the rest is compared by stat alone. */
  static CLOSED_FILE_READ_BUDGET = 64 * 1024 * 1024;
  state;
  /**
   * #4532 gap 13: per path no live client holds open, the content stamp it
   * had when this service last brought its live servers' view up to date.
   * Three writers, one meaning: the check of named paths (`unheldBytesMoved`),
   * the look at a whole root (`syncClosedFiles`, #4535) and every
   * watched-files event this service sends (`noteUnheldSent`). Dropped with
   * the service; an evicted path is read as one seen for the first time.
   */
  unheldStamps = new BoundedFifoMap(_LSPService.MAX_UNHELD_STAMPS);
  /**
   * #6541: the paths of {@link unheldStamps} that are gone and may be a Rust
   * module, kept apart so an answer does not walk every stamp to find them.
   */
  goneRustModules = new BoundedFifoMap(_LSPService.MAX_GONE_RUST_MODULES);
  /** The folder over every path {@link goneRustModules} dropped; "" is all. */
  forgottenRustModules;
  /** Content hashes already announced to a sibling root in this service. */
  siblingAnnouncementHashes = new BoundedFifoMap(_LSPService.MAX_SIBLING_ANNOUNCEMENTS);
  /**
   * One first-contact diagnostic wait per custom server in this service
   * generation. Concurrent touches share the probe; a hook cutoff never arms
   * the diagnostics-unsupported latch, so the next touch can try again.
   */
  firstContactWaits = /* @__PURE__ */ new Map();
  /**
   * Last non-empty diagnostic result per normalized file path.
   * Returned as a fallback when no live LSP clients are available so the
   * widget keeps showing the last known issues rather than going blank.
   */
  lastKnownDiagnostics = /* @__PURE__ */ new Map();
  /**
   * SHA-256 of the file content that produced the matching {@link
   * lastKnownDiagnostics} entry, when that content is known (set by
   * {@link touchFile}). Lets a hot-path consumer verify a cached entry is for
   * the *current* bytes before trusting it as fresh — see
   * {@link getLastKnownDiagnostics}. Absent for entries written without content
   * (the service-level {@link getDiagnostics} merge), so a hash-guarded read of
   * those falls through to a fresh check rather than serving a stale result.
   */
  lastKnownContentHash = /* @__PURE__ */ new Map();
  /**
   * #1783: what content actually landed on a language server, per document.
   * The drift sweep compares disk (size, mtime) against these records and
   * resynchronizes anything an untracked edit moved behind the server's back.
   * See `document-drift.ts` for the key design and the pacing rules.
   *
   * #4503: the tracker is told which documents a live server still holds, so
   * its cap never evicts the record of one — that record is the only thing
   * comparing the server's stale view against disk. The same answer feeds the
   * per-pass drop, from this one wiring point, so eviction and the sweep can
   * never disagree.
   */
  documentDrift = new DocumentDriftTracker({
    holdsDocument: (filePath) => this.hasLiveClientHoldingDocument(filePath),
    onCapOverflow: ({ tracked, cap }) => {
      logLatency({
        type: "phase",
        phase: "lsp_document_drift_cap",
        filePath: "",
        durationMs: 0,
        metadata: { tracked, cap }
      });
    }
  });
  /**
   * #1095: lazily verifies a stored {@link DiagnosticBinding} against current
   * disk bytes, memoizing the disk fingerprint per (file, mtime) so repeated
   * binding reads across `touchFile`/`getAllDiagnostics` within a session don't
   * re-hash unchanged files. Owned by the service so the memo is shared.
   */
  diskBindingCache = createDiskBindingCache();
  lastDiagnosticsHealth = /* @__PURE__ */ new Map();
  /**
   * Touch-debounce record of "this server already has this content", keyed
   * "normalizedFilePath:serverId".
   *
   * #743/#1253: the serverId component is load-bearing. #1253 requires that a
   * server whose notify write never landed does NOT get an entry (otherwise the
   * next touch debounces the re-push and the silent-clean gates read its silence
   * as a confirmed clean). #743 requires that one wedged server must not degrade
   * its healthy siblings. A file-level key can only satisfy one of those at a
   * time — per-server, both hold: the stalled server simply has no entry and is
   * re-pushed, while every sibling whose write landed keeps its own debounce.
   *
   * #3501: an entry speaks only for the client instance whose write marked it.
   * A client that crashes or is evicted inside the window leaves an entry its
   * respawned replacement must not inherit: the replacement was never sent the
   * content. (A client already dead at the write resolves `false` since #3543,
   * so it marks no entry.)
   * Weak, so an entry never pins a retired client's state.
   *
   * #3405 r2: no client-scope component. What a server holds does not depend
   * on which scope pushed it, and the scope in the key (a leftover from the
   * file-level key #1253 replaced) let the dispatch runner's "with-auxiliary"
   * touch re-push the bytes the post-write sync or the MCP analysis had just
   * pushed as "primary", clearing the diagnostics of every edit.
   *
   * #4532 gap 9: an entry is EVIDENCE the gate keeps using, whatever its age
   * — the verdict reads the client's record, not the clock. Trimming one
   * therefore costs a redundant didChange (no entry means the gate pushes),
   * which is why the trim drops the oldest entries first.
   */
  recentTouches = /* @__PURE__ */ new Map();
  /** Aborts bounded in-flight service work when this generation is retired. */
  shutdownController = new AbortController();
  /** Client identity and lifecycle (#2372 slice 3): one per service generation. */
  clientRegistry;
  /** Auxiliary notify pacing and the notify-stall breaker (#6235). */
  notifyPacer;
  /** Workspace diagnostics sweep behind its narrow host interface (#6236). */
  workspaceSweep;
  constructor(generationHandoff, sessionCwd) {
    this.clientRegistry = new ClientRegistry({
      releaseNotifyWrite: (key) => this.notifyPacer.releaseWrite(key),
      forgetReadiness: (key) => this.forgetReadiness(key),
      forgetNotifyBacklog: (key) => this.notifyPacer.forgetBacklog(key),
      clearStallDemotion: (key) => this.notifyPacer.clearStallDemotion(key),
      rearmFirstContact: (serverId) => {
        this.state.diagnosticsPublished.delete(serverId);
        this.state.diagnosticsUnsupported.delete(serverId);
        this.firstContactWaits.delete(serverId);
      },
      noteDiagnosticsPublished: (serverId) => {
        this.state.diagnosticsPublished.add(serverId);
        this.state.diagnosticsUnsupported.delete(serverId);
      },
      onClientReady: (key, client, server) => {
        void this.reconcilePendingPrimaryOpen(void 0, server.id, {
          key,
          client,
          server
        }).catch((cause) => {
          incrementDegradationCount({
            kind: "lsp-late-primary-open",
            subject: `${server.id}:${normalizeMapKey(key)}`,
            reason: `late primary ready hook failed: ${cause instanceof Error ? cause.message : String(cause)}`
          });
        });
      }
    }, generationHandoff, sessionCwd);
    this.notifyPacer = new AuxNotifyPacer(this.clientRegistry);
    this.state = {
      clients: this.clientRegistry.clients,
      servers: /* @__PURE__ */ new Map(),
      broken: this.clientRegistry.broken,
      inFlight: this.clientRegistry.inFlight,
      clientSpawnedAt: this.clientRegistry.clientSpawnedAt,
      demonstratedReady: /* @__PURE__ */ new Set(),
      demonstratedCold: /* @__PURE__ */ new Set(),
      diagnosticsPublished: /* @__PURE__ */ new Set(),
      diagnosticsUnsupported: /* @__PURE__ */ new Set()
    };
    this.workspaceSweep = new WorkspaceSweep({
      checkDestroyed: () => this.checkDestroyed(),
      demonstratedReadyKeyFor: (server, filePath) => this.demonstratedReadyKeyFor(server, filePath),
      isDemonstratedReady: (key) => this.state.demonstratedReady.has(key),
      isDemonstratedCold: (key) => this.state.demonstratedCold.has(key),
      markDemonstratedCold: (key) => {
        this.state.demonstratedCold.add(key);
      },
      getRegisteredClient: (key) => this.state.clients.get(key),
      touchFile: (filePath, content, options) => this.touchFile(filePath, content, options),
      getClientForFile: (filePath, maxWaitMs) => this.getClientForFile(filePath, maxWaitMs),
      getClientsForFile: (filePath, excludeServerIds) => this.getClientsForFile(filePath, excludeServerIds),
      shouldSkipNotify: (filePath, contentHash2, serverId, client) => this.shouldSkipNotify(filePath, contentHash2, serverId, client),
      preOpenNotify: (key, entry, send) => this.notifyPacer.preOpen(key, entry, send),
      sweepDocumentDrift: async () => {
        await this.sweepDocumentDrift();
      },
      hasLiveClientHoldingDocument: (filePath) => this.hasLiveClientHoldingDocument(filePath),
      serverIdsNotHoldingDocument: (filePath) => this.serverIdsNotHoldingDocument(filePath),
      announceCreatedFiles: (filePaths, extraFiles) => this.announceCreatedFiles(filePaths, extraFiles),
      ensureWarmForSweep: (representativeFile, options) => this.ensureWarmForSweep(representativeFile, options)
    });
  }
  /**
   * Latch a custom push-only server diagnostics-unsupported after silence
   * through its first-contact wait. The one writer of the latch, so `published`
   * implies `!unsupported` holds at the add as well as at the publish (#5128):
   * a publish for another file that landed during this file's wait proves the
   * server pushes, so the silence is a timeout and no latch is set. Returns
   * whether the server is now latched.
   */
  latchDiagnosticsUnsupported(serverId) {
    if (this.state.diagnosticsPublished.has(serverId))
      return false;
    this.state.diagnosticsUnsupported.add(serverId);
    recordDegradationOnce({
      kind: "lsp-diagnostics-unsupported",
      subject: serverId,
      reason: "custom server has no pull provider and no publish evidence after first contact wait"
    });
    return true;
  }
  /** Guard: return true if service is shutting down or shut down. Public so a
   *  caller holding this generation can tell a reset from "no client" (#3483). */
  checkDestroyed() {
    return this.clientRegistry.checkDestroyed();
  }
  /**
   * Keep live same-server clients in sibling package roots current. A
   * didOpen/didChange only updates the client that owns the touched root, but
   * TypeScript importers in another package can retain the old module graph.
   * The notification uses each client's existing #271 watch queue.
   */
  announceToSiblings(filePath, content, contentHash2 = this.hashContent(content)) {
    const normalizedPath = normalizeMapKey(filePath);
    if (this.siblingAnnouncementHashes.get(normalizedPath) === contentHash2) {
      return Promise.resolve();
    }
    this.announceCreatedFiles([filePath]);
    return Promise.all(this.serversWithLiveReaderRoots(filePath).map((server) => this.clientRegistry.resolveServerRoot(server, filePath).then((root) => {
      if (!root)
        return false;
      const ownKey = `${server.id}:${normalizeMapKey(root)}`;
      return this.notifyLiveClientsForServer(server.id, filePath, 2, ownKey, false);
    }))).then(() => {
      this.siblingAnnouncementHashes.set(normalizedPath, contentHash2);
    });
  }
  /**
   * #4956 F1: the servers a per-file reader that acts only on LIVE clients (or
   * on a root decision a session already made) walks. An opt-in auxiliary
   * (`enabledByDefault: false`) joins every JS/TS candidate list whether or not
   * the operator turned it on, and each reader below resolves a root per
   * server (a `NearestRoot` walk; negatives are never cached), so a server
   * nobody started would add that walk to every touch of every file. It is
   * walked only while this service holds a client for it, which is the only
   * state in which these readers can find anything to act on.
   */
  serversWithLiveReaderRoots(filePath) {
    return getServersForFileWithConfig(filePath).flatMap((server) => !isOptInAuxiliaryServerId(server.id) || this.holdsClientForServer(server.id) ? [server] : []);
  }
  holdsClientForServer(serverId) {
    const prefix = `${serverId}:`;
    for (const key of this.state.clients.keys())
      if (key.startsWith(prefix))
        return true;
    return false;
  }
  notifyLiveClientsForServer(serverId, filePath, type, ownKey, includeOwn) {
    let notified = false;
    const prefix = `${serverId}:`;
    for (const [key, client] of this.state.clients) {
      if (!key.startsWith(prefix) || !includeOwn && key === ownKey || !client.isAlive()) {
        continue;
      }
      client.notify.watchedFileChange(filePath, type);
      notified = true;
    }
    return notified;
  }
  async withClientForFileUse(filePath, maxWaitMs, hardCapMs, use) {
    while (!this.checkDestroyed()) {
      const entry = await this.getClientForFile(filePath, maxWaitMs, hardCapMs);
      if (!entry)
        return void 0;
      const leaseKey = await this.clientRegistry.acquireClientLease(entry, filePath);
      if (!leaseKey)
        continue;
      try {
        return await use(entry);
      } finally {
        this.clientRegistry.releaseClientLease(leaseKey, entry.info);
      }
    }
    return void 0;
  }
  /**
   * Should the whole touchFile call short-circuit? Only when the caller does
   * NOT need diagnostics — those callers still need to wait for the LSP to
   * publish, even if the notify itself is a no-op.
   */
  shouldSkipTouch(filePath, sentContentHash, waitForDiagnostics, spawned) {
    if (waitForDiagnostics)
      return false;
    if (spawned.length === 0)
      return false;
    return spawned.every((entry) => this.shouldSkipNotify(filePath, sentContentHash, entry.info.id, entry.client));
  }
  /**
   * Should the didOpen/didChange notify be skipped while keeping the
   * waitForDiagnostics step? True when the server already holds exactly these
   * bytes. Skipping the notify avoids the diagnostic-cache clear that
   * notify.open does, so the LSP doesn't restart computation it already
   * finished for the first push.
   *
   * Concretely: the post-write tool_result fires touchFile with
   * diagnosticsMode="none" first; the dispatch-lsp-runner fires it again
   * with diagnosticsMode="document" moments later. Without this check the
   * second call's notify clears in-progress diagnostics and the LSP has to
   * start over — observed as multi-second waits on slow TS projects.
   *
   * ONE RULE (#4532 gap 9): skip only when the bytes the server will hold once
   * this document's notify queue drains are exactly this touch's content. The
   * elapsed window is not evidence about content, so it never decides.
   *
   * Three facts answer that one question, and only two of them are read here:
   *
   * - the client's record of the payload it last sent (`getSentContent`). A
   *   document with no record (never opened, closed since, or a replacement
   *   instance) holds nothing, so it is always pushed;
   * - the path's notify queue (`hasNotifyInFlight`). The record reports what
   *   LANDED; while a CONTENT send for this path is running or queued, that
   *   send is what the server ends on, so the record is not yet the answer. A
   *   skip taken then loses the race and leaves the server holding the other
   *   bytes (F1). A save-only send (round 4) writes no content and closes
   *   nothing, so it is not one of these: the record is already the final
   *   state, and counting the save would re-push identical bytes and clear the
   *   cached diagnostics;
   * - the save mark (`getSentContent().savedHash`), read by `saveDebouncedPush`
   *   rather than here: a skip sends no content, so it owes the save its own
   *   content identity requires (F2).
   *
   * A client that cannot answer the first two fails CLOSED. An unknown record
   * or an unknown queue is an unknown final state, and the pre-#4532 gate that
   * used to decide here is one `GateWindowReopen` proves can leave a server
   * holding no document at all for a file on disk (`formal/lsp-server-content`).
   *
   * Decided PER SERVER (#743): a sibling's stalled write must not cost this
   * server its debounce. See {@link recentTouches}.
   */
  shouldSkipNotify(filePath, sentContentHash, serverId, client) {
    if (TOUCH_DEBOUNCE_MS <= 0)
      return false;
    const previous = this.recentTouches.get(this.recentTouchKey(filePath, serverId));
    if (!previous)
      return false;
    if (previous.client.deref() !== client)
      return false;
    if (client.owesRecheck?.(filePath))
      return false;
    if (this.createdSince(client, filePath, previous.touchedAt))
      return false;
    const sentContent = client.getSentContent?.(filePath);
    if (sentContent === void 0 || sentContent.hash !== sentContentHash) {
      return false;
    }
    return client.hasNotifyInFlight?.(filePath) === false;
  }
  /**
   * #4320: a Created this client sent since `at` can change the answer
   * for the same bytes (an import that failed now resolves), and the stored
   * diagnostics predate it. Push again so the server re-checks the file.
   * Three records are not such a change. One of `filePath` itself (#6582): a
   * document's own first open queues a Created for it, and the bytes the server
   * was sent then are the ones it has. A holders record (`FileCreation.
   * sentTo`): its sender told this client (a drift heal's, #4535 r3 F1:
   * counting it re-sent every held file in the root and cleared each
   * client's answer; or a landed save's). And a record of a path whose
   * last push to this client carried a save: clangd and Pyrefly re-check
   * the dependents on that save, so the identical re-send only cleared
   * the answer, and clangd never publishes for it (#4535, a gap-13 record
   * after an announced edit; #6289 r2, a HEAD move's record after its
   * saved push). An unsaved push re-checks no dependent, so the record
   * counts for it (CR1/CR2).
   * #6574: a `silent` server answers no re-send of a clean text, but checks
   * its open files after a watched-file event. So one more record is passed
   * over for it, and only while the stored answer of `filePath` is clean: a
   * change it was sent the event for (`watchedEventSentAt`). A deletion, an
   * event no pattern covers or whose write did not land, and a file it is never
   * told of all count, as does everything beside a finding or no answer.
   */
  createdSince(client, filePath, at) {
    const silentClean = client.resendRecheck === "silent" && client.getDiagnosticsVersionForPath(filePath) > 0 && client.getDiagnostics(filePath).length === 0;
    const { serverId, root } = client;
    const checkedByServer = (change) => (
      // `syncClosedFiles` notes each path beside the record of its root.
      change.serverId === serverId && change.path === root || watchedEventSentAt(serverId, root, change.path) >= change.at
    );
    let rootKey;
    const ownKey = normalizeMapKey(filePath);
    return workspaceFileCreatedAtFor((id) => id === serverId, (held) => held === root || held === (rootKey ??= normalizeMapKey(root)), (creation) => creation.path !== ownKey && creation.sentTo !== "holders" && !lastPushSavedOn(client, creation.path) && !(silentClean && checkedByServer(creation))) >= at;
  }
  /**
   * #6508, #6582: does the send of these same bytes at `sentAtMs` still stand,
   * so that they need not go again? It does unless the server owes the file a
   * re-check or something else changed after it.
   */
  heldSendStands(client, filePath, sentAtMs) {
    return !client.owesRecheck?.(filePath) && !this.createdSince(client, filePath, sentAtMs);
  }
  /**
   * When a save of another file last landed on `client` (a `holders` record:
   * `noteSavedChange` or the drift heal), 0 when none did. Clangd and Pyrefly
   * re-check a saved file's dependents, so an older stored answer of
   * `filePath` may be about to change. Its own save is not one (#6299).
   */
  otherFileSavedAt(client, filePath) {
    const ownKey = normalizeMapKey(filePath);
    return workspaceFileCreatedAtFor((id) => id === client.serverId, (root) => root === client.root || root === normalizeMapKey(client.root), (creation) => creation.sentTo === "holders" && creation.path !== ownKey);
  }
  /**
   * #6582: was `client` sent a new text of another open file at or after
   * `at`, by any sender? A server that takes no `didSave` leaves no save to
   * read. Open paths are map keys already.
   */
  otherTextChangedSince(client, filePath, at) {
    const ownKey = normalizeMapKey(filePath);
    return (client.openDocumentPaths?.() ?? []).some((openPath) => openPath !== ownKey && (client.getSentContent?.(openPath)?.changedAtMs ?? 0) >= at);
  }
  /**
   * #3405: a save rides on its push, so a debounced push drops the save with
   * it. Measured with clangd 22.1.0: a cold `lsp_diagnostics` query's unsaved
   * sweep warm-up pushed the bytes 6 ms before the query's saved touch, which
   * was debounced, and the server never received didSave; a save-triggered
   * server (Expert) then answers nothing. Re-pushing is no fix: clangd does not
   * republish for identical bytes, so the cleared cache left the query
   * inconclusive. The server already holds the bytes, so only the save goes,
   * through the client's own queue and gate (`notify.save`), when the landed
   * push carried none and the server declared `save`. Not awaited: a
   * notification has no answer, and the path's queue may hold a running push.
   * Returns the server id when a save was queued.
   *
   * #4532 gap 9 round 7: only the client's send continuation records a landed
   * save. Pending saves carry no evidence; queued duplicates check that same
   * record when they run. A failed standalone save gets one bounded retry.
   */
  saveDebouncedPush(filePath, entry, saved, sentContentHash, retryOnFailure = true) {
    if (!saved)
      return void 0;
    const previous = this.recentTouches.get(this.recentTouchKey(filePath, entry.info.id));
    if (!previous || entry.client.getSentContent?.(filePath)?.savedHash === sentContentHash)
      return void 0;
    if (entry.client.getSaveOptions?.() === void 0)
      return void 0;
    const save = entry.client.notify.save;
    if (!save)
      return void 0;
    const recover = () => {
      if (retryOnFailure) {
        this.saveDebouncedPush(filePath, entry, true, sentContentHash, false);
        return;
      }
      recordDegradationOnce({
        kind: "lsp-did-save-recovery-exhausted",
        subject: entry.info.id,
        reason: "a standalone didSave and its one retry both sent nothing",
        metadata: { filePath }
      });
    };
    void save.call(entry.client.notify, filePath, true).then((sent) => {
      if (sent === false)
        recover();
      else
        this.noteSavedChange(filePath, entry.client);
    }, recover);
    return entry.info.id;
  }
  /**
   * #4535 F1: a save of `filePath` landed on `client`, riding a push or
   * alone for bytes it had not saved, and clangd and Pyrefly re-check the
   * file's dependents on it. A push of identical bytes notes one too; it
   * costs one refused entry, and the debounce makes it rare. Note it under the client's root so the cache
   * refuses the dependents' entries, which pi-lens never re-touched. It is a
   * `holders` record: the client was told, so the touch-skip clock does not
   * re-send a dependent's identical bytes, which would clear the answer the
   * server is about to publish.
   */
  noteSavedChange(filePath, client) {
    noteWorkspaceFilesChangedOnDisk(client.root, [normalizeMapKey(filePath)], Date.now(), "holders");
  }
  recentTouchKey(filePath, serverId) {
    return `${normalizeMapKey(filePath)}:${serverId}`;
  }
  markTouched(filePath, serverId, client) {
    const key = this.recentTouchKey(filePath, serverId);
    this.recentTouches.delete(key);
    this.recentTouches.set(key, {
      touchedAt: Date.now(),
      client: new WeakRef(client)
    });
    while (this.recentTouches.size > RECENT_TOUCH_CAP) {
      const oldest = this.recentTouches.keys().next();
      if (oldest.done)
        break;
      this.recentTouches.delete(oldest.value);
    }
  }
  /**
   * Key `demonstratedReady`/`clientSpawnedAt`/`state.clients` all share:
   * "serverId:normalizedRoot" — the same identity `ensureClientForServer`
   * uses to store/look up a client. Deliberately resolved from the
   * `LSPServerInfo.root()` config resolver (NOT `LSPClientInfo.root`):
   * `touchFile`'s spawned entries carry both `{ client, info }`, and
   * resolving from `info.root()` guarantees this lines up with
   * `ensureWarmForSweep`'s own key derivation (also via `server.root()`)
   * even for a not-fully-real client (test fixture, or any future client
   * implementation that doesn't independently stamp `.root`).
   */
  async demonstratedReadyKeyFor(server, filePath) {
    const root = await this.clientRegistry.resolveServerRoot(server, filePath);
    if (!root)
      return void 0;
    return `${server.id}:${normalizeMapKey(root)}`;
  }
  /**
   * #3502: a retired client's readiness verdicts (ready, or cached cold) do
   * not describe its replacement. Every retirement path (capacity eviction,
   * idle eviction, notify-stall demotion, the dead-client respawn) forgets
   * both, so the next client earns its own.
   */
  forgetReadiness(key) {
    this.state.demonstratedReady.delete(key);
    this.state.demonstratedCold.delete(key);
    this.notifyPacer.forgetStreak(key);
  }
  markDemonstratedReadyKey(key) {
    this.state.demonstratedReady.add(key);
    this.state.demonstratedCold.delete(key);
  }
  /**
   * #1459: the auxiliary scanners that WOULD have attached to this touch but got
   * no client because their circuit breaker is open (cooldown or permanent).
   *
   * A skipped scanner said nothing about the file. Until now it also left no
   * trace on the result: it simply dropped out of `spawned`, and the touch
   * resolved `confirmation: "confirmed"` on the strength of whoever was left —
   * so a 15 s opengrep cooldown read as "scanned, clean" for every file swept
   * inside it. Naming the scanners here narrows the touch to `"partial"` instead,
   * which every coverage consumer already fails closed on (#1470).
   *
   * Deliberately AUXILIARY-only. A broken primary is already visible through the
   * `no_clients` failure kind and the demonstrated-cold path; the false-clean
   * hazard this addresses is the scanner lane, where an empty result is the
   * normal, expected answer.
   *
   * SCOPE, stated so the next reader does not assume the room is closed: this
   * covers the BREAKER doors only (cooldown + permanent), plus the #4760
   * root-policy decline, which is a PERMANENT policy answer (the resolved
   * root is at or above `$HOME`) and never retries in this session.
   * `ensureClientForServer` also drops a scanner for a temporarily-unavailable
   * command (the #1496 latch), `optionalDisabled`, a spawn failure, or capacity
   * eviction. Those are the same defect class in the same lane, but they are
   * persistent-absence states rather than a transient blackout, so flagging
   * every touch partial for them is a broader behavior change than #1459 is
   * scoped to make. Tracked separately.
   */
  async skippedAuxiliaryServerIds(filePath, clientScope, options, spawned) {
    if (clientScope === "primary")
      return { brokenSkippedServerIds: [], policySkippedServerIds: [] };
    const enabledAuxiliaries = clientScope === "with-auxiliary" ? new Set(options.auxiliaryServerIds ?? []) : void 0;
    const attached = new Set(spawned.map((entry) => entry.info.id));
    const brokenSkippedServerIds = [];
    const policySkippedServerIds = [];
    const candidates = enabledAuxiliaries ? getServersForFileWithConfig(filePath) : aggregateServersForFile(filePath);
    for (const server of candidates) {
      if (!isAuxiliary(server))
        continue;
      if (attached.has(server.id))
        continue;
      if (options.excludeServerIds?.has(server.id))
        continue;
      if (enabledAuxiliaries && !enabledAuxiliaries.has(server.id))
        continue;
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        continue;
      if (declinesLooseFileRoot(server, root)) {
        policySkippedServerIds.push(server.id);
        continue;
      }
      const key = `${server.id}:${normalizeMapKey(root)}`;
      const brokenUntil = this.state.broken.get(key);
      if (this.clientRegistry.permanentlyBroken.has(key) || typeof brokenUntil === "number" && brokenUntil > Date.now()) {
        brokenSkippedServerIds.push(server.id);
      }
    }
    return { brokenSkippedServerIds, policySkippedServerIds };
  }
  activeClientsForCwd(cwd, priorityServerIds = []) {
    const normalizedCwd = normalizeMapKey(cwd);
    const priority = new Map(priorityServerIds.map((serverId, index) => [serverId, index]));
    const entries = [];
    for (const [key, client] of this.state.clients) {
      if (!client.isAlive())
        continue;
      const separator = key.indexOf(":");
      const serverId = separator >= 0 ? key.slice(0, separator) : key;
      const root = normalizeMapKey(client.root);
      const sameOrNested = rootsOverlap(root, normalizedCwd);
      if (!sameOrNested)
        continue;
      entries.push({ clientKey: key, serverId, client });
    }
    return entries.sort((a, b) => (priority.get(a.serverId) ?? Number.MAX_SAFE_INTEGER) - (priority.get(b.serverId) ?? Number.MAX_SAFE_INTEGER));
  }
  /**
   * Documents currently open on any live client rooted at or under `cwd`
   * (#2430), as normalized path keys.
   *
   * The third contributor to the observational mutation net's tracked-file
   * set, alongside the read-guard's read/write set and the widget's diagnostic
   * files. It is pure in-memory enumeration — no spawn, no open, no stat —
   * and it is deliberately capped by the caller rather than here, because the
   * cap belongs to the sweep's budget, not to the pool's bookkeeping.
   */
  getOpenDocumentPaths(cwd) {
    const paths = /* @__PURE__ */ new Set();
    for (const { client } of this.activeClientsForCwd(cwd)) {
      try {
        for (const filePath of client.openDocumentPaths?.() ?? [])
          paths.add(filePath);
      } catch {
      }
    }
    return [...paths];
  }
  /**
   * #6541: the closed files a look has stamped and not seen gone, as
   * normalized path keys: what a deleted folder held beside the open documents.
   */
  getStampedPaths() {
    const stamped = [];
    for (const key of this.unheldStamps.keys())
      if (this.unheldStamps.get(key) !== GONE_STAMP)
        stamped.push(key);
    return stamped;
  }
  getTrackedContent(filePath, cwd, sourceClientKeys) {
    const priorityServerIds = getServersForFileWithConfig(filePath).map((server) => server.id);
    const clients = this.activeClientsForCwd(cwd, priorityServerIds);
    if (sourceClientKeys !== void 0) {
      const sourceSet = new Set(sourceClientKeys);
      const sends = clients.filter(({ clientKey }) => sourceSet.has(clientKey)).flatMap(({ clientKey, client }) => {
        const sent = client.getSentContent?.(filePath);
        return sent === void 0 ? [] : [{ ...sent, clientKey }];
      });
      return sends;
    }
    for (const { client } of clients) {
      const sent = client.getSentContent?.(filePath);
      if (sent !== void 0)
        return sent;
    }
    return void 0;
  }
  /**
   * Get or create LSP client for a file
   * Prevents duplicate client creation via in-flight promise tracking
   */
  async getClientForFile(filePath, maxWaitMs, hardCapMs, resolvedRoots, waitSkipReasons, trustRefusedServerIds, onAcquisitionOutcome) {
    if (this.checkDestroyed())
      return void 0;
    const servers = getServersForFileWithConfig(filePath).filter((s) => !isAuxiliary(s));
    const rootMemo = /* @__PURE__ */ new Map();
    const partitionCandidates = async () => {
      const resolved = await Promise.all(servers.map(async (server) => {
        let rootFailureReason;
        try {
          return {
            server,
            root: await this.clientRegistry.resolveServerRootOnce(server, filePath, rootMemo, (reason) => {
              rootFailureReason = reason;
            }),
            reason: rootFailureReason
          };
        } catch (error) {
          return {
            server,
            root: void 0,
            reason: error instanceof Error ? error.message : String(error)
          };
        }
      }));
      const unrootedReasons = {};
      for (const entry of resolved) {
        if (entry.root === void 0 && entry.reason !== void 0) {
          unrootedReasons[entry.server.id] = entry.reason;
        }
      }
      return {
        rooted: resolved.filter((entry) => entry.root !== void 0).map(({ server, root }) => ({ server, root })),
        unrootedIds: resolved.filter((entry) => entry.root === void 0).map((entry) => entry.server.id),
        unrootedReasons
      };
    };
    const serverBaseMs = primaryServerWaitFloorMs(filePath, maxWaitMs);
    const effectiveMaxWaitMs = hardCapMs !== void 0 ? serverBaseMs > 0 ? Math.min(serverBaseMs, hardCapMs) : hardCapMs : serverBaseMs;
    let knownSlowResolve;
    const knownSlowSentinel = /* @__PURE__ */ Symbol("lsp-client-wait-known-slow");
    const knownSlow = new Promise((resolve3) => {
      knownSlowResolve = () => resolve3(knownSlowSentinel);
    });
    const noteSpawnInFlight = (serverId) => {
      const knownDurationMs = getSuccessfulLspSpawnDurationMs(serverId);
      if (knownDurationMs !== void 0 && knownDurationMs > effectiveMaxWaitMs * 2) {
        queueMicrotask(() => knownSlowResolve?.());
      }
    };
    const withBudget2 = async () => {
      if (servers.length === 0)
        return void 0;
      let erroredServerId;
      let erroredOutcome;
      for (const server of servers) {
        const acquisition = {
          outcome: "declined"
        };
        const spawned = await this.clientRegistry.ensureClientForServer(filePath, server, resolvedRoots, noteSpawnInFlight, (reported) => {
          acquisition.outcome = reported;
        }, rootMemo);
        if (spawned) {
          onAcquisitionOutcome?.(server.id, acquisition.outcome);
          logLatency({
            type: "phase",
            phase: "lsp_client_selected",
            filePath,
            durationMs: 0,
            metadata: {
              serverId: server.id,
              candidateCount: servers.length,
              // Emitted RAW, never coerced to a "safe" value: a served
              // client always reports `warm-reuse` or `cold-spawn`, so a
              // `declined` here would be a real reporting bug and must be
              // visible in the log rather than laundered into a lie.
              outcome: acquisition.outcome
            }
          });
          return spawned;
        }
        if (acquisition.outcome === "trust-refused")
          trustRefusedServerIds?.add(server.id);
        if (acquisition.outcome === "spawn-failure" || acquisition.outcome === "spawn-failure-joined") {
          if (erroredServerId === void 0) {
            erroredServerId = server.id;
            erroredOutcome = acquisition.outcome;
          }
        }
      }
      if (erroredServerId !== void 0) {
        logLatency({
          type: "phase",
          phase: "lsp_client_selected",
          filePath,
          durationMs: 0,
          metadata: {
            serverId: erroredServerId,
            candidateCount: servers.length,
            outcome: erroredOutcome ?? "spawn-failure"
          }
        });
      }
      const unavailable = (await Promise.all(servers.map(async (server) => {
        const root = await this.clientRegistry.resolveServerRootOnce(server, filePath, rootMemo);
        return {
          server,
          key: `${server.id}:${root ? normalizeMapKey(root) : "<unresolved>"}`
        };
      }))).filter(({ key }) => !this.clientRegistry.unavailableLogged.has(key));
      for (const { key } of unavailable)
        this.clientRegistry.unavailableLogged.add(key);
      if (unavailable.length === 0)
        return void 0;
      logLatency({
        type: "phase",
        phase: "lsp_client_unavailable",
        filePath,
        durationMs: 0,
        metadata: {
          candidateCount: unavailable.length,
          servers: unavailable.map(({ server }) => server.id)
        }
      });
      return void 0;
    };
    if (!effectiveMaxWaitMs || effectiveMaxWaitMs <= 0) {
      return withBudget2();
    }
    const timeoutSentinel = /* @__PURE__ */ Symbol("lsp-client-wait-timeout");
    let waitTimer;
    let waitResult;
    try {
      waitResult = await Promise.race([
        withBudget2(),
        knownSlow,
        new Promise((resolve3) => {
          waitTimer = setTimeout(() => resolve3(timeoutSentinel), effectiveMaxWaitMs);
        })
      ]);
    } finally {
      if (waitTimer)
        clearTimeout(waitTimer);
    }
    if (waitResult === knownSlowSentinel) {
      const { rooted, unrootedIds, unrootedReasons } = await partitionCandidates();
      for (const { server, root } of rooted) {
        const client = this.state.clients.get(`${server.id}:${normalizeMapKey(root)}`);
        if (client?.isAlive()) {
          const acquired = await this.clientRegistry.ensureClientForServer(filePath, server, resolvedRoots, void 0, void 0, rootMemo);
          if (acquired)
            return acquired;
        }
      }
      waitSkipReasons?.add("budget_skipped_known_slow");
      logLatency({
        type: "phase",
        phase: "lsp_client_wait_skipped",
        filePath,
        durationMs: 0,
        metadata: {
          maxWaitMs: effectiveMaxWaitMs,
          serverIds: rooted.map(({ server }) => server.id),
          unrootedCandidates: {
            count: unrootedIds.length,
            ids: unrootedIds,
            ...Object.keys(unrootedReasons).length > 0 ? { reasons: unrootedReasons } : {}
          },
          reason: "budget_skipped_known_slow"
        }
      });
      return void 0;
    }
    if (waitResult === timeoutSentinel) {
      const partitionBudgetMs = hardCapMs !== void 0 ? Math.min(250, hardCapMs / 4) : 250;
      const partitioned = await withDeadline(partitionCandidates(), {
        ms: partitionBudgetMs,
        onTimeout: "undefined"
      });
      const { rooted, unrootedIds, unrootedReasons } = partitioned ?? {
        rooted: [],
        unrootedIds: [],
        unrootedReasons: {}
      };
      const knownHealth = [...this.state.clients.entries()].filter(([k]) => rooted.some(({ server }) => k.startsWith(`${server.id}:`))).map(([k, c]) => ({
        serverId: k.split(":")[0],
        alive: c.isAlive(),
        spawnedAt: this.state.clientSpawnedAt.get(k) ?? null
      }));
      logLatency({
        type: "phase",
        phase: "lsp_client_wait_timeout",
        filePath,
        durationMs: effectiveMaxWaitMs,
        metadata: {
          maxWaitMs: effectiveMaxWaitMs,
          // `serverIds` names the ROOTED pool the timeout record reports
          // against, not "servers this call actually waited on" — the
          // sequential trial loop can time out having reached only the
          // first of several rooted candidates (case 2 in the regression
          // test pins both `["typescript","deno"]` even though the loop
          // never got past `typescript`).
          serverIds: rooted.map(({ server }) => server.id),
          unrootedCandidates: {
            count: unrootedIds.length,
            ids: unrootedIds,
            ...Object.keys(unrootedReasons).length > 0 ? { reasons: unrootedReasons } : {}
          },
          // servers absent from knownHealth were never spawned or are still spawning
          knownClientHealth: knownHealth,
          ...partitioned === void 0 ? { partition: "timed-out" } : {}
        }
      });
      return void 0;
    }
    return waitResult;
  }
  /**
   * Get or create all complementary LSP clients that can serve a file. Alternate
   * language servers marked with `fallbackFor` remain sequential fallbacks: an
   * aggregate diagnostics pass must not launch them beside a working preferred
   * server merely because it requested `clientScope: "all"`.
   */
  async getClientsForFile(filePath, excludeServerIds, resolvedRoots, auxiliaryRoots, syncOnly = false, trustRefusedServerIds) {
    const allServers = syncOnly ? this.serversWithLiveReaderRoots(filePath) : aggregateServersForFile(filePath);
    const servers = excludeServerIds && excludeServerIds.size > 0 ? allServers.filter((s) => !excludeServerIds.has(s.id)) : allServers;
    if (servers.length === 0)
      return { clients: [], serverCountAttempted: 0 };
    const rootedServers = (await Promise.all(servers.map(async (server) => ({
      server,
      root: await this.clientRegistry.resolveServerRoot(server, filePath)
    })))).filter((entry) => entry.root !== void 0 && (!isOptInAuxiliaryServerId(entry.server.id) || this.state.clients.get(`${entry.server.id}:${normalizeMapKey(entry.root)}`)?.isAlive() === true));
    for (const { server, root } of rootedServers)
      if (isAuxiliary(server))
        auxiliaryRoots?.set(server.id, normalizeMapKey(root));
    let serverCountAttempted = 0;
    const acquisitions = /* @__PURE__ */ new Map();
    const acquire = (server) => {
      serverCountAttempted += 1;
      return this.clientRegistry.ensureClientForServer(filePath, server, resolvedRoots, void 0, (outcome) => {
        if (outcome === "trust-refused")
          trustRefusedServerIds?.add(server.id);
      });
    };
    for (const { server } of rootedServers) {
      const preferred = server.fallbackFor ? acquisitions.get(server.fallbackFor) : void 0;
      const acquisition = preferred ? preferred.then((entry) => entry === void 0 ? acquire(server) : void 0) : acquire(server);
      acquisitions.set(server.id, acquisition);
    }
    const results = await Promise.all(acquisitions.values());
    const clients = results.filter((entry) => entry !== void 0);
    return { clients, serverCountAttempted };
  }
  /**
   * Spawn/get the AUXILIARY clients for a file (role:"auxiliary") restricted to
   * the enabled set. These attach alongside the primary on the with-auxiliary
   * diagnostics path (cross-cutting scanners like opengrep).
   */
  async getAuxiliaryClientsForFile(filePath, enabledIds, onOutcome, maxWaitMs, signal, hook) {
    if (this.checkDestroyed() || enabledIds.size === 0)
      return [];
    const servers = getServersForFileWithConfig(filePath).filter((s) => isAuxiliary(s) && enabledIds.has(s.id));
    if (servers.length === 0)
      return [];
    const rootMemo = /* @__PURE__ */ new Map();
    const effectiveSignal = signal ?? getAmbientAbortSignal();
    const effectiveHook = hook ?? "tool_result_edit";
    const spawned = await Promise.all(servers.map(async (server) => {
      const acquisition = this.clientRegistry.ensureClientForServer(filePath, server, void 0, void 0, (reported) => onOutcome?.(server.id, reported), rootMemo);
      if (!maxWaitMs || maxWaitMs <= 0) {
        return acquisition;
      }
      return bounded(acquisition, {
        ms: maxWaitMs,
        signal: effectiveSignal,
        hook: effectiveHook,
        label: `auxiliary-spawn:${server.id}`
      });
    }));
    return spawned.filter((entry) => Boolean(entry));
  }
  /**
   * Get a warm LSP client for a file without spawning.
   * Returns undefined if no matching client is already connected and alive.
   */
  async getWarmClientForFile(filePath) {
    if (this.checkDestroyed())
      return void 0;
    const servers = this.serversWithLiveReaderRoots(filePath);
    const missed = [];
    for (const server of servers) {
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        continue;
      const key = `${server.id}:${normalizeMapKey(root)}`;
      const existing = this.state.clients.get(key);
      if (existing?.isAlive() && this.clientRegistry.servesDocument(server, filePath, existing)) {
        return { client: existing, info: server };
      }
      missed.push(key);
    }
    if (missed.length > 0) {
      emitBounded("lsp_warm_client_missing", missed.join(","), {
        filePath,
        durationMs: 0,
        metadata: {
          serverIds: missed.map((key) => key.slice(0, key.indexOf(":"))),
          roots: missed.map((key) => key.slice(key.indexOf(":") + 1))
        }
      }, {
        ledgerKind: "lsp-warm-client-missing",
        risingEdgePer: "identity",
        reason: `no warm client for ${missed.join(",")}`
      });
    }
    return void 0;
  }
  /**
   * Read-only Gate-B readiness check for one auxiliary server/root. A connected
   * process is not yet a diagnostic producer: only its first publication proves
   * that this root's client can supersede an in-process fallback runner.
   */
  async hasServerPublishedForFileRoot(serverId, filePath) {
    if (this.checkDestroyed())
      return false;
    for (const server of getServersForFileWithConfig(filePath)) {
      if (server.id !== serverId)
        continue;
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        continue;
      const key = `${server.id}:${normalizeMapKey(root)}`;
      const client = this.state.clients.get(key);
      if (client?.isAlive() && client.getDiagnosticsVersionForPath(filePath) > 0) {
        return true;
      }
    }
    return false;
  }
  /**
   * #6644: a collecting touch that leaves a primary spawn in flight marks a
   * late-answer pair for each such primary, so the first answer that arrives
   * after the edit wait is collected instead of lost with the touch.
   */
  markInFlightPrimaries(filePath, resolvedPrimaryRoots, spawned, startedAt, options) {
    if (options.collectDiagnostics !== true)
      return;
    const ready = new Set(spawned.map((entry) => entry.info.id));
    const serverIds = [];
    const live = [];
    for (const [serverId, root] of resolvedPrimaryRoots) {
      if (ready.has(serverId))
        continue;
      const key = `${serverId}:${root}`;
      const client = this.state.clients.get(key);
      if (client?.isAlive()) {
        serverIds.push(serverId);
        live.push({ serverId, root, client });
      } else if (this.clientRegistry.isKeyInFlight(key)) {
        serverIds.push(serverId);
      }
    }
    if (serverIds.length === 0)
      return;
    markPendingLatePrimaryCoverage(filePath, serverIds, startedAt, void 0, options.sessionId, void 0, void 0, void 0, {
      saved: options.saved === true,
      silent: options.silent === true
    });
    if (live.length === 0)
      return;
    const servers = getServersForFileWithConfig(filePath);
    for (const { serverId, root, client } of live) {
      const server = servers.find((entry) => entry.id === serverId && !isAuxiliary(entry));
      if (!server)
        continue;
      void this.openPendingPrimaryFile(`${serverId}:${root}`, client, server, filePath);
    }
  }
  /** #6645: the primary pairs of this file and server still owed an answer. */
  pendingPrimaryPairs(filePath, serverId) {
    const fileKey = normalizeEphemeralMapKey(filePath);
    return peekLatePrimaryPairsToSettle().filter((pair) => pair.role === "primary" && !hasDeliveredAnswer(pair) && pendingPairGivenUpReason(pair) === void 0 && pair.serverId === serverId && normalizeEphemeralMapKey(pair.filePath) === fileKey);
  }
  /**
   * #6645 r6/r8: the pairs a give-up outcome applies to: those that authorised
   * this read, plus every pair owed now for the same file and server. Every
   * caller has just checked the document is not open on the live server, so a
   * previously served pair is owed again after a restart or crash.
   */
  latePrimaryGiveUpTargets(filePath, serverId, authorised = []) {
    const targets = new Set(authorised);
    for (const pair of this.pendingPrimaryPairs(filePath, serverId))
      targets.add(pair);
    return [...targets];
  }
  /**
   * #6645 r4: mark a primary pair given up; turn end or settle records its
   * gap and tells the agent. Pairs held by a drain or settle claim are marked
   * on the snapshot as well as the stored entry.
   */
  endPrimaryPairsAsGap(pairs, reason) {
    for (const pair of pairs)
      giveUpPendingLatePrimaryPair(pair, reason);
  }
  /**
   * #6645 r3: the one idempotent reconcile: open an owed, unopened file on a
   * live primary, reading current disk bytes, checking the sync limits,
   * recording full coverage and pulling once for a pull server. With no
   * `filePath` it takes every owed file of the ready server; `ready` carries
   * the spawn's key, client and server directly.
   */
  async openPendingPrimaryFile(key, client, server, filePath) {
    try {
      if (this.checkDestroyed() || !client.isAlive())
        return;
      const initialPairs = this.pendingPrimaryPairs(filePath, server.id);
      if (initialPairs.length === 0)
        return;
      if (documentIsOpenOn(client, filePath))
        return;
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        return;
      if (`${server.id}:${normalizeMapKey(root)}` !== key || normalizeMapKey(client.root) !== normalizeMapKey(root))
        return;
      if (this.checkDestroyed() || !client.isAlive() || documentIsOpenOn(client, filePath))
        return;
      if (!this.clientRegistry.servesDocument(server, filePath, client)) {
        this.endPrimaryPairsAsGap(this.latePrimaryGiveUpTargets(filePath, server.id, initialPairs), "late-primary-document-declined");
        return;
      }
      const leaseKey = await this.clientRegistry.acquireClientLease({ client, info: server }, filePath);
      if (!leaseKey)
        return;
      try {
        if (this.checkDestroyed() || !client.isAlive() || documentIsOpenOn(client, filePath))
          return;
        const readPairs = this.pendingPrimaryPairs(filePath, server.id);
        const readStartedAt = Date.now();
        const readStamp = performance.now();
        const read = await readBoundedFileAsync(filePath, { ownRecord: true });
        if (this.checkDestroyed() || !client.isAlive() || documentIsOpenOn(client, filePath))
          return;
        const giveUp = (reason) => this.endPrimaryPairsAsGap(this.latePrimaryGiveUpTargets(filePath, server.id, [
          ...initialPairs,
          ...readPairs
        ]), reason);
        if (read.kind === "too-large") {
          giveUp("late-primary-sync-limit");
          return;
        }
        if (read.kind !== "ok") {
          if (read.kind !== "missing") {
            incrementDegradationCount({
              kind: "lsp-late-primary-open",
              subject: `${server.id}:${normalizeMapKey(filePath)}`,
              reason: `late primary document read ${read.kind}: ${read.error instanceof Error ? read.error.message : String(read.error)}`
            });
          }
          return;
        }
        if (exceedsLspSyncLimits(read.text).tooLarge) {
          giveUp("late-primary-sync-limit");
          return;
        }
        const owedNow = this.pendingPrimaryPairs(filePath, server.id);
        if (owedNow.length === 0)
          return;
        const { saved, silent } = owedOpenIntent(owedNow);
        const sent = await client.notify.open(filePath, read.text, lspLanguageIdForFile(filePath), void 0, silent, saved, readStamp);
        if (sent !== false)
          markPendingLatePrimaryServed(owedNow);
        this.recordFullyCoveredSync(filePath, read.text, [{ client, info: server }], sent !== false, readStartedAt);
        if (client.getWorkspaceDiagnosticsSupport().mode === "pull" && !this.checkDestroyed() && client.isAlive()) {
          await client.waitForDiagnostics(filePath, void 0, {
            pullOnly: true,
            abortSignal: this.shutdownController.signal
          });
        }
      } finally {
        this.clientRegistry.releaseClientLease(leaseKey, server);
      }
    } catch (cause) {
      incrementDegradationCount({
        kind: "lsp-late-primary-open",
        subject: `${server.id}:${normalizeMapKey(filePath)}`,
        reason: `late primary open failed: ${cause instanceof Error ? cause.message : String(cause)}`
      });
    }
  }
  async reconcilePendingPrimaryOpen(filePath, serverId, ready) {
    if (this.checkDestroyed())
      return;
    if (ready && isAuxiliary(ready.server))
      return;
    const pairs = filePath === void 0 ? peekLatePrimaryPairsToSettle().filter((pair) => pair.role === "primary" && pair.serverId === serverId && !hasDeliveredAnswer(pair) && pendingPairGivenUpReason(pair) === void 0) : this.pendingPrimaryPairs(filePath, serverId);
    if (pairs.length === 0)
      return;
    const paths = /* @__PURE__ */ new Map();
    for (const pair of pairs)
      paths.set(normalizeEphemeralMapKey(pair.filePath), pair.filePath);
    for (const path10 of paths.values()) {
      try {
        let key = ready?.key;
        let client = ready?.client;
        let server = ready?.server;
        if (!key || !client || !server) {
          server = getServersForFileWithConfig(path10).find((entry) => entry.id === serverId && !isAuxiliary(entry));
          if (!server)
            continue;
          const root = await this.clientRegistry.resolveServerRoot(server, path10);
          if (!root)
            continue;
          key = `${serverId}:${normalizeMapKey(root)}`;
          client = this.state.clients.get(key);
          if (!client?.isAlive())
            continue;
        }
        await this.openPendingPrimaryFile(key, client, server, path10);
      } catch (cause) {
        incrementDegradationCount({
          kind: "lsp-late-primary-open",
          subject: `${serverId}:${normalizeMapKey(path10)}`,
          reason: `late primary reconcile failed: ${cause instanceof Error ? cause.message : String(cause)}`
        });
      }
    }
  }
  /**
   * #2001/#2002 collect-later: read-only cached-diagnostics probe for the
   * turn-end late-auxiliary delivery (`clients/runtime-turn.ts`). Like
   * the Gate-B readiness check, this NEVER creates or warms a client — it only
   * resolves each requested server's root and reads the already-connected
   * client's cached diagnostics for `filePath`. Servers with no live client
   * are absent unless notify-stall teardown marked that generation as
   * replaceable; that status carries the demotion timestamp so turn-end late
   * coverage can correlate each pair to the removed generation. A live
   * client is present even when its per-file cache entry is empty; its
   * timestamp distinguishes a published clean result from no publication.
   */
  async readCachedDiagnosticsForServers(filePath, serverIds) {
    const out = /* @__PURE__ */ new Map();
    if (this.checkDestroyed() || serverIds.size === 0)
      return out;
    for (const server of getServersForFileWithConfig(filePath)) {
      if (!serverIds.has(server.id) || out.has(server.id))
        continue;
      let key = this.clientHolding(filePath, server.id)?.[0];
      if (key === void 0) {
        const root = await this.clientRegistry.resolveServerRoot(server, filePath);
        if (!root)
          continue;
        key = `${server.id}:${normalizeMapKey(root)}`;
      }
      const client = this.state.clients.get(key);
      if (!client?.isAlive()) {
        const demotedAt = this.notifyPacer.stallDemotedAt(key);
        if (demotedAt !== void 0) {
          out.set(server.id, {
            diags: [],
            answerRecoveryOwed: false,
            notifyStallDemoted: true,
            demotedAt
          });
        } else if (!isAuxiliary(server) && this.clientRegistry.isKeyInFlight(key)) {
          out.set(server.id, {
            diags: [],
            answerRecoveryOwed: false,
            hasSpoken: false
          });
        }
        continue;
      }
      this.notifyPacer.clearStallDemotion(key);
      if (!isAuxiliary(server) && !documentIsOpenOn(client, filePath) && isGone(filePath))
        continue;
      const path10 = normalizeMapKey(filePath);
      const entry = client.getAllDiagnostics(path10).get(path10);
      const backlog = client.getAnswerBacklogForPath?.(filePath);
      const sent = client.hasNotifyInFlight?.(filePath) ? void 0 : client.getSentContent?.(filePath);
      const namedHash = client.getDiagnosticBinding?.(filePath)?.contentHash;
      const confirmable = namedHash === void 0 && repliedNullToAsk.get(client) !== true && (server.id === "typescript" || canAskTsserver(client.getAdvertisedCommands?.(), client.getLaunchVariant?.()));
      const unattributed = backlog?.unattributed === true && !confirmable;
      out.set(server.id, {
        diags: unattributed ? [] : entry?.diags ?? [],
        publishedAt: unattributed ? void 0 : entry?.ts ?? (confirmable ? backlog?.unattributedAt : void 0),
        // CR: an empty entry under active progress is the provisional
        // native pull, not the deferred check's completion.
        progressActive: client.hasActiveProgress?.() === true,
        // #6094 r13 (Db3): the stored answer is about to be replaced. Only
        // under progress: that server's stored empty answer is the pull from
        // before its check.
        publishPending: getStrategy(server.id, client.getLaunchVariant?.()).workDoneProgress === true && client.hasPendingPublication?.(filePath) === true,
        ...client.isNotCovered?.(filePath) && { notCovered: true },
        // #6230: the verdict is derived once by answerBacklogForPath;
        // this read only carries it to the drain.
        answerRecoveryOwed: backlog?.recoveryOwed === true,
        unattributed,
        ...confirmable && { confirmable },
        aboutHash: backlog?.currentAnswer !== true || confirmable ? void 0 : namedHash ?? (backlog.owedSends === 0 ? sent?.hash : void 0),
        sentAtMs: sent?.sentAtMs,
        hasSpoken: client.hasSpoken?.()
      });
    }
    return out;
  }
  /** The one live client of a server that holds the document open. */
  clientHolding(filePath, serverId) {
    const holding = [...this.state.clients].filter(([, held]) => held.serverId === serverId && held.isAlive() && documentIsOpenOn(held, filePath));
    return holding.length === 1 ? holding[0] : void 0;
  }
  /**
   * #6417: ask tsserver for its whole verdict on the bytes it was last sent,
   * where its publication names neither the bytes nor what was checked.
   * `undefined` when it did not answer, or when the text it holds may have
   * changed around the ask. The caller compares `aboutHash` with
   * the disk after this returns, so a file that changed meanwhile keeps its
   * rows. Never spawns, never sends the document.
   */
  async confirmCachedAnswer(filePath, serverId, deadlineAt, abortSignal) {
    if (this.checkDestroyed())
      return void 0;
    const client = this.clientHolding(filePath, serverId)?.[1];
    const aboutHash = heldSendOn(client, filePath)?.hash;
    if (!client || aboutHash === void 0)
      return void 0;
    const diags = await attemptTsserverSyncDiagnostics(filePath, tsserverSyncChannel(client, deadlineAt, abortSignal), aboutHash);
    return diags && { diags, aboutHash };
  }
  /**
   * #6230: one fresh send of the latest content after an ambiguous
   * version-less burst's answer debt reached zero. The client's ordinary
   * notify seam sends the bytes and clears the ambiguous mark because a send
   * with zero prior debt restarts pairing; the answer debtor self-caps the
   * recovery at one outstanding send. Read-only readers never call this.
   */
  async recoverUnattributedAnswer(filePath, serverId, content, readStamp) {
    if (this.checkDestroyed())
      return false;
    for (const server of getServersForFileWithConfig(filePath)) {
      if (server.id !== serverId)
        continue;
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        return false;
      const key = `${server.id}:${normalizeMapKey(root)}`;
      const client = this.state.clients.get(key);
      if (!client?.isAlive())
        return false;
      const sent = await client.notify.open(filePath, content, lspLanguageIdForFile(filePath), false, true, true, readStamp) === true;
      logLatency({
        type: "phase",
        phase: "lsp_aux_pair_recovery",
        filePath,
        durationMs: 0,
        metadata: { serverId: server.id, sent }
      });
      return sent;
    }
    return false;
  }
  /**
   * #1668: deliver a `workspace/didChangeWatchedFiles` event for a disk
   * change the client did not author through open-document sync — a bash
   * write/delete, or any other external change. `type` is the LSP
   * `FileChangeType` (1 Created, 2 Changed, 3 Deleted).
   *
   * Only reaches ALREADY-ACTIVE clients for this file's servers — a server
   * that hasn't been spawned yet has no stale cache to correct, so this
   * never spawns one just to deliver the notification. Each affected
   * client enqueues into its own #271 debounced queue, so a burst of
   * external changes still coalesces into one notification per server.
   */
  async notifyExternalFileChange(filePath, type) {
    if (this.checkDestroyed())
      return;
    if (type !== FILE_DELETED && this.takeReturned(filePath) === "returned") {
      this.deliverReturnedPaths([filePath]);
      return;
    }
    for (const server of this.serversWithLiveReaderRoots(filePath)) {
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        continue;
      this.notifyLiveClientsForServer(server.id, filePath, type, `${server.id}:${normalizeMapKey(root)}`, true);
    }
    if (type === FILE_DELETED) {
      this.refuseAnswersOver([filePath], Date.now());
      this.noteUnheldSent(filePath);
    }
  }
  /**
   * #4535: refuse every stored answer of the servers that may have read one of
   * `filePaths`. Its importers are not known, so the whole root is named, once
   * per client however many files went (#6541).
   */
  refuseAnswersOver(filePaths, at) {
    const roots = /* @__PURE__ */ new Set();
    for (const filePath of filePaths)
      for (const { root } of this.liveClientsOf(getServersForFileWithConfig(filePath), filePath))
        if (!roots.has(root) && isUnderDir(filePath, root))
          roots.add(root);
    for (const root of roots)
      noteWorkspaceFilesChangedOnDisk(root, [root], at);
  }
  /**
   * Tell the live servers that `filePaths` are gone, now: each open document
   * is closed there (#6538) and the stored answers that may have read one are
   * refused. One notification per client for a folder of any size, and no root
   * walk per file: that walk made a folder of 5,000 files cost 63 s (#6541).
   */
  sendDeletedFiles(filePaths) {
    if (this.checkDestroyed() || filePaths.length === 0)
      return;
    this.refuseAnswersOver(filePaths, Date.now());
    this.notifyOutOfBandFileChanges(filePaths.map((filePath) => ({ filePath, type: FILE_DELETED })));
  }
  /**
   * #4535: tell the live servers of each open document under `root` whose file
   * is gone from disk, which closes it there (#6538). An open document wins
   * over the disk, so a server that watches the disk itself needs this too. A
   * document with a send or a close still on its way waits for the next look.
   */
  sendGoneDocuments(root) {
    const at = Date.now();
    const gone = /* @__PURE__ */ new Set();
    for (const { client } of this.activeClientsForCwd(root))
      for (const filePath of client.openDocumentPaths?.() ?? [])
        if (!client.hasNotifyInFlight?.(filePath) && isGone(filePath))
          gone.add(filePath);
    if (gone.size === 0)
      return;
    this.sendDeletedFiles([...gone]);
    logLatency({
      type: "phase",
      phase: "lsp_unheld_dependency_changed",
      filePath: root,
      durationMs: Date.now() - at,
      result: `changed:${gone.size}`,
      metadata: {
        root,
        changed: gone.size,
        deleted: gone.size,
        open: true,
        paths: [...gone].slice(0, 5)
      }
    });
  }
  /**
   * #4476: deliver changes pi-lens found on disk by looking (a declaration
   * file created, edited or deleted outside it) to every live client of the
   * files' servers, as exact-URI watched-files events, and send them now
   * rather than after the debounce window: the look runs right before the
   * next check. A server that registered client watchers (TypeScript 7's
   * native server registers `<root>/**\/*`) re-reads a closed file only on
   * such an event. Never spawns.
   */
  notifyOutOfBandFileChanges(changes) {
    if (this.checkDestroyed() || changes.length === 0)
      return;
    const at = Date.now();
    const returned = [];
    for (const { filePath, type } of changes) {
      if (type !== FILE_DELETED) {
        const outcome = this.takeReturned(filePath);
        if (outcome === "returned") {
          returned.push(filePath);
          continue;
        }
        if (outcome === "unreadable")
          continue;
      }
      const serverIds = /* @__PURE__ */ new Set([
        ...serverIdsForConfigFile(filePath) ?? [],
        ...getServersForFileWithConfig(filePath).map((server) => server.id)
      ]);
      for (const serverId of serverIds)
        this.notifyLiveClientsForServer(serverId, filePath, type, "", true);
      this.noteUnheldSent(filePath);
    }
    if (returned.length > 0)
      this.deliverReturnedPaths(returned, at);
    for (const client of this.state.clients.values())
      if (client.isAlive())
        client.notify.flushWatched?.();
  }
  /**
   * #6660: record a path's present stat in {@link unheldStamps}. Answers
   * whether the record was {@link GONE_STAMP}: that caller delivers the
   * return once directly, without reading the appearance cache or any
   * client's announced memory.
   */
  noteUnheldPresent(key, stamp) {
    const reappeared = this.unheldStamps.get(key) === GONE_STAMP;
    this.unheldStamps.set(key, stamp);
    return reappeared;
  }
  /**
   * #6660: a path recorded {@link GONE_STAMP} whose stat now answers delivers
   * it once as returned. A path that cannot be statted (EACCES, EIO, ELOOP)
   * keeps GONE_STAMP for the next look. `unreadable` lets
   * {@link notifyOutOfBandFileChanges} skip that hole while the other callers
   * continue their normal flow.
   */
  takeReturned(filePath) {
    const key = normalizeMapKey(filePath);
    if (this.unheldStamps.get(key) !== GONE_STAMP)
      return "none";
    let stat;
    try {
      stat = nodeFs3.statSync(filePath, { throwIfNoEntry: false });
    } catch {
      return "unreadable";
    }
    if (!stat)
      return "none";
    this.noteUnheldPresent(key, {
      size: stat.size,
      mtimeMs: stat.mtimeMs
    });
    return "returned";
  }
  /**
   * #6660: send one watched-files return event per live client for paths
   * whose {@link unheldStamps} record just left {@link GONE_STAMP}. Each
   * client clears its old announced mark and queues Created (or Changed for
   * a watcher that does not accept Create). Also records the disk change for
   * every live root and the phase row a changed path records.
   */
  deliverReturnedPaths(filePaths, at = Date.now()) {
    const delivered = /* @__PURE__ */ new Set();
    const unique = /* @__PURE__ */ new Map();
    for (const filePath of filePaths) {
      const key = normalizeMapKey(filePath);
      if (!unique.has(key))
        unique.set(key, filePath);
    }
    const paths = [...unique.values()];
    const byClient = /* @__PURE__ */ new Map();
    const byRoot = /* @__PURE__ */ new Map();
    for (const filePath of paths) {
      const key = normalizeMapKey(filePath);
      const serverIds = /* @__PURE__ */ new Set([
        ...serverIdsForConfigFile(filePath) ?? [],
        ...getServersForFileWithConfig(filePath).map((server) => server.id)
      ]);
      for (const [clientKey, client] of this.state.clients) {
        if (!client.isAlive())
          continue;
        if (![...serverIds].some((id) => clientKey.startsWith(`${id}:`)))
          continue;
        const roots = byRoot.get(client.root) ?? [];
        roots.push(key);
        byRoot.set(client.root, roots);
        const list = byClient.get(client) ?? [];
        list.push(filePath);
        byClient.set(client, list);
      }
    }
    for (const [root, keys] of byRoot)
      noteWorkspaceFilesChangedOnDisk(root, keys, at);
    for (const [client, clientPaths] of byClient) {
      delivered.add(client);
      client.notify.announceReturned(clientPaths);
    }
    logLatency({
      type: "phase",
      phase: "lsp_unheld_dependency_changed",
      filePath: paths[0] ?? "",
      durationMs: Date.now() - at,
      result: `changed:${paths.length}`,
      metadata: {
        changed: paths.length,
        paths: paths.slice(0, 5)
      }
    });
    return delivered;
  }
  stampGone(key) {
    this.unheldStamps.set(key, GONE_STAMP);
    if (![".rs", ""].includes(path9.extname(key).toLowerCase()))
      return;
    const [oldest] = this.goneRustModules.keys();
    if (oldest !== void 0 && !this.goneRustModules.has(key) && this.goneRustModules.size >= _LSPService.MAX_GONE_RUST_MODULES) {
      const known = this.forgottenRustModules ?? path9.dirname(oldest);
      const parts = oldest.split("/");
      const from = known.split("/").findIndex((part, i) => part !== parts[i]);
      this.forgottenRustModules = from === -1 ? known : parts.slice(0, from).join("/");
    }
    this.goneRustModules.set(key, true);
  }
  /**
   * #6541: the primaries of `spawned` whose empty answer for a Rust file
   * leaves out what follows from a deleted module (`missing-modules.ts`).
   */
  async primariesSilentOnMissingModule(filePath, spawned) {
    if (this.goneRustModules.size === 0 || !isFileKind(filePath, "rust"))
      return { ids: [] };
    const { findMissingRustModule, goneUnder } = await import("./chunk-XPCLCCZL.js");
    const silent = { ids: [] };
    for (const { client, info } of spawned) {
      if (isAuxiliary(info))
        continue;
      if ((client.getDiagnostics?.(filePath)?.length ?? 0) > 0)
        continue;
      const root = normalizeMapKey(client.root);
      const forgotten = this.forgottenRustModules;
      const missing = await findMissingRustModule(goneUnder(this.goneRustModules.keys(), client.root)) ?? (forgotten !== void 0 && (forgotten === "" || rootsOverlap(forgotten, root)) ? forgotten : void 0);
      if (missing === void 0)
        continue;
      silent.ids.push(info.id);
      silent.path = path9.relative(root, missing) || ".";
    }
    return silent;
  }
  /**
   * #4532 gap 13: an event sent for `filePath` brought its live servers' view
   * up to date, so its {@link unheldStamps} record moves to the stat now (the
   * bytes hash is kept when the stat is the one already recorded), becomes
   * {@link GONE_STAMP} for a path that is gone, or is dropped for one that
   * cannot be statted. Without this, a sender that announces after it notifies
   * (#4742's head-move phase) had each path sent twice.
   */
  noteUnheldSent(filePath) {
    const key = normalizeMapKey(filePath);
    let stat;
    try {
      stat = nodeFs3.statSync(filePath, { throwIfNoEntry: false });
    } catch {
      this.unheldStamps.delete(key);
      return;
    }
    if (stat === void 0) {
      this.stampGone(key);
      return;
    }
    const seen = this.unheldStamps.get(key);
    if (seen?.size === stat.size && seen.mtimeMs === stat.mtimeMs)
      return;
    this.noteUnheldPresent(key, {
      size: stat.size,
      mtimeMs: stat.mtimeMs
    });
  }
  /**
   * #4476: restart the live primary clients whose root overlaps `root` after
   * a dependency install there (see `ClientRegistry.restartPrimaryClientsUnder`).
   * Answers how many.
   */
  async restartPrimaryClientsUnder(root) {
    if (this.checkDestroyed())
      return 0;
    return (await this.clientRegistry.restartPrimaryClientsUnder(root)).length;
  }
  /**
   * #4532: the roots of the live PRIMARY clients, each with the epoch ms its
   * earliest live client at that root spawned. The `tool_result` install look
   * runs at each of these roots as well as the session's cwd, so an install in
   * a LINKED WORKTREE restarts that worktree's server; before this, the look
   * only ever ran at the session cwd, and a worktree install reached no server
   * for 14 minutes (issue #4532 gap 7). Read-only: spawns nothing.
   */
  livePrimaryClientRoots() {
    if (this.checkDestroyed())
      return [];
    return this.clientRegistry.livePrimaryClientRoots();
  }
  /** #4535: the clients a watched-files event sent now can reach. */
  liveClients() {
    return [...this.state.clients.values()].filter((client) => client.isAlive());
  }
  /**
   * #4320: before a batch serves any cached answer, tell every live client the
   * batch's files that are new to its server and not yet announced to it, and
   * send each client's waiting Created now (`notify.announceCreated`). Without
   * this, an importer listed before its new module, or any file of a
   * workspace sweep (which looks every file up before it touches any), is
   * answered from cache, or by a server that has not heard of the module yet.
   * Each client decides which entries are new to it (`watchedTypeForExisting`).
   *
   * #4532 gap 13: `importTargets`, the files the caller's targets import
   * directly (`importTargetsToAnnounce`), are announced too, and first each
   * one whose bytes moved since its servers last saw them goes out as Changed
   * (`sendUnheldChanges`), so a module changed outside pi is re-read before
   * the importer's answer. Only import targets are checked: a sweep's own
   * file list (up to 5000) would churn the check's record (#4926 review F2).
   */
  announceCreatedFiles(filePaths, importTargets = []) {
    if (this.checkDestroyed())
      return;
    const at = Date.now();
    const returned = /* @__PURE__ */ new Map();
    this.sendUnheldChanges(importTargets, returned);
    const byServer = /* @__PURE__ */ new Map();
    for (const filePath of [...filePaths, ...importTargets]) {
      let stat;
      try {
        stat = nodeFs3.statSync(filePath);
      } catch {
        continue;
      }
      const key = normalizeMapKey(filePath);
      if (this.unheldStamps.get(key) === GONE_STAMP) {
        this.noteUnheldPresent(key, {
          size: stat.size,
          mtimeMs: stat.mtimeMs
        });
        returned.set(key, filePath);
        continue;
      }
      for (const server of getServersForFileWithConfig(filePath)) {
        const entries = byServer.get(server.id) ?? [];
        entries.push({ filePath, stat });
        byServer.set(server.id, entries);
      }
    }
    if (returned.size > 0)
      this.deliverReturnedPaths([...returned.values()], at);
    for (const [key, client] of this.state.clients) {
      if (!client.isAlive())
        continue;
      const entries = [...byServer].flatMap(([serverId, list]) => key.startsWith(`${serverId}:`) ? list : []);
      client.notify.announceCreated(entries);
    }
  }
  /**
   * #4532 gap 13: send Changed, now, for each of `filePaths` that no live
   * client holds open and whose bytes moved since its live servers last saw
   * them ({@link unheldBytesMoved}), before the caller's read. Each such path
   * is also noted as changed on disk under the root of every live client of
   * its servers, the record #4476 writes for a change seen on disk: a cached
   * answer whose dependency scope holds the path is refused, and a touch
   * debounced before the change pushes again, except on a client whose last
   * push of the path carried a save (#4535, see `shouldSkipNotify`).
   */
  sendUnheldChanges(filePaths, returned) {
    const changed = [];
    const at = Date.now();
    for (const filePath of filePaths) {
      let stat;
      try {
        stat = nodeFs3.statSync(filePath);
      } catch {
        continue;
      }
      const servers = getServersForFileWithConfig(filePath);
      const outcome = this.unheldBytesMoved(filePath, stat, servers);
      if (outcome === "none")
        continue;
      const key = normalizeMapKey(filePath);
      if (outcome === "returned") {
        returned.set(key, filePath);
        continue;
      }
      changed.push({ filePath, type: FILE_CHANGED });
      for (const client of this.liveClientsOf(servers, filePath))
        noteWorkspaceFilesChangedOnDisk(client.root, [key], at);
    }
    if (changed.length === 0)
      return;
    this.notifyOutOfBandFileChanges(changed);
    logLatency({
      type: "phase",
      phase: "lsp_unheld_dependency_changed",
      filePath: changed[0]?.filePath ?? "",
      durationMs: Date.now() - at,
      result: `changed:${changed.length}`,
      metadata: {
        changed: changed.length,
        paths: changed.slice(0, 5).map((change) => change.filePath)
      }
    });
  }
  /**
   * #4532 gap 13: whether `filePath`, which no live client holds open, has
   * bytes a live server of its may not have read. A server keeps the bytes of
   * a closed module it read for an importer and re-reads them only when a
   * watched-files event names the file (pyright 1.1.414, measured), so a
   * module changed outside pi left its importer's answer stale for the
   * server's life, on the first call and every call after it.
   *
   * The record ({@link unheldStamps}) is the content stamp the path had when
   * this service last brought its live servers' view up to date. An equal
   * stat is unchanged; a moved stat is read and compared by its bytes, so a
   * rewrite of the same bytes sends nothing. A path seen for the first time
   * has no record to compare, so its bytes take the client-start rule a
   * birth takes ({@link watchedTypeForOpen}, #4320): bytes written at or
   * after a live server of the path started (less the margin) may be newer
   * than the bytes that server read, and older ones are what it read. A path every
   * live client holds is skipped: the open-document sync keeps those views
   * current. One that some client reads closed is compared and sent, and a
   * holder's copy of the event is redundant, since its open document wins.
   */
  unheldBytesMoved(filePath, stat, servers) {
    const live = this.liveClientsOf(servers, filePath);
    if (live.every((client) => client.holds))
      return "none";
    const key = normalizeMapKey(filePath);
    const seen = this.unheldStamps.get(key);
    if (seen?.size === stat.size && seen.mtimeMs === stat.mtimeMs)
      return "none";
    let stamp = { size: stat.size, mtimeMs: stat.mtimeMs };
    if (stat.size <= CONTENT_HASH_MAX_BYTES) {
      try {
        stamp = stampContentBytes(nodeFs3.readFileSync(filePath), stat.mtimeMs);
      } catch (cause) {
        recordDegradationOnce({
          kind: "lsp-unheld-dependency-unreadable",
          subject: key,
          reason: `could not read a closed module to compare its bytes; a change of its stat is sent as a change: ${cause instanceof Error ? cause.message : String(cause)}`
        });
      }
    }
    const reappeared = this.noteUnheldPresent(key, stamp);
    if (reappeared)
      return "returned";
    if (seen === void 0)
      return live.some((client) => watchedTypeForOpen(stat.mtimeMs, client.launchedAt) === FILE_CREATED) ? "changed" : "none";
    return seen.sha256 === void 0 || seen.sha256 !== stamp.sha256 ? "changed" : "none";
  }
  /**
   * #4535: the live primary clients whose server registered watched-files
   * patterns: the ones pi-lens owes an event for a closed file another program
   * changed. A server that registered none watches the disk itself.
   */
  closedFileWatchers() {
    if (this.checkDestroyed())
      return [];
    const watchers = [];
    for (const [key, client] of this.state.clients) {
      if (!client.isAlive())
        continue;
      const serverId = client.serverId;
      if (isAuxiliary(getServerById(serverId)))
        continue;
      const covers = client.watchedFileMatcher?.();
      if (!covers)
        continue;
      const served = /* @__PURE__ */ new Map();
      const serves = (filePath) => {
        const name = path9.basename(filePath);
        const type = path9.extname(name).toLowerCase() || name;
        let known = served.get(type);
        if (known === void 0) {
          known = getServersForFileWithConfig(filePath).some((server) => server.id === serverId);
          served.set(type, known);
        }
        return known;
      };
      watchers.push({
        client,
        root: normalizeMapKey(client.root),
        launchedAt: this.clientRegistry.clientLaunchStartedAt.get(key) ?? 0,
        serves,
        wants: (filePath) => serves(filePath) && covers(path9.basename(filePath))
      });
    }
    return watchers;
  }
  /**
   * #4535: bring each watcher's view of the closed files under `root` up to
   * date with `files`, what a complete walk of the root just found. Every file
   * whose bytes moved since its {@link unheldStamps} record goes to its
   * watchers in one watched-files notification per client, and so does every
   * recorded file that is gone. A file seen for the first time takes the rule
   * of {@link unheldBytesMoved}. The importers of a changed file are not known,
   * so each client told of one has every answer under its root refused and
   * every document it holds pushed again on its next touch. Unchanged files
   * cost a map lookup each. Answers how many files changed.
   */
  async syncClosedFiles(root, files, watchers) {
    if (this.checkDestroyed())
      return 0;
    const at = Date.now();
    const readClosed = (file) => watchers.filter((watcher) => file.key.startsWith(`${watcher.root}/`) && watcher.wants(file.filePath) && watcher.client.isAlive() && !documentIsOpenOn(watcher.client, file.filePath));
    const sameStat = (seen, file) => seen?.size === file.size && seen.mtimeMs === file.mtimeMs;
    const present = /* @__PURE__ */ new Set();
    const toRead = [];
    for (const file of files) {
      present.add(file.key);
      const seen = this.unheldStamps.get(file.key);
      if (sameStat(seen, file) && (seen?.sha256 !== void 0 || file.size > CONTENT_HASH_MAX_BYTES))
        continue;
      if (readClosed(file).length > 0)
        toRead.push({ file, seen });
    }
    toRead.sort((a, b) => Number(a.seen === void 0) - Number(b.seen === void 0) || compareOrdinal(a.file.key, b.file.key));
    let budget = _LSPService.CLOSED_FILE_READ_BUDGET;
    const changes = [];
    const returned = [];
    await mapWithConcurrency(toRead, _LSPService.CLOSED_FILE_READS, async ({ file, seen }) => {
      let stamp = { size: file.size, mtimeMs: file.mtimeMs };
      if (file.size <= CONTENT_HASH_MAX_BYTES && file.size <= budget) {
        budget -= file.size;
        try {
          const bytes = await fs4.readFile(file.filePath);
          const after = await fs4.stat(file.filePath);
          if (after.size === file.size && after.mtimeMs === file.mtimeMs)
            stamp = stampContentBytes(bytes, file.mtimeMs);
        } catch (cause) {
          if (!isGone(file.filePath))
            recordDegradationOnce({
              kind: "lsp-unheld-dependency-unreadable",
              subject: root,
              reason: `could not read a closed file to compare its bytes; a change of its stat is sent as a change: ${cause instanceof Error ? cause.message : String(cause)}`
            });
        }
      }
      if (this.unheldStamps.get(file.key) !== seen)
        return;
      if (this.noteUnheldPresent(file.key, stamp)) {
        returned.push(file.filePath);
        return;
      }
      const moved = seen === void 0 ? readClosed(file).some((watcher) => watchedTypeForOpen(file.mtimeMs, watcher.launchedAt) === FILE_CREATED) : !sameStat(seen, file) && (seen.sha256 === void 0 || seen.sha256 !== stamp.sha256);
      if (moved)
        changes.push({
          file,
          type: FILE_CHANGED,
          born: seen === void 0
        });
    });
    for (const key of this.unheldStamps.keys()) {
      if (!key.startsWith(`${root}/`) || present.has(key))
        continue;
      if (this.unheldStamps.get(key) === GONE_STAMP)
        continue;
      const file = { filePath: key, key, size: 0, mtimeMs: 0 };
      if (readClosed(file).length === 0 || !isGone(key))
        continue;
      this.stampGone(key);
      changes.push({
        file,
        type: FILE_DELETED,
        born: false
      });
    }
    if (returned.length > 0)
      this.deliverReturnedPaths(returned, at);
    if (changes.length === 0 || this.checkDestroyed())
      return returned.length;
    const told = /* @__PURE__ */ new Map();
    for (const change of changes)
      for (const watcher of readClosed(change.file)) {
        const list = told.get(watcher) ?? [];
        list.push(change);
        told.set(watcher, list);
      }
    for (const [{ client }, list] of told) {
      noteWorkspaceFileCreated(client.serverId, client.root, [client.root], at);
      if (client.resendRecheck === "silent")
        for (const { file, type } of list)
          noteWorkspaceFileCreated(client.serverId, client.root, [file.key], Date.now() + (type === FILE_DELETED ? 1 : 0));
      for (const { file, type } of list)
        client.notify.watchedFileChange(file.filePath, type);
      client.notify.flushWatched?.();
      const created = list.flatMap(({ file, born }) => {
        if (!born)
          return [];
        const stat = nodeFs3.statSync(file.filePath, { throwIfNoEntry: false });
        return stat ? [{ filePath: file.filePath, stat }] : [];
      });
      if (created.length > 0)
        client.notify.announceCreated(created);
    }
    logLatency({
      type: "phase",
      phase: "lsp_unheld_dependency_changed",
      filePath: changes[0]?.file.filePath ?? root,
      durationMs: Date.now() - at,
      result: `changed:${changes.length}`,
      metadata: {
        root,
        changed: changes.length,
        deleted: changes.filter(({ type }) => type === FILE_DELETED).length,
        paths: changes.slice(0, 5).map(({ file }) => file.filePath)
      }
    });
    return changes.length + returned.length;
  }
  /**
   * The live clients of `servers`, each with its root, the launch epoch from
   * which that server could read a project file, and whether it holds
   * `filePath` open.
   */
  liveClientsOf(servers, filePath) {
    const live = [];
    for (const [key, client] of this.state.clients) {
      if (!client.isAlive())
        continue;
      if (!servers.some((server) => key.startsWith(`${server.id}:`)))
        continue;
      live.push({
        root: client.root,
        launchedAt: this.clientRegistry.clientLaunchStartedAt.get(key) ?? 0,
        holds: documentIsOpenOn(client, filePath)
      });
    }
    return live;
  }
  /**
   * #4493 r2: push the disk bytes of `filePaths` to the PRIMARY servers that
   * already hold them, and to no auxiliary. A HEAD move's resync runs this
   * first: the primary's view is the one the next read or edit's dispatch
   * reads, and an auxiliary's #1714 pacing barrier, waiting out a scanner
   * still busy with earlier changes, held the primary's later didChanges back
   * past the hook bound when every server went per file (review r1 F1).
   * Primaries are not gated, so this costs one write per document. The
   * auxiliaries, the importers and the drift records are left to
   * {@link resyncGitChangedFiles}, which the caller runs after this. Never
   * spawns: a server not holding the document is excluded.
   *
   * #4528 r1 F1: each client that took a send then answers one request (its
   * liveness probe, waited up to `drainMs`). The writes resolve once the
   * bytes are in the pipe, not once the server read them; a server still
   * working through earlier changes kept publishing checks computed against
   * a dependency's old bytes, and a check read right after the sends took
   * one. A reply proves every send before it was processed
   * (for a server whose replies are `threaded` it proves only liveness).
   * `drained` requires measured single-task ordering and a successful probe;
   * threaded/unmeasured servers and timeouts are undrained.
   *
   * #4782: a server may check a document as soon as it reads its change, so a
   * dependent sent before its rewritten dependency is checked against the
   * dependency's old bytes, and its re-check after the dependency arrives is
   * the server's own timer, which can answer after the drain reply. No answer
   * carries the dependency's version, so no read can tell. A client whose
   * server `rechecks` unchanged bytes is therefore sent each document again,
   * after the last one it was sent, before the drain: the server's latest check
   * of each follows every change of this pass, and the re-send's version bump
   * lets a versioned server's older answer be dropped as superseded. The
   * re-send clears the path's stored answer, so the dispatch read waits for
   * the answer to it; the drain below runs only for `single-task-ordered`
   * clients, and no row declared `rechecks` is one. Both sends carry the stamp
   * taken before the read (#3481): a parallel tool's newer read of the same
   * path, sent in between, makes the queue drop this pass's older bytes.
   */
  async resyncHeldPrimaries(filePaths, drainMs) {
    let sent = 0;
    const sentTo = /* @__PURE__ */ new Map();
    for (const filePath of filePaths) {
      if (this.checkDestroyed())
        break;
      const servers = getServersForFileWithConfig(filePath);
      const exclude = await this.serverIdsNotHoldingDocument(filePath);
      for (const server of servers)
        if (isAuxiliary(server))
          exclude.add(server.id);
      if (servers.every((server) => exclude.has(server.id)))
        continue;
      const readStamp = performance.now();
      let content;
      try {
        content = await fs4.readFile(filePath, "utf8");
      } catch {
        continue;
      }
      await this.touchFile(filePath, content, {
        diagnostics: "none",
        source: "head_move_primary",
        // #4535 F2: disk bytes that changed outside pi-lens are a save;
        // clangd and Pyrefly re-check a dependent only on didSave.
        saved: true,
        clientScope: "all",
        excludeServerIds: exclude,
        readStamp
      });
      sent += 1;
      for (const server of servers) {
        if (exclude.has(server.id))
          continue;
        const root = await this.clientRegistry.resolveServerRoot(server, filePath);
        const key = root ? `${server.id}:${normalizeMapKey(root)}` : void 0;
        const client = key ? this.state.clients.get(key) : void 0;
        if (key && client) {
          const traits = serverTraits(server);
          const documents = sentTo.get(key)?.documents ?? [];
          documents.push({ filePath, content, readStamp });
          sentTo.set(key, {
            client,
            ordered: traits.replyOrdering === "single-task-ordered",
            rechecks: traits.resendRecheck === "rechecks",
            documents
          });
        }
      }
    }
    if (sentTo.size === 0)
      return { sent, drained: true };
    await Promise.all([...sentTo.values()].flatMap(({ client, rechecks, documents }) => (rechecks ? documents : []).slice(0, -1).map(({ filePath, content, readStamp }) => client.notify.open(filePath, content, lspLanguageIdForFile(filePath), void 0, void 0, void 0, readStamp))));
    const answers = await Promise.all([...sentTo.values()].map(async ({ client, ordered }) => {
      if (!ordered)
        return false;
      try {
        return await client.pingLiveness?.(drainMs) ?? true;
      } catch {
        return false;
      }
    }));
    return { sent, drained: answers.every(Boolean) };
  }
  /**
   * Re-sync the open views affected by one recovered Git tree change. The
   * recovery seam already owns the changed-path set, so this deliberately
   * reads only the cached reverse-import index and never runs another diff.
   *
   * #3828 r3: `saved` makes the push of each changed path a save (the caller
   * wrote it); the importers added here are never saves. The answer names
   * what this pass did to each changed path, keyed as given: `unheld` when no
   * live client holds it, `deferred` when the pass did not reach it (it stays
   * queued, with its save), else the pass's own disposition.
   */
  async resyncGitChangedFiles(changedPaths, options = {}) {
    const dispositions = /* @__PURE__ */ new Map();
    if (this.checkDestroyed() || changedPaths.length === 0) {
      return dispositions;
    }
    const targets = /* @__PURE__ */ new Set();
    const changed = /* @__PURE__ */ new Map();
    const indexes = /* @__PURE__ */ new Map();
    for (const changedPath of changedPaths) {
      const resolved = path9.resolve(changedPath);
      for (const server of this.serversWithLiveReaderRoots(resolved)) {
        const root = await this.clientRegistry.resolveServerRoot(server, resolved);
        if (!root)
          continue;
        const rootKey = normalizeMapKey(root);
        let index = indexes.get(rootKey);
        if (index === void 0) {
          index = loadReverseDependencyIndexFromSnapshot({ cwd: root });
          indexes.set(rootKey, index);
        }
        for (const importer of index ? getReverseDepsFromIndex(index, resolved) : []) {
          targets.add(importer);
        }
      }
      targets.add(resolved);
      changed.set(changedPath, resolved);
    }
    const openTargets = [...targets].filter((filePath) => this.hasLiveClientHoldingDocument(filePath));
    const written = new Set(changed.values());
    this.documentDrift.enqueueResync(openTargets.filter((filePath) => !written.has(filePath)));
    this.documentDrift.enqueueResync(openTargets.filter((filePath) => written.has(filePath)), { saved: options.saved === true });
    let pass;
    let passes = 0;
    const reached = /* @__PURE__ */ new Map();
    const waiting = (filePath) => {
      const disposition = reached.get(normalizeMapKey(filePath));
      return disposition === void 0 || disposition === "deferred";
    };
    for (let n = 0; n < Math.max(1, options.maxPasses ?? 1); n++) {
      pass = await this.sweepDocumentDrift({ force: true });
      passes += 1;
      for (const [key, disposition] of pass?.queued ?? [])
        reached.set(key, disposition);
      if (!pass || !openTargets.some(waiting))
        break;
    }
    logLatency({
      type: "phase",
      phase: "lsp_external_change_resync",
      filePath: changedPaths[0] ?? "",
      durationMs: 0,
      metadata: {
        changedCount: changedPaths.length,
        enqueued: openTargets.length,
        deferred: pass?.deferred ?? this.documentDrift.pendingResyncCount,
        // #4493 r2 F3: the forced passes this call ran (it stops once no
        // queued target is waiting).
        passes
      }
    });
    for (const [changedPath, resolved] of changed) {
      dispositions.set(changedPath, openTargets.includes(resolved) ? reached.get(normalizeMapKey(resolved)) ?? "deferred" : "unheld");
    }
    return dispositions;
  }
  /**
   * #1783: disk-drift backstop. Stat one batch of the documents a language
   * server currently holds, and re-push any whose bytes on disk no longer
   * match what the server was last given.
   *
   * Why this exists: an edit made outside the tracked write/edit path (a
   * bash-tool bulk edit) sends no `didChange`, so the server keeps publishing
   * pre-edit diagnostics with nothing to correct it. The resync-on-read path
   * only fires for a file the session reads again; a file that is edited and
   * never re-read stayed stale for the life of the server.
   *
   * Hot-path contract: callers fire this WITHOUT awaiting it. It is
   * rate-limited to one pass per drift-check interval (10s default),
   * stats at most 64 documents per pass, reads only the ones whose stat
   * already diverged, and issues at most 4 resyncs per pass serially. So the
   * steady-state cost on the touch path is zero, and the worst-case cost of a
   * pass is 64 stats plus up to 4 reads, off the caller's critical path.
   *
   * Never spawns: a document with no live client already holding it open has
   * no stale view to correct, so its record is dropped instead of resynced.
   */
  async sweepDocumentDrift(options = {}) {
    if (this.checkDestroyed())
      return void 0;
    return this.documentDrift.sweep({
      resync: async (filePath, content, _driftAgeMs, readStamp, saved) => {
        if (exceedsLspSyncLimits(content).tooLarge)
          return false;
        await this.touchFile(filePath, content, {
          diagnostics: "none",
          source: "drift_resync",
          clientScope: "all",
          excludeServerIds: await this.serverIdsNotHoldingDocument(filePath),
          readStamp,
          // #3828 r3: a target its caller queued as a save; #4535: every
          // changed file the stat backstop heals.
          saved: saved === true
        });
        return this.documentDrift.peek(filePath)?.fingerprint === fingerprintDocumentContent(content) || this.everyHolderHas(filePath, this.hashContent(content), saved === true);
      },
      // #4503: the tracker's own `holdsDocument` answers this same question
      // (wired once, where the tracker is built), so the pass does not repeat
      // the wiring here.
      onChangedOnDisk: (filePaths) => this.publishDriftHeartbeat(filePaths),
      onDrift: (event) => {
        if (event.disposition === "unchanged" || event.disposition === "vanished" || event.disposition === "unheld") {
          return;
        }
        incrementDegradationCount({
          kind: "lsp-document-drift",
          subject: event.filePath,
          reason: event.disposition === "deferred" ? `disk drift deferred by resync pacing after ${event.driftAgeMs}ms` : event.disposition === "failed" ? `resync FAILED after ${event.driftAgeMs}ms of untracked disk drift; view still stale (${event.syncedSize}->${event.diskSize} bytes)` : `resynced after ${event.driftAgeMs}ms of untracked disk drift (${event.syncedSize}->${event.diskSize} bytes)`
        });
        logLatency({
          type: "phase",
          phase: "lsp_document_drift",
          filePath: event.filePath,
          // An AGE (now minus the document's last sync), not a span (#5379).
          ageMs: event.driftAgeMs,
          metadata: {
            disposition: event.disposition,
            driftAgeMs: event.driftAgeMs,
            syncedSize: event.syncedSize,
            diskSize: event.diskSize
          }
        });
      }
    }, options);
  }
  /**
   * #4535 D5: the drift heartbeat's publish. A pass found these held
   * documents changed on disk and resynced them, a change pi-lens did not
   * author, so it goes out as one `drift-heartbeat` change per root of the
   * live clients holding it. The LSP consumer is not delivered this origin
   * (the pass IS the resync); the diagnostics cache is, and refuses the
   * entries scanned before the publish whose dependency scope holds a
   * changed path.
   *
   * The subscribers module is imported lazily: a static edge would close the
   * cycle `lsp/index -> disk-change-subscribers -> lsp/capabilities ->
   * lsp/index`. Registering here keeps one registration path
   * (`ensureDiskChangeSubscribers`) for the pi host and the MCP host alike,
   * and a pass that runs before any other detector still reaches the cache.
   * No runtime: the service holds none, so the publish allocates no sequence.
   *
   * The pass awaits this, so a caller that awaits the sweep before it reads
   * (the MCP route's forced full pass) reads a cache that already refused the
   * stale entries. It never rejects: a publish that fails costs the cache its
   * refusal, never the pass its result (a HEAD move's drift answer awaits the
   * same pass), and is recorded once.
   */
  async publishDriftHeartbeat(filePaths) {
    const byRoot = /* @__PURE__ */ new Map();
    for (const filePath of filePaths) {
      for (const client of this.state.clients.values()) {
        if (!client.isAlive() || !documentIsOpenOn(client, filePath))
          continue;
        const paths = byRoot.get(client.root) ?? /* @__PURE__ */ new Set();
        paths.add(filePath);
        byRoot.set(client.root, paths);
      }
    }
    try {
      const { ensureDiskChangeSubscribers } = await import("./chunk-REUYOLZ2.js");
      ensureDiskChangeSubscribers();
      for (const [root, paths] of byRoot)
        await publishDiskChangeChunked({
          root,
          origin: "drift-heartbeat",
          kind: "observed",
          paths: [...paths]
        });
    } catch (cause) {
      recordDegradationOnce({
        kind: "disk-change-heartbeat-publish-failed",
        subject: "drift-heartbeat",
        reason: `a drift pass found ${filePaths.length} document(s) changed on disk and could not publish them, so the diagnostics cache was not told: ${cause instanceof Error ? cause.message : String(cause)}`
      });
    }
  }
  /** #1783: tracked drift-record count. Test seam for the reset conformance. */
  _driftTrackedCountForTests() {
    return this.documentDrift.size;
  }
  /**
   * #1783: does any LIVE client already hold this document open? A record for
   * a document no server holds is dropped rather than resynced, so the drift
   * backstop can never spawn a server just to correct a view nobody has.
   */
  hasLiveClientHoldingDocument(filePath) {
    return this.liveHolders(filePath).length > 0;
  }
  liveHolders(filePath) {
    return [...this.state.clients.values()].filter((client) => client.isAlive() && documentIsOpenOn(client, filePath));
  }
  /** #6582: does every live client that holds the document end on this text,
   *  with no other send on its way, and with the save if the caller asked for
   *  one and the server takes saves? */
  everyHolderHas(filePath, contentHash2, saved) {
    const holders = this.liveHolders(filePath);
    return holders.length > 0 && holders.every((client) => client.getSentContent?.(filePath)?.hash === contentHash2 && client.hasNotifyInFlight?.(filePath) === false && (!saved || client.getSaveOptions?.() === void 0 || lastPushSavedOn(client, filePath)));
  }
  /**
   * #1783: server ids for this file whose client is NOT currently holding the
   * document open — the exclusion set the drift resync passes to
   * `clientScope:"all"`.
   *
   * This is what keeps "resync every server that holds it" and "never spawn"
   * compatible. `getClientsForFile` filters by this set BEFORE
   * `ensureClientForServer`, so an excluded server is never reached, and every
   * remaining server already has a live client that returns from the cache.
   * Without it, `clientScope:"all"` would spawn the file's other servers, and
   * `clientScope:"primary"` would leave an auxiliary's view stale while the
   * record claimed the file was back in sync.
   */
  async serverIdsNotHoldingDocument(filePath) {
    const exclude = /* @__PURE__ */ new Set();
    for (const server of this.serversWithLiveReaderRoots(filePath)) {
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      const existing = root ? this.state.clients.get(`${server.id}:${normalizeMapKey(root)}`) : void 0;
      if (existing?.isAlive() && documentIsOpenOn(existing, filePath))
        continue;
      exclude.add(server.id);
    }
    return exclude;
  }
  /**
   * #1783: stamp the drift record only when this touch reached EVERY server
   * that currently holds the document, and every one of those writes landed.
   *
   * `at` is the touch's START time, not the moment the write landed. The write
   * can take up to the notify budget, and an untracked edit inside that window
   * would otherwise be stamped as already-synchronized and become invisible
   * (the mtime half of the key compares against this timestamp). Starting the
   * clock at the touch — within a millisecond or two of the caller's read —
   * narrows that blind window to the caller's own read-to-touch gap.
   */
  recordFullyCoveredSync(filePath, content, targeted, allWritesLanded, at, contentFingerprint) {
    if (!allWritesLanded || targeted.length === 0)
      return;
    const targetedClients = new Set(targeted.map((entry) => entry.client));
    for (const client of this.state.clients.values()) {
      if (targetedClients.has(client))
        continue;
      if (!client.isAlive())
        continue;
      if (documentIsOpenOn(client, filePath))
        return;
    }
    this.documentDrift.recordSynced(filePath, content, at, contentFingerprint?.() ?? fingerprintDocumentContent(content));
  }
  /**
   * Open a file in LSP (sends textDocument/didOpen). Text the server already
   * holds is not sent again (#6582), unless another file changed after it or
   * `resendUnchanged` asks for it to make the server check again.
   */
  async openFile(filePath, content, options) {
    if (this.checkDestroyed())
      return;
    const startedAt = Date.now();
    await this.withClientForFileUse(filePath, void 0, options?.spawnBudgetMs, async (spawned) => {
      const languageId = lspLanguageIdForFile(filePath);
      const sent = await spawned.client.notify.open(filePath, content, languageId, options?.preserveDiagnostics, void 0, void 0, void 0, this.hashContent(content), (sentAtMs) => options?.resendUnchanged !== true && this.heldSendStands(spawned.client, filePath, sentAtMs) && // The caller reads the stored answer next and waits for no
      // re-check, so an answer another file's change may renew
      // does not stand.
      this.otherFileSavedAt(spawned.client, filePath) < sentAtMs && !this.otherTextChangedSince(spawned.client, filePath, sentAtMs));
      this.recordFullyCoveredSync(filePath, content, [spawned], sent !== false, startedAt);
    });
  }
  /**
   * Update file content (sends textDocument/didChange)
   */
  async updateFile(filePath, content) {
    if (this.checkDestroyed())
      return;
    await this.withClientForFileUse(filePath, void 0, void 0, (spawned) => spawned.client.notify.change(filePath, content));
  }
  /**
   * Touch a file like OpenCode's LSP flow: ensure document is open/synced,
   * and optionally collect diagnostics with explicit scope.
   */
  async touchFile(filePath, content, options = {}) {
    if (this.checkDestroyed()) {
      const destroyedDiagnosticsMode = options.collectDiagnostics ? options.diagnostics ?? "document" : options.diagnostics ?? "none";
      logLatency({
        type: "phase",
        phase: "lsp_touch_file",
        filePath: normalizeMapKey(filePath),
        durationMs: 0,
        metadata: {
          serverCountAttempted: 0,
          serverCountReady: 0,
          clientScope: options.clientScope ?? (destroyedDiagnosticsMode === "full" ? "all" : "primary"),
          diagnosticsMode: destroyedDiagnosticsMode,
          source: options.source ?? "unknown",
          failureKind: "destroyed"
        }
      });
      return;
    }
    const contentHash2 = this.hashContent(content);
    const normalizedPath = normalizeMapKey(filePath);
    let returnedClients;
    if (this.takeReturned(filePath) === "returned") {
      returnedClients = this.deliverReturnedPaths([filePath]);
    }
    if (typeof content === "string" && !returnedClients) {
      void this.announceToSiblings(filePath, content, contentHash2).catch((cause) => {
        incrementDegradationCount({
          kind: "lsp-sibling-announcement",
          subject: normalizeMapKey(filePath),
          reason: `sibling notification failed: ${String(cause)}`
        });
      });
    } else if (returnedClients) {
      this.siblingAnnouncementHashes.set(normalizedPath, contentHash2);
    }
    const startedAt = Date.now();
    const touchAbortSignal = getAmbientAbortSignal();
    let fingerprintMemo;
    const contentFingerprint = () => fingerprintMemo ??= fingerprintDocumentContent(content);
    const hookDeadlineAt = options.hook !== void 0 && Object.hasOwn(HOOK_WALL_BUDGET_MS, options.hook) ? startedAt + HOOK_WALL_BUDGET_MS[options.hook] : void 0;
    const syncDeadlineAt = options.replyDeadlineAt === void 0 ? hookDeadlineAt : Math.min(options.replyDeadlineAt, hookDeadlineAt ?? Infinity);
    const outsideRoot = await this.findOutsideProjectRoot(filePath);
    if (outsideRoot) {
      this.recordOutsideRootDecline(filePath, outsideRoot, "touchFile");
      return { diags: [], skipReason: "outside-project-root" };
    }
    void this.sweepDocumentDrift().catch(() => {
    });
    const diagnosticsMode = options.collectDiagnostics ? options.diagnostics ?? "document" : options.diagnostics ?? "none";
    const source = options.source ?? "unknown";
    const clientScope = options.clientScope ?? (diagnosticsMode === "full" ? "all" : "primary");
    const useAllClients = clientScope === "all";
    const resolvedPrimaryRoots = /* @__PURE__ */ new Map();
    const attemptedAuxiliaryRoots = /* @__PURE__ */ new Map();
    const waitSkipReasons = /* @__PURE__ */ new Set();
    const trustRefusedServerIds = /* @__PURE__ */ new Set();
    const coldAuxiliaryServerIds = /* @__PURE__ */ new Set();
    const clientsInheritedByTouch = new Set(this.state.clients.values());
    const noteColdAuxiliary = (serverId, outcome) => {
      if (outcome === "cold-spawn" || outcome === "cold-spawn-joined") {
        coldAuxiliaryServerIds.add(serverId);
      }
    };
    const spawnedByThisTouchServerIds = /* @__PURE__ */ new Set();
    const joinedSpawnServerIds = /* @__PURE__ */ new Set();
    const noteAcquisitionOutcome = (serverId, outcome) => {
      if (outcome === "cold-spawn")
        spawnedByThisTouchServerIds.add(serverId);
      else if (outcome === "cold-spawn-joined")
        joinedSpawnServerIds.add(serverId);
    };
    let spawned;
    let serverCountAttempted;
    if (useAllClients) {
      const result = await this.getClientsForFile(filePath, options.excludeServerIds, resolvedPrimaryRoots, attemptedAuxiliaryRoots, diagnosticsMode === "none", trustRefusedServerIds);
      spawned = result.clients;
      serverCountAttempted = result.serverCountAttempted;
    } else if (clientScope === "with-auxiliary") {
      const auxStartedAt = Date.now();
      const [entry, aux] = await Promise.all([
        this.getClientForFile(filePath, options.maxClientWaitMs, void 0, resolvedPrimaryRoots, waitSkipReasons, trustRefusedServerIds, noteAcquisitionOutcome),
        this.getAuxiliaryClientsForFile(filePath, new Set(options.auxiliaryServerIds ?? []), noteColdAuxiliary, options.maxClientWaitMs, void 0, options.hook)
      ]);
      const auxDurationMs = Date.now() - auxStartedAt;
      if (options.auxiliaryServerIds && options.auxiliaryServerIds.length > 0) {
        logLatency({
          type: "phase",
          phase: "auxiliary_readiness",
          filePath: normalizedPath,
          durationMs: auxDurationMs,
          metadata: {
            serverIds: aux.map((s) => s.info.id),
            attemptedCount: options.auxiliaryServerIds.length,
            readyCount: aux.length,
            coldServerIds: [...coldAuxiliaryServerIds],
            source
          }
        });
      }
      spawned = entry ? [entry, ...aux] : aux;
      serverCountAttempted = spawned.length;
    } else {
      const entry = await this.getClientForFile(filePath, options.maxClientWaitMs, void 0, resolvedPrimaryRoots, waitSkipReasons, trustRefusedServerIds, noteAcquisitionOutcome);
      spawned = entry ? [entry] : [];
      serverCountAttempted = spawned.length > 0 ? 1 : getServersForFileWithConfig(filePath).length > 0 ? 1 : 0;
    }
    if (spawned.length === 0) {
      this.markInFlightPrimaries(filePath, resolvedPrimaryRoots, spawned, startedAt, options);
      const failureKind = this.isSpawnInFlight(filePath, resolvedPrimaryRoots) ? "spawn_in_flight_budget_elapsed" : "no_clients_none_spawning";
      const unanswered2 = diagnosticsMode === "none" ? void 0 : unansweredPrimaries(spawned, resolvedPrimaryRoots, filePath, trustRefusedServerIds);
      const disabledPrimaryServerIds = unanswered2?.disabledServerIds ?? [];
      logLatency({
        type: "phase",
        phase: "lsp_touch_file",
        filePath: normalizedPath,
        durationMs: Date.now() - startedAt,
        metadata: {
          serverCountAttempted,
          serverCountReady: 0,
          clientScope,
          diagnosticsMode,
          source,
          maxClientWaitMs: options.maxClientWaitMs,
          failureKind,
          ...waitSkipReasons.size > 0 ? { reason: [...waitSkipReasons][0] } : {},
          ...disabledPrimaryServerIds.length > 0 && {
            disabledPrimaryServerIds
          },
          // #3873 O9: part of the touch's one row, so no extra record per touch.
          candidates: this.describeTouchCandidates(filePath, resolvedPrimaryRoots, attemptedAuxiliaryRoots)
        }
      });
      if (unanswered2 !== void 0 && (disabledPrimaryServerIds.length > 0 || trustRefusedServerIds.size > 0 || options.nameUnansweredPrimaries === true && unanswered2.serverIds.length > 0)) {
        return {
          diags: [],
          ...resolveTouchVerdict({
            unavailablePrimaryServerIds: unanswered2.serverIds,
            disabledPrimaryServerIds,
            primaryUnavailableCause: unanswered2.cause,
            primaryNotifyWriteTimedOutServerIds: [],
            diagnosticsTimedOut: false,
            diagnosticsUnansweredServerIds: []
          })
        };
      }
      return;
    }
    const unanswered = unansweredPrimaries(spawned, resolvedPrimaryRoots, filePath, trustRefusedServerIds);
    const unavailablePrimaryServerIds = unanswered.serverIds;
    const leaseKeys = await this.clientRegistry.acquireClientLeases(spawned, filePath);
    if (!leaseKeys) {
      if (this.checkDestroyed()) {
        const primaryServerIds = spawned.filter((entry) => !isAuxiliary(entry.info)).map((entry) => entry.info.id);
        return {
          diags: [],
          inconclusive: true,
          ...primaryServerIds.length > 0 && {
            inconclusiveServerIds: primaryServerIds
          },
          inconclusiveReason: "diagnostics-wait"
        };
      }
      return this.touchFile(filePath, content, options);
    }
    try {
      if (this.shouldSkipTouch(filePath, contentHash2, diagnosticsMode !== "none", spawned)) {
        const savedServerIds2 = spawned.flatMap((entry) => this.saveDebouncedPush(filePath, entry, options.saved === true, contentHash2) ?? []);
        logLatency({
          type: "phase",
          phase: "lsp_touch_file",
          filePath: normalizedPath,
          durationMs: Date.now() - startedAt,
          metadata: {
            serverCountReady: spawned.length,
            // #6172: name the servers this touch waited on, as the
            // `lsp_diagnostics_timeout` row does, so per-server touch
            // latency is readable from the field log.
            serverIds: spawned.map((e) => e.info.id),
            clientScope,
            diagnosticsMode,
            source,
            failureKind: "success",
            skipped: true,
            reason: "debounced_unchanged_content",
            ...savedServerIds2.length > 0 && { savedServerIds: savedServerIds2 }
          }
        });
        return { diags: [] };
      }
      const languageId = lspLanguageIdForFile(filePath);
      const silent = options.silent ?? false;
      const sendDecidedAt = Date.now();
      const wantsResend = (entry) => options.resendUnchanged === true && serverTraits(entry.info).resendRecheck === "rechecks";
      const sendsUnderWay = new Set(spawned.map((entry) => entry.client).filter((client) => client.hasNotifyInFlight?.(filePath) === true));
      const notifySkippedServerIds = new Set(spawned.filter((entry) => !wantsResend(entry) && this.shouldSkipNotify(filePath, contentHash2, entry.info.id, entry.client)).map((entry) => entry.info.id));
      const notifySkipped = spawned.length > 0 && notifySkippedServerIds.size === spawned.length;
      const lastSaveAt = (entry) => notifySkippedServerIds.has(entry.info.id) ? this.otherFileSavedAt(entry.client, filePath) : 0;
      const savedServerIds = spawned.flatMap((entry) => notifySkippedServerIds.has(entry.info.id) ? this.saveDebouncedPush(filePath, entry, options.saved === true, contentHash2) ?? [] : []);
      const readPathVersion = (client) => client.getDiagnosticsVersionForPath?.(filePath);
      const diagnosticBaselines = new Map(spawned.map((entry) => [entry.client, readPathVersion(entry.client)]));
      const auxAnswerBacklog = (serverId) => {
        const entry = spawned.find((e) => e.info.id === serverId);
        return entry && isAuxiliary(entry.info) ? entry.client.getAnswerBacklogForPath?.(filePath) : void 0;
      };
      const auxOwedAtEntry = new Map(spawned.map((entry) => [
        entry.info.id,
        auxAnswerBacklog(entry.info.id)?.owedSends
      ]));
      const auxEarlierSendMayAnswer = (serverId) => auxAnswerBacklog(serverId)?.unattributed === true;
      const auxOwedSends = (serverId) => auxOwedAtEntry.get(serverId);
      const touchContentHash = contentHash2;
      const bindingMatchesTouchContent = (binding2) => binding2?.contentHash === touchContentHash;
      const carriedAuxiliary = options.collectDiagnostics ? spawned.flatMap((entry) => {
        if (!isAuxiliary(entry.info))
          return [];
        const binding2 = entry.client.getDiagnosticBinding?.(filePath);
        if (!bindingMatchesTouchContent(binding2))
          return [];
        const diags = entry.client.getDiagnostics(filePath);
        return diags.length > 0 ? [{ serverId: entry.info.id, diags, binding: binding2 }] : [];
      }) : [];
      const auxPublishedThisContent = new Set(spawned.flatMap((entry) => isAuxiliary(entry.info) && bindingMatchesTouchContent(entry.client.getDiagnosticBinding?.(filePath)) ? [entry.info.id] : []));
      const spawnedByServerId = new Map(spawned.map((entry) => [entry.info.id, entry]));
      const storedAuxAnswer = (serverId) => {
        const entry = spawnedByServerId.get(serverId);
        if (!entry || !notifySkippedServerIds.has(serverId))
          return void 0;
        const backlog = auxAnswerBacklog(serverId);
        const sent = entry.client.getSentContent?.(filePath);
        return {
          sentContentHash: sent?.hash,
          contentHash: contentHash2,
          currentAnswer: backlog?.currentAnswer === true,
          owedSends: backlog?.owedSends,
          rulesModifiedAt: entry.info.rulesModifiedAt?.(entry.client.root, entry.client.initialization),
          serverStartedAt: sent?.clientStartedAtMs
        };
      };
      const auxCoversThisContent = (serverId) => {
        const entry = spawnedByServerId.get(serverId);
        if (!entry || !isAuxiliary(entry.info))
          return false;
        return auxPublishedThisContent.has(serverId) || bindingMatchesTouchContent(entry.client.getDiagnosticBinding?.(filePath)) || auxiliaryPublicationEvidence({
          bindingMatchesContent: false,
          baseline: void 0,
          currentPathVersion: void 0,
          stored: storedAuxAnswer(serverId)
        });
      };
      const auxPublishedCount = (client, published) => published ? client.getDiagnostics?.(filePath)?.length ?? 0 : 0;
      const notifyWriteTimedOutServerIds = [];
      const notifyDeferredServerIds = [];
      const supersededServerIds = [];
      if (!notifySkipped) {
        const budget = notifyWriteBudgetMs();
        const queueWaitMs = options.maxClientWaitMs !== void 0 ? Math.min(budget, Math.max(0, primaryServerWaitFloorMs(filePath, options.maxClientWaitMs) - (Date.now() - startedAt))) : budget;
        await Promise.all(spawned.map(async (entry) => {
          if (notifySkippedServerIds.has(entry.info.id))
            return;
          const clientKey = await this.demonstratedReadyKeyFor(entry.info, filePath);
          const write = await this.notifyPacer.write({
            key: clientKey,
            entry,
            filePath,
            queueWaitMs,
            budgetMs: budget,
            context: { source, clientScope }
          }, () => entry.client.notify.open(
            filePath,
            content,
            languageId,
            void 0,
            silent,
            options.saved === true,
            options.readStamp,
            // #2066: the #1095 fingerprint `touchFile` already computed for
            // these exact bytes (`contentHash` above). Without it the send
            // walks the document again for the same sha256.
            contentHash2,
            // #6508: a drift sweep or another touch may land the same
            // bytes first; its send stands unless a file was created since
            // or the caller wants these bytes sent again.
            // #6582: so does a send this touch found under way. An older
            // one stands for the drift pass alone: it wants the server to
            // hold the disk's bytes, not an answer of its own.
            (sentAtMs) => !wantsResend(entry) && (sentAtMs >= sendDecidedAt || sendsUnderWay.has(entry.client) || source === "drift_resync") && this.heldSendStands(entry.client, filePath, sentAtMs),
            ...returnedClients?.has(entry.client) ? [true] : []
          ).then((sent) => sent !== false));
          if (write.outcome === "deferred") {
            notifyDeferredServerIds.push(entry.info.id);
            return;
          }
          if (write.outcome === "landed") {
            this.markTouched(filePath, entry.info.id, entry.client);
            if (options.saved === true && entry.client.getSaveOptions?.() !== void 0)
              this.noteSavedChange(filePath, entry.client);
          } else if (write.outcome === "superseded") {
            supersededServerIds.push(entry.info.id);
          } else {
            notifyWriteTimedOutServerIds.push(entry.info.id);
          }
        }));
        this.recordFullyCoveredSync(filePath, content, spawned, notifyWriteTimedOutServerIds.length === 0 && notifyDeferredServerIds.length === 0 && supersededServerIds.length === 0, startedAt, contentFingerprint);
        if (notifyWriteTimedOutServerIds.length > 0) {
          logLatency({
            type: "phase",
            phase: "lsp_notify_timeout",
            filePath: normalizedPath,
            durationMs: Date.now() - startedAt,
            metadata: {
              source,
              clientScope,
              serverCount: spawned.length,
              timedOutServerIds: notifyWriteTimedOutServerIds
            }
          });
        }
      }
      const notifyWriteTimedOut = notifyWriteTimedOutServerIds.length > 0;
      const primaryEntries = spawned.filter((entry) => !isAuxiliary(entry.info));
      const primaryServerIds = new Set(primaryEntries.map((e) => e.info.id));
      const primaryNotifyWriteTimedOutServerIds = notifyWriteTimedOutServerIds.filter((id) => primaryServerIds.has(id));
      const primaryNotifyWriteTimedOut = primaryNotifyWriteTimedOutServerIds.length > 0;
      const deferredResyncServerIds = new Set(notifyDeferredServerIds);
      let diagnosticsTimedOut = false;
      let diagnosticsUnansweredServerIds = [];
      let diagnosticsUnansweredPrimaryServerIds = [];
      let missedWaitPrimaryIds = [];
      const loadingExpiredServerIds = /* @__PURE__ */ new Set();
      const loadFailedExpiredServerIds = /* @__PURE__ */ new Set();
      let loadFailureDetail;
      const retractPrimaryTimeoutAttribution = () => {
        diagnosticsUnansweredPrimaryServerIds = [];
        diagnosticsUnansweredServerIds = diagnosticsUnansweredServerIds.filter((id) => !primaryServerIds.has(id));
      };
      const silentServerOf = (entry, tier3Silent, capabilities) => ({
        tier3Silent,
        // #6161: a joined spawn (started by an earlier touch, joined by
        // this one) also counts as held — but only on a strategy row with
        // a MEASURED quiet window, whose post-initialize publish latency
        // is the warm one. A spawn this touch started itself does not.
        heldBeforeTouch: clientsInheritedByTouch.has(entry.client) || options.collectDiagnostics !== true || joinedSpawnServerIds.has(entry.info.id) && measuredQuietWindowMs(getStrategy(entry.client.serverId, entry.client.getLaunchVariant?.())) !== void 0,
        // #5775 review F8: with no probeable method the probe answers from
        // process state alone (#1969), which is not proof.
        probeable: capabilities?.operationSupport?.workspaceSymbol === true || capabilities?.operationSupport?.documentSymbol === true || capabilities?.operationSupport?.hover === true,
        // #5775 review F1: the CLIENT's own wire record, not the service's
        // last-known cache, which skips every partial touch.
        unwithdrawn: () => entry.client.hasUnwithdrawnPushFindings?.(filePath),
        ping: async () => {
          try {
            return await entry.client.pingLiveness?.(void 0, touchAbortSignal) ?? false;
          } catch (livenessError) {
            incrementDegradationCount({
              kind: "lsp-liveness-probe-failed",
              subject: entry.info.id,
              reason: `liveness probe threw: ${livenessError instanceof Error ? livenessError.message : String(livenessError)}`
            });
            return false;
          }
        },
        // #6061 r2 F3: which check refused, counted per server and check, so
        // the cost of each refusal is visible without instrumenting the build.
        refused: (check) => {
          incrementDegradationCount({
            kind: "lsp-silence-refused",
            subject: `${entry.info.id}:${check}`,
            reason: `silence not read clean: the ${check} check refused (${clientScope} scope)`
          });
        }
      });
      let auxCutOffServerIds;
      let auxUnconfirmedServerIds;
      let lateDeliveryServerIds;
      let tsserverSyncEligible = false;
      let unreadableReply = false;
      const isWarmupTouch = source === "lsp_sweep_warmup";
      let tsserverSyncConfirmed;
      let askUnanswered = false;
      let diagnosticsUnsupportedServerIds = [];
      if (diagnosticsMode !== "none") {
        const envWait = readEnvDiagnosticsWaitMs();
        const callerCap = options.maxDiagnosticsWaitMs ?? options.maxClientWaitMs;
        const modeFloor = diagnosticsMode === "full" ? 3e3 : 1200;
        const sweepFirstTouch = /* @__PURE__ */ new Map();
        if (options.sweepIndexGate) {
          for (const entry of spawned) {
            const strategy = getStrategy(entry.client.serverId, entry.client.getLaunchVariant?.());
            if (strategy.workspaceIndexing) {
              sweepFirstTouch.set(entry.client.serverId, options.sweepIndexGate.consumeFirstTouch(entry.client.serverId));
            }
          }
        }
        const isSilentOnCleanServer = (entry) => {
          try {
            const snapshot = {
              serverId: entry.client.serverId,
              root: entry.client.root,
              operationSupport: entry.client.getOperationSupport(),
              workspaceDiagnosticsSupport: entry.client.getWorkspaceDiagnosticsSupport(),
              customServer: entry.info.custom,
              diagnosticsPublished: this.state.diagnosticsPublished.has(entry.info.id),
              diagnosticsUnsupported: this.state.diagnosticsUnsupported.has(entry.info.id),
              advertisedCommands: entry.client.getAdvertisedCommands(),
              rawCapabilityKeys: entry.client.getRawCapabilityKeys?.() ?? [],
              launchVariant: entry.client.getLaunchVariant?.()
            };
            return classifyServerWaitTier(entry.client.serverId, snapshot) === "tier3-silent";
          } catch {
            return false;
          }
        };
        const silentCleanWarmupServers = /* @__PURE__ */ new Set();
        if (options.warmupOverride && (options.warmupAttempt ?? 1) <= 1) {
          for (const entry of spawned) {
            const strategy = getStrategy(entry.client.serverId, entry.client.getLaunchVariant?.());
            if (strategy.workspaceIndexing !== true)
              continue;
            if (isSilentOnCleanServer(entry)) {
              silentCleanWarmupServers.add(entry.client.serverId);
            }
          }
        }
        const perServerTimeout = (serverId) => {
          const launchVariant = spawned.find((entry) => entry.client.serverId === serverId)?.client.getLaunchVariant?.();
          const strategy = getStrategy(serverId, launchVariant);
          let strategyWait = strategy.aggregateWaitMs;
          const isFirstTouch = sweepFirstTouch.get(serverId);
          if (isFirstTouch === false && strategy.workspaceIndexing) {
            strategyWait = strategy.workspaceIndexingWarmWaitMs ?? Math.min(300, strategyWait);
          }
          const quietWindowMs = measuredQuietWindowMs(strategy);
          if (quietWindowMs !== void 0) {
            const entry = spawned.find((e) => e.client.serverId === serverId);
            if (entry !== void 0 && (clientsInheritedByTouch.has(entry.client) || joinedSpawnServerIds.has(serverId))) {
              strategyWait = Math.min(strategyWait, quietWindowMs);
            }
          }
          if (callerCap !== void 0) {
            if (options.explicitQuery) {
              return Math.min(Math.max(callerCap, strategyWait > 0 ? strategyWait : 0), RUNTIME_CONFIG.pipeline.lspExplicitQueryMaxWaitMs);
            }
            if (options.warmupOverride) {
              if (silentCleanWarmupServers.has(serverId)) {
                return Math.min(callerCap, strategyWait > 0 ? strategyWait : callerCap);
              }
              if ((options.warmupAttempt ?? 1) > 1) {
                return Math.min(callerCap, strategyWait > 0 ? strategyWait : callerCap);
              }
              return Math.max(callerCap, strategyWait > 0 ? strategyWait : 0);
            }
            return Math.min(callerCap, strategyWait > 0 ? strategyWait : callerCap);
          }
          return strategyWait > 0 ? strategyWait : modeFloor;
        };
        let timeoutFor;
        if (envWait !== void 0) {
          timeoutFor = () => envWait;
        } else if (!useAllClients && spawned.length === 1 || clientScope === "with-auxiliary" || clientScope === "all") {
          timeoutFor = perServerTimeout;
        } else {
          timeoutFor = () => callerCap ?? modeFloor;
        }
        const timeoutMs = Math.max(0, ...spawned.filter((e) => !deferredResyncServerIds.has(e.info.id)).map((e) => timeoutFor(e.client.serverId)));
        try {
          if (!notifyWriteTimedOut && (options.collectDiagnostics === true || isWarmupTouch) && (clientScope === "primary" ? spawned.length === 1 : clientScope === "with-auxiliary" || clientScope === "all") && primaryEntries.length === 1 && canAskTsserver(primaryEntries[0].client.getAdvertisedCommands?.(), primaryEntries[0].client.getLaunchVariant?.()) && primaryEntries[0].client.getWorkspaceDiagnosticsSupport().mode === "push-only") {
            tsserverSyncEligible = true;
          }
        } catch {
        }
        const waitStartedAt = Date.now();
        const hasTouchAuxiliaries = clientScope === "with-auxiliary" && options.collectDiagnostics === true && spawned.some((e) => isAuxiliary(e.info));
        if (spawned.some((entry) => entry.info.custom === true)) {
          try {
            const snapshotHook = options.hook ?? "tool_result_edit";
            const snapshotBudget = hookDeadlineAt === void 0 ? HOOK_WALL_BUDGET_MS.tool_result_edit : Math.max(0, hookDeadlineAt - Date.now());
            const snapshots = await bounded(this.getCapabilitySnapshots(filePath), {
              ms: snapshotBudget,
              signal: getAmbientAbortSignal(),
              shutdownSignal: this.shutdownController.signal,
              hook: snapshotHook,
              label: `getCapabilitySnapshots:${filePath}`
            });
            if (snapshots !== void 0) {
              diagnosticsUnsupportedServerIds = spawned.filter((entry) => classifyServerWaitTier(entry.info.id, snapshots.find((s) => s.serverId === entry.info.id)) === "diagnostics-unsupported").map((entry) => entry.info.id);
            }
          } catch {
          }
        }
        let pressureSnapshots = [];
        if (shouldPreferPullOnlyDiagnostics()) {
          try {
            pressureSnapshots = await this.getCapabilitySnapshots(filePath);
          } catch {
          }
        }
        const configuredAuxCeilingMs = readEnvAuxGraceMs();
        const perServerDeclaredTimeouts = spawned.map((entry) => timeoutFor(entry.client.serverId));
        const perServerWaitTimeouts = spawned.map((entry, entryIndex) => {
          const declaredServerTimeout = perServerDeclaredTimeouts[entryIndex];
          const observedSpawnMs = getSuccessfulLspSpawnDurationMs(entry.client.serverId);
          return hasTouchAuxiliaries && isAuxiliary(entry.info) && coldAuxiliaryServerIds.has(entry.client.serverId) && (configuredAuxCeilingMs !== void 0 || observedSpawnMs !== void 0 && observedSpawnMs > 0) ? auxWaitBudgetMs(entry.client.serverId, true, configuredAuxCeilingMs, declaredServerTimeout) : perServerDeclaredTimeouts[entryIndex];
        });
        const firstContactCutOffServerIds = /* @__PURE__ */ new Set();
        const firstContactErroredServerIds = /* @__PURE__ */ new Set();
        const expiredWaitServerIds = /* @__PURE__ */ new Set();
        const unlapsedWaitServerIds = /* @__PURE__ */ new Set();
        const diedWaitServerIds = /* @__PURE__ */ new Set();
        const abortedWaitServerIds = /* @__PURE__ */ new Set();
        const notCoveredWaitServerIds = /* @__PURE__ */ new Set();
        const firstContactUnmeasuredServerIds = /* @__PURE__ */ new Set();
        const onlyAskSettles = (entry) => askUnanswered && entry === primaryEntries[0] && publicationLeavesErrorsOpen(entry.client.getDiagnostics(filePath));
        const answeredForThisTouch = (entry) => {
          if (onlyAskSettles(entry))
            return false;
          if (tsserverSyncConfirmed !== void 0 && entry === primaryEntries[0])
            return true;
          const baseline = diagnosticBaselines.get(entry.client);
          const currentPathVersion = readPathVersion(entry.client);
          if (auxiliaryPublicationEvidence({
            bindingMatchesContent: false,
            baseline,
            currentPathVersion
          })) {
            return true;
          }
          try {
            return entry.client.getAllDiagnostics?.().has(normalizedPath) === true;
          } catch {
            return false;
          }
        };
        const auxWaitRow = (serverId, raced = true) => {
          const { client } = spawned.find((e) => e.info.id === serverId);
          const stampEvidence = {
            bindingMatchesContent: false,
            baseline: diagnosticBaselines.get(client),
            currentPathVersion: readPathVersion(client),
            raced
          };
          const covers = auxCoversThisContent(serverId);
          const published = auxiliaryPublicationEvidence({
            ...stampEvidence,
            earlierSendMayAnswer: auxEarlierSendMayAnswer(serverId),
            stored: storedAuxAnswer(serverId)
          });
          const outcome = () => {
            if (deferredResyncServerIds.has(serverId))
              return "deferred";
            if (!raced)
              return "cut_off";
            if (published)
              return "answered";
            if (auxiliaryPublicationEvidence(stampEvidence))
              return covers ? "answered" : "unbound";
            if (diedWaitServerIds.has(serverId))
              return "died";
            if (abortedWaitServerIds.has(serverId))
              return "aborted";
            if (notCoveredWaitServerIds.has(serverId))
              return "not_covered";
            return "silent";
          };
          return {
            serverId,
            outcome: outcome(),
            // #1493, #2914: binding only. The stamp already decided the outcome
            // and must not re-admit the row here.
            publishedThisContent: covers,
            publishedCount: auxPublishedCount(client, published || covers),
            // #6060 review F3: the backlog at the send, so a path whose backlog
            // stays is told from one that drains.
            owedSends: auxOwedSends(serverId)
          };
        };
        const perServerRaceBudgets = spawned.map((entry, entryIndex) => {
          return hasTouchAuxiliaries && isAuxiliary(entry.info) ? auxWaitBudgetMs(entry.client.serverId, coldAuxiliaryServerIds.has(entry.client.serverId), configuredAuxCeilingMs, perServerDeclaredTimeouts[entryIndex]) : perServerDeclaredTimeouts[entryIndex];
        });
        const syncRaceCancel = tsserverSyncEligible ? new AbortController() : void 0;
        const syncRaceSignalOptions = syncRaceCancel && {
          cancelSignal: syncRaceCancel.signal
        };
        const auxRaceCancels = hasTouchAuxiliaries ? /* @__PURE__ */ new Map() : void 0;
        if (auxRaceCancels) {
          for (let auxIndex = 0; auxIndex < spawned.length; auxIndex++) {
            if (isAuxiliary(spawned[auxIndex].info)) {
              auxRaceCancels.set(auxIndex, new AbortController());
            }
          }
        }
        const waitArmedAt = Date.now();
        let heldDocumentsSynced;
        const syncHeldDocuments = () => heldDocumentsSynced ??= this.sweepDocumentDrift({
          force: true,
          full: true
        }).then(
          (pass) => pass?.failed === 0,
          // none: the wait keeps its whole budget, as before #6508.
          () => false
        );
        const perServerWaits = spawned.map((entry, entryIndex) => {
          if (this.state.diagnosticsUnsupported.has(entry.info.id) || diagnosticsUnsupportedServerIds.includes(entry.info.id)) {
            return Promise.resolve(void 0);
          }
          if (deferredResyncServerIds.has(entry.info.id)) {
            return Promise.resolve(void 0);
          }
          const serverTimeout = perServerWaitTimeouts[entryIndex];
          const baseline = diagnosticBaselines.get(entry.client);
          const waitCancelSignal = (entry === primaryEntries[0] ? syncRaceSignalOptions?.cancelSignal : void 0) ?? auxRaceCancels?.get(entryIndex)?.signal;
          const waitCancelOptions = (waitCancelSignal || touchAbortSignal) && {
            ...waitCancelSignal && { cancelSignal: waitCancelSignal },
            ...touchAbortSignal && { abortSignal: touchAbortSignal }
          };
          const pullOnly = classifyServerWaitTier(entry.client.serverId, pressureSnapshots.find((snapshot) => snapshot.serverId === entry.client.serverId)) === "pull-capable";
          const waitForDiagnostics = (cancelOptions = waitCancelOptions, timeoutMs2 = serverTimeout) => {
            const signalOptions = {
              abortSignal: touchAbortSignal,
              ...notifySkippedServerIds.has(entry.info.id) && {
                syncHeldDocuments
              },
              ...cancelOptions
            };
            const asked = entry.client.getWorkspaceDiagnosticsSupport().mode === "pull";
            const answerDueMs = timeoutMs2 === void 0 ? 0 : Math.min(timeoutMs2, lastSaveAt(entry) + timeoutMs2 - Date.now());
            return (notifySkippedServerIds.has(entry.info.id) && answerDueMs <= 0 && auxCoversThisContent(entry.info.id) ? Promise.resolve(void 0) : (!notifySkippedServerIds.has(entry.info.id) || answerDueMs > 0) && Number.isFinite(baseline) ? entry.client.waitForDiagnostics(filePath, answerDueMs > 0 && !asked ? answerDueMs : timeoutMs2, {
              minVersion: baseline,
              ...pullOnly && { pullOnly: true },
              ...isWarmupTouch && {
                pullSettleSource: "pull-warmup"
              },
              ...signalOptions
            }) : pullOnly ? entry.client.waitForDiagnostics(filePath, timeoutMs2, {
              pullOnly: true,
              ...isWarmupTouch && {
                pullSettleSource: "pull-warmup"
              },
              ...signalOptions
            }) : isWarmupTouch ? entry.client.waitForDiagnostics(filePath, timeoutMs2, {
              pullSettleSource: "pull-warmup",
              ...signalOptions
            }) : (
              // #5940 F13: a debounced push-only touch lands here
              // too, so it names the touch's abort like every branch.
              entry.client.waitForDiagnostics(filePath, timeoutMs2, signalOptions)
            )).then((outcome) => {
              const unanswered2 = outcome !== void 0 && outcome !== "answered" && outcome !== "cancelled";
              if (outcome === "cancelled" || outcome === "aborted") {
                unlapsedWaitServerIds.add(entry.info.id);
              }
              if (outcome === "aborted") {
                abortedWaitServerIds.add(entry.info.id);
              }
              if (entry.client.readinessBlock?.()?.reason === "server-load-failed") {
                unlapsedWaitServerIds.add(entry.info.id);
              }
              if (outcome === "client-died") {
                unlapsedWaitServerIds.add(entry.info.id);
                diedWaitServerIds.add(entry.info.id);
              }
              if (outcome === "not-covered") {
                unlapsedWaitServerIds.add(entry.info.id);
                notCoveredWaitServerIds.add(entry.info.id);
              }
              if (unanswered2 && !isAuxiliary(entry.info)) {
                expiredWaitServerIds.add(entry.info.id);
                const block = entry.client.readinessBlock?.(filePath);
                if (block?.reason === "server-loading") {
                  loadingExpiredServerIds.add(entry.info.id);
                } else if (block?.reason === "server-load-failed") {
                  loadFailedExpiredServerIds.add(entry.info.id);
                  loadFailureDetail ??= block.detail;
                }
              }
              return outcome;
            });
          };
          const firstContact = entry.info.custom === true && !this.state.diagnosticsPublished.has(entry.info.id) && !this.state.diagnosticsUnsupported.has(entry.info.id) && entry.client.getWorkspaceDiagnosticsSupport().mode !== "pull";
          if (!firstContact)
            return waitForDiagnostics().catch(() => void 0);
          let shared = this.firstContactWaits.get(entry.info.id);
          if (!shared) {
            const controller = new AbortController();
            const probeSignal = combineAbortSignals(controller.signal, this.shutdownController.signal);
            const probe = {
              controller,
              readers: 0,
              // The shared wait never reads its creator's Escape or hook race.
              result: withDeadline(untilAborted(waitForDiagnostics({
                abortSignal: probeSignal
              }), probeSignal, "aborted"), { ms: serverTimeout, onTimeout: "undefined" }).then((outcome) => {
                logLatency({
                  type: "phase",
                  phase: "lsp_first_contact_probe_end",
                  filePath: normalizedPath,
                  durationMs: 0,
                  metadata: {
                    serverId: entry.info.id,
                    outcome: outcome ?? (answeredForThisTouch(entry) ? "answered" : "deadline-expired")
                  }
                });
                if (outcome !== void 0 && outcome !== "answered" && outcome !== "deadline-expired")
                  return "unmeasured";
                if (answeredForThisTouch(entry))
                  return "answered";
                if (entry.client.readinessBlock?.()?.reason === "server-load-failed")
                  return "unmeasured";
                if (entry.client.getWorkspaceDiagnosticsSupport().mode === "pull")
                  return "unmeasured";
                if (this.firstContactWaits.get(entry.info.id) !== probe)
                  return "unmeasured";
                return this.latchDiagnosticsUnsupported(entry.info.id) ? "silent" : "answered";
              }).catch(() => {
                logLatency({
                  type: "phase",
                  phase: "lsp_first_contact_probe_end",
                  filePath: normalizedPath,
                  durationMs: 0,
                  metadata: { serverId: entry.info.id, outcome: "errored" }
                });
                return "errored";
              }).finally(() => {
                if (this.firstContactWaits.get(entry.info.id) === probe)
                  this.firstContactWaits.delete(entry.info.id);
              })
            };
            shared = probe;
            this.firstContactWaits.set(entry.info.id, probe);
          }
          shared.readers++;
          const reader = shared;
          const callerDone = new AbortController();
          const readStartedAt = Date.now();
          const reading = untilAborted(reader.result, combineAbortSignals(touchAbortSignal, waitCancelSignal, callerDone.signal), "unmeasured").then((outcome) => (
            // #5940 (F6): the probe answers whether the server publishes at
            // all, never whether this file is clean. A sharer whose own file
            // has no publication yet waits for it on its own wait, for the
            // rest of its budget, and the per-file evidence decides.
            outcome === "answered" && !answeredForThisTouch(entry) ? waitForDiagnostics({
              ...waitCancelOptions,
              // Both inputs are present: a signal comes back.
              cancelSignal: combineAbortSignals(waitCancelSignal, callerDone.signal)
            }, Math.max(0, (serverTimeout ?? 0) - (Date.now() - readStartedAt))).then(() => outcome, () => {
              return "errored";
            }) : outcome
          ));
          const callerWait = hookDeadlineAt === void 0 ? reading : withDeadline(reading, {
            ms: Math.max(0, hookDeadlineAt - Date.now()),
            onTimeout: "undefined"
          });
          return callerWait.then((outcome) => {
            if (outcome === void 0) {
              firstContactCutOffServerIds.add(entry.info.id);
              if (!isAuxiliary(entry.info)) {
                expiredWaitServerIds.add(entry.info.id);
                unlapsedWaitServerIds.add(entry.info.id);
              }
            } else if (outcome === "errored") {
              firstContactErroredServerIds.add(entry.info.id);
              unlapsedWaitServerIds.add(entry.info.id);
            } else if (outcome === "unmeasured") {
              firstContactUnmeasuredServerIds.add(entry.info.id);
              if (!isAuxiliary(entry.info)) {
                expiredWaitServerIds.add(entry.info.id);
                unlapsedWaitServerIds.add(entry.info.id);
              }
            }
            return void 0;
          }).finally(() => {
            callerDone.abort();
            if (--reader.readers === 0) {
              if (this.firstContactWaits.get(entry.info.id) === reader)
                this.firstContactWaits.delete(entry.info.id);
              reader.controller.abort();
            }
          });
        });
        const primaryPhase = Promise.all(perServerWaits.filter((_, i) => !isAuxiliary(spawned[i].info))).then(() => {
        });
        const primaryDecided = tsserverSyncEligible ? (async () => {
          const primaryClient = primaryEntries[0].client;
          try {
            const primaryBudgetMs = perServerWaitTimeouts[spawned.indexOf(primaryEntries[0])];
            const coldSyncBoundMs = spawnedByThisTouchServerIds.has(primaryClient.serverId) ? getStrategy(primaryClient.serverId, primaryClient.getLaunchVariant?.()).coldSpawnSyncConfirmMs : void 0;
            const primaryDeadlineAt = waitArmedAt + Math.max(primaryBudgetMs, coldSyncBoundMs ?? 0);
            const answer = touchAbortSignal?.aborted === true ? void 0 : await attemptTsserverSyncDiagnostics(filePath, tsserverSyncChannel(primaryClient, syncDeadlineAt === void 0 ? primaryDeadlineAt : Math.min(primaryDeadlineAt, syncDeadlineAt), touchAbortSignal), contentHash2, () => {
              unreadableReply = true;
            });
            if (answer === void 0) {
              askUnanswered = !unreadableReply && primaryClient.getAdvertisedCommands().includes(TSSERVER_REQUEST_COMMAND);
              await primaryPhase;
              return;
            }
            tsserverSyncConfirmed = {
              diags: answer,
              publishedAt: Date.now()
            };
            const syncWaitedMs = Date.now() - waitStartedAt;
            const syncBudgetMs = timeoutFor(primaryClient.serverId);
            logLatency({
              type: "phase",
              phase: "lsp_tsserver_sync_confirm",
              filePath: normalizedPath,
              durationMs: syncWaitedMs,
              metadata: {
                source,
                serverId: primaryClient.serverId,
                clientScope,
                diagnosticsMode,
                mode: "race",
                confirmedDiagnosticCount: answer.length,
                budgetMs: syncBudgetMs,
                savedVsBudgetMs: Math.max(0, syncBudgetMs - syncWaitedMs)
              }
            });
          } finally {
            syncRaceCancel?.abort();
          }
        })() : primaryPhase;
        const pushWait = hasTouchAuxiliaries ? (() => {
          const auxWaits = perServerWaits.map((p, i) => isAuxiliary(spawned[i].info) ? {
            promise: p,
            serverId: spawned[i].info.id,
            client: spawned[i].client,
            budgetMs: perServerRaceBudgets[i],
            root: spawned[i].client.root ?? filePath,
            // #5895 r6: the grace-cut cancel for this aux's loser wait.
            cancel: auxRaceCancels?.get(i)
          } : null).filter((x) => x !== null);
          return primaryDecided.then(async () => {
            if (auxWaits.length === 0)
              return;
            const auxWaitStartedAt = Date.now();
            const outcomes = await Promise.all(auxWaits.map(async (aux) => {
              const { budgetMs } = aux;
              let timer;
              const timeout = new Promise((resolve3) => {
                timer = setTimeout(() => resolve3(false), budgetMs);
                if (typeof timer === "object" && "unref" in timer) {
                  timer.unref?.();
                }
              });
              const raced = await Promise.race([
                aux.promise.then(() => true),
                timeout
              ]);
              if (timer)
                clearTimeout(timer);
              if (!raced)
                aux.cancel?.abort();
              const elapsedMs = Date.now() - auxWaitStartedAt;
              return {
                ...auxWaitRow(aux.serverId, raced),
                budgetMs,
                elapsedMs,
                // #1458 S3: elapsed measured from BEFORE the primary wait
                // (waitStartedAt), not just from auxWaitStartedAt — this is
                // what lets a latency row validate the ~1.3s warm-scanner
                // figure the 2000ms ceiling was set from; `elapsedMs` alone
                // only covers the POST-primary aux phase.
                elapsedSinceNotifyMs: Date.now() - waitStartedAt
              };
            }));
            const unfinished = outcomes.filter((outcome) => outcome.outcome === "cut_off").map((outcome) => outcome.serverId);
            if (unfinished.length > 0)
              auxCutOffServerIds = unfinished;
            const uncovered = auxiliaryCoverageGap(outcomes);
            if (uncovered.length > 0)
              auxUnconfirmedServerIds = uncovered;
            const collectLaterServerIds = outcomes.filter((o) => !o.publishedThisContent && (o.outcome === "cut_off" || o.outcome === "silent" || // #5911 r2: was labelled silent, and keeps its mark.
            o.outcome === "died" || // #5911 r3: labelled aborted, and keeps the silent mark.
            o.outcome === "aborted") && // #2324 R2-A/R3-A: ast-grep's napi fallback is a
            // SECOND producer of coverage for this exact pair,
            // dispatched CONCURRENTLY with this whole touch
            // (dispatcher.ts's Promise.all groups) — not just
            // concurrently with this wait. On a COLD touch,
            // getClientsForFile's spawn+handshake (above, before
            // waitStartedAt is ever captured) can itself take
            // long enough that napi's near-instant Gate-B check
            // records coverage BEFORE waitStartedAt — the
            // issue's own 68ms race shape. Baseline on startedAt
            // instead: stamped at touchFile's own entry, before
            // ANY spawn work, so it is the earliest instant this
            // touch's own napi run could possibly predate. Still
            // excludes a stale record from an EARLIER touch,
            // which is all the staleness guard needs.
            !(o.serverId === "ast-grep" && napiFallbackCoveredSince(filePath, startedAt))).map((o) => o.serverId);
            if (collectLaterServerIds.length > 0) {
              lateDeliveryServerIds = collectLaterServerIds;
              for (const serverId of collectLaterServerIds) {
                markPendingAuxiliaryCoverage(filePath, [serverId], startedAt, void 0, void 0, captureAuxPublicationBacklog(auxWaits.find((aux) => aux.serverId === serverId)?.client, filePath), void 0, options.sessionId);
              }
            }
            for (const { serverId, outcome } of outcomes) {
              if (outcome === "not_covered")
                markUnpublishedScan(filePath, serverId, startedAt, options.sessionId);
            }
            logLatency({
              type: "phase",
              phase: "lsp_aux_wait_outcome",
              filePath: normalizedPath,
              durationMs: Date.now() - auxWaitStartedAt,
              // #1533: `waitShape` names the producer, because the aggregate
              // path emits the same row with the same outcome vocabulary
              // minus `cut_off`. A field query that sees only `silent` rows
              // must be able to tell "our ceiling was in play" from "the
              // auxiliary's own full budget lapsed".
              metadata: { clientScope, waitShape: "aux_grace", outcomes }
            });
          });
        })() : (
          // #6547: no grace on this scope: the auxiliaries run to their own
          // budgets, beside or after the primaries' phase.
          primaryDecided.then(async () => {
            await Promise.all(perServerWaits.filter((_, i) => isAuxiliary(spawned[i].info)));
          })
        );
        await pushWait;
        const waitedMs = Date.now() - waitStartedAt;
        const firstContactCustomServerIds = spawned.filter((entry) => entry.info.custom === true && !this.state.diagnosticsPublished.has(entry.info.id) && !this.state.diagnosticsUnsupported.has(entry.info.id) && !firstContactCutOffServerIds.has(entry.info.id) && !firstContactErroredServerIds.has(entry.info.id) && !firstContactUnmeasuredServerIds.has(entry.info.id) && entry.client.getWorkspaceDiagnosticsSupport().mode !== "pull").map((entry) => entry.info.id);
        for (const serverId of firstContactCustomServerIds) {
          const entry = spawned.find((candidate) => candidate.info.id === serverId);
          if (!entry || answeredForThisTouch(entry))
            continue;
          if (!this.latchDiagnosticsUnsupported(serverId))
            continue;
          diagnosticsUnsupportedServerIds.push(serverId);
        }
        for (const entry of spawned) {
          if (entry.info.custom === true && this.state.diagnosticsUnsupported.has(entry.info.id)) {
            diagnosticsUnsupportedServerIds.push(entry.info.id);
          }
        }
        diagnosticsUnsupportedServerIds = [
          ...new Set(diagnosticsUnsupportedServerIds)
        ];
        if (!hasTouchAuxiliaries && options.collectDiagnostics === true) {
          const auxEntries = spawned.filter((entry) => isAuxiliary(entry.info));
          if (auxEntries.length > 0) {
            const outcomes = auxEntries.map((entry) => ({
              ...auxWaitRow(entry.info.id),
              budgetMs: timeoutFor(entry.client.serverId),
              elapsedMs: waitedMs,
              elapsedSinceNotifyMs: waitedMs
            }));
            const uncovered = auxiliaryCoverageGap(outcomes);
            if (uncovered.length > 0)
              auxUnconfirmedServerIds = uncovered;
            logLatency({
              type: "phase",
              phase: "lsp_aux_wait_outcome",
              filePath: normalizedPath,
              durationMs: waitedMs,
              metadata: { clientScope, waitShape: "aggregate", outcomes }
            });
          }
        }
        if (waitedMs + 20 >= timeoutMs || firstContactErroredServerIds.size > 0 || expiredWaitServerIds.size > 0 || primaryEntries.some(onlyAskSettles)) {
          const lapsed = waitedMs + 20 >= timeoutMs || [...expiredWaitServerIds].some((serverId) => !unlapsedWaitServerIds.has(serverId));
          const waited = spawned.filter((entry) => !deferredResyncServerIds.has(entry.info.id) && !diagnosticsUnsupportedServerIds.includes(entry.info.id));
          const unanswered2 = waited.filter((entry) => isAuxiliary(entry.info) ? auxiliaryCoverageGap([auxWaitRow(entry.info.id)]).length > 0 : !answeredForThisTouch(entry));
          diagnosticsUnansweredServerIds = unanswered2.map((e) => e.info.id);
          diagnosticsUnansweredPrimaryServerIds = unanswered2.filter((entry) => !isAuxiliary(entry.info)).map((e) => e.info.id);
          missedWaitPrimaryIds = [...diagnosticsUnansweredPrimaryServerIds];
          const hasWaitedPrimary = waited.some((entry) => !isAuxiliary(entry.info));
          const hasUnsupportedPrimary = diagnosticsUnsupportedServerIds.some((serverId) => spawned.some((entry) => entry.info.id === serverId && !isAuxiliary(entry.info)));
          diagnosticsTimedOut = !hasWaitedPrimary && !hasUnsupportedPrimary || diagnosticsUnansweredPrimaryServerIds.length > 0;
          const anyUnansweredLapsed = unanswered2.some((entry) => !unlapsedWaitServerIds.has(entry.info.id));
          if (touchAbortSignal?.aborted !== true && lapsed && anyUnansweredLapsed) {
            for (const entry of unanswered2) {
              if (unlapsedWaitServerIds.has(entry.info.id))
                continue;
              incrementDegradationCount({
                kind: "lsp-diagnostics-timeout",
                // `info.id` is the authoritative server identity carried by
                // every spawned entry. The client test doubles (and some
                // lightweight clients) need not expose a serverId property;
                // ledger recording must never abort the touch or alter #570's
                // timeout-preserves-last-known-diagnostics semantics.
                subject: entry.info.id,
                reason: "diagnostics wait timed out"
              });
            }
            logLatency({
              type: "phase",
              phase: "lsp_diagnostics_timeout",
              filePath: normalizedPath,
              durationMs: waitedMs,
              metadata: {
                source,
                // #1444: WHICH server(s) burned the budget — without this the
                // ~221/day timeout rows can't be attributed to a server at all.
                // `info.id` (not `client.serverId`) for the same reason the
                // degradation ledger above uses it: test doubles and lightweight
                // clients need not expose `serverId`.
                serverIds: spawned.map((e) => e.info.id),
                clientScope,
                diagnosticsMode,
                timeoutMs,
                // #1549: which of those servers actually produced no evidence, and
                // whether the lapse is attributable to a primary (the touch is
                // inconclusive) or only to auxiliaries (a named coverage gap, with
                // the primary's findings intact). Without these two fields a
                // forensic sweep cannot tell the two apart at all.
                unansweredServerIds: diagnosticsUnansweredServerIds,
                attributedToPrimary: diagnosticsTimedOut
              }
            });
          }
        }
        if (diagnosticsTimedOut && !primaryNotifyWriteTimedOut && clientScope === "all") {
          try {
            const outstanding = primaryEntries.filter((entry) => !notifyWriteTimedOutServerIds.includes(entry.info.id) && !entry.client.getAllDiagnostics().has(normalizedPath));
            if (outstanding.length > 0) {
              const snapshots = await this.getCapabilitySnapshots(filePath);
              const silent2 = outstanding.map((entry) => {
                const capabilities = snapshots.find((s) => s.serverId === entry.client.serverId);
                return silentServerOf(
                  entry,
                  // #6547: a primary that can be asked is never read from its
                  // silence; the end-of-wait request below asks once more.
                  !onlyAskSettles(entry) && classifyServerWaitTier(entry.client.serverId, capabilities) === "tier3-silent",
                  capabilities
                );
              });
              if (await judgeSilence(silent2)) {
                diagnosticsTimedOut = false;
                retractPrimaryTimeoutAttribution();
                logLatency({
                  type: "phase",
                  phase: "lsp_silent_clean_confirm",
                  filePath: normalizedPath,
                  durationMs: Date.now() - startedAt,
                  metadata: {
                    source,
                    clientScope,
                    diagnosticsMode,
                    aggregate: true,
                    serverIds: outstanding.map((entry) => entry.client.serverId)
                  }
                });
              }
            }
          } catch {
          }
        }
        if (diagnosticsTimedOut && !primaryNotifyWriteTimedOut && clientScope === "with-auxiliary") {
          try {
            const outstanding = primaryEntries.filter((entry) => !notifyWriteTimedOutServerIds.includes(entry.info.id) && // #5775 review F7: a write that resolved `false` was SUPERSEDED (#3481),
            // so the server does not hold this content and its silence answers a
            // question it was never asked. An unchanged-content skip is not in this
            // list: the server already holds those bytes.
            !supersededServerIds.includes(entry.info.id) && !entry.client.getAllDiagnostics().has(normalizedPath));
            if (outstanding.length > 0) {
              const snapshots = await this.getCapabilitySnapshots(filePath);
              const primaryClass = classifyCascadeWaitTier2(this, filePath, snapshots);
              const classifiedServerId = getServersForFileWithConfig(filePath).find((server) => !isAuxiliary(server))?.id;
              const silent2 = outstanding.map((entry) => silentServerOf(entry, classifiedServerId !== void 0 && primaryClass === "tier3-silent", snapshots.find((s) => s.serverId === entry.client.serverId)));
              if (await judgeSilence(silent2)) {
                diagnosticsTimedOut = false;
                retractPrimaryTimeoutAttribution();
                logLatency({
                  type: "phase",
                  phase: "lsp_silent_clean_confirm",
                  filePath: normalizedPath,
                  durationMs: Date.now() - startedAt,
                  metadata: {
                    source,
                    clientScope,
                    diagnosticsMode,
                    aggregate: true,
                    serverIds: outstanding.map((entry) => entry.client.serverId)
                  }
                });
              }
            }
          } catch {
          }
        }
      }
      if (options.explicitQuery === true || options.waitOutProgressBeginWindow === true) {
        const budgetEndsAt = options.maxClientWaitMs !== void 0 ? startedAt + options.maxClientWaitMs : Infinity;
        for (const entry of spawned) {
          if (isAuxiliary(entry.info))
            continue;
          const strategy = getStrategy(entry.info.id, entry.client.getLaunchVariant?.());
          const grace = strategy.progressBeginGraceMs;
          if (grace === void 0 || strategy.workDoneProgress !== true)
            continue;
          const changedAtMs = entry.client.getDocumentChangedAtMs?.(filePath) ?? entry.client.getSentContent?.(filePath)?.changedAtMs;
          if (changedAtMs === void 0)
            continue;
          const stored = entry.client.waitForStoredFindings?.(filePath, Math.min(changedAtMs + grace, budgetEndsAt));
          if (stored)
            await untilAborted(stored, touchAbortSignal);
          if (touchAbortSignal?.aborted === true)
            break;
        }
      }
      const auxCoveredAtMerge = new Set(spawned.filter((entry) => auxCoversThisContent(entry.info.id)).map((entry) => entry.info.id));
      const uncoveredDeferredServerIds = notifyDeferredServerIds.filter((serverId) => !auxCoveredAtMerge.has(serverId));
      const staleWriteAuxiliaryServerIds = spawned.filter((entry) => isAuxiliary(entry.info) && notifyWriteTimedOutServerIds.includes(entry.info.id) && !auxCoveredAtMerge.has(entry.info.id)).map((entry) => entry.info.id);
      const unboundAuxiliaryServerIds = spawned.flatMap((entry) => auxEarlierSendMayAnswer(entry.info.id) && !auxCoveredAtMerge.has(entry.info.id) ? [entry.info.id] : []);
      const droppedAuxiliaryServerIds = /* @__PURE__ */ new Set([
        ...uncoveredDeferredServerIds,
        ...staleWriteAuxiliaryServerIds,
        ...unboundAuxiliaryServerIds
      ]);
      const answerAtMerge = new Map(options.collectDiagnostics ? spawned.map((entry) => [
        entry.client,
        {
          diags: entry.client.getDiagnostics(filePath),
          pathVersion: readPathVersion(entry.client),
          publishedAt: entry.client.getDiagnosticsPublishedAt?.(filePath)
        }
      ]) : []);
      const mergeCollected = (syncAnswer) => {
        const syncPrimary = primaryEntries[0]?.client;
        if (syncAnswer && syncPrimary)
          answerAtMerge.set(syncPrimary, syncAnswer);
        return mergeLspDiagnostics([
          // #1459: a DEFERRED server's cache still holds the PREVIOUS
          // content's findings — the resync that would have cleared it never
          // ran. Merging them would report another revision's findings (and
          // its line numbers) as this touch's answer, the one hazard the
          // gate itself creates. Drop them; the gap is reported instead.
          // #1586: unless the scanner has since published for exactly these
          // bytes — `droppedAuxiliaryServerIds` is the one frozen answer the
          // coverage naming and the merged binding read too.
          ...spawned.flatMap((entry) => droppedAuxiliaryServerIds.has(entry.info.id) ? [] : attributeDiagnostics(entry.info.id, answerAtMerge.get(entry.client).diags)),
          ...carriedAuxiliary.flatMap((entry) => attributeDiagnostics(entry.serverId, entry.diags))
        ]);
      };
      let collected = options.collectDiagnostics ? mergeCollected(tsserverSyncConfirmed) : void 0;
      let syncConfirmed = tsserverSyncConfirmed !== void 0;
      const syncClient = primaryEntries[0]?.client;
      if (diagnosticsTimedOut && tsserverSyncEligible && !unreadableReply && // #5895 r11 (Greptile ALH-f): after the caller's abort no new wait
      // starts on this touch: an Escape must not buy a second wait. A
      // death still asks: the dead client refuses at once.
      // r12: the touch's own captured signal, never the ambient slot, which
      // the tool_result hook clears once the Escape resolves.
      touchAbortSignal?.aborted !== true && syncClient !== void 0 && collected !== void 0 && // #6015: the primary said nothing of an error; an auxiliary's findings
      // beside it do not answer for the primary.
      publicationLeavesErrorsOpen(syncClient.getDiagnostics(filePath))) {
        try {
          const syncResult = await attemptTsserverSyncDiagnostics(filePath, tsserverSyncChannel(syncClient, syncDeadlineAt, touchAbortSignal), contentHash2);
          if (syncResult !== void 0) {
            missedWaitPrimaryIds = missedWaitPrimaryIds.filter((id) => id !== primaryEntries[0]?.info.id);
            diagnosticsTimedOut = false;
            retractPrimaryTimeoutAttribution();
            syncConfirmed = true;
            collected = mergeCollected({
              diags: syncResult,
              publishedAt: Date.now()
            });
            logLatency({
              type: "phase",
              phase: "lsp_tsserver_sync_confirm",
              filePath: normalizedPath,
              durationMs: Date.now() - startedAt,
              metadata: {
                source,
                clientScope,
                diagnosticsMode,
                mode: "end-of-wait",
                confirmedDiagnosticCount: syncResult.length
              }
            });
          }
        } catch {
        }
      }
      if (diagnosticsTimedOut && // #1549: primary-scoped, like the aggregate gate. `spawned.length === 1`
      // below means the one server IS the primary, so this is the same condition
      // written in the vocabulary the rest of the merge now uses.
      !primaryNotifyWriteTimedOut && // #3187: the warm-up is sync-ELIGIBLE now, and eligibility alone must
      // not cost it this fallback. For a collecting touch the exclusion is
      // #707's contract (the end-of-wait retry above is typescript's second
      // chance, and failing it stays inconclusive); the warm-up collects
      // nothing, so that retry's `collected !== undefined` precondition can
      // never hold for it and the exclusion would leave a server whose
      // `typescript.tsserverRequest` is unavailable stranded inconclusive —
      // a #744 warm-up failure, its retry, and a SKIPPED sweep group, where
      // today it is certified clean. Reaching here at all means the race
      // produced no answer, so this decides nothing the sync already decided.
      (!tsserverSyncEligible || isWarmupTouch) && clientScope === "primary" && spawned.length === 1 && getStrategy(spawned[0].client.serverId, spawned[0].client.getLaunchVariant?.()).silentOnClean === true) {
        try {
          const snapshots = await this.getCapabilitySnapshots(filePath);
          const [primary] = spawned;
          const silent2 = primary && silentServerOf(primary, classifyCascadeWaitTier(this, filePath, snapshots) === "tier3-silent", snapshots.find((s) => s.serverId === primary.client.serverId));
          if (silent2 && await judgeSilence([silent2])) {
            diagnosticsTimedOut = false;
            retractPrimaryTimeoutAttribution();
            if (collected !== void 0)
              collected = mergeLspDiagnostics([]);
            logLatency({
              type: "phase",
              phase: "lsp_silent_clean_confirm",
              filePath: normalizedPath,
              durationMs: Date.now() - startedAt,
              metadata: {
                source,
                clientScope,
                diagnosticsMode,
                serverId: primary?.client.serverId
              }
            });
          }
        } catch {
        }
      }
      const silentOnMissingModule = options.collectDiagnostics === true ? await this.primariesSilentOnMissingModule(filePath, spawned) : { ids: [] };
      const progressPrimaryServerIds = spawned.filter((entry) => {
        if (isAuxiliary(entry.info))
          return false;
        if ((entry.client.getDiagnostics?.(filePath)?.length ?? 0) > 0)
          return false;
        if (entry.client.hasActiveProgress?.() === true)
          return true;
        if (entry.client.missesPushedFinding?.(filePath) === true)
          return true;
        const { progressBeginGraceMs: grace, workDoneProgress } = getStrategy(entry.info.id, entry.client.getLaunchVariant?.());
        if (workDoneProgress === true && entry.client.hasPendingPublication?.(filePath) === true)
          return true;
        if (grace === void 0)
          return false;
        const changedAtMs = entry.client.getDocumentChangedAtMs?.(filePath) ?? entry.client.getSentContent?.(filePath)?.changedAtMs;
        return changedAtMs !== void 0 && Date.now() - changedAtMs < grace;
      }).map((entry) => entry.info.id);
      if (options.collectDiagnostics === true) {
        this.markInFlightPrimaries(filePath, resolvedPrimaryRoots, spawned, startedAt, options);
        for (const entry of spawned) {
          if (isAuxiliary(entry.info))
            continue;
          const serverId = entry.info.id;
          const marked = hasPendingAuxiliaryCoverage(filePath, serverId, options.sessionId);
          if (marked && supersededServerIds.includes(serverId))
            continue;
          const inline = answerAtMerge.get(entry.client);
          const strategy = getStrategy(serverId, entry.client.getLaunchVariant?.());
          const missed = missedWaitPrimaryIds.includes(serverId);
          const owed = inline.diags.length === 0 && (missed || strategy.workDoneProgress === true);
          const silentClean = owed && missed && !diagnosticsUnansweredPrimaryServerIds.includes(serverId);
          if (silentClean)
            entry.client.noteSilenceReadClean?.(filePath);
          if (!owed && !marked && options.sessionId === void 0 && options.explicitQuery !== true)
            continue;
          const noAnswerDue = owed && missed && (silentClean || measuredQuietWindowMs(strategy) !== void 0 && entry.client.hasPendingPublication?.(filePath) !== true && entry.client.hasUnwithdrawnPushFindings?.(filePath) === true);
          markPendingLatePrimaryCoverage(filePath, [serverId], startedAt, captureAuxPublicationBacklog(entry.client, filePath), options.sessionId, noAnswerDue, owed ? void 0 : {
            publishedAtMs: entry.client.hasActiveProgress?.() === true ? void 0 : inline.publishedAt,
            keys: convertLspDiagnostics(inline.diags, filePath).map(lateFindingKey)
          }, entry.client.getDocumentChangedAtMs?.(filePath), {
            saved: options.saved === true,
            silent: options.silent === true
          }, documentIsOpenOn(entry.client, filePath));
        }
      }
      const verdict = resolveTouchVerdict({
        progressServerIds: progressPrimaryServerIds,
        missingModuleServerIds: silentOnMissingModule.ids,
        missingModulePath: silentOnMissingModule.path,
        unavailablePrimaryServerIds,
        disabledPrimaryServerIds: unanswered.disabledServerIds,
        primaryUnavailableCause: unanswered.cause,
        primaryNotifyWriteTimedOutServerIds,
        diagnosticsTimedOut,
        diagnosticsUnansweredServerIds: diagnosticsUnansweredPrimaryServerIds,
        loadingServerIds: [...loadingExpiredServerIds],
        loadFailedServerIds: [...loadFailedExpiredServerIds],
        ...loadFailureDetail !== void 0 && { loadFailureDetail }
      });
      const inconclusive = verdict.inconclusive;
      const skippedAuxiliaries = collected !== void 0 ? await this.skippedAuxiliaryServerIds(filePath, clientScope, options, spawned) : { brokenSkippedServerIds: [], policySkippedServerIds: [] };
      const brokenSkippedServerIds = skippedAuxiliaries.brokenSkippedServerIds;
      const policySkippedServerIds = skippedAuxiliaries.policySkippedServerIds;
      const auxNoAnswerServerIds = spawned.filter((entry) => isAuxiliary(entry.info) && (diagnosticsUnansweredServerIds.includes(entry.info.id) || notifyWriteTimedOutServerIds.includes(entry.info.id)) && !auxCoveredAtMerge.has(entry.info.id)).map((entry) => entry.info.id);
      const unconfirmedServerIds = [
        .../* @__PURE__ */ new Set([
          ...auxUnconfirmedServerIds ?? [],
          ...auxNoAnswerServerIds,
          ...uncoveredDeferredServerIds,
          // #6041: the merge dropped these findings after the wait's row read
          // them answered, so the touch cannot speak for the scanner.
          ...unboundAuxiliaryServerIds,
          ...brokenSkippedServerIds,
          ...policySkippedServerIds
        ])
      ].filter((serverId) => !auxCoveredAtMerge.has(serverId));
      const coverageGap = unconfirmedServerIds.length > 0;
      if (brokenSkippedServerIds.length > 0 || policySkippedServerIds.length > 0 || uncoveredDeferredServerIds.length > 0 || // #1549: the auxiliary deadline misses that used to surface as a blanket
      // `inconclusive` need their own row now that the touch reports usable
      // findings — otherwise the fix would remove the only record of the blackout.
      auxNoAnswerServerIds.length > 0) {
        const configFailureSuffix = (serverId) => {
          const failure = spawned.find((entry) => entry.info.id === serverId)?.client.getConfigLoadFailure?.();
          return failure ? ` (server reported: ${failure})` : "";
        };
        for (const serverId of unconfirmedServerIds) {
          const reasons = [
            brokenSkippedServerIds.includes(serverId) && "breaker skip",
            policySkippedServerIds.includes(serverId) && "root policy skip",
            uncoveredDeferredServerIds.includes(serverId) && "deferred resync",
            auxNoAnswerServerIds.includes(serverId) && // #4764: WHY it did not answer, when the server said so itself
            // (a failed config load reads like a timeout otherwise).
            `no diagnostics answer${configFailureSuffix(serverId)}`
          ].filter(Boolean);
          incrementDegradationCount({
            kind: "lsp-scanner-coverage-gap",
            subject: `${serverId}:${normalizedPath}`,
            reason: reasons.join(", ") || "scanner coverage gap"
          });
        }
        emitBounded("lsp_scanner_coverage_gap", `${source}:${normalizedPath}`, {
          filePath: normalizedPath,
          durationMs: Date.now() - startedAt,
          metadata: {
            source,
            clientScope,
            ...brokenSkippedServerIds.length > 0 && {
              brokenSkippedServerIds
            },
            ...policySkippedServerIds.length > 0 && {
              policySkippedServerIds
            },
            // #1586: the deferrals this touch is actually uncovered for. The
            // gate action keeps its own record in `lsp_notify_resync_deferred`;
            // this row exists to prove a blackout, and a scanner already bound
            // to these bytes is not one.
            ...uncoveredDeferredServerIds.length > 0 && {
              deferredResyncServerIds: uncoveredDeferredServerIds
            },
            ...auxNoAnswerServerIds.length > 0 && { auxNoAnswerServerIds }
          }
        });
      }
      const notifyTimedOutServerIds = new Set(notifyWriteTimedOutServerIds);
      const uncoveredServerIds = new Set(unconfirmedServerIds);
      if (diagnosticsMode !== "none" && !diagnosticsTimedOut) {
        for (const entry of spawned) {
          if (notifyTimedOutServerIds.has(entry.info.id))
            continue;
          if (uncoveredServerIds.has(entry.info.id))
            continue;
          const key = await this.demonstratedReadyKeyFor(entry.info, filePath);
          if (key && this.state.clients.get(key) === entry.client)
            this.markDemonstratedReadyKey(key);
        }
      }
      if (collected !== void 0 && !inconclusive && !coverageGap) {
        const normalizedKey = normalizeMapKey(filePath);
        if (collected.length > 0) {
          this.lastKnownDiagnostics.set(normalizedKey, collected);
          this.lastKnownContentHash.set(normalizedKey, this.hashContent(content));
        } else {
          this.lastKnownDiagnostics.delete(normalizedKey);
          this.lastKnownContentHash.delete(normalizedKey);
        }
      }
      const result = { diags: collected ?? [] };
      if (collected !== void 0 && isTierAwareCascadeEnabled()) {
        const coldSpawnServerIds = [
          .../* @__PURE__ */ new Set([...spawnedByThisTouchServerIds, ...joinedSpawnServerIds])
        ];
        if (coldSpawnServerIds.length > 0) {
          result.coldSpawnServerIds = coldSpawnServerIds;
        }
      }
      if (collected !== void 0 && auxCoveredAtMerge.size > 0) {
        result.answeredServerIds = [...auxCoveredAtMerge];
      }
      const primaryDiagnosticsUnsupported = diagnosticsUnsupportedServerIds.some((serverId) => spawned.some((entry) => entry.info.id === serverId && !isAuxiliary(entry.info)));
      if (diagnosticsUnsupportedServerIds.length > 0) {
        result.diagnosticsUnsupportedServerIds = diagnosticsUnsupportedServerIds;
      }
      if (collected !== void 0 && inconclusive) {
        result.inconclusive = true;
        if (verdict.inconclusiveServerIds) {
          result.inconclusiveServerIds = verdict.inconclusiveServerIds;
        }
        result.inconclusiveReason = verdict.inconclusiveReason;
        if (verdict.inconclusiveDetail !== void 0) {
          result.inconclusiveDetail = verdict.inconclusiveDetail;
        }
        if (verdict.disabledPrimaryServerIds) {
          result.disabledPrimaryServerIds = verdict.disabledPrimaryServerIds;
        }
        if (verdict.primaryUnavailableCause) {
          result.primaryUnavailableCause = verdict.primaryUnavailableCause;
        }
      } else if (collected !== void 0 && primaryDiagnosticsUnsupported) {
        if (unconfirmedServerIds.length > 0) {
          result.unconfirmedServerIds = [...unconfirmedServerIds];
        }
      } else if (collected !== void 0 && coverageGap) {
        result.confirmation = "partial";
        result.unconfirmedServerIds = [...unconfirmedServerIds];
      } else if (collected !== void 0 && !primaryDiagnosticsUnsupported) {
        result.confirmation = "confirmed";
      }
      if (collected !== void 0) {
        result.primaryAnswered = !inconclusive && !primaryDiagnosticsUnsupported;
      }
      let binding;
      if (collected !== void 0) {
        binding = this.mergeBinding(
          filePath,
          // Optional-chain so a client without the getter (test doubles, a
          // partially-mocked client) yields "unknown" rather than throwing —
          // unknown preserves pre-#1095 behavior for that contributor.
          [
            // #1459/#1549: a contributor whose findings the merge DROPPED must
            // not decide the merged verdict either — its binding describes
            // bytes this result no longer contains.
            // #1586: read off the same frozen set the drop used. Filtering the
            // raw deferral set instead excluded the fingerprint of a
            // deferred-but-COVERED scanner whose findings the merge had just
            // kept, which diverges whenever the primary is version-less and
            // that scanner is the only contributor with a fingerprint.
            // #1095 (P3-b): a tsserver sync-confirmed answer is authoritative
            // for the current buffer but not tied to the publish-path
            // fingerprint, so the raced primary's publish binding is left out
            // ("unknown") and a stale one cannot demote it. #6015: the
            // auxiliaries beside it still compose.
            ...spawned.filter((entry) => !droppedAuxiliaryServerIds.has(entry.info.id) && !(syncConfirmed && entry === primaryEntries[0])).map((entry) => entry.client.getDiagnosticBinding?.(filePath)),
            ...carriedAuxiliary.map((entry) => entry.binding)
          ]
        );
        result.binding = binding;
      }
      if (collected !== void 0 && !syncConfirmed) {
        let reusedAnswer;
        for (const entry of spawned) {
          if (isAuxiliary(entry.info))
            continue;
          if (notifyWriteTimedOutServerIds.includes(entry.info.id))
            continue;
          const versionBeforeTouch = diagnosticBaselines.get(entry.client);
          const merged = answerAtMerge.get(entry.client);
          if (versionBeforeTouch !== void 0 && merged?.pathVersion !== void 0 && merged.pathVersion > versionBeforeTouch)
            continue;
          const publishedAt = merged?.publishedAt;
          if (publishedAt === void 0)
            continue;
          if (reusedAnswer === void 0 || publishedAt < reusedAnswer.publishedAt) {
            reusedAnswer = {
              serverId: entry.info.id,
              publishedAt,
              ...serverTraits(entry.info).resendRecheck === "rechecks" && {
                rechecks: true
              }
            };
          }
        }
        if (reusedAnswer)
          result.reusedAnswer = reusedAnswer;
      }
      const lateDeliveryPending = unconfirmedServerIds.filter((serverId) => (lateDeliveryServerIds ?? []).includes(serverId));
      if (lateDeliveryPending.length > 0) {
        result.deferredServerIds = lateDeliveryPending;
      }
      if (supersededServerIds.length > 0) {
        result.supersededServerIds = supersededServerIds;
      }
      logLatency({
        type: "phase",
        phase: "lsp_touch_file",
        filePath: normalizedPath,
        durationMs: Date.now() - startedAt,
        metadata: {
          serverCountReady: spawned.length,
          // #6172: name the servers this touch waited on, as the
          // `lsp_diagnostics_timeout` row does, so per-server touch
          // latency is readable from the field log.
          serverIds: spawned.map((e) => e.info.id),
          clientScope,
          diagnosticsMode,
          source,
          failureKind: "success",
          collectedDiagnostics: collected?.length,
          // #1095: observability so an unbinding server is diagnosable —
          // "bound" (matches disk) / "mismatch" (diverged) / "unknown"
          // (version-less server or disk unreadable). Absent for non-collecting
          // touches (no merged result to bind).
          ...binding !== void 0 && {
            bindingState: bindingStateLabel(binding.boundToCurrentDisk)
          },
          notifySkipped,
          notifyWriteTimedOut,
          // #743: per-server detail — which servers' writes actually timed out.
          // Absent when none did. `notifyWriteTimedOut` is the file-level "at
          // least one" summary.
          ...notifyWriteTimedOutServerIds.length > 0 && {
            notifyWriteTimedOutServerIds
          },
          // #3481: servers that did not send this touch's content (a later
          // read won, the path was closing or renamed away, or the client
          // was dead, #3543). Absent when none.
          ...supersededServerIds.length > 0 && { supersededServerIds },
          ...savedServerIds.length > 0 && { savedServerIds },
          diagnosticsTimedOut,
          inconclusive,
          // #1549: the attribution the issue's observability contract asks for —
          // WHICH primary made the touch inconclusive and which deadline it missed
          // (`notify-write` vs `diagnostics-wait`, or `mixed`). Absent on a
          // conclusive touch, which blames nobody.
          ...verdict.inconclusiveServerIds && {
            inconclusiveServerIds: verdict.inconclusiveServerIds
          },
          ...verdict.inconclusiveReason && {
            inconclusiveReason: verdict.inconclusiveReason
          },
          ...verdict.inconclusiveDetail !== void 0 && {
            inconclusiveDetail: verdict.inconclusiveDetail
          },
          // #1470: the touch's own honesty verdict, so a `cut_off` row in
          // `lsp_aux_wait_outcome` can be joined to the touch that produced it and
          // shown NOT to have claimed confirmation for that server's coverage.
          // Absent for a non-collecting touch, which claims nothing either way.
          ...result.confirmation !== void 0 && {
            confirmation: result.confirmation
          },
          // #6083: the shared primary-answer verdict, beside `confirmation`
          // so a forensic sweep can tell an unpublished-primary touch
          // (no confirmation, primaryAnswered:false) from a partial one.
          ...result.primaryAnswered !== void 0 && {
            primaryAnswered: result.primaryAnswered
          },
          // R8 (#714): server ids of auxiliaries whose push wait was cut off by
          // the aux grace window (primary settled clean + aux timed out in grace).
          // Absent when no aux was cut off. These servers' diagnostics are
          // advisory-only and will surface on the next edit from their cache.
          ...auxCutOffServerIds !== void 0 && { auxCutOffServerIds },
          // #1493: the full set the confirmation was narrowed on — the cut-off
          // ids plus every auxiliary that stayed silent with nothing published
          // for this content. Absent when the touch speaks for every server.
          // This is the join key for the issue's observability contract: a
          // `silent` row in `lsp_aux_wait_outcome` must appear here, on a touch
          // whose `confirmation` is `"partial"`.
          ...auxUnconfirmedServerIds !== void 0 && {
            auxUnconfirmedServerIds
          },
          // #1459: scanners this touch does not speak for because their breaker
          // was open, or because the resync gate deferred their write. Separate
          // fields because these two doors open BEFORE any wait, so neither can
          // appear in an `lsp_aux_wait_outcome` row on the sweep path. Absent
          // when every configured scanner got this content — #1586 included: a
          // deferred scanner already bound to these bytes is covered, so it is not
          // named here either. The gate's own action is recorded regardless, in
          // `lsp_notify_resync_deferred`.
          ...brokenSkippedServerIds.length > 0 && { brokenSkippedServerIds },
          ...policySkippedServerIds.length > 0 && { policySkippedServerIds },
          ...uncoveredDeferredServerIds.length > 0 && {
            deferredResyncServerIds: uncoveredDeferredServerIds
          },
          // #2810: the scanners this touch promised late delivery for, so a
          // field query can join the promise to the pending pair that has to
          // honour it — and tell it apart from `deferredResyncServerIds`
          // above, which is the door that opened BEFORE any wait and has no
          // delivery path at all.
          ...lateDeliveryPending.length > 0 && {
            lateDeliveryServerIds: lateDeliveryPending
          },
          // #1549: auxiliaries whose own deadline lapsed — the wait produced no
          // publication, or the notify write never landed. Distinct from the fields
          // above (a different door) and from `auxUnconfirmedServerIds` (derived
          // from aux wait-outcome rows, which a non-collecting touch never emits).
          ...auxNoAnswerServerIds.length > 0 && { auxNoAnswerServerIds }
        }
      });
      return result;
    } finally {
      for (const lease of leaseKeys)
        this.clientRegistry.releaseClientLease(lease.key, lease.server);
    }
  }
  /**
   * #2052: the file's nearest marker root, but ONLY when the file is outside
   * every initialized session cwd. Returns undefined (no decline) otherwise.
   *
   * The cheap registry test runs FIRST so an in-session file — the hot path —
   * pays one bounded map walk and never the `server.root()` filesystem walks.
   */
  async findOutsideProjectRoot(filePath) {
    if (!this.clientRegistry.fileIsOutsideRegisteredRoots(filePath))
      return void 0;
    if (this.clientRegistry.analysisRootModeForFile(filePath) === "adopted")
      return void 0;
    const candidates = await Promise.all(this.serversWithLiveReaderRoots(filePath).map((server) => server.root(filePath)));
    return candidates.find((candidate) => typeof candidate === "string" && candidate !== "");
  }
  /**
   * #2052: one bounded record per normalized foreign root per session.
   *
   * `operation` is a PARAMETER, not a constant: `touchFile` and
   * `getDiagnostics` both decline here, and a record that always claimed
   * "touchFile" would erase which call site actually refused — the
   * discriminating identity a bounded record has to preserve. The ledger's
   * rising edge is keyed on the root, so many files under one foreign root
   * still collapse to a single detailed row.
   *
   * #5954: the record shows the path and the roots as the gate held them,
   * never re-normalised for display. Normalising both sides here once printed
   * two equal paths while the gate, comparing other spellings, declined.
   */
  recordOutsideRootDecline(filePath, nearestRoot, operation) {
    const root = normalizeMapKey(nearestRoot);
    emitBounded("lsp_capability_skip", root, {
      filePath,
      durationMs: 0,
      metadata: {
        operation,
        nearestMarkerRoot: nearestRoot,
        sessionRoots: getSessionRootsForTelemetry().join(", "),
        identity: root
      }
    }, {
      ledgerKind: "lsp-capability-skip",
      risingEdgePer: "identity",
      reason: `declined LSP root outside session cwd: ${root}`
    });
  }
  /**
   * Get diagnostics for a file
   */
  getDiagnosticsHealth(filePath) {
    return this.lastDiagnosticsHealth.get(normalizeMapKey(filePath));
  }
  /**
   * Return whatever LSP diagnostics were last cached for this file without
   * triggering a fresh open / wait / merge. Returns `undefined` when nothing
   * was ever cached; callers should treat that as distinct from "cached but
   * empty" (`[]`), which means LSP confirmed no diagnostics last time.
   *
   * Intended for hot-path consumers (e.g. actionable-warnings at turn_end)
   * that already paid for a `touchFile` during dispatch and just want to
   * read the result without a second LSP round trip.
   *
   * Pass `expectedContentHash` (sha256 of the current file bytes) to guard
   * against staleness: the entry is returned only when it was primed by a
   * `touchFile` for the *same* content. On mismatch — or for an entry written
   * without content (the service-level merge) — this returns `undefined` so the
   * caller does a fresh check instead of serving a previous turn's diagnostics.
   * Omit it for display consumers (the widget) that accept last-known.
   */
  getLastKnownDiagnostics(filePath, expectedContentHash) {
    const normalizedKey = normalizeMapKey(filePath);
    if (expectedContentHash !== void 0) {
      const knownHash = this.lastKnownContentHash.get(normalizedKey);
      if (knownHash === void 0 || knownHash !== expectedContentHash) {
        return void 0;
      }
    }
    return this.lastKnownDiagnostics.get(normalizedKey);
  }
  async getDiagnostics(filePath, diagnosticsMode = "full", excludeServerIds) {
    const normalizedPath = normalizeMapKey(filePath);
    const outsideRoot = await this.findOutsideProjectRoot(filePath);
    if (outsideRoot) {
      this.recordOutsideRootDecline(filePath, outsideRoot, "getDiagnostics");
      return [];
    }
    if (this.checkDestroyed()) {
      this.lastDiagnosticsHealth.set(normalizedPath, {
        health: "destroyed",
        failureKind: "destroyed",
        serverCountAttempted: 0,
        serverCountReady: 0,
        candidateServerIds: getServersForFileWithConfig(filePath).map((s) => s.id),
        mergedCount: 0,
        dedupDroppedCount: 0,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      return [];
    }
    const startedAt = Date.now();
    const candidateServerIds = aggregateServersForFile(filePath).flatMap((s) => excludeServerIds?.has(s.id) ? [] : [s.id]);
    const resolvedPrimaryRoots = /* @__PURE__ */ new Map();
    const trustRefusedServerIds = /* @__PURE__ */ new Set();
    const { clients: spawned, serverCountAttempted } = await this.getClientsForFile(filePath, excludeServerIds, resolvedPrimaryRoots, void 0, false, trustRefusedServerIds);
    if (spawned.length === 0) {
      const stored = this.lastKnownDiagnostics.get(normalizedPath);
      const notCandidates = /* @__PURE__ */ new Set();
      for (const d of stored ?? []) {
        const id = d.serverId ?? findAuxiliaryProfileForSource(d.source)?.serverId;
        if (id && !candidateServerIds.includes(id))
          notCandidates.add(id);
      }
      const stale = stored && dropExcludedServers({ diagnostics: stored }, notCandidates).diagnostics;
      const failureKind2 = stale?.length ? "no_clients_stale" : "no_clients";
      const unanswered2 = unansweredPrimaries(spawned, resolvedPrimaryRoots, filePath, trustRefusedServerIds);
      const unavailablePrimaryServerIds2 = unanswered2.serverIds;
      this.lastDiagnosticsHealth.set(normalizedPath, {
        health: failureKind2,
        failureKind: failureKind2,
        serverCountAttempted,
        serverCountReady: 0,
        candidateServerIds,
        mergedCount: stale?.length ?? 0,
        dedupDroppedCount: 0,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
        unavailablePrimaryServerIds: unavailablePrimaryServerIds2,
        ...unanswered2.disabledServerIds.length > 0 && {
          disabledPrimaryServerIds: unanswered2.disabledServerIds
        },
        ...unavailablePrimaryServerIds2.length > 0 && {
          primaryUnavailableCause: unanswered2.cause
        }
      });
      logLatency({
        type: "phase",
        phase: "lsp_diagnostics_aggregate",
        filePath: normalizedPath,
        durationMs: Date.now() - startedAt,
        metadata: {
          serverCountAttempted,
          serverCountReady: 0,
          mergedCount: stale?.length ?? 0,
          dedupDroppedCount: 0,
          failureKind: failureKind2,
          health: failureKind2,
          servers: [],
          ...unavailablePrimaryServerIds2.length > 0 && {
            unavailablePrimaryServerIds: unavailablePrimaryServerIds2
          }
        }
      });
      return stale ?? [];
    }
    const clientWaits = spawned.map(async (entry) => {
      const waitStart = Date.now();
      const launchVariant = entry.client.getLaunchVariant?.();
      const strategy = getStrategy(entry.info.id, launchVariant);
      let outcome = await entry.client.waitForDiagnostics(filePath, strategy.aggregateWaitMs);
      let diagnostics = entry.client.getDiagnostics(filePath);
      const firstWaitMs = Date.now() - waitStart;
      if (strategy.expectSemanticSecondPush && diagnostics.length === 0 && firstWaitMs < DIAGNOSTICS_SEMANTIC_SETTLE_THRESHOLD_MS) {
        outcome = await entry.client.waitForDiagnostics(filePath, DIAGNOSTICS_SEMANTIC_SETTLE_WAIT_MS);
        diagnostics = entry.client.getDiagnostics(filePath);
      }
      return {
        answered: outcome === "answered" || diagnostics.length > 0,
        serverId: entry.info.id,
        launchVariant,
        waitMs: Date.now() - waitStart,
        diagnosticCount: diagnostics.length,
        diagnostics
      };
    });
    const graceMs = diagnosticsMode === "document" ? 0 : EARLY_UNBLOCK_GRACE_MS;
    const earlyUnblockOn = diagnosticsMode === "document" || EARLY_UNBLOCK_GRACE_MS > 0;
    const diagDescriptors = spawned.map((entry) => {
      if (!isAuxiliary(entry.info))
        return { role: entry.info.role };
      const strategy = getStrategy(entry.info.id, entry.client.getLaunchVariant?.());
      return { role: entry.info.role, budgetMs: strategy.aggregateWaitMs };
    });
    const perServer = await raceToCompletion(clientWaits, (results) => earlyUnblockOn && results.some((r) => r.diagnosticCount > 0 || getStrategy(r.serverId, r.launchVariant).seedFirstPush), {
      timeoutMs: Math.max(...spawned.map((entry) => getStrategy(entry.info.id, entry.client.getLaunchVariant?.()).aggregateWaitMs)),
      graceMs,
      descriptors: diagDescriptors,
      // #1458 S2: ceiling, not a flat wait — each auxiliary's own
      // budgetMs (above) determines the actual per-touch grace up to
      // this cap. Matches touchFile's ceiling, and names the shared
      // constant instead of repeating its value (#1488).
      auxGraceMs: readEnvAuxGraceMs() ?? DEFAULT_AUX_GRACE_CEILING_MS
    });
    const earlyUnblockedCount = spawned.length - perServer.length;
    const perServerFull = spawned.map((entry) => {
      const found = perServer.find((r) => r.serverId === entry.info.id);
      return found ?? {
        answered: false,
        serverId: entry.info.id,
        launchVariant: entry.client.getLaunchVariant?.(),
        waitMs: getStrategy(entry.info.id, entry.client.getLaunchVariant?.()).aggregateWaitMs,
        diagnosticCount: 0,
        diagnostics: []
      };
    });
    const merged = [];
    const seen = /* @__PURE__ */ new Set();
    let answeredCount = 0;
    for (const entry of perServerFull) {
      if (entry.answered)
        answeredCount++;
      for (const diagnostic of entry.diagnostics) {
        const key = [
          diagnostic.range.start.line,
          diagnostic.range.start.character,
          diagnostic.message
        ].join(":");
        if (seen.has(key))
          continue;
        seen.add(key);
        merged.push({ ...diagnostic, serverId: entry.serverId });
      }
    }
    const rawCount = perServerFull.reduce((sum, entry) => sum + entry.diagnosticCount, 0);
    const serversWithDiagnostics = perServerFull.filter((entry) => entry.diagnosticCount > 0).length;
    const unanswered = unansweredPrimaries(spawned, resolvedPrimaryRoots, filePath, trustRefusedServerIds);
    const unavailablePrimaryServerIds = unanswered.serverIds;
    const timedOut = answeredCount === 0;
    const partialTimeout = answeredCount > 0 && answeredCount < spawned.length;
    const failureKind = timedOut ? "timeout" : merged.length === 0 ? "ok_empty" : "success";
    this.lastDiagnosticsHealth.set(normalizedPath, {
      health: failureKind === "success" ? "ok" : "ok_empty",
      failureKind,
      partialTimeout,
      serverCountAttempted,
      serverCountReady: perServerFull.length,
      candidateServerIds,
      mergedCount: merged.length,
      dedupDroppedCount: rawCount - merged.length,
      checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
      unavailablePrimaryServerIds,
      ...unanswered.disabledServerIds.length > 0 && {
        disabledPrimaryServerIds: unanswered.disabledServerIds
      },
      ...unavailablePrimaryServerIds.length > 0 && {
        primaryUnavailableCause: unanswered.cause
      }
    });
    logLatency({
      type: "phase",
      phase: "lsp_diagnostics_aggregate",
      filePath: normalizedPath,
      durationMs: Date.now() - startedAt,
      metadata: {
        serverCountAttempted,
        serverCountReady: perServerFull.length,
        serverCountWithDiagnostics: serversWithDiagnostics,
        mergedCount: merged.length,
        dedupDroppedCount: rawCount - merged.length,
        earlyUnblockedCount,
        diagnosticsMode,
        failureKind,
        partialTimeout,
        health: failureKind === "success" ? "ok" : "ok_empty",
        servers: perServerFull.map((entry) => ({
          id: entry.serverId,
          waitMs: entry.waitMs,
          diagnosticCount: entry.diagnosticCount
        })),
        // #4322: present only when auxiliaries alone answered.
        ...unavailablePrimaryServerIds.length > 0 && {
          unavailablePrimaryServerIds
        }
      }
    });
    if (merged.length > 0) {
      this.lastKnownDiagnostics.set(normalizedPath, merged);
    } else if (!timedOut && !partialTimeout) {
      this.lastKnownDiagnostics.delete(normalizedPath);
    }
    this.lastKnownContentHash.delete(normalizedPath);
    return merged;
  }
  /**
   * Delegates to {@link hashDiagnosticContent} rather than re-hashing here. Every
   * comparison this hash takes part in (`publishedThisContent`, the carried-aux
   * check, the last-known content guard) is against a hash the client produced
   * with that function, so the two implementations must agree byte for byte —
   * a duplicate is a silent divergence waiting for one of them to be tuned.
   */
  hashContent(content) {
    return hashDiagnosticContent(content);
  }
  /**
   * #1095: compose the content `binding` for a merged diagnostics result across
   * the clients that contributed to it (primary + any auxiliaries). Verifies
   * each contributor's stored binding against current disk lazily (memoized per
   * file+mtime by {@link diskBindingCache}) and composes per
   * {@link composeBoundToCurrentDisk}: ANY contributor mismatches disk → false;
   * else all "unknown" (or no contributors) → "unknown"; else true. The
   * surfaced version/contentHash come from the first contributor that carries
   * them — informational only; the load-bearing field is `boundToCurrentDisk`.
   * #1104: `version` and `contentHash` are tracked INDEPENDENTLY (not gated on
   * the same contributor carrying both) — a pull-sourced binding deliberately
   * has no `version` (the pull protocol has no version-echo concept) but does
   * carry a real `contentHash`; gating the latter on the former would silently
   * drop it here even though `boundToCurrentDisk` above already used it.
   */
  mergeBinding(filePath, stored) {
    const verdicts = [];
    let version;
    let contentHash2;
    for (const entry of stored) {
      verdicts.push(this.diskBindingCache.boundToCurrentDisk(filePath, entry ?? {}));
      if (version === void 0 && entry?.version !== void 0) {
        version = entry.version;
      }
      if (contentHash2 === void 0 && entry?.contentHash !== void 0) {
        contentHash2 = entry.contentHash;
      }
    }
    return {
      version,
      contentHash: contentHash2,
      boundToCurrentDisk: composeBoundToCurrentDisk(verdicts)
    };
  }
  /**
   * Navigation: go to definition
   */
  async definition(filePath, line, character) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().definition) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for definition");
    }
    return spawned.client.definition(filePath, line, character);
  }
  /**
   * Navigation: go to the type definition of the symbol at a position
   */
  async typeDefinition(filePath, line, character) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().typeDefinition) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for typeDefinition");
    }
    return spawned.client.typeDefinition(filePath, line, character);
  }
  /**
   * Navigation: go to the declaration of the symbol at a position
   */
  async declaration(filePath, line, character) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().declaration) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for declaration");
    }
    return spawned.client.declaration(filePath, line, character);
  }
  /**
   * Navigation: find all references
   */
  async references(filePath, line, character, includeDeclaration = true) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().references) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for references");
    }
    return spawned.client.references(filePath, line, character, includeDeclaration);
  }
  /**
   * Navigation: hover info
   */
  async hover(filePath, line, character) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return null;
    if (!spawned.client.getOperationSupport().hover) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for hover");
    }
    return spawned.client.hover(filePath, line, character);
  }
  /**
   * Navigation: signature help at cursor position
   */
  async signatureHelp(filePath, line, character) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return null;
    if (!spawned.client.getOperationSupport().signatureHelp) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for signatureHelp");
    }
    return spawned.client.signatureHelp(filePath, line, character);
  }
  /**
   * Navigation: symbols in document
   */
  async documentSymbol(filePath) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().documentSymbol) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for documentSymbol");
    }
    return spawned.client.documentSymbol(filePath);
  }
  /**
   * Resolves "the target client" for a workspace-scope query that has no
   * filePath to route through `getClientForFile`. `state.clients` is keyed
   * `${serverId}:${root}` in spawn order, not role order, so an auxiliary
   * scanner (ast-grep, opengrep, zizmor, ...) that happens to spawn first in
   * a polyglot workspace used to win every no-filePath query outright (#1812
   * — a supporting primary server spawned later never got a look-in). Scans
   * for the first LIVE client matching `predicate` (when given), preferring
   * any primary (non-auxiliary) match over an auxiliary one — the same
   * primary-over-auxiliary preference `getClientForFile` encodes via its
   * `!isAuxiliary` filter (this file, `getClientForFile`) and
   * `getAliveServerIds` groups by. `isAlive()` is required for BOTH the
   * preferred and fallback candidate — mirrors `getCapabilitySnapshots`'s
   * own no-filePath branch (this file, ~line 5868), whose liveness filter
   * this helper otherwise duplicates; without it a dead primary would win
   * over a live, answering auxiliary. Role is read from the map key's
   * `serverId` prefix through `getServerById` against `LSP_SERVERS`, the
   * same single source of truth `getCapabilitySnapshots` already parses that
   * key from — never a second, hand-rolled role table. A `serverId` prefix
   * absent from `LSP_SERVERS` (should not happen in practice — every spawned
   * client's key is built from a known server's `id`) resolves to no server,
   * which `isAuxiliary` reads as `DEFAULT_LSP_SERVER_ROLE` and so falls
   * through to the primary branch: unknown treated as primary, never
   * silently dropped. Returns undefined only when NO live client
   * (primary or auxiliary) matches.
   */
  selectWorkspaceScopeClient(predicate) {
    let auxFallback;
    for (const [key, client] of this.state.clients) {
      if (!client.isAlive())
        continue;
      if (predicate && !predicate(client))
        continue;
      const separator = key.indexOf(":");
      const serverId = separator >= 0 ? key.slice(0, separator) : key;
      if (isAuxiliary(getServerById(serverId))) {
        if (!auxFallback)
          auxFallback = { client, serverId };
        continue;
      }
      return { client, serverId };
    }
    return auxFallback;
  }
  /**
   * Navigation: workspace-wide symbol search
   *
   * #1789: gated on the target server's advertised `workspaceSymbolProvider`
   * (the same `getOperationSupport().workspaceSymbol` single source of truth
   * `lsp-document-symbols.ts`'s documentSymbol gate reads — see clients/
   * lsp-document-symbols.ts:50).
   *
   * #1812: without a path, the no-filePath branch used to stop at
   * `state.clients`' first entry by insertion order regardless of whether it
   * supported `workspace/symbol` — an auxiliary spawned first silently ate
   * every query with `[]` and zero requests, even when a supporting primary
   * server was already spawned too. `selectWorkspaceScopeClient` now scans
   * for the first client that DOES support it, preferring a primary over an
   * auxiliary; only when none of the spawned clients support it does this
   * fall back to `[]`.
   */
  async workspaceSymbol(query, filePath, attribution) {
    if (filePath) {
      const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
      if (!spawned)
        return [];
      if (!spawned.client.getOperationSupport().workspaceSymbol)
        return [];
      return spawned.client.workspaceSymbol(query);
    }
    const target = this.selectWorkspaceScopeClient((client) => client.getOperationSupport().workspaceSymbol);
    if (!target)
      return [];
    if (attribution)
      attribution.workspaceSymbol = target.serverId;
    return target.client.workspaceSymbol(query);
  }
  /**
   * Commands advertised for workspace/executeCommand. If filePath is given,
   * the server for that file; otherwise the first active client, preferring
   * a primary over an auxiliary scanner spawned first (#1812 sweep — see
   * `selectWorkspaceScopeClient`).
   */
  async getAdvertisedCommands(filePath, attribution) {
    if (filePath) {
      const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
      if (!spawned)
        return [];
      return spawned.client.getAdvertisedCommands();
    }
    const first = this.selectWorkspaceScopeClient();
    if (!first)
      return [];
    if (attribution)
      attribution.getAdvertisedCommands = first.serverId;
    return first.client.getAdvertisedCommands();
  }
  /**
   * #6043: the settings tree the server for `filePath` was sent in
   * `workspace/didChangeConfiguration`, so a caller that reads a command reply
   * as diagnostics (`attemptTsserverSyncDiagnostics`) leaves out the codes the
   * operator excluded. Routed as `executeCommand` routes, to the file's own
   * client; `undefined` when there is none or it sent none.
   */
  async getSentSettings(filePath) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    return spawned?.client.getSentSettings?.();
  }
  /** #6549: the send the file's own server holds ({@link heldSendOn}). */
  async getHeldSend(filePath) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    return heldSendOn(spawned?.client, filePath);
  }
  /**
   * Run a server command via workspace/executeCommand (hardened: allowlisted by
   * advertisement in the client). If filePath is given, target that file's
   * server; otherwise the first active client, preferring a primary over an
   * auxiliary scanner spawned first (#1812 sweep — see
   * `selectWorkspaceScopeClient`).
   */
  async executeCommand(filePath, command, args, mutationContext, attribution) {
    if (filePath) {
      const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
      if (!spawned) {
        return { executed: false, reason: "no LSP server for file" };
      }
      return spawned.client.executeCommand(command, args, mutationContext);
    }
    const first = this.selectWorkspaceScopeClient();
    if (!first)
      return { executed: false, reason: "no active LSP server" };
    if (attribution)
      attribution.executeCommand = first.serverId;
    return first.client.executeCommand(command, args, mutationContext);
  }
  /**
   * #1640: run a read-only probe command against a server that is ALREADY
   * running for this file. Two hard guarantees the mutation-channel
   * `executeCommand` above cannot give a render-path probe:
   *
   * - **Never spawns.** It resolves the already-connected client map the way
   *   other read-only client-map lookups do, instead of routing through
   *   `getClientForFile` → `ensureClientForServer`. A probe that spawns a
   *   language-server fleet to answer a question about how to RENDER a
   *   diagnostic is a cost the caller never asked for — and under warm attach
   *   the freshly spawned server's answer would not even be the warm session's
   *   answer.
   * - **Never opens the mutation window.** `executeReadOnlyCommand` leaves
   *   `serverEditsAllowed` and `activeMutationContext` alone, so an in-flight
   *   real command's mutation context survives a concurrent probe.
   *
   * Returns `{executed:false}` — never a thrown error and never a spawn — when
   * no live client owns the file. Callers must read that as UNKNOWN.
   */
  async executeReadOnlyCommandOnLiveClient(filePath, command, args) {
    if (this.checkDestroyed()) {
      return { executed: false, reason: "lsp service destroyed" };
    }
    for (const server of this.serversWithLiveReaderRoots(filePath)) {
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        continue;
      const entry = this.state.clients.get(`${server.id}:${normalizeMapKey(root)}`);
      if (!entry?.isAlive())
        continue;
      const run = entry.executeReadOnlyCommand;
      if (typeof run !== "function")
        continue;
      if (!entry.getAdvertisedCommands().includes(command))
        continue;
      return run.call(entry, command, args);
    }
    return { executed: false, reason: "no live LSP server for file" };
  }
  /**
   * Capability snapshot for LSP operations.
   * If filePath is provided, probes that server. Without a filePath the
   * snapshot describes the whole workspace, so each capability is ORed
   * across every client `selectWorkspaceScopeClient` would consider.
   *
   * #1846: the no-filePath branch used to report ONE client's capabilities,
   * whichever `selectWorkspaceScopeClient()` returned with no predicate. In
   * a multi-primary workspace (say `json` spawned before `typescript`), a
   * first client that does not advertise `workspaceSymbolProvider` reported
   * the operation unsupported even though a later client advertises it. The
   * tool layer then refused the call before `workspaceSymbol()` — which
   * #1812 taught to find the supporting client — was ever reached
   * (tools/lsp-navigation.ts, the `runWorkspaceSymbolOperation` gate).
   *
   * Each capability resolves through `selectWorkspaceScopeClient` with a
   * per-capability predicate, so this answer is built from the SAME liveness
   * and primary-over-auxiliary rules that route the operation itself (see
   * `selectWorkspaceScopeClient`, this file). A dead client therefore cannot
   * contribute a capability nobody can execute. Capabilities the base client
   * already reports true are skipped, so the extra scans only run for the
   * capabilities it lacks.
   */
  async getOperationSupport(filePath, attribution) {
    if (filePath) {
      const spawned = await this.getClientForFile(filePath);
      if (!spawned)
        return null;
      const getter = spawned.client.getOperationSupport;
      if (typeof getter !== "function")
        return null;
      return getter();
    }
    const readable = (client) => typeof client.getOperationSupport === "function";
    const first = this.selectWorkspaceScopeClient(readable);
    if (!first)
      return null;
    const aggregate = { ...first.client.getOperationSupport() };
    const contributors = {};
    for (const capability of Object.keys(aggregate)) {
      if (aggregate[capability]) {
        contributors[capability] = first.serverId;
        continue;
      }
      const supporter = this.selectWorkspaceScopeClient((client) => readable(client) && Boolean(client.getOperationSupport()[capability]));
      if (supporter) {
        aggregate[capability] = true;
        contributors[capability] = supporter.serverId;
      }
    }
    if (attribution) {
      attribution.getOperationSupport = {
        baseClientId: first.serverId,
        contributors
      };
    }
    return aggregate;
  }
  /**
   * Capability snapshot for workspace diagnostics support.
   * If filePath is provided, probes that server; otherwise uses first active client.
   */
  async getCapabilitySnapshots(filePath, attribution) {
    if (this.checkDestroyed())
      return [];
    const snapshots = [];
    if (filePath) {
      const servers = this.serversWithLiveReaderRoots(filePath);
      for (const server of servers) {
        const root = await this.clientRegistry.resolveServerRoot(server, filePath);
        if (!root)
          continue;
        const client = this.state.clients.get(`${server.id}:${normalizeMapKey(root)}`);
        if (!client?.isAlive())
          continue;
        snapshots.push({
          serverId: server.id,
          root,
          operationSupport: client.getOperationSupport(),
          workspaceDiagnosticsSupport: client.getWorkspaceDiagnosticsSupport(),
          customServer: server.custom,
          diagnosticsPublished: this.state.diagnosticsPublished.has(server.id),
          diagnosticsUnsupported: this.state.diagnosticsUnsupported.has(server.id),
          advertisedCommands: client.getAdvertisedCommands(),
          rawCapabilityKeys: client.getRawCapabilityKeys?.() ?? [],
          textDocumentSave: textDocumentSaveOf(client),
          launchVariant: client.getLaunchVariant?.()
        });
      }
      return snapshots;
    }
    for (const [key, client] of this.state.clients) {
      if (!client.isAlive())
        continue;
      const separator = key.indexOf(":");
      const serverId = separator >= 0 ? key.slice(0, separator) : key;
      snapshots.push({
        serverId,
        root: client.root,
        operationSupport: client.getOperationSupport(),
        workspaceDiagnosticsSupport: client.getWorkspaceDiagnosticsSupport(),
        customServer: this.state.servers.get(serverId)?.custom,
        diagnosticsPublished: this.state.diagnosticsPublished.has(serverId),
        diagnosticsUnsupported: this.state.diagnosticsUnsupported.has(serverId),
        advertisedCommands: client.getAdvertisedCommands(),
        rawCapabilityKeys: client.getRawCapabilityKeys?.() ?? [],
        textDocumentSave: textDocumentSaveOf(client),
        launchVariant: client.getLaunchVariant?.()
      });
    }
    if (attribution) {
      attribution.getCapabilitySnapshots = {
        clientIds: snapshots.slice(0, WORKSPACE_ATTRIBUTION_CLIENT_CAP).map((snapshot) => snapshot.serverId),
        clientCount: snapshots.length
      };
    }
    return snapshots;
  }
  async getWorkspaceDiagnosticsSupport(filePath, attribution) {
    if (filePath) {
      const spawned = await this.getClientForFile(filePath);
      if (!spawned)
        return null;
      const getter2 = spawned.client.getWorkspaceDiagnosticsSupport;
      if (typeof getter2 !== "function")
        return null;
      return getter2();
    }
    const first = this.selectWorkspaceScopeClient();
    if (!first)
      return null;
    const getter = first.client.getWorkspaceDiagnosticsSupport;
    if (typeof getter !== "function")
      return null;
    if (attribution)
      attribution.getWorkspaceDiagnosticsSupport = first.serverId;
    return getter.call(first.client);
  }
  /**
   * Navigation: available code actions at position/range
   */
  async codeAction(filePath, line, character, endLine, endCharacter) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return void 0;
    if (!spawned.client.getOperationSupport().codeAction) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for codeAction");
    }
    return spawned.client.codeAction(filePath, line, character, endLine, endCharacter);
  }
  /**
   * Navigation: rename symbol at position
   */
  async rename(filePath, line, character, newName) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return null;
    if (!spawned.client.getOperationSupport().rename) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for rename");
    }
    return spawned.client.rename(filePath, line, character, newName);
  }
  async renameFile(oldFilePath, newFilePath, options) {
    const cwd = options.cwd;
    const apply = options.apply ?? false;
    await validateWorkspaceEdit({
      documentChanges: [
        {
          kind: "rename",
          oldUri: pathToUri(oldFilePath),
          newUri: pathToUri(newFilePath)
        }
      ]
    }, cwd);
    const priorityServerIds = getServersForFileWithConfig(oldFilePath).map((server) => server.id);
    const activeClients = this.activeClientsForCwd(cwd, priorityServerIds);
    const willRenameFailures = [];
    let firstTimeout;
    let allWillRenameTimedOut = true;
    const didRenameFailures = [];
    const willRenameClients = activeClients.filter(({ serverId, client }) => {
      if (client.getOperationSupport().willRenameFiles === true)
        return true;
      recordDegradationOnce({
        kind: "lsp-capability-skip",
        subject: `${serverId}:workspace/willRenameFiles`,
        reason: client.getMalformedFileOperationRegistrations().has("willRename") ? "malformed-registration" : "no-registration"
      });
      return false;
    });
    const renameRequestedAtMs = Date.now();
    const willResults = await Promise.all(willRenameClients.map(async ({ clientKey, serverId, client }) => {
      try {
        return {
          clientKey,
          serverId,
          edit: await client.willRenameFiles(oldFilePath, newFilePath),
          failed: false
        };
      } catch (err) {
        const timeout = isLspRequestTimeoutError(err) ? err : void 0;
        if (timeout && !firstTimeout)
          firstTimeout = timeout;
        if (!timeout)
          allWillRenameTimedOut = false;
        willRenameFailures.push({
          serverId,
          error: err instanceof Error ? err.message : String(err)
        });
        return { clientKey, serverId, edit: null, failed: true };
      }
    }));
    const successfulWillResults = willResults.filter((result) => !result.failed);
    if (willRenameClients.length > 0 && successfulWillResults.length === 0) {
      if (firstTimeout && allWillRenameTimedOut)
        throw firstTimeout;
      throw new Error(`workspace/willRenameFiles failed for all active LSP servers: ${willRenameFailures.map((failure) => `${failure.serverId}: ${failure.error}`).join("; ")}`);
    }
    const merged = mergeWorkspaceTextEditsByPriority(successfulWillResults);
    const summary = summarizeWorkspaceEdit(merged.edit, cwd);
    if (!apply) {
      return {
        applied: false,
        serverIds: activeClients.map((entry) => entry.serverId),
        willRenameFailures,
        didRenameFailures,
        droppedConflicts: merged.droppedConflicts,
        inputEditCount: merged.inputEditCount,
        summary
      };
    }
    let applied;
    try {
      applied = await applyWorkspaceEdit(merged.edit, cwd, {
        mutationContext: options.mutationContext,
        observe: false,
        watchedFileSink: this,
        // #3734: nothing read the old path on this flow, so there is no
        // target: every text-edited file is bound by its client's send record,
        // else by its mtime against the instant above (`formal/lsp-rename-edit`,
        // `Issue3734Bound`).
        expectedContent: captureRenameExpectedContent(merged.edit, cwd, renameRequestedAtMs, (filePath, atCwd, sourceClientKeys) => sourceClientKeys === void 0 ? this.getTrackedContent(filePath, atCwd) : this.getTrackedContent(filePath, atCwd, sourceClientKeys), void 0, merged.sourceClientKeys)
      });
    } catch (err) {
      if (options.mutationContext) {
        const partial = err.appliedWorkspaceEdit;
        if (partial) {
          recordLspMutation(options.mutationContext, {
            results: [partial],
            status: "failed"
          });
        }
      }
      throw err;
    }
    const openDocuments = activeClients.filter(({ client }) => client.isDocumentOpen(oldFilePath)).map(({ clientKey, serverId, client }) => ({
      clientKey,
      serverId,
      client,
      oldUri: client.getDocumentUri(oldFilePath)
    }));
    const closeFailures = [];
    await Promise.all(activeClients.map(async ({ serverId, client }) => {
      const result = await runRenameNotify(() => client.closeDocument(oldFilePath), RENAME_NOTIFY_TIMEOUT_MS);
      if (!result.ok) {
        closeFailures.push({
          serverId,
          error: result.error,
          disposition: result.disposition
        });
      }
    }));
    if (closeFailures.length > 0) {
      if (options.mutationContext) {
        recordLspMutation(options.mutationContext, {
          results: [applied],
          status: "failed"
        });
      }
      const content = await fs4.readFile(oldFilePath, "utf-8");
      const languageId = lspLanguageIdForFile(oldFilePath);
      const resyncFailures = [];
      await Promise.all(openDocuments.map(async ({ serverId, client }) => {
        const resyncResult = await runRenameNotify(() => client.notify.open(oldFilePath, content, languageId, true, true).then((sent) => {
          if (sent === false) {
            throw new Error(client.isAlive() ? "re-open not sent: the close is still queued" : "re-open not sent: the client is dead");
          }
        }), RENAME_NOTIFY_TIMEOUT_MS);
        if (!resyncResult.ok) {
          resyncFailures.push({
            serverId,
            error: resyncResult.error,
            disposition: resyncResult.disposition
          });
        }
      }));
      if (resyncFailures.length > 0) {
        logLatency({
          type: "phase",
          phase: "lsp_rename_resync_failed",
          filePath: oldFilePath,
          durationMs: 0,
          metadata: {
            failures: resyncFailures.map((failure) => ({
              serverId: failure.serverId,
              disposition: failure.disposition,
              error: failure.error
            }))
          }
        });
      }
      const closeFailureSummary = closeFailures.map((failure) => `${failure.serverId} (${failure.disposition}): ${failure.error}`).join("; ");
      const resyncFailureSummary = resyncFailures.length > 0 ? ` (resync also failed: ${resyncFailures.map((failure) => `${failure.serverId} (${failure.disposition}): ${failure.error}`).join("; ")})` : "";
      throw new Error(`workspace/didClose failed; rename aborted: ${closeFailureSummary}${resyncFailureSummary}`);
    }
    let renameApplied;
    try {
      renameApplied = await applyWorkspaceEdit(
        {
          documentChanges: [
            {
              kind: "rename",
              oldUri: pathToUri(oldFilePath),
              newUri: pathToUri(newFilePath)
            }
          ]
        },
        cwd,
        // #4320, #4346: the applier sends Deleted (old) and Created (new),
        // what a file watcher reports beside didRenameFiles. A server
        // without didRename (Pyrefly registers only willRename) otherwise
        // hears Changed for the destination, whose inode keeps its birth.
        {
          observe: false,
          watchedFileSink: this,
          // #6541: whose stores the old path's delete reaches; the
          // mutation itself is recorded once, below.
          ...options.mutationContext ? { mutationContext: options.mutationContext } : {}
        }
      );
    } catch (err) {
      if (options.mutationContext) {
        recordLspMutation(options.mutationContext, {
          results: [applied],
          status: "failed"
        });
      }
      throw err;
    }
    const relOld = toPosix(path9.relative(cwd, oldFilePath)) || path9.basename(oldFilePath);
    const relNew = toPosix(path9.relative(cwd, newFilePath)) || path9.basename(newFilePath);
    const renameDescription = `Renamed ${relOld} \u2192 ${relNew}`;
    await Promise.all(activeClients.map(async ({ clientKey, serverId, client }) => {
      if (client.getOperationSupport().didRenameFiles !== true) {
        recordDegradationOnce({
          kind: "lsp-capability-skip",
          subject: `${serverId}:workspace/didRenameFiles`,
          reason: client.getMalformedFileOperationRegistrations().has("didRename") ? "malformed-registration" : "no-registration"
        });
        return;
      }
      const opened = openDocuments.find((entry) => entry.clientKey === clientKey);
      const result = await runRenameNotify(() => opened?.oldUri ? client.didRenameFiles(oldFilePath, newFilePath, opened.oldUri, destinationUriPreservingSpelling(opened.oldUri, oldFilePath, newFilePath)) : client.didRenameFiles(oldFilePath, newFilePath), RENAME_NOTIFY_TIMEOUT_MS);
      if (!result.ok) {
        didRenameFailures.push({
          serverId,
          error: result.error,
          disposition: result.disposition
        });
      }
    }));
    const files = [.../* @__PURE__ */ new Set([...applied.files, oldFilePath, newFilePath])];
    if (options.mutationContext) {
      recordLspMutation(options.mutationContext, {
        results: [
          {
            ...applied,
            files,
            operationTotal: applied.operationTotal + renameApplied.operationTotal,
            appliedOperationTotal: applied.appliedOperationTotal + renameApplied.appliedOperationTotal,
            appliedOperationIndexes: [
              ...applied.appliedOperationIndexes,
              ...renameApplied.appliedOperationIndexes.map((index) => applied.operationTotal + index)
            ],
            operationCounts: {
              textEdits: applied.operationCounts.textEdits + renameApplied.operationCounts.textEdits,
              create: applied.operationCounts.create + renameApplied.operationCounts.create,
              rename: applied.operationCounts.rename + renameApplied.operationCounts.rename,
              delete: applied.operationCounts.delete + renameApplied.operationCounts.delete
            },
            fileDetails: [...applied.fileDetails, ...renameApplied.fileDetails]
          }
        ],
        status: "success"
      });
    }
    return {
      applied: true,
      serverIds: activeClients.map((entry) => entry.serverId),
      willRenameFailures,
      didRenameFailures,
      droppedConflicts: merged.droppedConflicts,
      inputEditCount: merged.inputEditCount,
      summary,
      descriptions: [...applied.descriptions, renameDescription],
      files
    };
  }
  /**
   * Navigation: go to implementation
   */
  async implementation(filePath, line, character) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().implementation) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for implementation");
    }
    return spawned.client.implementation(filePath, line, character);
  }
  /**
   * Navigation: prepare call hierarchy at position
   */
  async prepareCallHierarchy(filePath, line, character) {
    const spawned = await this.getClientForFile(filePath, NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().callHierarchy) {
      throw new Error("__UNSUPPORTED__ Active LSP server does not advertise support for prepareCallHierarchy");
    }
    return spawned.client.prepareCallHierarchy(filePath, line, character);
  }
  /**
   * Navigation: find incoming calls (callers)
   *
   * #1803: gated on the target server's advertised `callHierarchyProvider`
   * (the same `getOperationSupport().callHierarchy` single source of truth
   * populated by `detectOperationSupport` in clients/lsp/client.ts — see
   * client.ts:5253). Mirrors the #1789 gate on `workspaceSymbol` above.
   */
  async incomingCalls(item) {
    const spawned = await this.getClientForFile(uriToPath(item.uri), NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().callHierarchy)
      return [];
    return spawned.client.incomingCalls(item);
  }
  /**
   * Navigation: find outgoing calls (callees)
   *
   * #1803: same gate as `incomingCalls` above.
   */
  async outgoingCalls(item) {
    const spawned = await this.getClientForFile(uriToPath(item.uri), NAV_CLIENT_WAIT_TIMEOUT_MS);
    if (!spawned)
      return [];
    if (!spawned.client.getOperationSupport().callHierarchy)
      return [];
    return spawned.client.outgoingCalls(item);
  }
  /**
   * #667: shared warm-check/ensure-warm step for batch and workspace sweeps;
   * implemented in `clients/lsp/workspace-sweep.ts` (#6236).
   */
  async ensureWarmForSweep(representativeFile, options = {}) {
    return this.workspaceSweep.ensureWarmForSweep(representativeFile, options);
  }
  /**
   * Actively scan every LSP-supported source file under a project root;
   * implemented in `clients/lsp/workspace-sweep.ts` (#6236).
   */
  async runWorkspaceDiagnostics(cwd, options = {}) {
    return this.workspaceSweep.runWorkspaceDiagnostics(cwd, options);
  }
  /**
   * Get all diagnostics across all tracked files (for cascade checking)
   */
  async getAllDiagnostics(excludeServerIds, excludeServerIdsForFile) {
    const all = /* @__PURE__ */ new Map();
    const bindingsByPath = /* @__PURE__ */ new Map();
    const now = Date.now();
    for (const [_key, client] of this.state.clients) {
      const trackedPaths = client.getTrackedDiagnosticPaths();
      const missingPaths = /* @__PURE__ */ new Set();
      await Promise.all(trackedPaths.map(async (filePath) => {
        try {
          await nodeFs3.promises.access(filePath);
        } catch {
          missingPaths.add(filePath);
        }
      }));
      client.pruneDiagnostics((filePath, ts) => missingPaths.has(filePath) && !nodeFs3.existsSync(filePath) || now - ts > CASCADE_DIAGNOSTICS_TTL_MS);
      if (excludeServerIds?.has(client.serverId))
        continue;
      const clientDiags = client.getAllDiagnostics();
      for (const [filePath, entry] of clientDiags) {
        if (excludeServerIdsForFile?.(filePath)?.has(client.serverId)) {
          continue;
        }
        const attributed = attributeDiagnostics(client.serverId, entry.diags);
        const existing = all.get(filePath);
        if (existing) {
          existing.diags = mergeLspDiagnostics([
            ...existing.diags,
            ...attributed
          ]);
          existing.ts = Math.max(existing.ts, entry.ts);
          if (!entry.closed)
            delete existing.closed;
        } else {
          all.set(filePath, {
            diags: attributed,
            ts: entry.ts,
            ...entry.closed && { closed: true }
          });
        }
        const list = bindingsByPath.get(filePath) ?? [];
        list.push(entry.binding);
        bindingsByPath.set(filePath, list);
      }
    }
    for (const [filePath, entry] of all) {
      const stored = bindingsByPath.get(filePath) ?? [];
      let memo;
      Object.defineProperty(entry, "binding", {
        enumerable: false,
        configurable: true,
        get: () => memo ??= this.mergeBinding(filePath, stored)
      });
    }
    return all;
  }
  /**
   * Check whether a file type/root has any configured LSP support.
   * Pure capability check — does not spawn or wait for clients.
   */
  supportsLSP(filePath) {
    return getServersForFileWithConfig(filePath).length > 0;
  }
  /**
   * #3873 O9: what a touch that found no client had to choose from. One entry
   * per PRIMARY language server configured for the file: whether a root
   * resolved for it (`rooted`), what this service held for that server and
   * root (`clientFound`: `alive`, `dead` or `none`), and that client's spawn
   * time (`generation`, epoch ms; a replaced client has a new one). Pure
   * lookup over the roots the touch already resolved, so `rooted: false` means
   * this touch resolved no root for it (none found, its wait timed out first,
   * or it was an alternate never tried), and an `alive` client next to a
   * no-client verdict is the contradiction worth reading.
   *
   * An auxiliary server (opengrep, ast-grep, typos, ...) is listed only when
   * this touch attempted it and so has a root in `auxiliaryRoots`, which only
   * `clientScope: "all"` fills (`getClientsForFile`). In the primary and
   * with-auxiliary scopes it is skipped: no root is resolved for it here, so
   * its entry would read `rooted: false` beside a live client. The
   * with-auxiliary outcome is the `auxiliary_readiness` row's (written only in
   * that branch). Bounded at {@link MAX_TOUCH_CANDIDATES}.
   */
  describeTouchCandidates(filePath, resolvedRoots, auxiliaryRoots = /* @__PURE__ */ new Map()) {
    const candidates = [];
    for (const server of getServersForFileWithConfig(filePath)) {
      const auxiliary = isAuxiliary(server);
      if (auxiliary && !auxiliaryRoots.has(server.id))
        continue;
      if (candidates.length >= MAX_TOUCH_CANDIDATES)
        break;
      const root = (auxiliary ? auxiliaryRoots : resolvedRoots).get(server.id);
      const key = root === void 0 ? void 0 : `${server.id}:${root}`;
      const client = key === void 0 ? void 0 : this.state.clients.get(key);
      candidates.push({
        serverId: server.id,
        rooted: root !== void 0,
        clientFound: client ? client.isAlive() ? "alive" : "dead" : "none",
        generation: key === void 0 ? void 0 : this.state.clientSpawnedAt.get(key)
      });
    }
    return candidates;
  }
  /**
   * Check whether an LSP client is already alive for a file.
   * Lightweight — does not spawn or wait for a client.
   */
  async hasWarmLSP(filePath) {
    const spawned = await this.getWarmClientForFile(filePath);
    return Boolean(spawned);
  }
  /**
   * Check if LSP is available for a file.
   * May spawn a client; prefer supportsLSP()/hasWarmLSP() when you only need
   * a capability or warm-state check.
   */
  async hasLSP(filePath) {
    const spawned = await this.getClientForFile(filePath);
    return Boolean(spawned);
  }
  /**
   * Shutdown all LSP clients
   */
  async shutdown(options = {}) {
    const resetStartedAt = Date.now();
    if (this.checkDestroyed())
      return;
    this.clientRegistry.markDestroyed();
    this.shutdownController.abort();
    this.notifyPacer.releaseWrites();
    const aliveClients = await this.clientRegistry.shutdownClients(options);
    logLatency({
      type: "phase",
      phase: "lsp_service_reset",
      filePath: "",
      startedAt: new Date(resetStartedAt).toISOString(),
      durationMs: Date.now() - resetStartedAt,
      metadata: {
        reason: options.reason ?? null,
        aliveClients,
        fast: !!options.fast,
        processExiting: !!options.processExiting
      }
    });
    this.clientRegistry.clearAfterShutdown();
    this.firstContactWaits.clear();
    this.notifyPacer.reset();
    this.documentDrift.clear();
  }
  /** Primary-server spawn in flight for the touch's resolved roots (#1766). */
  isSpawnInFlight(filePath, resolvedRoots) {
    return this.clientRegistry.isSpawnInFlight(filePath, resolvedRoots);
  }
  /** Get status of all active clients. */
  getStatus() {
    return this.clientRegistry.getStatus();
  }
  /** Read-only circuit-breaker status (see ClientRegistry.getBrokenStatus). */
  getBrokenStatus() {
    return this.clientRegistry.getBrokenStatus();
  }
  /** Count clients that are currently alive. Does not spawn or wait. */
  getAliveClientCount() {
    return this.clientRegistry.getAliveClientCount();
  }
  /** Distinct alive server ids, primary first (#267). Does not spawn or wait. */
  getAliveServerIds() {
    return this.clientRegistry.getAliveServerIds();
  }
};
configureLspServiceLifecycle({
  create: (generationHandoff) => new LSPService(generationHandoff, process.cwd()),
  beforeReset: (options) => {
    abortDeferredLspWork(`lsp service reset: ${options.reason ?? "unspecified"}`);
    resetLspLaunchAvailabilityGeneration();
    if (options.reason === "session_start") {
      resetClassicTsRepairGuard();
    }
  },
  destroy: (service, options) => service.shutdown(options)
});

// dist/clients/lsp/capabilities.js
var adaptedServices = /* @__PURE__ */ new WeakMap();
function bindGroup(service, keys) {
  return new Proxy({}, {
    get(_target, key) {
      if (!keys.includes(key))
        return void 0;
      const value = service[key];
      return typeof value === "function" ? value.bind(service) : value;
    }
  });
}
function adaptLspService(service) {
  const existing = adaptedServices.get(service);
  if (existing)
    return existing;
  const groups = {
    clients: bindGroup(service, [
      "checkDestroyed",
      "getAliveClientCount",
      "getAliveServerIds",
      "getBrokenStatus",
      "getStatus",
      "isSpawnInFlight",
      "shutdown"
    ]),
    documents: bindGroup(service, [
      "getOpenDocumentPaths",
      "openFile",
      "touchFile"
    ]),
    diagnostics: bindGroup(service, [
      "getAllDiagnostics",
      "getDiagnostics",
      "getDiagnosticsHealth",
      "getLastKnownDiagnostics",
      "readCachedDiagnosticsForServers",
      "runWorkspaceDiagnostics"
    ]),
    navigation: bindGroup(service, [
      "codeAction",
      "documentSymbol",
      "definition",
      "hover",
      "implementation",
      "incomingCalls",
      "outgoingCalls",
      "prepareCallHierarchy",
      "references",
      "rename",
      "typeDefinition"
    ]),
    workspace: bindGroup(service, [
      "getAdvertisedCommands",
      "getCapabilitySnapshots",
      "getClientForFile",
      "getOperationSupport",
      "getWarmClientForFile",
      "hasServerPublishedForFileRoot",
      "supportsLSP"
    ])
  };
  const adapted = new Proxy(service, {
    get(target, key, receiver) {
      if (key in groups)
        return groups[key];
      const value = Reflect.get(target, key, receiver);
      return typeof value === "function" ? value.bind(target) : value;
    }
  });
  adaptedServices.set(service, adapted);
  return adapted;
}
function getLSPService() {
  return adaptLspService(getOwnedLspService());
}
function peekLSPService() {
  const service = peekOwnedLspService();
  return service ? adaptLspService(service) : void 0;
}
var resetLSPService = (options = {}) => resetOwnedLspService(options);
async function notifyExternalFileChange(filePath, type) {
  return getLSPService().notifyExternalFileChange(filePath, type);
}
async function resyncGitChangedFiles(changedPaths, options) {
  return getLSPService().resyncGitChangedFiles(changedPaths, options);
}
async function hasAuxiliaryLspPublishedForRoot(serverId, filePath) {
  return getLSPService().hasServerPublishedForFileRoot(serverId, filePath);
}

export {
  armDeferredLspWork,
  registerDeferredLspWork,
  SERVER_CONFIG_FILE_NAMES,
  BELOW_ROOT_CONFIG_FILE_NAMES,
  unaskedServerIds,
  groupFilesByPrimaryServer,
  runPerServerGroups,
  slowStartRetryNotice,
  demoteEnvironmentGapDiagnostics,
  demoteLanguageServerRows,
  demoteInferredProjectSweepResults,
  createLazyImport,
  loadLspService,
  tryWarmAttachedDiagnostics,
  tryWarmAttachedCodeActions,
  isWarmAttached,
  logCascade,
  logCascadeDelivery,
  isQuietWindowEnabled,
  quietWindowWaitMs,
  projectChangeLogReplayExceedsSyncBudget,
  readLatestProjectSequenceAsync,
  RuntimeCoordinator,
  classifyCascadeWaitTier2 as classifyCascadeWaitTier,
  isTierAwareCascadeEnabled,
  recordOutstandingCascadeTouch,
  resetCascadeTierSessionState,
  peekOutstandingCascadeTouches,
  isGone,
  adaptLspService,
  getLSPService,
  peekLSPService,
  resetLSPService,
  notifyExternalFileChange,
  resyncGitChangedFiles,
  hasAuxiliaryLspPublishedForRoot
};
