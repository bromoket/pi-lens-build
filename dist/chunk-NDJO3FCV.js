import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  CASCADE_GRAPH_KINDS,
  buildOrUpdateGraph,
  dispatchLintWithResult,
  getDiagnosticTracker
} from "./chunk-XIATP6JH.js";
import {
  getLSPService
} from "./chunk-IV3NEXMY.js";
import {
  classifyDiagnosticTier,
  recordDiagnostics
} from "./chunk-NLGGVIQV.js";
import {
  emitBounded
} from "./chunk-X7XOY2JS.js";
import {
  canWriteAnalysisRoot,
  resolveAnalysisRoot
} from "./chunk-NQELZLCJ.js";
import {
  loadProjectSnapshot
} from "./chunk-GGRTOVCQ.js";
import {
  WORD_INDEX_MAX_BYTES,
  deserializeWordIndex,
  logWordIndex,
  removeWordIndexDocumentAsync,
  scheduleWordIndexPersist,
  setWordIndexPublishedListener,
  updateWordIndexDocumentForEdit
} from "./chunk-G3ASX2GL.js";
import {
  CacheManager,
  MCP_TURN_STATE_OWNER_ID,
  checkHostVersionFloor,
  isHostAtLeast
} from "./chunk-FDQAECPU.js";
import {
  recordedUnchecked
} from "./chunk-XZQX7QPD.js";
import {
  getProjectIgnoreMatcher,
  loadPiLensGlobalConfig,
  resolvePiLensFlag
} from "./chunk-LXWVPSRW.js";
import {
  PathKeyedMap,
  loadPiLensProjectConfig,
  withUnadmittedRootSpawns
} from "./chunk-532IIGQB.js";
import {
  detectFileKind
} from "./chunk-MODSN5ZX.js";
import {
  MAX_TIMER_DELAY_MS,
  positiveIntEnv
} from "./chunk-IUOGRQO4.js";
import {
  FactStore
} from "./chunk-2U54ONB2.js";
import {
  isUnderDir,
  normalizeHostToolPath,
  normalizeMapKey
} from "./chunk-VKQI3QBW.js";

// dist/clients/mcp/analyze.js
import * as fs from "node:fs";
import * as path2 from "node:path";

// dist/clients/host-tool-path.js
import * as path from "node:path";
var PI_AS_WRITTEN_VERSION = "1.11.0";
function hostRewritesToolPaths() {
  return !isHostAtLeast(PI_AS_WRITTEN_VERSION) && checkHostVersionFloor().unreadable === void 0;
}
function resolveHostToolPath(input, baseDir) {
  const rewrites = hostRewritesToolPaths();
  const normalized = normalizeHostToolPath(input, {
    normalizeUnicodeSpaces: rewrites,
    stripAtPrefix: rewrites
  });
  const normalizedBaseDir = normalizeHostToolPath(baseDir);
  return path.isAbsolute(normalized) ? path.resolve(normalized) : path.resolve(normalizedBaseDir, normalized);
}

// dist/clients/mcp/host-shim.js
function createMcpHost(overrides, projectRoot = process.cwd()) {
  const config = loadPiLensGlobalConfig();
  const projectConfig = loadPiLensProjectConfig(projectRoot);
  return {
    getFlag(name, filePath) {
      if (overrides && Object.hasOwn(overrides, name)) {
        return overrides[name];
      }
      return resolvePiLensFlag(name, void 0, config, projectConfig, filePath, projectRoot);
    }
  };
}

// dist/clients/mcp/analyze.js
var warmGraphFacts = new FactStore("mcp-analyze");
var DEFAULT_WORD_INDEX_IDLE_EVICT_MS = 20 * 6e4;
var DEFAULT_WORD_INDEX_MAX_WARM_ROOTS = 8;
var warmWordIndexes = new PathKeyedMap(normalizeMapKey);
function idleEvictMs() {
  return positiveIntEnv("PI_LENS_WORD_INDEX_IDLE_EVICT_MS", DEFAULT_WORD_INDEX_IDLE_EVICT_MS, MAX_TIMER_DELAY_MS);
}
function maxWarmRoots() {
  return positiveIntEnv("PI_LENS_WORD_INDEX_MAX_WARM_ROOTS", DEFAULT_WORD_INDEX_MAX_WARM_ROOTS);
}
function clearWarmWordIndexTimer(entry) {
  if (entry.timer)
    clearTimeout(entry.timer);
  entry.timer = void 0;
}
function evictWarmWordIndex(key, entry, reason) {
  if (entry.leases > 0 || warmWordIndexes.get(key) !== entry)
    return false;
  clearWarmWordIndexTimer(entry);
  warmWordIndexes.delete(key);
  logWordIndex({
    phase: "warm_cache_evicted",
    cwd: key,
    trigger: "mcp",
    reason
  });
  return true;
}
function scheduleWarmWordIndexIdleEviction(key, entry) {
  clearWarmWordIndexTimer(entry);
  const generation = ++entry.generation;
  const timer = setTimeout(() => {
    entry.timer = void 0;
    if (warmWordIndexes.get(key) !== entry || entry.generation !== generation)
      return;
    if (!evictWarmWordIndex(key, entry, "idle"))
      scheduleWarmWordIndexIdleEviction(key, entry);
  }, idleEvictMs());
  timer.unref?.();
  entry.timer = timer;
}
function enforceWarmWordIndexLruCap() {
  while (warmWordIndexes.size > maxWarmRoots()) {
    const victim = [...warmWordIndexes.entries()].filter(([, entry]) => entry.leases === 0).sort(([, a], [, b]) => a.lastUsedAt - b.lastUsedAt)[0];
    if (!victim || !evictWarmWordIndex(victim[0], victim[1], "lru"))
      return;
  }
}
function usableWarmWordIndex(index) {
  return index?.forward ? index : void 0;
}
function acquireWarmWordIndex(cwd) {
  const key = path2.resolve(cwd);
  let entry = warmWordIndexes.get(key);
  if (!entry) {
    const snapshot = loadProjectSnapshot(key);
    const index = usableWarmWordIndex(deserializeWordIndex(snapshot?.wordIndex) ?? void 0);
    entry = {
      index,
      timer: void 0,
      leases: 0,
      lastUsedAt: Date.now(),
      generation: 0
    };
    warmWordIndexes.set(key, entry);
  }
  entry.leases++;
  entry.lastUsedAt = Date.now();
  scheduleWarmWordIndexIdleEviction(key, entry);
  enforceWarmWordIndexLruCap();
  let released = false;
  return {
    index: entry.index,
    release() {
      if (released)
        return;
      released = true;
      entry.leases = Math.max(0, entry.leases - 1);
      entry.lastUsedAt = Date.now();
      if (warmWordIndexes.get(key) === entry) {
        scheduleWarmWordIndexIdleEviction(key, entry);
        enforceWarmWordIndexLruCap();
      }
    }
  };
}
function adoptPublishedWarmWordIndex(cwd, published, trigger) {
  const index = usableWarmWordIndex(published);
  if (!index)
    return;
  const key = path2.resolve(cwd);
  const entry = warmWordIndexes.get(key);
  if (!entry || entry.index)
    return;
  entry.index = index;
  entry.lastUsedAt = Date.now();
  scheduleWarmWordIndexIdleEviction(key, entry);
  logWordIndex({
    phase: "warm_cache_adopted",
    cwd: key,
    trigger,
    indexedFileCount: index.docCount,
    tokens: index.postings.size
  });
}
setWordIndexPublishedListener(adoptPublishedWarmWordIndex);
function _resetWarmWordIndexCacheForTests() {
  for (const entry of warmWordIndexes.values())
    clearWarmWordIndexTimer(entry);
  warmWordIndexes.clear();
}
function _getWarmWordIndexCacheStateForTests() {
  return {
    size: warmWordIndexes.size,
    keys: [...warmWordIndexes.keys()],
    timers: [...warmWordIndexes.values()].flatMap((entry) => entry.timer ? [entry.timer] : [])
  };
}
var WARMUP_CLIENT_WAIT_MS = 1e4;
var WARMUP_DIAGNOSTICS_WAIT_MS = 6e3;
function summarizeWarningTiers(warnings) {
  let advisories = 0;
  for (const w of warnings) {
    if (classifyDiagnosticTier(w) === "advisory")
      advisories++;
  }
  return { warnings: warnings.length - advisories, advisories };
}
function listDiagnosticsForCounts(result) {
  const listedIds = new Set(result.diagnostics.map((d) => d.id));
  return [
    ...result.diagnostics,
    ...result.warnings.filter((w) => !listedIds.has(w.id))
  ];
}
function toMcpDiagnostic(diagnostic) {
  return {
    line: diagnostic.line,
    column: diagnostic.column,
    severity: diagnostic.severity,
    semantic: diagnostic.semantic,
    tool: diagnostic.tool,
    rule: diagnostic.rule,
    code: diagnostic.code,
    message: diagnostic.message,
    fixable: diagnostic.fixable,
    fixSuggestion: diagnostic.fixSuggestion
  };
}
async function warmLspForFile(absPath, host) {
  if (host.getFlag("no-lsp"))
    return;
  const lspService = getLSPService();
  if (!lspService.supportsLSP(absPath))
    return;
  let content;
  try {
    content = fs.readFileSync(absPath, "utf8");
  } catch {
    return;
  }
  try {
    await lspService.touchFile(absPath, content, {
      diagnostics: "document",
      collectDiagnostics: true,
      clientScope: "primary",
      maxClientWaitMs: WARMUP_CLIENT_WAIT_MS,
      maxDiagnosticsWaitMs: WARMUP_DIAGNOSTICS_WAIT_MS,
      source: "mcp-warmup",
      // #3405: every caller of `analyzeFile` (the MCP hosts' post-write hooks,
      // warm and cold, and `pilens_analyze`) asks about the bytes on disk now,
      // and this is the analysis's first push of them, so it is the save. A
      // save-triggered server (Expert compiles on didSave and on nothing else)
      // answers an MCP host's edit only because of it.
      saved: true
    });
  } catch {
  }
}
async function analyzeFile(filePath, workspaceCwd, options = {}) {
  const cwd = resolveHostToolPath(".", workspaceCwd);
  const absPath = resolveHostToolPath(filePath, cwd);
  const ignoreMatcher = getProjectIgnoreMatcher(cwd);
  await ignoreMatcher.ensureTrackedIndex();
  if (ignoreMatcher.isIgnored(absPath, false)) {
    const reason = "ignored by project ignore config";
    return {
      filePath: absPath,
      cwd,
      fileKind: detectFileKind(absPath),
      durationMs: 0,
      hasBlockers: false,
      verdict: { checked: false, reason },
      ignored: { reason },
      counts: {
        diagnostics: 0,
        blockers: 0,
        warnings: 0,
        advisories: 0,
        fixed: 0
      },
      diagnostics: []
    };
  }
  const host = createMcpHost({ "no-delta": true, ...options.flags }, cwd);
  const observedAt = Date.now();
  const analysisRootMode = resolveAnalysisRoot(absPath, cwd);
  if (options.warmLsp !== false) {
    await warmLspForFile(absPath, host);
  }
  const start = Date.now();
  const dispatchFile = () => dispatchLintWithResult(absPath, cwd, host, void 0, void 0, {
    blockingOnly: options.blockingOnly ?? false,
    analysisRootMode,
    // #3791: this is a pull surface. Each call is an independent question,
    // so the synthetic coverage notice must come back on every call rather
    // than being latched once per session by the dispatcher — otherwise a
    // second pull of an unanalysable file reads as a false clean. The pi
    // push surface keeps its once-per-session latch (the default).
    dedupeCoverageNotice: false
  });
  const result = await (analysisRootMode === "none" && !isUnderDir(absPath, cwd) ? withUnadmittedRootSpawns(path2.join(path2.dirname(absPath), "node_modules"), dispatchFile) : dispatchFile());
  const durationMs = Date.now() - start;
  if (options.record !== false) {
    recordDiagnostics(
      normalizeMapKey(absPath),
      result.diagnostics,
      void 0,
      observedAt,
      // #5258: the footer reads the same verdict the dispatch gave.
      recordedUnchecked(result.verdict, result.inconclusiveSources),
      // #6626: a server that gave no answer keeps the rows it left.
      new Set(result.inconclusiveSources?.serverIds)
    );
    if (result.diagnostics.length > 0) {
      getDiagnosticTracker().trackShown(result.diagnostics);
    }
  }
  if (options.registerTurnState) {
    try {
      const lineCount = fs.readFileSync(absPath, "utf8").split("\n").length;
      new CacheManager().addModifiedRange(absPath, { start: 1, end: lineCount }, true, cwd, options.ownerId ?? MCP_TURN_STATE_OWNER_ID, "mcp");
    } catch {
    }
  }
  if (options.updateGraph && !result.hasBlockers) {
    const fileKind = detectFileKind(absPath);
    if (fileKind && CASCADE_GRAPH_KINDS.has(fileKind)) {
      try {
        await buildOrUpdateGraph(cwd, [absPath], warmGraphFacts);
      } catch {
      }
    }
    const warmLease = acquireWarmWordIndex(cwd);
    const warmIndex = warmLease.index;
    try {
      if (warmIndex) {
        try {
          const content = fs.readFileSync(absPath, "utf8");
          if (!canWriteAnalysisRoot(analysisRootMode)) {
            emitBounded("adopted_root_writer_skipped", `${absPath}:word-index`, {
              filePath: absPath,
              durationMs: 0,
              metadata: { writer: "word-index" }
            }, {
              ledgerKind: "adopted-root-writer-skipped",
              risingEdgePer: "identity"
            });
          } else {
            const byteLength = Buffer.byteLength(content, "utf-8");
            if (byteLength > WORD_INDEX_MAX_BYTES) {
              await removeWordIndexDocumentAsync(warmIndex, absPath);
            } else {
              await updateWordIndexDocumentForEdit(warmIndex, {
                path: absPath,
                content
              });
            }
            scheduleWordIndexPersist(cwd, warmIndex);
          }
        } catch {
        }
      }
    } finally {
      warmLease.release();
    }
  }
  const latencyReport = result.latencyReport;
  const listedDiagnostics = listDiagnosticsForCounts(result);
  const lspRunner = latencyReport?.runners.find((runner) => runner.runnerId === "lsp");
  const lsp = lspRunner ? {
    // `deferred` means the runner entered the LSP path but its auxiliary
    // coverage is delivered later, so it still counts as ran here. The
    // status remains available to surfaces that need the coverage detail.
    ran: lspRunner.status !== "skipped" && lspRunner.status !== "when_skipped" && lspRunner.status !== "test_file_skipped",
    status: lspRunner.status,
    ...lspRunner.failureKind !== void 0 && {
      failureKind: lspRunner.failureKind
    },
    diagnosticCount: lspRunner.diagnosticCount,
    durationMs: lspRunner.durationMs
  } : void 0;
  return {
    filePath: absPath,
    cwd,
    fileKind: latencyReport?.fileKind,
    durationMs,
    hasBlockers: result.hasBlockers,
    verdict: result.verdict,
    counts: {
      diagnostics: listedDiagnostics.length,
      blockers: result.blockers.length,
      // #2420: `result.warnings` is the dispatch warnings bucket
      // (`semantic:"warning"|"none"`), which still carries `hint`/`info`-tier
      // findings folded in by the runner's severity→semantic map. Project
      // them out through the shared tier policy so the model sees real
      // warnings and advisories separately.
      ...summarizeWarningTiers(result.warnings),
      fixed: result.fixed.length
    },
    lsp,
    diagnostics: listedDiagnostics.map(toMcpDiagnostic),
    latency: latencyReport ? {
      totalDurationMs: latencyReport.totalDurationMs,
      stoppedEarly: latencyReport.stoppedEarly,
      runners: latencyReport.runners.map((runner) => ({
        runnerId: runner.runnerId,
        durationMs: runner.durationMs,
        status: runner.status,
        diagnosticCount: runner.diagnosticCount,
        failureKind: runner.failureKind
      }))
    } : void 0
  };
}

export {
  resolveHostToolPath,
  createMcpHost,
  acquireWarmWordIndex,
  _resetWarmWordIndexCacheForTests,
  _getWarmWordIndexCacheStateForTests,
  summarizeWarningTiers,
  analyzeFile
};
