import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  isTestRoleCollateral
} from "./chunk-RNIQ3WUV.js";
import {
  rustClient
} from "./chunk-RBFK2HNJ.js";
import {
  functionFactProvider
} from "./chunk-PMQL72EP.js";
import {
  resolveLanguageRootForFile
} from "./chunk-GJNZUPO4.js";
import {
  computeImpactCascade,
  computeTransitiveImpact
} from "./chunk-DP37QI6A.js";
import {
  goClient
} from "./chunk-FZBTDJBJ.js";
import {
  isTrivyEnabled,
  peekTrivyEnabled,
  resolveSeverityFloor
} from "./chunk-JRXH5UCF.js";
import {
  EMPTY_REPORT,
  REPORT_LINE,
  checkCompleted,
  checkUnchecked,
  entriesOnly,
  faultIfCutShort,
  finishLaneRun,
  finishParsedRun,
  formatToolFailure,
  parseToolRun,
  readReport,
  readReportLines,
  recordParsedNothing,
  skipUnlessToolRan
} from "./chunk-PLDJ4RQC.js";
import {
  importFactProvider
} from "./chunk-OGLU7JJH.js";
import {
  extractFactsFromTree
} from "./chunk-65O7HXGU.js";
import {
  biomeConfigArgs,
  coveringLaneAnswered,
  createAvailabilityChecker,
  createCwdCachedProbe,
  findCompiledClassesDir,
  getAutofixCapability,
  getJstsLintPolicyForCwd,
  getLinterPolicyForCwd,
  getRubocopCommand,
  isSelectableLinterId,
  lspPrimaryCoversFile,
  markdownlintConfigArgs,
  optionSafeTargetArg,
  projectLintChoice,
  resolveAdoptedRootCommand,
  resolveRubocopCommand,
  resolveToolCommand,
  resolveToolCommandWithInstallFallback,
  resolveVendorToolCommand,
  ruffConfigArgs,
  toolAbsentSkip,
  toolBinaryVerdict
} from "./chunk-IHEXNI6A.js";
import {
  buildOrUpdateGraph,
  clearReviewGraphWorkspaceCache,
  getGraphBuildInfoForGraph,
  getGraphImportChanges,
  graphBuildInfoIsTrustworthy,
  graphWasmTrapDetail
} from "./chunk-CAXCNJDH.js";
import {
  classifyCascadeWaitTier,
  demoteEnvironmentGapDiagnostics,
  demoteLanguageServerRows,
  getLSPService,
  hasAuxiliaryLspPublishedForRoot,
  isQuietWindowEnabled,
  isTierAwareCascadeEnabled,
  logCascade,
  logCascadeDelivery,
  quietWindowWaitMs,
  recordOutstandingCascadeTouch,
  tryWarmAttachedCodeActions,
  tryWarmAttachedDiagnostics
} from "./chunk-IV3NEXMY.js";
import {
  COLLECT_LATER_THRESHOLD_MS,
  DROPPED_BY_RESET,
  classifyObservedRunner,
  holdFlight,
  observeRunnerLatency,
  runCollectLater,
  runnerFlightKey
} from "./chunk-3SHC7F5K.js";
import {
  getLspCapableKinds,
  getPrimaryDispatchGroup
} from "./chunk-2TPMGH3W.js";
import {
  DELTA_UNUSED_PROMOTION_NOTE,
  MAX_BLOCKING_RULE_COMPLEXITY,
  WARNINGS_AS_ERRORS_PROMOTION_NOTE,
  alignLines,
  applyFindingPolicy,
  applyFindingPolicyByOwner,
  applyRulePolicy,
  buildEffectiveAstGrepCatalog,
  calculateRuleComplexity,
  classifyDefect,
  classifyDiagnostic,
  configDisabledAuxiliaryLspServerIds,
  deferRunnerFindings,
  dropExcludedServers,
  enabledAuxiliaryLspServerIds,
  findAuxiliaryProfileForSource,
  findingsPastEof,
  formatDiagnostics,
  inlineBlockerIdentities,
  inlineBlockerSourceOf,
  isCrossFileBlocker,
  isOverlyBroadPattern,
  isRuleIgnoredForPath,
  isSecretDiagnostic,
  isStructuredRule,
  lineHashOf,
  lineHashesOf,
  linesOfRanges,
  loadProjectRulePolicy,
  projectRulePolicy,
  rangesOfLines,
  reconcileCascadeNeighborLspErrors,
  recordRunner,
  renderedRuleIdentities,
  resolveDispatchPolicyConfigForFile,
  resyncDocumentOnPastEof,
  retagAuxiliaryDiagnostics,
  ruleIgnoredForPath,
  rulePolicyMapFromResolution,
  ruleThresholdFromResolution,
  stampLineHashes,
  writeOrderToken
} from "./chunk-NLGGVIQV.js";
import {
  PRIMARY_UNAVAILABLE_CAUSE,
  TOUCH_INCONCLUSIVE_REASON_PHRASE,
  bindingStateLabel,
  buildReverseDependencyIndexFromGraph,
  clearPendingAuxiliaryCoverage,
  combinePrimaryUnavailableCauses,
  getAffectedFilesFromIndex,
  hasPendingAuxiliaryCoverage,
  hashDiagnosticContent,
  patchReverseDependencyIndex,
  primaryUnavailableCause,
  rankFilesByReverseDependencyCentrality,
  readBoundToCurrentDisk,
  recordNapiFallbackCoverage,
  touchCoverageGap,
  touchPrimaryAnswered,
  warmAnswerBinding,
  writeReverseDependencyIndexToSnapshot
} from "./chunk-QNKZUI6D.js";
import {
  convertLspDiagnostics
} from "./chunk-ESIBBOZR.js";
import {
  RUNTIME_CONFIG,
  classifyJsTsGlobalScope,
  exceedsLspSyncLimits,
  getRunnerTimeoutFloorMs,
  goPackageFiles,
  goPackagePeersOf,
  implicitScopeOf,
  isGoSourceFile
} from "./chunk-JLRXH3UO.js";
import {
  buildModuleGraph,
  clearModuleGraphCache
} from "./chunk-PDXCX3CA.js";
import {
  BUNDLED_QUERIES_ROOT,
  classifyTreeSitterWasmError,
  computeRuleFilesFingerprint,
  firstChildOfType,
  getBundledQueriesRootHealth,
  getSharedTreeSitterClient,
  isDisabledQueryFilePath,
  isTreeSitterWasmAborted,
  logTreeSitter,
  markTreeSitterWasmAborted,
  queriesForLanguage,
  queryLoader,
  reportBundledResourceDirHealth,
  resetTreeSitterClientLoadState,
  resolveTreeSitterLanguage,
  ruleFilesForLanguage,
  ruleSourceLanguages,
  walk
} from "./chunk-FFRZILKQ.js";
import {
  stripAnsi
} from "./chunk-6HWVI6MI.js";
import {
  mapWithConcurrency
} from "./chunk-XQJZKKTZ.js";
import {
  loadAstGrepNapi
} from "./chunk-QMNRDEZ6.js";
import {
  emitBounded
} from "./chunk-X7XOY2JS.js";
import {
  canWriteAnalysisRoot,
  resolveAnalysisRoot
} from "./chunk-NQELZLCJ.js";
import {
  LSP_SERVERS,
  configuredLintOf,
  disabledPrimaries,
  getServersForFileWithConfig,
  isKnownRunnerId,
  isShellcheckDialectSupported,
  languageConfigOf,
  languagePointer,
  languagePolicyForFile,
  registerRunnerId,
  resolveShellFileDialect,
  runnerIdentityPopulated,
  yieldsToProject
} from "./chunk-BI6BTWWV.js";
import {
  augmentPythonEnvironment,
  describePythonCompileWithheld,
  detectPythonEnvironment,
  detectPythonTargetVersion,
  partitionOutrankedPythonCompileVerdicts,
  recordPythonCompileVerdictDrop
} from "./chunk-7IWEIM5U.js";
import {
  WORD_INDEX_MAX_BYTES,
  removeWordIndexDocumentAsync,
  updateWordIndexDocumentForEdit
} from "./chunk-G3ASX2GL.js";
import {
  isTypeScriptFile
} from "./chunk-ZIJNEU7C.js";
import {
  WARM_CODE_ACTION_LOOKUP_LIMIT,
  contentHash
} from "./chunk-E3CVQW7M.js";
import {
  ANY_POSITION,
  crossLaneKey,
  displayedMessage,
  findingClassKey,
  findingIdentity,
  foldSpace,
  foldedFindingIdentity,
  hashText,
  normalizeRuleId,
  recordedFindingsStillReported,
  restatesFinding,
  retainRecordedFindings,
  standingFindings,
  withClassSeverity,
  withMessageIds
} from "./chunk-SIF2NEGD.js";
import {
  resolveRunnerPath,
  toRunnerDisplayPath
} from "./chunk-OD5CCSIY.js";
import {
  BLOCKING_DIAGNOSTICS_FAILURE_KIND,
  IN_FLIGHT_REASON,
  NO_ANALYZER_REASON,
  NO_SERVER_REASON,
  SKIP_REASON_PHRASE,
  TOOL_UNUSABLE_SKIP_REASONS,
  checkedVerdict,
  cleanResult,
  emptyDispatchResult,
  faultResult,
  faultSkip,
  findingsResult,
  hasEntries,
  hasUsableResult,
  isNotApplicableSkipReason,
  isReportedError,
  isRunnerClaimSource,
  isRunnerSkipReason,
  noPrimaryCheckerReason,
  reachedNoVerdict,
  semanticFor,
  skipped,
  spanOverlapsModifiedRanges,
  unchecked,
  withVerdictFields
} from "./chunk-XZQX7QPD.js";
import {
  scannerReportParentDir
} from "./chunk-QRCYDMSV.js";
import {
  resolvePackagePath
} from "./chunk-PCII4YFG.js";
import {
  isSpawnableCommand
} from "./chunk-CME6VUSD.js";
import {
  findCommandOnPath
} from "./chunk-KPDDBIOM.js";
import {
  findGlobalBinary,
  findLocalBinUpwards,
  isLocalBinTrustRefusal,
  localBinPath
} from "./chunk-INOLZ7JJ.js";
import {
  configCeiling,
  findToolConfig,
  hasToolConfig,
  isPlainCli2Target,
  logRunnerAdvisoryOnce,
  markdownlintTargetScope,
  readFileContent,
  resolveRunnerCwd,
  resolveRunnerCwdWithReason,
  resolveToolCwd
} from "./chunk-Z3CXADAH.js";
import {
  getIsolatedNpxSpawnOptions,
  probeToolAsync
} from "./chunk-WNIR4QOP.js";
import {
  classifyProbeFailure,
  createAvailabilityLatch,
  describeUnavailability,
  isLatchingOutcome,
  logAvailabilityDecision,
  startHostStallSampler
} from "./chunk-ZN4Y6FKW.js";
import {
  js_yaml_default
} from "./chunk-WHH2H52H.js";
import {
  getProjectDataDir,
  getProjectIgnoreMatcher,
  isTestFile
} from "./chunk-LXWVPSRW.js";
import {
  PathKeyedMap,
  boundedKeyLabel,
  classifyGeneratedOrArtifactDetailed,
  classifyRunOutcome,
  createGenerationMap,
  createGitAttributeWalkMemo,
  detectFileRole,
  finalizeRecords,
  getAmbientAbortSignal,
  isInSpawnTimeoutCooldown,
  killedForOutputCap,
  loadPiLensProjectConfig,
  migrationSubject,
  normalizeToLF,
  peekPiLensProjectConfig,
  projectTrustDenialReason,
  readJsonCache,
  readProjectJson,
  reportPiLensConfigRecords,
  reserveSpawnTimeoutRetry,
  resolveLensToolName,
  retargetSpawnTimeoutRetry,
  safeSpawnAsync,
  settleSpawnTimeoutRetry,
  spawnAbortScope,
  spawnCooldownScope,
  spawnFailedWithNoOutput,
  spawnTimedOut,
  startSpawnTimeoutRetry,
  testGateRole,
  truncatedByOutputCap,
  withBudget,
  writeFileAtomic
} from "./chunk-532IIGQB.js";
import {
  HOOK_WALL_BUDGET_MS,
  incrementDegradationCount,
  logExtension,
  recordDegradationOnce
} from "./chunk-2K3MBIZS.js";
import {
  DOTNET_CSHARP_PROJECT_MARKERS,
  DOTNET_CSHARP_SOLUTION_MARKERS,
  detectFileKind,
  isJstsFactFile
} from "./chunk-MODSN5ZX.js";
import {
  findNearestDirWithMarker,
  freshnessFromMtime,
  releaseWorkspaceTopologyIdleTimers
} from "./chunk-TJKH47KH.js";
import {
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getMaxLogSizeMB,
  logLatency,
  phaseFinished,
  phaseStarted
} from "./chunk-NNAUY4RR.js";
import {
  MAX_TIMER_DELAY_MS,
  isTestMode,
  nonNegativeIntEnv,
  positiveIntEnv,
  toPositiveFinite
} from "./chunk-IUOGRQO4.js";
import {
  FactStore,
  setFactStoreEvictionReporter
} from "./chunk-2U54ONB2.js";
import {
  direntsHaveMarkerGlobMatch,
  isAbsoluteFilePath,
  isExternalOrVendorFile,
  isWindowsPath,
  isWithinIdentity,
  normalizeEphemeralMapKey,
  normalizeMapKey,
  pathsEqual,
  realpathOrResolve,
  relativeInside,
  toPosix,
  toProjectRelativePath,
  uriToDiskPath,
  walkUpDirs
} from "./chunk-VKQI3QBW.js";
import {
  BoundedFifoMap,
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

// dist/clients/diagnostic-logger.js
import * as path from "node:path";
function getLogDir() {
  return path.join(getGlobalPiLensLogDir(), "logs");
}
function getLogFile() {
  const date = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  return path.join(getLogDir(), `${date}.jsonl`);
}
var _logger = null;
function getDiagnosticLogger() {
  if (!_logger) {
    _logger = createDiagnosticLogger();
  }
  return _logger;
}
function createDiagnosticLogger() {
  const writer = createNdjsonLogger({
    filePath: () => getLogFile(),
    maxBytes: getMaxLogSizeMB() * 1024 * 1024,
    backupPath: () => getLogFile().replace(/\.jsonl$/, ".rotated.jsonl")
  });
  return {
    log(entry) {
      if (isTestMode()) {
        return;
      }
      writer.log(entry);
    },
    logCaught(d, context, shownInline = false) {
      this.log({
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        tool: d.tool || "unknown",
        ruleId: d.rule || d.id || "unknown",
        severity: d.severity || "warning",
        language: d.language || "unknown",
        filePath: d.filePath,
        line: d.line || 1,
        column: d.column || 1,
        message: d.message || "",
        caughtByPipeline: true,
        shownInline,
        autoFixed: false,
        shownToAgent: shownInline,
        agentFixed: false,
        unresolved: true,
        model: context.model,
        sessionId: context.sessionId,
        turnIndex: context.turnIndex,
        writeIndex: context.writeIndex
      });
    },
    async flush() {
      await writer.flush();
    }
  };
}

// dist/clients/session-summary.js
function formatSlopScoreSummary(summary) {
  if (summary.totalRuleDiagnostics === 0 || summary.totalKlocWritten <= 0) {
    return "";
  }
  const topRules = summary.ruleCounts.slice(0, 3);
  const detail = topRules.length > 0 ? "  (" + topRules.map((entry) => entry.ruleId + " \xD7" + entry.count).join(", ") + ")" : "";
  return `Slop score: ${summary.scorePerKloc.toFixed(1)}/KLOC${detail}`;
}

// dist/clients/dispatch/dispatcher.js
import * as fs2 from "node:fs";
import * as path2 from "node:path";

// dist/clients/dispatch/plan.js
function primary(kind) {
  const group = getPrimaryDispatchGroup(kind, true);
  if (!group) {
    throw new Error(`Missing primary dispatch group for ${kind}`);
  }
  return group;
}
var LANGUAGE_CAPABILITY_MATRIX = {
  jsts: {
    name: "JavaScript/TypeScript Linting",
    capabilities: ["types", "security", "smells", "format", "lint"],
    writeGroups: [
      primary("jsts"),
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["jsts"] },
      { mode: "all", runnerIds: ["fact-rules"], filterKinds: ["jsts"] },
      { mode: "all", runnerIds: ["ast-grep-napi"], filterKinds: ["jsts"] },
      {
        mode: "fallback",
        runnerIds: ["eslint", "oxlint", "biome-check-json"],
        filterKinds: ["jsts"]
      }
    ]
  },
  python: {
    name: "Python Linting",
    capabilities: ["types", "lint", "smells"],
    writeGroups: [
      primary("python"),
      { mode: "fallback", runnerIds: ["ruff-lint"], filterKinds: ["python"] },
      { mode: "fallback", runnerIds: ["mypy"], filterKinds: ["python"] },
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["python"] },
      { mode: "all", runnerIds: ["fact-rules"], filterKinds: ["python"] }
    ]
  },
  go: {
    name: "Go Linting",
    capabilities: ["types", "lint", "smells"],
    writeGroups: [
      primary("go"),
      { mode: "fallback", runnerIds: ["golangci-lint"], filterKinds: ["go"] },
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["go"] },
      { mode: "all", runnerIds: ["fact-rules"], filterKinds: ["go"] }
    ]
  },
  rust: {
    name: "Rust Linting",
    capabilities: ["types", "lint", "smells"],
    writeGroups: [
      primary("rust"),
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["rust"] },
      { mode: "all", runnerIds: ["fact-rules"], filterKinds: ["rust"] }
    ]
  },
  ruby: {
    name: "Ruby Linting",
    capabilities: ["types", "lint", "smells"],
    writeGroups: [
      primary("ruby"),
      { mode: "fallback", runnerIds: ["rubocop"], filterKinds: ["ruby"] },
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["ruby"] },
      { mode: "all", runnerIds: ["fact-rules"], filterKinds: ["ruby"] }
    ]
  },
  cxx: {
    name: "C/C++ Linting",
    capabilities: ["types", "lint", "smells"],
    writeGroups: [
      primary("cxx"),
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["cxx"] }
    ]
  },
  cmake: {
    name: "CMake Processing",
    capabilities: ["lint"],
    writeGroups: [
      primary("cmake"),
      { mode: "all", runnerIds: ["fact-rules"], filterKinds: ["cmake"] }
    ]
  },
  fish: {
    name: "Fish Script Formatting",
    capabilities: ["format"],
    writeGroups: [primary("fish")]
  },
  shell: {
    name: "Shell Script Linting",
    capabilities: ["lint", "security", "format"],
    writeGroups: [
      primary("shell"),
      { mode: "all", runnerIds: ["shfmt"], filterKinds: ["shell"] },
      { mode: "all", runnerIds: ["fact-rules"], filterKinds: ["shell"] }
    ]
  },
  json: {
    name: "JSON Processing",
    capabilities: ["format", "lint"],
    writeGroups: [
      primary("json"),
      { mode: "all", runnerIds: ["trivy-config"], filterKinds: ["json"] }
    ]
  },
  markdown: {
    name: "Markdown Processing",
    capabilities: ["docs", "format", "lint"],
    writeGroups: [
      primary("markdown"),
      { mode: "all", runnerIds: ["markdownlint"], filterKinds: ["markdown"] }
    ]
  },
  css: {
    name: "CSS Processing",
    capabilities: ["format", "lint"],
    writeGroups: [
      primary("css"),
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["css"] },
      { mode: "all", runnerIds: ["ast-grep-napi"], filterKinds: ["css"] }
    ]
  },
  yaml: {
    name: "YAML Processing",
    capabilities: ["format", "lint"],
    writeGroups: [
      primary("yaml"),
      { mode: "all", runnerIds: ["actionlint"], filterKinds: ["yaml"] }
    ]
  },
  "helm-template": {
    name: "Helm Template Linting",
    capabilities: ["lint"],
    writeGroups: [primary("helm-template")]
  },
  sql: {
    name: "SQL Processing",
    capabilities: ["format", "lint"],
    writeGroups: [primary("sql")]
  },
  html: {
    name: "HTML Linting",
    capabilities: ["lint"],
    writeGroups: [
      primary("html"),
      { mode: "all", runnerIds: ["ast-grep-napi"], filterKinds: ["html"] }
    ]
  },
  docker: {
    name: "Dockerfile Linting",
    capabilities: ["lint"],
    writeGroups: [primary("docker")]
  },
  php: {
    name: "PHP Linting",
    capabilities: ["types", "lint"],
    writeGroups: [
      primary("php"),
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["php"] }
    ]
  },
  powershell: {
    name: "PowerShell Linting",
    capabilities: ["lint"],
    writeGroups: [primary("powershell")]
  },
  prisma: {
    name: "Prisma Schema Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("prisma")]
  },
  csharp: {
    name: "C# Linting",
    capabilities: ["types", "lint"],
    writeGroups: [
      primary("csharp"),
      { mode: "all", runnerIds: ["tree-sitter"], filterKinds: ["csharp"] }
    ]
  },
  fsharp: {
    name: "F# Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("fsharp")]
  },
  java: {
    name: "Java Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("java")]
  },
  kotlin: {
    name: "Kotlin Linting",
    capabilities: ["types", "lint", "format", "smells"],
    writeGroups: [
      primary("kotlin"),
      { mode: "fallback", runnerIds: ["detekt"], filterKinds: ["kotlin"] }
    ]
  },
  lean: {
    name: "Lean 4 Diagnostics",
    capabilities: ["types", "lint"],
    writeGroups: [primary("lean")]
  },
  swift: {
    name: "Swift Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("swift")]
  },
  dart: {
    name: "Dart Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("dart")]
  },
  lua: {
    name: "Lua Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("lua")]
  },
  zig: {
    name: "Zig Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("zig")]
  },
  haskell: {
    name: "Haskell Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("haskell")]
  },
  groovy: {
    name: "Groovy Diagnostics",
    // groovy-language-server publishes syntax and unresolved-class errors,
    // never type errors (#5235), so the row does not claim "types".
    capabilities: ["lint"],
    writeGroups: [primary("groovy")]
  },
  elixir: {
    name: "Elixir Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("elixir")]
  },
  gleam: {
    name: "Gleam Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("gleam")]
  },
  ocaml: {
    name: "OCaml Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("ocaml")]
  },
  clojure: {
    name: "Clojure Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("clojure")]
  },
  cue: {
    name: "CUE Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("cue")]
  },
  terraform: {
    name: "Terraform Linting",
    capabilities: ["types", "lint", "security"],
    writeGroups: [primary("terraform")]
  },
  terragrunt: {
    name: "Terragrunt Linting",
    capabilities: ["lint", "format"],
    writeGroups: [primary("terragrunt")]
  },
  nix: {
    name: "Nix Linting",
    capabilities: ["types", "lint"],
    writeGroups: [primary("nix")]
  },
  toml: {
    name: "TOML Linting",
    capabilities: ["lint", "format"],
    writeGroups: [primary("toml")]
  }
};
function toWritePlan(entry) {
  return {
    name: entry.name,
    capabilities: entry.capabilities,
    groups: [...entry.writeGroups]
  };
}
var TOOL_PLANS = Object.fromEntries(Object.entries(LANGUAGE_CAPABILITY_MATRIX).map(([kind, entry]) => [
  kind,
  toWritePlan(entry)
]));
function getToolPlan(kind) {
  return TOOL_PLANS[kind];
}

// dist/clients/dispatch/adopted-root-runners.js
var ADOPTED_ROOT_RUNNER_ALLOWLIST = [
  "lsp",
  "fish-indent",
  "php-lint"
];
var ADMITTED = new Set(ADOPTED_ROOT_RUNNER_ALLOWLIST);
function isAdoptedRootRunnerAdmitted(runnerId) {
  return ADMITTED.has(runnerId);
}
function filterGroupsForAdoptedRoot(groups) {
  const filtered = [];
  for (const group of groups) {
    const runnerIds = [];
    for (const runnerId of group.runnerIds) {
      if (isAdoptedRootRunnerAdmitted(runnerId))
        runnerIds.push(runnerId);
    }
    if (runnerIds.length === 0)
      continue;
    filtered.push(runnerIds.length === group.runnerIds.length ? group : { ...group, runnerIds });
  }
  return filtered;
}

// dist/clients/dispatch/lane-copies.js
function semanticRank(semantic) {
  if (semantic === "blocking")
    return 4;
  if (semantic === "warning")
    return 3;
  if (semantic === "fixed")
    return 2;
  if (semantic === "silent")
    return 1;
  return 0;
}
function laneKey(d) {
  return `${d.line ?? 1}\0${normalizeRuleId(d.rule ?? "")}`;
}
function laneCopyStandsFor(lane) {
  const rankByKey = /* @__PURE__ */ new Map();
  for (const d of lane) {
    const key = laneKey(d);
    rankByKey.set(key, Math.max(rankByKey.get(key) ?? 0, semanticRank(d.semantic)));
  }
  return (d) => (rankByKey.get(laneKey(d)) ?? -1) >= semanticRank(d.semantic);
}

// dist/clients/dispatch/disabled-runners.js
var DISABLED_BY_CONFIG_SKIP_REASON = "disabled-by-config";
var DISABLED_RUNNERS_POINTER = "/dispatch/disabledRunners";
function memberPointer(index) {
  return `${DISABLED_RUNNERS_POINTER}/${index}`;
}
function memberProvenance(resolution, index) {
  return resolution.provenance.get(memberPointer(index)) ?? resolution.provenance.get(DISABLED_RUNNERS_POINTER);
}
function dispatchSection(value) {
  const section = value.dispatch;
  return section && typeof section === "object" && !Array.isArray(section) ? section : {};
}
function disabledRunnersOf(resolution) {
  const members = dispatchSection(resolution.value).disabledRunners;
  if (!Array.isArray(members))
    return { runners: [], records: [] };
  const validate = runnerIdentityPopulated();
  const seen = /* @__PURE__ */ new Set();
  const runners = [];
  const records = [];
  members.forEach((member, index) => {
    if (typeof member !== "string" || seen.has(member))
      return;
    const decidedBy = memberProvenance(resolution, index);
    if (validate && !isKnownRunnerId(member)) {
      const pointer = memberPointer(index);
      const file = decidedBy?.file ?? resolution.documents.at(-1)?.file ?? "";
      records.push({
        code: "PILENS_CFG_0005",
        file,
        key: pointer,
        subject: migrationSubject(file, pointer),
        reason: `dispatch.disabledRunners entry "${boundedKeyLabel(member)}" is not a recognized dispatch runner id; dropped`,
        ...decidedBy?.tier ? { tier: decidedBy.tier } : {}
      });
      return;
    }
    seen.add(member);
    runners.push({ id: member, ...decidedBy ? { decidedBy } : {} });
  });
  return { runners, records };
}
function disabledRunnerIdsFor(resolution) {
  const resolved = disabledRunnersOf(resolution);
  if (resolved.records.length > 0) {
    const anchor = resolved.records.at(-1);
    const file = anchor?.file ?? resolution.documents.at(-1)?.file ?? "";
    reportPiLensConfigRecords(finalizeRecords(resolved.records, {
      file,
      ...anchor?.tier ? { tier: anchor.tier } : {}
    }));
  }
  return resolved.runners.length === 0 ? void 0 : new Set(resolved.runners.map((runner) => runner.id));
}

// dist/clients/dispatch/language-lint.js
var NOT_CONFIGURED_FOR_LANGUAGE_SKIP_REASON = "not-configured-for-language";
function configuredLintForFile(resolution, filePath) {
  const { config } = languageConfigOf(resolution);
  const match = languagePolicyForFile(config, filePath);
  const lint = configuredLintOf(match?.policy);
  if (!match || !lint)
    return { lint: void 0, records: [] };
  if (yieldsToProject(match.policy.lint, () => projectLintChoice(filePath)))
    return { lint: void 0, records: [] };
  const validate = runnerIdentityPopulated();
  const key = match.policy.key;
  const pointer = languagePointer(key, "lint", "tools");
  const decidedBy = resolution.provenance.get(pointer);
  const file = decidedBy?.file ?? resolution.documents.at(-1)?.file ?? "";
  const tools = [];
  const records = [];
  lint.tools.forEach((id, index) => {
    const known = !validate || isKnownRunnerId(id);
    if (known && isSelectableLinterId(id)) {
      tools.push(id);
      return;
    }
    const memberPointer2 = `${pointer}/${index}`;
    records.push({
      code: "PILENS_CFG_0005",
      file,
      key: memberPointer2,
      subject: migrationSubject(file, memberPointer2),
      reason: known ? `languages.${boundedKeyLabel(key)}.lint.tools names a runner that is not a selectable linter; dropped` : `languages.${boundedKeyLabel(key)}.lint.tools names an id that is not a registered dispatch runner; dropped`,
      ...decidedBy?.tier ? { tier: decidedBy.tier } : {}
    });
  });
  return { lint: { tools, mode: lint.mode }, records };
}
function configuredLintFor(resolution, filePath) {
  const resolved = configuredLintForFile(resolution, filePath);
  if (resolved.records.length > 0) {
    const anchor = resolved.records.at(-1);
    reportPiLensConfigRecords(finalizeRecords(resolved.records, {
      file: anchor?.file ?? "",
      ...anchor?.tier ? { tier: anchor.tier } : {}
    }));
  }
  return resolved.lint;
}
function isUnconfiguredLinter(lint, runnerId) {
  return lint !== void 0 && isSelectableLinterId(runnerId) && !lint.tools.includes(runnerId);
}
function continuesPastSuccess(lint, runnerId) {
  return lint !== void 0 && lint.mode === "all" && isSelectableLinterId(runnerId);
}
function endsLintFallback(lint, runnerId, result) {
  return lint !== void 0 && lint.mode === "fallback" && lint.tools.includes(runnerId) && result.status === "failed" && result.failureKind === BLOCKING_DIAGNOSTICS_FAILURE_KIND;
}
function endsLintFallbackWhenDeferred(lint, runnerId) {
  return lint !== void 0 && lint.mode === "fallback" && lint.tools.includes(runnerId);
}
function orderLintFallback(groups, lint) {
  if (lint?.mode === "all")
    return liftBehindNonLinters(groups, lint);
  if (lint?.mode !== "fallback" || lint.tools.length === 0)
    return [...groups];
  const movable = /* @__PURE__ */ new Map();
  for (const group of groups) {
    if (group.semantic !== void 0)
      continue;
    for (const id of group.runnerIds)
      if (lint.tools.includes(id) && !movable.has(id))
        movable.set(id, group);
  }
  const ordered = [];
  for (const id of lint.tools)
    if (movable.has(id))
      ordered.push(id);
  if (ordered.length === 0)
    return [...groups];
  const moved = new Set(ordered);
  const kept = [];
  for (const group of groups) {
    if (group.semantic !== void 0) {
      kept.push(group);
      continue;
    }
    const runnerIds = [];
    for (const id of group.runnerIds)
      if (!moved.has(id))
        runnerIds.push(id);
    if (runnerIds.length > 0)
      kept.push({ ...group, runnerIds });
  }
  const first = movable.get(ordered[0] ?? "");
  return [
    ...kept,
    {
      mode: "fallback",
      runnerIds: ordered,
      ...first?.filterKinds === void 0 ? {} : { filterKinds: first.filterKinds }
    }
  ];
}
function liftBehindNonLinters(groups, lint) {
  const kept = [];
  const lifted = [];
  for (const group of groups) {
    const gate = group.runnerIds.findIndex((id) => !isSelectableLinterId(id));
    if (group.mode !== "fallback" || group.semantic !== void 0 || gate < 0) {
      kept.push(group);
      continue;
    }
    const stays = group.runnerIds.slice(0, gate + 1);
    const behind = [];
    for (const id of group.runnerIds.slice(gate + 1))
      if (lint.tools.includes(id))
        behind.push(id);
      else
        stays.push(id);
    if (behind.length === 0) {
      kept.push(group);
      continue;
    }
    kept.push({ ...group, runnerIds: stays });
    lifted.push({
      mode: "all",
      runnerIds: behind,
      ...group.filterKinds === void 0 ? {} : { filterKinds: group.filterKinds }
    });
  }
  return [...kept, ...lifted];
}

// dist/clients/dispatch/tool-profile.js
var DEFAULT_TOOL_PROFILE = {
  dedupPriority: 50
};
var TOOL_PROFILE_MAP = {
  "tree-sitter:silent-error": { dedupPriority: 200 },
  lsp: { dedupPriority: 120 },
  eslint: { dedupPriority: 110 },
  biome: { dedupPriority: 100 },
  "biome-check-json": { dedupPriority: 100 },
  "tree-sitter": { dedupPriority: 90 },
  "ast-grep-napi": { dedupPriority: 80 },
  "ast-grep": { dedupPriority: 80 },
  "ruff-lint": { dedupPriority: 95 },
  oxlint: { dedupPriority: 95 },
  rubocop: { dedupPriority: 95 },
  "go-vet": { dedupPriority: 95 },
  "golangci-lint": { dedupPriority: 95 },
  "rust-clippy": { dedupPriority: 95 },
  shellcheck: { dedupPriority: 95 },
  opengrep: { dedupPriority: 105 },
  "trivy-config": { dedupPriority: 105 }
};
function getToolProfile(tool, defectClass) {
  const t = tool.toLowerCase();
  if (defectClass === "silent-error" && t === "tree-sitter") {
    return TOOL_PROFILE_MAP["tree-sitter:silent-error"];
  }
  return TOOL_PROFILE_MAP[t] ?? DEFAULT_TOOL_PROFILE;
}

// dist/clients/dispatch/earlier-look.js
function earlierLookFactKey(filePath) {
  return `session.earlierLook.${normalizeMapKey(filePath)}`;
}
function stampRows(rows, ctx) {
  return stampLineHashes(rows, ctx.facts.getFileFact(ctx.filePath, "file.content"), (d) => pathsEqual(d.filePath, ctx.filePath));
}
function movedKey(d) {
  return d.lineHash === void 0 ? void 0 : JSON.stringify([d.tool, d.rule, foldSpace(d.message), d.lineHash]);
}
function writtenLine(d, ctx) {
  const line = d.line ?? 0;
  return spanOverlapsModifiedRanges(line, line, ctx.modifiedRanges);
}
function pairMovedRows(input) {
  const candidates = /* @__PURE__ */ new Map();
  input.current.forEach((d, index) => {
    const key = input.currentKey(d);
    if (key === void 0)
      return;
    const rows = candidates.get(key);
    if (rows)
      rows.push(index);
    else
      candidates.set(key, [index]);
  });
  const used = /* @__PURE__ */ new Set();
  const pairedEarlier = /* @__PURE__ */ new Set();
  for (const earlier of input.earlier) {
    const key = input.earlierKey(earlier);
    if (key === void 0)
      continue;
    const rows = candidates.get(key);
    if (!rows)
      continue;
    const earlierLine = input.lineOf(earlier);
    let best = -1;
    let bestRank = Number.POSITIVE_INFINITY;
    for (const index of rows) {
      if (used.has(index))
        continue;
      const current = input.current[index];
      const currentLine = input.lineOf(current);
      const currentWritten = input.written(current);
      let rank = 1;
      if (currentWritten)
        rank = 2;
      else if (earlierLine !== void 0 && currentLine === earlierLine)
        rank = 0;
      if (rank < bestRank) {
        bestRank = rank;
        best = index;
      }
    }
    if (best < 0)
      continue;
    used.add(best);
    pairedEarlier.add(earlier);
  }
  return {
    fresh: input.current.filter((_, index) => !used.has(index)),
    pairedEarlier
  };
}
function notInLook(rows, look, keyOf, written) {
  return pairMovedRows({
    earlier: look?.rows ?? [],
    current: rows,
    earlierKey: movedKey,
    currentKey: keyOf,
    lineOf: (d) => d.line,
    written
  }).fresh;
}
function answered(look, d) {
  if (look === void 0 || d.runnerId === void 0)
    return false;
  if (d.serverId !== void 0) {
    if (look.silentServerIds.has(d.serverId))
      return false;
    if (look.serverIds.has(d.serverId))
      return true;
  }
  return look.runnerIds.has(d.runnerId);
}
function withoutUnknownNotes(rows, isNote, place, look) {
  const placed = place({
    status: "succeeded",
    semantic: "warning",
    diagnostics: [...rows]
  }).diagnostics;
  return rows.filter((d, i) => !isNote(d) || placed[i]?.lateDelta === void 0 || answered(look, d));
}

// dist/clients/dispatch/late-delta.js
import * as fs from "node:fs";

// dist/clients/dispatch/pre-edit-seed.js
var PRE_EDIT_SEED_RUNNER_IDS = /* @__PURE__ */ new Set([
  "actionlint",
  "biome-check-json",
  "credo",
  "detekt",
  "eslint",
  "golangci-lint",
  "hadolint",
  "htmlhint",
  "ktlint",
  "markdownlint",
  "oxlint",
  "psscriptanalyzer",
  "rubocop",
  "ruff-lint",
  "rust-clippy",
  "shellcheck",
  "spellcheck",
  "sqlfluff",
  "stylelint",
  "swiftlint",
  "tflint",
  "vale",
  "yamllint"
]);
var PRE_EDIT_EDIT_GATED_RUNNER_IDS = /* @__PURE__ */ new Set([
  "ast-grep-napi",
  "tree-sitter"
]);
var PRE_EDIT_SEED_SPANLESS_RUNNER_IDS = /* @__PURE__ */ new Set([
  ...PRE_EDIT_SEED_RUNNER_IDS,
  ...PRE_EDIT_EDIT_GATED_RUNNER_IDS
]);
function isPreEditSeedRunner(runnerId, spanless) {
  return spanless ? PRE_EDIT_SEED_SPANLESS_RUNNER_IDS.has(runnerId) : PRE_EDIT_SEED_RUNNER_IDS.has(runnerId);
}
var MAX_PRE_EDIT_SEED_FINDINGS = 1e3;
function preEditSeedFactKey(filePath) {
  return `session.preEdit.${filePath}`;
}
function preEditAbsentFactKey(filePath) {
  return `session.preEditAbsent.${filePath}`;
}
function seedFromCapture(findings, content, spanless = false, warnings = []) {
  const seeded = [...findings, ...warnings].filter((d) => (d.semantic === "blocking" || warnings.includes(d)) && d.runnerId !== void 0 && isPreEditSeedRunner(d.runnerId, spanless) && d.line !== void 0);
  return stampLineHashes(seeded.slice(0, MAX_PRE_EDIT_SEED_FINDINGS), content, () => true).filter((d) => d.lineHash !== void 0);
}
function coversEveryLine(ranges, lineCount) {
  let next = 1;
  for (const r of [...ranges].sort((a, b) => a.start - b.start)) {
    if (r.start > next)
      return false;
    next = Math.max(next, r.end + 1);
  }
  return next > lineCount;
}
function classifyPreExisting(seed, current, content, answered2, modifiedRanges, reported = []) {
  const lines = content.split(/\r?\n/);
  const candidates = [...current, ...reported];
  const kept = seededFindings(seed, candidates, {
    count: lines.length,
    hashAt: (line) => {
      const text = lines[line - 1];
      return text === void 0 ? void 0 : lineHashOf(text);
    }
  }, answered2, modifiedRanges);
  const observed = new Set(candidates);
  const blocking = new Set(current);
  return {
    preExisting: kept.filter((d) => blocking.has(d)),
    nextSeed: stampLineHashes(kept, content, (d) => observed.has(d))
  };
}
function seededFindings(seed, current, lines, answered2, modifiedRanges) {
  const spanGated = modifiedRanges !== void 0 && modifiedRanges.length > 0 && !coversEveryLine(modifiedRanges, lines.count);
  const usable = (d) => !spanGated || d.runnerId === void 0 || !PRE_EDIT_EDIT_GATED_RUNNER_IDS.has(d.runnerId);
  const candidates = current.filter((d) => d.runnerId !== void 0 && PRE_EDIT_SEED_SPANLESS_RUNNER_IDS.has(d.runnerId));
  return retainRecordedFindings(seed.filter(usable), candidates, {
    positionOf: () => ANY_POSITION,
    keepUnobserved: (d) => d.runnerId === void 0 || !answered2.has(d.runnerId),
    matchesAnywhere: (prior, observed) => prior.lineHash !== void 0 && observed.line !== void 0 && prior.lineHash === lines.hashAt(observed.line)
  }).kept;
}

// dist/clients/dispatch/late-delta.js
var placedMessage = (d) => `${crossLaneKey(d)}\0${foldSpace(d.message)}`;
function answerFromState(state) {
  const { filePath, runnerId, knownRows, seed, createdByThisWrite, hashes, changedLines, ranges } = state;
  const seen = new Set(knownRows?.map(placedMessage));
  const answer = (result) => {
    const rows = result.diagnostics.map((d) => ({
      ...d,
      runnerId: d.runnerId ?? runnerId
    }));
    const ownRows = rows.filter((d) => pathsEqual(d.filePath, filePath));
    const known = knownRows ?? [];
    const observedPlaced = new Set(ownRows.map(placedMessage));
    const remainingKnown = known.filter((prior) => !observedPlaced.has(placedMessage(prior)));
    const remainingOwn = ownRows.filter((d) => !seen.has(placedMessage(d)));
    const matched = recordedFindingsStillReported(remainingKnown, remainingOwn, {
      positionOf: () => ANY_POSITION,
      // Line text only: sharing identity on a changed line proves nothing
      // about whether the row is the old one (#6523 F14).
      matchesAnywhere: (prior, observed) => prior.lineHash !== void 0 && observed.line !== void 0 && hashes?.[observed.line - 1] === prior.lineHash
    });
    const moved = new Set(matched.map(({ observed }) => observed));
    const matchedKnown = new Set(matched.map(({ recorded }) => recorded));
    const unmatchedKnownIdentities = new Set(remainingKnown.filter((prior) => !matchedKnown.has(prior)).map(foldedFindingIdentity));
    const seeded = new Set(seed && hashes ? seededFindings(seed, rows, { count: hashes.length, hashAt: (line) => hashes[line - 1] }, /* @__PURE__ */ new Set(), ranges) : []);
    return {
      ...result,
      ...hashes && { lineHashes: hashes },
      diagnostics: rows.map((d) => {
        if (seen.has(placedMessage(d)) || moved.has(d) || seeded.has(d))
          return { ...d, lateDelta: "old" };
        const onNamedLine = changedLines.length > 0 && d.line !== void 0 && pathsEqual(d.filePath, filePath) && spanOverlapsModifiedRanges(d.line, d.line, changedLines);
        const sharesUnmatchedKnown = pathsEqual(d.filePath, filePath) && unmatchedKnownIdentities.has(foldedFindingIdentity(d));
        if (onNamedLine && sharesUnmatchedKnown)
          return { ...d, lateDelta: "unknown" };
        return createdByThisWrite || onNamedLine ? d : { ...d, lateDelta: "unknown" };
      })
    };
  };
  answer.state = state;
  return answer;
}
function lateDeltaAnswer(ctx, runnerId, snapshotKey) {
  if (!ctx.deltaMode)
    return (result) => result;
  const previous = ctx.facts.getBoundedSessionFact(snapshotKey);
  const seed = ctx.facts.getBoundedSessionFact(preEditSeedFactKey(ctx.filePath));
  const content = ctx.facts.getFileFact(ctx.filePath, "file.content");
  const hashes = content ? lineHashesOf(content) : void 0;
  const createdByThisWrite = previous === void 0 && ctx.facts.hasBoundedSessionFact(preEditAbsentFactKey(ctx.filePath));
  const ranges = ctx.modifiedRanges;
  const namedLines = ranges?.length && content !== void 0 && !coversEveryLine(ranges, normalizeToLF(content).split("\n").length) ? ranges : void 0;
  return answerFromState({
    filePath: ctx.filePath,
    runnerId,
    knownRows: previous,
    seed,
    createdByThisWrite,
    hashes,
    changedLines: namedLines ? [...namedLines] : [],
    ranges
  });
}
function extendLateDeltaAnswer(previous, current) {
  const prev = previous?.state;
  const next = current.state;
  if (!prev || !next)
    return current;
  const map = prev.hashes && next.hashes ? alignLines(prev.hashes, next.hashes) : void 0;
  const carried = map ? linesOfRanges(prev.changedLines).flatMap((line) => {
    const at = map(line);
    return at === void 0 ? [] : [at];
  }) : [];
  return answerFromState({
    filePath: prev.filePath,
    runnerId: prev.runnerId,
    knownRows: prev.knownRows,
    seed: prev.seed,
    createdByThisWrite: prev.createdByThisWrite,
    hashes: next.hashes,
    changedLines: rangesOfLines([
      ...carried,
      ...linesOfRanges(next.changedLines)
    ]),
    ranges: next.ranges
  });
}
var isOld = (d) => d.lateDelta === "old";
function inFileBeforeNote(d) {
  return isReportedError(d) && isOld(d) ? ` (already in the file before this edit${requestOldErrorFixes ? "; fix it too" : ""})` : "";
}
var MAX_REMEMBERED_FILES = 256;
var byFile = new BoundedLruCache(MAX_REMEMBERED_FILES);
var deltaSession = false;
function rememberLateDelta(ctx, place) {
  deltaSession = ctx.deltaMode;
  byFile.set(ctx.filePath, place);
}
function markLateAnswerRows(filePath, diagnostics) {
  const place = byFile.get(normalizeMapKey(filePath));
  if (place)
    return place({ status: "succeeded", diagnostics, semantic: "warning" }).diagnostics;
  return deltaSession ? diagnostics.map((d) => ({ ...d, lateDelta: "unknown" })) : diagnostics;
}
var requestOldErrorFixes = true;
function setRequirePreExistingFixes(value) {
  requestOldErrorFixes = value !== false;
}
function asksOldErrorFixes() {
  return requestOldErrorFixes;
}
var answeredErrors = new BoundedLruCache(MAX_REMEMBERED_FILES);
function noteAnsweredErrors(filePath, checker, errors, mtimeMs) {
  const key = normalizeMapKey(filePath);
  const checkers = answeredErrors.get(key) ?? /* @__PURE__ */ new Map();
  const before = checkers.get(checker);
  checkers.set(checker, {
    mtimeMs,
    errors: new Map([...errors].map((id) => [
      id,
      before?.errors.has(id) ? before.errors.get(id) : before?.mtimeMs
    ]))
  });
  answeredErrors.set(key, checkers);
}
function errorGoneAt(filePath, finding) {
  const times = [
    ...answeredErrors.get(normalizeMapKey(filePath))?.values() ?? []
  ].flatMap(({ errors }) => errors.get(finding) ?? []);
  return times.length > 0 ? Math.max(...times) : void 0;
}
var MAX_UNREAD_PER_FILE = 512;
var unreadWarnings = new BoundedLruCache(MAX_REMEMBERED_FILES);
function linesOnDisk(filePath) {
  try {
    return lineHashesOf(fs.readFileSync(filePath, "utf8"));
  } catch {
    return void 0;
  }
}
function unreadNow(filePath) {
  const key = normalizeMapKey(filePath);
  const unread = unreadWarnings.get(key);
  if (!unread?.length)
    return [];
  const now = linesOnDisk(filePath);
  const maps = /* @__PURE__ */ new Map();
  const lineNow = (lines, line) => {
    if (!lines || !now)
      return line;
    if (!maps.has(lines))
      maps.set(lines, alignLines(lines, now));
    return maps.get(lines)?.(line);
  };
  const moved = unread.flatMap(({ id, lines }) => {
    const [finding, line, column] = id.split(/[@:]/);
    const at = lineNow(lines, Number(line));
    return at === void 0 ? [] : [{ id: `${finding}@${at}:${column}`, lines: now }];
  });
  unreadWarnings.set(key, moved);
  return moved;
}
var unreadIds = (filePath) => new Set(unreadNow(filePath).map(({ id }) => id));
function noteCutWarnings(filePath, read, cut) {
  const settled = /* @__PURE__ */ new Set([...read, ...cut]);
  const kept = unreadNow(filePath).filter(({ id }) => !settled.has(id));
  if (kept.length === 0 && cut.length === 0)
    unreadWarnings.delete(normalizeMapKey(filePath));
  else
    keepUnread(filePath, kept, cut, linesOnDisk(filePath));
}
function noteDroppedWarnings(filePath, ids, lines) {
  const kept = unreadWarnings.get(normalizeMapKey(filePath)) ?? [];
  keepUnread(filePath, kept, ids, lines);
}
function keepUnread(filePath, kept, ids, lines) {
  const all = [...kept, ...ids.map((id) => ({ id, lines }))];
  unreadWarnings.set(normalizeMapKey(filePath), all.slice(-MAX_UNREAD_PER_FILE));
}
function resetLateDelta() {
  byFile.clear();
  answeredErrors.clear();
  unreadWarnings.clear();
  deltaSession = false;
}

// dist/clients/dispatch/dispatcher.js
var RunnerRegistry = class {
  runners = /* @__PURE__ */ new Map();
  register(runner) {
    if (this.runners.has(runner.id))
      return;
    this.runners.set(runner.id, runner);
    registerRunnerId(runner.id);
  }
  get(id) {
    return this.runners.get(id);
  }
  getForKind(kind, filePath) {
    const matching = [];
    const isTest = filePath ? isTestFile(filePath) : false;
    for (const runner of this.runners.values()) {
      if (isTest && runner.skipTestFiles)
        continue;
      if (runnerAppliesToKind(runner, kind)) {
        matching.push(runner);
      }
    }
    return matching.sort((a, b) => a.priority - b.priority);
  }
  list() {
    return Array.from(this.runners.values());
  }
  clear() {
    this.runners.clear();
  }
};
function runnerAppliesToKind(runner, kind) {
  return runner.appliesTo.length === 0 || kind !== void 0 && runner.appliesTo.includes(kind);
}
function normalizeCacheKey(cmd) {
  const normalized = cmd.replace(/\.(cmd|exe)$/i, "").toLowerCase();
  return `session.toolCache.${normalized}`;
}
var TOOL_PROBE_TIMEOUT_MS = 5e3;
var commandCheckers = /* @__PURE__ */ new Map();
async function checkToolAvailability(command) {
  if (!await isSpawnableCommand(command))
    return false;
  const key = normalizeCacheKey(command);
  let checker = commandCheckers.get(key);
  if (!checker) {
    checker = createAvailabilityChecker(command, "", ["--version"], {
      pathOnly: true,
      probeTimeout: TOOL_PROBE_TIMEOUT_MS,
      // A non-zero exit with no typed failure keeps its pre-#1476 meaning:
      // durable, cached for the session.
      unclassifiedFailureOutcome: "missing"
    });
    commandCheckers.set(key, checker);
  }
  return checker.isAvailableAsync();
}
function readFilePrefix(filePath, maxBytes = 4096) {
  let fd;
  try {
    fd = fs2.openSync(filePath, "r");
    const buffer = Buffer.alloc(maxBytes);
    const bytesRead = fs2.readSync(fd, buffer, 0, maxBytes, 0);
    return buffer.subarray(0, bytesRead).toString("utf8");
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0) {
      try {
        fs2.closeSync(fd);
      } catch {
      }
    }
  }
}
function createDispatchContext(filePath, cwd, pi, facts, blockingOnly, modifiedRanges, projectRoot, writeIndex, telemetryModel, telemetryProvider, sessionGeneration, sessionId, analysisRootMode) {
  const absoluteFilePath = resolveRunnerPath(cwd, filePath);
  const normalizedProjectRoot = normalizeMapKey(path2.resolve(projectRoot ?? cwd));
  const normalizedCwd = normalizeMapKey(resolveLanguageRootForFile(absoluteFilePath, cwd));
  const normalizedFilePath = normalizeMapKey(absoluteFilePath);
  const kindFilePath = !isWindowsPath(filePath) && filePath.includes("\\") ? path2.resolve(cwd, filePath) : absoluteFilePath;
  const kind = detectFileKind(kindFilePath);
  const contentPrefix = readFilePrefix(normalizedFilePath);
  const attributeMemo = createGitAttributeWalkMemo();
  const fileRole = detectFileRole(normalizedFilePath, contentPrefix, attributeMemo);
  const generatedDetail = fileRole === "generated" ? classifyGeneratedOrArtifactDetailed(normalizedFilePath, {
    content: contentPrefix,
    includeDeclarations: false
  }, attributeMemo) : void 0;
  const projectConfig = loadPiLensProjectConfig(normalizedCwd);
  const policyConfig = resolveDispatchPolicyConfigForFile(absoluteFilePath, normalizedProjectRoot);
  const rulePolicy = rulePolicyMapFromResolution(policyConfig, normalizedProjectRoot);
  const disabledRunnerIds = disabledRunnerIdsFor(policyConfig);
  const configuredLint = configuredLintFor(policyConfig, absoluteFilePath);
  return {
    filePath: normalizedFilePath,
    projectRoot: normalizedProjectRoot,
    cwd: normalizedCwd,
    kind,
    fileRole,
    analysisRootMode,
    generatedEvidence: generatedDetail?.evidence,
    generatedLineShapeMean: generatedDetail?.lineShapeMean,
    pi,
    autofix: false,
    deltaMode: !pi.getFlag("no-delta"),
    facts,
    projectConfig,
    rulePolicy,
    // Same resolution as `rulePolicy`, so a rule threshold follows the
    // edited file's nearest `.pi-lens.json` field by field (#5292).
    ruleThreshold: (ruleId) => ruleThresholdFromResolution(policyConfig, ruleId),
    ...disabledRunnerIds !== void 0 && { disabledRunnerIds },
    ...configuredLint !== void 0 && { configuredLint },
    blockingOnly,
    modifiedRanges,
    writeIndex,
    sessionGeneration,
    sessionId,
    telemetryModel,
    telemetryProvider,
    toolCwdMemo: {},
    async hasTool(command) {
      return checkToolAvailability(command);
    },
    log(message, level) {
      logExtension({
        subsystem: "dispatch",
        // exactOptionalPropertyTypes: an omitted level must stay omitted.
        ...level !== void 0 && { level },
        message,
        metadata: { filePath: normalizedFilePath, kind }
      });
    }
  };
}
function deltaBaselineFactKey(filePath) {
  return `session.baseline.${filePath}`;
}
function filterDelta(after, before, copyOf) {
  const unpaired = new Set(before);
  let fresh = after;
  const pair = (nameOf, mayPair, accept) => {
    const named = /* @__PURE__ */ new Map();
    for (const d of unpaired) {
      const name = nameOf(d);
      if (name === void 0)
        continue;
      const rows = named.get(name);
      if (rows)
        rows.push(d);
      else
        named.set(name, [d]);
    }
    fresh = fresh.filter((d) => {
      if (mayPair?.(d) === false)
        return true;
      const rows = named.get(nameOf(d) ?? "");
      if (!rows)
        return true;
      const index = accept ? rows.findIndex((seen2) => accept(d, seen2)) : 0;
      if (index < 0)
        return true;
      const [seen] = rows.splice(index, 1);
      if (seen)
        unpaired.delete(seen);
      return !seen;
    });
  };
  const moved = pairMovedRows({
    earlier: [...unpaired],
    current: fresh,
    earlierKey: copyOf.movedKey,
    currentKey: copyOf.movedKey,
    lineOf: copyOf.line,
    written: copyOf.written
  });
  fresh = moved.fresh;
  for (const d of moved.pairedEarlier)
    unpaired.delete(d);
  const laneAt = (d) => JSON.stringify([copyOf.key(d), copyOf.lane(d)]);
  const lanesBefore = new Set(before.map(laneAt));
  pair((d) => JSON.stringify([copyOf.key(d), foldSpace(d.message)]));
  pair((d) => JSON.stringify([d.id, foldSpace(d.message)]));
  pair(copyOf.key, (d) => !lanesBefore.has(laneAt(d)), (d, seen) => {
    const after2 = copyOf.lineHash(d);
    const before2 = copyOf.lineHash(seen);
    return after2 === void 0 || before2 === void 0 || after2 === before2;
  });
  pair((d) => JSON.stringify([d.id, copyOf.lineHash(d)]));
  const restated = /* @__PURE__ */ new Set();
  const sameColumn = (a, b) => a.column === b.column;
  for (const anyColumn of [false, true]) {
    for (const d of fresh) {
      if (restated.has(d))
        continue;
      const earlier = before.find((b) => unpaired.has(b) && (anyColumn || sameColumn(d, b)) && copyOf.restates(d, b));
      if (earlier === void 0)
        continue;
      unpaired.delete(earlier);
      restated.add(d);
    }
  }
  const stillReported = before.filter((b) => !unpaired.has(b));
  return {
    new: fresh.filter((d) => !restated.has(d) || !copyOf.takesOver(d)),
    fixed: [...unpaired].filter((b) => !stillReported.some((s) => sameColumn(s, b) && copyOf.restates(s, b)))
  };
}
function toolPriority(tool, defectClass) {
  return getToolProfile(tool, defectClass).dedupPriority;
}
function copyScore(d) {
  const defectClass = d.defectClass ?? classifyDiagnostic(d);
  return semanticRank(d.semantic) * 100 + toolPriority(d.tool, defectClass);
}
function dedupeOverlappingDiagnostics(diagnostics) {
  return standingFindings(diagnostics, (d) => d, copyScore).map((d) => ({
    ...d,
    defectClass: d.defectClass ?? classifyDiagnostic(d)
  }));
}
function blocksAsClassMember(d) {
  return d.semantic !== "blocking" && withClassSeverity(d) !== d;
}
function mergeFindingClasses(visible, held) {
  const heldKeys = new Set(held.map(findingClassKey));
  const slotByKey = /* @__PURE__ */ new Map();
  const merged = [];
  for (const d of visible) {
    const key = findingClassKey(d);
    if (key === void 0 || heldKeys.has(key)) {
      merged.push(d);
      continue;
    }
    const raised = withClassSeverity(d);
    const slot = slotByKey.get(key);
    if (slot === void 0) {
      slotByKey.set(key, merged.push(raised) - 1);
    } else if (copyScore(raised) > copyScore(merged[slot])) {
      merged[slot] = raised;
    }
  }
  return merged;
}
var SEVERITY_ORDER = [
  "hint",
  "info",
  "warning",
  "error"
];
function suppressRestatedFindings(diagnostics) {
  const standing = diagnostics.filter((d) => d.tool === "lsp" || d.tool === "hadolint");
  if (standing.length === 0)
    return diagnostics;
  const dropped = /* @__PURE__ */ new Set();
  for (const d of diagnostics) {
    const other = standing.find((s) => restatesFinding(s, d));
    if (other === void 0)
      continue;
    if (d.tool === "trivy-config") {
      if (semanticRank(other.semantic) >= semanticRank(d.semantic))
        dropped.add(d);
    } else if (SEVERITY_ORDER.indexOf(withClassSeverity(d).severity) > SEVERITY_ORDER.indexOf(other.severity)) {
      dropped.add(other);
    } else if (d.semantic !== "blocking" && d.severity !== "error") {
      dropped.add(d);
    }
  }
  return diagnostics.filter((d) => !dropped.has(d));
}
function isUnusedValueDiagnostic(d) {
  const raw = `${d.id ?? ""} ${d.rule ?? ""} ${d.message ?? ""}`.toLowerCase();
  if (raw.includes("no-unused"))
    return true;
  if (/\b(6133|6192|6196)\b/.test(raw))
    return true;
  const rule = String(d.rule ?? "").toLowerCase();
  if (rule.includes("unused"))
    return true;
  const message = d.message.toLowerCase();
  return message.includes("is declared but its value is never read") || message.includes("is assigned a value but never used") || message.includes("declared but never used") || message.includes("unused");
}
function isPromotableWarning(d) {
  return d.severity === "warning" && d.semantic === "warning";
}
function editedLineWarningScope(ctx) {
  const ranges = ctx.modifiedRanges;
  if (!ranges || ranges.length === 0)
    return void 0;
  const root = ctx.projectRoot ?? ctx.cwd;
  return (d) => d.line !== void 0 && !isCrossFileBlocker(d, ctx.filePath, root) && spanOverlapsModifiedRanges(d.line, d.line, ranges);
}
function promoteDeltaFindingsToBlockers(diagnostics, scope) {
  return diagnostics.map((d) => {
    if (d.runnerFault === true)
      return d;
    if (d.semantic === "blocking" || d.severity === "error")
      return d;
    if (scope.unused && isUnusedValueDiagnostic(d)) {
      return {
        ...d,
        severity: "error",
        semantic: "blocking",
        promotionNote: DELTA_UNUSED_PROMOTION_NOTE,
        fixSuggestion: d.fixSuggestion ?? "Remove the unused declaration or rename with '_' prefix if intentionally unused."
      };
    }
    if (scope.warnings && isPromotableWarning(d) && scope.warnings(d)) {
      return {
        ...d,
        severity: "error",
        semantic: "blocking",
        promotionNote: WARNINGS_AS_ERRORS_PROMOTION_NOTE
      };
    }
    return d;
  });
}
function primaryCoverageNotice(ctx, runnerLatencies, dedupe, refusedKey) {
  if (!ctx.kind)
    return { verdict: unchecked(NO_ANALYZER_REASON, { inapplicable: true }) };
  const sessionKey = `${ctx.sessionId ?? ""}\0${refusedKey}`;
  const lspEnabled = !ctx.pi.getFlag("no-lsp");
  const primary2 = getPrimaryDispatchGroup(ctx.kind, lspEnabled);
  if (!primary2 || primary2.runnerIds.length === 0)
    return {
      verdict: unchecked(noPrimaryCheckerReason(lspEnabled)),
      coverage: "unconfigured"
    };
  const relevant = runnerLatencies.filter((r) => primary2.runnerIds.includes(r.runnerId));
  if (relevant.length === 0)
    return {
      verdict: unchecked("no primary runner ran for this file")
    };
  const unconfirmedServerIds = [
    ...new Set(relevant.flatMap((r) => r.unconfirmedServerIds ?? []))
  ];
  const inconclusiveDetails = [
    ...new Set(relevant.flatMap((r) => {
      if (r.inconclusiveReason === void 0 || r.inconclusiveReason === "primary-unavailable")
        return [];
      const ids = r.unconfirmedServerIds ?? [];
      const subject = ids.length > 0 ? `${ids.join(", ")}: ` : "";
      const cause2 = TOUCH_INCONCLUSIVE_REASON_PHRASE[r.inconclusiveReason];
      return [`${subject}${cause2}`];
    }))
  ];
  if (unconfirmedServerIds.length > 0) {
    const deferredIds = new Set(relevant.flatMap((r) => r.deferredServerIds ?? []));
    const markerFor = (ids) => {
      const shown = ids.slice(0, 4);
      const remainder = ids.length - shown.length;
      return `${shown.join(", ")}${remainder > 0 ? ` +${remainder}` : ""}`;
    };
    const deferredServerIds = unconfirmedServerIds.filter((id) => deferredIds.has(id));
    const silentServerIds = unconfirmedServerIds.filter((id) => !deferredIds.has(id));
    const dedupeSet = (ids) => [...new Set(ids)].map(normalizeEphemeralMapKey).sort((a, b) => Number(a > b) - Number(a < b)).join(",");
    const inconclusiveKey = [...new Set(inconclusiveDetails)].sort((a, b) => Number(a > b) - Number(a < b)).join("; ");
    const onceKey2 = `${sessionKey}${ctx.kind}:partial:${dedupeSet(silentServerIds)}|${dedupeSet(deferredServerIds)}|${inconclusiveKey}`;
    const statusParts = [];
    if (deferredServerIds.length > 0)
      statusParts.push(`${markerFor(deferredServerIds)} deferred`);
    if (silentServerIds.length > 0)
      statusParts.push(`${markerFor(silentServerIds)} silent`);
    const verdict2 = unchecked(`${statusParts.join(", ")} (diagnostics are incomplete)`);
    if (dedupe) {
      if (coverageNoticeSeen.has(onceKey2))
        return { verdict: verdict2, scanners: { silentServerIds } };
      coverageNoticeSeen.add(onceKey2);
    }
    const coverageParts = [];
    if (deferredServerIds.length > 0) {
      coverageParts.push(`coverage: ${markerFor(deferredServerIds)} deferred \u2014 diagnostics are incomplete; findings arrive at turn end if the scan lands.`);
    }
    if (silentServerIds.length > 0) {
      coverageParts.push(`coverage: ${markerFor(silentServerIds)} silent \u2014 diagnostics are incomplete (not a clean result).`);
    }
    if (inconclusiveDetails.length > 0) {
      coverageParts.push(`cause: ${inconclusiveDetails.join("; ")}.`);
    }
    return {
      notice: {
        id: `coverage-partial:${ctx.kind}:${path2.basename(ctx.filePath)}`,
        message: coverageParts.join("\n"),
        filePath: ctx.filePath,
        severity: "warning",
        semantic: "warning",
        tool: "pi-lens"
      },
      verdict: verdict2,
      scanners: { silentServerIds }
    };
  }
  const primaryChecked = checkedVerdict("primary", relevant);
  if (primaryChecked)
    return { verdict: primaryChecked, coverage: "primary" };
  const primaryStillInFlight = relevant.some((r) => r.status === "pending" || r.status === "deferred");
  if (primaryStillInFlight) {
    const inFlightKey = `${sessionKey}in-flight:${ctx.kind}:${ctx.filePath}`;
    const repeat = dedupe && coverageNoticeSeen.has(inFlightKey);
    if (dedupe)
      coverageNoticeSeen.add(inFlightKey);
    return {
      verdict: unchecked(IN_FLIGHT_REASON, repeat ? { repeat: true } : {}),
      coverage: "in_flight"
    };
  }
  const plan = getToolPlan(ctx.kind);
  const fallbackRunnerIds = new Set((plan?.groups ?? []).filter((group) => !group.runnerIds.every((runnerId) => primary2.runnerIds.includes(runnerId))).flatMap((group) => group.runnerIds).filter((runnerId) => !primary2.runnerIds.includes(runnerId)));
  const STRUCTURAL_RUNNERS = /* @__PURE__ */ new Set([
    "tree-sitter",
    "ast-grep-napi",
    "spellcheck",
    "fact-rules",
    "opengrep"
  ]);
  const TYPE_CAPABLE_FALLBACK_RUNNERS = /* @__PURE__ */ new Set(["mypy"]);
  const fallbackChecked = checkedVerdict("fallback", runnerLatencies.filter((r) => fallbackRunnerIds.has(r.runnerId) && !STRUCTURAL_RUNNERS.has(r.runnerId) && (!plan?.capabilities.includes("types") || TYPE_CAPABLE_FALLBACK_RUNNERS.has(r.runnerId))));
  if (fallbackChecked)
    return { verdict: fallbackChecked, coverage: "fallback" };
  if (relevant.every((r) => r.runnerId === "lsp" && r.skipReason === "no-files-matched"))
    return {
      verdict: unchecked(`not analyzed (${NO_SERVER_REASON})`)
    };
  const cause = combinePrimaryUnavailableCauses(relevant.flatMap((r) => r.primaryUnavailableCause ?? []));
  const deniedRunnerIds = relevant.filter((r) => r.skipReason === DISABLED_BY_CONFIG_SKIP_REASON).map((r) => r.runnerId);
  const deniedNote = `${deniedRunnerIds.join(", ")} disabled in config by dispatch.disabledRunners`;
  const onlySwitchedOff = relevant.every((r) => r.skipReason === DISABLED_BY_CONFIG_SKIP_REASON || isNotApplicableSkipReason(r.skipReason) || r.primaryUnavailableCause === "disabled" || r.primaryUnavailableCause === "disabledFallback");
  const statedRows = relevant.filter((r) => r.status === "skipped" && r.skipReason !== void 0);
  const causesOf = (rows) => [
    ...new Set(rows.map((r) => `${r.runnerId}: ${SKIP_REASON_PHRASE[r.skipReason]}`))
  ];
  const statedCauses = causesOf(statedRows);
  const lineCauses = (rows) => {
    const refused = rows.filter((r) => r.skipReason === "trust-refused");
    const names = [...new Set(refused.map((r) => r.runnerId))];
    if (names.length < 2)
      return causesOf(rows);
    return [
      ...causesOf(rows.filter((r) => r.skipReason !== "trust-refused")),
      `not run for trust: ${names.join(", ")}`
    ];
  };
  const everyRowStated = statedRows.length === relevant.length;
  const unexplainedCauses = causesOf(statedRows.filter((r) => !isNotApplicableSkipReason(r.skipReason)));
  const carriedInconclusiveReason = inconclusiveDetails.length > 0 ? `; ${inconclusiveDetails.join("; ")}` : "";
  const unavailableReason = cause ? `no primary language server answered (${PRIMARY_UNAVAILABLE_CAUSE[cause]})${deniedRunnerIds.length > 0 ? `; ${deniedNote}` : ""}` : deniedRunnerIds.length > 0 ? onlySwitchedOff ? `not checked (${deniedNote})` : `not fully checked (a language tool is missing, timed out, or failed to run; ${deniedNote})` : everyRowStated ? `not checked (${lineCauses(statedRows).join("; ")})` : `not fully checked (a language tool is missing, timed out, or failed to run${unexplainedCauses.length > 0 ? `; ${lineCauses(statedRows.filter((r) => !isNotApplicableSkipReason(r.skipReason))).join("; ")}` : ""}${carriedInconclusiveReason})`;
  const verdict = unchecked(unavailableReason);
  if (ctx.analysisRootMode === "adopted") {
    return { verdict: unchecked(`not analyzed (${unavailableReason})`) };
  }
  if (onlySwitchedOff && (cause === "disabled" || cause === "disabledFallback" || cause === void 0 && deniedRunnerIds.length > 0)) {
    const disabledIds = [
      ...new Set(relevant.flatMap((r) => r.disabledPrimaryServerIds ?? []))
    ].sort((a, b) => Number(a > b) - Number(a < b));
    const onceKeys = [
      ...disabledIds.map((id) => `${sessionKey}disabled-primary:${id}`),
      ...deniedRunnerIds.map((id) => `${sessionKey}disabled-runner:${id}`)
    ];
    if (dedupe) {
      if (onceKeys.every((key) => coverageNoticeSeen.has(key)))
        return { verdict };
      for (const key of onceKeys)
        coverageNoticeSeen.add(key);
    }
    return {
      notice: {
        id: `coverage-disabled:${ctx.kind}:${[...disabledIds, ...deniedRunnerIds].join(",")}`,
        message: disabledIds.length === 0 ? `Pi-lens ${ctx.kind} analysis unconfirmed \u2014 Runner (${deniedRunnerIds.join(", ")}) is disabled in config by dispatch.disabledRunners, so no runner checks these files this session (not a clean result).` : deniedRunnerIds.length > 0 ? `Pi-lens ${ctx.kind} analysis unconfirmed \u2014 Primary LSP (${disabledIds.join(", ")}) is disabled in config by lsp.disabledServers and runner (${deniedRunnerIds.join(", ")}) by dispatch.disabledRunners, so nothing checks these files this session (not a clean result).` : cause === "disabled" ? `Pi-lens ${ctx.kind} analysis unconfirmed \u2014 Primary LSP (${disabledIds.join(", ")}) is disabled in config by lsp.disabledServers, so no language server checks these files this session (not a clean result).` : `Pi-lens ${ctx.kind} analysis unconfirmed \u2014 Primary LSP (${disabledIds.join(", ")}) is disabled in config by lsp.disabledServers and its fallback did not answer, so no language server checked these files (not a clean result).`,
        filePath: ctx.filePath,
        severity: "warning",
        semantic: "warning",
        tool: "pi-lens"
      },
      verdict
    };
  }
  const causeKey = [
    cause ?? "",
    ...relevant.map((r) => [
      r.runnerId,
      r.status,
      r.skipReason ?? "",
      r.failureKind ?? "",
      r.primaryUnavailableCause ?? "",
      r.inconclusiveReason ?? ""
    ].join(":")).sort((a, b) => Number(a > b) - Number(a < b)),
    ...[...new Set(deniedRunnerIds)].sort((a, b) => Number(a > b) - Number(a < b))
  ].join("|");
  const onceKey = `${sessionKey}${ctx.kind}:unavailable:${causeKey}`;
  if (dedupe) {
    if (coverageNoticeSeen.has(onceKey))
      return { verdict };
    coverageNoticeSeen.add(onceKey);
  }
  return {
    notice: {
      id: `coverage-unavailable:${ctx.kind}:${path2.basename(ctx.filePath)}`,
      message: everyRowStated && deniedRunnerIds.length === 0 ? `Pi-lens ${ctx.kind} analysis unavailable \u2014 ${statedCauses.join("; ")}, so this file was not checked (not a clean result).` : `Pi-lens ${ctx.kind} analysis unavailable \u2014 a language tool is missing, timed out, or failed to run, or the LSP server isn't ready yet, so this file was not fully checked (not a clean result).${unexplainedCauses.length > 0 ? ` Stated: ${unexplainedCauses.join("; ")}.` : ""}${inconclusiveDetails.length > 0 ? ` Stated: ${inconclusiveDetails.join("; ")}.` : ""}${deniedRunnerIds.length > 0 ? ` Runner (${deniedRunnerIds.join(", ")}) is also disabled in config by dispatch.disabledRunners.` : ""}`,
      filePath: ctx.filePath,
      severity: "warning",
      semantic: "warning",
      tool: "pi-lens"
    },
    verdict
  };
}
function buildCoverageNotice(ctx, runnerLatencies, dedupe) {
  const refused = runnerLatencies.filter((r) => r.skipReason === "trust-refused");
  const primaryIds = ctx.kind ? getPrimaryDispatchGroup(ctx.kind, !ctx.pi.getFlag("no-lsp"))?.runnerIds ?? [] : [];
  const namesOf = (rows) => [...new Set(rows.map((r) => r.runnerId))].map((id) => `${id}: ${SKIP_REASON_PHRASE["trust-refused"]}`).join("; ");
  const lineFor = (rows) => `not run for trust: ${[...new Set(rows.map((r) => r.runnerId))].join(", ")}`;
  const result = primaryCoverageNotice(ctx, runnerLatencies, dedupe, namesOf(refused));
  if (refused.length === 0)
    return result;
  const { verdict } = result;
  if (!verdict.checked && verdict.reason !== IN_FLIGHT_REASON) {
    const rest = refused.filter((r) => result.scanners || !primaryIds.includes(r.runnerId));
    const others = namesOf(rest);
    if (!others)
      return result;
    return {
      ...result,
      verdict: { ...verdict, reason: `${verdict.reason}; ${lineFor(rest)}` },
      ...result.scanners && {
        scanners: { ...result.scanners, otherReason: lineFor(rest) }
      },
      ...result.notice && {
        notice: {
          ...result.notice,
          message: `${result.notice.message} Not run: ${others}.`
        }
      }
    };
  }
  const names = namesOf(refused);
  const partial = verdict.checked ? { ...result, verdict: unchecked(lineFor(refused)) } : result;
  const onceKey = `${ctx.sessionId ?? ""}\0${ctx.kind}:refused:${names}`;
  if (dedupe) {
    if (coverageNoticeSeen.has(onceKey))
      return partial;
    coverageNoticeSeen.add(onceKey);
  }
  return {
    ...partial,
    notice: {
      id: `coverage-refused:${ctx.kind}:${path2.basename(ctx.filePath)}`,
      message: `Pi-lens ${ctx.kind} analysis unconfirmed \u2014 ${names}, so this file was not fully checked (not a clean result).`,
      filePath: ctx.filePath,
      severity: "warning",
      semantic: "warning",
      tool: "pi-lens"
    }
  };
}
var latencyReports = [];
var coverageNoticeSeen = /* @__PURE__ */ new Set();
var generatedSkipRecorded = /* @__PURE__ */ new Set();
function getLatencyReports() {
  return [...latencyReports];
}
function clearLatencyReports() {
  latencyReports.length = 0;
}
function clearCoverageNoticeState() {
  coverageNoticeSeen.clear();
  generatedSkipRecorded.clear();
}
function formatLatencyReport(report) {
  const lines = [];
  lines.push(`
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550`);
  lines.push(`\u{1F4CA} DISPATCH LATENCY REPORT: ${report.filePath.split("/").pop()}`);
  lines.push(`   Kind: ${report.fileKind || "unknown"} | Total: ${report.totalDurationMs}ms`);
  lines.push(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500`);
  lines.push(`Runner                          Duration  Status    Issues  Semantic`);
  lines.push(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500`);
  for (const r of report.runners) {
    const name = r.runnerId.padEnd(30);
    const dur = `${r.durationMs}ms`.padStart(8);
    const status = r.status.padStart(9);
    const issues = String(r.diagnosticCount).padStart(6);
    const sem = r.semantic.padStart(8);
    const slowMarker = r.durationMs > 500 ? " \u{1F525}" : r.durationMs > 100 ? " \u26A1" : "";
    lines.push(`${name}${dur}${status}${issues}${sem}${slowMarker}`);
  }
  lines.push(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500`);
  lines.push(`Total: ${report.runners.length} runners | Stopped early: ${report.stoppedEarly}`);
  lines.push(`Diagnostics: ${report.totalDiagnostics} (${report.blockers} blockers, ${report.warnings} warnings)`);
  const sorted = [...report.runners].sort((a, b) => b.durationMs - a.durationMs);
  if (sorted.length > 0 && sorted[0].durationMs > 100) {
    lines.push(`
\u{1F40C} Slowest runners:`);
    for (const r of sorted.slice(0, 3)) {
      if (r.durationMs > 50) {
        lines.push(`   ${r.runnerId}: ${r.durationMs}ms (${r.status})`);
      }
    }
  }
  lines.push(`\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550`);
  return lines.join("\n");
}
function coveringLaneAnswered2(lane, answerKindRunnerIds, inconclusiveServerIds) {
  return answerKindRunnerIds.has(lane.runnerId) && (lane.serverId === void 0 || !inconclusiveServerIds.has(lane.serverId));
}
function runnerDispatchContext(ctx, runnerId) {
  const owed = ctx.owedRanges?.get(runnerId);
  if (!owed?.length || !ctx.modifiedRanges)
    return ctx;
  return {
    ...ctx,
    modifiedRanges: rangesOfLines([
      ...linesOfRanges(ctx.modifiedRanges),
      ...linesOfRanges(owed)
    ])
  };
}
function importRecheckAnswer(ctx, runnerId) {
  const seed = ctx.facts.getBoundedSessionFact(preEditSeedFactKey(ctx.filePath));
  const content = ctx.facts.getFileFact(ctx.filePath, "file.content");
  return (result) => {
    const found = result.diagnostics.map((d) => ({
      ...d,
      runnerId: d.runnerId ?? runnerId
    }));
    const blocking = found.filter((d) => d.semantic === "blocking");
    const old = new Set(seed && content !== void 0 ? classifyPreExisting(seed, blocking, content, /* @__PURE__ */ new Set([runnerId])).preExisting : []);
    const isNews = (d) => d.semantic === "blocking" && !old.has(d);
    return {
      ...result,
      diagnostics: found.filter(isNews),
      outOfEditScope: [
        ...result.outOfEditScope ?? [],
        ...found.filter((d) => !isNews(d))
      ]
    };
  };
}
async function recheckRunners(ctx, groups, runnerIds, registry) {
  const admitted = ctx.analysisRootMode === "adopted" ? filterGroupsForAdoptedRoot(groups) : groups;
  const owned = admitted.flatMap((group) => {
    const ids = group.runnerIds.filter((id) => runnerIds.has(id));
    return ids.length > 0 ? [{ ...group, mode: "all", runnerIds: ids }] : [];
  });
  const results = await Promise.all(owned.map((group) => runGroup(ctx, group, registry)));
  return results.flatMap((result) => result.collectLaterRunnerIds);
}
function recordConfigSkip(latencies, ctx, runnerId, runnerStart, skipReason) {
  latencies.push({
    runnerId,
    startTime: runnerStart,
    endTime: Date.now(),
    durationMs: 0,
    status: "skipped",
    diagnosticCount: 0,
    semantic: "none",
    skipReason
  });
  logLatency({
    type: "runner",
    filePath: ctx.filePath,
    runnerId,
    durationMs: 0,
    status: "skipped",
    diagnosticCount: 0,
    semantic: "none",
    metadata: { skipReason }
  });
}
async function runGroup(ctx, group, registry, onRunnerResult) {
  const diagnostics = [];
  const latencies = [];
  let hadBlocker = false;
  const outOfEditScope = [];
  const inconclusiveRunnerIds = [];
  const inconclusiveServerIds = [];
  const answeredServerIds = [];
  const collectLaterRunnerIds = [];
  const editScopedRunnerIds = [];
  const answeredRunnerIds = [];
  const answerKindRunnerIds = [];
  const coveredRunners = [];
  const laneCtx = {
    ...ctx,
    coveringLaneAnswered: (lane) => coveringLaneAnswered2(lane, new Set(answerKindRunnerIds), new Set(inconclusiveServerIds))
  };
  const runnerIds = group.filterKinds ? group.runnerIds.filter((id) => {
    const runner = registry.get(id);
    return runner && ctx.kind && group.filterKinds?.includes(ctx.kind);
  }) : group.runnerIds;
  const semantic = group.semantic ?? "warning";
  for (const runnerId of runnerIds) {
    const runnerStart = Date.now();
    const runner = registry.get(runnerId);
    if (!runner) {
      latencies.push({
        runnerId,
        startTime: runnerStart,
        endTime: Date.now(),
        durationMs: 0,
        status: "skipped",
        diagnosticCount: 0,
        semantic: "unknown"
      });
      logLatency({
        type: "runner",
        filePath: ctx.filePath,
        runnerId,
        durationMs: 0,
        status: "not_registered",
        diagnosticCount: 0,
        semantic: "unknown"
      });
      continue;
    }
    if (runner.skipTestFiles && isTestFile(ctx.filePath)) {
      latencies.push({
        runnerId,
        startTime: runnerStart,
        endTime: Date.now(),
        durationMs: Date.now() - runnerStart,
        status: "test_file_skipped",
        diagnosticCount: 0,
        semantic: "none"
      });
      logLatency({
        type: "runner",
        filePath: ctx.filePath,
        runnerId,
        durationMs: 0,
        status: "test_file_skipped",
        diagnosticCount: 0,
        semantic: "none"
      });
      continue;
    }
    const appliesToCurrentKind = runnerAppliesToKind(runner, ctx.kind);
    if (!appliesToCurrentKind) {
      const runnerEnd2 = Date.now();
      latencies.push({
        runnerId,
        startTime: runnerStart,
        endTime: runnerEnd2,
        durationMs: 0,
        status: "skipped",
        diagnosticCount: 0,
        semantic: "unknown"
      });
      logLatency({
        type: "runner",
        filePath: ctx.filePath,
        runnerId,
        durationMs: 0,
        status: "skipped",
        diagnosticCount: 0,
        semantic: "unknown",
        metadata: { reason: "applies_to", kind: ctx.kind }
      });
      continue;
    }
    if (ctx.disabledRunnerIds?.has(runnerId)) {
      recordConfigSkip(latencies, ctx, runnerId, runnerStart, DISABLED_BY_CONFIG_SKIP_REASON);
      continue;
    }
    if (isUnconfiguredLinter(ctx.configuredLint, runnerId)) {
      recordConfigSkip(latencies, ctx, runnerId, runnerStart, NOT_CONFIGURED_FOR_LANGUAGE_SKIP_REASON);
      continue;
    }
    let shouldRun = true;
    if (runner.when) {
      try {
        shouldRun = await runner.when(ctx);
      } catch (error) {
        ctx.log(`Runner ${runner.id} precondition failed: ${error}`);
        shouldRun = false;
        inconclusiveRunnerIds.push(runner.id);
      }
    }
    if (!shouldRun) {
      latencies.push({
        runnerId,
        startTime: runnerStart,
        endTime: Date.now(),
        durationMs: Date.now() - runnerStart,
        status: "when_skipped",
        diagnosticCount: 0,
        semantic: runner.id
      });
      logLatency({
        type: "runner",
        filePath: ctx.filePath,
        runnerId,
        durationMs: 0,
        status: "when_skipped",
        diagnosticCount: 0,
        semantic: "when_condition"
      });
      continue;
    }
    const projectRoot = ctx.projectRoot ?? ctx.cwd;
    const runnerCtx = runnerDispatchContext(laneCtx, runner.id);
    const observedTier = ctx.importRecheck ? "collect-later" : ctx.writeIndex === void 0 ? "inline" : classifyObservedRunner(projectRoot, runner.id, ctx);
    if (observedTier === "collect-later") {
      const markedAtMs = Date.now();
      const latePlace = ctx.importRecheck ? void 0 : lateDeltaAnswer(runnerCtx, runner.id, deltaBaselineFactKey(ctx.filePath));
      if (latePlace)
        retargetSpawnTimeoutRetry(ctx.sessionId ?? "", runner.id, (previous) => pinRetryTarget(runner.id, {
          ctx: runnerCtx,
          semantic,
          markedAtMs,
          place: latePlace
        }, previous));
      const run = async () => {
        const startedAtMs = Date.now();
        const result2 = attributeGeneratedResult(ctx, await runRunner(runnerCtx, runner, semantic, {
          holdFlightUntilSettled: true,
          ...latePlace && { place: latePlace }
        }));
        const durationMs = Date.now() - startedAtMs;
        observeRunnerTier({
          filePath: ctx.filePath,
          projectRoot,
          runnerId: runner.id,
          observedTier,
          durationMs,
          result: result2
        });
        logLatency({
          type: "runner",
          filePath: ctx.filePath,
          runnerId: runner.id,
          startedAt: new Date(startedAtMs).toISOString(),
          durationMs,
          status: result2.status,
          diagnosticCount: result2.diagnostics.length,
          semantic: result2.semantic ?? semantic,
          metadata: {
            tier: "collect-later",
            delivered: "turn_end",
            ...ctx.importRecheck && { importRecheck: true },
            ...failureRowMetadata(result2)
          }
        });
        return result2;
      };
      const { promise: deferred, coalesced } = runCollectLater({
        projectRoot,
        runnerId: runner.id,
        filePath: ctx.filePath,
        start: run
      });
      deferRunnerFindings({
        filePath: ctx.filePath,
        cwd: ctx.cwd,
        projectRoot,
        runnerId: runner.id,
        markedAtMs,
        writeIndex: ctx.writeIndex,
        // On this entry alone: a write's own run of the file may share the
        // answer, and it delivers all of it.
        promise: deferred.then((answer) => ctx.importRecheck ? importRecheckAnswer(ctx, runner.id)(answer) : (latePlace ?? ((result2) => result2))(answer)),
        session: ctx.sessionGeneration,
        sessionId: ctx.sessionId
      });
      latencies.push({
        runnerId: runner.id,
        startTime: runnerStart,
        endTime: runnerStart,
        durationMs: 0,
        status: "pending",
        diagnosticCount: 0,
        semantic
      });
      recordRunner(ctx.filePath, runner.id, "pending", 0, 0, ctx.writeIndex);
      inconclusiveRunnerIds.push(runner.id);
      collectLaterRunnerIds.push(runner.id);
      logLatency({
        type: "runner",
        filePath: ctx.filePath,
        runnerId: runner.id,
        durationMs: 0,
        status: "pending",
        diagnosticCount: 0,
        semantic,
        metadata: {
          tier: "collect-later",
          delivered: "turn_end",
          ...ctx.importRecheck && { importRecheck: true },
          ...coalesced && { coalesced: true }
        }
      });
      if (group.mode === "fallback" && endsLintFallbackWhenDeferred(ctx.configuredLint, runner.id))
        break;
      continue;
    }
    const result = attributeGeneratedResult(ctx, await runRunner(runnerCtx, runner, semantic, {
      dispatch: ctx
    }));
    onRunnerResult?.(runnerId, result);
    const runnerEnd = Date.now();
    const duration = runnerEnd - runnerStart;
    if (ctx.writeIndex !== void 0) {
      observeRunnerTier({
        filePath: ctx.filePath,
        projectRoot,
        runnerId: runner.id,
        observedTier,
        durationMs: duration,
        result
      });
    }
    const skipReason = result.status === "skipped" && isRunnerSkipReason(result.skipReason) ? result.skipReason : void 0;
    const claimSource = result.status === "skipped" && isRunnerClaimSource(result.claimSource) ? result.claimSource : void 0;
    if (skipReason !== void 0 && TOOL_UNUSABLE_SKIP_REASONS.some((reason) => reason === skipReason))
      recordDegradationOnce({
        kind: "runner-skip-cause",
        subject: `${runnerId}:${skipReason}`,
        reason: `${runnerId} did not run: ${SKIP_REASON_PHRASE[skipReason]}`
      });
    latencies.push({
      runnerId,
      startTime: runnerStart,
      endTime: runnerEnd,
      durationMs: duration,
      status: result.status,
      diagnosticCount: result.diagnostics.length,
      semantic: result.semantic ?? semantic,
      ...result.failureKind !== void 0 && {
        failureKind: result.failureKind
      },
      ...result.inconclusive === true && { inconclusive: true },
      ...result.inconclusiveReason !== void 0 && {
        inconclusiveReason: result.inconclusiveReason
      },
      ...skipReason !== void 0 && {
        skipReason
      },
      ...claimSource !== void 0 && {
        claimSource
      },
      ...result.unconfirmedServerIds !== void 0 && {
        unconfirmedServerIds: result.unconfirmedServerIds
      },
      ...result.deferredServerIds !== void 0 && {
        deferredServerIds: result.deferredServerIds
      },
      ...result.answeredServerIds !== void 0 && {
        answeredServerIds: result.answeredServerIds
      },
      ...result.primaryUnavailableCause !== void 0 && {
        primaryUnavailableCause: result.primaryUnavailableCause
      },
      ...result.disabledPrimaryServerIds !== void 0 && {
        disabledPrimaryServerIds: result.disabledPrimaryServerIds
      },
      ...result.withheldNotice !== void 0 && {
        withheldNotice: result.withheldNotice
      }
    });
    logLatency({
      type: "runner",
      filePath: ctx.filePath,
      runnerId,
      startedAt: new Date(runnerStart).toISOString(),
      durationMs: duration,
      status: result.status,
      diagnosticCount: result.diagnostics.length,
      semantic: result.semantic ?? semantic,
      diagnostics: result.diagnostics.length > 0 ? result.diagnostics.map((d) => ({
        rule: d.rule,
        message: d.message.slice(0, 120),
        line: d.line,
        semantic: d.semantic
      })) : void 0,
      metadata: failureRowMetadata(result) ?? (skipReason !== void 0 || result.inconclusiveReason !== void 0 ? {
        ...skipReason !== void 0 && { skipReason },
        ...result.inconclusiveReason !== void 0 && {
          inconclusiveReason: result.inconclusiveReason
        },
        ...claimSource !== void 0 && { claimSource }
      } : void 0)
    });
    if (!ctx.preEditCapture)
      recordRunner(ctx.filePath, runnerId, result.status, result.diagnostics.length, duration, ctx.writeIndex);
    for (const d of result.diagnostics)
      d.runnerId ??= runnerId;
    for (const d of result.outOfEditScope ?? []) {
      d.runnerId ??= runnerId;
      outOfEditScope.push(d);
    }
    if (reachedNoVerdict(result)) {
      inconclusiveRunnerIds.push(runnerId);
      if (result.answeredServerIds?.length)
        answeredServerIds.push([runnerId, result.answeredServerIds]);
    } else {
      answeredRunnerIds.push(runnerId);
      if (result.status !== "skipped")
        answerKindRunnerIds.push(runnerId);
      if (result.coveredBy)
        coveredRunners.push({
          runnerId,
          lane: result.coveredBy,
          ran: result.skipReason !== "covered-by-primary"
        });
      if (result.editScopedVerdict === true)
        editScopedRunnerIds.push(runnerId);
    }
    inconclusiveServerIds.push(...result.unconfirmedServerIds ?? [], ...result.deferredServerIds ?? []);
    diagnostics.push(...result.diagnostics);
    const resultSemantic = result.semantic ?? semantic;
    if (resultSemantic === "blocking" && result.diagnostics.length > 0 || result.diagnostics.some((d) => d.semantic === "blocking")) {
      hadBlocker = true;
    }
    if (group.mode === "fallback" && (result.status === "succeeded" && !continuesPastSuccess(ctx.configuredLint, runnerId) || endsLintFallback(ctx.configuredLint, runnerId, result))) {
      break;
    }
  }
  return {
    diagnostics,
    latencies,
    hadBlocker,
    outOfEditScope,
    inconclusiveRunnerIds,
    inconclusiveServerIds,
    answeredServerIds,
    collectLaterRunnerIds,
    editScopedRunnerIds,
    answeredRunnerIds,
    answerKindRunnerIds,
    coveredRunners
  };
}
function isAttributeGeneratedFile(ctx) {
  return ctx.fileRole === "generated" && ctx.generatedEvidence === "attribute";
}
var SECRET_SCAN_RUNNER_IDS = /* @__PURE__ */ new Set([
  "tree-sitter",
  "ast-grep-napi",
  "fact-rules"
]);
function isSecretScanRunner(runnerId) {
  return SECRET_SCAN_RUNNER_IDS.has(runnerId);
}
function attributeGeneratedResult(ctx, result) {
  if (!isAttributeGeneratedFile(ctx))
    return result;
  return {
    ...result,
    diagnostics: result.diagnostics.filter(isSecretDiagnostic)
  };
}
function logGeneratedSkip(ctx) {
  const evidence = ctx.generatedEvidence;
  const lineShapeMean = ctx.generatedLineShapeMean;
  if (!generatedSkipRecorded.has(ctx.filePath)) {
    generatedSkipRecorded.add(ctx.filePath);
    logLatency({
      type: "phase",
      filePath: ctx.filePath,
      phase: "dispatch_skipped_generated",
      durationMs: 0,
      metadata: {
        evidence: evidence ?? "unknown",
        ...lineShapeMean !== void 0 && { lineShapeMean }
      }
    });
  }
}
function generatedSkipResult() {
  return emptyDispatchResult(unchecked("generated file (not analyzed)", { inapplicable: true }));
}
function skipGeneratedFile(ctx) {
  if (ctx.fileRole !== "generated")
    return void 0;
  logGeneratedSkip(ctx);
  return generatedSkipResult();
}
async function dispatchForFile(ctx, groups, registry, onRunnerResult, options) {
  const _overallStart = Date.now();
  const attributeGenerated = isAttributeGeneratedFile(ctx);
  if (attributeGenerated) {
    logGeneratedSkip(ctx);
    groups = groups.map((group) => ({
      ...group,
      runnerIds: group.runnerIds.filter(isSecretScanRunner)
    })).filter((group) => group.runnerIds.length > 0);
    if (groups.length === 0)
      return generatedSkipResult();
  } else {
    const generated = skipGeneratedFile(ctx);
    if (generated)
      return generated;
  }
  const place = lateDeltaAnswer(ctx, "lsp", deltaBaselineFactKey(ctx.filePath));
  if (ctx.writeIndex !== void 0)
    rememberLateDelta(ctx, place);
  groups = orderLintFallback(groups, ctx.configuredLint);
  if (ctx.analysisRootMode === "adopted") {
    const planned = groups.flatMap((g) => g.runnerIds);
    groups = filterGroupsForAdoptedRoot(groups);
    const admitted = new Set(groups.flatMap((g) => g.runnerIds));
    logLatency({
      type: "phase",
      filePath: ctx.filePath,
      phase: "dispatch_adopted_root_allowlist",
      durationMs: 0,
      metadata: {
        admissionList: ADOPTED_ROOT_RUNNER_ALLOWLIST.join(","),
        admitted: groups.flatMap((g) => g.runnerIds).join(","),
        refused: planned.flatMap((id) => admitted.has(id) ? [] : [id]).join(","),
        noAdmittedRunner: groups.length === 0
      }
    });
    if (groups.length === 0) {
      return emptyDispatchResult(unchecked(planned.length > 0 ? "not analyzed (adopted analysis root: no runner is admitted for it)" : "no runner is planned for this file"));
    }
  }
  const allDiagnostics = [];
  let stopped = false;
  const runnerLatencies = [];
  const allRunnerIds = groups.flatMap((g) => g.runnerIds);
  logLatency({
    type: "phase",
    filePath: ctx.filePath,
    phase: "dispatch_start",
    durationMs: 0,
    metadata: {
      groupCount: groups.length,
      kind: ctx.kind,
      runners: allRunnerIds.join(","),
      ...ctx.preEditCapture && { preEditCapture: true }
    }
  });
  const groupResults = await Promise.all(groups.map((group) => runGroup(ctx, group, registry, onRunnerResult)));
  const baselinePathSafe = isAbsoluteFilePath(ctx.filePath);
  if (ctx.deltaMode && !baselinePathSafe) {
    recordDegradationOnce({
      kind: "dispatch-non-absolute-baseline-path",
      subject: ctx.filePath,
      reason: "dispatchForFile requires an absolute ctx.filePath to key the delta baseline (refs #2489)"
    });
  }
  const baselineAbsKey = deltaBaselineFactKey(ctx.filePath);
  const previousBaseline = ctx.deltaMode && baselinePathSafe ? ctx.facts.getBoundedSessionFact(baselineAbsKey) : void 0;
  const look = ctx.deltaMode && baselinePathSafe ? ctx.facts.getBoundedSessionFact(earlierLookFactKey(ctx.filePath)) : void 0;
  const baselineWarnings = previousBaseline?.filter((d) => d.semantic === "warning" || d.semantic === "none");
  const baselineWarningCount = baselineWarnings?.length ?? 0;
  const outOfEditScope = [];
  const inconclusiveRunnerIds = /* @__PURE__ */ new Set();
  const inconclusiveServerIds = /* @__PURE__ */ new Set();
  const answeredServerIds = /* @__PURE__ */ new Map();
  const collectLaterRunnerIds = /* @__PURE__ */ new Set();
  const editScopedRunnerIds = [];
  const answeredRunnerIds = /* @__PURE__ */ new Set();
  const answerKindRunnerIds = /* @__PURE__ */ new Set();
  const coveredRunners = [];
  for (const { diagnostics: groupDiags, latencies, hadBlocker, outOfEditScope: groupOutOfScope, inconclusiveRunnerIds: groupRunnerIds, inconclusiveServerIds: groupServerIds, answeredServerIds: groupAnsweredServers, collectLaterRunnerIds: groupCollectLater, editScopedRunnerIds: groupEditScoped, answeredRunnerIds: groupAnswered, answerKindRunnerIds: groupAnswerKind, coveredRunners: groupCovered } of groupResults) {
    runnerLatencies.push(...latencies);
    outOfEditScope.push(...groupOutOfScope);
    for (const id of groupRunnerIds)
      inconclusiveRunnerIds.add(id);
    for (const id of groupServerIds)
      inconclusiveServerIds.add(id);
    for (const [runnerId, ids] of groupAnsweredServers)
      answeredServerIds.set(runnerId, [
        .../* @__PURE__ */ new Set([...answeredServerIds.get(runnerId) ?? [], ...ids])
      ]);
    for (const id of groupCollectLater)
      collectLaterRunnerIds.add(id);
    editScopedRunnerIds.push(...groupEditScoped);
    for (const id of groupAnswered)
      answeredRunnerIds.add(id);
    for (const id of groupAnswerKind)
      answerKindRunnerIds.add(id);
    coveredRunners.push(...groupCovered);
    const diagnosticsForFile = attributeGenerated ? groupDiags.filter(isSecretDiagnostic) : groupDiags;
    allDiagnostics.push(...diagnosticsForFile);
    if (attributeGenerated ? diagnosticsForFile.some((d) => d.semantic === "blocking") : hadBlocker)
      stopped = true;
  }
  if (attributeGenerated && allDiagnostics.length === 0 && inconclusiveRunnerIds.size === 0 && inconclusiveServerIds.size === 0 && answeredRunnerIds.size > 0) {
    return generatedSkipResult();
  }
  const voidedCovers = /* @__PURE__ */ new Set();
  const laneCopyByRunner = /* @__PURE__ */ new Map();
  for (const { runnerId, lane, ran } of coveredRunners) {
    const silent = !coveringLaneAnswered2(lane, answerKindRunnerIds, inconclusiveServerIds);
    if (ran) {
      if (silent)
        continue;
      laneCopyByRunner.set(runnerId, laneCopyStandsFor(allDiagnostics.flatMap((d) => d.runnerId === lane.runnerId && (lane.serverId === void 0 || d.serverId === lane.serverId) ? [d] : [])));
      continue;
    }
    if (!silent)
      continue;
    voidedCovers.add(runnerId);
    inconclusiveRunnerIds.add(runnerId);
  }
  const deliveredDiagnostics = laneCopyByRunner.size === 0 ? allDiagnostics : allDiagnostics.flatMap((d) => laneCopyByRunner.get(d.runnerId ?? "")?.(d) ? [] : [d]);
  const dedupedDiagnostics = dedupeOverlappingDiagnostics(deliveredDiagnostics);
  const fileContent = ctx.facts.getFileFact(ctx.filePath, "file.content") ?? "";
  const rulePolicyRoot = ctx.projectRoot ?? ctx.cwd;
  const rulePolicy = projectRulePolicy(rulePolicyRoot, "rulePolicy" in ctx ? { filePath: ctx.filePath, map: ctx.rulePolicy } : void 0);
  const warningsAsErrorsOn = ctx.pi.getFlag("lens-warnings-as-errors") === true;
  const warningsAsErrors = warningsAsErrorsOn ? editedLineWarningScope(ctx) : void 0;
  const seenBefore = warningsAsErrorsOn ? new Set(previousBaseline?.map(crossLaneKey)) : void 0;
  const mayPromote = (d) => seenBefore !== void 0 && isPromotableWarning(d) && (seenBefore.has(crossLaneKey(d)) || warningsAsErrors?.(d) === true);
  const applyOutputFilters = (diags) => {
    const { disposed: disposition } = applyFindingPolicyByOwner(diags, {
      cwd: rulePolicyRoot,
      filePath: ctx.filePath,
      content: fileContent,
      policyMap: void 0,
      identities: (d) => {
        if (d.semantic === "blocking")
          return inlineBlockerIdentities(d);
        const own = {
          tool: d.tool,
          ...d.rule !== void 0 && { rule: d.rule }
        };
        if (!mayPromote(d))
          return [own];
        return [
          own,
          ...inlineBlockerIdentities(d).map((identity) => ({
            ...identity,
            asBlocker: true
          }))
        ];
      }
    });
    return suppressRestatedFindings(applyRulePolicy(disposition, rulePolicy, {
      root: rulePolicyRoot,
      filePath: ctx.filePath
    }));
  };
  const reportable = applyOutputFilters(dedupedDiagnostics);
  let visibleDiagnostics = reportable;
  const isNote = (d) => (d.semantic === "warning" || d.semantic === "none") && d.runnerFault !== true && !isReportedError(d) && !blocksAsClassMember(d) && !(isPromotableWarning(d) && warningsAsErrors?.(d) === true);
  const stamped = new Map((ctx.deltaMode ? stampRows(reportable, ctx) : []).map((d, i) => [
    reportable[i],
    d
  ]));
  const noteKey = (d) => isNote(d) ? movedKey(stamped.get(d) ?? d) : void 0;
  let heldBackNotes = [];
  let resolvedCount = 0;
  const stillObserved = outOfEditScope.length > 0 ? applyOutputFilters(outOfEditScope).flatMap((d) => d.semantic === "blocking" ? [d] : []) : [];
  let heldBackBlockers = [];
  let heldBackPromoted = [];
  if (ctx.deltaMode && previousBaseline) {
    const filtered = filterDelta(visibleDiagnostics, applyOutputFilters(previousBaseline), {
      key: crossLaneKey,
      lane: (d) => d.tool,
      restates: (a, b) => restatesFinding(a, b) || restatesFinding(b, a),
      // #6590: a server finding a lint copy stood for last time is not
      // new when the linter says nothing this time. A blocking one is,
      // and so is a lint copy: the pending record names a blocker by
      // tool and rule, so holding it back would drop the blocker.
      takesOver: (d) => d.tool === "lsp" && d.semantic !== "blocking",
      movedKey: (d) => !stamped.has(d) || d.semantic === "blocking" ? movedKey(stamped.get(d) ?? d) : noteKey(d),
      lineHash: (d) => (stamped.get(d) ?? d).lineHash,
      line: (d) => d.line,
      written: (d) => writtenLine(d, ctx)
    });
    const fresh = withoutUnknownNotes(filtered.new, isNote, place, look);
    const isNew = new Set(fresh);
    heldBackNotes = visibleDiagnostics.filter((d) => d.semantic !== "blocking" && !isNew.has(d));
    heldBackBlockers = visibleDiagnostics.filter((d) => d.semantic === "blocking" && !isNew.has(d));
    const heldBackWarnings = warningsAsErrorsOn;
    heldBackPromoted = promoteDeltaFindingsToBlockers(visibleDiagnostics.flatMap((d) => !isNew.has(d) && d.semantic !== "blocking" && (isUnusedValueDiagnostic(d) || blocksAsClassMember(d) || heldBackWarnings && isPromotableWarning(d)) ? [d] : []), { unused: true, ...heldBackWarnings && { warnings: () => true } }).map(withClassSeverity);
    visibleDiagnostics = promoteDeltaFindingsToBlockers(fresh, {
      unused: true,
      warnings: warningsAsErrors
    });
    resolvedCount = filtered.fixed.length;
  } else {
    if (ctx.deltaMode) {
      const isNew = new Set(withoutUnknownNotes(notInLook(visibleDiagnostics, look, noteKey, (d) => writtenLine(d, ctx)), isNote, place, look));
      heldBackNotes = visibleDiagnostics.filter((d) => !isNew.has(d));
      visibleDiagnostics = visibleDiagnostics.filter((d) => isNew.has(d));
    }
    if (warningsAsErrors)
      visibleDiagnostics = promoteDeltaFindingsToBlockers(visibleDiagnostics, {
        unused: false,
        warnings: warningsAsErrors
      });
  }
  let warningsPromoted = 0;
  for (const d of visibleDiagnostics)
    if (d.promotionNote === WARNINGS_AS_ERRORS_PROMOTION_NOTE)
      warningsPromoted++;
  const seedKey = preEditSeedFactKey(ctx.filePath);
  const preEditSeed = ctx.deltaMode && baselinePathSafe ? ctx.facts.getBoundedSessionFact(seedKey) : void 0;
  const seedContent = ctx.facts.getFileFact(ctx.filePath, "file.content");
  let preExisting = [];
  if (preEditSeed && seedContent !== void 0) {
    const classified = classifyPreExisting(
      preEditSeed,
      [
        // #5416: and a class member the merge below would raise, so the
        // seed holds it before the raise can block on it.
        ...visibleDiagnostics.filter((d) => d.semantic === "blocking" || blocksAsClassMember(d)),
        ...heldBackBlockers
      ],
      seedContent,
      new Set([...answeredRunnerIds].filter((id) => !inconclusiveRunnerIds.has(id))),
      ctx.modifiedRanges,
      // G3 (PR #5909 verify): a seeded warning this dispatch left advisory,
      // or held back, is still reported, so its entry stays.
      [
        ...[
          ...visibleDiagnostics,
          // With a snapshot, `heldBackPromoted` has them.
          ...previousBaseline ? [] : heldBackNotes
        ].flatMap((d) => isPromotableWarning(d) ? [d] : []),
        ...heldBackPromoted
      ]
    );
    if (classified.preExisting.length > 0) {
      const held = new Set(classified.preExisting);
      visibleDiagnostics = visibleDiagnostics.filter((d) => !held.has(d));
      heldBackBlockers = heldBackBlockers.filter((d) => !held.has(d));
      preExisting = classified.preExisting;
    }
    ctx.facts.setBoundedSessionFact(seedKey, classified.nextSeed);
  }
  visibleDiagnostics = mergeFindingClasses(visibleDiagnostics, preExisting);
  const openErrors = place({
    status: "succeeded",
    semantic: "warning",
    diagnostics: reportable.filter((d) => isReportedError(d) && d.semantic !== "blocking")
  }).diagnostics;
  if (ctx.deltaMode && baselinePathSafe && !ctx.readOnlyDelta)
    ctx.facts.setBoundedSessionFact(baselineAbsKey, stampRows(dedupedDiagnostics, ctx));
  if (!ctx.readOnlyDelta && (ctx.deltaMode || ctx.preEditCapture) && baselinePathSafe) {
    const thisLook = {
      runnerIds: answerKindRunnerIds,
      serverIds: new Set([...answeredServerIds.values()].flat()),
      silentServerIds: inconclusiveServerIds,
      ...ctx.preEditCapture && {
        rows: stampRows(dedupedDiagnostics, ctx)
      }
    };
    ctx.facts.setBoundedSessionFact(earlierLookFactKey(ctx.filePath), thisLook);
  }
  const blockers = visibleDiagnostics.filter((d) => d.semantic === "blocking");
  const warnings = visibleDiagnostics.filter((d) => d.semantic === "warning" || d.semantic === "none");
  const fixedItems = visibleDiagnostics.filter((d) => d.semantic === "fixed");
  const worklogIdentity = {
    model: ctx.telemetryModel,
    provider: ctx.telemetryProvider
  };
  if (fixedItems.length > 0) {
    import("./chunk-KCRNZEZN.js").then(({ appendToWorklog }) => {
      appendToWorklog(ctx.cwd, fixedItems, true, worklogIdentity);
    }).catch(() => {
    });
  }
  const fixableWarnings = warnings.filter((d) => d.fixable);
  if (fixableWarnings.length > 0) {
    import("./chunk-KCRNZEZN.js").then(({ appendToWorklog }) => {
      appendToWorklog(ctx.cwd, fixableWarnings, false, worklogIdentity);
    }).catch(() => {
    });
  }
  const inlineBlockers = blockers;
  const inlineFixed = fixedItems;
  const { notice: coverageNotice, verdict, coverage, scanners } = buildCoverageNotice(ctx, runnerLatencies, options?.dedupeCoverageNotice ?? true);
  const blockerOutput = formatDiagnostics(inlineBlockers, "blocking", void 0, { editedFile: ctx.filePath, root: ctx.projectRoot ?? ctx.cwd });
  let output = blockerOutput;
  output += formatDiagnostics(inlineFixed, "fixed");
  const withheldMessages = [
    ...new Set(runnerLatencies.flatMap((r) => r.withheldNotice ?? []))
  ];
  const withheldNotice = withheldMessages.length > 0 ? {
    id: `withheld-compile:${ctx.kind}:${path2.basename(ctx.filePath)}`,
    message: withheldMessages.join("\n"),
    filePath: ctx.filePath,
    severity: "warning",
    semantic: "warning",
    tool: "pi-lens"
  } : void 0;
  const inlineNotices = [
    ...coverageNotice ? [coverageNotice] : [],
    ...withheldNotice ? [withheldNotice] : []
  ];
  if (inlineNotices.length > 0) {
    output += formatDiagnostics(inlineNotices, "warning", inlineNotices.length);
    warnings.push(...inlineNotices);
  }
  const pendingRunners = runnerLatencies.filter((runner) => runner.status === "pending").map((runner) => runner.runnerId);
  if (pendingRunners.length > 0) {
    output += `
\u23F3 Pending runners (reported at turn end): ${pendingRunners.join(", ")}
`;
  }
  const overallEnd = Date.now();
  const latencyReport = {
    filePath: ctx.filePath,
    fileKind: ctx.kind,
    overallStartMs: _overallStart,
    overallEndMs: overallEnd,
    totalDurationMs: overallEnd - _overallStart,
    runners: runnerLatencies,
    stoppedEarly: stopped,
    totalDiagnostics: visibleDiagnostics.length,
    blockers: blockers.length,
    warnings: warnings.length
  };
  latencyReports.push(latencyReport);
  if (latencyReports.length > 100) {
    latencyReports.shift();
  }
  const sumMs = runnerLatencies.reduce((s, r) => s + r.durationMs, 0);
  const wallClockMs = latencyReport.totalDurationMs;
  const runnerMetadata = runnerLatencies.map((r) => {
    const row = {
      id: r.runnerId,
      startedAt: new Date(r.startTime).toISOString(),
      duration: r.durationMs,
      status: r.status
    };
    if (r.skipReason !== void 0)
      row.skipReason = r.skipReason;
    if (r.inconclusiveReason !== void 0)
      row.inconclusiveReason = r.inconclusiveReason;
    return row;
  });
  logLatency({
    type: "tool_result",
    filePath: ctx.filePath,
    durationMs: wallClockMs,
    wallClockMs,
    sumMs,
    parallelGainMs: Math.max(0, sumMs - wallClockMs),
    result: "dispatch_complete",
    metadata: {
      runners: runnerMetadata,
      totalDiagnostics: visibleDiagnostics.length,
      blockers: blockers.length,
      // #2489 round 2: distinguishes a delta baseline HIT (a prior snapshot
      // was read for this file this session) from a MISS (first dispatch, or
      // the non-absolute-path guard above skipped the read) — `dispatch_start`
      // (above, `metadata: { groupCount, kind, runners }`) fires before the
      // baseline read ever runs and cannot carry either value.
      baselineHit: previousBaseline !== void 0,
      baselineWarningCount,
      // #4484: blockers still observed that the delta did not call new.
      heldBackBlockers: heldBackBlockers.length,
      // #6636: warnings the file holds that the delta does not call new.
      heldBackNotes: heldBackNotes.length,
      // #4483: whether a pre-edit seed was read, and the blocking linter
      // findings it reported as pre-existing.
      preEditSeed: preEditSeed !== void 0,
      preExisting: preExisting.length,
      ...ctx.preEditCapture && { preEditCapture: true },
      // #4484 r2: findings that only keep a recorded blocker pending, and
      // the sources whose silence is no evidence.
      stillObserved: stillObserved.length,
      heldBackPromoted: heldBackPromoted.length,
      // The warnings `--lens-warnings-as-errors` raised to blockers here.
      warningsPromoted,
      inconclusiveRunners: inconclusiveRunnerIds.size,
      inconclusiveServers: inconclusiveServerIds.size
    }
  });
  return {
    latencyReport,
    diagnostics: visibleDiagnostics,
    blockers,
    warnings,
    baselineWarningCount,
    fixed: fixedItems,
    resolvedCount,
    output,
    blockerOutput,
    hasBlockers: blockers.length > 0,
    ...heldBackBlockers.length > 0 && { heldBackBlockers },
    ...heldBackNotes.length > 0 && { heldBackNotes },
    ...preExisting.length > 0 && { preExisting },
    ...openErrors.length > 0 && { openErrors },
    ...stillObserved.length > 0 && { stillObserved },
    ...heldBackPromoted.length > 0 && { heldBackPromoted },
    ...editScopedRunnerIds.some((id) => !voidedCovers.has(id)) && {
      editScopedRunnerIds: editScopedRunnerIds.flatMap((id) => voidedCovers.has(id) ? [] : [id])
    },
    ...(inconclusiveRunnerIds.size > 0 || inconclusiveServerIds.size > 0) && {
      inconclusiveSources: {
        runnerIds: [...inconclusiveRunnerIds],
        serverIds: [...inconclusiveServerIds],
        collectLaterRunnerIds: [...collectLaterRunnerIds],
        ...answeredServerIds.size > 0 && { answeredServerIds },
        ...scanners && { scanners }
      }
    },
    verdict,
    ...coverage !== void 0 && { coverage }
  };
}
var RUNNER_TIMEOUT_MS = RUNTIME_CONFIG.dispatch.runnerTimeoutMs;
function looksLikeDiagnosticCodePath(value) {
  if (!value)
    return false;
  const text = value.trim();
  if (!text)
    return false;
  const base = path2.basename(toPosix(text));
  if (/^lsp:\d+(?::\d+)?$/i.test(text) || /^lsp:\d+(?::\d+)?$/i.test(base)) {
    return true;
  }
  if (/^similarity[-:]/i.test(text) || /^similarity[-:]/i.test(base)) {
    return true;
  }
  if (/^[a-z-]+:\d+(?::\d+)?$/i.test(text) || /^[a-z-]+:\d+(?::\d+)?$/i.test(base)) {
    return true;
  }
  return false;
}
function normalizeDiagnosticFilePath(ctx, rawPath) {
  if (typeof rawPath === "string" && looksLikeDiagnosticCodePath(rawPath)) {
    ctx.log(`runner path normalization: ignored diagnostic code-like path '${rawPath}', using current file`);
    return resolveRunnerPath(ctx.cwd, ctx.filePath);
  }
  return resolveRunnerPath(ctx.cwd, rawPath || ctx.filePath);
}
function failureRowMetadata(result) {
  const inconclusive = result.inconclusive === true ? { inconclusive: true } : {};
  if (result.status === "failed" && result.failureKind) {
    return {
      failureKind: result.failureKind,
      failureMessage: result.failureMessage,
      ...inconclusive
    };
  }
  return result.inconclusive === true ? inconclusive : void 0;
}
function observeRunnerTier(options) {
  const { filePath, projectRoot, runnerId, observedTier, durationMs } = options;
  const tier = observeRunnerLatency({
    projectRoot,
    runnerId,
    durationMs,
    timedOut: options.result.failureKind === "timeout"
  });
  if (tier !== observedTier) {
    logLatency({
      type: "phase",
      filePath,
      phase: "runner_collect_later_tier_flip",
      durationMs: 0,
      metadata: { runnerId, from: observedTier, to: tier, projectRoot }
    });
  }
  if (tier === "collect-later") {
    incrementDegradationCount({
      kind: "runner-collect-later",
      subject: `${projectRoot}:${runnerId}`,
      reason: `observed ${durationMs}ms, threshold ${COLLECT_LATER_THRESHOLD_MS}ms`
    });
  }
}
function pinRetryTarget(runnerId, target, previous) {
  if (previous) {
    const previousRoot = normalizeMapKey(previous.ctx.projectRoot ?? previous.ctx.cwd);
    const nextRoot = normalizeMapKey(target.ctx.projectRoot ?? target.ctx.cwd);
    if (previousRoot !== nextRoot) {
      recordDegradationOnce({
        kind: "runner-timeout-retry",
        subject: `${runnerId}:kept-root`,
        reason: "a write in another project root did not take the reserved retry"
      });
      return previous;
    }
  }
  const pins = previous?.pins ?? /* @__PURE__ */ new Map();
  const place = extendLateDeltaAnswer(pins.get(target.ctx.filePath), target.place);
  pins.set(target.ctx.filePath, place);
  return { ...target, place, pins };
}
var RETRY_PENDING_NOTE = "Timed out; one background retry is pending. This file is not checked.";
var RETRY_EXHAUSTED_NOTE = "Timed out again; skipping this runner for this session. This file is not checked.";
function publishLateResult(target, runnerId, result) {
  const { ctx, markedAtMs } = target;
  deferRunnerFindings({
    filePath: ctx.filePath,
    cwd: ctx.cwd,
    projectRoot: ctx.projectRoot ?? ctx.cwd,
    runnerId,
    markedAtMs,
    ...ctx.writeIndex !== void 0 && { writeIndex: ctx.writeIndex },
    promise: Promise.resolve(target.place(attributeGeneratedResult(ctx, result))),
    ...ctx.sessionGeneration && { session: ctx.sessionGeneration },
    ...ctx.sessionId !== void 0 && { sessionId: ctx.sessionId }
  });
}
function normalizeRunnerResult(ctx, result, defaultSemantic) {
  return {
    ...result,
    diagnostics: result.diagnostics.map((d) => ({
      ...d,
      filePath: normalizeDiagnosticFilePath(ctx, d.filePath)
    })),
    semantic: result.semantic ?? defaultSemantic
  };
}
function recordTimeoutRetry(runnerId, stage) {
  recordDegradationOnce({
    kind: "runner-timeout-retry",
    subject: `${runnerId}:${stage}`,
    reason: `background retry ${stage} after a spawn timeout`
  });
}
function retryGap(ctx, why) {
  return {
    status: "failed",
    diagnostics: [],
    semantic: "warning",
    failureKind: "timeout",
    failureMessage: `${toRunnerDisplayPath(ctx.cwd, ctx.filePath)}: ${why} This file is not checked.`,
    timeoutRetry: "gap"
  };
}
async function attemptTimeoutRetry(runner, target, retry, retryOf) {
  const { ctx, markedAtMs } = target;
  const gap = (why) => retryGap(ctx, why);
  const signal = getAmbientAbortSignal();
  try {
    const stat = fs2.statSync(ctx.filePath, { throwIfNoEntry: false });
    if (!stat)
      return gap("Timed out; the file was deleted before the retry.");
    const facts = { mtimeMs: stat.mtimeMs, referenceMs: markedAtMs };
    if (freshnessFromMtime(facts).verdict !== "fresh")
      return gap("Timed out; the file changed before the retry, so it did not run.");
    const root = ctx.projectRoot ?? ctx.cwd;
    const policy = resolveDispatchPolicyConfigForFile(ctx.filePath, root);
    if (disabledRunnerIdsFor(policy)?.has(runner.id))
      return gap("Timed out; no retry ran: the runner is disabled by configuration.");
    if (isUnconfiguredLinter(configuredLintFor(policy, ctx.filePath), runner.id))
      return gap("Timed out; no retry ran: another linter is configured for this language.");
    recordTimeoutRetry(runner.id, "started");
    const result = await runRunner(ctx, runner, target.semantic, {
      holdFlightUntilSettled: true,
      retry,
      retryOf
    });
    if (hasUsableResult(result) && result.inconclusive !== true)
      return { ...result, timeoutRetry: true };
    const notFinished = (why2) => {
      const unanswered = gap(why2);
      return result.diagnostics.length > 0 ? { ...unanswered, diagnostics: result.diagnostics } : unanswered;
    };
    if (result.failureMessage === RETRY_EXHAUSTED_NOTE)
      return notFinished("Timed out again; skipping this runner for this session.");
    const skip = result.skipReason && SKIP_REASON_PHRASE[result.skipReason];
    const why = signal?.aborted ? "it was aborted" : result.failureMessage ?? skip ?? "it reached no verdict";
    return notFinished(`The retry did not finish: ${why}.`);
  } catch (error) {
    const why = String(error).slice(0, 120);
    recordDegradationOnce({
      kind: "runner-timeout-retry",
      subject: `${runner.id}:errored`,
      reason: why
    });
    return gap(`The retry could not start: ${why}.`);
  }
}
function queueTimeoutRetry(runner, retry, announced, firstRun) {
  const { ctx } = announced;
  recordTimeoutRetry(runner.id, "reserved");
  const run = async () => {
    const target = startSpawnTimeoutRetry(retry);
    if (!target)
      return DROPPED_BY_RESET;
    if (target.ctx.filePath !== ctx.filePath) {
      const to = toRunnerDisplayPath(ctx.cwd, target.ctx.filePath);
      const gap = retryGap(ctx, `Timed out; the retry moved to ${to}.`);
      publishLateResult(announced, runner.id, gap);
    }
    const result = await attemptTimeoutRetry(runner, target, retry, firstRun);
    const recovered = result.timeoutRetry === true;
    settleSpawnTimeoutRetry(retry, recovered, firstRun);
    recordTimeoutRetry(runner.id, recovered ? "recovered" : "exhausted");
    publishLateResult(target, runner.id, result);
    return result;
  };
  void runCollectLater({
    projectRoot: ctx.projectRoot ?? ctx.cwd,
    runnerId: runner.id,
    // Its own queue slot: a queued write's rerun of this file keeps its own.
    filePath: `${ctx.filePath}\0retry`,
    start: run
  }).promise;
}
async function runRunner(ctx, runner, defaultSemantic, options = {}) {
  const startedAtMs = Date.now();
  const postWrite = ctx.writeIndex !== void 0;
  const target = {
    ctx,
    semantic: defaultSemantic,
    markedAtMs: startedAtMs,
    // Pinned to the evidence this run started with, never a later edit's.
    place: options.place ?? (postWrite ? lateDeltaAnswer(ctx, runner.id, deltaBaselineFactKey(ctx.filePath)) : (result) => result)
  };
  if (!options.retry && isInSpawnTimeoutCooldown(runner.id)) {
    if (postWrite)
      retargetSpawnTimeoutRetry(ctx.sessionId ?? "", runner.id, (previous) => pinRetryTarget(runner.id, target, previous));
    recordDegradationOnce({
      kind: "runner-spawn-timeout-cooldown",
      subject: runner.id,
      reason: "skipped: its spawn timed out earlier this session"
    });
    return { status: "skipped", diagnostics: [], semantic: "none" };
  }
  const timeoutMs = Math.max(runner.timeoutMs ?? RUNNER_TIMEOUT_MS, getRunnerTimeoutFloorMs());
  const phaseToken = phaseStarted(runner.id);
  let childTimedOut = false;
  let reserved;
  const onTimeout = () => {
    if (ctx.sessionGeneration?.isCurrent() === false)
      return false;
    childTimedOut = true;
    if (postWrite)
      reserved ??= reserveSpawnTimeoutRetry(ctx.sessionId ?? "", runner.id, pinRetryTarget(runner.id, target));
    return true;
  };
  let announced = false;
  const noteTimeout = (result) => {
    const note = options.retry ? RETRY_EXHAUSTED_NOTE : reserved && RETRY_PENDING_NOTE;
    if (!childTimedOut || !note || hasUsableResult(result))
      return result;
    announced = true;
    return {
      status: "failed",
      diagnostics: result.diagnostics,
      semantic: result.semantic,
      failureKind: "timeout",
      failureMessage: note,
      withheldNotice: `${runner.id}: ${note}`
    };
  };
  try {
    const identity = {
      tool: runner.id,
      subject: runner.id,
      phase: "lint",
      onTimeout,
      ...options.retryOf && { retryOf: options.retryOf }
    };
    const runnerPromise = spawnCooldownScope.run(identity, () => runner.run(ctx)).then((value) => ({ value }));
    void Promise.allSettled([runnerPromise]).then(([run]) => {
      if (!reserved)
        return;
      if (!announced && run.status === "fulfilled" && hasUsableResult(run.value.value))
        settleSpawnTimeoutRetry(reserved, false);
      else
        queueTimeoutRetry(runner, reserved, target, identity);
    });
    if (ctx.writeIndex !== void 0 && !options.holdFlightUntilSettled) {
      holdFlight(runnerFlightKey(ctx.projectRoot ?? ctx.cwd, runner.id), runnerPromise, options.dispatch);
    }
    let outcome = await withBudget(runnerPromise, timeoutMs);
    if (outcome === void 0) {
      if (options.holdFlightUntilSettled) {
        const [late] = await Promise.allSettled([runnerPromise]);
        if (late.status === "fulfilled")
          outcome = late.value;
      } else if (postWrite) {
        void Promise.allSettled([runnerPromise]).then(([late]) => {
          if (late.status !== "fulfilled" || !hasUsableResult(late.value.value))
            return;
          const lateResult = normalizeRunnerResult(ctx, late.value.value, defaultSemantic);
          publishLateResult(target, runner.id, identity.startRefused && lateResult.diagnostics.length === 0 ? skipped("trust-refused") : lateResult);
        });
      }
      if (outcome === void 0)
        throw new Error(`Runner ${runner.id} timed out after ${timeoutMs}ms`);
    }
    const result = outcome.value;
    if (identity.startRefused && result.diagnostics.length === 0)
      return skipped("trust-refused");
    return noteTimeout(normalizeRunnerResult(ctx, outcome.value, defaultSemantic));
  } catch (error) {
    ctx.log(`Runner ${runner.id} failed: ${error}`);
    const message = error instanceof Error ? error.message : String(error);
    return noteTimeout({
      status: "failed",
      diagnostics: [],
      semantic: defaultSemantic,
      failureKind: message.includes("timed out") ? "timeout" : "exception",
      failureMessage: message.slice(0, 200)
    });
  } finally {
    phaseFinished(phaseToken);
  }
}

// dist/clients/dispatch/integration.js
import { randomBytes } from "node:crypto";
import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

// dist/clients/cascade-budget.js
function cascadeSettleWaitMs() {
  return nonNegativeIntEnv("PI_LENS_CASCADE_SETTLE_WAIT_MS", 5e3);
}
var MIN_NEIGHBOUR_BUDGET = RUNTIME_CONFIG.pipeline.cascadeMaxFiles;
var DEFAULT_NEIGHBOUR_BUDGET = 40;
var CASCADE_NEIGHBOUR_BUDGET = Math.max(MIN_NEIGHBOUR_BUDGET, positiveIntEnv("PI_LENS_CASCADE_NEIGHBOUR_BUDGET", DEFAULT_NEIGHBOUR_BUDGET));
var NEIGHBOUR_BUDGET_OVERRIDDEN = process.env.PI_LENS_CASCADE_NEIGHBOUR_BUDGET !== void 0 && CASCADE_NEIGHBOUR_BUDGET !== DEFAULT_NEIGHBOUR_BUDGET;
var DEFAULT_NEIGHBOUR_COST_MS = 100;
function neighbourCostMs() {
  return positiveIntEnv("PI_LENS_CASCADE_NEIGHBOUR_COST_MS", DEFAULT_NEIGHBOUR_COST_MS);
}
function neighbourFloor() {
  return positiveIntEnv("PI_LENS_CASCADE_NEIGHBOUR_FLOOR", MIN_NEIGHBOUR_BUDGET);
}
function deriveCascadeNeighbourBudget(options) {
  const ceiling = options.ceiling ?? CASCADE_NEIGHBOUR_BUDGET;
  const floor = Math.min(ceiling, options.floor ?? neighbourFloor());
  const onTimeMs = options.settleWaitMs ?? cascadeSettleWaitMs();
  const perNeighbourMs = options.perNeighbourMs ?? neighbourCostMs();
  const elapsedMs = toPositiveFinite(options.elapsedMs);
  const remainingMs = onTimeMs - elapsedMs;
  const deliveryWindowMs = onTimeMs + (options.quietDrainMs ?? (isQuietWindowEnabled() ? quietWindowWaitMs() : 0));
  const full = { budget: ceiling, ceiling, remainingMs, deliveryWindowMs };
  if (onTimeMs <= 0 || onTimeMs < ceiling * perNeighbourMs) {
    if (options.ceiling === void 0 && NEIGHBOUR_BUDGET_OVERRIDDEN) {
      recordDegradationOnce({
        kind: "cascade-budget-override-disarmed",
        subject: "cascade-neighbour-budget",
        reason: `PI_LENS_CASCADE_NEIGHBOUR_BUDGET=${CASCADE_NEIGHBOUR_BUDGET} needs ${ceiling * perNeighbourMs}ms to walk the full cap, which exceeds the ${onTimeMs}ms settle window \u2014 the rescue band is disarmed and every cascade keeps the flat (overridden) cap`
      });
    }
    return { ...full, zone: "no-rescue-window" };
  }
  if (remainingMs >= ceiling * perNeighbourMs) {
    return { ...full, zone: "fits" };
  }
  if (remainingMs < floor * perNeighbourMs) {
    return { ...full, zone: "past-rescue" };
  }
  return {
    budget: Math.min(ceiling, Math.max(floor, Math.floor(remainingMs / perNeighbourMs))),
    ceiling,
    remainingMs,
    deliveryWindowMs,
    zone: "narrowed"
  };
}

// dist/clients/finding-delivery-gate.js
var MS_PER_MINUTE = 6e4;
function markUnreconciledFindings(findings) {
  return findings.map((finding) => ({ ...finding, stale: true }));
}
function formatCacheAgeLabel(scannedAt, nowMs = Date.now()) {
  if (scannedAt === void 0 || scannedAt === null || scannedAt === "") {
    return "scan age unknown";
  }
  const scannedAtMs = typeof scannedAt === "number" ? scannedAt : Date.parse(scannedAt);
  if (!Number.isFinite(scannedAtMs))
    return "scan age unknown";
  const ageMs = Math.max(0, nowMs - scannedAtMs);
  const ageMinutes = Math.round(ageMs / MS_PER_MINUTE);
  if (ageMinutes < 1)
    return "scanned <1m ago";
  if (ageMinutes < 60)
    return `scanned ${ageMinutes}m ago`;
  const ageHours = Math.floor(ageMinutes / 60);
  const remMinutes = ageMinutes % 60;
  return remMinutes === 0 ? `scanned ${ageHours}h ago` : `scanned ${ageHours}h ${remMinutes}m ago`;
}
function dispositionSuppressedLine(suppressed, breakdown) {
  if (suppressed <= 0)
    return void 0;
  const lanes = breakdown ? ` (${breakdown})` : "";
  return `suppressed by disposition: ${suppressed} finding(s)${lanes} dropped from this result because they're marked false-positive/won't-fix, disabled by \`.pi-lens.json\` rule policy, or suppressed by an inline \`pi-lens-ignore\` comment. Not a clean verdict for those locations \u2014 they were found, then intentionally hidden.`;
}
function pronoun(count) {
  return count === 1 ? "it" : "them";
}
function unconfirmedBlockerNote(blockers, displayPath, options = {}) {
  const unconfirmed = blockers.filter((d) => d.unconfirmedBy !== void 0);
  if (unconfirmed.length === 0)
    return void 0;
  const count = unconfirmed.length;
  const ids = [...new Set(unconfirmed.flatMap((d) => d.unconfirmedBy ?? []))];
  const head = `${count} recorded earlier ${count === 1 ? "was" : "were"} not re-checked on ${options.on ?? "this write"} (${ids.join(", ")} gave no verdict)`;
  const tool = resolveLensToolName("lens_diagnostics", options.host ?? "pi");
  const probe = (n) => `${tool} source=lsp path=${displayPath} waitMs=${RUNTIME_CONFIG.pipeline.lspExplicitQueryMaxWaitMs} settles ${pronoun(n)}`;
  const running = unconfirmed.filter((d) => d.recheckRunning === true).length;
  const server = tool === void 0 ? 0 : unconfirmed.filter((d) => d.recheckRunning !== true && d.serverId !== void 0).length;
  const runner = count - running - server;
  if (running === count)
    return `${head}; ${count === 1 ? "its" : "their"} re-check is still running, and its answer retires or keeps ${pronoun(count)}.`;
  if (server === count)
    return `${head}, so fixing the code cannot retire ${pronoun(count)}; ${probe(count)}.`;
  if (runner === count)
    return `${head}, so only a later write its check answers can retire ${pronoun(count)}.`;
  const parts = [
    ...running > 0 ? [
      `the re-check of ${running} is still running, and its answer retires or keeps ${pronoun(running)}`
    ] : [],
    ...server > 0 ? [
      `fixing the code cannot retire the ${server} from a language server; ${probe(server)}`
    ] : [],
    ...runner > 0 ? [
      `only a later write its check answers can retire the ${runner} from ${runner === 1 ? "a runner" : "runners"}`
    ] : []
  ];
  return `${head}: ${parts.join("; ")}.`;
}
function admitSessionAllClear(records, host = "pi") {
  if (records.length === 0)
    return { clean: true };
  const names = records.map((r) => r.blockers.length > 0 ? `${r.displayPath} (${r.blockers.length})` : r.displayPath);
  const notes = records.flatMap((r) => {
    const note = unconfirmedBlockerNote(r.blockers, r.displayPath, {
      on: "its latest write",
      host
    });
    return note === void 0 ? [] : [`
  ${r.displayPath}: ${note}`];
  });
  const n = records.length;
  return {
    clean: false,
    line: `\u26A0 ${n} file${n === 1 ? "" : "s"} still hold${n === 1 ? "s" : ""} a recorded blocker no check has retired, so no findings here is not a clean result: ${names.join(", ")}.${notes.join("")}`
  };
}
var DEPENDENCY_DRIFT_MAX_DELIVERIES = 3;
var SELF_DRIFT_MAX_DELIVERIES = 3;
var BLOCKER_REPLAY_FILES_MAX = 256;
var deliveredUnconfirmedReplay = new BoundedFifoMap(BLOCKER_REPLAY_FILES_MAX);
function replayIdentity(d) {
  const at = d.positionStale ? "moved" : String(d.line ?? "none");
  return `${findingIdentity(d)}@${at}@${d.filePath ?? ""}@${d.unconfirmedBy ?? ""}@${d.recheckRunning === true ? "running" : ""}`;
}
function admitBlockerReplay(args) {
  if (args.surface === "turn-end-demoted") {
    const cap = args.axis === "self-drift" ? SELF_DRIFT_MAX_DELIVERIES : DEPENDENCY_DRIFT_MAX_DELIVERIES;
    return {
      shown: args.staleDeliveries + 1 >= cap ? "retire-note" : "deliver"
    };
  }
  const file = normalizeEphemeralMapKey(args.filePath);
  if (args.blockers.length === 0 || args.blockers.some((d) => d.unconfirmedBy === void 0))
    return {
      shown: "deliver",
      commit: { surface: args.surface, file, key: void 0 }
    };
  const key = args.blockers.map(replayIdentity).sort((a, b) => {
    if (a < b)
      return -1;
    return a > b ? 1 : 0;
  }).join("\n");
  if (deliveredUnconfirmedReplay.get(file)?.[args.surface] === key) {
    incrementDegradationCount({
      kind: "blocker-replay-suppressed",
      subject: `${args.surface}:${file}`,
      reason: "the same unconfirmed blockers were already delivered on this surface this session, and no source has answered since (#5784)"
    });
    return { shown: "suppress" };
  }
  return { shown: "deliver", commit: { surface: args.surface, file, key } };
}
function resetBlockerReplayState() {
  deliveredUnconfirmedReplay.clear();
}
function admitsProjectWideFindings(sessionRole) {
  return sessionRole === "primary";
}
function gated(file, description, gates, evidence, extra = {}) {
  return { mode: "gated", file, description, gates, evidence, ...extra };
}
function labeled(file, description, reason, ageSource, evidence = [], extra = {}) {
  return {
    mode: "labeled",
    file,
    description,
    reason,
    ageSource,
    evidence,
    ...extra
  };
}
var RUNTIME_TURN_FILE = "clients/runtime-turn.ts";
var LENS_DIAGNOSTICS_FILE = "tools/lens-diagnostics.ts";
var DELIVERY_SURFACES = {
  // #1892 (lane extraction): both secrets tiers are rendered by the secrets
  // LANE (`clients/turn-end/lanes/secrets.ts`), so `clients/runtime-turn.ts`
  // no longer reads `.live`/`.stale` itself — the arm it can still be pinned
  // to is the whole gated store object it hands the lane. That is WEAKER than
  // the previous `gitleaksGate.live,` pin (it no longer says which partition
  // feeds which tier) and the loss is deliberate: the live/stale split is a
  // lane rule now, pinned behaviourally instead, by
  // `tests/clients/runtime-turn-finding-freshness.test.ts` ("keeps an
  // unmodified file's finding as a full-severity blocker" / "DEMOTES a
  // finding whose file was edited after the scan — kept, no line") and the
  // committed witness goldens under `tests/fixtures/witness/`. What the pin
  // still proves is what this registry exists for: the rows the tier renders
  // came out of a real `gateFindingsByPathFreshness` call and not out of a
  // hand-built object (the R2 binding chain in
  // `tests/clients/finding-delivery-gate.test.ts` walks
  // `gitleaksGate` → `scannerGates` → the call).
  "runtime-turn:secrets-gitleaks": gated(RUNTIME_TURN_FILE, "Turn-end \u{1F534} secrets blocker, gitleaks cache.", ["gateFindingsByPathFreshness"], ["gitleaksGate,"]),
  "runtime-turn:secrets-trivy": gated(RUNTIME_TURN_FILE, "Turn-end \u{1F534} secrets blocker, trivy secrets cache.", ["gateFindingsByPathFreshness"], ["trivySecretsGate,"]),
  "runtime-turn:govulncheck-advisory": gated(RUNTIME_TURN_FILE, "Turn-end \u{1F6E1}\uFE0F Go CVE advisory (call-site line only).", ["gateFindingsByPathFreshness"], ["scannerGates.govulncheck"]),
  // Two tagged seams (the stale and live render branches below the same
  // `sweepInlineBlockerFreshness` call) legitimately share one evidence
  // occurrence — evidenceMin: 2 tells the exclusive-assignment check both
  // are expected claimants, not a rogue seam contesting the real one.
  "runtime-turn:unresolved-inline-blocker": gated(
    RUNTIME_TURN_FILE,
    "Turn-end re-surfaced unresolved inline blockers.",
    ["sweepInlineBlockerFreshness"],
    // #1790: the call now passes `additionalEntries` (widget-store rows) as a
    // third argument, so the literal is the call's opening rather than the
    // whole single-line invocation.
    ["sweepInlineBlockerFreshness(runtime, cwd, {"],
    { evidenceMin: 2 }
  ),
  // The same shared gate call and the same two stores as the live secrets
  // tier — one lane renders both tiers, so this surface has no gate call and
  // no arm read of its own; see the note above the live tier for what the pin
  // does and does not prove.
  "runtime-turn:stale-secrets-tier": gated(RUNTIME_TURN_FILE, "Turn-end \u{1F511} demoted-secrets tier (drifted since scan).", ["gateFindingsByPathFreshness"], ["gitleaksGate,", "trivySecretsGate,"]),
  // The evidence below is the literal header FRAGMENT including the
  // interpolation — proves the label is actually rendered, not merely
  // computed and discarded (review round F1's "deleted the age
  // interpolations" attack).
  "runtime-turn:trivy-critical-blocker": labeled(RUNTIME_TURN_FILE, "Turn-end \u{1F534} CRITICAL dependency CVE blocker (trivy).", "Package-pinned finding with no cited file:line to stat \u2014 this gate has nothing to check drift against. The session_start cache can be arbitrarily old, so its age is stated instead. #4617: the advisory provenance stamp does have a subject \u2014 the dependency declarations the scan reported for the rows this report shows (`trivyEvidenceFiles`, each result's target resolved against the scan root, falling back to `existingDependencyManifests` only when no shown row cites one), so a lockfile edit supersedes the message \u2014 nested ones included, not only the manifests at the scan root \u2014 even though a package row cannot be stat'd. Also routes through `filterFindingsByDisposition` (#1625) first \u2014 a suppressed/false-positive finding never reaches this render, so the age label and the disposition filter compose rather than substitute for each other.", "TrivyResult.scannedAt", ["CRITICAL dependency CVEs (trivy, ${trivyAgeLabel}"]),
  "runtime-turn:trivy-cve-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end \u{1F6E1}\uFE0F non-critical dependency CVE advisory (trivy).", "Same package-pinned shape and #1625 disposition composition as the CRITICAL blocker above.", "TrivyResult.scannedAt", ["Dependency CVEs (trivy, ${trivyAgeLabel}"]),
  "runtime-turn:trivy-license-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end \u{1F4DC} dependency license-risk advisory (trivy).", "Same package-pinned shape as the CRITICAL blocker above.", "TrivyResult.scannedAt", ["Dependency license risk (trivy, ${trivyAgeLabel}"]),
  "runtime-turn:dead-code-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end dead-code delta advisory (knip/vulture/etc).", "The delta shown is computed from THIS turn's own analyze() call, diffed against the previous cache \u2014 never a replay of a stale cache.", "live"),
  "runtime-turn:knip-blocker": labeled(RUNTIME_TURN_FILE, "Turn-end \u{1F534} Knip unresolved-imports/deps blocker.", "Same shape as the dead-code advisory: `await knipClient.analyze(cwd, ...)` runs fresh THIS turn, diffed against the previous cache and filtered to files edited this turn \u2014 never a replay of a stale cache.", "live"),
  "runtime-turn:knip-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end \u26A0\uFE0F Knip newly-unused-exports advisory.", "Same live-this-turn shape as the Knip blocker above.", "live"),
  "runtime-turn:actionable-warnings-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end actionable-warnings advisory (ast-grep etc).", "`peekActionableWarnings` reads `_actionableWarningsThisTurn` \u2014 recorded fresh from this turn's own dispatch, never a cross-turn cache.", "live"),
  "runtime-turn:code-quality-warnings-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end code-quality-warnings advisory.", "`peekCodeQualityWarnings` reads `_codeQualityWarningsThisTurn` \u2014 the same per-turn accumulator shape as actionable-warnings above.", "live"),
  "runtime-turn:disposition-suppressed-notice": labeled(RUNTIME_TURN_FILE, "Turn-end running disposition-suppressed-count notice (#1616).", "A live running total accumulated from this turn's own gate/disposition calls above (`dispositionSuppressedTotal`) \u2014 telemetry ABOUT the other gated surfaces, not a cache of its own.", "live"),
  // #2001/#2002 collect-later: findings an auxiliary LSP published AFTER its
  // aux-grace window expired, probed from the client cache at the next
  // turn_end. Gated on the mark timestamp: a cited file deleted or edited
  // since the mark drops its findings (never delivered before, and the
  // drifting edit already re-touched the file — a fresh pending pair
  // supersedes this one), with both drop arms counted in the
  // `late_auxiliary_findings` latency record rather than silenced.
  //
  // #3102: freshness is only half the gate. The survivors also take the shared
  // `clients/dispatch/finding-policy.ts` stack (inline `pi-lens-ignore` →
  // stored dispositions → `.pi-lens.json` rule policy) the per-edit dispatcher,
  // `mode=full` and the `source=lsp` probe lane apply — without it a finding
  // the agent marked `false-positive` re-reported on every drain. Per #3088
  // round-2 F4, the evidence is the CALL TEXT of that filter, which exists
  // nowhere else in this file: a bare `applyFindingPolicy` would also be
  // satisfied by an import line or an unrelated caller.
  "runtime-turn:late-auxiliary-findings": gated(
    RUNTIME_TURN_FILE,
    "Turn-end late-auxiliary LSP findings (collect-later probe of aux client caches whose grace window expired).",
    // #3248: the open-coded `applyFindingPolicy(...)` here and the identical
    // one the late-RUNNER lane needed are now one `applyPushedFindingPolicy`
    // call, so the gate and the evidence name that call. Same stack, same
    // identities — only the spelling moved.
    ["judgeLateAnswer"],
    ["lateAnswer.kept"]
  ),
  // #6094: a primary server's late answer rides the SAME drain as its
  // auxiliary twin (one population in the pending store, one loop), but
  // it is a distinct surface: primary findings record blockers for the
  // commit gate, and the wording says the clean verdict was superseded,
  // not that a grace window expired. Same two gate seams, same evidence
  // shape as the auxiliary entry above.
  "runtime-turn:late-primary-findings": gated(RUNTIME_TURN_FILE, "Turn-end late primary LSP findings (collect-later probe of primary client caches whose checking work published after a clean verdict).", ["judgeLateAnswer"], ["lateAnswer.kept"]),
  "runtime-turn:late-runner-findings": gated(
    RUNTIME_TURN_FILE,
    "Turn-end CLI runner findings collected after the post-write path.",
    // #3248: this lane was the last push surface with no disposition stage;
    // it routes through the same shared policy call as its late-auxiliary
    // twin. #3814: the freshness gate and that policy call now live in ONE
    // verdict, `judgeDeferredRunnerFindings` (clients/deferred-runner-blockers.ts),
    // which the commit gate calls too; this lane's proof is that it asks that
    // verdict. That the verdict itself runs both seams is pinned by behaviour
    // (`tests/index-3814-deferred-blocker-gate.test.ts`: a stale answer and a
    // marked finding each stop blocking, one mutation each).
    // #6105 F3: three tagged seams share the one verdict call — the failure
    // note, the skip-cause note, and the findings part — so the claim
    // capacity is 3, plus the #6520 retry outcome note: 4.
    ["judgeDeferredRunnerFindings"],
    ["judgeDeferredRunnerFindings("],
    { evidenceMin: 4 }
  ),
  "runtime-turn:cascade-blocker": labeled(RUNTIME_TURN_FILE, "Turn-end \u{1F9EA} cascade neighbor blocker.", "Cascade results settle synchronously this turn where possible (`settleCascadeRuns`), but an unsettled compute can carry over to a later turn (bounded by a carry cap) \u2014 a carried-over result renders with an explicit `(carried N turns \xB7 scanned Xm ago)` label (#3167, #3168 F3), so the agent can tell it from a fresh observation.", "live", ["cascadeCarrySuffix("], { evidenceMin: 1 }),
  // #4487: cascade neighbour errors a cascade showed in an EARLIER turn and
  // no later cascade or edit has shown gone. A cached claim, not a fresh
  // observation, so each entry passes the freshness gate against its own
  // read bound (`checkedAt`) before it renders (#4495 review F1, round 3):
  // a deleted neighbour is forgotten; one written after the check by
  // something pi never saw is named once as changed and not re-checked.
  // Survivors carry the `(scanned Xm ago)` age of that read. The evidence is
  // the two RENDERED lists, so the binding chain walks each back to the gate
  // call's own arms (a render of the ungated candidates reds, #4495 r2
  // verify census note).
  "runtime-turn:cascade-pending-errors": gated(RUNTIME_TURN_FILE, "Turn-end \u{1F4D0} list of cascade neighbour errors shown in an earlier turn and not re-checked since.", ["gateFindingsByPathFreshness"], ["unresolvedNeighbors", "changedShown"]),
  "runtime-turn:cascade-coverage-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end cascade-coverage-gap advisories (graph/binding/budget).", "Explains what the cascade check could NOT confirm this turn \u2014 not a finding with a cited path, an absence-of-coverage disclosure computed from this turn's own indeterminate-run list. An advisory computed from a carried indeterminate run is labeled `(carried N turns \xB7 <age>)` (#3167, #3168 F4 \u2014 dropped on mixed carried/fresh buckets). The age half reads `scan age unknown` on this surface today: no indeterminate-run producer stamps `observedAt` (only the resolved-found plumb does, `clients/cascade-format.ts`), and one unstamped carried run collapses the whole bucket's age rather than claiming the stamped runs' (#3168 F13). The carry COUNT is always real.", "live", ["withCarryLabel("], { evidenceMin: 3 }),
  // #3102: the cold-neighbour cascade run is BUILT here, in the quiet-window
  // reconcile (`onResolvedFound` in index.ts), a turn earlier than the
  // `runtime-turn:cascade-blocker` render that finally carries it — so it is
  // its own delivery lane, and it was the one that rendered raw LSP findings
  // with no policy filter at all. The evidence is the CALL TEXT of the shared
  // filter (#3088 round-2 F4): a bare `applyFindingPolicy` would also be
  // satisfied by the import line.
  "cascade-format:resolved-found-run": gated("clients/cascade-format.ts", "Cold-neighbour ERROR diagnostics formatted into the turn-end cascade run by `buildResolvedFoundCascadeRun` (quiet-window reconcile of a cascade touch that skipped its in-lane wait).", ["applyFindingPolicy"], ["applyFindingPolicy(retained, {"]),
  // #3157: the IN-LANE cascade — a different delivery lane from the
  // quiet-window run above, and the one #3102's sweep cleared WRONGLY. Its four
  // display sites (passive cold snapshot, fresh touch, touch-error fallback,
  // degraded fallback) assemble `CascadeNeighborResult.diagnostics` and reach
  // the agent through `formatCascadeNeighborDiagnostics` without ever entering
  // the dispatcher's `applyOutputFilters` pipeline: the sweep's file-level
  // verdict ("the per-edit dispatch path, which already filters in
  // dispatcher.ts") was true only of the per-edit RUNNER output in
  // `runners/lsp.ts`, which is a different call site in a different file.
  //
  // Evidence is the CALL TEXT (#3088 round-2 F4), counted: `cascadeDisplay(` is
  // the one seam all four sites route through, so `evidenceMin: 4` is the count
  // of display sites in the file and dropping ANY of them back to a raw
  // `convertLspDiagnostics` reds this suite. Identity-stubbing the callee
  // instead is caught behaviourally — it reds twelve cases in
  // `tests/clients/inlane-cascade-finding-policy.test.ts`, which is a stronger
  // signal than the R2 proximity heuristic. Residual, stated: a FIFTH display
  // site that open-codes the conversion keeps the count at 4 and is caught by
  // review, not by this row.
  "dispatch-integration:in-lane-cascade": gated("clients/dispatch/integration.ts", "In-lane per-edit cascade neighbour ERROR diagnostics, rendered into the turn-end cascade block by `computeCascadeForFile`.", ["applyCascadeDisplayPolicy"], ["cascadeDisplay("], { evidenceMin: 4 }),
  "runtime-turn:call-graph-advisory": labeled(RUNTIME_TURN_FILE, "Turn-end \u{1F4CA} call-graph impact advisory.", "`runtime.callGraph` is a session-lifetime in-memory structure; this round does not verify or gate ITS OWN freshness policy (how/when it incorporates edits made earlier in the session).", "live", [], {
    status: "partial",
    partialReason: "call-graph freshness/invalidation policy is out of this PR's scope \u2014 tracked as a follow-up, not silently assumed fresh."
  }),
  // #3088 round 2 F4: this row used to name `applyDispositions`/`applyRulePolicy`
  // with whole-file evidence literals. Once #3088 folded mode=full's stack onto
  // `applyFindingPolicy`, those two literals survived only in UNRELATED
  // mode=delta helpers in the same file, so deleting the entire policy stack out
  // of `applyInlineSuppressionsToSummaries` left this gate — and the ratchet —
  // green while five behaviour cases redded. The evidence is now the call text
  // of the merge's own filter, which exists nowhere else in the file.
  "lens-diagnostics:mode-full": gated(LENS_DIAGNOSTICS_FILE, "`lens_diagnostics mode=full` report.", ["applyFindingPolicy", "reconcileProjectDiagnosticsSnapshot"], [
    "applyFindingPolicy(summary.diagnostics, {",
    "reconcileProjectDiagnosticsSnapshot("
  ]),
  "lens-diagnostics:mode-all": gated(LENS_DIAGNOSTICS_FILE, "`lens_diagnostics mode=all` report (widget-state read).", ["reconcileStaleWidgetFiles", "reconcileStaleWidgetDependencyBlockers"], ["reconcileStaleWidgetFiles(", "reconcileStaleWidgetDependencyBlockers("]),
  // #1634 review round F3: this was the most important gap — the tool's
  // DEFAULT mode rendered cached `file:line` findings with zero freshness
  // check. `applyDeltaFreshnessGate` (this file's sibling in
  // tools/lens-diagnostics.ts) now routes the actionable/quality-warnings
  // caches through the shared gate using each report's own `generatedAt`.
  // Round R3: mode=delta has a THIRD arm — the persisted project-diagnostics
  // delta report, rendered by `appendProjectDiagnosticsDeltaLines` — which
  // carried the identical unfixed shape. It now gates the same way, against
  // its own `generatedAt`.
  "lens-diagnostics:mode-delta": gated(LENS_DIAGNOSTICS_FILE, "`lens_diagnostics mode=delta` report (the tool's DEFAULT mode) \u2014 re-serves the actionable-warnings/code-quality-warnings caches AND the persisted project-diagnostics delta report.", ["gateFindingsByPathFreshness"], [
    '"lens-diagnostics-delta": {',
    "applyDeltaFreshnessGate(",
    '"lens-diagnostics-delta-project": {'
  ]),
  "widget-state:footer": gated("clients/widget-state.ts", "TUI footer blocking/error/warning tally.", ["reconcileStaleWidgetFiles", "isBlocking"], ["isBlocking(diagnostic)", "reconcileStaleWidgetFiles(undefined, getFlag)"]),
  "agent-nudge:transcript-entry": labeled("clients/agent-nudge.ts", "Post-edit file-touch nudge in a transcript entry.", "Not a scanner finding store: no severity, no cited line, no cache \u2014 the line says that files changed and asks for a fresh read, which stays true for the reader of an entry that is told later.", "live"),
  "test-runner-delivery:custom-entry": labeled("clients/test-runner-delivery.ts", "Post-agent test-runner failures in a non-context custom entry.", "The cache remains authoritative for pull diagnostics and the commit guard; this surface appends only after provenance validation and an idle recheck.", "live"),
  "project-diagnostics:persisted-snapshot": gated(LENS_DIAGNOSTICS_FILE, "Cross-session persisted project-diagnostics snapshot read.", ["reconcileProjectDiagnosticsSnapshot"], ["reconcileProjectDiagnosticsSnapshot("]),
  // ── #2028: the remaining agent-facing surfaces ──────────────────────────
  // Registered after #2028's root-cause review found the 🔴 STOP block
  // rendering stale/deleted-file blockers because its surface was never in
  // this registry — the exact "gated or labeled, never neither" gap this
  // module exists to close.
  "tool-call:stop-blocker": gated("clients/pipeline.ts", "Per-edit \u{1F534} STOP blocker output appended to the write/edit tool result.", ["dropFindingsForMissingPaths"], ['store: "stop-blocker"']),
  // The freshness stack itself (own-file mtime + reverse-dependency mtimes
  // via isEntryFresh, plus the #1095 content binding) lives inside
  // clients/lsp/workspace-diagnostics-cache.ts; the two evidence calls are
  // the tool's literal entry points into that gated path.
  "lsp-diagnostics:tool-output": gated("tools/lsp-diagnostics.ts", "`lsp_diagnostics` batch/directory sweep results. Cache hits replay through the shared workspace-diagnostics cache: createWorkspaceDiagnosticsCacheContext is the tool's entry, and its lookup() applies the #671/#672 freshness stack (the #6547 project disk stamp, own-file mtime and reverse-dependency mtimes, via isEntryFresh) plus the #1095 content binding. #3088: every route out of this tool \u2014 fresh, cache replay, single file, directory \u2014 also passes applyProbeFindingPolicy, the stored-disposition / .pi-lens.json rule-policy / inline pi-lens-ignore stack the per-edit dispatch path and mode=full apply.", [
    "createWorkspaceDiagnosticsCacheContext",
    "isEntryFresh",
    "cacheCtx.lookup",
    "applyProbeFindingPolicy"
  ], [
    "createWorkspaceDiagnosticsCacheContext(",
    "cacheCtx.lookup(file, scopeKey)",
    "applyProbeFindingPolicy("
  ]),
  "git-guard:commit-blocked": labeled("clients/git-guard.ts", "Git-guard commit/push \u{1F534} COMMIT BLOCKED verdict (--lens-guard).", "Synchronous preflight rejection returned inline with the failed git command. The blocker map it reads is refreshed at decision time: the gate first judges settled collect-later runner answers through the freshness gate and the finding policy (#3814), so a stale answer cannot block.", "live"),
  "staged-delta:commit-blocked": labeled("clients/staged-delta.ts", "Staged-delta \u{1F534} COMMIT BLOCKED verdict (--lens-guard) for blockers the commit adds, and the degraded refusal when that read gave no answer (#5553).", "Synchronous preflight rejection returned inline with the failed git command. The gate lists the staged set and runs the lanes over the bytes at decision time, so nothing stored is replayed and a finding cannot go stale between detection and delivery.", "live"),
  "shared-checkout-guard:worktree-mutation-blocked": labeled("clients/shared-checkout-guard.ts", "Shared-checkout \u{1F534} WORKING-TREE CHANGE BLOCKED verdict (--lens-checkout-guard).", "Synchronous preflight rejection returned inline with the failed git command. Both inputs are read at decision time \u2014 the instance registry and `git status` \u2014 so no stored finding is replayed and nothing can go stale between detection and delivery.", "live"),
  "read-guard-tool-lines:preflight-errors": labeled("clients/read-guard-tool-lines.ts", "Read-guard hashline BLOCKED / RE-READ REQUIRED / PARTIAL APPLY / ALREADY APPLIED preflight errors (#2402).", "Computed fresh per edit attempt and returned as that attempt's rejection \u2014 no cached findings are replayed, so there is no staleness window. The PARTIAL APPLY and ALREADY APPLIED variants describe the same attempt's commit outcome; applied-edit recognition reads RuntimeCoordinator's session-scoped record, which resets with the session.", "live"),
  "mutating-tool:adapter-preflight-errors": labeled("clients/mutating-tool.ts", "Shape-adapter BLOCKED preflight errors for hashline edit inputs the adapter recognized but could not resolve to a range (#2423).", "Computed fresh from the tool input on each attempt and returned as that attempt's rejection, so there is no staleness window. The adapters read only the call's own arguments; nothing cached is replayed.", "live"),
  "tool-call:duplicate-export-blocker": labeled("clients/runtime-tool-call.ts", "Duplicate-export STOP rejection returned inline with the failed edit.", "Synchronous preflight rejection computed per edit attempt; no stored state.", "live"),
  "agent-behavior:thrashing-notice": labeled("clients/agent-behavior-client.ts", "In-result thrashing/blind-write detection notice.", "Ephemeral notice computed at detection time inside the same tool result \u2014 no persistence and no cache, so nothing can be stale.", "live"),
  // ── #1634 enumeration round: the rest of the agent-facing sinks ─────────
  // Found by the sink census in `tests/clients/finding-delivery-gate.test.ts`,
  // which derives every production file holding an agent-facing sink (a tool
  // result's text block, a context or hook message, a tool_call block, a
  // custom entry, a status/widget line) and fails on one that is neither a
  // surface `file` here nor classified there.
  "lsp-navigation:workspace-diagnostics-path": gated(
    "tools/lsp-navigation.ts",
    "`lsp_navigation workspaceDiagnostics` with a path: the server's answer for that file, read after a touch that waits for diagnostics.",
    ["applyProbeFindingPolicy"],
    // The path read and the tracked snapshot below are the two calls.
    ["applyProbeFindingPolicy("],
    { evidenceMin: 2 }
  ),
  "lsp-navigation:tracked-snapshot": labeled("tools/lsp-navigation.ts", "`lsp_navigation workspaceDiagnostics` with no path: each tracked file's last client publish.", "A replay of what each language client last published, with no re-check of the file, so every row states its age. The rows also pass the same finding policy as the path read (`readFileContent` supplies the current content), so the label and the disposition filter compose.", "LSP client publish ts", ["lag: formatCacheAgeLabel(ts)", "readFileContent(trackedFile)"]),
  "runtime-context:persisted-findings": gated(
    "clients/runtime-context.ts",
    "Persisted turn-end and test-runner findings replayed into the next context message, the MCP turn_end tool and the Stop hook.",
    ["validateAdvisoryProvenance"],
    // peekTurnEndFindings, renderTurnEndFindings, peekTestFindings.
    ["validateAdvisoryProvenance("],
    { evidenceMin: 3 }
  ),
  "open-blockers:reminder": gated("clients/open-blockers.ts", "Open inline blockers the transcript no longer shows, told again with the next prompt.", ["sweepInlineBlockerFreshness"], ["sweepInlineBlockerFreshness(runtime, cwd, {"]),
  "index:settle-late-auxiliary": gated("index.ts", "Final settlement appends auxiliary answers through the shared late-answer drain.", ["collectSettledLateAnswers"], ["collectSettledLateAnswers({"]),
  "index:turn-summary": labeled("index.ts", "One-line turn summary custom entry (`--lens-turn-summary`).", "Counts drained from this turn's own accumulator (`runtime.turnSummary.consume`) at the quiet window; nothing is replayed from a cache.", "live"),
  "lens-engine:project-scan": gated("clients/lens-engine.ts", "`pilens_project_scan` (MCP): a fresh cheap project scan.", ["applyPushedFindingPolicyByFile"], ["applyPushedFindingPolicyByFile(scan.diagnostics, cwd)"]),
  "mcp-server:analyze": labeled("mcp/server.ts", "`pilens_analyze` (MCP): one file's dispatch result.", "A dispatch run for this call, warm or in a fresh worker; the dispatcher applies the finding policy before it returns.", "live"),
  "mcp-analyze-cli:post-edit-report": labeled("mcp/analyze-cli.ts", "Claude Code PostToolUse hook report (`analyze-cli --hook`).", "Same per-call dispatch as `pilens_analyze`; its Stop-hook output is the `runtime-context:persisted-findings` replay or a fresh turn-end pass.", "live")
};

// dist/clients/cascade-format.js
function formatCascadeNeighborDiagnostics(cwd, neighbors, options = {}) {
  const withErrors = neighbors.filter((n) => n.diagnostics.length > 0);
  const inconclusive = neighbors.filter((n) => n.inconclusive === true && n.diagnostics.length === 0);
  const uncovered = neighbors.filter((n) => n.diagnostics.length === 0 && n.inconclusive !== true && (n.unconfirmedServerIds?.length ?? 0) > 0);
  if (withErrors.length === 0 && inconclusive.length === 0 && uncovered.length === 0) {
    return "";
  }
  const noun = options.noun ?? "neighbor";
  let out = withErrors.length > 0 ? `\u{1F4D0} Cascade errors in ${withErrors.length} ${noun} file(s) \u2014 fix before finishing turn:` : "";
  for (const neighbor of withErrors) {
    const display = toRunnerDisplayPath(cwd, neighbor.filePath);
    const reason = options.includeReason ? ` reason="${neighbor.reason}"` : "";
    out += `
<diagnostics file="${display}"${reason}>`;
    for (const d of neighbor.diagnostics) {
      const line = d.line ?? 1;
      const col = d.column ?? 1;
      const rule = d.rule ? ` rule=${d.rule}` : "";
      const since = options.stillPresentSince?.(neighbor, d);
      const label = since === void 0 ? "" : ` (still present since turn ${since})`;
      out += `
  line ${line}, col ${col}${rule}: ${displayedMessage(d.message)}${label}`;
    }
    out += "\n</diagnostics>";
  }
  if (inconclusive.length > 0) {
    if (out)
      out += "\n";
    out += `\u26A0\uFE0F Cascade diagnostics inconclusive for ${inconclusive.length} ${noun} file(s) \u2014 no clean result was confirmed:`;
    for (const neighbor of inconclusive) {
      out += `
  ${toRunnerDisplayPath(cwd, neighbor.filePath)}`;
    }
  }
  if (uncovered.length > 0) {
    if (out)
      out += "\n";
    out += `\u26A0\uFE0F Cascade scanners did not cover ${uncovered.length} ${noun} file(s) \u2014 no findings does NOT mean clean here:`;
    for (const neighbor of uncovered) {
      const servers = (neighbor.unconfirmedServerIds ?? []).join(", ");
      out += `
  ${toRunnerDisplayPath(cwd, neighbor.filePath)} (not scanned by ${servers})`;
    }
  }
  return out;
}
function composeCascadeSection(block, layout, unansweredPrimaryNote = "") {
  const diagnosticsBlock = block && unansweredPrimaryNote ? `${block}
${unansweredPrimaryNote}` : block || unansweredPrimaryNote;
  if (!diagnosticsBlock && !layout.coverageLine)
    return "";
  let out = !diagnosticsBlock ? "" : layout.header ? `${layout.header}
${diagnosticsBlock}` : diagnosticsBlock;
  if (layout.truncationLine)
    out += `
${layout.truncationLine}`;
  if (layout.coverageLine) {
    if (out)
      out += "\n";
    out += layout.coverageLine;
  }
  if (layout.policySuppressed > 0) {
    out += `
suppressed by disposition: ${layout.policySuppressed} finding(s) (marked false-positive or won't-fix).`;
  }
  return out;
}
function applyCascadeDisplayPolicy(errors, options) {
  const { cwd, policyRoot, filePath } = options;
  const live = demoteEnvironmentGapDiagnostics(errors, { filePath }).filter((d) => d.severity === 1);
  if (live.length === 0) {
    return { diagnostics: [], suppressed: 0, auxSuppressed: 0, total: 0 };
  }
  const content = options.content ?? readFileContent(filePath);
  const converted = convertLspDiagnostics(live, filePath);
  const retained = retagAuxiliaryDiagnostics(converted, live, content ?? "", {
    cwd,
    fileRole: testGateRole(filePath)
  });
  const { kept } = applyFindingPolicy(retained, {
    cwd: policyRoot,
    filePath,
    content: content ?? "",
    policyMap: loadProjectRulePolicy(policyRoot),
    identities: renderedRuleIdentities
  });
  return {
    diagnostics: options.displayCap === void 0 ? kept : kept.slice(0, options.displayCap),
    // Policy drops only, DISJOINT from `auxSuppressed` — the same split the
    // `late_auxiliary_findings` record uses, so one operator reading both
    // records does not have to know that one nests and the other does not.
    suppressed: retained.length - kept.length,
    auxSuppressed: converted.length - retained.length,
    total: converted.length
  };
}
function recordCascadeFindingPolicy(entry) {
  const inputTruncated = entry.inputTruncated ?? 0;
  if (entry.suppressed === 0 && entry.auxSuppressed === 0 && inputTruncated === 0)
    return;
  logLatency({
    type: "phase",
    toolName: "cascade",
    filePath: entry.filePath,
    phase: "cascade_finding_policy",
    durationMs: entry.durationMs,
    metadata: {
      suppressed: entry.suppressed,
      total: entry.total,
      auxSuppressed: entry.auxSuppressed,
      ...inputTruncated > 0 && { inputTruncated }
    }
  });
}
function cascadeCarrySuffix(carriedTurns, observedAt) {
  if (carriedTurns === void 0 || carriedTurns < 1)
    return void 0;
  const noun = carriedTurns === 1 ? "turn" : "turns";
  return `(carried ${carriedTurns} ${noun} \xB7 ${formatCacheAgeLabel(observedAt)})`;
}
var cascadeUnansweredPrimariesDelivered = /* @__PURE__ */ new Set();
function resetCascadeUnansweredPrimariesDelivered() {
  cascadeUnansweredPrimariesDelivered.clear();
}
function markCascadeUnansweredPrimariesDelivered(serverIds) {
  for (const id of serverIds)
    cascadeUnansweredPrimariesDelivered.add(id);
}
function splitCascadeUnansweredPrimaries(neighbors) {
  const answered2 = [];
  const groups = /* @__PURE__ */ new Map();
  for (const neighbor of neighbors) {
    const unavailable = neighbor.primaryUnavailable;
    if (!unavailable) {
      answered2.push(neighbor);
      continue;
    }
    const key = `${unavailable.serverIds.join(",")}|${unavailable.cause}`;
    const group = groups.get(key) ?? { ...unavailable, neighbors: [] };
    group.neighbors.push(neighbor);
    groups.set(key, group);
  }
  const unanswered = [];
  const dropped = [];
  const notes = [];
  for (const group of groups.values()) {
    if (group.serverIds.every((id) => cascadeUnansweredPrimariesDelivered.has(id))) {
      for (const neighbor of group.neighbors)
        (neighbor.diagnostics.length > 0 ? unanswered : dropped).push(neighbor);
      continue;
    }
    unanswered.push(...group.neighbors);
    notes.push({
      serverIds: group.serverIds,
      line: `\u26A0\uFE0F Cascade: no primary language server answered for neighbor files of ${group.serverIds.join(", ")} (${PRIMARY_UNAVAILABLE_CAUSE[group.cause]}), so their cross-file errors were not confirmed (not a clean result).`
    });
  }
  return { answered: answered2, unanswered, dropped, notes };
}
function renderCascadeResult(result, shownServerIds) {
  const unanswered = result.unansweredPrimaries;
  if (!unanswered)
    return { text: result.formatted, lines: [], serverIds: [] };
  const kept = unanswered.notes.filter((note) => note.serverIds.some((id) => !cascadeUnansweredPrimariesDelivered.has(id) && !shownServerIds.has(id)));
  const serverIds = kept.flatMap((note) => [...note.serverIds]);
  for (const id of serverIds)
    shownServerIds.add(id);
  return {
    text: unanswered.formattedWithoutNotes,
    lines: kept.map((note) => note.line),
    serverIds
  };
}
var MAX_PENDING_NEIGHBORS = 256;
var pendingNeighbors = new BoundedFifoMap(MAX_PENDING_NEIGHBORS);
function cascadeErrorKey(diagnostic) {
  return [
    diagnostic.id,
    diagnostic.rule ?? "",
    diagnostic.line ?? 0,
    diagnostic.column ?? 0,
    diagnostic.message
  ].join(":");
}
function cascadeStillPresentSince(filePath, diagnostic, turn) {
  const first = pendingNeighbors.get(normalizeMapKey(filePath))?.errors.get(cascadeErrorKey(diagnostic));
  return first !== void 0 && first.turn < turn ? first.turn : void 0;
}
function recordDeliveredCascadeNeighbor(filePath, diagnostics, turn, checkedAt) {
  const key = normalizeMapKey(filePath);
  const previous = pendingNeighbors.get(key);
  const errors = /* @__PURE__ */ new Map();
  for (const d of diagnostics) {
    const k = cascadeErrorKey(d);
    errors.set(k, {
      turn: previous?.errors.get(k)?.turn ?? turn,
      identity: {
        filePath: d.filePath,
        message: d.message,
        ...d.line !== void 0 && { line: d.line },
        tool: d.tool,
        ...d.rule !== void 0 && { rule: d.rule },
        ...d.semantic !== void 0 && { semantic: d.semantic }
      }
    });
  }
  pendingNeighbors.delete(key);
  if (errors.size === 0)
    return;
  if (pendingNeighbors.set(key, { filePath, errors, checkedAt }).length > 0) {
    recordDegradationOnce({
      kind: "cascade-pending-neighbors-evicted",
      subject: `cap=${MAX_PENDING_NEIGHBORS}`,
      reason: "the pending cascade neighbour-error record hit its cap; the oldest neighbour's errors are no longer re-served"
    });
  }
}
function forgetCascadePendingNeighbor(filePath, observedAt, coveredSources) {
  const key = normalizeMapKey(filePath);
  const entry = pendingNeighbors.get(key);
  if (!entry)
    return;
  if (observedAt !== void 0 && observedAt <= entry.checkedAt)
    return;
  if (coveredSources !== void 0) {
    const covered = new Set(coveredSources);
    for (const [errorKey, stored] of entry.errors) {
      if (covered.has(inlineBlockerSourceOf(stored.identity))) {
        entry.errors.delete(errorKey);
      }
    }
    if (entry.errors.size > 0)
      return;
  }
  pendingNeighbors.delete(key);
}
var answeredWrites = new BoundedFifoMap(MAX_PENDING_NEIGHBORS);
var latestWrites = createGenerationMap("cascade-latest-write", {
  maxKeys: MAX_PENDING_NEIGHBORS
});
var PRIMARY_SERVER_SOURCES = ["lsp"];
function settleCascadePendingAfterWrite(filePath, at) {
  const key = normalizeMapKey(filePath);
  const covered = answeredWrites.get(key) ?? [];
  forgetCascadePendingNeighbor(filePath, void 0, covered);
  const entry = pendingNeighbors.get(key);
  if (!entry)
    return PRIMARY_SERVER_SOURCES.every((source) => covered.includes(source));
  entry.checkedAt = Math.max(entry.checkedAt, at);
  incrementDegradationCount({
    kind: "blocker-carried-unobserved",
    subject: key,
    reason: "a neighbour's pending cascade errors stay pending: no source that raised them reached a verdict on its write (#5804)"
  });
  return false;
}
function listCascadePendingNeighbors() {
  return [...pendingNeighbors.values()].map((entry) => ({
    filePath: entry.filePath,
    errorCount: entry.errors.size,
    checkedAt: entry.checkedAt,
    errors: [...entry.errors.values()].map((stored) => stored.identity)
  }));
}
function getCascadePendingNeighborCount() {
  return pendingNeighbors.size;
}
function resetCascadePendingNeighbors() {
  pendingNeighbors.clear();
  answeredWrites.clear();
  latestWrites.clear();
}

// dist/clients/diagnostic-tracker.js
var _tracker = null;
function getDiagnosticTracker() {
  if (!_tracker) {
    _tracker = createDiagnosticTracker();
  }
  return _tracker;
}
function createDiagnosticTracker() {
  const shown = /* @__PURE__ */ new Map();
  const occurrenceCounts = /* @__PURE__ */ new Map();
  let totalShown = 0;
  let totalAutoFixed = 0;
  let totalAgentFixed = 0;
  const key = (filePath, ruleId, line) => `${filePath}:${ruleId}:${line}`;
  return {
    trackShown(diagnostics) {
      for (const d of diagnostics) {
        const ruleId = d.rule || d.id || "unknown";
        const line = d.line || 1;
        const k = key(d.filePath, ruleId, line);
        occurrenceCounts.set(k, (occurrenceCounts.get(k) ?? 0) + 1);
        if (!shown.has(k)) {
          shown.set(k, {
            ruleId,
            filePath: d.filePath,
            line,
            shownAt: /* @__PURE__ */ new Date(),
            autoFixed: false,
            agentFixed: false
          });
          totalShown++;
        }
      }
    },
    trackAutoFixed(count) {
      if (count > 0) {
        totalAutoFixed += count;
      }
    },
    trackAgentFixed(count) {
      if (count > 0) {
        totalAgentFixed += count;
      }
    },
    getStats() {
      const ruleCounts = /* @__PURE__ */ new Map();
      const rulePaths = /* @__PURE__ */ new Map();
      for (const entry of shown.values()) {
        ruleCounts.set(entry.ruleId, (ruleCounts.get(entry.ruleId) || 0) + 1);
        if (!rulePaths.has(entry.ruleId))
          rulePaths.set(entry.ruleId, /* @__PURE__ */ new Set());
        rulePaths.get(entry.ruleId)?.add(entry.filePath);
      }
      const topViolations = [...ruleCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([ruleId, count]) => ({
        ruleId,
        count,
        samplePaths: [...rulePaths.get(ruleId) ?? /* @__PURE__ */ new Set()].sort((a, b) => a.localeCompare(b)).slice(0, 3)
      }));
      const repeatOffenders = [...occurrenceCounts.entries()].filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, count]) => {
        const parts = k.split(":");
        const lineStr = parts.pop() ?? "1";
        const ruleId = parts.pop() ?? "unknown";
        const filePath = parts.join(":");
        return {
          key: k,
          ruleId,
          filePath,
          line: Number.parseInt(lineStr, 10) || 1,
          count
        };
      });
      return {
        totalShown,
        totalAutoFixed,
        totalAgentFixed,
        totalUnresolved: totalShown - totalAutoFixed - totalAgentFixed,
        topViolations,
        repeatOffenders
      };
    },
    reset() {
      shown.clear();
      occurrenceCounts.clear();
      totalShown = 0;
      totalAutoFixed = 0;
      totalAgentFixed = 0;
    }
  };
}

// dist/clients/dispatch/runners/ast-grep-napi.js
import * as fs3 from "node:fs";
import * as path3 from "node:path";

// dist/clients/dispatch/priorities.js
var PRIORITY = {
  LSP_PRIMARY: 4,
  LSP_FALLBACK: 5,
  FORMAT_AND_LINT_PRIMARY: 10,
  LINT_SECONDARY: 12,
  STRUCTURAL_ANALYSIS: 14,
  SPECIALIZED_ANALYSIS: 15,
  GENERAL_ANALYSIS: 20,
  YAML_LINT: 22,
  SQL_LINT: 24,
  DOC_QUALITY: 30,
  ARCHITECTURE: 40,
  DEEP_LANGUAGE_ANALYSIS: 50
};

// dist/clients/dispatch/runners/ast-grep-literal-anchors.js
var PATTERN_WORD = /\$?[A-Za-z_]\w*/g;
var LITERAL_REGEX = /^\^?((?:[A-Za-z0-9_"'`:\- =!<>/@#%&,;~]|\\\.)+)\$?$/;
var RELATIONAL_KEYS = ["has", "inside", "follows", "precedes"];
function ownLiterals(node) {
  const literals = [];
  if (typeof node.pattern === "string") {
    for (const word of node.pattern.match(PATTERN_WORD) ?? []) {
      if (!word.startsWith("$"))
        literals.push(word);
    }
  }
  const regex = typeof node.regex === "string" ? node.regex : "";
  const literal = LITERAL_REGEX.exec(regex)?.[1];
  if (literal)
    literals.push(literal.replaceAll(String.raw`\.`, "."));
  return literals;
}
function anyOf(branches) {
  if (branches.length === 0 || branches.includes(true))
    return true;
  return { or: branches };
}
function requirementOf(node, utils, resolving) {
  if (!node || typeof node !== "object")
    return true;
  const of = (child) => requirementOf(child, utils, resolving);
  const parts = [
    ...ownLiterals(node),
    ...RELATIONAL_KEYS.map((key) => of(node[key])),
    ...Array.isArray(node.all) ? node.all.map(of) : [],
    Array.isArray(node.any) ? anyOf(node.any.map(of)) : true
  ];
  const name = node.matches;
  if (typeof name === "string" && utils != null && Object.hasOwn(utils, name) && !resolving.has(name)) {
    parts.push(requirementOf(utils[name], utils, /* @__PURE__ */ new Set([...resolving, name])));
  }
  const required = parts.filter((part) => part !== true);
  return required.length === 0 ? true : { and: required };
}
function satisfied(requirement, text) {
  if (requirement === true)
    return true;
  if (typeof requirement === "string")
    return text.includes(requirement);
  if ("and" in requirement) {
    return requirement.and.every((part) => satisfied(part, text));
  }
  return requirement.or.some((part) => satisfied(part, text));
}
var requirements = /* @__PURE__ */ new WeakMap();
function ruleCanMatchText(rule, text) {
  let requirement = requirements.get(rule);
  if (requirement === void 0) {
    requirement = requirementOf(rule.rule, rule.utils, /* @__PURE__ */ new Set());
    requirements.set(rule, requirement);
  }
  return satisfied(requirement, text);
}

// dist/clients/dispatch/runners/ast-grep-napi.js
var defaultUnsupportedLanguageLog = /* @__PURE__ */ new Set();
var UNSUPPORTED_RULE_ID_SAMPLE_SIZE = 5;
function resetAstGrepUnsupportedLanguageLog() {
  defaultUnsupportedLanguageLog.clear();
}
var sg;
var sgLoadPromise;
var sgSessionHold = false;
var sgHoldReason;
var TRANSIENT_ERRNO_ALLOWLIST = /* @__PURE__ */ new Set([
  "EMFILE",
  "EBUSY",
  "EAGAIN",
  "EPERM",
  "ETXTBSY"
]);
var KNOWN_GENUINE_NATIVE_LOAD_MESSAGES = [
  /cannot find native binding/i,
  /failed to load native binding/i
];
function collectErrorChain(err) {
  const codes = [];
  const messages = [];
  let current = err;
  const seen = /* @__PURE__ */ new Set();
  while (current !== void 0 && current !== null && !seen.has(current)) {
    seen.add(current);
    if (current instanceof Error) {
      messages.push(current.message);
      const code = current.code;
      if (typeof code === "string")
        codes.push(code);
      current = current.cause;
    } else {
      messages.push(String(current));
      break;
    }
  }
  return { codes, messages };
}
function classifyAstGrepLoadFailure(err) {
  const { codes, messages } = collectErrorChain(err);
  const hasKnownGenuineMessage = messages.some((message) => KNOWN_GENUINE_NATIVE_LOAD_MESSAGES.some((pattern) => pattern.test(message)));
  if (hasKnownGenuineMessage)
    return "genuine";
  const hasTransientErrno = codes.some((code) => TRANSIENT_ERRNO_ALLOWLIST.has(code));
  return hasTransientErrno ? "transient" : "genuine";
}
function recordAstGrepUnavailableOnce(reason) {
  recordDegradationOnce({
    kind: "ast-grep-napi-unavailable",
    subject: "ast-grep-napi",
    reason: reason === "genuine" ? "native addon failed to load (durable for this session)" : "native addon load hit a transient error (durable for this session \u2014 see sgSessionHold doc)"
  });
}
async function loadSg() {
  if (sg)
    return sg;
  if (sgLoadPromise)
    return sgLoadPromise;
  if (sgSessionHold) {
    recordAstGrepUnavailableOnce(sgHoldReason ?? "genuine");
    return void 0;
  }
  const task = (async () => {
    try {
      const loaded = await loadAstGrepNapi();
      sg = loaded;
      return loaded;
    } catch (err) {
      const reason = classifyAstGrepLoadFailure(err);
      sgSessionHold = true;
      sgHoldReason = reason;
      recordAstGrepUnavailableOnce(reason);
      return void 0;
    }
  })();
  sgLoadPromise = task;
  void task.finally(() => {
    if (sgLoadPromise === task)
      sgLoadPromise = void 0;
  });
  return task;
}
function resetAstGrepNapiLoadState() {
  sgSessionHold = false;
  sgHoldReason = void 0;
}
var NAPI_LANGUAGE_BINDINGS = [
  // `.mts`/`.cts` and `.mjs`/`.cjs` are the same two grammars under a
  // module-system-flavored extension; leaving them off the old hand list meant
  // the whole catalog went dark on every ES/CommonJS module file (#2215).
  {
    ruleLanguage: "typescript",
    napiExport: "ts",
    extensions: [".ts", ".mts", ".cts"]
  },
  { ruleLanguage: "tsx", napiExport: "tsx", extensions: [".tsx"] },
  {
    ruleLanguage: "javascript",
    napiExport: "js",
    // `.jsx` stays on the `js` grammar it has always used here. The addon
    // also exports a separate `jsx`, but switching to it is a matching
    // change, not a coverage one, and belongs with its own fixtures.
    extensions: [".js", ".jsx", ".mjs", ".cjs"]
  },
  { ruleLanguage: "css", napiExport: "css", extensions: [".css"] },
  { ruleLanguage: "html", napiExport: "html", extensions: [".html", ".htm"] }
];
var BINDING_BY_EXTENSION = new Map(NAPI_LANGUAGE_BINDINGS.flatMap((binding) => binding.extensions.map((ext) => [ext, binding])));
var SUPPORTED_RULE_LANGUAGES = NAPI_LANGUAGE_BINDINGS.map((binding) => binding.ruleLanguage);
var AST_GREP_LSP_ONLY_RULE_LANGUAGES = [
  "c",
  "cpp",
  "csharp",
  "go",
  "java",
  "kotlin",
  "php",
  "python",
  "ruby",
  "rust",
  "scala",
  "swift"
];
var LSP_ONLY_RULE_LANGUAGES = new Set(AST_GREP_LSP_ONLY_RULE_LANGUAGES);
function deliveryRouteForRuleLanguage(ruleLanguage) {
  if (SUPPORTED_RULE_LANGUAGES.includes(ruleLanguage))
    return "napi";
  return LSP_ONLY_RULE_LANGUAGES.has(ruleLanguage) ? "ast-grep-lsp-cli" : "unclassified";
}
function skipRouteFor(key) {
  return key.startsWith("mismatch:") ? "napi" : deliveryRouteForRuleLanguage(key);
}
var MAX_MATCHES_PER_RULE = 10;
var MAX_TOTAL_DIAGNOSTICS = 50;
var LINTER_OVERLAP = /* @__PURE__ */ new Set([
  "getter-return",
  "no-array-constructor",
  "no-async-promise-executor",
  "no-await-in-loop",
  "no-case-declarations",
  "no-compare-neg-zero",
  "no-cond-assign",
  "no-constant-condition",
  "no-constructor-return",
  "no-dupe-args",
  "no-dupe-keys",
  "no-extra-boolean-cast",
  "no-new-symbol",
  "no-new-wrappers",
  "no-prototype-builtins"
]);
var NON_SUPPRESSIBLE = /* @__PURE__ */ new Set([
  "empty-catch",
  "no-discarded-error",
  "unchecked-throwing-call"
]);
function defaultFixSuggestion(defectClass, ruleId) {
  if (defectClass === "silent-error") {
    return "Handle the error path explicitly: log context and rethrow or return a typed error result.";
  }
  if (defectClass === "secrets") {
    return "Remove hardcoded secret material and load values from env/secret manager.";
  }
  if (defectClass === "injection") {
    return "Avoid dynamic execution/interpolation here; use parameterized APIs or strict allowlists.";
  }
  if (defectClass === "async-misuse") {
    return "Make async flow explicit: await consistently and handle rejection/error paths.";
  }
  if (ruleId.includes("unsafe") || ruleId.includes("security")) {
    return "Refactor to a safer API usage with explicit validation and bounded behavior.";
  }
  return "Refactor this pattern to the safer equivalent used in the codebase.";
}
function explicitRuleFixSuggestion(rule) {
  const raw = (rule.fix ?? rule.note ?? "").trim();
  if (!raw)
    return void 0;
  const oneLine = raw.replace(/\s+/g, " ").trim();
  return oneLine.length > 240 ? `${oneLine.slice(0, 237)}...` : oneLine;
}
function normalizeRuleId2(ruleId) {
  return ruleId.replace(/-js$/, "");
}
function canHandle(filePath) {
  return BINDING_BY_EXTENSION.has(path3.extname(filePath).toLowerCase());
}
function ruleLanguageForFile(filePath) {
  return BINDING_BY_EXTENSION.get(path3.extname(filePath).toLowerCase())?.ruleLanguage;
}
function getLang(filePath, sgModule) {
  const binding = BINDING_BY_EXTENSION.get(path3.extname(filePath).toLowerCase());
  if (!binding)
    return void 0;
  const lang = sgModule[binding.napiExport];
  if (!lang) {
    recordDegradationOnce({
      kind: "ast-grep-napi-language-unavailable",
      subject: binding.ruleLanguage,
      reason: `@ast-grep/napi exposes no "${binding.napiExport}" grammar; every ${binding.ruleLanguage} rule is skipped in-process this session`
    });
  }
  return lang;
}
var MAX_SCRIPT_BODIES_EVALUATED = 64;
var MAX_SCRIPT_BODY_BYTES_EVALUATED = 128 * 1024;
function computeLineStartsUtf16(content) {
  const starts = [0];
  for (let i = 0; i < content.length; i++) {
    if (content.charCodeAt(i) === 10)
      starts.push(i + 1);
  }
  return starts;
}
function filePositionForIndex(lineStarts, index) {
  let lo = 0;
  let hi = lineStarts.length - 1;
  while (lo < hi) {
    const mid = lo + hi + 1 >> 1;
    if (lineStarts[mid] <= index)
      lo = mid;
    else
      hi = mid - 1;
  }
  return { line: lo, column: index - lineStarts[lo] };
}
function collectHtmlScriptInjections(htmlRoot, sgModule) {
  const addon = sgModule;
  if (!addon.js) {
    return {
      injections: [],
      scriptElementCount: 0,
      bodiesEvaluated: 0,
      truncatedBodies: 0,
      parseFailures: 0,
      missingJsGrammar: true,
      htmlScanFailure: false
    };
  }
  let scripts;
  try {
    scripts = htmlRoot.findAll({
      rule: { kind: "script_element" }
    });
  } catch {
    return {
      injections: [],
      scriptElementCount: 0,
      bodiesEvaluated: 0,
      truncatedBodies: 0,
      parseFailures: 0,
      missingJsGrammar: false,
      htmlScanFailure: true
    };
  }
  let scriptElementCount = 0;
  const candidates = [];
  for (const element of scripts) {
    scriptElementCount += 1;
    let raw;
    for (const child of element.children()) {
      if (child.kind() === "raw_text") {
        raw = child;
        break;
      }
    }
    if (!raw)
      continue;
    const body = raw.text();
    if (!body.trim())
      continue;
    candidates.push({
      body,
      startIndex: raw.range().start.index
    });
  }
  let budgetedBytes = 0;
  const selected = [];
  let truncatedBodies = 0;
  for (const candidate of candidates) {
    const bytes = Buffer.byteLength(candidate.body, "utf8");
    if (selected.length >= MAX_SCRIPT_BODIES_EVALUATED || budgetedBytes + bytes > MAX_SCRIPT_BODY_BYTES_EVALUATED) {
      truncatedBodies += 1;
      continue;
    }
    selected.push(candidate);
    budgetedBytes += bytes;
  }
  const injections = [];
  let parseFailures = 0;
  for (const candidate of selected) {
    try {
      const root = addon.js.parse(candidate.body).root();
      injections.push({
        body: candidate.body,
        startIndex: candidate.startIndex,
        root
      });
    } catch {
      parseFailures += 1;
    }
  }
  return {
    injections,
    scriptElementCount,
    bodiesEvaluated: selected.length,
    truncatedBodies,
    parseFailures,
    missingJsGrammar: false,
    htmlScanFailure: false
  };
}
function emitHtmlScriptDegradations(filePath, result) {
  if (result.missingJsGrammar) {
    recordDegradationOnce({
      kind: "ast-grep-napi-html-js-grammar-missing",
      subject: filePath,
      reason: "addon exposes no js grammar; embedded <script> coverage dropped"
    });
  }
  if (result.htmlScanFailure) {
    recordDegradationOnce({
      kind: "ast-grep-napi-html-script-scan-failed",
      subject: filePath,
      reason: "script_element enumeration failed; embedded <script> coverage dropped"
    });
  }
  if (result.parseFailures > 0) {
    incrementDegradationCount({
      kind: "ast-grep-napi-html-script-parse-failed",
      subject: filePath,
      reason: `${result.parseFailures} of ${result.bodiesEvaluated} script bodies refused to parse as JS`,
      metadata: {
        scriptElementCount: result.scriptElementCount,
        parseFailures: result.parseFailures
      }
    });
  }
  if (result.truncatedBodies > 0) {
    incrementDegradationCount({
      kind: "ast-grep-napi-html-script-budget",
      subject: filePath,
      reason: `script budget truncated coverage: ${result.bodiesEvaluated}/${result.scriptElementCount} bodies evaluated, ${result.truncatedBodies} dropped`,
      metadata: {
        scriptElementCount: result.scriptElementCount,
        bodiesEvaluated: result.bodiesEvaluated,
        truncatedBodies: result.truncatedBodies
      }
    });
  }
}
function duplicateRuleIds(rules2) {
  const counts = /* @__PURE__ */ new Map();
  for (const rule of rules2) {
    counts.set(rule.id, (counts.get(rule.id) ?? 0) + 1);
  }
  return Array.from(counts).filter(([, count]) => count > 1).map(([id]) => id).sort((a, b) => a.localeCompare(b));
}
function appendDuplicateRuleDiagnostics(diagnostics, duplicateIds, source, filePath, maxTotalDiagnostics) {
  const sourceLabel = `${source.origin} ${source.tier} rules`;
  for (const ruleId of duplicateIds) {
    diagnostics.push({
      id: `ast-grep-napi-config-duplicate-${source.origin}-${source.tier}-${ruleId}`,
      message: `Duplicate ast-grep rule id "${ruleId}" in ${sourceLabel}`,
      filePath,
      line: 1,
      column: 1,
      severity: "error",
      semantic: "blocking",
      tool: "ast-grep-napi",
      rule: ruleId,
      defectClass: "correctness",
      fixable: false,
      autoFixAvailable: false,
      fixSuggestion: `Give every rule in ${sourceLabel} a unique id`
    });
    if (diagnostics.length >= maxTotalDiagnostics)
      return true;
  }
  return false;
}
var DIAGNOSTIC_SEVERITY_TIERS = /* @__PURE__ */ new Set([
  "error",
  "warning",
  "info",
  "hint"
]);
function normalizeRuleSeverity(raw) {
  for (const tier of DIAGNOSTIC_SEVERITY_TIERS)
    if (tier === raw)
      return tier;
  return "warning";
}
function evaluateAstGrepRules(filePath, rootNode, cwd, kind, options = {}) {
  const maxMatchesPerRule = options.maxMatchesPerRule ?? MAX_MATCHES_PER_RULE;
  const maxTotalDiagnostics = options.maxTotalDiagnostics ?? MAX_TOTAL_DIAGNOSTICS;
  const blockingOnly = options.blockingOnly === true;
  const log = options.log;
  const unsupportedLanguageLog = options.unsupportedLanguageLog ?? defaultUnsupportedLanguageLog;
  const diagnostics = [];
  const suppressLinterOverlap = kind === "jsts" && hasToolConfig("eslint", cwd);
  const fileLang = ruleLanguageForFile(filePath);
  const htmlCollection = fileLang === "html" && options.content !== void 0 && options.sgModule !== void 0 ? collectHtmlScriptInjections(rootNode, options.sgModule) : {
    injections: [],
    scriptElementCount: 0,
    bodiesEvaluated: 0,
    truncatedBodies: 0,
    parseFailures: 0,
    missingJsGrammar: false,
    htmlScanFailure: false
  };
  const htmlInjections = htmlCollection.injections;
  emitHtmlScriptDegradations(filePath, htmlCollection);
  if (htmlCollection.missingJsGrammar || htmlCollection.htmlScanFailure || htmlCollection.parseFailures > 0 || htmlCollection.truncatedBodies > 0)
    options.unevaluated?.push("embedded-script");
  const fileLineStarts = htmlInjections.length > 0 && options.content !== void 0 ? computeLineStartsUtf16(options.content) : [];
  const newlyUnsupported = /* @__PURE__ */ new Map();
  const flushUnsupportedRuleSkips = () => {
    if (newlyUnsupported.size === 0)
      return;
    const firstSeenLanguages = Array.from(newlyUnsupported.entries()).filter(([language]) => !unsupportedLanguageLog.has(language));
    for (const [language] of firstSeenLanguages) {
      unsupportedLanguageLog.add(language);
    }
    if (firstSeenLanguages.length === 0) {
      newlyUnsupported.clear();
      return;
    }
    for (const [language] of firstSeenLanguages)
      unsupportedLanguageLog.add(language);
    logLatency({
      type: "phase",
      phase: "astgrep_napi_unsupported_rules_skipped",
      filePath,
      durationMs: 0,
      metadata: {
        skippedByLanguage: Object.fromEntries(firstSeenLanguages.map(([language, ruleIds]) => [
          language,
          {
            count: ruleIds.length,
            ruleIds: ruleIds.slice(0, UNSUPPORTED_RULE_ID_SAMPLE_SIZE),
            // #2215: a skip count alone says a rule did not run and
            // nothing about whether it runs anywhere else. `route` names
            // the delivery path (`ast-grep-lsp-cli` for the twelve
            // grammar-less catalog languages); `unclassified` means rules
            // ship for a language nobody decided a route for, which is the
            // class this issue closed regrowing.
            route: skipRouteFor(language),
            // #2347 observability: on an HTML file the per-language skip
            // count is only part of the picture — `mismatch:*->html`
            // entries name a rule family that never enters scripts, and
            // `htmlInlineScriptCount` says whether the file offered any
            // script bodies to enter. A `javascript->html` mismatch here
            // is necessarily `0` (JS rules RUN when scripts exist), so the
            // field makes "no injection target" distinguishable from the
            // same key on a plain non-HTML file, keeping the residual
            // coverage gap countable in production.
            ...fileLang === "html" ? { htmlInlineScriptCount: htmlInjections.length } : {}
          }
        ]))
      }
    });
    newlyUnsupported.clear();
  };
  const ignoreRoot = options.projectRoot ?? cwd;
  const catalog = buildEffectiveAstGrepCatalog(ignoreRoot);
  if (catalog.effectiveRules.size === 0)
    options.unevaluated?.push("no-rules");
  for (const { source, rules: rules2 } of catalog.sources) {
    const duplicates = duplicateRuleIds(rules2);
    if (duplicates.length > 0)
      options.unevaluated?.push("duplicate-rules");
    if (appendDuplicateRuleDiagnostics(diagnostics, duplicates, source, filePath, maxTotalDiagnostics)) {
      flushUnsupportedRuleSkips();
      return diagnostics;
    }
    const duplicateSet = new Set(duplicates);
    for (const rule of rules2) {
      if (duplicateSet.has(rule.id))
        continue;
      if (catalog.effectiveRules.get(rule.id)?.rule !== rule)
        continue;
      if (ruleIgnoredForPath(rule.id, filePath, ignoreRoot, options.rulePolicy))
        continue;
      if (blockingOnly && rule.severity !== "error")
        continue;
      if (isRuleIgnoredForPath(filePath, ignoreRoot, rule.ignores))
        continue;
      if (suppressLinterOverlap && LINTER_OVERLAP.has(normalizeRuleId2(rule.id)) && !NON_SUPPRESSIBLE.has(normalizeRuleId2(rule.id))) {
        continue;
      }
      if (rule.rule && isOverlyBroadPattern(rule.rule.pattern) && !isStructuredRule(rule)) {
        continue;
      }
      const lang = rule.language?.toLowerCase();
      if (lang && !SUPPORTED_RULE_LANGUAGES.includes(lang)) {
        if (!unsupportedLanguageLog.has(lang)) {
          const ids = newlyUnsupported.get(lang) ?? [];
          ids.push(rule.id);
          newlyUnsupported.set(lang, ids);
        }
        continue;
      }
      const runsInsideHtmlScript = fileLang === "html" && lang === "javascript" && htmlInjections.length > 0;
      if (lang && fileLang && lang !== fileLang) {
        const runsAsTsOnTsx = fileLang === "tsx" && lang === "typescript";
        if (!runsAsTsOnTsx && !runsInsideHtmlScript) {
          const key = `mismatch:${lang}->${fileLang}`;
          if (!unsupportedLanguageLog.has(key)) {
            const ids = newlyUnsupported.get(key) ?? [];
            ids.push(rule.id);
            newlyUnsupported.set(key, ids);
          }
          continue;
        }
      }
      if (blockingOnly && rule.rule) {
        const complexity = calculateRuleComplexity(rule.rule);
        if (complexity > MAX_BLOCKING_RULE_COMPLEXITY) {
          continue;
        }
      }
      if (!rule.rule)
        continue;
      if (options.content !== void 0 && !ruleCanMatchText(rule, options.content)) {
        continue;
      }
      try {
        const scopes = runsInsideHtmlScript ? htmlInjections.map((injection) => ({
          root: injection.root,
          position(match) {
            const start = match.range().start;
            return filePositionForIndex(fileLineStarts, injection.startIndex + start.index);
          },
          endLine(match) {
            const end = match.range().end;
            return filePositionForIndex(fileLineStarts, injection.startIndex + end.index).line;
          }
        })) : [
          {
            root: rootNode,
            position(match) {
              const start = match.range().start;
              return { line: start.line, column: start.column };
            },
            endLine(match) {
              return match.range().end.line;
            }
          }
        ];
        const nativeConfig = { rule: rule.rule };
        if (rule.constraints)
          nativeConfig.constraints = rule.constraints;
        if (rule.utils)
          nativeConfig.utils = rule.utils;
        const collected = [];
        const withheld = [];
        let rejectLogged = false;
        const editScoped = options.modifiedRanges !== void 0 && normalizeRuleSeverity(rule.severity) === "error";
        for (const scope of scopes) {
          let found;
          try {
            found = scope.root.findAll(nativeConfig);
          } catch (err) {
            options.unevaluated?.push(rule.id);
            if (!rejectLogged) {
              rejectLogged = true;
              log?.(`ast-grep-napi: rule "${rule.id}" rejected by native engine (${err instanceof Error ? err.message : String(err)})`);
            }
            continue;
          }
          for (const match of found) {
            if (collected.length >= maxMatchesPerRule)
              break;
            const position = scope.position(match);
            if (editScoped && !spanOverlapsModifiedRanges(position.line + 1, scope.endLine(match) + 1, options.modifiedRanges)) {
              if (withheld.length < maxMatchesPerRule)
                withheld.push({ position });
              continue;
            }
            collected.push({ match, position });
          }
          if (collected.length >= maxMatchesPerRule)
            break;
        }
        const toDiagnostic3 = (position) => {
          const severity = normalizeRuleSeverity(rule.severity);
          const semantic = semanticFor(severity);
          const defectClass = classifyDefect(rule.id, "ast-grep-napi", rule.message || rule.id);
          const ruleFix = explicitRuleFixSuggestion(rule);
          return {
            id: `ast-grep-napi-${position.line}-${rule.id}`,
            message: `[${rule.metadata?.category || "slop"}] ${rule.message || rule.id}`,
            filePath,
            line: position.line + 1,
            column: position.column + 1,
            severity,
            semantic,
            tool: "ast-grep-napi",
            rule: rule.id,
            defectClass,
            fixable: !!ruleFix,
            autoFixAvailable: false,
            fixKind: ruleFix ? "suggestion" : void 0,
            fixSuggestion: semantic === "blocking" ? ruleFix ?? defaultFixSuggestion(defectClass, rule.id) : ruleFix
          };
        };
        for (const { position } of collected) {
          if (diagnostics.length >= maxTotalDiagnostics)
            break;
          diagnostics.push(toDiagnostic3(position));
        }
        for (const { position } of withheld) {
          options.outOfEditScope?.push(toDiagnostic3(position));
        }
        if (diagnostics.length >= maxTotalDiagnostics)
          break;
      } catch {
        options.unevaluated?.push(rule.id);
      }
    }
  }
  flushUnsupportedRuleSkips();
  return diagnostics;
}
var astGrepNapiRunner = {
  id: "ast-grep-napi",
  appliesTo: ["jsts", "css", "html"],
  priority: PRIORITY.SPECIALIZED_ANALYSIS,
  skipTestFiles: true,
  async run(ctx) {
    if (!canHandle(ctx.filePath)) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const astGrepLspEnabled = enabledAuxiliaryLspServerIds((f, filePath) => ctx.pi?.getFlag?.(f, filePath), ctx.filePath).includes("ast-grep");
    const astGrepLspPublished = astGrepLspEnabled ? await hasAuxiliaryLspPublishedForRoot("ast-grep", ctx.filePath) : false;
    const coveredByServer = astGrepLspEnabled && astGrepLspPublished;
    if (coveredByServer && !ctx.recordedRunnerIds?.has("ast-grep-napi")) {
      const coveragePending = hasPendingAuxiliaryCoverage(ctx.filePath, "ast-grep", ctx.sessionId);
      if (coveragePending) {
        incrementDegradationCount({
          kind: "aux-runner-findings-lost",
          subject: "ast-grep",
          // #3704/#3696: retain the complete diagnostic before the
          // unbounded file path reaches truncateForLedger.
          reason: `Gate B skipped napi: pending late-auxiliary pair from an EARLIER touch remains undelivered while prior publication satisfies per-file gate (file: ${ctx.filePath})`
        });
      }
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        // Round 7: the verdict holds only if the server's host answered.
        ...coveragePending ? {} : {
          skipReason: "covered-by-primary",
          coveredBy: { runnerId: "lsp", serverId: "ast-grep" }
        },
        ...ctx.blockingOnly && ctx.modifiedRanges?.length ? { editScopedVerdict: true } : {}
      };
    }
    const sgModule = await loadSg();
    if (!sgModule) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    if (!fs3.existsSync(ctx.filePath)) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const lang = getLang(ctx.filePath, sgModule);
    if (!lang) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    let stats;
    try {
      stats = fs3.statSync(ctx.filePath);
    } catch {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    if (stats.size > 1024 * 1024) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    let content;
    const contentFromFacts = ctx.facts.getFileFact(ctx.filePath, "file.content");
    if (contentFromFacts !== void 0 && contentFromFacts !== null) {
      content = contentFromFacts;
    } else {
      try {
        content = fs3.readFileSync(ctx.filePath, "utf-8");
      } catch {
        return { status: "skipped", diagnostics: [], semantic: "none" };
      }
    }
    let root;
    try {
      root = lang.parse(content);
    } catch {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    let rootNode;
    try {
      rootNode = root.root();
    } catch {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const runningAsLspSubstitute = astGrepLspEnabled && !astGrepLspPublished;
    if (runningAsLspSubstitute) {
      recordNapiFallbackCoverage(ctx.filePath);
      clearPendingAuxiliaryCoverage(ctx.filePath, "ast-grep", ctx.sessionId);
    }
    const outOfEditScope = [];
    const unevaluated = [];
    const diagnostics = evaluateAstGrepRules(ctx.filePath, rootNode, ctx.cwd, ctx.kind, {
      blockingOnly: runningAsLspSubstitute ? false : ctx.blockingOnly,
      projectRoot: ctx.projectRoot,
      rulePolicy: ctx.rulePolicy,
      // #4481: keyed off the per-edit pass, not the substitute floor
      // above, so a pre-existing blocker on an unchanged line never
      // STOPs the write in either role.
      modifiedRanges: ctx.blockingOnly ? ctx.modifiedRanges : void 0,
      outOfEditScope,
      unevaluated,
      log: (message) => ctx.log(message),
      content,
      sgModule
    });
    if (runningAsLspSubstitute) {
      const bySeverity = {};
      for (const d of diagnostics) {
        bySeverity[d.severity] = (bySeverity[d.severity] ?? 0) + 1;
      }
      logLatency({
        type: "phase",
        phase: "astgrep_napi_substitute_floor",
        filePath: ctx.filePath,
        durationMs: 0,
        metadata: {
          floor: "lsp-equivalent",
          ctxBlockingOnly: ctx.blockingOnly === true,
          diagnosticCount: diagnostics.length,
          bySeverity
        }
      });
    }
    return finishLaneRun({
      findings: diagnostics,
      check: unevaluated.length > 0 ? checkUnchecked(faultSkip("did-not-run")) : checkCompleted(),
      fields: {
        ...outOfEditScope.length > 0 && { outOfEditScope },
        ...coveredByServer && {
          coveredBy: { runnerId: "lsp", serverId: "ast-grep" }
        }
      }
    });
  }
};
var ast_grep_napi_default = astGrepNapiRunner;

// dist/clients/review-graph/format.js
import * as path4 from "node:path";
var MAX_SYMBOLS = 5;
function displayList(items, maxFiles, map) {
  return items.slice(0, maxFiles).map((item) => map ? map(item) : item);
}
function formatImpactCascade(result, maxFiles = 4) {
  if (result.changedSymbols.length === 0 && result.neighborFiles.length === 0 && result.riskFlags.length === 0) {
    return void 0;
  }
  const lines = ["\u{1F578}\uFE0F Impact cascade from edited file:"];
  if (result.changedSymbols.length > 0) {
    const shown = result.changedSymbols.slice(0, MAX_SYMBOLS);
    const suffix = result.changedSymbols.length > shown.length ? ` (+${result.changedSymbols.length - shown.length} more)` : "";
    lines.push(`Changed symbols: ${shown.join(", ")}${suffix}`);
  }
  if (result.directImporters.length > 0) {
    lines.push(`Direct importers: ${displayList(result.directImporters, maxFiles, (item) => path4.basename(item)).join(", ")}`);
  }
  if (result.directCallers.length > 0) {
    lines.push(`Direct callers: ${displayList(result.directCallers, maxFiles, (item) => path4.basename(item)).join(", ")}`);
  }
  if (result.neighborFiles.length > 0) {
    lines.push(`Check next: ${displayList(result.neighborFiles, maxFiles, (item) => path4.basename(item)).join(", ")}`);
  }
  if (result.riskFlags.length > 0) {
    lines.push(`Risk: ${result.riskFlags.join(", ")}`);
  }
  return lines.join("\n");
}

// dist/clients/review-graph/service.js
var CHANGED_SYMBOLS_PREFIX = "session.reviewGraph.changedSymbols:";
var ENTITY_SNAPSHOT_PREFIX = "session.reviewGraph.entitySnapshot:";
async function buildOrUpdateGraph2(cwd, changedFiles, facts, seqHint) {
  return buildOrUpdateGraph(cwd, changedFiles, facts, seqHint);
}
function computeImpactCascade2(graph, changedFile, cwd) {
  const moduleGraph = cwd ? buildModuleGraph(cwd) : null;
  return computeImpactCascade(graph, changedFile, moduleGraph);
}
function formatImpactCascade2(result, maxFiles) {
  return formatImpactCascade(result, maxFiles);
}
function computeTransitiveImpact2(graph, seedFile, options) {
  return computeTransitiveImpact(graph, seedFile, options);
}
function recordEntitySnapshotDiff(facts, filePath, nextSnapshot) {
  if (!isAbsoluteFilePath(filePath)) {
    recordDegradationOnce({
      kind: "review-graph-non-absolute-entity-path",
      subject: filePath,
      reason: "recordEntitySnapshotDiff requires an absolute filePath (refs #2477)"
    });
    return { added: [], removed: [], modified: [] };
  }
  const normalizedFilePath = normalizeMapKey(filePath);
  const snapshotKey = `${ENTITY_SNAPSHOT_PREFIX}${normalizedFilePath}`;
  const changedSymbolsKey = `${CHANGED_SYMBOLS_PREFIX}${normalizedFilePath}`;
  const stored = facts.getBoundedSessionFact(snapshotKey);
  if (stored === void 0 && facts.wasBoundedSessionFactEvicted(snapshotKey)) {
    facts.setBoundedSessionFact(snapshotKey, new Map(nextSnapshot));
    facts.setBoundedSessionFact(changedSymbolsKey, []);
    return { added: [], removed: [], modified: [] };
  }
  const prev = stored ?? /* @__PURE__ */ new Map();
  const added = [];
  const removed = [];
  const modified = [];
  for (const [key, value] of nextSnapshot.entries()) {
    if (!prev.has(key))
      added.push(key);
    else if (prev.get(key) !== value)
      modified.push(key);
  }
  for (const key of prev.keys()) {
    if (!nextSnapshot.has(key))
      removed.push(key);
  }
  const changedSymbols = [
    ...new Set([...added, ...modified, ...removed].map((key) => key.split(":")[1]).filter(Boolean))
  ];
  facts.setBoundedSessionFact(snapshotKey, new Map(nextSnapshot));
  facts.setBoundedSessionFact(changedSymbolsKey, changedSymbols);
  return { added, removed, modified };
}

// dist/clients/dispatch/fact-scheduler.js
function scheduleProviders(providers2) {
  if (providers2.length <= 1)
    return providers2.slice();
  const factToProvider = /* @__PURE__ */ new Map();
  for (const p of providers2) {
    for (const key of p.provides) {
      factToProvider.set(key, p);
    }
  }
  const inDegree = /* @__PURE__ */ new Map();
  const dependents = /* @__PURE__ */ new Map();
  for (const p of providers2) {
    if (!inDegree.has(p.id))
      inDegree.set(p.id, 0);
    if (!dependents.has(p.id))
      dependents.set(p.id, /* @__PURE__ */ new Set());
  }
  for (const p of providers2) {
    const seenDeps = /* @__PURE__ */ new Set();
    for (const req of p.requires) {
      const dep = factToProvider.get(req);
      if (dep && dep.id !== p.id && !seenDeps.has(dep.id)) {
        seenDeps.add(dep.id);
        inDegree.set(p.id, (inDegree.get(p.id) ?? 0) + 1);
        dependents.get(dep.id).add(p.id);
      }
    }
  }
  const idToProvider = new Map(providers2.map((p) => [p.id, p]));
  let wave = providers2.filter((p) => (inDegree.get(p.id) ?? 0) === 0).sort((a, b) => a.id.localeCompare(b.id));
  const result = [];
  while (wave.length > 0) {
    const nextWave = [];
    for (const p of wave) {
      result.push(p);
      for (const depId of dependents.get(p.id) ?? []) {
        const newDegree = (inDegree.get(depId) ?? 0) - 1;
        inDegree.set(depId, newDegree);
        if (newDegree === 0) {
          nextWave.push(idToProvider.get(depId));
        }
      }
    }
    nextWave.sort((a, b) => a.id.localeCompare(b.id));
    wave = nextWave;
  }
  if (result.length < providers2.length) {
    const cycleParticipants = providers2.filter((p) => !result.includes(p)).map((p) => p.id).sort((a, b) => a.localeCompare(b));
    throw new Error(`Cycle detected among FactProviders: ${cycleParticipants.join(", ")}`);
  }
  return result;
}

// dist/clients/dispatch/fact-runner.js
var providers = [];
function registerProvider(p) {
  providers.push(p);
}
function listProviders() {
  return providers;
}
async function runProviders(ctx) {
  const applicable = providers.filter((p) => p.appliesTo(ctx));
  const ordered = scheduleProviders(applicable);
  for (const provider of ordered) {
    const allPresent = provider.provides.every((key) => ctx.facts.hasFileFact(ctx.filePath, key));
    if (allPresent)
      continue;
    await provider.run(ctx, ctx.facts);
  }
}

// dist/clients/dispatch/facts/comment-facts.js
var commentFactProvider = {
  id: "fact.file.comments",
  provides: ["file.comments", "file.commentFactsCoverage"],
  requires: ["file.content"],
  coverage: "file.commentFactsCoverage",
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  async run(ctx, store) {
    await extractFactsFromTree(ctx, store, commentFactProvider.id, { "file.comments": [] }, (root) => {
      const comments = [];
      walk(root, (node) => {
        if (node.type === "comment") {
          comments.push({
            line: node.startPosition.row + 1,
            text: node.text
          });
        }
      });
      return { "file.comments": comments };
    }, "file.commentFactsCoverage");
  }
};

// dist/clients/dispatch/facts/file-content.js
import * as fs4 from "node:fs/promises";
var fileContentProvider = {
  id: "fact.file.content",
  provides: ["file.content"],
  requires: [],
  coverage: null,
  appliesTo(_ctx) {
    return true;
  },
  async run(ctx, store) {
    let content;
    try {
      content = await fs4.readFile(ctx.filePath, "utf-8");
    } catch {
      content = null;
    }
    store.setFileFact(ctx.filePath, "file.content", content);
  }
};

// dist/clients/dispatch/facts/try-catch-facts.js
function hasAssignmentExpression(node) {
  if (!node)
    return false;
  let found = false;
  walk(node, (n) => {
    if (n.type === "assignment_expression")
      found = true;
  });
  return found;
}
function isOnlyWhitespaceOrComments(text) {
  let stripped = text.replace(/\/\*[\s\S]*?\*\//g, "");
  stripped = stripped.replace(/\/\/[^\n]*/g, "");
  return stripped.trim().length === 0;
}
var DEFAULT_VALUE_PATTERN = /\breturn\s+(null|undefined|false|true|0|""|''|``|\[\]|\{\}|new\s+\w+\(\))/;
var STRUCTURED_ERROR_PATTERN = /\breturn\s+\{[^}]*(?:success\s*:\s*false|error\s*:)/;
var EXPLAINING_COMMENT_PATTERN = /(?:\/\/\s*\S.{3,}|\/\*\s*\S[\s\S]{3,}?\*\/)/;
var FS_PROBE_PATTERN = /\b(?:existsSync|statSync|lstatSync|readFileSync|accessSync)\b/;
var DB_PATTERN = /\b(?:query|execute|findOne|findMany|findById|insert|update|delete|select|prisma\.|knex\.|sequelize\.)/;
var NETWORK_PATTERN = /\b(?:fetch|axios|http\.|https\.|request\.|got\.|undici\.)/;
var FS_PATTERN = /\b(?:readFileSync?|writeFileSync?|appendFileSync?|readdirSync?|mkdirSync?|statSync?|unlinkSync?|existsSync|accessSync?|copyFileSync?|renameSync?)\b/;
var PROCESS_PATTERN = /\b(?:spawn|exec|execSync|spawnSync|child_process\.)\b/;
function detectBoundaryCategory(tryText) {
  if (DB_PATTERN.test(tryText))
    return "db";
  if (NETWORK_PATTERN.test(tryText))
    return "network";
  if (FS_PATTERN.test(tryText))
    return "fs";
  if (PROCESS_PATTERN.test(tryText))
    return "process";
  return "none";
}
function detectTryResolvesLocalValues(tryText) {
  const hasAwait = /\bawait\b/.test(tryText);
  const hasIO = DB_PATTERN.test(tryText) || NETWORK_PATTERN.test(tryText) || FS_PATTERN.test(tryText) || PROCESS_PATTERN.test(tryText);
  return !hasAwait && !hasIO;
}
var tryCatchFactProvider = {
  id: "tryCatchFacts",
  provides: ["file.tryCatchSummaries", "file.tryCatchFactsCoverage"],
  requires: ["file.content"],
  coverage: "file.tryCatchFactsCoverage",
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  async run(ctx, store) {
    await extractFactsFromTree(ctx, store, tryCatchFactProvider.id, { "file.tryCatchSummaries": [] }, (root) => {
      const summaries = [];
      walk(root, (node) => {
        if (node.type !== "try_statement")
          return;
        const tryBlock = firstChildOfType(node, "statement_block");
        const catchClause = firstChildOfType(node, "catch_clause");
        if (!tryBlock || !catchClause)
          return;
        const tryText = tryBlock.text;
        const tryResolvesLocalValues = detectTryResolvesLocalValues(tryText);
        const boundaryCategory = detectBoundaryCategory(tryText);
        const paramNode = firstChildOfType(catchClause, "identifier");
        const catchParam = paramNode ? paramNode.text : null;
        const catchBody = firstChildOfType(catchClause, "statement_block");
        const bodyText = catchBody ? catchBody.text.replace(/^\{/, "").replace(/\}$/, "").trim() : "";
        const isEmpty = isOnlyWhitespaceOrComments(bodyText);
        const hasRethrow = /\bthrow\b/.test(bodyText);
        const hasLogging = /\bconsole\.(log|warn|error)\b/.test(bodyText) || /\blogger\./.test(bodyText);
        const catchReturnsDefault = DEFAULT_VALUE_PATTERN.test(bodyText);
        const catchReturnsStructuredError = STRUCTURED_ERROR_PATTERN.test(bodyText);
        const isDocumentedLocalFallback = EXPLAINING_COMMENT_PATTERN.test(bodyText);
        const catchHasFallbackAssignment = hasAssignmentExpression(catchBody);
        const catchLogsOnly = hasLogging && !hasRethrow && !catchReturnsDefault && !catchReturnsStructuredError && !/\b(?:set|update|notify|emit|dispatch|resolve|reject)\b/.test(bodyText);
        const isFilesystemExistenceProbe = boundaryCategory === "fs" && FS_PROBE_PATTERN.test(tryText) && catchReturnsDefault;
        summaries.push({
          line: catchClause.startPosition.row + 1,
          column: catchClause.startPosition.column + 1,
          catchParam,
          bodyText,
          isEmpty,
          hasRethrow,
          hasLogging,
          catchLogsOnly,
          catchReturnsDefault,
          catchReturnsStructuredError,
          isDocumentedLocalFallback,
          catchHasFallbackAssignment,
          tryResolvesLocalValues,
          isFilesystemExistenceProbe,
          boundaryCategory
        });
      });
      return { "file.tryCatchSummaries": summaries };
    }, "file.tryCatchFactsCoverage");
  }
};

// dist/clients/dispatch/runners/actionlint.js
import path5 from "node:path";
var ACTIONLINT_ISSUE = {
  fields: {
    message: "nonempty",
    filepath: { optional: "string" },
    line: { optional: "number" },
    column: { optional: "number" },
    kind: { optional: "string" },
    snippet: { optional: "string" }
  }
};
function isGitHubWorkflowFile(filePath) {
  const normalized = toPosix(filePath);
  return /(^|\/)\.github\/workflows\/[^/]+\.ya?ml$/i.test(normalized);
}
function toDiagnostic(issue, filePath) {
  const line = issue.line && issue.line > 0 ? issue.line : 1;
  const column = issue.column && issue.column > 0 ? issue.column : 1;
  const rule = issue.kind || "actionlint";
  const message = issue.message;
  const idMessage = message.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 80);
  return {
    id: `actionlint-${rule}-${line}-${column}-${idMessage}`,
    message,
    filePath,
    line,
    column,
    severity: "error",
    semantic: "blocking",
    tool: "actionlint",
    rule,
    defectClass: "correctness",
    matchedText: issue.snippet ?? void 0
  };
}
function parseActionlintJson(raw, filePath, cwd, sink) {
  const trimmed = raw.trim();
  if (!trimmed)
    return null;
  const absTarget = path5.resolve(cwd, filePath);
  const isTarget = (issue) => !issue.filepath || pathsEqual(path5.resolve(cwd, issue.filepath), absTarget);
  const answer = (issues) => {
    const diagnostics = issues.flatMap((issue) => isTarget(issue) ? [toDiagnostic(issue, filePath)] : []);
    return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
  };
  const list = sink.json(trimmed, { list: ACTIONLINT_ISSUE });
  if (list)
    return answer(list);
  const single = sink.json(trimmed, ACTIONLINT_ISSUE);
  if (single)
    return answer([single]);
  const lines = trimmed.split(/\r?\n/).flatMap((line) => sink.json(line, ACTIONLINT_ISSUE) ?? []);
  return hasEntries(lines) ? answer(lines) : null;
}
var actionlintRunner = {
  id: "actionlint",
  appliesTo: ["yaml"],
  priority: PRIORITY.YAML_LINT + 1,
  skipTestFiles: false,
  when(ctx) {
    return isGitHubWorkflowFile(ctx.filePath);
  },
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "actionlint");
    let cmd = null;
    cmd = await resolveToolCommandWithInstallFallback(cwd, "actionlint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "actionlint" });
    const relativeFilePath = path5.relative(cwd, ctx.filePath) || ctx.filePath;
    const result = await safeSpawnAsync(cmd, ["-format", "{{json .}}", relativeFilePath], {
      cwd,
      timeout: 15e3
    });
    const parsed = parseToolRun("actionlint", {
      result,
      // EXIT TABLE (actionlint 1.7.7 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (raw, sink) => parseActionlintJson(raw, ctx.filePath, cwd, sink), { parseStreams: "stdout-else-stderr" });
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "actionlint",
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      report: parsed.report,
      classify: () => ({ status: "failed", semantic: "blocking" })
    });
  }
};
var actionlint_default = actionlintRunner;

// dist/clients/dispatch/runners/biome-check.js
import * as path6 from "node:path";
var BIOME_REPORT = {
  fields: {
    diagnostics: {
      list: {
        fields: {
          severity: "string",
          category: { optional: "string" },
          message: "string",
          location: {
            fields: {
              path: { optional: "string" },
              start: { fields: { line: "number", column: "number" } }
            }
          }
        }
      }
    }
  }
};
function normalizeBiomeSeverity(raw) {
  switch (raw) {
    case "error":
      return "error";
    case "info":
      return "info";
    case "hint":
      return "hint";
    case "warning":
      return "warning";
    case void 0:
    default:
      return "warning";
  }
}
function biomeRuleNameFromCategory(category) {
  if (!category?.startsWith("lint/"))
    return void 0;
  const parts = category.split("/");
  return parts[parts.length - 1] || void 0;
}
function parseBiomeJson(raw, filePath, cwd, sink, fixKindByRule) {
  const result = sink.json(raw, BIOME_REPORT);
  if (!result)
    return null;
  const autofix = getAutofixCapability("biome");
  const absTarget = path6.resolve(cwd, filePath);
  return result.diagnostics.flatMap((d) => {
    if (d.location.path && !pathsEqual(path6.resolve(cwd, d.location.path), absTarget)) {
      return [];
    }
    const category = d.category ?? void 0;
    const ruleName = biomeRuleNameFromCategory(category);
    const fixKind = ruleName ? fixKindByRule?.get(ruleName) : void 0;
    const isFixable = fixKind === "safe" || fixKind === "unsafe";
    return [
      {
        id: `biome:${category}:${d.location.start.line}`,
        message: d.message,
        filePath,
        line: d.location.start.line,
        column: d.location.start.column,
        severity: normalizeBiomeSeverity(d.severity),
        semantic: semanticFor(normalizeBiomeSeverity(d.severity)),
        tool: "biome",
        rule: category,
        fixable: isFixable,
        // Mirrors `biomeClient.fixFileAsync`'s own `lint --write` call
        // (no `--unsafe`, clients/biome-client.ts): the pipeline only
        // ever applies SAFE fixes, so only "safe" earns autoFixAvailable.
        autoFixAvailable: fixKind === "safe" && (autofix?.safePipelineAutofix ?? false),
        fixKind: isFixable && autofix?.fixKind !== "none" ? autofix?.fixKind : void 0
      }
    ];
  });
}
var biomeFixKindCache = /* @__PURE__ */ new Map();
var BIOME_FIX_KIND_PATTERN = /^-\s*Fix:\s*(safe|unsafe)\s*$/m;
var BIOME_NO_FIX_PATTERN = /^-\s*No fix available\.\s*$/m;
var EXPLAIN_CONCURRENCY = 4;
async function resolveBiomeFixKinds(cmd, cwd, categories) {
  const resolved = /* @__PURE__ */ new Map();
  const ruleNames = /* @__PURE__ */ new Set();
  for (const category of categories) {
    const ruleName = biomeRuleNameFromCategory(category);
    if (ruleName)
      ruleNames.add(ruleName);
  }
  const toResolve = [];
  for (const ruleName of ruleNames) {
    const cacheKey = `${cmd}::${ruleName}`;
    const cached = biomeFixKindCache.get(cacheKey);
    if (cached === void 0) {
      toResolve.push(ruleName);
    } else {
      resolved.set(ruleName, cached);
    }
  }
  await mapWithConcurrency(toResolve, EXPLAIN_CONCURRENCY, async (ruleName) => {
    const cacheKey = `${cmd}::${ruleName}`;
    const spawned = await safeSpawnAsync(cmd, ["explain", ruleName], {
      timeout: 1e4,
      cwd
    });
    if (spawned.error || spawned.status !== 0) {
      incrementDegradationCount({
        kind: "biome-explain-unavailable",
        subject: ruleName,
        reason: spawned.error ? `spawn failed: ${spawned.error}` : `explain exited ${spawned.status}`
      });
      resolved.set(ruleName, "none");
      return;
    }
    const stdout = spawned.stdout || "";
    const fixMatch = stdout.match(BIOME_FIX_KIND_PATTERN);
    if (fixMatch) {
      const kind = fixMatch[1] === "safe" ? "safe" : "unsafe";
      biomeFixKindCache.set(cacheKey, kind);
      resolved.set(ruleName, kind);
      return;
    }
    if (BIOME_NO_FIX_PATTERN.test(stdout)) {
      biomeFixKindCache.set(cacheKey, "none");
      resolved.set(ruleName, "none");
      return;
    }
    incrementDegradationCount({
      kind: "biome-explain-unavailable",
      subject: ruleName,
      reason: "explain output matched neither the Fix nor No-fix pattern"
    });
    resolved.set(ruleName, "none");
  });
  return resolved;
}
function biomePolicySkip(cwd, selected) {
  const policy = getJstsLintPolicyForCwd(cwd, selected);
  return !policy.hasBiomeConfig && policy.hasExplicitNonBiomeLinter ? "configured-non-biome-linter" : void 0;
}
var biomeCheckJsonRunner = {
  id: "biome-check-json",
  appliesTo: ["jsts"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  policySkip: (ctx) => biomePolicySkip(resolveToolCwd("runner", "biome", ctx.filePath, ctx).cwd, ctx.configuredLint?.tools),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "biome");
    const policySkip = biomePolicySkip(cwd, ctx.configuredLint?.tools);
    if (policySkip)
      return skipped(policySkip);
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "biome");
    if (!cmd) {
      return toolAbsentSkip(cwd, { id: "biome" });
    }
    const configArg = biomeConfigArgs(cwd);
    const checkResult = await safeSpawnAsync(cmd, [
      "lint",
      "--reporter=json",
      "--no-errors-on-unmatched",
      ...configArg,
      ctx.filePath
    ], { timeout: 3e4, cwd });
    if (checkResult.error) {
      return faultSkip("did-not-run");
    }
    let fixKindByRule;
    if (checkResult.status === 0 || checkResult.status === 1) {
      let categories = [];
      try {
        const preParsed = JSON.parse(checkResult.stdout || "{}");
        categories = (preParsed?.diagnostics || []).map((d) => d.category);
      } catch {
        categories = [];
      }
      fixKindByRule = await resolveBiomeFixKinds(cmd, cwd, categories);
    }
    let parseError;
    const read = readReport(checkResult.status === 0 || checkResult.status === 1 ? checkResult.stdout || "" : "", (out, sink) => {
      const parsed = parseBiomeJson(out, ctx.filePath, cwd, sink, fixKindByRule);
      if (parsed === null) {
        parseError = "no biome report: not JSON, no `diagnostics` array, or a diagnostic without its message or start position";
        return null;
      }
      return hasEntries(parsed) ? parsed : EMPTY_REPORT;
    });
    if (parseError) {
      const raw = checkResult.stdout || checkResult.stderr || "";
      recordParsedNothing({
        tool: "biome",
        status: checkResult.status ?? null,
        output: raw,
        parsedCount: 0,
        unreadable: true
      });
      const preview = raw.replace(/\s+/g, " ").slice(0, 160);
      const message = "Biome JSON parse failed: " + parseError + (preview ? " (output preview: " + preview + ")" : "");
      return faultResult({ kind: "parser_error", failureMessage: message }, {
        id: "biome:parse-error:1",
        message,
        filePath: ctx.filePath,
        line: 1,
        column: 1,
        tool: "biome"
      });
    }
    return finishParsedRun({
      tool: "biome",
      ctx,
      result: checkResult,
      diagnostics: read.diagnostics,
      // A report that failed to parse returned above, so the reading is the
      // owner's verdict on what biome printed (#5258, #6205): an empty
      // stdout at exit 0 is no report, as biome prints one on every run.
      report: read.report
    });
  }
};
var biome_check_default = biomeCheckJsonRunner;

// dist/clients/dispatch/runners/cpp-check.js
import * as fs5 from "node:fs";
import * as path7 from "node:path";
var compilerCheckers = {
  clang: createAvailabilityChecker("clang", ".exe"),
  gcc: createAvailabilityChecker("gcc", ".exe"),
  cc: createAvailabilityChecker("cc", ".exe"),
  "clang++": createAvailabilityChecker("clang++", ".exe"),
  "g++": createAvailabilityChecker("g++", ".exe"),
  "c++": createAvailabilityChecker("c++", ".exe"),
  cl: createAvailabilityChecker("cl", ".exe")
};
var C_SOURCE_EXTENSIONS = /* @__PURE__ */ new Set([".c"]);
var C_HEADER_EXTENSIONS = /* @__PURE__ */ new Set([".h"]);
var CPP_SOURCE_EXTENSIONS = /* @__PURE__ */ new Set([
  ".c++",
  ".cc",
  ".cp",
  ".cpp",
  ".cxx",
  ".c++m",
  ".cppm",
  ".cxxm",
  ".ixx",
  ".cu",
  ".hip",
  ".mm",
  ".clcpp"
]);
var CPP_HEADER_EXTENSIONS = /* @__PURE__ */ new Set([
  ".hh",
  ".hpp",
  ".hxx",
  ".inl",
  ".ipp",
  ".tpp",
  ".txx"
]);
function headerLooksLikeCpp(absPath) {
  try {
    const content = fs5.readFileSync(absPath, "utf-8");
    return /\b(namespace|template|class|constexpr|concept|using)\b|std::|\b(public|private|protected)\s*:/.test(content);
  } catch {
    return false;
  }
}
function getGccLikeCandidates(absPath) {
  const ext = path7.extname(absPath).toLowerCase();
  const cMode = C_SOURCE_EXTENSIONS.has(ext) || C_HEADER_EXTENSIONS.has(ext) && !headerLooksLikeCpp(absPath);
  const cppMode = CPP_SOURCE_EXTENSIONS.has(ext) || CPP_HEADER_EXTENSIONS.has(ext);
  if (cMode) {
    const cArgs = C_HEADER_EXTENSIONS.has(ext) ? ["-x", "c-header", "-fsyntax-only", absPath] : ["-x", "c", "-fsyntax-only", absPath];
    return [
      { key: "clang", args: cArgs },
      { key: "gcc", args: cArgs },
      { key: "cc", args: cArgs }
    ];
  }
  if (cppMode || ext) {
    return [
      { key: "clang++", args: ["-fsyntax-only", absPath] },
      { key: "g++", args: ["-fsyntax-only", absPath] },
      { key: "c++", args: ["-fsyntax-only", absPath] }
    ];
  }
  return [];
}
async function resolveCompiler(absPath, cwd) {
  const availabilityDeadlineAt = Date.now() + HOOK_WALL_BUDGET_MS.tool_result_edit;
  for (const candidate of getGccLikeCandidates(absPath)) {
    const checker = compilerCheckers[candidate.key];
    if (await checker.isAvailableAsync(cwd, availabilityDeadlineAt)) {
      const command = checker.getCommand(cwd) ?? candidate.key;
      return { command, args: candidate.args, flavor: "gcc" };
    }
  }
  const clChecker = compilerCheckers.cl;
  const clCmd = clChecker.getCommand(cwd);
  if (clCmd) {
    return {
      command: clCmd,
      args: ["/nologo", "/Zs", absPath],
      flavor: "msvc"
    };
  }
  const clProbe = await probeToolAsync("cl", [], {
    timeout: 5e3,
    deadlineAt: availabilityDeadlineAt
  });
  if (!clProbe.error && clProbe.status !== null) {
    return {
      command: "cl",
      args: ["/nologo", "/Zs", absPath],
      flavor: "msvc"
    };
  }
  return void 0;
}
function parseGccLikeOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path7.resolve(cwd, filePath);
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^(.*?):(\d+):(?:(\d+):)?\s*(fatal error|error|warning|note):\s+(.+)$/i);
    if (!match)
      continue;
    const [, sourcePath, lineStr, colStr, severityLabel, message] = match;
    if (!pathsEqual(path7.resolve(cwd, sourcePath.trim()), absTarget))
      continue;
    const severity = severityLabel.toLowerCase().includes("error") ? "error" : "warning";
    diagnostics.push({
      id: `cpp-check-${severityLabel}-${lineStr}-${colStr || "1"}`,
      message: message.trim(),
      filePath,
      line: Number.parseInt(lineStr, 10) || 1,
      column: Number.parseInt(colStr || "1", 10) || 1,
      severity,
      // This single-file syntax check has no compile database, include path,
      // or build flags. It can inform, but cannot prove a project blocker.
      semantic: "warning",
      tool: "cpp-check",
      rule: severityLabel.toLowerCase(),
      fixable: false
    });
  }
  return diagnostics;
}
function parseMsvcOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path7.resolve(cwd, filePath);
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^(.*)\((\d+)(?:,(\d+))?\):\s*(fatal error|error|warning)\s+([A-Z]+\d+):\s+(.+)$/i);
    if (!match)
      continue;
    const [, sourcePath, lineStr, colStr, severityLabel, rule, message] = match;
    if (!pathsEqual(path7.resolve(cwd, sourcePath.trim()), absTarget))
      continue;
    const severity = severityLabel.toLowerCase().includes("error") ? "error" : "warning";
    diagnostics.push({
      id: `cpp-check-${rule}-${lineStr}-${colStr || "1"}`,
      message: `[${rule}] ${message.trim()}`,
      filePath,
      line: Number.parseInt(lineStr, 10) || 1,
      column: Number.parseInt(colStr || "1", 10) || 1,
      severity,
      // MSVC is invoked with the same context-free single-file contract.
      semantic: "warning",
      tool: "cpp-check",
      rule,
      fixable: false
    });
  }
  return diagnostics;
}
var cppCheckRunner = {
  id: "cpp-check",
  appliesTo: ["cxx"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "cpp-check");
    const absPath = path7.resolve(cwd, ctx.filePath);
    const compiler = await resolveCompiler(absPath, cwd);
    if (!compiler) {
      return toolAbsentSkip(cwd);
    }
    const result = await safeSpawnAsync(compiler.command, compiler.args, {
      cwd,
      timeout: 3e4
    });
    const raw = `${result.stdout ?? ""}
${result.stderr ?? ""}`.trim();
    const parsed = parseToolRun("cpp-check", {
      result,
      output: raw,
      // EXIT TABLE (gcc/clang 13 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (output) => entriesOnly(compiler.flavor === "msvc" ? parseMsvcOutput(output, ctx.filePath, cwd) : parseGccLikeOutput(output, ctx.filePath, cwd)));
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "cpp-check",
      // #5258 known-good form: a compiler: exit 0 is "it compiled"; warnings and notes at exit 0 are free-form.
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      classify: (diagnostics) => ({
        status: diagnostics.some((d) => d.severity === "error") ? "failed" : "succeeded",
        semantic: "warning"
      })
    });
  }
};
var cpp_check_default = cppCheckRunner;

// dist/clients/dispatch/runners/credo.js
import * as path9 from "node:path";

// dist/clients/dispatch/runners/utils/ignore-anchor.js
import * as fs6 from "node:fs";
import * as path8 from "node:path";
function escapeGlobLiteral(literal) {
  return literal.replace(/[\\*?[\]{}]/g, "\\$&");
}
function globRoot(root) {
  const slashed = toPosix(root);
  const trimmed = slashed.length > 1 ? slashed.replace(/\/+$/, "") : slashed;
  return escapeGlobLiteral(trimmed);
}
function isAbsolutePattern(pattern) {
  return pattern.startsWith("/") || /^[A-Za-z]:[\\/]/.test(pattern);
}
function tailIsBounded(tail, dialect) {
  if (dialect === "fnmatch")
    return /^[^*?[\\/]/.test(tail);
  if (tail === "")
    return false;
  if (!tail.includes("/") && !tail.includes("**"))
    return true;
  const head = (tail.split("/")[0] ?? "").replace(/\[[^\]]*\]|\{[^{}]*\}/g, "");
  return !/[{}\\]/.test(head) && /[^*?]/.test(head);
}
function anchorIgnorePattern(pattern, root, dialect) {
  let rest = pattern;
  if (dialect === "java-glob") {
    if (rest.startsWith("glob:"))
      rest = rest.slice("glob:".length);
    else if (/^[A-Za-z][A-Za-z0-9+.-]+:/.test(rest))
      return null;
  }
  if (rest.length === 0)
    return null;
  if (isAbsolutePattern(rest))
    return [rest];
  const anchor = globRoot(root);
  if (dialect === "java-glob") {
    if (rest.startsWith("**/")) {
      const tail = rest.slice(3);
      if (!tailIsBounded(tail, dialect))
        return null;
      return [`${anchor}/${tail}`, `${anchor}/**/${tail}`];
    }
    return /^[A-Za-z0-9_.-]/.test(rest) ? [rest] : null;
  }
  if (rest.startsWith("*")) {
    const lead = /^\*+\/(.*)$/.exec(rest);
    const tail = lead ? lead[1] ?? "" : rest.replace(/^\*+/, "");
    if (!tailIsBounded(tail, dialect))
      return null;
    if (lead)
      return [`${anchor}/${tail}`, `${anchor}/*/${tail}`];
    return [`${anchor}/${rest}`];
  }
  return null;
}
function anchorIgnorePatterns(patterns, root, dialect) {
  const out = [];
  for (const pattern of patterns) {
    const anchored = anchorIgnorePattern(pattern, root, dialect);
    if (anchored === null)
      return { unrecognized: pattern };
    for (const entry of anchored)
      if (!out.includes(entry))
        out.push(entry);
  }
  return { patterns: out };
}
function pathExists(entry) {
  return fs6.existsSync(entry);
}
function readConfigText(tool, file) {
  try {
    return { kind: "read", text: fs6.readFileSync(file, "utf8") };
  } catch (err) {
    return {
      kind: "unapplied",
      reason: `its ${tool} config is unreadable (${err.code ?? "read failed"})`
    };
  }
}
async function withOverlayFile(tool, fileName, text, use) {
  const dir = fs6.mkdtempSync(path8.join(scannerReportParentDir(), `pi-lens-${tool}-anchor-`));
  try {
    const tmpFile = path8.join(dir, fileName);
    fs6.writeFileSync(tmpFile, text);
    return await use(tmpFile);
  } finally {
    fs6.rmSync(dir, { recursive: true, force: true });
  }
}
function markUnanchored(tool, reason, result) {
  incrementDegradationCount({
    kind: "runner-ignore-unanchored",
    subject: tool,
    reason: `${tool} ran on the project's own config: ${reason}`
  });
  if (result.status === "succeeded" && result.diagnostics.length === 0) {
    return withVerdictFields(result, { inconclusive: true });
  }
  return result;
}

// dist/clients/dispatch/runners/credo.js
var CREDO_PROBE_BUDGET_MS = 1e4;
var probeCredo = createCwdCachedProbe((cwd) => safeSpawnAsync("mix", ["credo", "--version"], {
  timeout: CREDO_PROBE_BUDGET_MS,
  cwd
}), { tool: "credo", budgetMs: CREDO_PROBE_BUDGET_MS });
var CREDO_REPORT = {
  fields: {
    issues: {
      list: {
        fields: {
          check: "string",
          message: "string",
          line_no: { nullable: "number" },
          priority: "number",
          filename: { optional: "string" },
          column: { optional: "number" }
        }
      }
    }
  }
};
function parseCredoJson(raw, fallbackPath, cwd, sink) {
  const output = sink.json(raw, CREDO_REPORT);
  if (!output)
    return null;
  const diagnostics = output.issues.map((issue) => ({
    id: `credo:${issue.check}:${issue.line_no ?? 1}`,
    message: `[${issue.check}] ${issue.message}`,
    filePath: issue.filename && issue.filename.trim() ? path9.isAbsolute(issue.filename) ? issue.filename : path9.resolve(cwd, issue.filename) : fallbackPath,
    line: issue.line_no ?? 1,
    column: issue.column ?? 1,
    severity: issue.priority <= 10 ? "error" : "warning",
    semantic: issue.priority <= 10 ? "blocking" : "warning",
    tool: "credo",
    rule: issue.check,
    fixable: false
  }));
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var CREDO_ANCHOR_OVERLAY = `refuse = fn why -> raise "pi-lens-ignore-unanchored: #{why}" end

try do
  root = System.get_env("PI_LENS_ANCHOR_ROOT") || refuse.("no project root")
  target = System.get_env("PI_LENS_ANCHOR_TARGET") || refuse.("no target file")
  prefix = String.trim_trailing(root, "/") <> "/"

  if not String.starts_with?(target, prefix),
    do: refuse.("the file is outside the project root")

  rel = "/" <> binary_part(target, byte_size(prefix), byte_size(target) - byte_size(prefix))
  overlay = Path.expand(__ENV__.file)

  inner =
    exec
    |> Credo.Execution.get_config_files()
    |> Enum.reject(fn {origin, file, _} -> origin == :file and Path.expand(file) == overlay end)
    |> Enum.reduce(Credo.Execution.build([]), &Credo.Execution.append_config_file(&2, &1))

  dir = Credo.CLI.Filename.remove_line_no_and_column(exec.cli_options.path)
  name = exec.cli_options.switches[:config_name]

  config =
    case Credo.ConfigFile.read_or_default(inner, dir, name) do
      {:ok, config} -> config
      {:error, _} -> refuse.("the project's credo config did not load")
    end

  neutral = "/pi-lens-anchor/pi-lens-root" <> rel

  decide = fn regex ->
    here = Regex.match?(regex, target)

    cond do
      Regex.match?(regex, neutral) == here -> here
      here and Regex.match?(regex, prefix) -> false
      true -> refuse.("a files.excluded regex reads the project's own path")
    end
  end

  anchor_excluded = fn listed ->
    {regexes, others} = Enum.split_with(List.wrap(listed), &match?(%Regex{}, &1))
    if Enum.any?(Enum.map(regexes, decide)), do: others ++ [target], else: others
  end

  excluded = anchor_excluded.(config.files.excluded)

  fix_params = fn params ->
    if Keyword.keyword?(params) do
      Enum.map(params, fn
        {key, files} when key in [:files, :__files__] and (is_map(files) or is_list(files)) ->
          case files[:excluded] do
            nil ->
              {key, files}

            listed ->
              kept = anchor_excluded.(listed)

              {key,
               if(is_map(files),
                 do: Map.put(files, :excluded, kept),
                 else: Keyword.put(files, :excluded, kept)
               )}
          end

        other ->
          other
      end)
    else
      params
    end
  end

  fix_check = fn
    {check, params} when is_list(params) -> {check, fix_params.(params)}
    other -> other
  end

  checks =
    case config.checks do
      %{} = grouped ->
        Map.new(grouped, fn
          {group, list} when is_list(list) -> {group, Enum.map(list, fix_check)}
          other -> other
        end)

      list when is_list(list) ->
        Enum.map(list, fix_check)

      other ->
        other
    end

  %{
    configs: [
      %{
        name: name || "default",
        files: %{included: config.files.included, excluded: excluded},
        checks: checks,
        color: config.color,
        parse_timeout: config.parse_timeout,
        plugins: config.plugins,
        requires: config.requires,
        strict: config.strict
      }
    ]
  }
rescue
  error ->
    reason = String.replace_prefix(Exception.message(error), "pi-lens-ignore-unanchored: ", "")
    refuse.(reason)
end`;
var CREDO_UNANCHORED_REFUSAL = /^warning: Execution halted during [^\n]*%RuntimeError\{message: "pi-lens-ignore-unanchored: ((?:[^"\\\n]|\\.)*)"/m;
var credoRunner = {
  id: "credo",
  appliesTo: ["elixir"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  // mix never walks up, so the seam answers for `cwd` alone.
  requiresConfig: (cwd) => hasToolConfig("mix", cwd),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "credo");
    if (!credoRunner.requiresConfig?.(cwd)) {
      return skipped("not-configured");
    }
    if (!await probeCredo(cwd)) {
      return toolAbsentSkip(cwd, { checker: probeCredo });
    }
    const absPath = path9.resolve(cwd, ctx.filePath);
    const spawnCredo = (config, env) => safeSpawnAsync("mix", ["credo", "--format", "json", "--strict", ...config, absPath], { timeout: 3e4, cwd, ...env ? { env } : {} });
    const anchoredRun = await withOverlayFile("credo", "anchor.exs", CREDO_ANCHOR_OVERLAY, (file) => spawnCredo(["--config-file", file], {
      PI_LENS_ANCHOR_ROOT: cwd,
      PI_LENS_ANCHOR_TARGET: absPath
    }));
    const refusal = CREDO_UNANCHORED_REFUSAL.exec(anchoredRun.stderr ?? "");
    const result = refusal ? await spawnCredo([]) : anchoredRun;
    const finish = (verdict) => refusal ? markUnanchored("credo", refusal[1] ?? "no reason given", verdict) : verdict;
    const parsed = parseToolRun("credo", {
      result,
      // EXIT TABLE (Credo 1.7 measured fixture): the nonzero status is a
      // category bitmask. Stock categories set bits 1, 2, 4, 8 and 16, so a
      // stock run exits 1..31; 32..127 come only from custom checks.
      // Admitted statuses (the full bitmask): 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127; rejected statuses: 128+.
      exitCodes: {
        ran: [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26,
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          46,
          47,
          48,
          49,
          50,
          51,
          52,
          53,
          54,
          55,
          56,
          57,
          58,
          59,
          60,
          61,
          62,
          63,
          64,
          65,
          66,
          67,
          68,
          69,
          70,
          71,
          72,
          73,
          74,
          75,
          76,
          77,
          78,
          79,
          80,
          81,
          82,
          83,
          84,
          85,
          86,
          87,
          88,
          89,
          90,
          91,
          92,
          93,
          94,
          95,
          96,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          123,
          124,
          125,
          126,
          127
        ]
      }
    }, (raw, sink) => parseCredoJson(raw, ctx.filePath, cwd, sink), { parseStreams: "stdout-else-stderr" });
    if (parsed.skipped)
      return parsed.skipped;
    return finish(finishParsedRun({
      tool: "credo",
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      report: parsed.report
    }));
  }
};
var credo_default = credoRunner;

// dist/clients/dispatch/runners/cue-vet.js
import * as fs7 from "node:fs";
import * as path10 from "node:path";
function parseCueVetOutput(raw) {
  const errors = [];
  let current = null;
  for (const rawLine of raw.split(/\r?\n/)) {
    if (!rawLine.trim())
      continue;
    if (/^\s/.test(rawLine)) {
      if (current) {
        const loc = rawLine.trim().match(/^(.+):(\d+):(\d+)$/);
        if (loc) {
          current.locations.push({
            file: loc[1],
            line: Number.parseInt(loc[2], 10),
            column: Number.parseInt(loc[3], 10)
          });
        }
      }
      continue;
    }
    if (current)
      errors.push(current);
    current = { message: rawLine.replace(/:\s*$/, "").trim(), locations: [] };
  }
  if (current)
    errors.push(current);
  return errors;
}
function directoryScopeUnavailable(raw) {
  return /build constraints exclude all CUE files/.test(raw) || // The trailing location cue reports (`in "."` vs `in "two-packages"`)
  // depends on how it resolves the vet cwd, not on the shape of the
  // failure — verified both forms against the real binary — so only the
  // structural "found packages X and Y" part is matched.
  /found packages ".+"\s*\(.+\)\s+and\s+".+"\s*\(.+\)\s+in\s+".*"/.test(raw);
}
function hasPackageClause(content) {
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("@"))
      continue;
    return /^package\s+[A-Za-z_]\w*\b/.test(trimmed);
  }
  return false;
}
function locationMatchesFile(location, absTarget, vetCwd) {
  return pathsEqual(path10.resolve(vetCwd, location.file), absTarget);
}
function toDiagnostic2(id, message, fileName, line, column) {
  return {
    id,
    message: message || "cue vet reported an error",
    filePath: fileName,
    line,
    column,
    severity: "error",
    semantic: "blocking",
    tool: "cue-vet",
    rule: "vet",
    fixable: false
  };
}
function filterToTouchedFile(errors, fileName, vetCwd) {
  if (errors.length === 0)
    return void 0;
  const absTarget = path10.resolve(vetCwd, fileName);
  const withLocation = errors.filter((error) => error.locations.length > 0);
  const unattributable = errors.filter((error) => error.locations.length === 0);
  if (withLocation.length === 0)
    return void 0;
  const diagnostics = [];
  for (const error of withLocation) {
    const match = error.locations.find((location) => locationMatchesFile(location, absTarget, vetCwd));
    if (!match)
      continue;
    diagnostics.push(toDiagnostic2(`cue-vet-${diagnostics.length + 1}-${match.line}`, error.message, fileName, match.line, match.column));
  }
  for (const error of unattributable) {
    diagnostics.push(toDiagnostic2(`cue-vet-unattributed-${diagnostics.length + 1}`, error.message, fileName, 1, 1));
  }
  return diagnostics;
}
var cueVetRunner = {
  id: "cue-vet",
  appliesTo: ["cue"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  timeoutMs: 3e4,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "cue-vet");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "cue");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "cue" });
    const absPath = path10.resolve(cwd, ctx.filePath);
    const fileDir = path10.dirname(absPath);
    const fileName = path10.basename(absPath);
    const singleFileArgs = ["vet", "-c=false", `./${fileName}`];
    let touchedContent = null;
    try {
      touchedContent = fs7.readFileSync(absPath, "utf8");
    } catch {
      touchedContent = null;
    }
    const touchedIsPackageLess = touchedContent !== null && !hasPackageClause(touchedContent);
    let result;
    if (touchedIsPackageLess) {
      result = await safeSpawnAsync(cmd, [...singleFileArgs], {
        cwd: fileDir,
        timeout: 3e4
      });
    } else {
      result = await safeSpawnAsync(cmd, ["vet", "-c=false", "."], {
        cwd: fileDir,
        timeout: 3e4
      });
      if (!spawnFailedWithNoOutput(result, `${result.stdout}${result.stderr}`) && result.status !== 0 && directoryScopeUnavailable(`${result.stdout || ""}${result.stderr || ""}`)) {
        result = await safeSpawnAsync(cmd, [...singleFileArgs], {
          cwd: fileDir,
          timeout: 3e4
        });
      }
    }
    if (spawnFailedWithNoOutput(result, `${result.stdout}${result.stderr}`)) {
      return faultSkip("did-not-run");
    }
    if (result.status === 0) {
      const read = readReport(`${result.stdout ?? ""}${result.stderr ?? ""}`, () => null, { silentWhenClean: true });
      return finishParsedRun({
        tool: "cue-vet",
        ctx,
        result,
        diagnostics: [],
        report: read.report
      });
    }
    const raw = `${result.stdout || ""}
${result.stderr || ""}`.trim();
    const errors = parseCueVetOutput(raw);
    const filtered = filterToTouchedFile(errors, fileName, fileDir);
    const cutShort = faultIfCutShort(result, filtered ?? []);
    if (cutShort)
      return cutShort;
    if (filtered === void 0) {
      const message = raw.slice(0, 300) || "cue vet exited non-zero";
      return faultResult({ kind: "unconfirmed_output", failureMessage: message }, {
        id: "cue-vet-unparsed",
        message,
        filePath: ctx.filePath,
        line: 1,
        column: 1,
        tool: "cue-vet",
        rule: "vet",
        fixable: false
      });
    }
    if (!hasEntries(filtered)) {
      return cleanResult();
    }
    return findingsResult(filtered, { status: "failed", semantic: "blocking" });
  }
};
var cue_vet_default = cueVetRunner;

// dist/clients/dispatch/runners/dart-analyze.js
import * as path11 from "node:path";
var dart = createAvailabilityChecker("dart", ".exe");
var flutter = createAvailabilityChecker("flutter", ".bat");
var DART_FIXABLE_RULES = /* @__PURE__ */ new Set([
  // const / final canonicalization
  "prefer_const_constructors",
  "prefer_const_constructors_in_immutables",
  "prefer_const_declarations",
  "prefer_const_literals_to_create_immutables",
  "prefer_final_fields",
  "prefer_final_in_for_each",
  "prefer_final_locals",
  "prefer_final_parameters",
  "unnecessary_const",
  "unnecessary_final",
  "unnecessary_new",
  // null-aware / null safety modernization
  "avoid_init_to_null",
  "avoid_null_checks_in_equality_operators",
  "avoid_returning_null_for_void",
  "null_closures",
  "prefer_if_null_operators",
  "prefer_null_aware_operators",
  "unnecessary_null_aware_assignments",
  "unnecessary_null_in_if_null_operators",
  // string / quoting / interpolation
  "prefer_adjacent_string_concatenation",
  "prefer_interpolation_to_compose_strings",
  "prefer_single_quotes",
  "unnecessary_brace_in_string_interps",
  "unnecessary_string_escapes",
  "unnecessary_string_interpolations",
  "use_raw_strings",
  "use_string_buffers",
  // collection literals / spread / where
  "prefer_collection_literals",
  "prefer_contains",
  "prefer_for_elements_to_map_fromiterable",
  "prefer_inlined_adds",
  "prefer_int_literals",
  "prefer_iterable_whereType",
  "prefer_is_empty",
  "prefer_is_not_empty",
  "prefer_is_not_operator",
  "prefer_spread_collections",
  "use_collection_literals_when_possible",
  // types / generics / function syntax
  "omit_local_variable_types",
  "prefer_expression_function_bodies",
  "prefer_function_declarations_over_variables",
  "prefer_generic_function_type_aliases",
  "prefer_typing_uninitialized_variables",
  "prefer_void_to_null",
  "type_init_formals",
  "use_function_type_syntax_for_parameters",
  // redundancy / cleanup
  "avoid_redundant_argument_values",
  "avoid_unused_constructor_parameters",
  "empty_catches",
  "empty_constructor_bodies",
  "unnecessary_lambdas",
  "unnecessary_overrides",
  "unnecessary_parenthesis",
  "unnecessary_this",
  // imports / sorting / formatting
  "combinators_ordering",
  "directives_ordering",
  "prefer_relative_imports",
  "sort_child_properties_last",
  "slash_for_doc_comments",
  // flutter-specific deterministic rewrites
  "sized_box_for_whitespace",
  "use_decorated_box",
  "use_full_hex_values_for_flutter_colors",
  "use_key_in_widget_constructors",
  "use_named_constants",
  "use_super_parameters",
  // misc
  "prefer_conditional_assignment",
  "prefer_equal_for_default_values",
  "prefer_initializing_formals",
  "avoid_void_async",
  "unawaited_futures",
  "use_rethrow_when_possible"
]);
function parseDartMachineOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path11.resolve(cwd, filePath);
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim())
      continue;
    const parts = line.split("|");
    if (parts.length < 8)
      continue;
    const [severityStr, , code, file, lineStr, colStr, , ...messageParts] = parts;
    const message = messageParts.join("|").trim();
    const lineNum = parseInt(lineStr, 10);
    const colNum = parseInt(colStr, 10);
    if (!pathsEqual(path11.resolve(cwd, file?.trim() ?? ""), absTarget))
      continue;
    const severity = severityStr?.trim().toLowerCase() === "error" ? "error" : "warning";
    const ruleId = code?.trim() ?? "dart";
    const fixable = DART_FIXABLE_RULES.has(ruleId);
    diagnostics.push({
      id: `dart-${ruleId}-${lineNum}-${colNum}`,
      message: `[${ruleId}] ${message}`,
      filePath,
      line: lineNum || 1,
      column: colNum || 1,
      severity,
      semantic: semanticFor(severity),
      tool: "dart",
      rule: ruleId,
      defectClass: "style",
      fixable,
      fixSuggestion: fixable ? "Run `dart fix --apply` to apply the deterministic auto-correction for this rule." : void 0
    });
  }
  return diagnostics;
}
var dartAnalyzeRunner = {
  id: "dart-analyze",
  appliesTo: ["dart"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "dart-analyze");
    const absPath = path11.resolve(cwd, ctx.filePath);
    const availabilityDeadlineAt = Date.now() + HOOK_WALL_BUDGET_MS.tool_result_edit;
    const dartAvailable = await dart.isAvailableAsync(cwd, availabilityDeadlineAt);
    const flutterAvailable = !dartAvailable && await flutter.isAvailableAsync(cwd, availabilityDeadlineAt);
    if (!dartAvailable && !flutterAvailable) {
      return toolAbsentSkip(cwd, { checker: dart });
    }
    const cmd = dartAvailable ? dart.getCommand(cwd) : flutter.getCommand(cwd);
    const args = dartAvailable ? ["analyze", "--format=machine", absPath] : ["analyze", "--machine", absPath];
    const result = await safeSpawnAsync(cmd, args, { cwd, timeout: 3e4 });
    const raw = (result.stderr || "") + (result.stdout || "");
    const parsed = parseToolRun("dart-analyze", {
      result,
      output: raw,
      // EXIT TABLE (Dart 3.13 measured fixture, tests/fixtures/runner-output/
      // dart-analyze): 0 clean; 1 infos; 2 warnings; 3 errors; other nonzero
      // rejected. The 3.5 table stopped at 2, so a file with a compile error
      // read as a rejected invocation and its findings were dropped.
      exitCodes: { ran: [1, 2, 3] }
    }, (out) => entriesOnly(parseDartMachineOutput(out, ctx.filePath, cwd)));
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "dart-analyze",
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      // #5258 known-good form: dart's exit status is its severity verdict (0
      // none, 1 infos, 2 warnings, 3 errors); a clean run's stderr banner is
      // free-form (pinned by secondary-language-runners.test.ts).
      statusIsVerdict: true
    });
  }
};
var dart_analyze_default = dartAnalyzeRunner;

// dist/clients/dispatch/runners/detekt.js
import * as path12 from "node:path";
var DETEKT_FIXABLE_RULES = /* @__PURE__ */ new Set([
  // formatting (ktlint wrapper) — every rule supports autocorrect
  "AnnotationOnSeparateLine",
  "AnnotationSpacing",
  "ArgumentListWrapping",
  "BlockCommentInitialStarAlignment",
  "ChainWrapping",
  "CommentSpacing",
  "CommentWrapping",
  "EnumEntryNameCase",
  "Filename",
  "FinalNewline",
  "ImportOrdering",
  "Indentation",
  "MaximumLineLength",
  "ModifierListSpacing",
  "ModifierOrdering",
  "MultiLineIfElse",
  "NoBlankLineBeforeRbrace",
  "NoBlankLinesInChainedMethodCalls",
  "NoConsecutiveBlankLines",
  "NoEmptyClassBody",
  "NoEmptyFirstLineInMethodBlock",
  "NoLineBreakAfterElse",
  "NoLineBreakBeforeAssignment",
  "NoMultipleSpaces",
  "NoSemicolons",
  "NoTrailingSpaces",
  "NoUnitReturn",
  "NoUnusedImports",
  "NoWildcardImports",
  "PackageName",
  "ParameterListWrapping",
  "SpacingAroundAngleBrackets",
  "SpacingAroundColon",
  "SpacingAroundComma",
  "SpacingAroundCurly",
  "SpacingAroundDot",
  "SpacingAroundDoubleColon",
  "SpacingAroundKeyword",
  "SpacingAroundOperators",
  "SpacingAroundParens",
  "SpacingAroundRangeOperator",
  "SpacingAroundUnaryOperator",
  "SpacingBetweenDeclarationsWithAnnotations",
  "SpacingBetweenDeclarationsWithComments",
  "StringTemplate",
  "TrailingCommaOnCallSite",
  "TrailingCommaOnDeclarationSite",
  "TypeArgumentListSpacing",
  "TypeParameterListSpacing",
  "UnnecessaryParenthesesBeforeTrailingLambda",
  "Wrapping",
  // style / comments — these implement autoCorrect in their detekt rule classes
  "OptionalUnit",
  "OptionalAbstractKeyword",
  "ProtectedMemberInFinalClass",
  "UnnecessaryParentheses",
  "UnusedImports",
  "UnusedPrivateClass",
  "RedundantVisibilityModifierRule"
]);
function parseDetektOutput(raw, filePath, cwd) {
  const diagnostics = [];
  if (!raw.trim())
    return null;
  let located = 0;
  const pattern = /^(.+?):(\d+):(\d+): (?:(error|warning): )?(.+?)(?:\s+\[([^\]]+)\])?$/gm;
  const absTarget = path12.resolve(cwd, filePath);
  for (const match of raw.matchAll(pattern)) {
    const [, file, lineStr, colStr, level, message, rule] = match;
    located += 1;
    if (!pathsEqual(path12.resolve(cwd, file.trim()), absTarget)) {
      continue;
    }
    const severity = level === "error" ? "error" : "warning";
    const lineNum = Number.parseInt(lineStr, 10);
    const colNum = Number.parseInt(colStr, 10);
    const ruleId = rule ?? "detekt";
    const fixable = rule ? DETEKT_FIXABLE_RULES.has(rule) : false;
    diagnostics.push({
      id: `detekt-${ruleId}-${lineNum}-${colNum}`,
      message: rule ? `[${rule}] ${message}` : message,
      filePath,
      line: lineNum,
      column: colNum,
      severity,
      semantic: semanticFor(severity),
      tool: "detekt",
      rule: ruleId,
      defectClass: "style",
      fixable,
      fixSuggestion: fixable ? "Run `detekt --auto-correct` to apply the deterministic auto-correction for this rule." : void 0
    });
  }
  if (located === 0)
    return null;
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var DETEKT_NON_RULESET_KEYS = /* @__PURE__ */ new Set([
  "build",
  "config",
  "processors",
  "console-reports",
  "output-reports"
]);
var DETEKT_PATH_FILTER_KEYS = ["excludes", "includes"];
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
}
function anchorDetektConfig(text, root) {
  if (text.trim() === "")
    return { kind: "unchanged" };
  let tree;
  try {
    tree = js_yaml_default.load(text);
  } catch (err) {
    return {
      kind: "unapplied",
      reason: `its detekt config is not readable YAML (${err instanceof Error ? err.message.split("\n")[0] : "load failed"})`
    };
  }
  if (tree === null || tree === void 0)
    return { kind: "unchanged" };
  if (!isPlainObject(tree)) {
    return {
      kind: "unapplied",
      reason: "its detekt config is not a map of rule sets"
    };
  }
  const overlay = /* @__PURE__ */ Object.create(null);
  let refused;
  const rewrite = (holder, place) => {
    for (const key of DETEKT_PATH_FILTER_KEYS) {
      const value = holder[key];
      if (value === void 0 || value === null)
        continue;
      let entries;
      if (typeof value === "string") {
        if (/[{}]/.test(value)) {
          refused = `an ${key} string holds braces: ${value}`;
          return;
        }
        entries = value.split(",").flatMap((entry) => {
          const trimmed = entry.trim();
          return trimmed.length > 0 ? [trimmed] : [];
        });
      } else if (Array.isArray(value) && value.every((entry) => typeof entry === "string")) {
        entries = value;
      } else {
        refused = `an ${key} value is not a glob list`;
        return;
      }
      const anchored = anchorIgnorePatterns(entries, root, "java-glob");
      if ("unrecognized" in anchored) {
        refused = `${key} entry ${JSON.stringify(anchored.unrecognized)} is not a form it can anchor`;
        return;
      }
      if (anchored.patterns.length !== entries.length || anchored.patterns.some((entry, index) => entry !== entries[index])) {
        place()[key] = anchored.patterns;
      }
    }
  };
  for (const [name, ruleset] of Object.entries(tree)) {
    if (DETEKT_NON_RULESET_KEYS.has(name) || !isPlainObject(ruleset))
      continue;
    const rulesetPlace = () => overlay[name] ??= /* @__PURE__ */ Object.create(null);
    rewrite(ruleset, rulesetPlace);
    for (const [ruleName, rule] of Object.entries(ruleset)) {
      if (refused)
        break;
      if (isPlainObject(rule)) {
        rewrite(rule, () => {
          const set = rulesetPlace();
          return set[ruleName] ??= /* @__PURE__ */ Object.create(null);
        });
      }
    }
    if (refused)
      break;
  }
  if (refused) {
    return { kind: "unapplied", reason: `its detekt config: ${refused}` };
  }
  if (Object.keys(overlay).length === 0)
    return { kind: "unchanged" };
  return {
    kind: "rewritten",
    text: js_yaml_default.dump(overlay, { lineWidth: -1, noRefs: true })
  };
}
var detektRunner = {
  id: "detekt",
  appliesTo: ["kotlin"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  timeoutMs: 9e4,
  skipTestFiles: false,
  requiresConfig: (cwd) => hasToolConfig("detekt", cwd),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "detekt");
    const configPath = findToolConfig("detekt", cwd)?.file;
    if (!configPath) {
      return skipped("not-configured");
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "detekt");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "detekt" });
    const absPath = path12.resolve(cwd, ctx.filePath);
    const read = readConfigText("detekt", configPath);
    const anchored = read.kind === "read" ? anchorDetektConfig(read.text, cwd) : read;
    const finish = (verdict2) => anchored.kind === "unapplied" ? markUnanchored("detekt", anchored.reason, verdict2) : verdict2;
    const spawnDetekt = (config) => safeSpawnAsync(cmd, ["--input", absPath, "--config", config], {
      cwd,
      timeout: 6e4
    });
    const result = anchored.kind === "rewritten" ? await withOverlayFile("detekt", "detekt.yml", anchored.text, (file) => spawnDetekt(`${configPath},${file}`)) : await spawnDetekt(configPath);
    const raw = `${result.stdout ?? ""}${result.stderr ?? ""}`;
    const run = parseToolRun("detekt", {
      result,
      output: raw,
      // EXIT TABLE (detekt 1.23.8 captured fixtures): 0 clean; 2 findings on stdout with empty stderr.
      // Exit 1 is a tool error with NO findings (captured broken-config run: an invalid detekt.yml
      // prints InvalidConfigurationError on stderr), and also can follow printed findings (captured
      // findings-then-exit1 run: a non-numeric build.weights value fails after the report). Exit 1 is
      // therefore admitted, and `finishParsedRun` reports it as failed/parser_error only when the
      // parser read no finding (#5411, was a skip), so a printed finding is kept. Any other nonzero
      // exit is rejected.
      exitCodes: { ran: [1, 2] }
    }, (out) => parseDetektOutput(out, ctx.filePath, cwd));
    if (run.skipped)
      return run.skipped;
    const verdict = finishParsedRun({
      tool: "detekt",
      // #5258 known-good form: its clean run prints a metrics report, not a findings report (fixture detekt/real).
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: run.diagnostics,
      report: run.report,
      classify: (diagnostics) => {
        const hasErrors = diagnostics.some((d) => d.severity === "error");
        return {
          status: hasErrors ? "failed" : "succeeded",
          semantic: hasErrors ? "blocking" : "warning"
        };
      }
    });
    if (run.diagnostics.length === 0)
      return finish(verdict);
    return finish(result.status === 1 ? withVerdictFields(verdict, { inconclusive: true }) : verdict);
  }
};
var detekt_default = detektRunner;

// dist/clients/dispatch/runners/dotnet-build.js
import * as fs8 from "node:fs";
import * as path13 from "node:path";
var dotnet = createAvailabilityChecker("dotnet", ".exe");
function findProjectTarget(cwd) {
  const entries = fs8.readdirSync(cwd, { withFileTypes: true });
  for (const patterns of [
    DOTNET_CSHARP_SOLUTION_MARKERS,
    DOTNET_CSHARP_PROJECT_MARKERS
  ]) {
    const hit = entries.find((entry) => patterns.some((pattern) => direntsHaveMarkerGlobMatch([entry], pattern)));
    if (hit)
      return hit.name;
  }
  return void 0;
}
function isDotnetRuleId(value) {
  if (value.length < 2)
    return false;
  let sawDigit = false;
  for (const char of value) {
    const code = char.charCodeAt(0);
    const isLetter = code >= 65 && code <= 90 || code >= 97 && code <= 122;
    const isDigit = code >= 48 && code <= 57;
    if (isDigit) {
      sawDigit = true;
      continue;
    }
    if (!isLetter || sawDigit)
      return false;
  }
  return sawDigit;
}
function parseDotnetDiagnosticLine(line) {
  const lower = line.toLowerCase();
  const fileEnd = lower.lastIndexOf(".cs(");
  if (fileEnd < 0)
    return null;
  const reportedFile = line.slice(0, fileEnd + 3).trim();
  let cursor = fileEnd + 4;
  const lineStart = cursor;
  while (cursor < line.length && line.charCodeAt(cursor) >= 48 && line.charCodeAt(cursor) <= 57) {
    cursor += 1;
  }
  if (cursor === lineStart || line[cursor] !== ",")
    return null;
  const lineStr = line.slice(lineStart, cursor);
  cursor += 1;
  const colStart = cursor;
  while (cursor < line.length && line.charCodeAt(cursor) >= 48 && line.charCodeAt(cursor) <= 57) {
    cursor += 1;
  }
  if (cursor === colStart || line.slice(cursor, cursor + 3) !== "): ")
    return null;
  const colStr = line.slice(colStart, cursor);
  cursor += 3;
  const tailLower = line.slice(cursor).toLowerCase();
  let severityLabel;
  if (tailLower.startsWith("error ")) {
    severityLabel = "error";
    cursor += "error ".length;
  } else if (tailLower.startsWith("warning ")) {
    severityLabel = "warning";
    cursor += "warning ".length;
  } else {
    return null;
  }
  const colon = line.indexOf(":", cursor);
  if (colon < 0)
    return null;
  const rule = line.slice(cursor, colon).trim();
  if (!isDotnetRuleId(rule))
    return null;
  let message = line.slice(colon + 1).trim();
  if (message.endsWith("]")) {
    const projectSuffix = message.lastIndexOf(" [");
    if (projectSuffix >= 0)
      message = message.slice(0, projectSuffix).trimEnd();
  }
  return { reportedFile, lineStr, colStr, severityLabel, rule, message };
}
function parseDotnetBuildOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path13.resolve(cwd, filePath);
  for (const line of raw.split(/\r?\n/)) {
    const parsed = parseDotnetDiagnosticLine(line);
    if (!parsed)
      continue;
    const { reportedFile, lineStr, colStr, severityLabel, rule, message } = parsed;
    if (!pathsEqual(path13.resolve(cwd, reportedFile), absTarget))
      continue;
    const severity = severityLabel.toLowerCase() === "error" ? "error" : "warning";
    const lineNum = Number.parseInt(lineStr, 10) || 1;
    const colNum = Number.parseInt(colStr, 10) || 1;
    diagnostics.push({
      id: `dotnet-build-${rule}-${lineNum}-${colNum}`,
      message: `[${rule}] ${message.trim()}`,
      filePath,
      line: lineNum,
      column: colNum,
      severity,
      semantic: semanticFor(severity),
      tool: "dotnet-build",
      rule,
      fixable: false
    });
  }
  return diagnostics;
}
var dotnetBuildRunner = {
  id: "dotnet-build",
  appliesTo: ["csharp"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  timeoutMs: 9e4,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "dotnet-build");
    if (!await dotnet.isAvailableAsync(cwd)) {
      return toolAbsentSkip(cwd, { checker: dotnet });
    }
    const cmd = dotnet.getCommand(cwd);
    if (!cmd) {
      return toolAbsentSkip(cwd, { checker: dotnet });
    }
    const target = findProjectTarget(cwd);
    if (!target) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const result = await safeSpawnAsync(cmd, ["build", target, "--nologo", "--verbosity", "minimal"], {
      cwd,
      timeout: 6e4
    });
    const raw = `${result.stdout ?? ""}
${result.stderr ?? ""}`.trim();
    const parsed = parseToolRun("dotnet-build", {
      result,
      output: raw,
      // EXIT TABLE (.NET SDK 8 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (output) => entriesOnly(parseDotnetBuildOutput(output, ctx.filePath, cwd)));
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "dotnet-build",
      // #5258 known-good form: a build: exit 0 is "it built"; its clean run prints the MSBuild log (fixture dotnet-build/real).
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      classify: (diagnostics) => {
        const hasErrors = diagnostics.some((d) => d.severity === "error");
        return {
          status: hasErrors ? "failed" : "succeeded",
          semantic: hasErrors ? "blocking" : "warning"
        };
      }
    });
  }
};
var dotnet_build_default = dotnetBuildRunner;

// dist/clients/dispatch/runners/elixir-check.js
import * as fs9 from "node:fs";
import * as path14 from "node:path";
var mix = createAvailabilityChecker("mix", ".bat");
var elixirc = createAvailabilityChecker("elixirc", ".bat");
var ELIXIR_SNIPPET_LOCATION = /└─\s+(.+?):(\d+)(?::(\d+))?(?::|$)/;
function parseElixirOutput(raw, filePath, cwd = process.cwd()) {
  const diagnostics = [];
  const resolvedTarget = path14.resolve(cwd, filePath);
  const lines = raw.split(/\r?\n/);
  const matchesTarget = (sourcePath) => pathsEqual(path14.resolve(cwd, sourcePath.trim()), resolvedTarget);
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (line.length > 2e3)
      continue;
    const syntax = line.match(/^\*\* \(([^)]+)\)\s+(.+?):(\d+):(?:(\d+):)?\s*(.+)$/);
    if (syntax) {
      const [, kind, sourcePath2, lineStr2, colStr2, message2] = syntax;
      if (!matchesTarget(sourcePath2))
        continue;
      diagnostics.push({
        id: `elixir-check-${kind}-${lineStr2}-${colStr2 || "1"}`,
        message: `[${kind}] ${message2.trim()}`,
        filePath,
        line: Number.parseInt(lineStr2, 10) || 1,
        column: Number.parseInt(colStr2 || "1", 10) || 1,
        severity: "error",
        semantic: "blocking",
        tool: "elixir-check",
        rule: kind,
        fixable: false
      });
      continue;
    }
    const header = line.match(/^\s*(error|warning):\s+(.+)$/);
    if (!header)
      continue;
    const [, severityLabel, message] = header;
    const severity = severityLabel === "error" ? "error" : "warning";
    let located = false;
    for (let lookahead = index + 1; lookahead < lines.length && lookahead <= index + 12; lookahead++) {
      const next = lines[lookahead];
      if (/^\s*(error|warning):\s+/.test(next))
        break;
      const snippet = next.match(ELIXIR_SNIPPET_LOCATION);
      if (snippet) {
        const [, sourcePath2, lineStr2, colStr2] = snippet;
        if (matchesTarget(sourcePath2)) {
          diagnostics.push({
            id: `elixir-check-${severity}-${lineStr2}-${colStr2 || "1"}`,
            message: severity === "error" ? `[error] ${message.trim()}` : message.trim(),
            filePath,
            line: Number.parseInt(lineStr2, 10) || 1,
            column: Number.parseInt(colStr2 || "1", 10) || 1,
            severity,
            semantic: semanticFor(severity),
            tool: "elixir-check",
            rule: severity === "error" ? "error" : "warning",
            fixable: false
          });
        }
        located = true;
        break;
      }
    }
    if (located)
      continue;
    const location = lines[index + 1]?.match(/^\s+(.+?):(\d+):(?:(\d+):)?$/);
    if (!location)
      continue;
    const [, sourcePath, lineStr, colStr] = location;
    if (!matchesTarget(sourcePath))
      continue;
    diagnostics.push({
      id: `elixir-check-${severity}-${lineStr}-${colStr || "1"}`,
      message: severity === "error" ? `[error] ${message.trim()}` : message.trim(),
      filePath,
      line: Number.parseInt(lineStr, 10) || 1,
      column: Number.parseInt(colStr || "1", 10) || 1,
      severity,
      semantic: semanticFor(severity),
      tool: "elixir-check",
      rule: severity === "error" ? "error" : "warning",
      fixable: false
    });
  }
  return diagnostics;
}
var elixirCheckRunner = {
  id: "elixir-check",
  appliesTo: ["elixir"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "elixir-check");
    const absPath = path14.resolve(cwd, ctx.filePath);
    let command;
    let args = [];
    const availabilityDeadlineAt = Date.now() + HOOK_WALL_BUDGET_MS.tool_result_edit;
    const mixProject = hasToolConfig("mix", cwd);
    if (mixProject && await mix.isAvailableAsync(cwd, availabilityDeadlineAt)) {
      command = "mix";
      args = ["compile", "--warnings-as-errors"];
    } else if (await elixirc.isAvailableAsync(cwd, availabilityDeadlineAt)) {
      const outDir = path14.join(getProjectDataDir(cwd), "elixir-check");
      fs9.mkdirSync(outDir, { recursive: true });
      command = "elixirc";
      args = ["-o", outDir, absPath];
    }
    if (!command) {
      return toolAbsentSkip(cwd, { checker: mixProject ? mix : elixirc });
    }
    const result = await safeSpawnAsync(command, args, {
      cwd,
      timeout: 3e4
    });
    const raw = `${result.stderr || ""}
${result.stdout || ""}`;
    const hasProjectContext = command === "mix";
    const parsed = parseToolRun("elixir-check", {
      result,
      output: raw,
      // EXIT TABLE (Elixir 1.16 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (out) => entriesOnly(parseElixirOutput(out, ctx.filePath, cwd).map((d) => hasProjectContext ? d : {
      ...d,
      // A direct elixirc invocation cannot resolve Mix dependencies.
      // Standalone findings inform the agent, but cannot block it.
      semantic: "warning"
    })));
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "elixir-check",
      // #5258 known-good form: a compile: exit 0 is "it compiled"; its clean run prints `Compiling...` lines (fixture elixir-check/real).
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      classify: (diagnostics) => {
        const hasBlocking = diagnostics.some((d) => d.semantic === "blocking");
        return {
          status: hasBlocking ? "failed" : "succeeded",
          semantic: hasBlocking ? "blocking" : "warning"
        };
      }
    });
  }
};
var elixir_check_default = elixirCheckRunner;

// dist/clients/dispatch/runners/eslint.js
import * as path15 from "node:path";
var ESLINT_PROBE_BUDGET_MS = 5e3;
function makeEslintProbe(cmd) {
  return createCwdCachedProbe((cwd) => safeSpawnAsync(cmd, ["--version"], {
    timeout: ESLINT_PROBE_BUDGET_MS,
    cwd
  }), {
    tool: "eslint",
    budgetMs: ESLINT_PROBE_BUDGET_MS,
    flightKeyComponent: cmd
  });
}
var eslintAvailabilityByCmd = /* @__PURE__ */ new Map();
function getEslintProbe(cmd) {
  const existing = eslintAvailabilityByCmd.get(cmd);
  if (existing)
    return existing;
  const created = makeEslintProbe(cmd);
  eslintAvailabilityByCmd.set(cmd, created);
  return created;
}
var ESLINT_REPORT = {
  list: {
    fields: {
      filePath: { optional: "string" },
      messages: {
        list: {
          fields: {
            message: "string",
            severity: "number",
            ruleId: { optional: "string" },
            line: { optional: "number" },
            column: { optional: "number" },
            fix: { optional: "unknown" }
          }
        }
      }
    }
  }
};
function parseEslintJson(raw, filePath, cwd, sink) {
  const results = sink.json(raw, ESLINT_REPORT);
  if (!results)
    return null;
  const autofix = getAutofixCapability("eslint");
  const diagnostics = [];
  const absTarget = path15.resolve(cwd, filePath);
  for (const fileResult of results) {
    if (fileResult.filePath && !pathsEqual(path15.resolve(cwd, fileResult.filePath), absTarget)) {
      continue;
    }
    for (const msg of fileResult.messages) {
      const severity = msg.severity === 2 ? "error" : "warning";
      diagnostics.push({
        id: `eslint:${msg.ruleId ?? "unknown"}:${msg.line}`,
        message: msg.ruleId ? `${msg.ruleId}: ${msg.message}` : msg.message,
        filePath,
        line: msg.line ?? 1,
        column: msg.column ?? 1,
        severity,
        semantic: semanticFor(severity),
        tool: "eslint",
        rule: msg.ruleId ?? void 0,
        fixable: !!msg.fix,
        autoFixAvailable: !!msg.fix && (autofix?.safePipelineAutofix ?? false),
        fixKind: !!msg.fix && autofix?.fixKind !== "none" ? autofix?.fixKind : void 0
      });
    }
  }
  return diagnostics;
}
var eslintRunner = {
  id: "eslint",
  appliesTo: ["jsts"],
  priority: PRIORITY.LINT_SECONDARY,
  requiresConfig: (cwd) => hasToolConfig("eslint", cwd),
  lintsGivenContent: true,
  async run(ctx) {
    const resolution = resolveRunnerCwdWithReason(ctx, "eslint");
    const cwd = resolution.cwd;
    const packageDir = resolution.packageDir ?? cwd;
    if (!eslintRunner.requiresConfig?.(cwd)) {
      return skipped("not-configured");
    }
    const cmd = resolveToolCommand(packageDir, "eslint") ?? "eslint";
    const eslintProbe = getEslintProbe(cmd);
    if (!await eslintProbe(packageDir)) {
      return toolAbsentSkip(packageDir, { checker: eslintProbe });
    }
    const result = await safeSpawnAsync(cmd, [
      "--format",
      "json",
      "--no-error-on-unmatched-pattern",
      ...ctx.givenContent === void 0 ? [ctx.filePath] : ["--stdin", "--stdin-filename", ctx.filePath]
    ], {
      timeout: 3e4,
      cwd,
      ...ctx.givenContent !== void 0 && { input: ctx.givenContent }
    });
    const parsed = parseToolRun("eslint", {
      result,
      // EXIT TABLE (ESLint 9.10 docs https://eslint.org/docs/latest/use/command-line-interface): 0 clean; 1 findings; 2 fatal findings/error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (rawOutput, sink) => {
      const read = parseEslintJson(rawOutput, ctx.filePath, cwd, sink);
      if (read === null)
        return null;
      return hasEntries(read) ? read : EMPTY_REPORT;
    }, { parseStreams: "stdout-else-stderr" });
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "eslint",
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      report: parsed.report
    });
  }
};
var eslint_default = eslintRunner;

// dist/clients/dispatch/fact-rule-runner.js
var rules = [];
function registerRule(r) {
  rules.push(r);
}
function factsRead(rule, ctx) {
  const providers2 = listProviders();
  return rule.requires.every((key) => {
    const owner = providers2.find((p) => p.provides.includes(key));
    if (!owner || !ctx.facts.hasFileFact(ctx.filePath, key))
      return false;
    return owner.coverage === null ? ctx.facts.getFileFact(ctx.filePath, key) !== null : ctx.facts.getFileFact(ctx.filePath, owner.coverage) === "complete";
  });
}
function runRules(ctx) {
  const run = { diagnostics: [], applicable: 0, unevaluated: [] };
  for (const rule of rules) {
    if (!rule.appliesTo(ctx))
      continue;
    run.applicable++;
    if (!factsRead(rule, ctx)) {
      run.unevaluated.push(rule.id);
      continue;
    }
    run.diagnostics.push(...rule.evaluate(ctx, ctx.facts));
  }
  return run;
}

// dist/clients/dispatch/runners/fact-rules.js
var factRulesRunner = {
  id: "fact-rules",
  appliesTo: ["jsts", "python", "go", "rust", "ruby", "shell", "cmake"],
  priority: PRIORITY.GENERAL_ANALYSIS + 1,
  async run(ctx) {
    const run = runRules(ctx);
    return finishLaneRun({
      findings: run.diagnostics,
      check: run.applicable === 0 ? checkUnchecked(skipped("no-files-matched")) : run.unevaluated.length > 0 ? checkUnchecked(faultSkip("did-not-run")) : checkCompleted(),
      // A rule may mark a finding `error` without `blocking`; both fail the
      // run, as they did before the seam (#5258 r2 F4).
      classify: (findings) => {
        const blocking = findings.some((d) => d.semantic === "blocking" || d.severity === "error");
        return {
          status: blocking ? "failed" : "succeeded",
          semantic: blocking ? "blocking" : "warning"
        };
      }
    });
  }
};
var fact_rules_default = factRulesRunner;

// dist/clients/dispatch/runners/gleam-check.js
import * as path16 from "node:path";
var gleam = createAvailabilityChecker("gleam", ".exe");
var GLEAM_LOCUS = /^\s*┌─\s+(.+?):(\d+):(\d+)$/;
var GLEAM_HEADER = /^\s*(error|warning):\s*(.+?)\s*$/;
var GLEAM_LABEL = /^\s*│\s*\^+\s*(.*?)\s*$/;
function gleamBlocks(lines) {
  const blocks = [];
  for (const line of lines) {
    const header = line.match(GLEAM_HEADER);
    if (header)
      blocks.push({ header, body: [] });
    else
      blocks.at(-1)?.body.push(line);
  }
  return blocks;
}
function gleamMessage(title, body) {
  const labels = body.flatMap((line) => line.match(GLEAM_LABEL)?.[1]?.trim() || []);
  return labels.length > 0 ? `${title} \u2014 ${labels.join(" ")}` : title;
}
function parseGleamOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path16.resolve(cwd, filePath);
  const lines = stripAnsi(raw).split(/\r?\n/);
  for (const { header, body } of gleamBlocks(lines)) {
    const severity = header[1] === "warning" ? "warning" : "error";
    const title = `${header[1]}: ${header[2]}`;
    const location = body.find((line) => GLEAM_LOCUS.test(line))?.match(GLEAM_LOCUS);
    if (!location)
      continue;
    const [, sourcePath, lineStr, colStr] = location;
    if (!pathsEqual(path16.resolve(cwd, sourcePath.trim()), absTarget))
      continue;
    diagnostics.push({
      id: `gleam-check-${lineStr}-${colStr}`,
      message: gleamMessage(title, body),
      filePath,
      line: Number.parseInt(lineStr, 10) || 1,
      column: Number.parseInt(colStr, 10) || 1,
      severity,
      semantic: semanticFor(severity),
      tool: "gleam",
      rule: "gleam-check",
      fixable: false
    });
  }
  return diagnostics;
}
function firstOutputLine(result) {
  return `${result.stderr || ""}
${result.stdout || ""}`.trim().split(/\r?\n/, 1)[0].slice(0, 200);
}
var gleamCheckRunner = {
  id: "gleam-check",
  appliesTo: ["gleam"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "gleam-check");
    if (!await gleam.isAvailableAsync(cwd)) {
      return toolAbsentSkip(cwd, { checker: gleam });
    }
    const cmd = gleam.getCommand(cwd);
    const result = await safeSpawnAsync(cmd, ["check"], {
      cwd,
      timeout: 3e4
    });
    const rawOutput = `${result.stderr || ""}
${result.stdout || ""}`;
    const outcome = classifyRunOutcome({ result, output: rawOutput });
    const diagnostics = parseGleamOutput(rawOutput, ctx.filePath, cwd);
    const cutShort = faultIfCutShort(result, diagnostics);
    if (cutShort)
      return cutShort;
    if (!hasEntries(diagnostics)) {
      if (outcome.kind !== "ran") {
        return faultSkip(outcome.kind === "rejected-invocation" ? "rejected-invocation" : "did-not-run");
      }
      if (outcome.status !== 0) {
        const message = firstOutputLine(result) || "gleam check exited non-zero without structured diagnostics";
        return faultResult({ kind: "unconfirmed_output", failureMessage: message }, {
          id: "gleam-check-nonzero-no-diagnostics",
          message,
          filePath: ctx.filePath,
          tool: "gleam",
          rule: "gleam-check",
          fixable: false
        });
      }
      return finishParsedRun({
        tool: "gleam",
        ctx,
        result,
        diagnostics,
        statusIsVerdict: true
      });
    }
    return findingsResult(diagnostics, {
      status: "failed",
      semantic: "blocking"
    });
  }
};
var gleam_check_default = gleamCheckRunner;

// dist/clients/dispatch/runners/go-vet.js
import { resolve as resolve13 } from "node:path";

// dist/clients/dispatch/runners/utils/diagnostic-parsers.js
import * as path17 from "node:path";
function createLineParser(config) {
  return (raw, filePath, cwd) => {
    const diagnostics = [];
    const absTarget = path17.resolve(cwd, filePath);
    const clean = config.stripAnsi !== false ? stripAnsi(raw) : raw;
    const lines = clean.split("\n").filter((l) => l.trim());
    for (const line of lines) {
      const match = line.match(config.regex);
      if (!match)
        continue;
      const reported = match[1];
      if (reported && !pathsEqual(path17.resolve(cwd, reported), absTarget))
        continue;
      const lineNum = parseInt(match[2], 10);
      const colNum = parseInt(match[3], 10);
      const severity = config.getSeverity ? config.getSeverity(line, match) : "warning";
      const fixable = typeof config.fixable === "function" ? config.fixable(match) : config.fixable ?? false;
      const autoFixAvailable = typeof config.autoFixAvailable === "function" ? config.autoFixAvailable(match) : config.autoFixAvailable ?? false;
      const fixKind = typeof config.fixKind === "function" ? config.fixKind(match) : config.fixKind;
      const rule = config.extractRule?.(match);
      const message = config.extractMessage(match);
      diagnostics.push({
        // #5412: a finding with no rule keys its id on its message too. The
        // line alone gave two go vet findings at one position one id, and the
        // dispatcher's `crossLaneKey` (rule || id) kept only one of them.
        id: rule ? config.generateId(match) : `${config.generateId(match)}-${hashText(message)}`,
        message,
        filePath,
        line: lineNum,
        column: colNum,
        severity,
        semantic: semanticFor(severity),
        tool: config.tool,
        rule,
        defectClass: config.defectClass,
        fixable,
        autoFixAvailable,
        fixKind
      });
    }
    return diagnostics;
  };
}
var ruffAutofix = getAutofixCapability("ruff");
var parseRuffOutput = createLineParser({
  tool: "ruff",
  regex: /^(.+?):(\d+):(\d+):\s*(\w+)\s*(.+)/,
  extractMessage: (m) => `${m[4]}: ${m[5]}`,
  // CODE: message
  extractRule: (m) => m[4],
  generateId: (m) => `ruff-${m[4]}`,
  fixable: true,
  // Ruff can fix most issues
  autoFixAvailable: ruffAutofix?.safePipelineAutofix ?? false,
  fixKind: ruffAutofix?.fixKind === "none" ? void 0 : ruffAutofix?.fixKind
});
var GO_VET_LINE = /^(?:vet:\s+)?(.+?):(\d+):(\d+):\s*(.+)/;
var parseGoVetOutput = createLineParser({
  tool: "go-vet",
  regex: GO_VET_LINE,
  extractMessage: (m) => m[4],
  generateId: (m) => `go-vet-${m[2]}`,
  defectClass: "correctness"
});

// dist/clients/dispatch/runners/go-vet.js
var goVetRunner = {
  id: "go-vet",
  appliesTo: ["go"],
  priority: PRIORITY.SPECIALIZED_ANALYSIS,
  timeoutMs: 4e4,
  async run(ctx) {
    const goExe = await goClient.findGoPathAsync();
    if (!goExe) {
      return toolAbsentSkip(ctx.cwd);
    }
    const cwd = resolveRunnerCwd(ctx, "go-vet");
    const fileRel = relativeInside(cwd, ctx.filePath);
    const pkgPath = fileRel === void 0 ? (
      // File isn't under ctx.cwd (unexpected — ctx.cwd is the go.mod root).
      // Vet the root package as a safe fallback rather than emit `./../x`;
      // the filename filter below still prevents mis-attribution.
      "."
    ) : fileRel.includes("/") ? "./" + fileRel.slice(0, fileRel.lastIndexOf("/")) : ".";
    const result = await safeSpawnAsync(goExe, ["vet", pkgPath], {
      timeout: 3e4,
      cwd
    });
    const raw = stripAnsi(result.stdout + result.stderr);
    const parsableLines = raw.split("\n").filter((line) => /^.+?:\d+:\d+:/.test(line)).join("\n");
    const skipped2 = skipUnlessToolRan("go-vet", {
      result,
      output: parsableLines
    });
    if (skipped2)
      return skipped2;
    const absTarget = resolve13(ctx.filePath);
    const read = readReport(raw, (out, sink) => {
      const relevant = [];
      let vetLines = 0;
      for (const line of out.split("\n")) {
        const m = line.match(GO_VET_LINE);
        if (!m)
          continue;
        vetLines += 1;
        if (pathsEqual(resolve13(cwd, m[1].trim()), absTarget))
          relevant.push(line);
        else
          sink.otherFile({ file: m[1], line: Number(m[2]), message: m[4] });
      }
      if (vetLines === 0)
        return null;
      const diagnostics = parseGoVetOutput(relevant.join("\n"), ctx.filePath, cwd);
      return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
    }, { silentWhenClean: true });
    return finishParsedRun({
      tool: "go-vet",
      ctx,
      result,
      diagnostics: read.diagnostics,
      report: read.report,
      classify: () => ({ status: "failed", semantic: "warning" })
    });
  }
};
var go_vet_default = goVetRunner;

// dist/clients/dispatch/runners/golangci-lint.js
import * as path18 from "node:path";
var OTHER_OUTPUT_FORMATS = [
  "text",
  "tab",
  "html",
  "checkstyle",
  "code-climate",
  "junit-xml",
  "teamcity",
  "sarif"
];
var GOLANGCI_REPLACEMENT = {
  fields: {
    NeedOnlyDelete: { optional: "boolean" },
    NewLines: { optional: { list: "string" } },
    Inline: {
      optional: { fields: { NewString: { optional: "string" } } }
    }
  }
};
var GOLANGCI_REPORT = {
  fields: {
    Issues: {
      nullable: {
        list: {
          fields: {
            FromLinter: "string",
            Text: "string",
            Severity: { optional: "string" },
            Pos: {
              fields: { Filename: "string", Line: "number", Column: "number" }
            },
            Replacement: { optional: GOLANGCI_REPLACEMENT }
          }
        }
      }
    }
  }
};
function describeReplacement(replacement) {
  if (!replacement)
    return void 0;
  if (replacement.Inline?.NewString != null) {
    return `Replace with: ${replacement.Inline.NewString}`;
  }
  if (replacement.NeedOnlyDelete)
    return "Delete this code";
  if (replacement.NewLines && replacement.NewLines.length > 0) {
    const preview = replacement.NewLines[0].trim();
    const hint = replacement.NewLines.length > 1 ? ` (+${replacement.NewLines.length - 1} more lines)` : "";
    return `Replace with: ${preview}${hint}`;
  }
  return "Apply golangci-lint suggested fix";
}
function parseGolangciJson(raw, filePath, cwd, sink) {
  const output = sink.json(raw, GOLANGCI_REPORT);
  if (!output)
    return null;
  if (output.Issues === null)
    return EMPTY_REPORT;
  const absFile = path18.resolve(cwd, filePath);
  const diagnostics = output.Issues.filter((issue) => pathsEqual(path18.resolve(cwd, issue.Pos.Filename), absFile)).map((issue) => {
    const severity = issue.Severity === "error" ? "error" : "warning";
    const fixSuggestion = describeReplacement(issue.Replacement);
    return {
      id: `golangci:${issue.FromLinter}:${issue.Pos.Line}`,
      message: `${issue.FromLinter}: ${issue.Text}`,
      filePath,
      line: issue.Pos.Line,
      column: issue.Pos.Column,
      severity,
      semantic: semanticFor(severity),
      tool: "golangci-lint",
      rule: issue.FromLinter,
      defectClass: "correctness",
      fixable: Boolean(issue.Replacement),
      fixSuggestion
    };
  });
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var golangciRunner = {
  id: "golangci-lint",
  appliesTo: ["go"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  timeoutMs: 9e4,
  requiresConfig: (cwd) => hasToolConfig("golangci-lint", cwd),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "golangci-lint");
    if (!golangciRunner.requiresConfig?.(cwd)) {
      return skipped("not-configured");
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "golangci-lint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "golangci-lint" });
    const result = await safeSpawnAsync(cmd, [
      "run",
      "--fix=false",
      "--output.json.path=stdout",
      ...OTHER_OUTPUT_FORMATS.map((format) => `--output.${format}.path=`),
      "--show-stats=false",
      ctx.filePath
    ], { timeout: 6e4, cwd });
    const parsed = parseToolRun("golangci-lint", {
      result,
      // EXIT TABLE (golangci-lint v2 docs https://golangci-lint.run/docs/welcome/quick-start/; 2.14.0 exits 1 on findings and 3 on an unknown flag): 0 clean; 1 findings; 2 error; 3 error; 4 error; 5 error; other nonzero rejected.
      exitCodes: { ran: [1, 2, 3, 4, 5] }
    }, (raw, sink) => parseGolangciJson(raw, ctx.filePath, cwd, sink), { parseStreams: "stdout-else-stderr" });
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "golangci-lint",
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      report: parsed.report
    });
  }
};
var golangci_lint_default = golangciRunner;

// dist/clients/dispatch/runners/hadolint.js
import * as path19 from "node:path";
var HADOLINT_REPORT = {
  list: {
    fields: {
      code: "string",
      message: "string",
      line: "number",
      level: "string",
      column: { optional: "number" },
      file: { optional: "string" }
    }
  }
};
function parseHadolintOutput(raw, filePath, cwd, sink) {
  const parsed = sink.json(raw, HADOLINT_REPORT);
  if (!parsed)
    return null;
  const absTarget = path19.resolve(cwd, filePath);
  const diagnostics = parsed.flatMap((item) => {
    if (item.file && !pathsEqual(path19.resolve(cwd, item.file), absTarget)) {
      return [];
    }
    const severity = item.level === "error" ? "error" : "warning";
    return [
      {
        id: `hadolint-${item.code}-${item.line}`,
        message: `[${item.code}] ${item.message}`,
        filePath,
        line: item.line,
        column: item.column ?? 1,
        severity,
        semantic: semanticFor(severity),
        tool: "hadolint",
        rule: item.code,
        fixable: false
      }
    ];
  });
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var hadolintRunner = {
  id: "hadolint",
  appliesTo: ["docker"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "hadolint");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "hadolint");
    if (!cmd) {
      return toolAbsentSkip(cwd, { id: "hadolint" });
    }
    const result = await safeSpawnAsync(cmd, ["--format", "json", "--no-fail", path19.resolve(cwd, ctx.filePath)], { cwd });
    const run = parseToolRun("hadolint", {
      result,
      // EXIT TABLE (Hadolint 2.12 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (out, sink) => parseHadolintOutput(out, ctx.filePath, cwd, sink));
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    return finishParsedRun({
      tool: "hadolint",
      ctx,
      result,
      diagnostics,
      report: run.report,
      classify: (diagnostics2) => {
        const hasErrors = diagnostics2.some((d) => d.severity === "error");
        return {
          status: "failed",
          semantic: hasErrors ? "blocking" : "warning"
        };
      }
    });
  }
};
var hadolint_default = hadolintRunner;

// dist/clients/dispatch/runners/helm-lint.js
import * as path20 from "node:path";
var inFlightByChartRoot = new PathKeyedMap(normalizeMapKey);
var HELM_LINT_TIMEOUT_MS = 3e4;
var MAX_HELM_LINT_OUTPUT_BYTES = 8 * 1024 * 1024;
var SKIPPED = {
  status: "skipped",
  diagnostics: [],
  semantic: "none"
};
function diagnosticLocation(message, chartRoot) {
  const location = message.match(/(?:^|[\s(])((?:[^\s:()\r\n]*\/[^:()\r\n"]*?|[^\s:()\r\n]+)\.(?:ya?ml|tpl|json))(?::(\d+))?(?=[:\s)]|$)/i);
  const [, found, rawLine] = location ?? [];
  if (!found) {
    return { filePath: path20.join(chartRoot, "Chart.yaml"), message };
  }
  const embedded = !message.startsWith(found);
  const relative3 = embedded ? found.slice(found.indexOf("/") + 1) : found;
  const candidate = path20.resolve(chartRoot, relative3);
  return {
    filePath: isWithinIdentity(candidate, chartRoot) ? candidate : path20.join(chartRoot, "Chart.yaml"),
    line: rawLine ? Number(rawLine) : void 0,
    message
  };
}
function parseHelmLintOutput(raw, chartRoot) {
  const diagnostics = [];
  for (const line of raw.split(/\r?\n/)) {
    const match = line.trim().match(/^\[(INFO|WARNING|ERROR)\]\s*(.+)$/);
    if (!match) {
      const last = diagnostics[diagnostics.length - 1];
      if (last && /^\s+\S/.test(line)) {
        last.message += `
${line.trim()}`;
      }
      continue;
    }
    const level = match[1];
    const location = diagnosticLocation(match[2].trim(), chartRoot);
    const severity = level === "ERROR" ? "error" : level === "WARNING" ? "warning" : "info";
    diagnostics.push({
      id: `helm-lint-${level.toLowerCase()}`,
      message: location.message,
      filePath: location.filePath,
      line: location.line,
      column: 1,
      severity,
      semantic: semanticFor(severity),
      tool: "helm-lint",
      rule: level.toLowerCase(),
      fixable: false
    });
  }
  return withMessageIds(diagnostics);
}
function failedResult(kind, message) {
  return {
    status: "failed",
    diagnostics: [],
    semantic: "warning",
    failureKind: kind,
    failureMessage: message.slice(0, 200)
  };
}
async function lintChart(chartRoot, cwd) {
  const cmd = await resolveToolCommandWithInstallFallback(cwd, "helm");
  if (!cmd) {
    const outcome = toolBinaryVerdict("helm", cwd).outcome;
    return {
      status: "failed",
      diagnostics: [],
      semantic: "warning",
      failureKind: "unavailable",
      failureMessage: `helm unavailable (${outcome ?? "unknown"})`
    };
  }
  const result = await safeSpawnAsync(cmd, ["lint", chartRoot], {
    cwd,
    timeout: HELM_LINT_TIMEOUT_MS,
    deadlineAt: Date.now() + HELM_LINT_TIMEOUT_MS,
    resourceLabel: "helm-lint",
    maxOutputBytes: MAX_HELM_LINT_OUTPUT_BYTES
  });
  if (truncatedByOutputCap(result)) {
    return failedResult("parser_error", "helm lint output was truncated before parsing completed");
  }
  const timedOut = spawnTimedOut(result) ? skipUnlessToolRan("helm-lint", { result }) : null;
  if (timedOut)
    return timedOut;
  const output = [result.stdout, result.stderr].filter(Boolean).join("\n");
  const diagnostics = parseHelmLintOutput(output, chartRoot);
  const typedFailure = result.spawnFailure?.kind;
  if (typedFailure) {
    const failureKind = typedFailure === "tool-not-found" ? "unavailable" : typedFailure === "killed" && result.failure === "aborted" ? "aborted" : "server_error";
    return failedResult(failureKind, result.error?.message || `helm lint ${typedFailure}`);
  }
  if (result.failure) {
    return failedResult(result.failure, result.error?.message || `helm lint ${result.failure}`);
  }
  const hasErrorDiagnostic = diagnostics.some((diagnostic) => diagnostic.severity === "error");
  if (result.status !== 0 && !hasErrorDiagnostic) {
    return failedResult(output.trim() ? "parser_error" : "server_error", output.trim() || "helm lint exited without an error diagnostic");
  }
  if (!hasEntries(diagnostics)) {
    const read = readReport(output, (out) => readReportLines(out, (line) => /chart\(s\) linted/.test(line) ? REPORT_LINE : void 0));
    return finishParsedRun({
      tool: "helm-lint",
      ctx: { filePath: chartRoot },
      result,
      diagnostics,
      report: read.report
    });
  }
  return findingsResult(diagnostics, {
    status: "succeeded",
    semantic: hasErrorDiagnostic ? "blocking" : "warning"
  });
}
var helmLintRunner = {
  id: "helm-lint",
  appliesTo: ["yaml", "helm-template"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  timeoutMs: 35e3,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "helm");
    const workspaceRoot = path20.resolve(ctx.projectRoot ?? ctx.cwd);
    const startDir = path20.dirname(path20.resolve(ctx.filePath));
    const discovered = findNearestDirWithMarker(startDir, "chartYamlPath");
    if (!discovered)
      return SKIPPED;
    const chartRoot = path20.resolve(discovered);
    if (!isWithinIdentity(chartRoot, workspaceRoot))
      return SKIPPED;
    const existing = inFlightByChartRoot.get(chartRoot);
    if (existing)
      return existing;
    const promise = lintChart(chartRoot, cwd).finally(() => {
      if (inFlightByChartRoot.get(chartRoot) === promise)
        inFlightByChartRoot.delete(chartRoot);
    });
    inFlightByChartRoot.set(chartRoot, promise);
    return promise;
  }
};
var helm_lint_default = helmLintRunner;

// dist/clients/dispatch/runners/helm-render.js
import * as fs10 from "node:fs";
import * as path21 from "node:path";
var inFlightByChartRoot2 = new PathKeyedMap(normalizeMapKey);
var RENDER_TIMEOUT_MS = 3e4;
var TRIVY_TIMEOUT_MS = 45e3;
var MAX_RENDERED_FILES = 400;
var MAX_REPORT_BYTES = 8 * 1024 * 1024;
var MAX_RENDER_OUTPUT_BYTES = 8 * 1024 * 1024;
var SKIPPED2 = {
  status: "skipped",
  diagnostics: [],
  semantic: "none"
};
function isHelmRenderEnabled(workspaceRoot) {
  try {
    const config = peekPiLensProjectConfig(workspaceRoot);
    const helmConfig = config.raw?.helm;
    return helmConfig?.renderValidation?.enabled === true;
  } catch {
    return false;
  }
}
function helmWorkspaceRoot(ctx, cwd) {
  return path21.resolve(ctx.projectRoot ?? cwd);
}
function helmRenderPolicySkip(workspaceRoot) {
  return isHelmRenderEnabled(workspaceRoot) ? void 0 : "not-enabled";
}
function resolveTemplateSource(sourceRef, chartRoot, realChartRoot) {
  const segments = sourceRef.split(/[\\/]+/).filter((segment) => segment && segment !== ".");
  if (segments.length < 2)
    return null;
  const candidate = path21.resolve(chartRoot, ...segments.slice(1));
  if (!isWithinIdentity(candidate, chartRoot))
    return null;
  try {
    if (!fs10.lstatSync(candidate).isFile())
      return null;
    const root = realChartRoot ?? fs10.realpathSync(chartRoot);
    if (!isWithinIdentity(fs10.realpathSync(candidate), root))
      return null;
  } catch {
    return null;
  }
  return candidate;
}
function canonicalChartRoot(chartRoot) {
  try {
    return fs10.realpathSync(chartRoot);
  } catch {
    return chartRoot;
  }
}
function chartYaml(chartRoot) {
  return path21.join(chartRoot, "Chart.yaml");
}
var HELM_INSTALL_HINT = "https://helm.sh/docs/intro/install/";
var TRIVY_INSTALL_HINT = "https://trivy.dev/latest/getting-started/installation/";
var SOURCE_ANNOTATION = /^#\s*Source:\s*(\S+)\s*$/m;
var TEMPLATE_EXTENSION = /\.(?:ya?ml|tpl)$/i;
function extractTemplateRef(line) {
  for (const token of line.split(/[\s(),<>"']+/)) {
    const parts = token.split(":");
    const ref = parts[0];
    if (!ref.includes("/"))
      continue;
    if (!TEMPLATE_EXTENSION.test(ref))
      continue;
    const lineNumber = /^\d+$/.test(parts[1] ?? "") ? Number(parts[1]) : void 0;
    return { ref, line: lineNumber };
  }
  return null;
}
function mapRenderedToSource(options) {
  const { chartRoot, realChartRoot } = options;
  const annotation = SOURCE_ANNOTATION.exec(options.renderedContent);
  if (annotation) {
    const resolved = resolveTemplateSource(annotation[1], chartRoot, realChartRoot);
    if (resolved)
      return { filePath: resolved, mapped: true };
  }
  const relative3 = toProjectRelativePath(options.renderedPath, options.outputDir);
  if (!isAbsoluteFilePath(relative3)) {
    const resolved = resolveTemplateSource(relative3, chartRoot, realChartRoot);
    if (resolved)
      return { filePath: resolved, mapped: true };
  }
  return { filePath: chartYaml(chartRoot), mapped: false };
}
function isErrorDetail(line = "") {
  return line !== "" && !line.startsWith("Error:");
}
function parseHelmTemplateFailure(raw, chartRoot) {
  const diagnostics = [];
  const text = raw.trim();
  const realRoot = canonicalChartRoot(chartRoot);
  const lines = text.split(/\r?\n/).map((line) => line.trim());
  for (const [index, trimmed] of lines.entries()) {
    if (!trimmed.startsWith("Error:"))
      continue;
    let end = index + 1;
    while (isErrorDetail(lines[end]))
      end++;
    const block = lines.slice(index, end).join("\n");
    const location = extractTemplateRef(trimmed);
    const resolved = location ? resolveTemplateSource(location.ref, chartRoot, realRoot) : null;
    const chartName = path21.basename(chartRoot);
    const message = resolved ? block : `${block} (helm template failed for chart ${chartName})`;
    diagnostics.push({
      id: "helm-render-error",
      message,
      filePath: resolved ?? chartYaml(chartRoot),
      line: resolved ? location?.line ?? 1 : 1,
      column: 1,
      severity: "error",
      semantic: "blocking",
      tool: "helm-render",
      rule: "render-failed",
      fixable: false
    });
  }
  if (diagnostics.length === 0) {
    diagnostics.push({
      id: "helm-render-error-1",
      message: `helm template failed: ${(text || "no output").slice(0, 400)}`,
      filePath: chartYaml(chartRoot),
      line: 1,
      column: 1,
      severity: "error",
      semantic: "blocking",
      tool: "helm-render",
      rule: "render-failed",
      fixable: false
    });
  }
  return withMessageIds(diagnostics);
}
function checkManifestShape(options) {
  const diagnostics = [];
  const documents = options.renderedContent.split(/^---\s*$/m);
  documents.forEach((document, index) => {
    const meaningful = document.split(/\r?\n/).filter((line) => line.trim() && !line.trim().startsWith("#"));
    if (meaningful.length === 0)
      return;
    const missing = [];
    if (!/^apiVersion:\s*\S/m.test(document))
      missing.push("apiVersion");
    if (!/^kind:\s*\S/m.test(document))
      missing.push("kind");
    if (missing.length === 0)
      return;
    const where = options.sourceMapped ? `rendered ${options.renderedRelativePath}` : `rendered ${options.renderedRelativePath} (source template could not be resolved)`;
    diagnostics.push({
      id: `helm-render-shape-${options.renderedRelativePath}-${index}`,
      message: `Rendered document ${index + 1} is missing ${missing.join(" and ")} \u2014 it is not a Kubernetes object (${where}).`,
      filePath: options.sourcePath,
      line: 1,
      column: 1,
      severity: "warning",
      semantic: "warning",
      tool: "helm-render",
      rule: "manifest-shape",
      fixable: false
    });
  });
  return diagnostics;
}
var RENDERED_TRIVY_REPORT = {
  fields: {
    Results: {
      list: {
        fields: {
          Target: { optional: "unknown" },
          Misconfigurations: {
            optional: {
              list: {
                fields: {
                  ID: "nonempty",
                  Title: { optional: "unknown" },
                  Severity: { optional: "unknown" },
                  Resolution: { optional: "unknown" },
                  CauseMetadata: {
                    optional: {
                      fields: { StartLine: { optional: "unknown" } }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
function parseRenderedTrivyOutput(raw, locate) {
  const { diagnostics, report } = readReport(raw, (output, sink) => {
    const parsed = sink.json(output, RENDERED_TRIVY_REPORT);
    if (!parsed)
      return null;
    const found = parsed.Results.flatMap((entry) => {
      const located = locate(typeof entry.Target === "string" ? entry.Target : "");
      return (entry.Misconfigurations ?? []).map((misconfig) => renderedFinding(misconfig, located));
    });
    return hasEntries(found) ? found : EMPTY_REPORT;
  });
  if (report.kind === "not-a-report")
    return {
      understood: false,
      diagnostics: [],
      problem: raw.trim() ? "report was no JSON with a Results array, or held a row without an ID" : "empty report"
    };
  return { understood: true, diagnostics: withMessageIds([...diagnostics]) };
}
function renderedFinding(misconfig, located) {
  const id = misconfig.ID;
  const startLine = misconfig.CauseMetadata?.StartLine;
  const renderedLine = typeof startLine === "number" && startLine > 0 ? startLine : void 0;
  const severity = typeof misconfig.Severity === "string" ? misconfig.Severity.toUpperCase() : "UNKNOWN";
  const title = typeof misconfig.Title === "string" && misconfig.Title ? misconfig.Title : id;
  const resolution = typeof misconfig.Resolution === "string" && misconfig.Resolution ? ` ${misconfig.Resolution}` : "";
  const at = renderedLine ? `${located.detail}:${renderedLine}` : located.detail;
  const message = `[${id}] ${title} (${severity}) in ${at}.${resolution}`.trim();
  return {
    id: `helm-render-${id}`,
    message,
    filePath: located.filePath,
    line: 1,
    column: 1,
    severity: severity === "CRITICAL" ? "error" : "warning",
    semantic: severity === "CRITICAL" ? "blocking" : "warning",
    defectClass: "safety",
    tool: "helm-render",
    rule: id,
    fixable: false
  };
}
function helmUnavailableResult(cwd) {
  const verdict = toolBinaryVerdict("helm", cwd);
  return {
    status: "failed",
    diagnostics: [],
    semantic: "warning",
    // One failureKind for both arms — a consumer must read this as "the runner
    // could not start", never as a chart finding. Whether the absence is
    // durable or a probe timeout is the MESSAGE's job, and the availability
    // seam has already logged the decision with its honest cause.
    failureKind: "unavailable",
    failureMessage: describeUnavailability({
      tool: "helm",
      installHint: HELM_INSTALL_HINT,
      outcome: verdict.outcome,
      cause: verdict.cause,
      elapsedMs: verdict.elapsedMs,
      retryAfterMs: verdict.retryAtMs ? Math.max(0, verdict.retryAtMs - Date.now()) : void 0
    }).slice(0, 300)
  };
}
function failedResult2(kind, message) {
  return {
    status: "failed",
    diagnostics: [],
    semantic: "warning",
    failureKind: kind,
    failureMessage: message.slice(0, 200)
  };
}
function startupFailureResult(kind, render) {
  const timedOut = kind === "timeout" ? skipUnlessToolRan("helm-render", { result: render }) : null;
  return timedOut ?? failedResult2(kind, render.error?.message || `helm template ${kind}`);
}
var OUR_RENDER_FLAGS = ["--output-dir"];
function rejectedOurInvocation(output) {
  if (!output)
    return null;
  const complaint = /unknown flag|unknown shorthand flag|flag provided but not defined|unknown command|unrecognized (?:flag|option)/i.test(output);
  if (!complaint)
    return null;
  for (const flag of OUR_RENDER_FLAGS) {
    if (output.includes(flag))
      return flag;
  }
  return null;
}
function spawnFailureKind(result) {
  const typed = result.spawnFailure?.kind;
  if (typed === "tool-not-found")
    return "unavailable";
  if (spawnTimedOut(result))
    return "timeout";
  if (typed === "killed" || result.failure === "aborted")
    return "aborted";
  if (result.failure)
    return "server_error";
  return null;
}
function collectRenderedFiles(root) {
  const files = [];
  const stack = [root];
  let truncated = false;
  while (stack.length > 0 && !truncated) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs10.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path21.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile() && /\.ya?ml$/i.test(entry.name)) {
        if (files.length >= MAX_RENDERED_FILES) {
          truncated = true;
          break;
        }
        files.push(full);
      }
    }
  }
  return {
    files: files.sort((left, right) => left.localeCompare(right)),
    truncated
  };
}
function summarize(diagnostics) {
  if (!hasEntries(diagnostics))
    return cleanResult();
  return findingsResult(diagnostics, {
    status: "succeeded",
    semantic: diagnostics.some((item) => item.severity === "error") ? "blocking" : "warning"
  });
}
function readRenderedTree(outputDir, chartRoot) {
  const manifests = [];
  const walk2 = collectRenderedFiles(outputDir);
  const realChartRoot = canonicalChartRoot(chartRoot);
  let unreadable = 0;
  for (const renderedPath of walk2.files) {
    let content;
    try {
      content = fs10.readFileSync(renderedPath, "utf-8");
    } catch {
      unreadable += 1;
      continue;
    }
    const mapping = mapRenderedToSource({
      renderedContent: content,
      renderedPath,
      outputDir,
      chartRoot,
      realChartRoot
    });
    manifests.push({
      renderedPath,
      relativePath: path21.relative(outputDir, renderedPath),
      content,
      sourcePath: mapping.filePath,
      sourceMapped: mapping.mapped
    });
  }
  return { manifests, truncated: walk2.truncated, unreadable };
}
function coverageGap(chartRoot, rule, message) {
  return {
    id: `helm-render-${rule}`,
    message,
    filePath: chartYaml(chartRoot),
    line: 1,
    column: 1,
    severity: "info",
    semantic: "warning",
    tool: "helm-render",
    rule,
    fixable: false
  };
}
async function runIacPass(options) {
  const { chartRoot, cwd, outputDir } = options;
  const trivyCmd = await resolveToolCommandWithInstallFallback(cwd, "trivy");
  if (!trivyCmd) {
    const verdict = toolBinaryVerdict("trivy", cwd);
    return [
      coverageGap(chartRoot, "iac-pass-unavailable", `Rendered-manifest IaC checks did not run: ${describeUnavailability({
        tool: "trivy",
        installHint: TRIVY_INSTALL_HINT,
        outcome: verdict.outcome,
        cause: verdict.cause,
        elapsedMs: verdict.elapsedMs
      })}`)
    ];
  }
  const scan = await safeSpawnAsync(trivyCmd, [
    "config",
    // `--quiet` alone suppresses both the progress bar and log output.
    // `--no-progress` is NOT a `config` subcommand flag (unlike `fs`,
    // which does accept it) — trivy 0.73.0 exits 1 with 7662 bytes of
    // usage text on stdout ("FATAL unknown flag: --no-progress") when
    // it's passed here, which the exit-status check below now catches,
    // but the flag itself made every real invocation of this pass fail
    // before it ever scanned a rendered manifest (refs #1757; verified
    // against the real installed binary, not assumed).
    "--quiet",
    "--format",
    "json",
    "--severity",
    resolveSeverityFloor(cwd).join(","),
    outputDir
  ], {
    cwd,
    timeout: TRIVY_TIMEOUT_MS,
    deadlineAt: Date.now() + TRIVY_TIMEOUT_MS,
    resourceLabel: "helm-render-trivy",
    // The report is the whole rendered tree's misconfigurations; cap what we
    // hold in memory rather than trusting the chart's size (shape 9).
    maxOutputBytes: MAX_REPORT_BYTES
  });
  if (truncatedByOutputCap(scan)) {
    return [
      coverageGap(chartRoot, "iac-report-unreadable", `Rendered-manifest IaC checks did not run: the trivy report exceeded ${MAX_REPORT_BYTES} bytes and was truncated before parsing.`)
    ];
  }
  const scanOutcome = classifyRunOutcome({
    result: scan,
    output: scan.stdout,
    exitCodes: { ran: [] }
  });
  if (scanOutcome.kind !== "ran") {
    const why = scanOutcome.kind === "rejected-invocation" ? `rejected-invocation (exit ${scanOutcome.status})` : scanOutcome.kind;
    const detail = (scan.stderr || scan.error?.message || "no output").slice(0, 200);
    return [
      coverageGap(chartRoot, "iac-pass-failed", `Rendered-manifest IaC checks failed to complete (${why}): ${detail}`)
    ];
  }
  const sourceByRendered = new PathKeyedMap(normalizeMapKey);
  for (const manifest of options.manifests) {
    sourceByRendered.set(manifest.renderedPath, {
      filePath: manifest.sourcePath,
      detail: manifest.relativePath
    });
  }
  const report = parseRenderedTrivyOutput(scan.stdout || "", (target) => {
    const hit = sourceByRendered.get(path21.resolve(outputDir, target));
    return hit ?? {
      filePath: chartYaml(chartRoot),
      detail: target || "rendered manifest"
    };
  });
  if (!report.understood) {
    return [
      coverageGap(chartRoot, "iac-report-unreadable", `Rendered-manifest IaC checks produced no readable result (${report.problem}), so the manifests are UNSCANNED rather than clean.`)
    ];
  }
  return report.diagnostics;
}
function logRenderPass(filePath, chartRoot, startedAt, metadata) {
  logLatency({
    type: "phase",
    phase: "helm_render_pass",
    filePath,
    durationMs: Date.now() - startedAt,
    metadata: { chartRoot, ...metadata }
  });
}
function discardScratchDir(outputDir, filePath, remove = (target) => fs10.rmSync(target, { recursive: true, force: true })) {
  try {
    remove(outputDir);
  } catch (error) {
    logLatency({
      type: "phase",
      phase: "helm_render_scratch_leak",
      filePath,
      durationMs: 0,
      metadata: {
        outputDir,
        error: error instanceof Error ? error.message : String(error)
      }
    });
  }
}
async function renderAndValidate(chartRoot, cwd, filePath) {
  const startedAt = Date.now();
  const helmCmd = await resolveToolCommandWithInstallFallback(cwd, "helm");
  if (!helmCmd)
    return helmUnavailableResult(cwd);
  const outputDir = fs10.mkdtempSync(path21.join(scannerReportParentDir(), "pi-lens-helm-render-"));
  try {
    const render = await safeSpawnAsync(helmCmd, ["template", "pi-lens-render", chartRoot, "--output-dir", outputDir], {
      cwd,
      timeout: RENDER_TIMEOUT_MS,
      deadlineAt: Date.now() + RENDER_TIMEOUT_MS,
      resourceLabel: "helm-render",
      maxOutputBytes: MAX_RENDER_OUTPUT_BYTES
    });
    const renderOutput = [render.stdout, render.stderr].filter(Boolean).join("\n");
    const renderCapped = truncatedByOutputCap(render);
    if (killedForOutputCap(render)) {
      logRenderPass(filePath, chartRoot, startedAt, {
        outcome: "render-truncated",
        diagnostics: 1
      });
      return summarize([
        coverageGap(chartRoot, "render-truncated", `helm template produced more than ${MAX_RENDER_OUTPUT_BYTES} bytes and was stopped mid-render, so the rendered manifests are UNCHECKED rather than clean.`)
      ]);
    }
    const startupFailure = spawnFailureKind(render);
    if (startupFailure) {
      logRenderPass(filePath, chartRoot, startedAt, {
        outcome: "runner-failed",
        failureKind: startupFailure
      });
      return startupFailureResult(startupFailure, render);
    }
    const renderOutcome = classifyRunOutcome({
      result: render,
      output: renderOutput
    });
    if (renderOutcome.kind !== "ran" || renderOutcome.kind === "ran" && renderOutcome.status !== 0) {
      const ourFlag = rejectedOurInvocation(renderOutput);
      if (ourFlag) {
        logRenderPass(filePath, chartRoot, startedAt, {
          outcome: "runner-failed",
          failureKind: "invocation_rejected",
          flag: ourFlag
        });
        return failedResult2("invocation_rejected", `helm rejected pi-lens's own invocation (${ourFlag}); this is a helm/pi-lens compatibility problem, not a chart defect: ${renderOutput.trim().slice(0, 160)}`);
      }
      if (renderOutcome.kind === "did-not-run") {
        logRenderPass(filePath, chartRoot, startedAt, {
          outcome: "runner-failed",
          failureKind: renderOutcome.kind
        });
        const skipped2 = skipUnlessToolRan("helm-render", {
          result: render,
          output: renderOutput
        });
        if (skipped2)
          return skipped2;
      }
      const diagnostics2 = parseHelmTemplateFailure(renderOutput, chartRoot);
      if (renderCapped) {
        diagnostics2.push(coverageGap(chartRoot, "render-truncated", "helm template output was truncated, so this failure report may be incomplete."));
      }
      logRenderPass(filePath, chartRoot, startedAt, {
        outcome: "render-failed",
        diagnostics: diagnostics2.length
      });
      return summarize(diagnostics2);
    }
    const tree = readRenderedTree(outputDir, chartRoot);
    const diagnostics = [];
    for (const manifest of tree.manifests) {
      diagnostics.push(...checkManifestShape({
        renderedContent: manifest.content,
        renderedRelativePath: manifest.relativePath,
        sourcePath: manifest.sourcePath,
        sourceMapped: manifest.sourceMapped
      }));
    }
    if (renderCapped) {
      diagnostics.push(coverageGap(chartRoot, "render-output-truncated", `helm template printed more than ${MAX_RENDER_OUTPUT_BYTES} bytes and its stdout was truncated. The rendered manifests were still validated from disk; only helm's own progress output was lost.`));
    }
    if (tree.truncated) {
      diagnostics.push(coverageGap(chartRoot, "render-truncated", `This chart rendered more than ${MAX_RENDERED_FILES} manifests; only the first ${MAX_RENDERED_FILES} were validated, so the rest are UNCHECKED rather than clean.`));
    }
    if (tree.unreadable > 0) {
      diagnostics.push(coverageGap(chartRoot, "rendered-file-unreadable", `${tree.unreadable} rendered manifest(s) could not be read back from the scratch directory and are UNCHECKED rather than clean.`));
    }
    if (tree.manifests.length === 0) {
      diagnostics.push(coverageGap(chartRoot, "render-empty", "helm template succeeded but produced no manifests to validate, so this chart is UNVALIDATED rather than clean. Check whether the chart's values disable every template."));
    }
    const iacRequested = isTrivyEnabled(cwd);
    if (iacRequested) {
      diagnostics.push(...await runIacPass({
        chartRoot,
        cwd,
        outputDir,
        manifests: tree.manifests
      }));
    }
    logRenderPass(filePath, chartRoot, startedAt, {
      outcome: "rendered",
      manifests: tree.manifests.length,
      truncated: tree.truncated,
      unreadable: tree.unreadable,
      iacRequested,
      diagnostics: diagnostics.length
    });
    return summarize(diagnostics);
  } finally {
    discardScratchDir(outputDir, filePath);
  }
}
var helmRenderRunner = {
  id: "helm-render",
  appliesTo: ["yaml", "helm-template"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  timeoutMs: RENDER_TIMEOUT_MS + TRIVY_TIMEOUT_MS + 1e4,
  policySkip: (ctx) => helmRenderPolicySkip(helmWorkspaceRoot(ctx, resolveRunnerCwd(ctx, "helm-render"))),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "helm-render");
    const workspaceRoot = helmWorkspaceRoot(ctx, cwd);
    const policySkip = helmRenderPolicySkip(workspaceRoot);
    if (policySkip)
      return skipped(policySkip);
    const startDir = path21.dirname(path21.resolve(ctx.filePath));
    const discovered = findNearestDirWithMarker(startDir, "chartYamlPath");
    if (!discovered)
      return SKIPPED2;
    const chartRoot = path21.resolve(discovered);
    if (!isWithinIdentity(chartRoot, workspaceRoot))
      return SKIPPED2;
    const trustDenial = projectTrustDenialReason();
    if (trustDenial !== void 0) {
      logRenderPass(ctx.filePath, chartRoot, Date.now(), {
        outcome: "refused-untrusted"
      });
      return summarize([
        coverageGap(chartRoot, "render-untrusted", `Helm rendered-manifest validation did not run: ${trustDenial}. Rendering executes this chart's own templates, so it needs host trust in addition to the \`helm.renderValidation.enabled\` switch \u2014 and that switch is a tracked file a cloned repository can set for itself.`)
      ]);
    }
    const existing = inFlightByChartRoot2.get(chartRoot);
    if (existing)
      return existing;
    const promise = renderAndValidate(chartRoot, cwd, ctx.filePath).finally(() => {
      if (inFlightByChartRoot2.get(chartRoot) === promise)
        inFlightByChartRoot2.delete(chartRoot);
    });
    inFlightByChartRoot2.set(chartRoot, promise);
    return promise;
  }
};
var helm_render_default = helmRenderRunner;

// dist/clients/dispatch/runners/htmlhint.js
import * as path22 from "node:path";
var HTMLHINT_RULES = {
  "tag-pair": true,
  "attr-no-duplication": true,
  "tagname-lowercase": true,
  "doctype-first": false,
  "spec-char-escape": true,
  "id-unique": true
};
function parseHtmlhintOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path22.resolve(cwd, filePath);
  const lineRe = /^(.+?):(\d+):(\d+): (.+?) \[(error|warning)\/([^\]]+)\]/;
  for (const line of raw.split("\n")) {
    const match = line.match(lineRe);
    if (!match)
      continue;
    if (!pathsEqual(path22.resolve(cwd, match[1]), absTarget))
      continue;
    const lineNum = parseInt(match[2], 10);
    const col = parseInt(match[3], 10);
    const message = match[4].trim();
    const level = match[5];
    const rule = match[6].trim();
    const severity = level === "error" ? "error" : "warning";
    diagnostics.push({
      id: `htmlhint-${rule}-${lineNum}`,
      message,
      filePath,
      line: lineNum,
      column: col,
      severity,
      semantic: semanticFor(severity),
      tool: "htmlhint",
      rule,
      fixable: false
    });
  }
  return diagnostics;
}
var htmlhintRunner = {
  id: "htmlhint",
  appliesTo: ["html"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "htmlhint");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "htmlhint");
    if (!cmd) {
      return toolAbsentSkip(cwd, { id: "htmlhint" });
    }
    const rulesArg = Object.entries(HTMLHINT_RULES).flatMap(([rule, enabled]) => enabled === true ? [rule] : []).join(",");
    const result = await safeSpawnAsync(cmd, [
      "--rules",
      rulesArg,
      "--format",
      "unix",
      path22.resolve(cwd, ctx.filePath)
    ], { cwd });
    const output = result.stdout || result.stderr || "";
    const run = parseToolRun(
      "htmlhint",
      {
        result,
        output,
        // EXIT TABLE (HTMLHint 1.1 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
        exitCodes: { ran: [1, 2] }
      },
      (out) => entriesOnly(parseHtmlhintOutput(out, ctx.filePath, cwd)),
      // `--format unix` prints nothing for a clean file (fixture htmlhint/real).
      { silentWhenClean: true }
    );
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    return finishParsedRun({
      tool: "htmlhint",
      ctx,
      result,
      diagnostics,
      report: run.report,
      classify: (diagnostics2) => {
        const hasErrors = diagnostics2.some((d) => d.severity === "error");
        return {
          status: "failed",
          semantic: hasErrors ? "blocking" : "warning"
        };
      }
    });
  }
};
var htmlhint_default = htmlhintRunner;

// dist/clients/dispatch/runners/javac.js
import * as fs11 from "node:fs";
import * as path23 from "node:path";
var javac = createAvailabilityChecker("javac", ".exe");
function parseJavacOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const lines = raw.split(/\r?\n/);
  const absTarget = path23.resolve(cwd, filePath);
  for (const line of lines) {
    const match = line.match(/^(.*?\.java):(\d+):\s+(error|warning):\s+(.+)$/i);
    if (!match)
      continue;
    const [, reportedFile, lineStr, severityLabel, message] = match;
    if (!pathsEqual(path23.resolve(cwd, reportedFile.trim()), absTarget))
      continue;
    const severity = severityLabel.toLowerCase() === "error" ? "error" : "warning";
    const lineNum = Number.parseInt(lineStr, 10) || 1;
    diagnostics.push({
      id: `javac-${severity}-${lineNum}-${message}`,
      message: message.trim(),
      filePath,
      line: lineNum,
      column: 1,
      severity,
      // A standalone single-file javac run has no project classpath. It can
      // report useful syntax/type evidence, but it cannot prove a blocker.
      semantic: "warning",
      tool: "javac",
      rule: "compile",
      fixable: false
    });
  }
  return diagnostics;
}
function discardOutputDir(outputDir, filePath) {
  try {
    fs11.rmSync(outputDir, { recursive: true, force: true });
  } catch (error) {
    logLatency({
      type: "phase",
      phase: "javac_scratch_leak",
      filePath,
      durationMs: 0,
      metadata: {
        outputDir,
        error: error instanceof Error ? error.message : String(error)
      }
    });
  }
}
var javacRunner = {
  id: "javac",
  appliesTo: ["java"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "javac");
    const absPath = path23.resolve(cwd, ctx.filePath);
    if (hasToolConfig("javaBuild", path23.dirname(absPath), {
      ceiling: configCeiling(ctx.cwd, ctx.projectRoot)
    })) {
      ctx.log?.("javac: skipped \u2014 file is inside a Maven/Gradle project; a classpath-less compile would emit false positives");
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    if (!await javac.isAvailableAsync(cwd)) {
      return toolAbsentSkip(cwd, { checker: javac });
    }
    const cmd = javac.getCommand(cwd);
    if (!cmd) {
      return toolAbsentSkip(cwd, { checker: javac });
    }
    let outputDir;
    let noFolder = "";
    try {
      outputDir = fs11.mkdtempSync(path23.join(scannerReportParentDir(), "pi-lens-javac-"));
    } catch (error) {
      noFolder = error instanceof Error ? error.message : String(error);
    }
    const result = outputDir === void 0 ? {
      error: new Error(`no output folder: ${noFolder}`),
      status: null,
      stdout: "",
      stderr: ""
    } : await safeSpawnAsync(cmd, ["-Xlint:none", "-proc:none", "-d", outputDir, absPath], { cwd, timeout: 3e4 }).finally(() => discardOutputDir(outputDir, ctx.filePath));
    const raw = `${result.stdout ?? ""}
${result.stderr ?? ""}`.trim();
    const parsed = parseToolRun("javac", {
      result,
      output: raw,
      // EXIT TABLE (javac 21 docs https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (output) => entriesOnly(parseJavacOutput(output, ctx.filePath, cwd)));
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "javac",
      // #5258 known-good form: a compiler: exit 0 is "it compiled"; `Note:` lines at exit 0 are free-form.
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      classify: (diagnostics) => ({
        status: diagnostics.some((d) => d.severity === "error") ? "failed" : "succeeded",
        semantic: "warning"
      })
    });
  }
};
var javac_default = javacRunner;

// dist/clients/dispatch/runners/ktlint.js
import * as path24 from "node:path";
var KTLINT_EXIT_CODES = { ran: [1, 2, 3] };
var KTLINT_FILE = {
  fields: {
    file: { optional: "string" },
    errors: {
      list: {
        fields: {
          line: "number",
          column: "number",
          message: "string",
          rule: "string"
        }
      }
    }
  }
};
function parseResults(text, sink) {
  const list = sink.json(text, { list: KTLINT_FILE });
  if (list)
    return list;
  const single = sink.json(text, KTLINT_FILE);
  return single ? [single] : null;
}
function parseReporterDocument(raw, sink) {
  const lines = raw.split(/\r?\n/);
  const start = lines.findIndex((line) => /^\s*[[{]/.test(line));
  if (start < 0)
    return parseResults(raw, sink);
  for (let end = lines.length - 1; end >= start; end--) {
    if (!/[\]}]\s*$/.test(lines[end] ?? ""))
      continue;
    const results = parseResults(lines.slice(start, end + 1).join("\n"), sink);
    if (results)
      return results;
  }
  return null;
}
function parseKtlintOutput(raw, filePath, cwd, sink) {
  const parsed = parseReporterDocument(raw, sink);
  if (!parsed)
    return null;
  const autofix = getAutofixCapability("ktlint");
  const diagnostics = [];
  const absTarget = path24.resolve(cwd, filePath);
  for (const result of parsed) {
    if (result.file && !pathsEqual(path24.resolve(cwd, result.file), absTarget)) {
      continue;
    }
    for (const err of result.errors) {
      diagnostics.push({
        id: `ktlint-${err.rule}-${err.line}-${err.column}`,
        message: `[${err.rule}] ${err.message}`,
        filePath,
        line: err.line,
        column: err.column,
        severity: "warning",
        semantic: "warning",
        tool: "ktlint",
        rule: err.rule,
        fixable: true,
        autoFixAvailable: autofix?.safePipelineAutofix ?? false,
        fixKind: autofix?.fixKind === "none" ? void 0 : autofix?.fixKind
      });
    }
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
function ktlintPolicySkip(filePath, cwd, selected) {
  const policy = getLinterPolicyForCwd(filePath, cwd, selected);
  return policy && !policy.preferredRunners.includes("ktlint") ? "not-preferred" : void 0;
}
var ktlintRunner = {
  id: "ktlint",
  appliesTo: ["kotlin"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  skipTestFiles: false,
  policySkip: (ctx) => ktlintPolicySkip(ctx.filePath, resolveToolCwd("runner", "ktlint", ctx.filePath, ctx).cwd, ctx.configuredLint?.tools),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "ktlint");
    const policySkip = ktlintPolicySkip(ctx.filePath, cwd, ctx.configuredLint?.tools);
    if (policySkip)
      return skipped(policySkip);
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "ktlint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "ktlint" });
    const absPath = path24.resolve(cwd, ctx.filePath);
    const result = await safeSpawnAsync(cmd, ["--reporter=json", absPath], {
      cwd,
      timeout: 3e4
    });
    const run = parseToolRun("ktlint", { result, exitCodes: KTLINT_EXIT_CODES }, (output, sink) => (
      // #5258: text that is no reporter document is `null`, not `[]`.
      parseKtlintOutput(output, ctx.filePath, cwd, sink)
    ), { parseStreams: "stdout-else-stderr" });
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "ktlint",
      ctx,
      result,
      diagnostics: run.diagnostics,
      report: run.report
    });
  }
};
var ktlint_default = ktlintRunner;

// dist/clients/dispatch/runners/lsp.js
var LSP_SPAWN_BUDGET_MS = RUNTIME_CONFIG.pipeline.lspSpawnBudgetMs;
var LSP_DIAGNOSTICS_WAIT_MS = 2500;
var MAX_CODE_ACTION_TITLES = 3;
var LSP_COLD_SPAWN_MARGIN_MS = 5e3;
var LSP_RUNNER_TIMEOUT_MS = Math.max(LSP_SPAWN_BUDGET_MS, ...LSP_SERVERS.map((server) => server.clientWaitTimeoutMs ?? 0)) + LSP_DIAGNOSTICS_WAIT_MS + LSP_COLD_SPAWN_MARGIN_MS;
function normalizeActionTitle(title) {
  return title.replace(/\s+/g, " ").trim();
}
function buildCodeActionSuggestion(actions = []) {
  if (!actions.length)
    return void 0;
  const quickFixes = actions.filter((action) => action.kind?.startsWith("quickfix"));
  if (!quickFixes.length)
    return void 0;
  const titles = Array.from(new Set(quickFixes.map((action) => normalizeActionTitle(action.title)).filter((title) => title.length > 0))).slice(0, MAX_CODE_ACTION_TITLES);
  if (!titles.length)
    return void 0;
  return `LSP quick fixes: ${titles.join("; ")}`;
}
var lspRunner = {
  id: "lsp",
  // Derived from LANGUAGE_POLICY, never hand-maintained: the copy this
  // replaced had drifted (fish was lspCapable but absent, so getForKind
  // answered that no LSP runs on fish). Registering a language as lspCapable
  // is now the only step this seam needs (#1545).
  appliesTo: getLspCapableKinds(),
  priority: PRIORITY.LSP_PRIMARY,
  timeoutMs: LSP_RUNNER_TIMEOUT_MS,
  async run(ctx) {
    const diagnosticPath = resolveRunnerPath(ctx.cwd, ctx.filePath);
    if (ctx.pi.getFlag("no-lsp")) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const lspService = getLSPService();
    if (!lspService.supportsLSP(ctx.filePath)) {
      const { disabledServerIds: disabledPrimaryServerIds } = disabledPrimaries(ctx.filePath);
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        ...disabledPrimaryServerIds.length > 0 ? {
          primaryUnavailableCause: "disabled",
          disabledPrimaryServerIds
        } : { skipReason: "no-files-matched" }
      };
    }
    let lspDiags = [];
    let primaryRowsUnplaceable = false;
    let serverFailed = false;
    let lspClientReady = true;
    let diagnosticsInconclusive = false;
    let inconclusiveServerIds = [];
    let inconclusiveReason;
    let primaryUnavailable;
    let unconfirmedServerIds = [];
    let deferredServerIds = [];
    let deferredWarmServerIds = [];
    let warmGapServerIds = [];
    let answeredServerIds = [];
    let primaryAnswered = false;
    let primaryAnswerStale = false;
    let usedWarmAttach = false;
    let incumbentProjectIdentity;
    let failureReason = "";
    const readStamp = performance.now();
    const content = readFileContent(ctx.filePath);
    if (!content) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    if (exceedsLspSyncLimits(content).tooLarge) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const auxiliaryServerIds = enabledAuxiliaryLspServerIds((f, filePath) => ctx.pi.getFlag(f, filePath), ctx.filePath);
    try {
      const attached = await tryWarmAttachedDiagnostics(
        ctx.filePath,
        content,
        Math.max(LSP_SPAWN_BUDGET_MS, LSP_DIAGNOSTICS_WAIT_MS),
        "per-edit",
        auxiliaryServerIds,
        ctx.sessionId,
        // #6433: this judged per-edit touch is a saved touch on the local
        // path; carry the same declaration over warm attach.
        true
      );
      const warmAnswer = attached?.available ? dropExcludedServers(attached.response, configDisabledAuxiliaryLspServerIds((f, filePath) => ctx.pi.getFlag(f, filePath), ctx.filePath)) : void 0;
      const answer = warmAnswer?.deferredServerIds?.length ? void 0 : warmAnswer;
      const warmTouch = (warm) => ({
        diags: warm.diagnostics,
        // #5008: `confirmation` is what says the PRIMARY answered
        // (`primaryAnswered` below). The incumbent's DTO carries it for
        // exactly this reason, and dropping it here would read every warm
        // answer as a primary that never completed its policy — the #1179
        // side-channel loss class, one field further on.
        ...warm.confirmation !== void 0 && {
          confirmation: warm.confirmation
        },
        ...warm.unconfirmedServerIds !== void 0 && {
          unconfirmedServerIds: warm.unconfirmedServerIds
        },
        ...warm.answeredServerIds !== void 0 && {
          answeredServerIds: warm.answeredServerIds
        },
        // #6083: the incumbent's shared primary-answer verdict
        // crosses as a DTO field; an older incumbent's
        // confirmation stands in for it.
        primaryAnswered: touchPrimaryAnswered(warm),
        ...warm.skipReason === "outside-project-root" && {
          skipReason: "outside-project-root"
        },
        // #5030: the incumbent's content binding, so a stale-bound answer
        // takes the same withholding below as a local one. An incumbent
        // that sends none reads as not current (`warmAnswerBinding`).
        binding: warmAnswerBinding(warm)
      });
      let usedWarmFallback = false;
      let touched;
      if (answer) {
        touched = warmTouch(answer);
      } else {
        const localTouched = await lspService.touchFile(ctx.filePath, content, {
          diagnostics: "document",
          collectDiagnostics: true,
          clientScope: auxiliaryServerIds.length > 0 ? "with-auxiliary" : "primary",
          auxiliaryServerIds,
          maxClientWaitMs: LSP_SPAWN_BUDGET_MS,
          maxDiagnosticsWaitMs: LSP_DIAGNOSTICS_WAIT_MS,
          source: "dispatch-lsp-runner",
          // #6173 r2: this judged touch is a saved touch — one file,
          // caller-initiated, bytes just written to disk and now
          // judged — joining the #3405 invariant's enumerated saved
          // callers. It is the only foreground path that reaches
          // auxiliary servers (the pipeline's saved touch is
          // primary-scoped), so a save-only auxiliary (fallow,
          // whose change answer arrives via didSave) answers here
          // and nowhere else. Background touches (sweep, cascade,
          // warm-up) keep `saved` unset and send no save.
          saved: true,
          readStamp,
          sessionId: ctx.sessionId
        });
        const localBinding = readBoundToCurrentDisk(localTouched);
        const localRows = localTouched !== void 0 && localBinding !== false ? localTouched : void 0;
        const localAnswered = localTouched?.answeredServerIds ?? [];
        const localAnsweredSet = new Set(localAnswered);
        const localContributorRows = localRows ?? (localTouched !== void 0 && localTouched.inconclusive === true && localTouched.inconclusiveReason !== "primary-unavailable" ? localTouched : void 0);
        const localAuxAnswered = localContributorRows?.answeredServerIds ?? [];
        const localAuxAnsweredSet = new Set(localAuxAnswered);
        const localAuxRows = (localContributorRows?.diags ?? []).filter((d) => d.serverId !== void 0 && localAuxAnsweredSet.has(d.serverId));
        const retainWarm = warmAnswer !== void 0 && warmAnswerBinding(warmAnswer).boundToCurrentDisk !== false && (localTouched === void 0 || localBinding === false || localTouched.skipReason === "outside-project-root" || localTouched.inconclusive === true && (localTouched.inconclusiveReason === "primary-unavailable" || localTouched.diags.length === 0 && warmAnswer.diagnostics.length > 0));
        if (retainWarm && warmAnswer !== void 0) {
          const warmBase = warmTouch(warmAnswer);
          const warmAnswered = warmBase.answeredServerIds ?? [];
          const answered3 = [.../* @__PURE__ */ new Set([...warmAnswered, ...localAuxAnswered])];
          const answeredSet = new Set(answered3);
          const unconfirmed = [
            .../* @__PURE__ */ new Set([
              ...warmBase.unconfirmedServerIds ?? [],
              ...localRows?.unconfirmedServerIds ?? []
            ])
          ].filter((id) => !answeredSet.has(id));
          touched = {
            ...warmBase,
            diags: [
              ...warmBase.diags.filter((d) => d.serverId === void 0 || !localAuxAnsweredSet.has(d.serverId)),
              ...localAuxRows
            ],
            unconfirmedServerIds: unconfirmed,
            answeredServerIds: answered3
          };
          usedWarmFallback = true;
        } else {
          deferredWarmServerIds = warmAnswer?.deferredServerIds ?? [];
          warmGapServerIds = [
            .../* @__PURE__ */ new Set([
              ...warmAnswer?.unconfirmedServerIds ?? [],
              ...deferredWarmServerIds
            ])
          ];
          touched = localTouched;
          if (warmAnswer !== void 0 && localTouched !== void 0) {
            const warmBinding = warmAnswerBinding(warmAnswer).boundToCurrentDisk;
            const retainedWarmServers = new Set(warmBinding !== false ? (warmAnswer.answeredServerIds ?? []).filter((id) => !localAnsweredSet.has(id)) : []);
            const warmRowsRetained = retainedWarmServers.size > 0 ? warmAnswer.diagnostics.filter((d) => d.serverId !== void 0 && retainedWarmServers.has(d.serverId)) : [];
            const carriedAnswered = [
              .../* @__PURE__ */ new Set([...localAnswered, ...retainedWarmServers])
            ];
            const carriedAnsweredSet = new Set(carriedAnswered);
            const warmGapIds = [
              ...warmAnswer.unconfirmedServerIds ?? [],
              ...warmAnswer.deferredServerIds ?? []
            ].filter((id) => !localAnsweredSet.has(id) && !retainedWarmServers.has(id));
            if (warmRowsRetained.length > 0 || warmGapIds.length > 0 || retainedWarmServers.size > 0) {
              touched = {
                ...localTouched,
                diags: [...localTouched.diags, ...warmRowsRetained],
                ...carriedAnswered.length > 0 && {
                  answeredServerIds: carriedAnswered
                },
                unconfirmedServerIds: [
                  .../* @__PURE__ */ new Set([
                    ...localTouched.unconfirmedServerIds ?? [],
                    ...warmGapIds
                  ])
                ].filter((id) => !carriedAnsweredSet.has(id)),
                deferredServerIds: (localTouched.deferredServerIds ?? []).filter((id) => !carriedAnsweredSet.has(id))
              };
            }
          }
        }
      }
      usedWarmAttach = answer !== void 0 || usedWarmFallback;
      incumbentProjectIdentity = (usedWarmFallback ? warmAnswer : answer)?.projectIdentity;
      if (touched?.skipReason === "outside-project-root")
        return skipped("outside-project-root");
      if (touched === void 0) {
        lspClientReady = false;
      } else {
        lspDiags = touched.diags;
        diagnosticsInconclusive = touched.inconclusive === true;
        inconclusiveServerIds = touched.inconclusiveServerIds ?? [];
        inconclusiveReason = touched.inconclusiveReason;
        if (touched.inconclusiveReason === "primary-unavailable") {
          const disabledPrimaryServerIds = touched.disabledPrimaryServerIds ?? [];
          primaryUnavailable = {
            primaryUnavailableCause: touched.primaryUnavailableCause ?? primaryUnavailableCause(inconclusiveServerIds, disabledPrimaryServerIds),
            ...disabledPrimaryServerIds.length > 0 && {
              disabledPrimaryServerIds
            }
          };
        }
        unconfirmedServerIds = [
          .../* @__PURE__ */ new Set([
            ...touchCoverageGap(touched),
            ...diagnosticsInconclusive ? inconclusiveServerIds : []
          ])
        ];
        deferredServerIds = touched.deferredServerIds ?? [];
        answeredServerIds = touched.answeredServerIds ?? [];
        const pastEof = findingsPastEof({
          store: "lsp-runner",
          cwd: ctx.cwd,
          filePath: ctx.filePath,
          findings: lspDiags,
          lineOf: (d) => d.range?.start?.line === void 0 ? void 0 : d.range.start.line + 1,
          ...!usedWarmAttach && { resync: resyncDocumentOnPastEof }
        });
        const auxiliary = new Set(auxiliaryServerIds);
        const staleAuxiliaries = new Set(pastEof.flatMap((d) => d.serverId !== void 0 && auxiliary.has(d.serverId) ? [d.serverId] : []));
        if (staleAuxiliaries.size > 0) {
          lspDiags = lspDiags.flatMap((d) => d.serverId !== void 0 && staleAuxiliaries.has(d.serverId) ? [] : [d]);
          unconfirmedServerIds = [
            .../* @__PURE__ */ new Set([...unconfirmedServerIds, ...staleAuxiliaries])
          ];
          answeredServerIds = answeredServerIds.flatMap((id) => staleAuxiliaries.has(id) ? [] : [id]);
        }
        const placed = (d) => d.range?.start?.line !== void 0;
        const malformedAuxiliaries = new Set(lspDiags.flatMap((d) => !placed(d) && d.serverId !== void 0 && auxiliary.has(d.serverId) ? [d.serverId] : []));
        if (malformedAuxiliaries.size > 0) {
          lspDiags = lspDiags.filter((d) => d.serverId === void 0 || !malformedAuxiliaries.has(d.serverId));
          unconfirmedServerIds = [
            .../* @__PURE__ */ new Set([...unconfirmedServerIds, ...malformedAuxiliaries])
          ];
          answeredServerIds = answeredServerIds.filter((id) => !malformedAuxiliaries.has(id));
        }
        primaryRowsUnplaceable = lspDiags.some((d) => !placed(d));
        primaryAnswerStale = readBoundToCurrentDisk(touched) === false || pastEof.some((d) => d.serverId === void 0 || !auxiliary.has(d.serverId));
        primaryAnswered = touchPrimaryAnswered(touched) && !primaryAnswerStale;
        if (primaryAnswerStale) {
          const namesStaleContributor = diagnosticsInconclusive && touched.inconclusiveReason !== "primary-unavailable";
          const unconfirmed = new Set(unconfirmedServerIds);
          const currentContentDiags = [];
          for (const diagnostic of lspDiags) {
            if (namesStaleContributor && diagnostic.serverId !== void 0 && !unconfirmed.has(diagnostic.serverId)) {
              currentContentDiags.push(diagnostic);
            }
          }
          lspDiags = currentContentDiags;
          if (!namesStaleContributor)
            answeredServerIds = [];
        }
      }
    } catch (err) {
      serverFailed = true;
      failureReason = err instanceof Error ? err.message : String(err);
      if (failureReason.includes("spawn") || failureReason.includes("exited") || failureReason.includes("connection") || failureReason.includes("JSON RPC")) {
        logExtension({
          subsystem: "lsp-runner",
          message: `LSP server failed for ${diagnosticPath}: ${failureReason}`,
          metadata: { filePath: diagnosticPath }
        });
      }
    }
    let withheldNotice;
    if (lspDiags.length > 0) {
      const declared = await detectPythonTargetVersion(diagnosticPath);
      const { kept, dropped } = partitionOutrankedPythonCompileVerdicts(lspDiags, declared);
      if (dropped > 0 && declared) {
        recordPythonCompileVerdictDrop(diagnosticPath, declared, dropped);
        lspDiags = kept;
        withheldNotice = describePythonCompileWithheld(dropped, declared);
      }
    }
    if (serverFailed) {
      return faultResult({ kind: "server_error", failureMessage: failureReason }, {
        id: `lsp:server-error:0`,
        message: `LSP server failed: ${failureReason}`,
        filePath: diagnosticPath,
        line: 1,
        column: 1,
        tool: "lsp"
      });
    }
    if (!lspClientReady) {
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        primaryUnavailableCause: "unstarted",
        ...warmGapServerIds.length > 0 && {
          unconfirmedServerIds: warmGapServerIds
        }
      };
    }
    if (diagnosticsInconclusive && lspDiags.length === 0) {
      const answeredSet = new Set(answeredServerIds);
      const skipUnconfirmedServerIds = [
        .../* @__PURE__ */ new Set([
          ...inconclusiveReason !== "primary-unavailable" ? inconclusiveServerIds : [],
          ...deferredWarmServerIds.filter((id) => !answeredSet.has(id))
        ])
      ];
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        ...inconclusiveReason !== void 0 && {
          inconclusiveReason
        },
        ...skipUnconfirmedServerIds.length > 0 && {
          unconfirmedServerIds: skipUnconfirmedServerIds
        },
        // #5727: the run has no verdict, but these servers answered clean.
        ...answeredServerIds.length > 0 && {
          answeredServerIds: [...answeredServerIds]
        },
        ...primaryUnavailable,
        // #6098: every primary was refused by project trust. The skip states
        // its reason, so the coverage notice names it instead of the generic
        // "missing, timed out, or failed" sentence. A mix keeps the generic
        // notice: the cause on the row still names the refusal.
        ...primaryUnavailable?.primaryUnavailableCause === "trustRefused" && {
          skipReason: "trust-refused"
        }
      };
    }
    const answered2 = answeredServerIds.length > 0 && {
      answeredServerIds: [...answeredServerIds]
    };
    const checkWith = (fields2) => primaryAnswered ? checkCompleted() : checkUnchecked(deferredServerIds.length > 0 ? {
      status: "deferred",
      diagnostics: [],
      semantic: "none",
      ...fields2
    } : {
      status: "skipped",
      diagnostics: [],
      semantic: "none",
      ...fields2
    });
    if (lspDiags.length === 0) {
      const fields2 = deferredServerIds.length > 0 ? {
        unconfirmedServerIds: [...unconfirmedServerIds],
        deferredServerIds: [...deferredServerIds],
        ...answered2
      } : unconfirmedServerIds.length > 0 ? { unconfirmedServerIds: [...unconfirmedServerIds], ...answered2 } : {
        rawOutput: "no-diagnostics",
        ...withheldNotice !== void 0 && { withheldNotice },
        ...answered2
      };
      return finishLaneRun({
        findings: [],
        check: checkWith(
          // The unchecked answer names the gap, not the clean run's output.
          deferredServerIds.length > 0 || unconfirmedServerIds.length > 0 ? fields2 : { ...answered2 }
        ),
        fields: fields2
      });
    }
    const rawValidLspDiags = lspDiags.filter((d) => d.range?.start?.line !== void 0);
    if (rawValidLspDiags.length === 0) {
      return withVerdictFields(faultSkip("report-unreadable"), {
        ...unconfirmedServerIds.length > 0 && {
          unconfirmedServerIds: [...unconfirmedServerIds]
        },
        ...answered2
      });
    }
    const validLspDiags = (await demoteLanguageServerRows(rawValidLspDiags, {
      filePath: diagnosticPath,
      cwd: ctx.cwd,
      ...!usedWarmAttach && { service: lspService },
      ...incumbentProjectIdentity !== void 0 && {
        identityCache: /* @__PURE__ */ new Map([[diagnosticPath, incumbentProjectIdentity]])
      }
    })).rows;
    const fixSuggestionByIndex = /* @__PURE__ */ new Map();
    const blockingDiagIndexes = rawValidLspDiags.map((d, idx) => ({ d, idx })).filter(({ d }) => d.severity === 1).slice(0, WARM_CODE_ACTION_LOOKUP_LIMIT);
    if (usedWarmAttach) {
      const ranges = blockingDiagIndexes.map(({ d }) => ({
        start: d.range.start,
        end: d.range.end ?? d.range.start
      }));
      const result = await tryWarmAttachedCodeActions(ctx.filePath, contentHash(content), ranges, LSP_DIAGNOSTICS_WAIT_MS);
      if (result?.available) {
        result.response.actions.forEach((actions, responseIndex) => {
          const diagnosticIndex = blockingDiagIndexes[responseIndex]?.idx;
          const suggestion = buildCodeActionSuggestion(actions);
          if (diagnosticIndex !== void 0 && suggestion) {
            fixSuggestionByIndex.set(diagnosticIndex, suggestion);
          }
        });
      }
    } else {
      await Promise.all(blockingDiagIndexes.map(async ({ d, idx }) => {
        try {
          const start = d.range.start;
          const end = d.range.end ?? d.range.start;
          const actions = await lspService.codeAction(ctx.filePath, start.line, start.character, end.line, end.character);
          const suggestion = buildCodeActionSuggestion(actions);
          if (suggestion) {
            fixSuggestionByIndex.set(idx, suggestion);
          }
        } catch {
        }
      }));
    }
    const diagnostics = convertLspDiagnostics(validLspDiags, diagnosticPath, { fixSuggestionByIndex });
    const rawRangeByDiagnostic = new Map(diagnostics.map((d, i) => [d, validLspDiags[i]?.range]));
    const retaggedDiagnostics = retagAuxiliaryDiagnostics(diagnostics, validLspDiags, content, { cwd: ctx.cwd, fileRole: ctx.fileRole });
    const keptDiagnostics = [];
    const outOfEditScope = [];
    for (const d of retaggedDiagnostics) {
      const range = ctx.blockingOnly && d.tool === "ast-grep" && d.semantic === "blocking" ? rawRangeByDiagnostic.get(d) : void 0;
      const inScope = range === void 0 || spanOverlapsModifiedRanges(range.start.line + 1, (range.end?.line ?? range.start.line) + 1, ctx.modifiedRanges);
      (inScope ? keptDiagnostics : outOfEditScope).push(d);
    }
    const hasErrors = keptDiagnostics.some((d) => d.semantic === "blocking");
    const deferred = deferredServerIds.length > 0 && !primaryAnswered;
    const fields = {
      ...inconclusiveReason !== void 0 && { inconclusiveReason },
      ...unconfirmedServerIds.length > 0 && {
        unconfirmedServerIds: [...unconfirmedServerIds]
      },
      ...deferredServerIds.length > 0 && {
        deferredServerIds: [...deferredServerIds]
      },
      ...answeredServerIds.length > 0 && {
        answeredServerIds: [...answeredServerIds]
      },
      ...outOfEditScope.length > 0 && { outOfEditScope },
      ...withheldNotice !== void 0 && { withheldNotice }
    };
    return finishLaneRun({
      findings: keptDiagnostics,
      // No finding means no blocking one: deferred, or clean. A primary row the
      // lane could not place withdraws the claim that it read the answer.
      check: primaryRowsUnplaceable && primaryAnswered ? checkUnchecked(faultSkip("report-unreadable")) : checkWith(fields),
      fields,
      classify: () => ({
        status: hasErrors ? "failed" : deferred ? "deferred" : "succeeded",
        semantic: hasErrors ? "blocking" : "warning"
      })
    });
  }
};
var lsp_default = lspRunner;

// dist/clients/dispatch/runners/markdownlint.js
import * as path26 from "node:path";

// dist/clients/dispatch/runners/utils/markdownlint-api.js
import * as fs12 from "node:fs";
import * as path25 from "node:path";
var PACKAGE_NAME = "markdownlint-cli2";
function locateCli2Entry(command) {
  const shim = /[\\/]/.test(command) ? command : findCommandOnPath(command, process.platform === "win32");
  if (!shim)
    return null;
  const shimDir = path25.dirname(shim);
  const candidates = [
    path25.join(shimDir, "..", PACKAGE_NAME),
    path25.join(shimDir, "node_modules", PACKAGE_NAME)
  ];
  candidates.push(path25.dirname(realpathOrResolve(shim)));
  for (const dir of candidates) {
    try {
      const read = readProjectJson(path25.join(dir, "package.json"));
      if (read.kind !== "ok")
        continue;
      const manifest = read.value;
      if (manifest.name !== PACKAGE_NAME)
        continue;
      const root = manifest.exports && typeof manifest.exports === "object" ? manifest.exports["."] : manifest.exports;
      if (typeof root !== "string")
        continue;
      const entry = path25.resolve(dir, root);
      if (fs12.statSync(entry).isFile())
        return entry;
    } catch {
    }
  }
  return null;
}
function markdownlintNoFixInvocation(options) {
  const entry = locateCli2Entry(options.command);
  if (!entry) {
    recordDegradationOnce({
      kind: "markdownlint-api-unavailable",
      subject: options.command,
      reason: 'no markdownlint-cli2 package sits beside it; linting by spawn, where a project "fix": true can still rewrite the file'
    });
    return { command: options.command, args: options.args };
  }
  return {
    command: process.execPath,
    args: [
      resolvePackagePath(import.meta.url, "config/markdownlint/run-no-fix.mjs"),
      entry,
      options.cwd,
      ...options.args
    ]
  };
}

// dist/clients/dispatch/runners/markdownlint.js
var MARKDOWNLINT_EXIT_CODES = { ran: [1] };
var MARKDOWNLINT_FIXABLE_RULES = /* @__PURE__ */ new Set([
  "MD001",
  "MD004",
  "MD005",
  "MD007",
  "MD009",
  "MD010",
  "MD011",
  "MD012",
  "MD014",
  "MD018",
  "MD019",
  "MD020",
  "MD021",
  "MD022",
  "MD023",
  "MD026",
  "MD027",
  "MD030",
  "MD031",
  "MD032",
  "MD034",
  "MD037",
  "MD038",
  "MD039",
  "MD044",
  "MD047",
  "MD049",
  "MD050",
  "MD053",
  "MD058"
]);
var MARKDOWNLINT_FINDING = /^(.*?):(\d+)(?::(\d+))?\s+(?:error|warning)?\s*([A-Za-z][\w-]*(?:\/[\w-]+)*)\s+(.+)$/;
function parseMarkdownlintOutput(raw, filePath, cwd) {
  const absTarget = path26.resolve(cwd, filePath);
  return readReportLines(raw, (line) => {
    if (line.startsWith("Summary: "))
      return REPORT_LINE;
    const match = line.match(MARKDOWNLINT_FINDING);
    if (!match)
      return void 0;
    const [, reported, lineNum, col, ruleCode, message] = match;
    if (reported && !pathsEqual(path26.resolve(cwd, reported), absTarget))
      return REPORT_LINE;
    const ruleName = ruleCode.split("/")[0];
    const fixable = MARKDOWNLINT_FIXABLE_RULES.has(ruleName);
    return {
      id: `markdownlint-${lineNum}-${ruleName}`,
      message: `[${ruleCode}] ${message}`,
      filePath,
      line: Number(lineNum),
      column: col ? Number(col) : 1,
      severity: "warning",
      semantic: "warning",
      tool: "markdownlint",
      rule: ruleName,
      fixable,
      fixSuggestion: fixable ? "Run `markdownlint-cli2 --fix` to apply the deterministic auto-correction for this rule." : void 0
    };
  });
}
var markdownlintRunner = {
  id: "markdownlint",
  appliesTo: ["markdown"],
  priority: PRIORITY.DOC_QUALITY,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "markdownlint");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "markdownlint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "markdownlint" });
    const configArgs = markdownlintConfigArgs(cwd);
    const target = optionSafeTargetArg(cwd, ctx.filePath);
    const scope = markdownlintTargetScope(cwd, target);
    const args = [...scope.flags, ...configArgs, target, ...scope.excludes];
    const invocation = markdownlintNoFixInvocation({ command: cmd, cwd, args });
    const result = await safeSpawnAsync(invocation.command, invocation.args, {
      timeout: 15e3,
      cwd
    });
    const raw = `${result.stdout ?? ""}${result.stderr ?? ""}`;
    const run = parseToolRun(
      "markdownlint",
      { result, output: raw, exitCodes: MARKDOWNLINT_EXIT_CODES },
      // ADR 0009: the finding is attributed to the dispatched path; the parser
      // resolves the tool's project-relative report against the spawn cwd.
      (out) => parseMarkdownlintOutput(out, ctx.filePath, cwd)
    );
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    const verdict = finishParsedRun({
      tool: "markdownlint",
      ctx,
      result,
      diagnostics,
      report: run.report,
      classify: () => ({ status: "succeeded", semantic: "warning" })
    });
    const linted = isPlainCli2Target(target) && /^Linting: [1-9]/m.test(result.stdout ?? "");
    if (verdict.status === "succeeded" && diagnostics.length === 0 && !linted) {
      return skipped("no-files-matched");
    }
    return verdict;
  }
};
var markdownlint_default = markdownlintRunner;

// dist/clients/dispatch/runners/mypy.js
import path27, { delimiter } from "node:path";
var MYPY_EXIT_CODES = { ran: [1, 2] };
function parseMypyOutput(raw, fallbackPath, cwd) {
  return readReportLines(raw, (line) => {
    const match = line.match(/^(.+?):(\d+)(?::(\d+))?:\s*(error|warning|note):\s*(.+?)(?:\s+\[([^\]]+)\])?$/);
    if (!match)
      return void 0;
    const [, file, lineNum, col, level, message, errorCode] = match;
    if (!lineNum || !level || !message)
      return void 0;
    if (level === "note")
      return REPORT_LINE;
    const severity = level === "error" ? "error" : "warning";
    const rule = errorCode ?? "mypy";
    const filePath = file && file.trim() ? path27.isAbsolute(file) ? file : path27.resolve(cwd, file) : fallbackPath;
    return {
      id: `mypy-${lineNum}-${rule}`,
      message: errorCode ? `[${errorCode}] ${message}` : message,
      filePath,
      line: Number(lineNum),
      column: col ? Number(col) : 1,
      severity,
      semantic: semanticFor(severity),
      tool: "mypy",
      rule,
      defectClass: "correctness"
    };
  });
}
function searchPathEnv(cwd, packageDir) {
  if (packageDir === cwd)
    return void 0;
  const own = process.env.MYPYPATH;
  return {
    MYPYPATH: own ? [packageDir, own].join(delimiter) : packageDir
  };
}
var mypyRunner = {
  id: "mypy",
  appliesTo: ["python"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  requiresConfig: (cwd) => hasToolConfig("mypy", cwd),
  async run(ctx) {
    const resolution = resolveRunnerCwdWithReason(ctx, "mypy");
    const cwd = resolution.cwd;
    const packageDir = resolution.packageDir ?? cwd;
    if (!mypyRunner.requiresConfig?.(cwd)) {
      return skipped("not-configured");
    }
    const cmd = await resolveToolCommandWithInstallFallback(packageDir, "mypy");
    if (!cmd)
      return toolAbsentSkip(packageDir, { id: "mypy" });
    const env = searchPathEnv(cwd, packageDir);
    const result = await safeSpawnAsync(
      cmd,
      // #6205 F23: `--no-pretty` beats a config's `pretty = True`, whose
      // indented source excerpt can hold a finding-shaped line that makes
      // the line grammar refuse the whole report.
      [
        "--no-error-summary",
        "--no-pretty",
        "--show-column-numbers",
        ctx.filePath
      ],
      { timeout: 3e4, cwd, ...env && { env } }
    );
    const raw = `${result.stdout ?? ""}${result.stderr ?? ""}`;
    const run = parseToolRun(
      "mypy",
      { result, output: result.stdout, exitCodes: MYPY_EXIT_CODES },
      (out) => parseMypyOutput(out, ctx.filePath, cwd),
      // mypy prints nothing for a clean file (fixture mypy/real, clean run).
      { parseOutput: raw, silentWhenClean: true }
    );
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    return finishParsedRun({
      tool: "mypy",
      ctx,
      result,
      diagnostics,
      report: run.report
    });
  }
};
var mypy_default = mypyRunner;

// dist/clients/dispatch/runners/oxlint.js
import * as path28 from "node:path";
var MAX_OXLINT_OUTPUT_BYTES = 8 * 1024 * 1024;
var OXLINT_NO_FILES = /* @__PURE__ */ Symbol("oxlint-no-files");
var OXLINT_NO_FILES_UNCONFIRMED = /* @__PURE__ */ Symbol("oxlint-no-files-unconfirmed");
var OXLINT_NO_FILES_BANNER = "No files found to lint. Please check your paths and ignore patterns.";
var OXLINT_NO_FILES_REPORT_KEYS = /* @__PURE__ */ new Set([
  "diagnostics",
  "number_of_files",
  "number_of_rules",
  "threads_count",
  "start_time"
]);
function resolveLocalVp(cwd) {
  return localBinPath(findLocalBinUpwards("vp", cwd)) ?? null;
}
async function resolveVitePlusCommand(packageDir, cwd) {
  const local = resolveLocalVp(packageDir);
  if (local)
    return local;
  return resolveToolCommandWithInstallFallback(cwd, "vp");
}
function oxlintPolicySkip(packageDir, selected) {
  return getJstsLintPolicyForCwd(packageDir, selected).preferredRunners.includes("oxlint") ? void 0 : "not-preferred";
}
var oxlintRunner = {
  id: "oxlint",
  appliesTo: ["jsts"],
  priority: PRIORITY.LINT_SECONDARY,
  skipTestFiles: false,
  policySkip(ctx) {
    const resolution = resolveToolCwd("runner", "oxlint", ctx.filePath, ctx);
    return oxlintPolicySkip(resolution.packageDir ?? resolution.cwd, ctx.configuredLint?.tools);
  },
  async run(ctx) {
    const resolution = resolveRunnerCwdWithReason(ctx, "oxlint");
    const cwd = resolution.cwd;
    const packageDir = resolution.packageDir ?? cwd;
    const policySkip = oxlintPolicySkip(packageDir, ctx.configuredLint?.tools);
    if (policySkip)
      return skipped(policySkip);
    let cmd = null;
    let args;
    if (hasToolConfig("vitePlus", packageDir)) {
      cmd = await resolveVitePlusCommand(packageDir, cwd);
    }
    const target = optionSafeTargetArg(cwd, ctx.filePath);
    if (cmd) {
      args = ["lint", "--format", "json", target];
    } else {
      cmd = await resolveToolCommandWithInstallFallback(packageDir, "oxlint");
      args = ["--format", "json", target];
    }
    if (!cmd) {
      return toolAbsentSkip(packageDir, { id: "oxlint" });
    }
    const result = await safeSpawnAsync(cmd, args, {
      cwd,
      timeout: 3e4,
      maxOutputBytes: MAX_OXLINT_OUTPUT_BYTES
    });
    const stdout = result.stdout ?? "";
    const stderr = result.stderr ?? "";
    const parsedOutput = stdout + stderr;
    const noFilesDecision = decideOxlintNoFiles(result, stdout, stderr);
    const parsedRun = parseToolRun("oxlint", {
      result,
      output: parsedOutput,
      // EXIT TABLE (oxlint 0.8 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (_output, sink) => {
      if (noFilesDecision.kind === "expected-no-files") {
        return [OXLINT_NO_FILES];
      }
      if (noFilesDecision.kind === "unconfirmed-no-files" && result.status === 0) {
        return [OXLINT_NO_FILES_UNCONFIRMED];
      }
      const json = parseOxlintJson(stdout, ctx.filePath, cwd, sink);
      if (json !== null && hasEntries(json))
        return json;
      const unix = stdout.length > 0 ? parseOxlintUnix(parsedOutput, ctx.filePath, cwd) : [];
      if (hasEntries(unix))
        return unix;
      return json !== null ? EMPTY_REPORT : null;
    }, { parseOutput: parsedOutput });
    if (parsedRun.skipped)
      return parsedRun.skipped;
    if (parsedRun.diagnostics.includes(OXLINT_NO_FILES)) {
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        skipReason: "no-files-matched"
      };
    }
    if (parsedRun.diagnostics.includes(OXLINT_NO_FILES_UNCONFIRMED)) {
      const reason = noFilesDecision.kind === "unconfirmed-no-files" ? noFilesDecision.reason : "status-zero";
      return faultResult({ kind: "unconfirmed_output", failureMessage: `no-files-${reason}` }, {
        id: `oxlint:no-files-unconfirmed:${reason}`,
        message: `oxlint no-files report was not canonical (${reason})`,
        filePath: ctx.filePath,
        line: 1,
        column: 1,
        tool: "oxlint"
      });
    }
    const diagnostics = parsedRun.diagnostics.flatMap((diagnostic) => diagnostic === OXLINT_NO_FILES || diagnostic === OXLINT_NO_FILES_UNCONFIRMED ? [] : [diagnostic]);
    return finishParsedRun({
      tool: "oxlint",
      ctx,
      result,
      diagnostics,
      // A well-formed report with no entry beside an error exit (a
      // `number_of_files: 0` report) is no proof of a clean file: the owner
      // reads that `nothing` at a nonzero exit as a parse error (#6205).
      report: parsedRun.report,
      classify: (diagnostics2) => {
        const hasBlocking = diagnostics2.some((d) => d.semantic === "blocking");
        return {
          status: !hasBlocking && result.status === 0 ? "succeeded" : "failed",
          semantic: hasBlocking ? "blocking" : "warning"
        };
      }
    });
  }
};
function oxlintProcessState(result) {
  const failureKind = result.spawnFailure?.kind;
  if (truncatedByOutputCap(result))
    return "truncated";
  if (spawnTimedOut(result))
    return "timeout";
  if (result.failure === "aborted" || failureKind === "killed")
    return "killed";
  if (result.signal || result.failure === "signal")
    return "signal";
  if (result.failure === "spawn" || result.error)
    return "spawn";
  return "normal";
}
function isNonnegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}
function isPositiveInteger(value) {
  return Number.isInteger(value) && value >= 1;
}
function isNonnegativeFinite(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function decideOxlintNoFiles(result, stdout, stderr) {
  const processState = oxlintProcessState(result);
  if (processState !== "normal") {
    return {
      kind: "unconfirmed-no-files",
      reason: `process-${processState}`
    };
  }
  const jsonStart = stdout.indexOf("{");
  const bannerText = (jsonStart === -1 ? stdout : stdout.slice(0, jsonStart)).trim();
  const banner = bannerText === OXLINT_NO_FILES_BANNER ? "exact" : /no files found.+lint/i.test(bannerText) ? "near" : "missing";
  let report;
  let jsonMalformed = jsonStart === -1;
  if (jsonStart !== -1) {
    try {
      const parsed = JSON.parse(stdout.slice(jsonStart));
      if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
        report = parsed;
      } else {
        jsonMalformed = true;
      }
    } catch {
      jsonMalformed = true;
    }
  }
  const hasFileCount = report !== void 0 && Object.prototype.hasOwnProperty.call(report, "number_of_files");
  const fileCount = report?.number_of_files;
  const hasNoFilesEvidence = banner !== "missing" || hasFileCount && (fileCount === 0 || !isNonnegativeInteger(fileCount));
  if (!hasNoFilesEvidence)
    return { kind: "ordinary-report" };
  if (result.status == null) {
    return { kind: "unconfirmed-no-files", reason: "status-null" };
  }
  if (result.status === 0) {
    return { kind: "unconfirmed-no-files", reason: "status-zero" };
  }
  if (result.status !== 1) {
    return { kind: "unconfirmed-no-files", reason: "status-other" };
  }
  if (stderr.trim().length > 0) {
    return { kind: "unconfirmed-no-files", reason: "stderr-nonempty" };
  }
  if (banner === "near") {
    return { kind: "unconfirmed-no-files", reason: "banner-near" };
  }
  if (banner === "missing") {
    return { kind: "unconfirmed-no-files", reason: "banner-missing" };
  }
  if (jsonMalformed || !report) {
    return { kind: "unconfirmed-no-files", reason: "json-malformed" };
  }
  const keys = Object.keys(report);
  if (keys.some((key) => !OXLINT_NO_FILES_REPORT_KEYS.has(key))) {
    return { kind: "unconfirmed-no-files", reason: "json-unknown-key" };
  }
  if (OXLINT_NO_FILES_REPORT_KEYS.size !== keys.length || [...OXLINT_NO_FILES_REPORT_KEYS].some((key) => !Object.prototype.hasOwnProperty.call(report, key))) {
    return { kind: "unconfirmed-no-files", reason: "json-missing-key" };
  }
  if (!Array.isArray(report.diagnostics) || !isNonnegativeInteger(report.number_of_files) || !isNonnegativeInteger(report.number_of_rules) || !isPositiveInteger(report.threads_count) || !isNonnegativeFinite(report.start_time)) {
    return {
      kind: "unconfirmed-no-files",
      reason: "json-known-field-invalid"
    };
  }
  if (report.diagnostics.length > 0) {
    return { kind: "unconfirmed-no-files", reason: "diagnostics-nonempty" };
  }
  if (report.number_of_files !== 0) {
    return { kind: "unconfirmed-no-files", reason: "files-nonzero" };
  }
  return { kind: "expected-no-files" };
}
function extractOxlintRule(code) {
  if (!code)
    return "unknown";
  const open = code.indexOf("(");
  if (open === -1)
    return code;
  const close = code.indexOf(")", open + 1);
  if (close === -1 || close === open + 1)
    return code;
  return code.slice(open + 1, close);
}
var OXLINT_REPORT = {
  fields: {
    diagnostics: {
      list: {
        fields: {
          filename: "text",
          message: { optional: "string" },
          code: { optional: "string" },
          severity: { optional: "string" },
          help: { optional: "string" },
          labels: {
            optional: {
              list: {
                fields: {
                  span: {
                    optional: {
                      fields: {
                        line: { optional: "number" },
                        column: { optional: "number" }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
function parseOxlintJson(raw, filePath, cwd, sink) {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{"))
    return null;
  const parsed = sink.json(trimmed, OXLINT_REPORT);
  if (!parsed)
    return null;
  const diagnostics = [];
  const absTarget = path28.resolve(cwd, filePath);
  for (const d of parsed.diagnostics) {
    if (!pathsEqual(path28.resolve(cwd, d.filename), absTarget)) {
      continue;
    }
    const rule = extractOxlintRule(d.code ?? void 0);
    const label = d.labels?.[0]?.span;
    const lineNum = label?.line ?? 1;
    const colNum = label?.column ?? 1;
    const severity = d.severity === "error" ? "error" : "warning";
    const help = d.help?.trim();
    diagnostics.push({
      id: `oxlint-${rule}-${lineNum}`,
      message: `${d.message ?? "oxlint issue"} (${rule})`,
      filePath,
      line: lineNum,
      column: colNum,
      severity,
      semantic: semanticFor(severity),
      tool: "oxlint",
      rule,
      // Oxlint's help text is rule-specific guidance ("Remove the debugger
      // statement", "Consider removing this declaration"). Surface it as a
      // fix suggestion so the warning becomes actionable instead of falling
      // silently into code-quality.
      fixSuggestion: help && help.length > 0 ? help : void 0
    });
  }
  return diagnostics;
}
function parseOxlintUnix(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path28.resolve(cwd, filePath);
  for (const line of raw.split("\n")) {
    const match = line.match(/^(.+):(\d+):(\d+):\s*(.+?)\s*\(([^)]+)\)$/);
    if (match) {
      const [, reportedPath, lineStr, _col, message, rule] = match;
      if (!reportedPath || !lineStr || !message || !rule)
        continue;
      if (!pathsEqual(path28.resolve(cwd, reportedPath), absTarget)) {
        continue;
      }
      diagnostics.push({
        id: `oxlint-${rule}-${lineStr}`,
        message: `${message} (${rule})`,
        filePath,
        line: parseInt(lineStr, 10),
        severity: "warning",
        semantic: "warning",
        tool: "oxlint",
        rule
      });
    }
  }
  return diagnostics;
}
var oxlint_default = oxlintRunner;

// dist/clients/dispatch/runners/php-lint.js
import * as path29 from "node:path";
var PHP_LINT_EXIT_CODES = { ran: [1, 255] };
var php = createAvailabilityChecker("php", ".exe");
function parsePhpLintOutput(raw, filePath, cwd) {
  const output = raw.trim();
  if (!output || !/(?:PHP )?Parse error:/i.test(output))
    return [];
  const lineMatch = output.match(/on line (\d+)/i);
  const messageMatch = output.match(/PHP Parse error:\s*(.+?)(?:\s+in\s+(.+?)\s+on line \d+)?$/im) ?? output.match(/Parse error:\s*(.+?)(?:\s+in\s+(.+?)\s+on line \d+)?$/im);
  const reported = messageMatch?.[2]?.trim();
  if (reported && !pathsEqual(path29.resolve(cwd, reported), path29.resolve(cwd, filePath)))
    return [];
  return [
    {
      id: `php-lint:${lineMatch?.[1] ?? "1"}`,
      message: messageMatch?.[1]?.trim() ?? output,
      filePath,
      line: lineMatch ? Number.parseInt(lineMatch[1], 10) : 1,
      column: 1,
      severity: "error",
      semantic: "blocking",
      tool: "php-lint",
      rule: "syntax",
      fixable: false
    }
  ];
}
var phpLintRunner = {
  id: "php-lint",
  appliesTo: ["php"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "php-lint");
    const cmd = ctx.analysisRootMode === "adopted" ? resolveAdoptedRootCommand("php", ctx, cwd) : await php.isAvailableAsync(cwd) ? php.getCommand(cwd) : null;
    if (!cmd)
      return toolAbsentSkip(cwd, { checker: php });
    const absPath = path29.resolve(cwd, ctx.filePath);
    const result = await safeSpawnAsync(cmd, ["-l", absPath], {
      timeout: 15e3,
      cwd
    });
    const run = parseToolRun("php-lint", {
      result,
      output: `${result.stdout ?? ""}
${result.stderr ?? ""}`,
      exitCodes: PHP_LINT_EXIT_CODES
    }, (output) => entriesOnly(parsePhpLintOutput(output, ctx.filePath, cwd)));
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "php-lint",
      // #5258 known-good form: `php -l` exit 0 is "no syntax errors"; its clean run prints that banner (fixture php-lint/real).
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: run.diagnostics,
      classify: () => ({ status: "failed", semantic: "blocking" })
    });
  }
};
var php_lint_default = phpLintRunner;

// dist/clients/dispatch/runners/phpstan.js
import * as path30 from "node:path";
var PHPSTAN_EXIT_CODES = { ran: [1] };
var phpstan = createAvailabilityChecker("phpstan", ".bat");
var PHPSTAN_FILE = {
  fields: {
    messages: {
      list: {
        fields: {
          message: "string",
          line: { optional: "number" },
          identifier: { optional: "string" }
        }
      }
    }
  }
};
var PHPSTAN_REPORT = {
  fields: {
    totals: { optional: "unknown" },
    files: {
      optional: { either: [{ map: PHPSTAN_FILE }, { list: PHPSTAN_FILE }] }
    },
    errors: { optional: { list: "text" } }
  }
};
function parsePhpstanJson(raw, fallbackPath, cwd, sink) {
  const output = sink.json(raw, PHPSTAN_REPORT);
  if (!output || output.totals == null && output.files == null && output.errors == null)
    return null;
  const diagnostics = [];
  for (const [file, fileErrors] of Object.entries(output.files ?? {})) {
    const filePath = file && file.trim() ? path30.isAbsolute(file) ? file : path30.resolve(cwd, file) : fallbackPath;
    for (const err of fileErrors.messages) {
      diagnostics.push({
        id: `phpstan:${err.line ?? 1}:${err.message.slice(0, 40)}`,
        message: err.message,
        filePath,
        line: err.line ?? 1,
        column: 1,
        severity: "error",
        semantic: "blocking",
        tool: "phpstan",
        rule: err.identifier || "phpstan",
        fixable: false
      });
    }
  }
  for (const message of output.errors ?? []) {
    diagnostics.push({
      id: `phpstan:global:${message.slice(0, 40)}`,
      message,
      filePath: fallbackPath,
      line: 1,
      column: 1,
      severity: "error",
      semantic: "blocking",
      tool: "phpstan",
      rule: "phpstan/analysis",
      fixable: false
    });
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
async function resolvePhpstan(cwd) {
  if (await phpstan.isAvailableAsync(cwd))
    return phpstan.getCommand(cwd);
  return resolveVendorToolCommand(cwd, "phpstan", ".bat");
}
var PHPSTAN_DUMP_TIMEOUT_MS = 15e3;
var PHPSTAN_DOTTED_CONFIGS = [
  ".phpstan.neon",
  ".phpstan.neon.dist",
  ".phpstan.dist.neon"
];
function phpstanConfigMayExclude(text) {
  return /exclude|includes/i.test(text) || /ignoreErrors[\s\S]*\bpaths?['"]?\s*:/i.test(text);
}
function neonString(value) {
  return JSON.stringify(value).replace(/%/g, "%%");
}
function neonValue(value) {
  if (typeof value === "string")
    return neonString(value);
  if (Array.isArray(value))
    return `[${value.map(neonValue).join(", ")}]`;
  if (typeof value === "object" && value !== null) {
    return `{${Object.entries(value).map(([key, entry]) => `${neonString(key)}: ${neonValue(entry)}`).join(", ")}}`;
  }
  return JSON.stringify(value) ?? "null";
}
function keptPath(entry) {
  return /[*?[]/.test(entry) || pathExists(entry) ? entry : `${entry} (?)`;
}
function anchorPathList(name, entries, root) {
  const out = [];
  let touched = false;
  for (const entry of entries) {
    const anchored = anchorIgnorePattern(entry, root, "fnmatch");
    if (anchored === null) {
      return {
        unapplied: `${name} entry ${JSON.stringify(entry)} is not a form it can anchor`
      };
    }
    if (anchored.length === 1 && anchored[0] === entry) {
      out.push(keptPath(entry));
      continue;
    }
    touched = true;
    out.push(...anchored);
  }
  return { entries: out, touched };
}
function anchorIgnoreErrors(entries, root) {
  const out = [];
  let touched = false;
  const sharedPath = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const singular = entry?.path;
    if (singular !== void 0) {
      sharedPath.set(singular, (sharedPath.get(singular) ?? 0) + 1);
    }
  }
  for (const entry of entries) {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
      out.push(entry);
      continue;
    }
    const map = { ...entry };
    const singular = map.path;
    const plural = map.paths;
    if (singular !== void 0 && typeof singular !== "string") {
      return { unapplied: "an ignoreErrors path is not a string" };
    }
    if (plural !== void 0 && !(Array.isArray(plural) && plural.every((p) => typeof p === "string"))) {
      return { unapplied: "an ignoreErrors paths is not a list of strings" };
    }
    const parts = [
      ...typeof singular === "string" ? [singular] : [],
      ...plural ?? []
    ];
    const anchored = anchorPathList("ignoreErrors path", parts, root);
    if ("unapplied" in anchored)
      return anchored;
    if (anchored.touched) {
      touched = true;
      if (typeof singular === "string") {
        if (map.count !== void 0) {
          return {
            unapplied: `an ignoreErrors entry with count names the wildcard path ${JSON.stringify(singular)}`
          };
        }
        if ((sharedPath.get(singular) ?? 0) > 1) {
          return {
            unapplied: `two ignoreErrors entries share the wildcard path ${JSON.stringify(singular)}`
          };
        }
      }
      delete map.path;
      map.paths = [...new Set(anchored.entries)];
    }
    out.push(map);
  }
  return { entries: out, touched };
}
function anchorPhpstanConfig(dump, userConfig, root) {
  if (dump.status !== 0) {
    return {
      kind: "unapplied",
      reason: `phpstan dump-parameters exited ${dump.status ?? "without a status"}`
    };
  }
  let parameters;
  try {
    parameters = JSON.parse(dump.stdout ?? "");
  } catch {
    return {
      kind: "unapplied",
      reason: "phpstan dump-parameters printed no JSON"
    };
  }
  const excludePaths = parameters?.excludePaths;
  if (typeof excludePaths !== "object" || excludePaths === null || Array.isArray(excludePaths)) {
    return {
      kind: "unapplied",
      reason: "phpstan dump-parameters printed no excludePaths object"
    };
  }
  const lists = {
    analyse: [],
    analyseAndScan: []
  };
  let excludeTouched = false;
  for (const [name, entries] of Object.entries(excludePaths)) {
    if (name !== "analyse" && name !== "analyseAndScan") {
      return {
        kind: "unapplied",
        reason: `phpstan excludePaths has an unknown list ${JSON.stringify(name)}`
      };
    }
    if (!Array.isArray(entries) || !entries.every((entry) => typeof entry === "string")) {
      return {
        kind: "unapplied",
        reason: `phpstan excludePaths.${name} is not a list of strings`
      };
    }
    const anchored = anchorPathList(`excludePaths.${name}`, entries, root);
    if ("unapplied" in anchored) {
      return { kind: "unapplied", reason: anchored.unapplied };
    }
    lists[name] = anchored.entries;
    excludeTouched ||= anchored.touched;
  }
  const ignoreDumped = parameters?.ignoreErrors ?? [];
  if (!Array.isArray(ignoreDumped)) {
    return {
      kind: "unapplied",
      reason: "phpstan dump-parameters printed ignoreErrors that is not a list"
    };
  }
  const ignored = anchorIgnoreErrors(ignoreDumped, root);
  if ("unapplied" in ignored) {
    return { kind: "unapplied", reason: ignored.unapplied };
  }
  if (!excludeTouched && !ignored.touched)
    return { kind: "unchanged" };
  const block = (name) => lists[name].length === 0 ? `		${name}: []
` : `		${name}:
${lists[name].map((entry) => `			- ${neonString(entry)}
`).join("")}`;
  const excludeText = excludeTouched ? `	excludePaths!:
${block("analyse")}${block("analyseAndScan")}` : "";
  const ignoreText = ignored.touched ? `	ignoreErrors!:
${ignored.entries.map((entry) => `		- ${neonValue(entry)}
`).join("")}` : "";
  return {
    kind: "rewritten",
    text: `includes:
	- ${neonString(userConfig)}
parameters:
${excludeText}${ignoreText}`
  };
}
var phpstanRunner = {
  id: "phpstan",
  appliesTo: ["php"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  requiresConfig: (cwd) => hasToolConfig("phpstan", cwd),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "phpstan");
    if (!phpstanRunner.requiresConfig?.(cwd)) {
      return skipped("not-configured");
    }
    const lookup = await resolvePhpstan(cwd) ?? void 0;
    const cmd = localBinPath(lookup);
    if (!cmd)
      return toolAbsentSkip(cwd, {
        checker: phpstan,
        trustRefused: isLocalBinTrustRefusal(lookup)
      });
    const absPath = path30.resolve(cwd, ctx.filePath);
    let anchored = { kind: "unchanged" };
    const ownConfig = findToolConfig("phpstan", cwd, { ceiling: cwd })?.file;
    const read = ownConfig ? readConfigText("phpstan", ownConfig) : void 0;
    const dotted = ownConfig ? PHPSTAN_DOTTED_CONFIGS.find((name) => pathExists(path30.join(cwd, name))) : void 0;
    if (dotted) {
      anchored = {
        kind: "unapplied",
        reason: `phpstan may read ${dotted} in place of ${path30.basename(ownConfig ?? "")}`
      };
    } else if (read?.kind === "unapplied")
      anchored = read;
    if (!dotted && ownConfig && read?.kind === "read" && phpstanConfigMayExclude(read.text)) {
      const dump = await safeSpawnAsync(cmd, ["dump-parameters", "--json"], {
        cwd,
        timeout: PHPSTAN_DUMP_TIMEOUT_MS
      });
      anchored = anchorPhpstanConfig(dump, path30.resolve(cwd, ownConfig), cwd);
    }
    const analyse = (config) => safeSpawnAsync(cmd, ["analyse", "--error-format=json", "--no-progress", ...config, absPath], { timeout: 3e4, cwd });
    const result = anchored.kind === "rewritten" ? await withOverlayFile("phpstan", "phpstan.neon", anchored.text, (file) => analyse(["-c", file])) : await analyse([]);
    const run = parseToolRun("phpstan", { result, exitCodes: PHPSTAN_EXIT_CODES }, (out, sink) => parsePhpstanJson(out, ctx.filePath, cwd, sink), { parseOutput: result.stdout ?? "" });
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    const verdict = finishParsedRun({
      tool: "phpstan",
      ctx,
      result,
      diagnostics,
      report: run.report,
      classify: () => ({ status: "failed", semantic: "blocking" })
    });
    return anchored.kind === "unapplied" ? markUnanchored("phpstan", anchored.reason, verdict) : verdict;
  }
};
var phpstan_default = phpstanRunner;

// dist/clients/dispatch/runners/prisma-validate.js
import * as path31 from "node:path";
var PRISMA_VALIDATION_REPORT = /\bValidation Error Count:\s*\d+/;
function parsePrismaValidateOutput(raw, filePath) {
  const output = raw.split("\n").map((line) => line.trim()).filter(Boolean).filter((line) => !line.startsWith("Environment variables loaded")).filter((line) => !line.startsWith("Prisma schema loaded")).join(" ");
  if (!output)
    return [];
  const message = output.match(/Error:\s*(.+)$/i)?.[1]?.trim() ?? // NOSONAR S8786: one line of prisma validate output, bounded only by the 32 MiB spawn output cap; quadratic on a long blank run (#6253)
  output.match(/Validation Error Count:\s*\d+\s*(.+)$/i)?.[1]?.trim() ?? // NOSONAR S8786: one line of prisma validate output, bounded only by the 32 MiB spawn output cap; quadratic on a long digit run (#6253)
  output;
  const lineMatch = output.match(/:(\d+)(?::\d+)?\b/);
  return [
    {
      id: `prisma-validate:${lineMatch?.[1] ?? "1"}`,
      message,
      filePath,
      line: lineMatch ? Number.parseInt(lineMatch[1], 10) : 1,
      column: 1,
      severity: "error",
      semantic: "blocking",
      tool: "prisma-validate",
      rule: "schema",
      fixable: false
    }
  ];
}
async function resolvePrisma(cwd) {
  const resolved = await resolveToolCommandWithInstallFallback(cwd, "prisma");
  if (resolved)
    return { cmd: resolved, args: [] };
  const globalBin = await findGlobalBinary("prisma", ".cmd", cwd);
  if (globalBin)
    return { cmd: globalBin, args: [] };
  return { cmd: "npx", args: ["--no", "prisma"] };
}
var prismaValidateRunner = {
  id: "prisma-validate",
  appliesTo: ["prisma"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "prisma-validate");
    const resolved = await resolvePrisma(cwd);
    const absPath = path31.resolve(cwd, ctx.filePath);
    const result = await safeSpawnAsync(resolved.cmd, [...resolved.args, "validate", "--schema", absPath], {
      timeout: 2e4,
      // ONE neutral-cwd seam for npx fallbacks (#4193, #4268 acceptance 3),
      // an override of the resolver's project cwd that the scan can still see.
      cwd,
      ...resolved.cmd === "npx" ? getIsolatedNpxSpawnOptions() : {}
    });
    if (result.status === 0) {
      return finishParsedRun({
        tool: "prisma-validate",
        ctx,
        result,
        diagnostics: [],
        statusIsVerdict: true
      });
    }
    const output = `${result.stdout ?? ""}
${result.stderr ?? ""}`;
    const diagnostics = parsePrismaValidateOutput(output, ctx.filePath);
    const findings = PRISMA_VALIDATION_REPORT.test(output) ? diagnostics : [];
    if (findings.length === 0) {
      const skipped2 = skipUnlessToolRan("prisma-validate", { result, output });
      if (skipped2)
        return skipped2;
    }
    const cutShort = faultIfCutShort(result, findings);
    if (cutShort)
      return cutShort;
    return finishParsedRun({
      tool: "prisma-validate",
      ctx,
      result,
      // #3781: only prisma's own validation report is findings. Any other
      // nonzero output (npm's E404 when `npx --no prisma` has nothing to
      // run) is a tool that never validated, and goes to the shared
      // parse-error arm instead of becoming a blocking "schema" finding.
      diagnostics: findings,
      statusIsVerdict: true,
      classify: () => ({ status: "failed", semantic: "blocking" })
    });
  }
};
var prisma_validate_default = prismaValidateRunner;

// dist/clients/dispatch/runners/psscriptanalyzer.js
import * as fs13 from "node:fs/promises";
import * as path32 from "node:path";
var PS_SCRIPT = `
param([string]$FilePath)
Import-Module PSScriptAnalyzer -ErrorAction Stop
$results = @(Invoke-ScriptAnalyzer -Path $FilePath | Select-Object RuleName,@{N='Severity';E={$_.Severity.ToString()}},Line,Column,Message)
if ($results.Count -eq 0) { Write-Output '[]'; exit 0 }
$results | ConvertTo-Json -Depth 3 -Compress
`.trim();
var PS_TIMEOUT_MS = 3e4;
var PS_CMD_CANDIDATES = ["pwsh", "powershell"];
function enforcedProbeBudgetMs(availabilityDeadlineAt) {
  return Math.max(0, Math.min(PS_TIMEOUT_MS, availabilityDeadlineAt - Date.now()));
}
function spawnPs(cmd, args, options) {
  const { timeoutMs = PS_TIMEOUT_MS, cwd } = options;
  return safeSpawnAsync(cmd, args, {
    cwd,
    timeout: timeoutMs,
    resourceLabel: "psscriptanalyzer"
  });
}
var psCmdLatch = createAvailabilityLatch();
var psAnalyzerLatchByCmd = /* @__PURE__ */ new Map();
var psExecLatchByCmd = /* @__PURE__ */ new Map();
var psCmd = null;
function notePsDecision(latch, tool, budgetMs, verdict) {
  let retryAfterMs;
  if (verdict.available) {
    latch.noteAvailable();
  } else {
    const delay = latch.noteUnavailable(verdict.outcome, verdict.cause);
    if (delay > 0)
      retryAfterMs = delay;
  }
  logAvailabilityDecision({
    tool,
    verdict: verdict.available ? "available" : "unavailable",
    outcome: verdict.available ? "success" : verdict.outcome,
    cause: verdict.available ? "ok" : verdict.cause,
    elapsedMs: verdict.elapsedMs,
    latched: verdict.available || isLatchingOutcome(verdict.outcome),
    classifiedBy: "probe",
    hostStallMs: verdict.hostStallMs,
    ...retryAfterMs !== void 0 && { retryAfterMs },
    budgetMs
  });
}
function resetPsScriptAnalyzerAvailability() {
  psCmdLatch.reset();
  psAnalyzerLatchByCmd.clear();
  psExecLatchByCmd.clear();
  psCmd = null;
}
async function resolvePowerShellCmd(availabilityDeadlineAt) {
  const memo = psCmdLatch.read();
  if (memo !== null)
    return memo ? psCmd : null;
  const searchBudgetMs = Math.min(PS_CMD_CANDIDATES.length * PS_TIMEOUT_MS, Math.max(0, availabilityDeadlineAt - Date.now()));
  let transient = null;
  let rejected = null;
  let elapsedTotalMs = 0;
  let stallTotalMs = 0;
  for (const candidate of PS_CMD_CANDIDATES) {
    const sampler = startHostStallSampler();
    const startedAt = Date.now();
    const probeBudgetMs = enforcedProbeBudgetMs(availabilityDeadlineAt);
    const result = await probeToolAsync(candidate, ["-NoProfile", "-NonInteractive", "-Command", "exit 0"], {
      timeout: PS_TIMEOUT_MS,
      deadlineAt: availabilityDeadlineAt,
      resourceLabel: "psscriptanalyzer"
    });
    const hostStallMs = sampler.stop();
    const elapsedMs = Date.now() - startedAt;
    elapsedTotalMs += elapsedMs;
    stallTotalMs += hostStallMs;
    if (!result.error && result.status === 0) {
      psCmd = candidate;
      notePsDecision(psCmdLatch, "powershell", probeBudgetMs, {
        available: true,
        elapsedMs,
        hostStallMs
      });
      return candidate;
    }
    const classified = classifyProbeFailure(result, { hostStallMs });
    if (classified.outcome === "transient")
      transient ??= classified;
    else if (classified.outcome !== "missing")
      rejected ??= classified;
  }
  psCmd = null;
  const verdict = transient ?? rejected ?? {
    outcome: "missing",
    cause: "not-found"
  };
  notePsDecision(psCmdLatch, "powershell", searchBudgetMs, {
    available: false,
    outcome: verdict.outcome,
    cause: verdict.cause,
    elapsedMs: elapsedTotalMs,
    hostStallMs: stallTotalMs
  });
  return null;
}
function moduleVerdict(cmd) {
  const latch = psAnalyzerLatchByCmd.get(cmd);
  const outcome = latch?.getOutcome() ?? null;
  return {
    outcome,
    cause: latch?.getCause() ?? null,
    elapsedMs: 0,
    latched: outcome !== null,
    retryAtMs: latch?.getRetryAtMs() ?? 0
  };
}
async function checkModuleAvailable(cmd, availabilityDeadlineAt) {
  let latch = psAnalyzerLatchByCmd.get(cmd);
  if (!latch) {
    latch = createAvailabilityLatch();
    psAnalyzerLatchByCmd.set(cmd, latch);
  }
  const memo = latch.read();
  if (memo !== null)
    return memo;
  const sampler = startHostStallSampler();
  const startedAt = Date.now();
  const probeBudgetMs = enforcedProbeBudgetMs(availabilityDeadlineAt);
  const result = await probeToolAsync(cmd, [
    "-NoProfile",
    "-NonInteractive",
    "-Command",
    "if (Get-Module -ListAvailable PSScriptAnalyzer) { exit 0 } else { exit 1 }"
  ], {
    timeout: PS_TIMEOUT_MS,
    deadlineAt: availabilityDeadlineAt,
    resourceLabel: "psscriptanalyzer"
  });
  const hostStallMs = sampler.stop();
  const elapsedMs = Date.now() - startedAt;
  if (!result.error && result.status === 0) {
    notePsDecision(latch, "psscriptanalyzer", probeBudgetMs, {
      available: true,
      elapsedMs,
      hostStallMs
    });
    return true;
  }
  const moduleAbsent = result.status === 1 && !result.failure && !result.error;
  const classified = classifyProbeFailure(result, {
    hostStallMs,
    ...moduleAbsent && { unclassifiedFailureOutcome: "missing" }
  });
  let { outcome, cause } = classified;
  if (!moduleAbsent && outcome !== "transient") {
    outcome = "transient";
    cause = "probe-rejected";
  }
  notePsDecision(latch, "psscriptanalyzer", probeBudgetMs, {
    available: false,
    outcome,
    cause,
    elapsedMs,
    hostStallMs
  });
  return false;
}
var PS_RESULT = {
  fields: {
    RuleName: "string",
    Severity: "string",
    Message: "nonempty",
    Line: { nullable: "line" },
    Column: { optional: "number" }
  }
};
function parsePSAnalyzerOutput(raw, filePath, sink) {
  const trimmed = raw.trim();
  if (trimmed === "[]")
    return EMPTY_REPORT;
  const single = sink.json(trimmed, PS_RESULT);
  const items = single ? [single] : sink.json(trimmed, { list: PS_RESULT });
  if (!items || !hasEntries(items))
    return null;
  const diagnostics = items.map((item) => {
    const sev = item.Severity.toLowerCase();
    const severity = sev === "error" || sev === "parseerror" ? "error" : sev === "information" ? "info" : "warning";
    const rule = item.RuleName;
    const line = item.Line ?? 1;
    return {
      id: `psscriptanalyzer-${rule}-${line}`,
      message: `[${rule}] ${item.Message}`,
      filePath,
      line,
      column: item.Column ?? 1,
      severity,
      semantic: semanticFor(severity),
      tool: "psscriptanalyzer",
      rule,
      fixable: false
    };
  });
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var psScriptAnalyzerRunner = {
  id: "psscriptanalyzer",
  appliesTo: ["powershell"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const availabilityDeadlineAt = Date.now() + HOOK_WALL_BUDGET_MS.tool_result_edit;
    const cmd = await resolvePowerShellCmd(availabilityDeadlineAt);
    if (!cmd)
      return toolAbsentSkip(ctx.cwd);
    if (!await checkModuleAvailable(cmd, availabilityDeadlineAt)) {
      return toolAbsentSkip(ctx.cwd, { verdict: moduleVerdict(cmd) });
    }
    let execLatch = psExecLatchByCmd.get(cmd);
    if (!execLatch) {
      execLatch = createAvailabilityLatch();
      psExecLatchByCmd.set(cmd, execLatch);
    }
    if (execLatch.read() === false) {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const cwd = resolveRunnerCwd(ctx, "psscriptanalyzer");
    const absPath = path32.resolve(cwd, ctx.filePath);
    const tmpScript = path32.join(scannerReportParentDir(), `pi-lens-psa-${process.pid}.ps1`);
    await fs13.writeFile(tmpScript, PS_SCRIPT, "utf-8");
    try {
      const sampler = startHostStallSampler();
      const startedAt = Date.now();
      const result = await spawnPs(cmd, [
        "-NoProfile",
        "-NonInteractive",
        "-File",
        tmpScript,
        "-FilePath",
        absPath
      ], { timeoutMs: PS_TIMEOUT_MS, cwd });
      const hostStallMs = sampler.stop();
      const elapsedMs = Date.now() - startedAt;
      if (result.spawnFailure?.kind === "trust-refused")
        return skipped("trust-refused");
      const runOutcome = classifyRunOutcome({
        result,
        output: result.stdout ?? "",
        exitCodes: { ran: [] }
      });
      if (runOutcome.kind === "did-not-run") {
        const classified = classifyProbeFailure(result, { hostStallMs });
        let { outcome, cause } = classified;
        if (outcome !== "transient") {
          outcome = "transient";
          cause = "probe-rejected";
        }
        notePsDecision(execLatch, "psscriptanalyzer-exec", PS_TIMEOUT_MS, {
          available: false,
          outcome,
          cause,
          elapsedMs,
          hostStallMs
        });
        incrementDegradationCount({
          kind: "powershell-run-failed",
          subject: "psscriptanalyzer",
          reason: `PowerShell (${cmd}) -File analysis exited with no status -- crash or signal-killed process`
        });
        return faultSkip("did-not-run");
      }
      if (runOutcome.kind !== "ran") {
        const stderrText = result.stderr ?? "";
        const policyDenied = /securityerror/i.test(stderrText) && (/execution polic(y|ies)/i.test(stderrText) || /running scripts is disabled/i.test(stderrText) || /unauthorizedaccess/i.test(stderrText));
        const classified = classifyProbeFailure(result, { hostStallMs });
        let { outcome, cause } = classified;
        if (policyDenied) {
          outcome = "non-installable";
          cause = "policy-denied";
        } else if (outcome !== "transient") {
          outcome = "transient";
          cause = "probe-rejected";
        }
        notePsDecision(execLatch, "psscriptanalyzer-exec", PS_TIMEOUT_MS, {
          available: false,
          outcome,
          cause,
          elapsedMs,
          hostStallMs
        });
        incrementDegradationCount({
          kind: "powershell-run-failed",
          subject: "psscriptanalyzer",
          reason: policyDenied ? `PowerShell execution policy blocked -File analysis for ${cmd}: ${stderrText.trim().split("\n")[0] || "SecurityError"}` : `PowerShell -File analysis for ${cmd} exited ${result.status}: ${stderrText.trim().slice(0, 200) || "no stderr"}`
        });
        return faultSkip("rejected-invocation");
      }
      if (execLatch.read() === null) {
        notePsDecision(execLatch, "psscriptanalyzer-exec", PS_TIMEOUT_MS, {
          available: true,
          elapsedMs,
          hostStallMs
        });
      }
      const { diagnostics, report } = readReport(result.stdout, (out, sink) => parsePSAnalyzerOutput(out, ctx.filePath, sink));
      if (report.kind === "not-a-report") {
        const unreadableReason = result.stdout.trim() ? "unparseable" : "empty";
        logAvailabilityDecision({
          tool: "psscriptanalyzer-stdout",
          verdict: "unavailable",
          outcome: "transient",
          cause: "empty-result",
          elapsedMs,
          latched: false,
          hostStallMs,
          budgetMs: PS_TIMEOUT_MS,
          // A read of the process's own stdout, not classifyProbeFailure, is
          // what decided this (#2209).
          classifiedBy: "caller"
        });
        incrementDegradationCount({
          kind: "powershell-run-failed",
          subject: "psscriptanalyzer",
          reason: `PowerShell -File analysis for ${cmd} exited 0 but stdout was ${unreadableReason}`
        });
        return faultSkip("report-missing");
      }
      if (!hasEntries(diagnostics))
        return cleanResult();
      const hasErrors = diagnostics.some((d) => d.severity === "error");
      return findingsResult(diagnostics, {
        status: hasErrors ? "failed" : "succeeded",
        semantic: hasErrors ? "blocking" : "warning"
      });
    } finally {
      await fs13.unlink(tmpScript).catch(() => {
      });
    }
  }
};
var psscriptanalyzer_default = psScriptAnalyzerRunner;

// dist/clients/dispatch/runners/pyright.js
var PYRIGHT_REPORT = {
  fields: {
    generalDiagnostics: {
      list: {
        fields: {
          message: "nonempty",
          severity: { optional: "string" },
          file: { optional: "string" },
          rule: { optional: "string" },
          range: {
            optional: {
              fields: {
                start: {
                  optional: {
                    fields: {
                      line: { optional: "number" },
                      character: { optional: "number" }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
var pyrightRunner = {
  id: "pyright",
  appliesTo: ["python"],
  priority: PRIORITY.LSP_FALLBACK,
  timeoutMs: 75e3,
  async run(ctx) {
    if (!ctx.pi.getFlag("no-lsp")) {
      const lspService = getLSPService();
      await lspService.getClientForFile(ctx.filePath);
    }
    const cwd = resolveRunnerCwd(ctx, "pyright");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "pyright");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "pyright" });
    const pythonEnvironment = await detectPythonEnvironment(cwd);
    const env = augmentPythonEnvironment(process.env, pythonEnvironment);
    const result = await safeSpawnAsync(cmd, ["--outputjson", ctx.filePath], {
      timeout: 6e4,
      cwd,
      env
    });
    if (result.error) {
      return faultSkip("did-not-run");
    }
    const read = readReport(result.stdout || "", (out, sink) => {
      const data = sink.json(out.trim(), PYRIGHT_REPORT);
      if (!data) {
        logExtension({
          subsystem: "runner:pyright",
          message: `JSON parse failed for ${ctx.filePath} \u2014 raw output: ${out.trim().slice(0, 200)}`,
          metadata: { filePath: ctx.filePath }
        });
        return null;
      }
      const diagnostics = parsePyrightOutput(data, ctx.filePath);
      return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
    });
    return finishParsedRun({
      tool: "pyright",
      ctx,
      result,
      diagnostics: read.diagnostics,
      report: read.report,
      classify: (diagnostics) => {
        const hasErrors = diagnostics.some((d) => d.severity === "error");
        return {
          status: hasErrors ? "failed" : "succeeded",
          semantic: hasErrors ? "blocking" : "warning"
        };
      }
    });
  }
};
function normalizePyrightSeverity(raw) {
  switch (raw) {
    case "error":
      return "error";
    case "information":
      return "info";
    // "warning" and any unrecognized value fall back below — the tier
    // every pyright diagnostic reported at before this fix, so reviving
    // the info tier never silently demotes an existing finding. There is
    // no separate `case "warning"` branch: it would be redundant with
    // this default and unprovable as its own branch.
    default:
      return "warning";
  }
}
function parsePyrightOutput(data, _filePath) {
  const diagnostics = [];
  const generalDiags = data.generalDiagnostics;
  for (const diag of generalDiags) {
    const start = diag.range?.start;
    const message = diag.message;
    const severity = normalizePyrightSeverity(diag.severity);
    const line = (start?.line ?? 0) + 1;
    diagnostics.push({
      // #5412: a rule-less finding (a syntax error, say) keys its id on its
      // line and its message, as go vet's id does (`go-vet-<line>-<hash>`).
      // A message-only id gave two identical messages on different lines one
      // id, and within one tool the delta reads `Diagnostic.id` alone, so the
      // second line was held back as already seen.
      id: diag.rule ? `pyright-${diag.rule}` : `pyright-${line}-${hashText(message)}`,
      message,
      filePath: diag.file || _filePath,
      line,
      column: (start?.character ?? 0) + 1,
      severity,
      // Blocking classification stays error-only — reviving the info tier
      // must never widen what fails a turn (`semanticFor`).
      semantic: semanticFor(severity),
      tool: "pyright",
      rule: diag.rule ?? void 0
    });
  }
  return diagnostics;
}
var pyright_default = pyrightRunner;

// dist/clients/dispatch/runners/rubocop.js
import * as path33 from "node:path";
var RUBOCOP_REPORT = {
  fields: {
    files: {
      list: {
        fields: {
          path: { optional: "string" },
          offenses: {
            list: {
              fields: {
                severity: "string",
                message: "string",
                cop_name: "string",
                correctable: { optional: "boolean" },
                location: { fields: { line: "number", column: "number" } }
              }
            }
          }
        }
      }
    }
  }
};
var SEVERITY_MAP = {
  fatal: "error",
  error: "error",
  warning: "warning",
  convention: "warning",
  refactor: "info"
};
function parseRubocopJson(raw, filePath, cwd, sink) {
  const output = sink.json(raw, RUBOCOP_REPORT);
  if (!output)
    return null;
  const autofix = getAutofixCapability("rubocop");
  const diagnostics = [];
  const absTarget = path33.resolve(cwd, filePath);
  for (const file of output.files) {
    if (file.path && !pathsEqual(path33.resolve(cwd, file.path), absTarget)) {
      continue;
    }
    for (const offense of file.offenses) {
      const severity = SEVERITY_MAP[offense.severity] ?? "warning";
      const correctable = offense.correctable === true;
      diagnostics.push({
        id: `rubocop:${offense.cop_name}:${offense.location.line}`,
        message: `${offense.cop_name}: ${offense.message}`,
        filePath,
        line: offense.location.line,
        column: offense.location.column,
        severity,
        semantic: semanticFor(severity),
        tool: "rubocop",
        rule: offense.cop_name,
        fixable: correctable,
        autoFixAvailable: correctable && (autofix?.safePipelineAutofix ?? false),
        fixKind: correctable && autofix?.fixKind !== "none" ? autofix?.fixKind : void 0
      });
    }
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var rubocopRunner = {
  id: "rubocop",
  appliesTo: ["ruby"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "rubocop");
    const resolved = await resolveRubocopCommand(getRubocopCommand(cwd), cwd);
    if (!resolved)
      return toolAbsentSkip(cwd, { id: "rubocop" });
    const { cmd, args } = resolved;
    const result = await safeSpawnAsync(cmd, [...args, "--format", "json", "--no-color", ctx.filePath], { timeout: 3e4, cwd });
    const run = parseToolRun("rubocop", { result, exitCodes: { ran: [1, 2] } }, (output, sink) => parseRubocopJson(output, ctx.filePath, cwd, sink), { parseStreams: "stdout-else-stderr" });
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "rubocop",
      ctx,
      result,
      diagnostics: run.diagnostics,
      report: run.report
    });
  }
};
var rubocop_default = rubocopRunner;

// dist/clients/dispatch/runners/ruff.js
var RUFF_FIELDS = {
  message: "nonempty",
  code: { optional: "string" },
  filename: { optional: "string" },
  location: {
    optional: {
      fields: {
        row: { optional: "number" },
        column: { optional: "number" }
      }
    }
  },
  severity: { optional: "string" },
  fix: { optional: "unknown" }
};
var RUFF_REPORT = {
  list: {
    either: [
      { fields: { ...RUFF_FIELDS, code: "string" } },
      { fields: { ...RUFF_FIELDS, filename: "string" } }
    ]
  }
};
function parseRuffJson(raw, filePath, sink) {
  const parsed = sink.json(raw, RUFF_REPORT);
  if (!parsed)
    return null;
  const autofix = getAutofixCapability("ruff");
  return parsed.map((item, index) => {
    const severity = item.severity === "error" ? "error" : "warning";
    const code = item.code || "ruff";
    const toolFixable = Boolean(item.fix);
    return {
      id: `ruff-${code}-${item.location?.row ?? index + 1}`,
      message: item.message,
      filePath: item.filename || filePath,
      line: item.location?.row ?? 1,
      column: item.location?.column ?? 1,
      severity,
      semantic: semanticFor(severity),
      tool: "ruff",
      rule: code,
      fixable: toolFixable,
      autoFixAvailable: toolFixable && (autofix?.safePipelineAutofix ?? false),
      fixKind: toolFixable && autofix?.fixKind !== "none" ? autofix?.fixKind : void 0
    };
  });
}
var ruffRunner = {
  id: "ruff-lint",
  appliesTo: ["python"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  lintsGivenContent: true,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "ruff");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "ruff");
    if (!cmd) {
      return toolAbsentSkip(cwd, { id: "ruff" });
    }
    const configArgs = ruffConfigArgs(cwd);
    const checkResult = await safeSpawnAsync(cmd, [
      "check",
      "--no-fix",
      "--no-fix-only",
      "--output-format",
      "json",
      ...configArgs,
      // #5621: given bytes arrive on stdin under the file's real path, so
      // the config, the ignores and the reported filename are the file's.
      ...ctx.givenContent === void 0 ? [ctx.filePath] : ["--stdin-filename", ctx.filePath, "-"]
    ], {
      cwd,
      timeout: 3e4,
      ...ctx.givenContent !== void 0 && { input: ctx.givenContent }
    });
    const run = parseToolRun("ruff", { result: checkResult, exitCodes: { ran: [1, 2] } }, (rawOutput, sink) => {
      const output = stripAnsi(rawOutput);
      const json = parseRuffJson(output, ctx.filePath, sink);
      if (json !== null && hasEntries(json))
        return json;
      const text = parseRuffOutput(output, ctx.filePath, cwd);
      if (hasEntries(text))
        return text;
      return json !== null ? EMPTY_REPORT : null;
    }, { parseStreams: "stdout-else-stderr" });
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "ruff",
      ctx,
      result: checkResult,
      diagnostics: run.diagnostics,
      report: run.report
    });
  }
};
var ruff_default = ruffRunner;

// dist/clients/dispatch/runners/rust-clippy.js
import { isAbsolute as isAbsolute3, resolve as resolve29 } from "node:path";
var CLIPPY_PROBE_BUDGET_MS = 8e3;
var clippyProbeRevision = 0;
var makeClippyProbe = (cargoExe, flightKeyComponent = cargoExe) => createCwdCachedProbe((cwd) => safeSpawnAsync(cargoExe, ["clippy", "--version"], {
  timeout: CLIPPY_PROBE_BUDGET_MS,
  cwd
}), {
  tool: "clippy",
  budgetMs: CLIPPY_PROBE_BUDGET_MS,
  flightKeyComponent
});
var clippyAvailabilityByCargo = /* @__PURE__ */ new Map();
function getClippyProbe(cargoExe) {
  return clippyAvailabilityByCargo.get(cargoExe) ?? refreshClippyProbe(cargoExe);
}
function refreshClippyProbe(cargoExe) {
  const created = makeClippyProbe(cargoExe, `${cargoExe}#refresh-${++clippyProbeRevision}`);
  clippyAvailabilityByCargo.set(cargoExe, created);
  return created;
}
var rustClippyRunner = {
  id: "rust-clippy",
  appliesTo: ["rust"],
  priority: PRIORITY.SPECIALIZED_ANALYSIS,
  timeoutMs: 9e4,
  async run(ctx) {
    const cargoExe = await rustClient.findCargoPathAsync();
    if (!cargoExe) {
      return toolAbsentSkip(ctx.cwd);
    }
    const clippyProbe = getClippyProbe(cargoExe);
    if (!await clippyProbe(ctx.cwd)) {
      if (clippyProbe.getVerdict(ctx.cwd).outcome === "transient") {
        return { status: "skipped", diagnostics: [], semantic: "none" };
      }
      return toolAbsentSkip(ctx.cwd, { checker: clippyProbe });
    }
    const cargoResolution = resolveRunnerCwdWithReason(ctx, "rust-clippy");
    const cargoDir = cargoResolution.cwd;
    if (cargoResolution.marker !== "Cargo.toml") {
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    const result = await safeSpawnAsync(cargoExe, ["clippy", "--message-format=json", "-q"], {
      timeout: 6e4,
      cwd: cargoDir
    });
    const raw = stripAnsi(result.stdout + result.stderr);
    const { diagnostics: allDiagnostics, report } = readReport(raw, (output, sink) => parseClippyOutput(output, ctx.filePath, cargoDir, sink));
    const hasRecognizedCargoOutput = report.kind !== "not-a-report";
    const absEdited = resolve29(ctx.filePath);
    const diagnostics = allDiagnostics.filter((d) => pathsEqual(resolve29(cargoDir, d.filePath), absEdited));
    const hasBlocking = diagnostics.some((d) => d.semantic === "blocking");
    const semantic = hasBlocking ? "blocking" : diagnostics.length > 0 ? "warning" : "none";
    const outcome = classifyRunOutcome({ result, output: raw });
    if (outcome.kind !== "ran" && diagnostics.length === 0) {
      const skipped2 = skipUnlessToolRan("rust-clippy", {
        result,
        output: raw
      });
      if (skipped2)
        return skipped2;
    }
    const cutShort = faultIfCutShort(result, diagnostics);
    if (cutShort)
      return cutShort;
    if (allDiagnostics.length === 0 && !(outcome.status === 0 && hasRecognizedCargoOutput)) {
      return {
        status: "failed",
        diagnostics: [],
        semantic: "warning",
        rawOutput: raw.substring(0, 500)
      };
    }
    if (!hasEntries(diagnostics))
      return cleanResult();
    return findingsResult(diagnostics, { status: "succeeded", semantic });
  }
};
var CARGO_RECORD = {
  fields: { reason: { optional: "unknown" } }
};
var CARGO_REASONS = /* @__PURE__ */ new Set([
  "build-finished",
  "compiler-artifact",
  "compiler-message",
  "build-script-executed"
]);
var CLIPPY_MESSAGE = {
  fields: {
    reason: "string",
    message: {
      fields: {
        code: { optional: { fields: { code: { optional: "string" } } } },
        message: "nonempty",
        level: { optional: "string" },
        spans: {
          optional: {
            list: {
              fields: {
                file: { optional: "string" },
                file_name: { optional: "string" },
                line_start: { optional: "number" },
                column_start: { optional: "number" },
                suggested_replacement: { optional: "string" },
                suggestion_applicability: { optional: "string" }
              }
            }
          }
        }
      }
    }
  }
};
function normalizeClippyLevel(raw) {
  if (raw === "error")
    return "error";
  if (typeof raw === "string" && raw.startsWith("error: internal compiler error")) {
    return "error";
  }
  if (raw === "note")
    return "hint";
  if (raw === "help")
    return "info";
  return "warning";
}
function findMachineApplicableSpan(spans) {
  return spans.find((s) => typeof s.suggested_replacement === "string" && s.suggestion_applicability === "MachineApplicable");
}
function parseClippyOutput(raw, fallbackPath, cargoDir, sink) {
  const diagnostics = [];
  let cargoLines = 0;
  for (const line of raw.split("\n").filter((l) => l.trim())) {
    const entry = sink.json(line, CARGO_RECORD);
    if (!entry)
      continue;
    if (typeof entry.reason !== "string")
      continue;
    if (CARGO_REASONS.has(entry.reason))
      cargoLines += 1;
    if (entry.reason !== "compiler-message")
      continue;
    const msg = sink.json(line, CLIPPY_MESSAGE);
    if (!msg)
      return null;
    const message = msg.message;
    const spans = message.spans ?? [];
    const span = spans[0];
    if (!span)
      continue;
    const fixableSpan = findMachineApplicableSpan(spans);
    const rawFile = span.file || span.file_name;
    const filePath = rawFile ? cargoDir && !isAbsolute3(rawFile) ? resolve29(cargoDir, rawFile) : rawFile : fallbackPath;
    const normalizedSeverity = normalizeClippyLevel(message.level ?? void 0);
    diagnostics.push({
      id: `clippy-${message.code?.code || "unknown"}`,
      message: message.message,
      filePath,
      line: span.line_start || 0,
      column: span.column_start || 0,
      severity: normalizedSeverity,
      semantic: semanticFor(normalizedSeverity),
      tool: "rust-clippy",
      rule: message.code?.code ?? void 0,
      defectClass: "correctness",
      fixable: fixableSpan !== void 0,
      fixSuggestion: fixableSpan?.suggested_replacement ?? void 0
    });
  }
  if (hasEntries(diagnostics))
    return diagnostics;
  return cargoLines > 0 ? EMPTY_REPORT : null;
}
var rust_clippy_default = rustClippyRunner;

// dist/clients/dispatch/runners/spotbugs.js
import { randomUUID } from "node:crypto";
import * as fs14 from "node:fs";
import * as path34 from "node:path";
var MAX_DIAGNOSTICS = 50;
var MAX_XML_BYTES = 4 * 1024 * 1024;
var scanCache = new BoundedLruCache(32);
function classesSignature(classesDir) {
  let count = 0;
  let newest = 0;
  const stack = [classesDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    if (!dir)
      break;
    let entries;
    try {
      entries = fs14.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path34.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile() && entry.name.endsWith(".class")) {
        count++;
        try {
          const m = fs14.statSync(full).mtimeMs;
          if (m > newest)
            newest = m;
        } catch {
        }
      }
    }
  }
  return `${count}:${newest}`;
}
function mapCategory(category) {
  switch (category.toUpperCase()) {
    case "CORRECTNESS":
    case "MT_CORRECTNESS":
      return "correctness";
    case "SECURITY":
      return "safety";
    case "PERFORMANCE":
    case "BAD_PRACTICE":
    case "STYLE":
    case "I18N":
    case "EXPERIMENTAL":
      return "style";
    default:
      return "correctness";
  }
}
function mapSeverity(priority) {
  switch (priority) {
    case "1":
      return "error";
    case "3":
      return "info";
    default:
      return "warning";
  }
}
function attr(attrs, name) {
  const m = new RegExp(`\\b${name}="([^"]*)"`).exec(attrs);
  return m ? m[1] : void 0;
}
function firstSentence(text) {
  const trimmed = text.replace(/\s+/g, " ").trim();
  const dot = trimmed.indexOf(". ");
  return (dot > 0 ? trimmed.slice(0, dot + 1) : trimmed).slice(0, 300);
}
function parseSpotbugsXml(raw) {
  const xml = raw.length > MAX_XML_BYTES ? raw.slice(0, MAX_XML_BYTES) : raw;
  const diagnostics = [];
  const blockRe = /<BugInstance\b([^>]*)>([\s\S]*?)<\/BugInstance>/g;
  let block;
  let index = 0;
  while ((block = blockRe.exec(xml)) !== null) {
    if (diagnostics.length >= MAX_DIAGNOSTICS)
      break;
    const headAttrs = block[1];
    const body = block[2];
    const type = attr(headAttrs, "type") || "SPOTBUGS";
    const priority = attr(headAttrs, "priority") || "2";
    const category = attr(headAttrs, "category") || "CORRECTNESS";
    let filePath;
    let line = 1;
    const slRe = /<SourceLine\b([^>]*?)\/?>/g;
    let sl;
    while ((sl = slRe.exec(body)) !== null) {
      const slAttrs = sl[1];
      const start = attr(slAttrs, "start");
      const sourcepath = attr(slAttrs, "sourcepath");
      const sourcefile = attr(slAttrs, "sourcefile");
      if (!start || !(sourcepath || sourcefile))
        continue;
      filePath = sourcepath || sourcefile;
      line = Number(start) || 1;
      if (attr(slAttrs, "primary") === "true")
        break;
    }
    if (!filePath)
      continue;
    const longMsgMatch = /<LongMessage>([\s\S]*?)<\/LongMessage>/.exec(body);
    const shortMsgMatch = /<ShortMessage>([\s\S]*?)<\/ShortMessage>/.exec(body);
    const longMsg = longMsgMatch ? decodeXmlEntities(longMsgMatch[1].trim()) : "";
    const shortMsg = shortMsgMatch ? decodeXmlEntities(shortMsgMatch[1].trim()) : "";
    const message = shortMsg || longMsg || type;
    const fixSuggestion = longMsg ? firstSentence(longMsg) : void 0;
    diagnostics.push({
      id: `spotbugs:${type}:${path34.basename(filePath)}:${line}:${index}`,
      message: `[${type}] ${message}`,
      filePath,
      line,
      column: 1,
      severity: mapSeverity(priority),
      // Bug patterns are advisory by default (not always exploitable); a user
      // can promote to blocking via config. So semantic stays "warning".
      semantic: "warning",
      tool: "spotbugs",
      rule: type,
      defectClass: mapCategory(category),
      fixable: false,
      autoFixAvailable: false,
      fixKind: fixSuggestion ? "suggestion" : void 0,
      fixSuggestion
    });
    index++;
  }
  return diagnostics;
}
function decodeXmlEntities(s) {
  return s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
var spotbugsRunner = {
  id: "spotbugs",
  appliesTo: ["java", "kotlin"],
  priority: PRIORITY.DEEP_LANGUAGE_ANALYSIS,
  timeoutMs: 12e4,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "spotbugs");
    const classesDir = findCompiledClassesDir(cwd);
    if (!classesDir) {
      ctx.log?.("spotbugs: Java project detected but no compiled .class files found \u2014 run `mvn compile` / `gradle build` first");
      return { status: "skipped", diagnostics: [], semantic: "none" };
    }
    if (!await resolveToolCommandWithInstallFallback(cwd, "java")) {
      return toolAbsentSkip(cwd, { id: "java", runtime: true });
    }
    const signature = classesSignature(classesDir);
    const cached = scanCache.get(classesDir);
    if (cached && cached.signature === signature) {
      return verdictOf(cached.diagnostics);
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "spotbugs");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "spotbugs" });
    const tmpXml = path34.join(scannerReportParentDir(), `pi-lens-spotbugs-${process.pid}-${randomUUID()}.xml`);
    const result = await safeSpawnAsync(cmd, [
      "-textui",
      "-xml:withMessages",
      "-low",
      "-longBugCodes",
      "-output",
      tmpXml,
      classesDir
    ], { cwd, timeout: 12e4 });
    let xml = "";
    try {
      xml = fs14.readFileSync(tmpXml, "utf8");
    } catch {
      const outcome = classifyRunOutcome({ result, reportMissing: true });
      if (outcome.kind === "did-not-run")
        return faultSkip("did-not-run");
      if (outcome.status !== null && outcome.status > 1) {
        return {
          status: "failed",
          diagnostics: [],
          semantic: "none",
          rawOutput: (result.stderr || "").slice(0, 500)
        };
      }
      recordParsedNothing({
        tool: "spotbugs",
        status: outcome.status,
        output: "",
        parsedCount: 0,
        unreadable: true,
        fields: { outcome: "report-missing" }
      });
      return faultSkip("report-missing");
    } finally {
      try {
        fs14.rmSync(tmpXml, { force: true });
      } catch {
      }
    }
    if (!/<BugCollection[\s>]/.test(xml) || !/<\/BugCollection>\s*$/.test(xml)) {
      recordParsedNothing({
        tool: "spotbugs",
        status: result.status ?? null,
        output: xml,
        parsedCount: 0,
        unreadable: true
      });
      return faultSkip("report-unreadable");
    }
    const diagnostics = parseSpotbugsXml(xml);
    scanCache.set(classesDir, { signature, diagnostics });
    return verdictOf(diagnostics);
  }
};
function verdictOf(diagnostics) {
  if (!hasEntries(diagnostics))
    return cleanResult();
  return findingsResult(diagnostics, {
    status: "succeeded",
    semantic: "warning"
  });
}
var spotbugs_default = spotbugsRunner;

// dist/clients/dispatch/runners/shellcheck.js
import * as path35 from "node:path";
var SHELLCHECK_EXIT_CODES = { ran: [1] };
var SHELLCHECK_REPORT = {
  list: {
    fields: {
      file: "text",
      line: "line",
      message: "nonempty",
      column: { optional: "number" },
      level: { optional: "string" },
      code: { optional: "number" },
      fix: { optional: "unknown" }
    }
  }
};
function parseShellcheckOutput(raw, filePath, cwd, sink) {
  const parsed = sink.json(raw, SHELLCHECK_REPORT);
  if (!parsed)
    return null;
  const diagnostics = [];
  const absTarget = path35.resolve(cwd, filePath);
  for (const item of parsed) {
    if (!pathsEqual(path35.resolve(cwd, item.file), absTarget)) {
      continue;
    }
    const severityMap = {
      error: "error",
      warning: "warning",
      info: "info",
      style: "info"
    };
    const severity = severityMap[item.level || "warning"] || "warning";
    const ruleCode = item.code ? `SC${item.code}` : "unknown";
    diagnostics.push({
      id: `shellcheck-${item.line}-${ruleCode}`,
      message: `[${ruleCode}] ${item.message}`,
      filePath,
      line: item.line,
      column: item.column || 1,
      severity,
      semantic: semanticFor(severity),
      tool: "shellcheck",
      rule: ruleCode,
      fixable: !!item.fix,
      autoFixAvailable: false,
      fixKind: item.fix ? "suggestion" : void 0
    });
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var shellcheckRunner = {
  id: "shellcheck",
  appliesTo: ["shell"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  // Shell scripts in test directories should still be checked
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "shellcheck");
    const cover = lspPrimaryCoversFile(ctx, "shellcheck");
    if (cover && coveringLaneAnswered(ctx, cover) && await ctx.hasTool("shellcheck")) {
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        skipReason: "covered-by-primary",
        // WHO claimed (#3968 F2): declared (the row's own covers, gated
        // on the custom row's own command) or builtin-fact.
        claimSource: cover.claimSource,
        // #4484 round 8: the lane this skip defers to (it answered).
        coveredBy: { runnerId: "lsp", serverId: cover.serverId }
      };
    }
    const dialectInfo = resolveShellFileDialect(ctx.filePath);
    if (!isShellcheckDialectSupported(dialectInfo.dialect)) {
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        skipReason: "dialect-unsupported"
      };
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "shellcheck");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "shellcheck" });
    const args = ["--format", "json"];
    if (!dialectInfo.shebang && !dialectInfo.directive) {
      args.push("--shell", dialectInfo.dialect);
    }
    const configDir = path35.dirname(path35.resolve(cwd, ctx.filePath));
    if (!hasToolConfig("shellcheck", configDir)) {
      args.push("--severity", "info");
    }
    args.push(ctx.filePath);
    const result = await safeSpawnAsync(cmd, args, { cwd, timeout: 15e3 });
    const parsed = parseToolRun("shellcheck", { result, exitCodes: SHELLCHECK_EXIT_CODES }, (output, sink) => parseShellcheckOutput(output, ctx.filePath, cwd, sink), { parseStreams: "stdout-else-stderr" });
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "shellcheck",
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      report: parsed.report
    });
  }
};
var shellcheck_default = shellcheckRunner;

// dist/clients/dispatch/runners/fish-indent.js
import { resolve as resolve31 } from "node:path";
var fishIndent = createAvailabilityChecker("fish_indent");
var fish = createAvailabilityChecker("fish");
var SYNTAX_STEP = "fish-syntax-check";
function parseSyntaxErrors(output, filePath, cwd) {
  const diagnostics = [];
  for (const line of output.split("\n")) {
    const [, reported, lineText, message] = line.match(/^(.+) \(line (\d+)\): (.+)$/) ?? [];
    if (!reported || !lineText || !message)
      continue;
    const wanted = resolve31(cwd, filePath);
    if (!pathsEqual(resolve31(cwd, reported), wanted) && !(reported.startsWith("~/") && wanted.endsWith(reported.slice(1))))
      continue;
    const lineNumber = Number(lineText);
    diagnostics.push({
      id: `fish-syntax-${filePath}:${lineNumber}`,
      message: `fish: ${message.trim()}`,
      filePath,
      line: lineNumber,
      column: 1,
      severity: "error",
      semantic: "blocking",
      tool: "fish-indent",
      rule: "fish-syntax-error"
    });
    break;
  }
  return diagnostics;
}
var FISH_SYNTAX_EXIT_CODES = { ran: [127] };
var BLOCKING_VERDICT = { status: "failed", semantic: "blocking" };
var fishIndentRunner = {
  id: "fish-indent",
  appliesTo: ["fish"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "fish-indent");
    const availabilityDeadlineAt = Date.now() + HOOK_WALL_BUDGET_MS.tool_result_edit;
    const cmd = ctx.analysisRootMode === "adopted" ? resolveAdoptedRootCommand("fish_indent", ctx, cwd) : await fishIndent.isAvailableAsync(cwd, availabilityDeadlineAt) ? fishIndent.getCommand(cwd) : null;
    if (!cmd)
      return toolAbsentSkip(cwd, { checker: fishIndent });
    const fishCmd = ctx.analysisRootMode === "adopted" ? resolveAdoptedRootCommand("fish", ctx, cwd) : await fish.isAvailableAsync(cwd, availabilityDeadlineAt) ? fish.getCommand(cwd) : null;
    if (fishCmd) {
      const syntax = await safeSpawnAsync(fishCmd, ["--no-config", "--no-execute", ctx.filePath], { timeout: 1e4, cwd });
      const parsed = parseToolRun(SYNTAX_STEP, {
        result: syntax,
        output: syntax.stderr ?? "",
        exitCodes: FISH_SYNTAX_EXIT_CODES
      }, (output) => entriesOnly(parseSyntaxErrors(output, ctx.filePath, cwd)));
      if (hasEntries(parsed.diagnostics)) {
        return findingsResult(parsed.diagnostics, BLOCKING_VERDICT);
      }
    } else {
      recordDegradationOnce({
        kind: "fish-syntax-check-unavailable",
        subject: "fish",
        reason: "fish not found next to fish_indent: syntax errors are not checked"
      });
    }
    const result = await safeSpawnAsync(cmd, ["--check", ctx.filePath], {
      timeout: 1e4,
      cwd
    });
    if (result.status === 0) {
      const read = readReport((result.stdout ?? "") + (result.stderr ?? ""), () => null, { silentWhenClean: true });
      return finishParsedRun({
        tool: "fish_indent",
        ctx,
        result,
        diagnostics: [],
        report: read.report
      });
    }
    if (result.signal || result.status === null) {
      const didNotRun = skipUnlessToolRan("fish_indent", { result });
      if (didNotRun)
        return didNotRun;
    }
    const stderrLine = (result.stderr ?? "").split("\n").find((l) => l.trim() && !pathsEqual(resolve31(cwd, l.trim()), resolve31(cwd, ctx.filePath)));
    if (stderrLine) {
      const lineMatch = stderrLine.match(/\(line\s+(\d+)\)/);
      const line = lineMatch ? Number(lineMatch[1]) : 1;
      const diagnostics2 = [
        {
          id: `fish-indent-parse-${ctx.filePath}`,
          message: `fish_indent: ${stderrLine.trim()}`,
          filePath: ctx.filePath,
          line,
          column: 1,
          severity: "error",
          semantic: "blocking",
          tool: "fish-indent",
          rule: "fish-indent-parse-error"
        }
      ];
      return findingsResult(diagnostics2, BLOCKING_VERDICT);
    }
    const diagnostics = [
      {
        id: `fish-indent-format-${ctx.filePath}`,
        message: "Fish script is not formatted \u2014 run `fish_indent -w` to fix",
        filePath: ctx.filePath,
        line: 1,
        column: 1,
        severity: "warning",
        semantic: "warning",
        tool: "fish-indent",
        rule: "fish-indent-unformatted",
        fixable: true,
        autoFixAvailable: false,
        fixKind: "manual"
      }
    ];
    return findingsResult(diagnostics, {
      status: "succeeded",
      semantic: "warning"
    });
  }
};
var fish_indent_default = fishIndentRunner;

// dist/clients/dispatch/runners/shfmt.js
var shfmtRunner = {
  id: "shfmt",
  appliesTo: ["shell"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "shfmt");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "shfmt");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "shfmt" });
    const result = await safeSpawnAsync(cmd, ["--diff", ctx.filePath], {
      timeout: 1e4,
      cwd
    });
    const didNotRun = skipUnlessToolRan("shfmt", {
      result,
      output: `${result.stdout ?? ""}${result.stderr ?? ""}`
    });
    if (didNotRun)
      return didNotRun;
    if (result.status === 0) {
      const read = readReport((result.stdout ?? "") + (result.stderr ?? ""), () => null, { silentWhenClean: true });
      return finishParsedRun({
        tool: "shfmt",
        ctx,
        result,
        diagnostics: [],
        report: read.report
      });
    }
    if ((result.status ?? 2) > 1) {
      const errMsg = (result.stderr ?? "").split("\n")[0].trim();
      const diagnostics2 = [
        {
          id: `shfmt-parse-${ctx.filePath}`,
          message: errMsg ? `shfmt parse error: ${errMsg}` : "shfmt: failed to parse shell script",
          filePath: ctx.filePath,
          line: 1,
          column: 1,
          severity: "error",
          semantic: "blocking",
          tool: "shfmt",
          rule: "shfmt-parse-error"
        }
      ];
      return findingsResult(diagnostics2, {
        status: "failed",
        semantic: "blocking"
      });
    }
    if (!hasToolConfig("editorconfig", cwd)) {
      return skipped("not-configured");
    }
    const diffOutput = result.stdout ?? result.stderr ?? "";
    let line = 1;
    const lineMatch = diffOutput.match(/^@@\s+-(\d+)/m);
    if (lineMatch)
      line = Number(lineMatch[1]);
    const diagnostics = [
      {
        id: `shfmt-format-${ctx.filePath}`,
        message: "Shell script is not formatted \u2014 run `shfmt -w` to fix",
        filePath: ctx.filePath,
        line,
        column: 1,
        severity: "warning",
        semantic: "warning",
        tool: "shfmt",
        rule: "shfmt-unformatted",
        fixable: true,
        autoFixAvailable: false,
        fixKind: "manual"
      }
    ];
    return findingsResult(diagnostics, {
      status: "succeeded",
      semantic: "warning"
    });
  }
};
var shfmt_default = shfmtRunner;

// dist/clients/dispatch/runners/spellcheck.js
import * as path36 from "node:path";
var TYPOS_EXIT_CODES = { ran: [2] };
var TYPOS_RECORD = {
  fields: { type: "string" }
};
var TYPOS_TYPO = {
  fields: {
    type: "string",
    typo: "nonempty",
    line_num: { optional: "line" },
    path: { optional: "string" },
    corrections: { optional: { list: "string" } }
  }
};
function parseTyposOutput(raw, filePath, cwd, sink) {
  const diagnostics = [];
  let readRecords = 0;
  const absTarget = path36.resolve(cwd, filePath);
  for (const line of raw.split("\n")) {
    const entry = sink.json(line, TYPOS_RECORD);
    if (!entry)
      continue;
    readRecords += 1;
    if (entry.type !== "typo")
      continue;
    const typo = sink.json(line, TYPOS_TYPO);
    if (!typo)
      continue;
    if (typo.path && !pathsEqual(path36.resolve(cwd, typo.path), absTarget)) {
      continue;
    }
    const lineNo = typo.line_num ?? 1;
    const corrections = typo.corrections?.join(", ") || "no suggestions";
    const message = `Typo: "${typo.typo}" \u2192 ${corrections}`;
    diagnostics.push({
      id: `typos-${lineNo}-${typo.typo}`,
      message,
      filePath,
      line: lineNo,
      column: 1,
      // typos-cli doesn't provide column, just byte offset
      severity: "warning",
      semantic: "warning",
      tool: "typos",
      rule: "typo",
      fixable: !!typo.corrections?.length,
      autoFixAvailable: false,
      fixKind: typo.corrections?.length ? "suggestion" : void 0,
      fixSuggestion: typo.corrections?.[0]
    });
  }
  if (hasEntries(diagnostics))
    return diagnostics;
  return readRecords > 0 ? EMPTY_REPORT : null;
}
var spellcheckRunner = {
  id: "spellcheck",
  appliesTo: ["markdown"],
  priority: PRIORITY.DOC_QUALITY,
  skipTestFiles: false,
  // Check docs in test files too
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "spellcheck/typos");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "typos");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "typos" });
    const args = ["--format", "json", ctx.filePath];
    const result = await safeSpawnAsync(cmd, args, {
      cwd,
      timeout: 15e3
    });
    const run = parseToolRun(
      "spellcheck",
      { result, exitCodes: TYPOS_EXIT_CODES },
      (out, sink) => parseTyposOutput(out, ctx.filePath, cwd, sink),
      // typos prints nothing for a clean file (fixture spellcheck/real,
      // clean run).
      {
        parseOutput: `${result.stdout ?? ""}${result.stderr ?? ""}`,
        silentWhenClean: true
      }
    );
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "spellcheck",
      ctx,
      result,
      diagnostics: run.diagnostics,
      report: run.report,
      classify: () => ({ status: "failed", semantic: "warning" })
    });
  }
};
var spellcheck_default = spellcheckRunner;

// dist/clients/dispatch/runners/sqlfluff.js
import * as path37 from "node:path";
var SQLFLUFF_EXIT_CODES = { ran: [1] };
var SQLFLUFF_REPORT = {
  list: {
    fields: {
      filepath: "string",
      violations: {
        list: {
          fields: {
            description: "nonempty",
            code: { optional: "string" },
            // sqlfluff 3+ prints `start_line_*`; `line_*` is the older
            // spelling (real 4.6.0 and the 4.3.0 fixture, #6250 r1).
            start_line_no: { optional: "number" },
            start_line_pos: { optional: "number" },
            line_no: { optional: "number" },
            line_pos: { optional: "number" }
          }
        }
      }
    }
  }
};
var SQLFLUFF_FIXABLE_RULES = /* @__PURE__ */ new Set([
  // Layout — pure formatting
  "LT01",
  "LT02",
  "LT03",
  "LT04",
  "LT05",
  "LT06",
  "LT07",
  "LT08",
  "LT09",
  "LT10",
  "LT11",
  "LT12",
  "LT13",
  // Capitalisation — pure formatting
  "CP01",
  "CP02",
  "CP03",
  "CP04",
  "CP05",
  // Aliasing — safe formatting / unused-alias removal
  "AL01",
  "AL05",
  "AL06",
  "AL07",
  "AL08",
  "AL09",
  // Convention — safe formatting / equivalent rewrites
  "CV01",
  "CV02",
  "CV06",
  "CV07",
  "CV10",
  "CV11",
  // References — quoting / qualifier formatting
  "RF02",
  "RF04",
  "RF05",
  "RF06",
  // Structure — only deterministic-safe simplifications
  "ST01",
  "ST02"
]);
function parseSqlfluffOutput(raw, filePath, cwd, sink) {
  const parsed = sink.json(raw, SQLFLUFF_REPORT);
  if (!parsed)
    return null;
  const diagnostics = [];
  const absTarget = path37.resolve(cwd, filePath);
  for (const item of parsed) {
    if (item.filepath && !pathsEqual(path37.resolve(cwd, item.filepath), absTarget)) {
      continue;
    }
    for (const v of item.violations) {
      const code = v.code ?? "SQL";
      const line = v.start_line_no ?? v.line_no ?? 1;
      const column = v.start_line_pos ?? v.line_pos ?? 1;
      const fixable = SQLFLUFF_FIXABLE_RULES.has(code);
      diagnostics.push({
        id: `sqlfluff-${line}-${column}-${code}`,
        message: `[${code}] ${v.description}`,
        filePath,
        line,
        column,
        severity: "warning",
        semantic: "warning",
        tool: "sqlfluff",
        rule: code,
        fixable,
        fixSuggestion: fixable ? "Run `sqlfluff fix` to apply the deterministic auto-correction for this rule." : void 0
      });
    }
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var sqlfluffRunner = {
  id: "sqlfluff",
  appliesTo: ["sql"],
  priority: PRIORITY.SQL_LINT,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "sqlfluff");
    const hasConfig = hasToolConfig("sqlfluff", cwd);
    if (!hasConfig) {
      logRunnerAdvisoryOnce(ctx, "sqlfluff", cwd, "sqlfluff: no config detected, using ANSI dialect defaults");
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "sqlfluff");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "sqlfluff" });
    const args = ["lint", "--format", "json"];
    if (!hasConfig) {
      args.push("--dialect", "ansi");
    }
    args.push(ctx.filePath);
    const result = await safeSpawnAsync(cmd, args, {
      timeout: 2e4,
      cwd
    });
    const run = parseToolRun("sqlfluff", { result, exitCodes: SQLFLUFF_EXIT_CODES }, (out, sink) => parseSqlfluffOutput(out, ctx.filePath, cwd, sink), { parseOutput: result.stdout ?? "" });
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    return finishParsedRun({
      tool: "sqlfluff",
      ctx,
      result,
      diagnostics,
      report: run.report,
      classify: () => ({ status: "failed", semantic: "warning" })
    });
  }
};
var sqlfluff_default = sqlfluffRunner;

// dist/clients/dispatch/runners/stylelint.js
import * as path38 from "node:path";
var STYLELINT_EXIT_CODES = { ran: [1, 2] };
function stylelintReport(stdout, stderr) {
  for (const stream of [stdout, stderr]) {
    if (stream?.trimStart().startsWith("["))
      return stream;
  }
  return "";
}
var STYLELINT_REPORT = {
  list: {
    fields: {
      source: { optional: "string" },
      warnings: {
        list: {
          fields: {
            line: "number",
            column: "number",
            severity: "string",
            rule: "string",
            text: "string"
          }
        }
      }
    }
  }
};
var STYLELINT_FIXABLE_RULES = /* @__PURE__ */ new Set([
  // whitespace / spacing — formatter-style, always safe
  "block-no-empty",
  "color-hex-length",
  "declaration-block-no-duplicate-properties",
  "declaration-block-no-redundant-longhand-properties",
  "declaration-block-no-shorthand-property-overrides",
  "declaration-block-single-line-max-declarations",
  "font-family-name-quotes",
  "function-url-quotes",
  "length-zero-no-unit",
  "media-feature-name-no-vendor-prefix",
  "no-descending-specificity",
  "no-duplicate-at-import-rules",
  "no-duplicate-selectors",
  "no-empty-source",
  "no-eol-whitespace",
  "no-extra-semicolons",
  "no-invalid-double-slash-comments",
  "no-missing-end-of-source-newline",
  "number-leading-zero",
  "number-no-trailing-zeros",
  "property-no-vendor-prefix",
  "selector-attribute-quotes",
  "selector-no-vendor-prefix",
  "selector-pseudo-element-colon-notation",
  "selector-type-case",
  "shorthand-property-no-redundant-values",
  "string-quotes",
  "value-no-vendor-prefix"
]);
function parseStylelintJson(raw, filePath, cwd, sink) {
  const results = sink.json(raw, STYLELINT_REPORT);
  if (!results)
    return null;
  const diagnostics = [];
  const absTarget = path38.resolve(cwd, filePath);
  for (const result of results) {
    if (result.source && !pathsEqual(path38.resolve(cwd, result.source), absTarget)) {
      continue;
    }
    for (const w of result.warnings) {
      const severity = w.severity === "error" ? "error" : "warning";
      const fixable = STYLELINT_FIXABLE_RULES.has(w.rule);
      diagnostics.push({
        id: `stylelint-${w.line}-${w.rule}`,
        message: `[${w.rule}] ${w.text.replace(/\s*\(stylelint.*?\)$/, "")}`,
        // NOSONAR S8786: one stylelint warning text from its JSON output, bounded only by the 32 MiB spawn output cap; quadratic on a long blank run (#6253)
        filePath,
        line: w.line,
        column: w.column,
        severity,
        semantic: semanticFor(severity),
        tool: "stylelint",
        rule: w.rule,
        fixable,
        fixSuggestion: fixable ? "Run `stylelint --fix` to apply the deterministic auto-correction for this rule." : void 0
      });
    }
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var stylelintRunner = {
  id: "stylelint",
  appliesTo: ["css"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "stylelint");
    const fileDir = path38.dirname(path38.resolve(cwd, ctx.filePath));
    const hasConfig = hasToolConfig("stylelint", fileDir) || hasToolConfig("stylelint", cwd);
    if (!hasConfig) {
      logRunnerAdvisoryOnce(ctx, "stylelint", cwd, "stylelint: no config detected, running with default rules");
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "stylelint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "stylelint" });
    const result = await safeSpawnAsync(cmd, ["--formatter", "json", ctx.filePath], { timeout: 2e4, cwd });
    const raw = stylelintReport(result.stdout, result.stderr);
    const run = parseToolRun(
      "stylelint",
      { result, output: raw, exitCodes: STYLELINT_EXIT_CODES },
      // `stylelintReport` is empty when neither stream opens a JSON array:
      // stylelint prints a report on every run (fixture stylelint/real, clean
      // run on stderr), so that is no report (#5258, #6205), never a clean one.
      (out, sink) => parseStylelintJson(out, ctx.filePath, cwd, sink)
    );
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    return finishParsedRun({
      tool: "stylelint",
      ctx,
      result,
      diagnostics,
      report: run.report
    });
  }
};
var stylelint_default = stylelintRunner;

// dist/clients/dispatch/runners/swiftlint.js
import * as path39 from "node:path";
var SWIFTLINT_REPORT = {
  list: {
    fields: {
      reason: "nonempty",
      rule_id: { optional: "string" },
      character: { optional: "number" },
      file: { optional: "string" },
      severity: { optional: "string" },
      line: { optional: "number" }
    }
  }
};
var SWIFTLINT_FIXABLE_RULES = /* @__PURE__ */ new Set([
  "closing_brace",
  "colon",
  "comma",
  "comma_inheritance",
  "control_statement",
  "duplicate_imports",
  "empty_collection_literal",
  "empty_enum_arguments",
  "empty_parameters",
  "empty_parentheses_with_trailing_closure",
  "empty_string",
  "explicit_init",
  "file_header",
  "joined_default_parameter",
  "legacy_constant",
  "legacy_constructor",
  "legacy_hashing",
  "legacy_nsgeometry_functions",
  "mark",
  "modifier_order",
  "no_extension_access_modifier",
  "no_space_in_method_call",
  "number_separator",
  "opening_brace",
  "operator_usage_whitespace",
  "prefer_zero_over_explicit_init",
  "private_over_fileprivate",
  "protocol_property_accessors_order",
  "redundant_discardable_let",
  "redundant_nil_coalescing",
  "redundant_objc_attribute",
  "redundant_optional_initialization",
  "redundant_string_enum_value",
  "redundant_type_annotation",
  "redundant_void_return",
  "return_arrow_whitespace",
  "self_in_property_initialization",
  "shorthand_operator",
  "sorted_imports",
  "statement_position",
  "trailing_comma",
  "trailing_newline",
  "trailing_semicolon",
  "trailing_whitespace",
  "unneeded_break_in_switch",
  "unneeded_parentheses_in_closure_argument",
  "unused_capture_list",
  "vertical_parameter_alignment",
  "vertical_whitespace",
  "vertical_whitespace_between_cases",
  "vertical_whitespace_closing_braces",
  "vertical_whitespace_opening_braces",
  "void_function_in_ternary",
  "void_return",
  "yoda_condition"
]);
function parseSwiftLintOutput(raw, filePath, cwd, sink) {
  const parsed = sink.json(raw, SWIFTLINT_REPORT);
  if (!parsed)
    return null;
  const diagnostics = [];
  const absTarget = path39.resolve(cwd, filePath);
  for (const item of parsed) {
    if (item.file && !pathsEqual(path39.resolve(cwd, item.file), absTarget)) {
      continue;
    }
    const severityMap = {
      error: "error",
      warning: "warning",
      info: "info"
    };
    const severity = severityMap[item.severity?.toLowerCase() ?? ""] ?? "warning";
    const ruleId = item.rule_id ?? "swiftlint";
    const fixable = SWIFTLINT_FIXABLE_RULES.has(ruleId);
    diagnostics.push({
      id: `swiftlint-${item.line}-${ruleId}`,
      message: `[${ruleId}] ${item.reason}`,
      filePath,
      line: item.line ?? 1,
      column: item.character ?? 1,
      severity,
      semantic: semanticFor(severity),
      tool: "swiftlint",
      rule: ruleId,
      defectClass: "style",
      fixable,
      fixSuggestion: fixable ? "Run `swiftlint --fix` to apply the deterministic auto-correction for this rule." : void 0
    });
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var swiftlintRunner = {
  id: "swiftlint",
  appliesTo: ["swift"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "swiftlint");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "swiftlint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "swiftlint" });
    const result = await safeSpawnAsync(cmd, ["--reporter", "json", path39.resolve(cwd, ctx.filePath)], { cwd, timeout: 15e3 });
    const run = parseToolRun("swiftlint", {
      result,
      // EXIT TABLE (SwiftLint 0.56 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      // 2 is admitted although it is an error: its output is then read by
      // the parser, and a run that printed nothing parseable is a parse
      // error (failed/parser_error), never a clean file (#5411).
      exitCodes: { ran: [1, 2] }
    }, (out, sink) => parseSwiftLintOutput(out, ctx.filePath, cwd, sink));
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "swiftlint",
      ctx,
      result,
      diagnostics: run.diagnostics,
      report: run.report
    });
  }
};
var swiftlint_default = swiftlintRunner;

// dist/clients/dispatch/runners/taplo.js
import * as path40 from "node:path";
var TAPLO_EXIT_CODES = { ran: [1] };
var HEADER_PATTERN = /^\s*(error|warning):(.*)$/;
var LOCATION_LEAD = "\u250C\u2500";
var LOCATION_PATTERN = /^\s*┌─\s+(.+?):(\d+):(\d+)$/;
function parseTaploOutput(raw, filePath, cwd) {
  const diagnostics = [];
  let located = 0;
  if (!raw.trim())
    return null;
  const absTarget = path40.resolve(cwd, filePath);
  const lines = stripAnsi(raw ?? "").split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const header = HEADER_PATTERN.exec(lines[i].trimEnd());
    if (!header)
      continue;
    const severityWord = header[1];
    const summary = header[2].trim();
    if (!summary)
      continue;
    let line = null;
    let column = 1;
    for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
      if (!lines[j].includes(LOCATION_LEAD))
        continue;
      const location = LOCATION_PATTERN.exec(lines[j].trimEnd());
      if (!location)
        continue;
      located += 1;
      if (!pathsEqual(path40.resolve(cwd, location[1].trim()), absTarget)) {
        continue;
      }
      line = Number.parseInt(location[2], 10) || 1;
      column = Number.parseInt(location[3], 10) || 1;
      break;
    }
    if (line === null)
      continue;
    const severity = severityWord === "warning" ? "warning" : "error";
    diagnostics.push({
      id: `taplo-${severity}-${line}-${column}`,
      message: summary,
      filePath,
      line,
      column,
      severity,
      semantic: semanticFor(severity),
      tool: "taplo",
      rule: `taplo/${severity}`,
      fixable: false
    });
  }
  if (located === 0)
    return null;
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var taploRunner = {
  id: "taplo",
  appliesTo: ["toml"],
  priority: PRIORITY.FORMAT_AND_LINT_PRIMARY,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "taplo");
    const cover = lspPrimaryCoversFile(ctx, "taplo");
    if (cover && coveringLaneAnswered(ctx, cover)) {
      return {
        status: "skipped",
        diagnostics: [],
        semantic: "none",
        // The closed skip taxonomy — the shellcheck lane named its skip
        // since #3968; this lane's identical skip was bare, reading as
        // an unexplained empty output on the delivery surfaces
        // (defect shape 10). F2 adds the claim's provenance beside it.
        skipReason: "covered-by-primary",
        claimSource: cover.claimSource,
        // #4484 round 8: the lane this skip defers to (it answered).
        coveredBy: { runnerId: "lsp", serverId: cover.serverId }
      };
    }
    const projectTaplo = findLocalBinUpwards("taplo", cwd);
    let cmd = localBinPath(projectTaplo) ?? null;
    if (!cmd) {
      cmd = await resolveToolCommandWithInstallFallback(cwd, "taplo");
    }
    if (!cmd)
      return toolAbsentSkip(cwd, {
        id: "taplo",
        trustRefused: isLocalBinTrustRefusal(projectTaplo)
      });
    const absPath = path40.resolve(cwd, ctx.filePath);
    const result = await safeSpawnAsync(cmd, ["check", "--colors", "never", absPath], { cwd, timeout: 15e3 });
    const raw = result.stderr?.trim() ? result.stderr : result.stdout ?? "";
    const run = parseToolRun("taplo", { result, output: raw, exitCodes: TAPLO_EXIT_CODES }, (out) => parseTaploOutput(out, ctx.filePath, cwd));
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "taplo",
      // #5258 known-good form: its clean run prints tracing `INFO` lines on stderr (fixture taplo/real).
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: run.diagnostics,
      report: run.report,
      classify: () => ({ status: "failed", semantic: "blocking" })
    });
  }
};
var taplo_default = taploRunner;

// dist/clients/dispatch/runners/terragrunt.js
import * as path41 from "node:path";
var TERRAGRUNT_FIELDS = {
  severity: { optional: "unknown" },
  summary: { optional: "string" },
  detail: { optional: "string" },
  range: {
    optional: {
      fields: {
        filename: { optional: "string" },
        start: {
          optional: {
            fields: {
              line: { optional: "number" },
              column: { optional: "number" }
            }
          }
        }
      }
    }
  }
};
var TERRAGRUNT_DIAGNOSTIC = {
  either: [
    { fields: { ...TERRAGRUNT_FIELDS, summary: "nonempty" } },
    { fields: { ...TERRAGRUNT_FIELDS, detail: "nonempty" } }
  ]
};
function normalizeSeverity(raw) {
  if (typeof raw === "number")
    return raw === 1 ? "error" : "warning";
  if (typeof raw === "string" && raw.toLowerCase() === "error")
    return "error";
  return "warning";
}
function readDiagnostics(raw, sink) {
  const list = sink.json(raw, { list: TERRAGRUNT_DIAGNOSTIC });
  if (list)
    return list;
  const wrapper = sink.json(raw, {
    fields: {
      invalid_files: {
        list: { fields: { diagnostics: { list: TERRAGRUNT_DIAGNOSTIC } } }
      }
    }
  });
  return wrapper ? wrapper.invalid_files.flatMap((f) => f.diagnostics) : null;
}
function parseTerragruntOutput(raw, filePath, absPath, sink) {
  const rawDiagnostics = readDiagnostics(raw, sink);
  if (!rawDiagnostics)
    return null;
  const unitDir = path41.dirname(absPath);
  const diagnostics = [];
  for (const d of rawDiagnostics) {
    const diagFile = d.range?.filename;
    if (diagFile && !pathsEqual(path41.resolve(unitDir, diagFile), absPath)) {
      sink.otherFile({
        file: diagFile,
        line: d.range?.start?.line,
        message: d.summary || d.detail
      });
      continue;
    }
    const line = d.range?.start?.line ?? 1;
    const column = d.range?.start?.column ?? 1;
    const severity = normalizeSeverity(d.severity);
    const message = d.summary || d.detail || "";
    const idMessage = message.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 80);
    diagnostics.push({
      id: `terragrunt-hclvalidate-${line}-${column}-${idMessage}`,
      message,
      filePath,
      line,
      column,
      severity,
      semantic: semanticFor(severity),
      tool: "terragrunt",
      fixable: false
    });
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var terragruntRunner = {
  id: "terragrunt",
  appliesTo: ["terragrunt"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "terragrunt");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "terragrunt");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "terragrunt" });
    const absPath = path41.resolve(cwd, ctx.filePath);
    const fileDir = path41.dirname(absPath);
    const result = await safeSpawnAsync(cmd, ["hcl", "validate", "--json", "--non-interactive"], { cwd: fileDir, timeout: 3e4 });
    if (spawnFailedWithNoOutput(result))
      return faultSkip("did-not-run");
    const read = readReport(result.stdout || "", (out, sink) => parseTerragruntOutput(out, ctx.filePath, absPath, sink), { silentWhenClean: true });
    const diagnostics = read.diagnostics;
    const cutShort = faultIfCutShort(result, diagnostics);
    if (cutShort)
      return cutShort;
    return finishParsedRun({
      tool: "terragrunt",
      ctx,
      result,
      diagnostics,
      report: read.report,
      classify: (diagnostics2) => {
        const hasErrors = diagnostics2.some((d) => d.severity === "error");
        return {
          status: hasErrors ? "failed" : "succeeded",
          semantic: hasErrors ? "blocking" : "warning"
        };
      }
    });
  }
};
var terragrunt_default = terragruntRunner;

// dist/clients/dispatch/runners/tflint.js
import * as path42 from "node:path";
var TFLINT_REPORT = {
  fields: {
    issues: {
      optional: {
        list: {
          fields: {
            rule: { fields: { name: "string", severity: "string" } },
            message: "string",
            range: {
              fields: {
                filename: { optional: "string" },
                start: { fields: { line: "number", column: "number" } }
              }
            }
          }
        }
      }
    },
    errors: { optional: { list: { fields: { message: "string" } } } }
  }
};
function parseTflintOutput(raw, filePath, toolCwd, sink) {
  const parsed = sink.json(raw, TFLINT_REPORT);
  if (!parsed || parsed.issues == null && parsed.errors == null)
    return null;
  const issues = parsed.issues ?? [];
  if (issues.length === 0 && (parsed.errors?.length ?? 0) > 0)
    return null;
  const absTarget = path42.resolve(toolCwd, filePath);
  const diagnostics = issues.flatMap((issue) => {
    if (issue.range.filename && !pathsEqual(path42.resolve(toolCwd, issue.range.filename), absTarget)) {
      sink.otherFile({
        file: issue.range.filename,
        line: issue.range.start.line,
        message: issue.message
      });
      return [];
    }
    const severity = issue.rule.severity === "error" ? "error" : "warning";
    return [
      {
        id: `tflint-${issue.rule.name}-${issue.range.start.line}`,
        message: `[${issue.rule.name}] ${issue.message}`,
        filePath,
        line: issue.range.start.line,
        column: issue.range.start.column,
        severity,
        semantic: semanticFor(severity),
        tool: "tflint",
        rule: issue.rule.name,
        fixable: false
      }
    ];
  });
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var tflintRunner = {
  id: "tflint",
  appliesTo: ["terraform"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "tflint");
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "tflint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "tflint" });
    const absPath = path42.resolve(cwd, ctx.filePath);
    const fileDir = path42.dirname(absPath);
    const args = [
      "--format=json",
      "--no-color",
      `--filter=${path42.basename(absPath)}`
    ];
    const configPath = process.env.TFLINT_CONFIG_FILE ? void 0 : findToolConfig("tflint", fileDir)?.file;
    if (configPath)
      args.push(`--config=${configPath}`);
    const result = await safeSpawnAsync(cmd, args, {
      cwd: fileDir,
      timeout: 3e4
    });
    const run = parseToolRun("tflint", {
      result,
      // EXIT TABLE (TFLint 0.52 measured fixture): 0 clean; 1 error; 2 findings; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (out, sink) => parseTflintOutput(out, absPath, fileDir, sink));
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    return finishParsedRun({
      tool: "tflint",
      ctx,
      result,
      diagnostics,
      report: run.report,
      classify: (diagnostics2) => {
        const hasErrors = diagnostics2.some((d) => d.severity === "error");
        return {
          status: hasErrors ? "failed" : "succeeded",
          semantic: hasErrors ? "blocking" : "warning"
        };
      }
    });
  }
};
var tflint_default = tflintRunner;

// dist/clients/dispatch/runners/trivy-config.js
import * as fs15 from "node:fs";
import * as path43 from "node:path";
function looksLikeKubernetesManifest(content) {
  for (const doc of content.split(/^---\s*$/m)) {
    if (/^apiVersion:\s*\S/m.test(doc) && /^kind:\s*\S/m.test(doc)) {
      return true;
    }
  }
  return false;
}
function looksLikeCloudFormationTemplate(content) {
  if (/AWSTemplateFormatVersion/.test(content))
    return true;
  if (/Transform:\s*(\[.*)?["']?AWS::Serverless/.test(content))
    return true;
  return /Type["']?\s*:\s*["']?(AWS|Custom|Alexa)::/.test(content);
}
function normalizeSeverity2(raw) {
  const s = typeof raw === "string" ? raw.toUpperCase() : "";
  if (s === "CRITICAL" || s === "HIGH" || s === "MEDIUM" || s === "LOW") {
    return s;
  }
  return "UNKNOWN";
}
var TRIVY_CONFIG_REPORT = {
  fields: {
    SchemaVersion: { optional: "unknown" },
    Results: {
      optional: {
        list: {
          fields: {
            Target: "string",
            Misconfigurations: {
              optional: {
                list: {
                  fields: {
                    ID: "nonempty",
                    Title: { optional: "string" },
                    Severity: { optional: "string" },
                    Resolution: { optional: "string" },
                    CauseMetadata: {
                      optional: {
                        fields: { StartLine: { optional: "number" } }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
function parseTrivyConfigOutput(raw, filePath, cwd, sink) {
  const report = sink.json(raw, TRIVY_CONFIG_REPORT);
  if (!report)
    return null;
  if (report.Results === void 0) {
    return report.SchemaVersion == null ? null : EMPTY_REPORT;
  }
  if (report.Results === null)
    return null;
  const diagnostics = [];
  const absTarget = path43.resolve(cwd, filePath);
  for (const resultEntry of report.Results) {
    if (!pathsEqual(path43.resolve(cwd, resultEntry.Target), absTarget))
      continue;
    for (const m of resultEntry.Misconfigurations ?? []) {
      const id = m.ID;
      const startLine = m.CauseMetadata?.StartLine;
      const line = typeof startLine === "number" && startLine > 0 ? startLine : 1;
      const severity = normalizeSeverity2(m.Severity);
      const title = m.Title ?? id;
      const resolution = m.Resolution ? ` ${m.Resolution}` : "";
      diagnostics.push({
        id: `trivy-config-${id}-${line}`,
        message: `[${id}] ${title} (${severity}).${resolution}`.trim(),
        filePath,
        line,
        column: 1,
        severity: severity === "CRITICAL" ? "error" : "warning",
        semantic: severity === "CRITICAL" ? "blocking" : "warning",
        defectClass: "safety",
        tool: "trivy-config",
        rule: id,
        fixable: false
      });
    }
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
function trivyConfigPolicySkip(cwd) {
  return peekTrivyEnabled(cwd) ? void 0 : "not-enabled";
}
var trivyConfigRunner = {
  id: "trivy-config",
  appliesTo: ["docker", "yaml", "terraform", "json"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  timeoutMs: 6e4,
  skipTestFiles: false,
  policySkip: (ctx) => trivyConfigPolicySkip(resolveRunnerCwd(ctx, "trivy-config")),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "trivy-config");
    const policySkip = trivyConfigPolicySkip(cwd);
    if (policySkip)
      return skipped(policySkip);
    const absPath = path43.resolve(cwd, ctx.filePath);
    if (ctx.kind === "yaml" || ctx.kind === "json") {
      let content = "";
      try {
        content = fs15.readFileSync(absPath, "utf-8");
      } catch {
        return { status: "skipped", diagnostics: [], semantic: "none" };
      }
      const isManifest = ctx.kind === "yaml" ? looksLikeKubernetesManifest(content) || looksLikeCloudFormationTemplate(content) : looksLikeCloudFormationTemplate(content);
      if (!isManifest) {
        return { status: "skipped", diagnostics: [], semantic: "none" };
      }
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "trivy");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "trivy" });
    const severities = resolveSeverityFloor(cwd).join(",");
    const result = await safeSpawnAsync(cmd, [
      "config",
      // `--quiet` alone suppresses both the progress bar and log output.
      // `--no-progress` is NOT a `config` subcommand flag (unlike `fs`,
      // which does accept it) — trivy 0.73.0 exits 1 on the rejected
      // flag, but prints its full usage/help text (thousands of bytes)
      // to STDOUT before the FATAL line on stderr. That stdout is
      // non-empty, so an empty-output-only guard did not catch it: the
      // help text failed to JSON-parse, `parseTrivyConfigOutput`
      // returned `[]`, and this reported `{ status: "succeeded",
      // diagnostics: [] }` — a clean scan — on every single real
      // invocation (refs #1757; verified against the real installed
      // binary, not assumed).
      "--quiet",
      "--format",
      "json",
      "--severity",
      severities,
      absPath
    ], { cwd, timeout: 6e4 });
    const outcome = classifyRunOutcome({
      result,
      output: `${result.stdout ?? ""}${result.stderr ?? ""}`,
      exitCodes: { ran: [] }
    });
    if (outcome.kind !== "ran") {
      incrementDegradationCount({
        kind: "runner-empty-result",
        subject: absPath,
        reason: formatToolFailure({
          tool: "trivy config",
          status: outcome.status,
          signal: outcome.signal,
          stderr: result.stderr || result.error?.message,
          stdout: result.stdout
        })
      });
      return faultSkip(outcome.kind === "rejected-invocation" ? "rejected-invocation" : "did-not-run");
    }
    const read = readReport(result.stdout || "", (out, sink) => parseTrivyConfigOutput(out, ctx.filePath, cwd, sink));
    return finishParsedRun({
      tool: "trivy config",
      ctx,
      result,
      diagnostics: read.diagnostics,
      report: read.report
    });
  }
};
var trivy_config_default = trivyConfigRunner;

// dist/clients/dispatch/runners/vale.js
import * as path44 from "node:path";
var VALE_REPORT = {
  map: {
    list: {
      fields: {
        Message: "nonempty",
        Line: { optional: "number" },
        Span: { optional: { list: "number" } },
        Severity: { optional: "string" },
        Check: { optional: "string" }
      }
    }
  }
};
function parseValeOutput(raw, filePath, cwd, sink) {
  const parsed = sink.json(raw, VALE_REPORT);
  if (!parsed)
    return null;
  const diagnostics = [];
  const absTarget = path44.resolve(cwd, filePath);
  for (const [reported, alerts] of Object.entries(parsed)) {
    if (reported && !pathsEqual(path44.resolve(cwd, reported), absTarget)) {
      continue;
    }
    for (const alert of alerts) {
      const severityMap = {
        error: "error",
        warning: "warning",
        info: "info",
        suggestion: "info"
      };
      const severity = severityMap[alert.Severity?.toLowerCase() ?? ""] ?? "warning";
      diagnostics.push({
        id: `vale-${alert.Line}-${alert.Check ?? "unknown"}`,
        message: `[${alert.Check ?? "vale"}] ${alert.Message}`,
        filePath,
        line: alert.Line ?? 1,
        column: alert.Span?.[0] ?? 1,
        severity,
        semantic: semanticFor(severity),
        tool: "vale",
        rule: alert.Check ?? "vale",
        fixable: false
      });
    }
  }
  return hasEntries(diagnostics) ? diagnostics : EMPTY_REPORT;
}
var valeRunner = {
  id: "vale",
  appliesTo: ["markdown"],
  priority: PRIORITY.DOC_QUALITY,
  skipTestFiles: false,
  requiresConfig: (cwd) => hasToolConfig("vale", cwd),
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "vale");
    if (!valeRunner.requiresConfig?.(cwd)) {
      return skipped("not-configured");
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "vale");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "vale" });
    const result = await safeSpawnAsync(cmd, ["--output", "JSON", optionSafeTargetArg(cwd, ctx.filePath)], { cwd, timeout: 15e3 });
    const run = parseToolRun("vale", {
      result,
      // EXIT TABLE (Vale 3.9.6 docs https://vale.sh/docs/topics/metrics/): 0 clean; 1 findings; 2 error; other nonzero rejected.
      // 2 is admitted although it is an error: its output is then read by
      // the parser, so a run that printed nothing parseable is a parse
      // error, never a clean file (#5411).
      exitCodes: { ran: [1, 2] }
    }, (raw, sink) => parseValeOutput(raw, ctx.filePath, cwd, sink));
    if (run.skipped)
      return run.skipped;
    return finishParsedRun({
      tool: "vale",
      ctx,
      result,
      diagnostics: run.diagnostics,
      report: run.report
    });
  }
};
var vale_default = valeRunner;

// dist/clients/dispatch/runners/tree-sitter.js
import * as path46 from "node:path";

// dist/clients/cache/rule-cache.js
import * as fs16 from "node:fs";
import * as path45 from "node:path";
var CACHE_VERSION = "v7";
function reportBundledRulesRootHealth() {
  reportBundledResourceDirHealth("tree-sitter-queries-dir-missing", BUNDLED_QUERIES_ROOT, getBundledQueriesRootHealth(), "bundled tree-sitter query rules");
}
var RuleCache = class {
  cacheFile;
  cacheDir;
  language;
  constructor(language, rootDir = process.cwd()) {
    this.language = language;
    reportBundledRulesRootHealth();
    this.cacheDir = path45.join(getProjectDataDir(rootDir), "cache");
    this.cacheFile = path45.join(this.cacheDir, `${language}-rules-${CACHE_VERSION}.json`);
  }
  ensureCacheDir() {
    if (!fs16.existsSync(this.cacheDir)) {
      fs16.mkdirSync(this.cacheDir, { recursive: true });
    }
  }
  computeRuleHash(ruleFiles) {
    return computeRuleFilesFingerprint(ruleFiles);
  }
  get(ruleFiles) {
    try {
      this.ensureCacheDir();
      if (!fs16.existsSync(this.cacheFile))
        return null;
      const currentHash = this.computeRuleHash(ruleFiles);
      const cached = readJsonCache(this.cacheFile, (parsed) => {
        const entry = parsed;
        if (entry.version !== CACHE_VERSION || entry.ruleHash !== currentHash) {
          return void 0;
        }
        return entry;
      });
      return cached ?? null;
    } catch {
      return null;
    }
  }
  set(ruleFiles, queries) {
    try {
      this.ensureCacheDir();
      const entry = {
        version: CACHE_VERSION,
        timestamp: Date.now(),
        ruleHash: this.computeRuleHash(ruleFiles),
        queries
      };
      writeFileAtomic(this.cacheFile, JSON.stringify(entry, null, 2));
      this.pruneStaleVersions();
    } catch {
    }
  }
  // Orphaned `<language>-rules-v<N>.json` files from a prior CACHE_VERSION
  // (e.g. v3 entries left behind by the #448 v3→v4 bump) never got cleaned up
  // on their own — nothing ever read or removed them again once the version
  // bumped. Delete every sibling for this language that isn't the current file.
  pruneStaleVersions() {
    const currentName = path45.basename(this.cacheFile);
    const pattern = new RegExp(`^${this.language}-rules-v\\d+\\.json$`);
    let dirents;
    try {
      dirents = fs16.readdirSync(this.cacheDir);
    } catch {
      return;
    }
    for (const name of dirents) {
      if (name === currentName || !pattern.test(name))
        continue;
      try {
        fs16.unlinkSync(path45.join(this.cacheDir, name));
      } catch {
      }
    }
  }
  clear() {
    try {
      if (fs16.existsSync(this.cacheFile)) {
        fs16.unlinkSync(this.cacheFile);
      }
    } catch {
    }
  }
};

// dist/clients/dispatch/runners/tree-sitter.js
var blastCooldownByFile = /* @__PURE__ */ new Map();
var BLAST_COOLDOWN_MS = 5e3;
function runBlastRadiusInBackground(cwd, filePath, languageId, facts) {
  void (async () => {
    try {
      const graph = await buildOrUpdateGraph2(cwd, [filePath], facts);
      const impact = computeImpactCascade2(graph, filePath, cwd);
      logTreeSitter({
        phase: "blast_radius",
        filePath,
        languageId,
        metadata: {
          changedSymbols: impact.changedSymbols,
          neighborFiles: impact.neighborFiles,
          directImporters: impact.directImporters,
          directCallers: impact.directCallers,
          riskFlags: impact.riskFlags
        }
      });
    } catch {
    }
  })();
}
var JSTS_SHARED_ENTITY_QUERIES = [
  {
    id: "entity-jsts-function",
    kind: "function",
    query: "(function_declaration name: (identifier) @NAME)"
  },
  {
    id: "entity-jsts-method",
    kind: "method",
    query: "(method_definition name: (property_identifier) @NAME)"
  },
  {
    id: "entity-jsts-arrow",
    kind: "function",
    query: "(lexical_declaration (variable_declarator name: (identifier) @NAME value: [(arrow_function) (function_expression)]))"
  }
];
var TS_STRUCTURAL_ENTITY_QUERIES = [
  {
    id: "entity-ts-interface",
    kind: "interface",
    query: "(interface_declaration name: (type_identifier) @NAME)"
  },
  {
    id: "entity-ts-type",
    kind: "type",
    query: "(type_alias_declaration name: (type_identifier) @NAME)"
  },
  {
    id: "entity-ts-enum",
    kind: "enum",
    query: "(enum_declaration name: (identifier) @NAME)"
  }
];
var ENTITY_QUERIES = {
  typescript: [
    // class name node differs between TS (type_identifier) and JS (identifier)
    {
      id: "entity-ts-class",
      kind: "class",
      query: "(class_declaration name: (type_identifier) @NAME)"
    },
    ...JSTS_SHARED_ENTITY_QUERIES,
    ...TS_STRUCTURAL_ENTITY_QUERIES
  ],
  javascript: [
    {
      id: "entity-js-class",
      kind: "class",
      query: "(class_declaration name: (identifier) @NAME)"
    },
    ...JSTS_SHARED_ENTITY_QUERIES
  ],
  python: [
    {
      id: "entity-py-function",
      kind: "function",
      query: "(function_definition name: (identifier) @NAME)"
    },
    {
      id: "entity-py-class",
      kind: "class",
      query: "(class_definition name: (identifier) @NAME)"
    }
  ],
  go: [
    {
      id: "entity-go-function",
      kind: "function",
      query: "(function_declaration name: (identifier) @NAME)"
    },
    {
      id: "entity-go-method",
      kind: "method",
      query: "(method_declaration name: (field_identifier) @NAME)"
    },
    {
      id: "entity-go-type",
      kind: "type",
      query: "(type_spec name: (type_identifier) @NAME)"
    }
  ],
  rust: [
    {
      id: "entity-rs-function",
      kind: "function",
      query: "(function_item name: (identifier) @NAME)"
    },
    {
      id: "entity-rs-struct",
      kind: "struct",
      query: "(struct_item name: (type_identifier) @NAME)"
    },
    {
      id: "entity-rs-enum",
      kind: "enum",
      query: "(enum_item name: (type_identifier) @NAME)"
    },
    // trait changes break all implementors — critical for blast-radius
    {
      id: "entity-rs-trait",
      kind: "trait",
      query: "(trait_item name: (type_identifier) @NAME)"
    },
    {
      id: "entity-rs-type",
      kind: "type",
      query: "(type_item name: (type_identifier) @NAME)"
    }
  ],
  ruby: [
    {
      id: "entity-rb-method",
      kind: "method",
      query: "(method name: (identifier) @NAME)"
    },
    // singleton methods (def self.foo) — class-level, miss changes without this
    {
      id: "entity-rb-singleton-method",
      kind: "method",
      query: "(singleton_method name: (identifier) @NAME)"
    },
    {
      id: "entity-rb-class",
      kind: "class",
      query: "(class name: (constant) @NAME)"
    },
    {
      id: "entity-rb-module",
      kind: "module",
      query: "(module name: (constant) @NAME)"
    }
  ],
  c: [
    {
      id: "entity-c-function",
      kind: "function",
      query: "(function_definition declarator: (function_declarator declarator: (identifier) @NAME))"
    },
    {
      id: "entity-c-typedef",
      kind: "type",
      query: "(type_definition declarator: (type_identifier) @NAME)"
    },
    {
      id: "entity-c-struct",
      kind: "struct",
      query: "(struct_specifier name: (type_identifier) @NAME)"
    },
    {
      id: "entity-c-enum",
      kind: "enum",
      query: "(enum_specifier name: (type_identifier) @NAME)"
    }
  ],
  cpp: [
    {
      id: "entity-cpp-function",
      kind: "function",
      query: "(function_definition declarator: (function_declarator declarator: (identifier) @NAME))"
    },
    {
      id: "entity-cpp-class",
      kind: "class",
      query: "(class_specifier name: (type_identifier) @NAME)"
    },
    {
      id: "entity-cpp-struct",
      kind: "struct",
      query: "(struct_specifier name: (type_identifier) @NAME)"
    },
    {
      id: "entity-cpp-namespace",
      kind: "namespace",
      query: "(namespace_definition name: (namespace_identifier) @NAME)"
    }
  ]
};
async function extractEntitySnapshot(client, filePath, languageId, contentOverride) {
  const defs = ENTITY_QUERIES[languageId] ?? [];
  const snapshot = /* @__PURE__ */ new Map();
  for (const def of defs) {
    const matches = await client.runQueryOnFile(
      {
        id: def.id,
        name: def.id,
        severity: "info",
        category: "entity",
        language: languageId,
        message: "",
        query: def.query,
        metavars: ["NAME"],
        has_fix: false,
        filePath: ""
      },
      filePath,
      languageId,
      { maxResults: 200 },
      // Parse the same buffer content the diagnostics phase used (#885).
      // Without this, unsaved buffers snapshot stale disk content and
      // thrash the parse-cache entry the rule walk just populated.
      contentOverride
    );
    for (const match of matches) {
      const name = match.captures.NAME?.trim();
      if (!name)
        continue;
      const key = `${def.kind}:${name}`;
      snapshot.set(key, `${match.line}:${match.matchedText.slice(0, 400)}`);
    }
  }
  return snapshot;
}
var SILENT_ERROR_QUERY_IDS = /* @__PURE__ */ new Set([
  "empty-catch",
  "python-empty-except",
  "ruby-empty-rescue",
  "go-bare-error",
  "no-discarded-error"
]);
function defaultFixSuggestion2(defectClass, ruleId) {
  if (defectClass === "silent-error") {
    return "Handle the error path explicitly: add logging/telemetry and rethrow or return a typed error result.";
  }
  if (defectClass === "secrets") {
    return "Move secret material to environment/secret manager and read it at runtime.";
  }
  if (defectClass === "injection") {
    return "Replace dynamic execution/string interpolation with parameterized or allowlisted operations.";
  }
  if (defectClass === "async-misuse") {
    return "Restructure async flow to handle errors and sequencing deterministically (await/try-catch or explicit concurrency control).";
  }
  if (ruleId.includes("unwrap")) {
    return "Replace unwrap() with explicit error handling (match/if-let) or propagate with ?.";
  }
  return "Refactor this pattern to a safer, explicit form matching project conventions.";
}
function getTotalLinesChanged(ranges) {
  if (!ranges || ranges.length === 0)
    return 0;
  return ranges.reduce((total, r) => total + (r.end - r.start + 1), 0);
}
var ENTITY_EXTRACTION_LINE_THRESHOLD = 5;
var treeSitterRunner = {
  id: "tree-sitter",
  appliesTo: [
    "jsts",
    "python",
    "go",
    "rust",
    "ruby",
    "cxx",
    "csharp",
    "php",
    "css"
  ],
  priority: PRIORITY.STRUCTURAL_ANALYSIS,
  skipTestFiles: false,
  // Run on test files too (structural issues matter there)
  // #5621: it reads the `file.content` fact, never the disk.
  lintsGivenContent: true,
  async run(ctx) {
    const client = getSharedTreeSitterClient();
    logTreeSitter({ phase: "runner_start", filePath: ctx.filePath });
    if (!client || !client.isAvailable()) {
      logTreeSitter({
        phase: "runner_skip",
        filePath: ctx.filePath,
        reason: isTreeSitterWasmAborted() ? "wasm_aborted" : "client_unavailable",
        status: "skipped"
      });
      return faultSkip("did-not-run");
    }
    const initialized = await client.init();
    if (!initialized) {
      logTreeSitter({
        phase: "runner_skip",
        filePath: ctx.filePath,
        reason: "client_init_failed",
        status: "skipped"
      });
      return faultSkip("did-not-run");
    }
    const filePath = ctx.filePath;
    const ext = path46.extname(filePath).toLowerCase();
    const languageId = resolveTreeSitterLanguage(filePath);
    if (!languageId) {
      logTreeSitter({
        phase: "runner_skip",
        filePath: ctx.filePath,
        reason: `unsupported_extension:${ext}`,
        status: "skipped"
      });
      return skipped("no-files-matched");
    }
    let languageQueries = [];
    const cache = new RuleCache(languageId, ctx.cwd);
    const ruleFiles = ruleFilesForLanguage(languageId, ctx.cwd);
    const cached = cache.get(ruleFiles);
    let cacheHit = false;
    if (cached) {
      cacheHit = true;
      languageQueries = cached.queries.map((q) => ({
        ...q,
        has_fix: q.has_fix ?? false,
        filePath: q.filePath ?? ""
      })).filter((q) => !isDisabledQueryFilePath(q.filePath));
    } else {
      await queryLoader.loadQueries(ctx.cwd, { force: true });
      languageQueries = queriesForLanguage(new Map(ruleSourceLanguages(languageId).map((lang) => [
        lang,
        queryLoader.getQueriesForLanguage(lang)
      ])), languageId);
      cache.set(ruleFiles, languageQueries.map((q) => ({
        id: q.id,
        name: q.name,
        severity: q.severity,
        language: q.language,
        message: q.message,
        query: q.query,
        metavars: q.metavars,
        post_filter: q.post_filter,
        post_filter_params: q.post_filter_params,
        defect_class: q.defect_class,
        inline_tier: q.inline_tier,
        skip_test_files: q.skip_test_files,
        ignore_paths: q.ignore_paths,
        has_fix: q.has_fix,
        fix_action: q.fix_action,
        filePath: q.filePath
      })));
    }
    if (languageQueries.length === 0) {
      const rulesLoaded = getBundledQueriesRootHealth().status === "healthy";
      logTreeSitter({
        phase: "runner_skip",
        filePath,
        languageId,
        reason: rulesLoaded ? "no_rules_for_language" : "rules_not_loaded"
      });
      return rulesLoaded ? skipped("no-files-matched") : faultSkip("did-not-run");
    }
    const fileIsTest = isTestFile(filePath);
    const ignoreRoot = ctx.projectRoot ?? ctx.cwd;
    const effectiveQueries = (ctx.blockingOnly ? languageQueries.filter((q) => q.inline_tier !== "review") : languageQueries).filter((q) => !(fileIsTest && q.skip_test_files) && !isRuleIgnoredForPath(filePath, ignoreRoot, q.ignore_paths) && !ruleIgnoredForPath(q.id, filePath, ignoreRoot, ctx.rulePolicy));
    logTreeSitter({
      phase: "queries_loaded",
      filePath,
      languageId,
      queryCount: languageQueries.length,
      effectiveQueryCount: effectiveQueries.length,
      cacheHit,
      metadata: { blockingOnly: !!ctx.blockingOnly }
    });
    if (effectiveQueries.length === 0) {
      return skipped("no-files-matched");
    }
    const contentFromFacts = ctx.facts.getFileFact(filePath, "file.content");
    const contentOverride = contentFromFacts !== void 0 && contentFromFacts !== null ? contentFromFacts : void 0;
    const diagnostics = [];
    const withheld = [];
    let queryRunFailed = false;
    let queryRunPartial = false;
    try {
      const run = await client.runQueriesChecked(effectiveQueries, filePath, languageId, { maxResults: 10 }, contentOverride);
      queryRunFailed = !run.parsed;
      queryRunPartial = run.parsed && !run.value.complete;
      if (!run.parsed) {
        logTreeSitter({
          phase: "runner_skip",
          filePath,
          languageId,
          reason: "not_parsed",
          status: "skipped"
        });
      }
      for (const { queryDef: query, match } of run.parsed ? run.value.matches : []) {
        const { line, column } = match;
        const isSeverityBlocking = query.severity === "error" || query.inline_tier === "blocking" || SILENT_ERROR_QUERY_IDS.has(query.id);
        const endLine = line + (match.matchedText.match(/\n/g)?.length ?? 0);
        const outOfScope = ctx.blockingOnly && isSeverityBlocking && !spanOverlapsModifiedRanges(line, endLine, ctx.modifiedRanges);
        const semantic = semanticFor(query.severity);
        const defectClass = query.defect_class ?? classifyDefect(query.id, "tree-sitter", query.message);
        const suggestion = query.has_fix && query.fix_action ? `${query.fix_action} this statement` : semantic === "blocking" ? defaultFixSuggestion2(defectClass, query.id) : void 0;
        const hasSuggestedFix = !!query.has_fix;
        (outOfScope ? withheld : diagnostics).push({
          id: `tree-sitter:${query.id}:${line}`,
          message: query.message.replace(/\{\{(\w+)\}\}/g, (_, name) => match.captures[name]?.trim() ?? `{{${name}}}`),
          filePath,
          line,
          column,
          severity: query.severity,
          semantic,
          tool: "tree-sitter",
          rule: query.id,
          defectClass,
          // Surface fix intent to agent — tree-sitter never auto-applies;
          // linters (biome/ruff/eslint) own the autofix phase.
          fixable: hasSuggestedFix,
          autoFixAvailable: false,
          fixKind: hasSuggestedFix ? "suggestion" : void 0,
          fixSuggestion: suggestion,
          matchedText: match.matchedText || void 0,
          astNodeType: match.nodeType || void 0
        });
      }
    } catch (err) {
      queryRunFailed = true;
      const msg = err instanceof Error ? err.message : String(err);
      if (classifyTreeSitterWasmError(err) === "abort") {
        markTreeSitterWasmAborted();
        logTreeSitter({
          phase: "query_error",
          filePath,
          languageId,
          error: "wasm_aborted_fatal",
          metadata: { queryIds: effectiveQueries.map((q) => q.id) }
        });
      } else {
        logTreeSitter({
          phase: "query_error",
          filePath,
          languageId,
          error: msg,
          metadata: { queryIds: effectiveQueries.map((q) => q.id) }
        });
      }
    }
    const totalLinesChanged = getTotalLinesChanged(ctx.modifiedRanges);
    const skipEntityExtraction = ctx.modifiedRanges != null && ctx.modifiedRanges.length > 0 && totalLinesChanged < ENTITY_EXTRACTION_LINE_THRESHOLD;
    if (!skipEntityExtraction) {
      try {
        const snapshot = await extractEntitySnapshot(client, filePath, languageId, contentOverride);
        const diff = recordEntitySnapshotDiff(ctx.facts, filePath, snapshot);
        const changedEntityKeys = [
          ...diff.added,
          ...diff.modified,
          ...diff.removed
        ];
        if (changedEntityKeys.length > 0) {
          logTreeSitter({
            phase: "entity_diff",
            filePath,
            languageId,
            metadata: {
              added: diff.added,
              modified: diff.modified,
              removed: diff.removed,
              totalChanged: changedEntityKeys.length
            }
          });
          const lastBlast = blastCooldownByFile.get(filePath) ?? 0;
          if (Date.now() - lastBlast < BLAST_COOLDOWN_MS) {
            logTreeSitter({
              phase: "blast_radius",
              filePath,
              languageId,
              metadata: { skipped: "cooldown", cooldownMs: BLAST_COOLDOWN_MS }
            });
          } else {
            blastCooldownByFile.set(filePath, Date.now());
            runBlastRadiusInBackground(ctx.cwd, filePath, languageId, ctx.facts);
          }
        }
      } catch {
      }
    }
    const observationExtras = {
      ...withheld.length > 0 && { outOfEditScope: withheld }
    };
    if (!queryRunFailed) {
      const blockingCount = diagnostics.filter((d) => d.semantic === "blocking").length;
      logTreeSitter({
        phase: "runner_complete",
        filePath,
        languageId,
        status: blockingCount > 0 ? "failed" : "succeeded",
        diagnostics: diagnostics.length,
        blocking: blockingCount,
        queryCount: languageQueries.length,
        effectiveQueryCount: effectiveQueries.length
      });
    }
    return finishLaneRun({
      findings: diagnostics,
      check: queryRunFailed || queryRunPartial ? checkUnchecked(faultSkip("did-not-run")) : checkCompleted(),
      fields: observationExtras
    });
  }
};
var tree_sitter_default = treeSitterRunner;

// dist/clients/dispatch/runners/yamllint.js
import * as path47 from "node:path";
function parseYamllintParsable(raw, filePath, cwd) {
  const absTarget = path47.resolve(cwd, filePath);
  return readReportLines(raw, (line) => {
    const match = line.match(/^(.*?):(\d+):(\d+):\s*\[(error|warning)\]\s*(.*?)\s*\(([^)]+)\)\s*$/i);
    if (!match)
      return void 0;
    if (!pathsEqual(path47.resolve(cwd, match[1]), absTarget))
      return REPORT_LINE;
    const severity = match[4].toLowerCase() === "error" ? "error" : "warning";
    return {
      id: `yamllint-${match[2]}-${match[3]}-${match[6]}`,
      message: `[${match[6]}] ${match[5]}`,
      filePath,
      line: Number(match[2]),
      column: Number(match[3]),
      severity,
      semantic: semanticFor(severity),
      tool: "yamllint",
      rule: match[6]
    };
  });
}
var yamllintRunner = {
  id: "yamllint",
  appliesTo: ["yaml"],
  priority: PRIORITY.YAML_LINT,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "yamllint");
    const hasConfig = hasToolConfig("yamllint", cwd);
    if (!hasConfig) {
      logRunnerAdvisoryOnce(ctx, "yamllint", cwd, "yamllint: no config detected, running with default rules");
    }
    const cmd = await resolveToolCommandWithInstallFallback(cwd, "yamllint");
    if (!cmd)
      return toolAbsentSkip(cwd, { id: "yamllint" });
    const targetRel = relativeInside(cwd, ctx.filePath) ?? ctx.filePath;
    const result = await safeSpawnAsync(cmd, ["-f", "parsable", "--", targetRel], {
      cwd,
      timeout: 15e3
    });
    const raw = `${result.stdout ?? ""}${result.stderr ?? ""}`;
    const run = parseToolRun(
      "yamllint",
      {
        result,
        output: result.stdout,
        // EXIT TABLE (yamllint 1.35 docs https://yamllint.readthedocs.io/en/stable/): 0 clean; 1 findings; 2 error; other nonzero rejected.
        exitCodes: { ran: [1, 2] }
      },
      // ADR 0009: the finding is attributed to the dispatched path; the parser
      // resolves the tool's project-relative report against the spawn cwd.
      (out) => parseYamllintParsable(out, ctx.filePath, cwd),
      // yamllint's parsable format prints nothing for a clean file (fixture
      // yamllint/real, clean run).
      { parseOutput: raw, silentWhenClean: true }
    );
    if (run.skipped)
      return run.skipped;
    const diagnostics = run.diagnostics;
    return finishParsedRun({
      tool: "yamllint",
      ctx,
      result,
      diagnostics,
      report: run.report
    });
  }
};
var yamllint_default = yamllintRunner;

// dist/clients/dispatch/runners/zig-check.js
import * as path48 from "node:path";
var zig = createAvailabilityChecker("zig", ".exe", ["version"]);
function parseZigOutput(raw, filePath, cwd) {
  const diagnostics = [];
  const absTarget = path48.resolve(cwd, filePath);
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^(.*?):(\d+):(\d+):\s*(error|warning|note):\s*(.+)$/);
    if (!match)
      continue;
    const [, rawFile, lineStr, colStr, level, message] = match;
    if (!pathsEqual(path48.resolve(cwd, rawFile.trim()), absTarget))
      continue;
    const severity = level === "error" ? "error" : "warning";
    diagnostics.push({
      id: `zig-${level}-${lineStr}-${colStr}`,
      message,
      filePath,
      line: Number.parseInt(lineStr, 10) || 1,
      column: Number.parseInt(colStr, 10) || 1,
      severity,
      // `zig build-exe <file>` does not load build.zig module/import context.
      // Its findings are useful evidence, but cannot prove a project blocker.
      semantic: "warning",
      tool: "zig",
      rule: `zig-${level}`,
      fixable: false
    });
  }
  return diagnostics;
}
var zigCheckRunner = {
  id: "zig-check",
  appliesTo: ["zig"],
  priority: PRIORITY.GENERAL_ANALYSIS,
  skipTestFiles: false,
  async run(ctx) {
    const cwd = resolveRunnerCwd(ctx, "zig-check");
    if (!await zig.isAvailableAsync(cwd)) {
      return toolAbsentSkip(cwd, { checker: zig });
    }
    const cmd = zig.getCommand(cwd);
    const absPath = path48.resolve(cwd, ctx.filePath);
    const result = await safeSpawnAsync(cmd, ["build-exe", absPath, "-fno-emit-bin"], { cwd, timeout: 3e4 });
    if (result.error && !result.stdout && !result.stderr) {
      return faultSkip("did-not-run");
    }
    const raw = `${result.stdout || ""}
${result.stderr || ""}`;
    const parsed = parseToolRun("zig-check", {
      result,
      output: raw,
      // EXIT TABLE (Zig 0.13 measured fixture): 0 clean; 1 findings; 2 error; other nonzero rejected.
      exitCodes: { ran: [1, 2] }
    }, (output) => entriesOnly(parseZigOutput(output, ctx.filePath, cwd)));
    if (parsed.skipped)
      return parsed.skipped;
    return finishParsedRun({
      tool: "zig-check",
      // #5258 known-good form: a compiler: exit 0 is "it compiled"; notes at exit 0 are free-form.
      statusIsVerdict: true,
      ctx,
      result,
      diagnostics: parsed.diagnostics,
      classify: (diagnostics) => ({
        status: diagnostics.some((d) => d.severity === "error") ? "failed" : "succeeded",
        semantic: "warning"
      })
    });
  }
};
var zig_check_default = zigCheckRunner;

// dist/clients/dispatch/runners/index.js
function registerDefaultRunners(registry) {
  registry.register(lsp_default);
  registry.register(pyright_default);
  registry.register(biome_check_default);
  registry.register(ast_grep_napi_default);
  registry.register(tree_sitter_default);
  registry.register(ruff_default);
  registry.register(shellcheck_default);
  registry.register(spotbugs_default);
  registry.register(eslint_default);
  registry.register(oxlint_default);
  registry.register(golangci_lint_default);
  registry.register(rubocop_default);
  registry.register(spellcheck_default);
  registry.register(yamllint_default);
  registry.register(actionlint_default);
  registry.register(sqlfluff_default);
  registry.register(go_vet_default);
  registry.register(rust_clippy_default);
  registry.register(markdownlint_default);
  registry.register(mypy_default);
  registry.register(stylelint_default);
  registry.register(swiftlint_default);
  registry.register(shfmt_default);
  registry.register(fish_indent_default);
  registry.register(fact_rules_default);
  registry.register(htmlhint_default);
  registry.register(hadolint_default);
  registry.register(helm_lint_default);
  registry.register(helm_render_default);
  registry.register(vale_default);
  registry.register(php_lint_default);
  registry.register(psscriptanalyzer_default);
  registry.register(prisma_validate_default);
  registry.register(ktlint_default);
  registry.register(detekt_default);
  registry.register(tflint_default);
  registry.register(terragrunt_default);
  registry.register(trivy_config_default);
  registry.register(taplo_default);
  registry.register(dart_analyze_default);
  registry.register(javac_default);
  registry.register(dotnet_build_default);
  registry.register(cpp_check_default);
  registry.register(zig_check_default);
  registry.register(gleam_check_default);
  registry.register(credo_default);
  registry.register(elixir_check_default);
  registry.register(phpstan_default);
  registry.register(cue_vet_default);
}

// dist/clients/dispatch/rules/async-noise.js
var asyncNoiseRule = {
  id: "async-noise",
  requires: ["file.functionSummaries"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath) && !isTestFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const summaries = store.getFileFact(ctx.filePath, "file.functionSummaries");
    if (!summaries)
      return [];
    const diagnostics = [];
    const ASYNC_INTERFACE_PATTERN = /^(on[A-Z]|handle[A-Z]|before[A-Z]|after[A-Z]|setup|teardown|init|dispose|connect|disconnect|open|close|start|stop|run|execute|invoke|dispatch|middleware)/;
    for (const fn of summaries) {
      if (fn.isAsync && !fn.hasAwait && !fn.hasReturnAwaitCall && !fn.isPassThroughWrapper && !fn.hasExplicitPromiseReturnType && !ASYNC_INTERFACE_PATTERN.test(fn.name) && // Skip single-statement functions — likely interface stubs or thin wrappers
      fn.statementCount > 1) {
        diagnostics.push({
          id: `async-noise:${ctx.filePath}:${fn.line}:${fn.column}`,
          tool: "fact-rules",
          filePath: ctx.filePath,
          line: fn.line,
          column: fn.column,
          severity: "warning",
          semantic: "warning",
          message: `Async function '${fn.name}' has no await and appears to add async noise`,
          rule: "async-noise"
        });
      }
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/async-unnecessary-wrapper.js
var asyncUnnecessaryWrapperRule = {
  id: "async-unnecessary-wrapper",
  requires: ["file.functionSummaries"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const fns = store.getFileFact(ctx.filePath, "file.functionSummaries") ?? [];
    const diagnostics = [];
    for (const f of fns) {
      if (!f.isAsync || !f.isPassThroughWrapper || f.hasAwait)
        continue;
      diagnostics.push({
        id: `async-unnecessary-wrapper:${ctx.filePath}:${f.line}`,
        tool: "fact-rules",
        rule: "async-unnecessary-wrapper",
        filePath: ctx.filePath,
        line: f.line,
        column: f.column,
        severity: "warning",
        semantic: "warning",
        message: `'${f.name}' is async but has no await and just forwards to '${f.passThroughTarget}' \u2014 the async keyword is unnecessary and wraps the return in an extra Promise`
      });
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/cors-wildcard.js
var corsWildcardRule = {
  id: "cors-wildcard",
  requires: ["file.content"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath) || /\.(py|go)$/i.test(ctx.filePath);
  },
  evaluate(ctx, store) {
    const content = store.getFileFact(ctx.filePath, "file.content");
    if (!content)
      return [];
    const diagnostics = [];
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^\s*(?:\/\/|\*|#|\/)/.test(line))
        continue;
      const isWildcard = (
        // TS/JS: header assignment or cors() call
        /["']Access-Control-Allow-Origin["']/.test(line) && /["']\*["']/.test(line) || /origin\s*:\s*["']\*["']/.test(line) || /cors\s*\(/.test(line) && /\*/.test(line) || // Python (FastAPI CORSMiddleware / Flask-CORS):
        // wildcard allow_origins/origins assignment
        /(?:allow_origins|origins)\s*=\s*["']\*["']/.test(line) || // wildcard allow_origins/origins array assignment
        /(?:allow_origins|origins)\s*=\s*[[(]["']\*["']/.test(line) || // Go (gin-cors, chi-cors, gorilla):
        // AllowAllOrigins enabled
        /AllowAllOrigins\s*:\s*true/.test(line) || // wildcard AllowOrigins/AllowedOrigins slice
        // Use [^*\n]{0,60} instead of .* to prevent super-linear backtracking
        /Allow(?:ed)?Origins[^*\n]{0,60}\*/.test(line)
      );
      if (isWildcard) {
        diagnostics.push({
          id: `cors-wildcard:${ctx.filePath}:${i + 1}`,
          tool: "fact-rules",
          rule: "cors-wildcard",
          filePath: ctx.filePath,
          line: i + 1,
          column: 1,
          severity: "error",
          semantic: "blocking",
          message: "CORS wildcard origin (*) allows any website to make credentialed requests \u2014 restrict to known origins"
        });
      }
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/error-obscuring.js
var errorObscuringRule = {
  id: "error-obscuring",
  requires: ["file.tryCatchSummaries"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const summaries = store.getFileFact(ctx.filePath, "file.tryCatchSummaries");
    if (!summaries)
      return [];
    const diagnostics = [];
    for (const s of summaries) {
      if (!s.isEmpty && !s.hasRethrow && s.catchParam !== null && !s.bodyText.includes(s.catchParam)) {
        diagnostics.push({
          id: `error-obscuring:${ctx.filePath}:${s.line}:${s.column}`,
          tool: "fact-rules",
          rule: "error-obscuring",
          filePath: ctx.filePath,
          line: s.line,
          column: s.column,
          severity: "warning",
          semantic: "warning",
          message: `Catch block catches '${s.catchParam}' but never references it \u2014 the error is obscured`
        });
      }
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/error-swallowing.js
var errorSwallowingRule = {
  id: "error-swallowing",
  requires: ["file.tryCatchSummaries"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const summaries = store.getFileFact(ctx.filePath, "file.tryCatchSummaries");
    if (!summaries)
      return [];
    const diagnostics = [];
    for (const s of summaries) {
      if (s.isEmpty && !s.isDocumentedLocalFallback && s.boundaryCategory !== "fs") {
        diagnostics.push({
          id: `error-swallowing:${ctx.filePath}:${s.line}:${s.column}`,
          tool: "fact-rules",
          rule: "error-swallowing",
          filePath: ctx.filePath,
          line: s.line,
          column: s.column,
          severity: "error",
          semantic: "blocking",
          message: `Empty catch block silently swallows errors`
        });
      }
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/framework-call-noise.js
var EXPECT_CHAIN_PREFIX = "expect(";
var TEST_LIFECYCLE_NAMES = /* @__PURE__ */ new Set([
  "it",
  "test",
  "describe",
  "beforeeach",
  "aftereach",
  "beforeall",
  "afterall"
]);
var TEST_LIFECYCLE_PREFIXES = ["it.", "test.", "describe."];
var MOCK_LIBRARY_PREFIXES = ["vi.", "jest."];
function isTestFrameworkNoiseCall(call) {
  const lower = call.toLowerCase();
  if (lower === "expect" || lower.startsWith(EXPECT_CHAIN_PREFIX))
    return true;
  if (TEST_LIFECYCLE_NAMES.has(lower))
    return true;
  if (TEST_LIFECYCLE_PREFIXES.some((p) => lower.startsWith(p)))
    return true;
  if (MOCK_LIBRARY_PREFIXES.some((p) => lower.startsWith(p)))
    return true;
  return false;
}
function isTestSuiteOrganizer(calls) {
  return calls.some((call) => {
    const lower = call.toLowerCase();
    const base = lower.split("(")[0].split(".")[0];
    return base === "it" || base === "test" || base === "describe";
  });
}

// dist/clients/dispatch/rules/high-complexity.js
var DEFAULT_HIGH_COMPLEXITY_THRESHOLD = 15;
var DEFAULT_HIGH_COMPLEXITY_DEPTH_THRESHOLD = 6;
var highComplexityRule = {
  id: "high-complexity",
  requires: ["file.functionSummaries"],
  // The function-facts population. Python, Go and Rust wait for the
  // per-language thresholds (#5089).
  appliesTo(ctx) {
    return isJstsFactFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const fns = store.getFileFact(ctx.filePath, "file.functionSummaries") ?? [];
    const diagnostics = [];
    const configuredCcThreshold = ctx.ruleThreshold?.("high-complexity");
    const activeCcThreshold = configuredCcThreshold ?? DEFAULT_HIGH_COMPLEXITY_THRESHOLD;
    for (const f of fns) {
      if (isTestSuiteOrganizer(f.outgoingCalls))
        continue;
      const ccBreached = f.cyclomaticComplexity >= activeCcThreshold;
      const depthBreached = f.maxNestingDepth >= DEFAULT_HIGH_COMPLEXITY_DEPTH_THRESHOLD;
      if (!ccBreached && !depthBreached)
        continue;
      const parts = [];
      if (ccBreached)
        parts.push(`cyclomatic complexity ${f.cyclomaticComplexity}`);
      if (depthBreached)
        parts.push(`nesting depth ${f.maxNestingDepth}`);
      diagnostics.push({
        id: `high-complexity:${ctx.filePath}:${f.line}`,
        tool: "fact-rules",
        rule: "high-complexity",
        filePath: ctx.filePath,
        line: f.line,
        column: f.column,
        severity: "warning",
        semantic: "warning",
        message: `'${f.name}' has ${parts.join(" and ")} \u2014 consider breaking it up`
      });
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/high-fan-out.js
var DEFAULT_HIGH_FAN_OUT_THRESHOLD = 20;
var highFanOutRule = {
  id: "high-fan-out",
  requires: ["file.functionSummaries"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const fns = store.getFileFact(ctx.filePath, "file.functionSummaries") ?? [];
    const diagnostics = [];
    const configuredFanOutThreshold = ctx.ruleThreshold?.("high-fan-out");
    const activeFanOutThreshold = configuredFanOutThreshold ?? DEFAULT_HIGH_FAN_OUT_THRESHOLD;
    for (const f of fns) {
      if (isTestSuiteOrganizer(f.outgoingCalls))
        continue;
      const meaningful = f.outgoingCalls.filter((c) => {
        const lower = c.toLowerCase();
        return !lower.startsWith("console.") && !lower.startsWith("math.") && !lower.startsWith("json.") && !lower.startsWith("object.") && !lower.startsWith("array.") && !lower.startsWith("string(") && !lower.startsWith("number(") && !lower.startsWith("boolean(") && !lower.startsWith("error(") && c !== "resolve" && c !== "reject" && c !== "next" && c !== "done" && !isTestFrameworkNoiseCall(c);
      });
      if (meaningful.length < activeFanOutThreshold)
        continue;
      diagnostics.push({
        id: `high-fan-out:${ctx.filePath}:${f.line}`,
        tool: "fact-rules",
        rule: "high-fan-out",
        filePath: ctx.filePath,
        line: f.line,
        column: f.column,
        severity: "warning",
        semantic: "warning",
        message: `'${f.name}' calls ${meaningful.length} distinct functions \u2014 coordination smell, consider splitting responsibilities`
      });
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/high-import-coupling.js
var IMPORT_COUPLING_THRESHOLD = 15;
var IMPORT_COUPLING_EXEMPT = /[/\\](index|integration)\.[cm]?tsx?$/;
var highImportCouplingRule = {
  id: "high-import-coupling",
  requires: ["file.imports"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    if (IMPORT_COUPLING_EXEMPT.test(ctx.filePath))
      return [];
    const imports = store.getFileFact(ctx.filePath, "file.imports") ?? [];
    const sources = new Set(imports.map((i) => i.source));
    const count = sources.size;
    if (count <= IMPORT_COUPLING_THRESHOLD)
      return [];
    return [
      {
        id: `high-import-coupling:${ctx.filePath}:1:1`,
        tool: "fact-rules",
        rule: "high-import-coupling",
        filePath: ctx.filePath,
        line: 1,
        column: 1,
        severity: "warning",
        semantic: "warning",
        message: `File imports from ${count} distinct modules (threshold: ${IMPORT_COUPLING_THRESHOLD}) \u2014 split responsibilities`
      }
    ];
  }
};

// dist/clients/dispatch/rules/missing-error-propagation.js
var missingErrorPropagationRule = {
  id: "missing-error-propagation",
  requires: ["file.functionSummaries", "file.tryCatchSummaries"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const fns = store.getFileFact(ctx.filePath, "file.functionSummaries") ?? [];
    const catches = store.getFileFact(ctx.filePath, "file.tryCatchSummaries") ?? [];
    const diagnostics = [];
    const asyncFns = fns.filter((f) => f.isAsync && !f.isPassThroughWrapper);
    for (const f of asyncFns) {
      const nextFnLine = fns.filter((g) => g.line > f.line).reduce((min, g) => Math.min(min, g.line), Infinity);
      const relevantCatches = catches.filter((c) => c.line >= f.line && c.line < nextFnLine);
      for (const c of relevantCatches) {
        if (c.isEmpty || c.hasRethrow)
          continue;
        if (!c.hasLogging)
          continue;
        if (c.catchReturnsDefault)
          continue;
        if (c.catchReturnsStructuredError)
          continue;
        if (c.isDocumentedLocalFallback)
          continue;
        if (c.isFilesystemExistenceProbe)
          continue;
        if (/\b(serverFailed|failed|error)\s*=/.test(c.bodyText))
          continue;
        diagnostics.push({
          id: `missing-error-propagation:${ctx.filePath}:${c.line}`,
          tool: "fact-rules",
          rule: "missing-error-propagation",
          filePath: ctx.filePath,
          line: c.line,
          column: c.column,
          severity: "warning",
          semantic: "warning",
          message: `Catch block in async '${f.name}' logs the error but doesn't rethrow \u2014 callers receive undefined and assume success`
        });
      }
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/no-commented-credentials.js
var CREDENTIAL_PATTERNS = [
  /password\s*[:=]\s*["'][^"']{3,}/i,
  /(?:api[_-]?key|secret|token)\s*[:=]\s*["'][^"']{6,}/i,
  /(?:aws|gcp|azure)[_-]?(?:key|secret|token)\s*[:=]\s*["'][^"']{6,}/i
];
var CREDENTIALS_EXEMPT_NAME = /[/\\](secrets?[-_]?(scanner|detect|check)|scanner|fixture|mock)[^/\\]*$/i;
var CREDENTIALS_EXEMPT_DATA_EXTENSION = /\.(ya?ml|json|env)$/i;
function isCredentialsExempt(filePath) {
  return CREDENTIALS_EXEMPT_NAME.test(filePath) && (isTypeScriptFile(filePath) || CREDENTIALS_EXEMPT_DATA_EXTENSION.test(filePath));
}
function isCommentLine(line) {
  return line.startsWith("//") || line.startsWith("#") || line.startsWith("*");
}
var commentedCredentialsRule = {
  id: "no-commented-credentials",
  requires: ["file.content"],
  appliesTo(ctx) {
    return (isTypeScriptFile(ctx.filePath) || /\.(py|go|rb|ya?ml|json|env)$/i.test(ctx.filePath)) && !isCredentialsExempt(ctx.filePath);
  },
  evaluate(ctx, store) {
    const content = store.getFileFact(ctx.filePath, "file.content");
    if (!content)
      return [];
    const diagnostics = [];
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trimStart();
      if (!isCommentLine(line))
        continue;
      for (const p of CREDENTIAL_PATTERNS) {
        if (p.test(line)) {
          diagnostics.push({
            id: `no-commented-credentials:${ctx.filePath}:${i + 1}`,
            tool: "fact-rules",
            rule: "no-commented-credentials",
            filePath: ctx.filePath,
            line: i + 1,
            column: 1,
            severity: "error",
            semantic: "blocking",
            message: "Possible credential in commented-out code \u2014 remove it and rotate the secret"
          });
          break;
        }
      }
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/pass-through-wrappers.js
var ALIAS_COMMENT_RE = /\b(alias|backward\s*compat|backwards\s*compat|compatibility|shim|adapter)\b/i;
function hasAliasCommentNear(line, comments) {
  return comments.some((comment) => comment.line >= line - 2 && comment.line <= line && ALIAS_COMMENT_RE.test(comment.text));
}
var passThroughWrappersRule = {
  id: "pass-through-wrappers",
  requires: ["file.functionSummaries", "file.comments"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath) && !isTestFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const summaries = store.getFileFact(ctx.filePath, "file.functionSummaries");
    const comments = store.getFileFact(ctx.filePath, "file.comments");
    if (!summaries || !comments)
      return [];
    const diagnostics = [];
    for (const fn of summaries) {
      if (!fn.isPassThroughWrapper || fn.statementCount !== 1 || fn.isBoundaryWrapper) {
        continue;
      }
      if (hasAliasCommentNear(fn.line, comments))
        continue;
      diagnostics.push({
        id: `pass-through-wrapper:${ctx.filePath}:${fn.line}:${fn.column}`,
        tool: "fact-rules",
        filePath: ctx.filePath,
        line: fn.line,
        column: fn.column,
        severity: "warning",
        semantic: "warning",
        rule: "pass-through-wrappers",
        message: `Function '${fn.name}' is a trivial pass-through wrapper`
      });
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/placeholder-comments.js
var PLACEHOLDER_PATTERNS = [
  /add\s+more\s+validation/i,
  /handle\s+(additional|more)\s+cases?/i,
  /can\s+be\s+extended\s+in\s+the\s+future/i,
  /extend\s+this\s+(logic|function|method|handler|module)/i,
  /customize\s+this\s+(logic|behavior|function|method|handler)/i,
  /future\s+enhancement/i,
  // `implement\s+.+\s+here` made linear (#6253): `\s+`, `.+` and `\s+` overlapped on a
  // blank run, so `// implement` plus 2000 blanks took about 10 s. A match is
  // blanks, a body that holds no line break and starts and ends on a non-blank,
  // blanks, `here`; or one blank run, `here` after it, with a blank that `.`
  // accepts inside (`(?!.)\s` is a line break, `(?=.)\s` a blank that is not).
  /implement(?:\s+\S(?:.*\S)?\s+here|\s(?:(?!.)\s)*(?=.)\s\s+here)/i
];
var placeholderCommentsRule = {
  id: "placeholder-comments",
  requires: ["file.comments"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath) && !isTestFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const comments = store.getFileFact(ctx.filePath, "file.comments");
    if (!comments)
      return [];
    const diagnostics = [];
    for (const comment of comments) {
      const matched = PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(comment.text));
      if (!matched)
        continue;
      diagnostics.push({
        id: `placeholder-comments:${ctx.filePath}:${comment.line}:1`,
        tool: "fact-rules",
        filePath: ctx.filePath,
        line: comment.line,
        column: 1,
        severity: "warning",
        semantic: "warning",
        rule: "placeholder-comments",
        message: "Placeholder comment detected. Prefer comments that describe current behavior over future intent."
      });
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/rules/unsafe-boundary.js
var IO_NAMESPACE_PREFIXES = [
  "db.",
  "prisma.",
  "knex.",
  "mongoose.",
  "sequelize.",
  "http.",
  "https.",
  "net.",
  "dns.",
  "redis.",
  "mongo.",
  "pg.",
  "mysql.",
  "s3.",
  "storage.",
  "bucket.",
  "fs.promises."
];
var IO_EXACT_CALLEES = /* @__PURE__ */ new Set([
  "fetch",
  "axios",
  "got",
  "request",
  "spawn",
  "exec",
  "execSync",
  "spawnSync",
  "readFile",
  "writeFile",
  "appendFile",
  "readdir",
  "mkdir",
  "unlink",
  "stat"
]);
var CC_THRESHOLD = 6;
function callsToBoundary(outgoingCalls) {
  for (const callee of outgoingCalls) {
    const lower = callee.toLowerCase();
    if (IO_EXACT_CALLEES.has(lower))
      return callee;
    if (IO_NAMESPACE_PREFIXES.some((p) => lower.startsWith(p)))
      return callee;
  }
  return void 0;
}
function hasCatchCoverage(fn, catches) {
  if (fn.outgoingCalls.some((c) => c === "resolve" || c === "reject"))
    return true;
  return catches.some((c) => {
    if (c.line < fn.line)
      return false;
    if (c.isEmpty)
      return false;
    if (c.hasRethrow || c.hasLogging || c.catchParam === null)
      return true;
    if (/\breturn\b/.test(c.bodyText))
      return true;
    if (c.catchHasFallbackAssignment)
      return true;
    return false;
  });
}
var unsafeBoundaryRule = {
  id: "unsafe-boundary",
  requires: ["file.functionSummaries", "file.tryCatchSummaries"],
  appliesTo(ctx) {
    return isTypeScriptFile(ctx.filePath);
  },
  evaluate(ctx, store) {
    const fns = store.getFileFact(ctx.filePath, "file.functionSummaries") ?? [];
    const catches = store.getFileFact(ctx.filePath, "file.tryCatchSummaries") ?? [];
    const diagnostics = [];
    for (const f of fns) {
      if (!f.isAsync)
        continue;
      if (f.isPassThroughWrapper)
        continue;
      if (f.cyclomaticComplexity < CC_THRESHOLD)
        continue;
      const boundaryCalle = callsToBoundary(f.outgoingCalls);
      if (!boundaryCalle)
        continue;
      if (hasCatchCoverage(f, catches))
        continue;
      diagnostics.push({
        id: `unsafe-boundary:${ctx.filePath}:${f.line}`,
        tool: "fact-rules",
        rule: "unsafe-boundary",
        filePath: ctx.filePath,
        line: f.line,
        column: f.column,
        severity: "warning",
        semantic: "warning",
        message: `'${f.name}' is async, calls '${boundaryCalle}', has complexity ${f.cyclomaticComplexity}, but no try/catch \u2014 unhandled rejection risk`
      });
    }
    return diagnostics;
  }
};

// dist/clients/dispatch/integration.js
registerProvider(fileContentProvider);
registerProvider(tryCatchFactProvider);
registerProvider(functionFactProvider);
registerProvider(commentFactProvider);
registerProvider(importFactProvider);
registerRule(errorObscuringRule);
registerRule(errorSwallowingRule);
registerRule(asyncNoiseRule);
registerRule(passThroughWrappersRule);
registerRule(placeholderCommentsRule);
registerRule(highComplexityRule);
registerRule(unsafeBoundaryRule);
registerRule(asyncUnnecessaryWrapperRule);
registerRule(missingErrorPropagationRule);
registerRule(highFanOutRule);
registerRule(highImportCouplingRule);
registerRule(corsWildcardRule);
registerRule(commentedCredentialsRule);
function applyProjectLensConfig(cwd) {
  return loadPiLensProjectConfig(cwd);
}
var sessionFacts = new FactStore("dispatch");
var preEditCaptureFacts = new FactStore("pre-edit-capture");
var preEditCapturesInFlight = /* @__PURE__ */ new Map();
var stagedDeltaFacts = new FactStore("staged-delta");
var MAX_PRE_EDIT_CAPTURES = 4;
setFactStoreEvictionReporter((subject, axis, reason) => {
  if (axis === "pinned-over-budget") {
    recordDegradationOnce({
      kind: "fact-store-pinned-over-budget",
      subject,
      reason
    });
    return;
  }
  recordDegradationOnce({
    kind: "fact-store-capacity-eviction",
    subject: `${subject}:${axis}`,
    reason
  });
});
var sessionRunnerRegistry = new RunnerRegistry();
registerDefaultRunners(sessionRunnerRegistry);
var LSP_CAPABLE_KINDS = new Set(getLspCapableKinds());
var FACT_RULE_IDS = /* @__PURE__ */ new Set([
  "error-obscuring",
  "error-swallowing",
  "async-noise",
  "pass-through-wrappers",
  "placeholder-comments",
  "high-complexity",
  "unsafe-boundary",
  "async-unnecessary-wrapper",
  "missing-error-propagation",
  "high-fan-out",
  "commented-out-code",
  "duplicate-string-literal",
  "function-in-loop",
  "cors-wildcard",
  "dynamic-regexp",
  "max-switch-cases",
  "no-commented-credentials",
  "no-boolean-params",
  "high-import-coupling",
  "no-complex-conditionals"
]);
var sessionSlopRuleCounts = /* @__PURE__ */ new Map();
var sessionSlopDiagnosticCount = 0;
var sessionWrittenLineCount = 0;
var astGrepWarnDebounceTimers = /* @__PURE__ */ new Map();
var AST_GREP_WARN_DEBOUNCE_MS = 2e3;
function scheduleAstGrepWarningScan(filePath, cwd, pi, logContext) {
  const existing = astGrepWarnDebounceTimers.get(filePath);
  if (existing)
    clearTimeout(existing);
  const timer = setTimeout(() => {
    astGrepWarnDebounceTimers.delete(filePath);
    void runAstGrepWarningScan(filePath, cwd, pi, logContext).catch(() => {
    });
  }, AST_GREP_WARN_DEBOUNCE_MS);
  astGrepWarnDebounceTimers.set(filePath, timer);
}
async function runAstGrepWarningScan(filePath, cwd, pi, logContext, facts = sessionFacts) {
  const ctx = {
    ...createDispatchContext(filePath, cwd, pi, facts, false),
    // #6636: the scan filters through the delta like a write, but keeps the
    // last write's snapshot and look: its rows are ast-grep's alone, and the
    // next edit would call every other tool's old finding new.
    readOnlyDelta: true
  };
  if (ctx.kind !== "jsts")
    return;
  facts.beginDispatchFor(ctx.filePath);
  try {
    const group = {
      mode: "all",
      runnerIds: ["ast-grep-napi"],
      filterKinds: ["jsts"]
    };
    await runProviders(ctx);
    const result = await dispatchForFile(ctx, [group], sessionRunnerRegistry);
    if (result.diagnostics.length === 0)
      return;
    const logger = getDiagnosticLogger();
    for (const d of result.diagnostics) {
      logger.logCaught(d, logContext, false);
    }
  } finally {
    facts.endDispatchFor(ctx.filePath);
  }
}
function resetSessionSlopScore() {
  sessionSlopRuleCounts.clear();
  sessionSlopDiagnosticCount = 0;
  sessionWrittenLineCount = 0;
}
function detectFactRuleId(diagnostic) {
  if (diagnostic.rule && FACT_RULE_IDS.has(diagnostic.rule)) {
    return diagnostic.rule;
  }
  if (diagnostic.tool && FACT_RULE_IDS.has(diagnostic.tool)) {
    return diagnostic.tool;
  }
  if (diagnostic.id) {
    const prefix = diagnostic.id.split(":", 1)[0];
    if (FACT_RULE_IDS.has(prefix)) {
      return prefix;
    }
  }
  return void 0;
}
function trackSessionSlopStats(ctx, diagnostics) {
  const lineCount = ctx.facts.getFileFact(ctx.filePath, "file.lineCount");
  if (typeof lineCount === "number" && Number.isFinite(lineCount) && lineCount > 0) {
    sessionWrittenLineCount += lineCount;
  }
  for (const diagnostic of diagnostics) {
    const ruleId = detectFactRuleId(diagnostic);
    if (!ruleId)
      continue;
    sessionSlopDiagnosticCount += 1;
    sessionSlopRuleCounts.set(ruleId, (sessionSlopRuleCounts.get(ruleId) ?? 0) + 1);
  }
}
function getDispatchSlopScoreSummary() {
  if (sessionSlopDiagnosticCount === 0 || sessionWrittenLineCount <= 0) {
    return void 0;
  }
  const totalKlocWritten = sessionWrittenLineCount / 1e3;
  const ruleCounts = [...sessionSlopRuleCounts.entries()].map(([ruleId, count]) => ({ ruleId, count })).sort((a, b) => b.count - a.count || a.ruleId.localeCompare(b.ruleId));
  return {
    totalRuleDiagnostics: sessionSlopDiagnosticCount,
    totalKlocWritten,
    scorePerKloc: sessionSlopDiagnosticCount / totalKlocWritten,
    ruleCounts
  };
}
function getDispatchSlopScoreLine() {
  const summary = getDispatchSlopScoreSummary();
  if (!summary)
    return "";
  return formatSlopScoreSummary(summary);
}
var SPOTBUGS_SUPPORTED_KINDS = /* @__PURE__ */ new Set(["java", "kotlin"]);
function withSpotbugsGroup(kind, groups, ctx) {
  if (!SPOTBUGS_SUPPORTED_KINDS.has(kind))
    return groups;
  if (!ctx.pi.getFlag("lens-spotbugs"))
    return groups;
  if (!hasToolConfig("javaBuild", ctx.cwd) || !findCompiledClassesDir(ctx.cwd)) {
    return groups;
  }
  if (groups.some((group) => group.runnerIds.includes("spotbugs")))
    return groups;
  return [
    ...groups,
    {
      mode: "all",
      runnerIds: ["spotbugs"],
      filterKinds: [kind],
      semantic: "warning"
    }
  ];
}
function withPrimaryPolicyGroup(kind, groups, pi) {
  const lspEnabled = !pi.getFlag("no-lsp");
  const normalizedGroups = lspEnabled ? groups : groups.map((group) => {
    const runnerIds = group.runnerIds.filter((id) => id !== "lsp");
    if (runnerIds.length === 0)
      return null;
    return {
      ...group,
      runnerIds
    };
  }).filter((group) => group !== null);
  const primary2 = getPrimaryDispatchGroup(kind, lspEnabled);
  if (!primary2)
    return normalizedGroups;
  const alreadyHasPrimary = normalizedGroups.some((group) => {
    if (group.mode !== primary2.mode)
      return false;
    if (group.runnerIds.length !== primary2.runnerIds.length)
      return false;
    return group.runnerIds.every((id, index) => primary2.runnerIds[index] === id);
  });
  if (alreadyHasPrimary)
    return normalizedGroups;
  return [primary2, ...normalizedGroups];
}
function getDispatchGroupsForKind(kind, pi) {
  const plan = TOOL_PLANS[kind];
  if (!plan) {
    const lspEnabled = !pi.getFlag("no-lsp");
    const policyGroup = getPrimaryDispatchGroup(kind, lspEnabled);
    if (policyGroup)
      return [policyGroup];
    if (lspEnabled && LSP_CAPABLE_KINDS.has(kind)) {
      return [
        { mode: "all", runnerIds: ["lsp"], filterKinds: [kind] }
      ];
    }
    return [];
  }
  return withPrimaryPolicyGroup(kind, plan.groups, pi);
}
function resetDispatchBaselines(cwd) {
  if (cwd)
    applyProjectLensConfig(cwd);
  resetAstGrepUnsupportedLanguageLog();
  resetAstGrepNapiLoadState();
  resetTreeSitterClientLoadState();
  sessionFacts.clearAll();
  resetLateDelta();
  for (const controller of preEditCapturesInFlight.values())
    controller.abort();
  preEditCaptureFacts.clearAll();
  stagedDeltaFacts.clearAll();
  resetSessionSlopScore();
  clearCoverageNoticeState();
  clearReviewGraphWorkspaceCache();
  clearReverseDepsIndexCache();
  clearModuleGraphCache();
  resetCascadeUnansweredPrimariesDelivered();
  resetCascadePendingNeighbors();
  primaryFilesThisTurn.clear();
  cascadeSessionStats = {
    runs: 0,
    diagnosticsSurfaced: 0,
    coldSnapshotTouches: 0
  };
  for (const timer of astGrepWarnDebounceTimers.values())
    clearTimeout(timer);
  astGrepWarnDebounceTimers.clear();
}
var cascadeSessionStats = {
  runs: 0,
  diagnosticsSurfaced: 0,
  coldSnapshotTouches: 0
};
function getCascadeSessionStats() {
  return { ...cascadeSessionStats };
}
function getDispatchCascadeCacheStats() {
  return {
    pendingNeighborCount: getCascadePendingNeighborCount(),
    sessionFactEntries: sessionFacts.getSessionFactEntryCount()
  };
}
var cascadeTurnScope = 0;
var primaryFilesThisTurn = /* @__PURE__ */ new Set();
function ensureCascadeTurnScope(turnSeq) {
  if (turnSeq === cascadeTurnScope)
    return;
  cascadeTurnScope = turnSeq;
  primaryFilesThisTurn.clear();
}
function isPostEditObservation(publishedAt, diags, neighborPath, { editSentAt, cascadeStart }) {
  return publishedAt > cascadeStart || publishedAt > editSentAt && cascadeReconcilableLspErrors(diags, neighborPath).length > 0;
}
var SILENT_PUSH_WAIT_MS = 1e3;
var MAX_PER_FILE = RUNTIME_CONFIG.pipeline.cascadeMaxDiagnosticsPerFile;
var MAX_FILES = RUNTIME_CONFIG.pipeline.cascadeMaxFiles;
var MAX_POLICY_INPUT_PER_FILE = MAX_PER_FILE * 4;
function cascadeReconcilableLspErrors(rawDiags, neighborPath) {
  return convertLspDiagnostics(demoteEnvironmentGapDiagnostics([...rawDiags], { filePath: neighborPath }).filter((d) => d.severity === 1 && !findAuxiliaryProfileForSource(d.source)).slice(0, MAX_PER_FILE), neighborPath);
}
function readInconclusive(rawDiags) {
  return !touchPrimaryAnswered(rawDiags);
}
function readInconclusiveAttribution(rawDiags) {
  const wrapper = rawDiags;
  return {
    ...wrapper?.skipReason && { skipReason: wrapper.skipReason },
    ...wrapper?.inconclusiveServerIds?.length && {
      inconclusiveServerIds: [...wrapper.inconclusiveServerIds]
    },
    ...wrapper?.inconclusiveReason && {
      inconclusiveReason: wrapper.inconclusiveReason
    }
  };
}
function isConfirmedTouch(rawDiags) {
  return !readInconclusive(rawDiags) && touchCoverageGap(rawDiags).length === 0 && readBoundToCurrentDisk(rawDiags) !== false;
}
function readReusedAnswer(rawDiags) {
  const reused = rawDiags?.reusedAnswer;
  return typeof reused?.serverId === "string" && typeof reused.publishedAt === "number" ? {
    serverId: reused.serverId,
    publishedAt: reused.publishedAt,
    rechecks: reused.rechecks === true
  } : void 0;
}
function isPreEditAnswer(rawDiags, neighborPath, window) {
  const reused = readReusedAnswer(rawDiags);
  return reused !== void 0 && !isPostEditObservation(reused.publishedAt, rawDiags.diags, neighborPath, window);
}
var reverseDepsIndexCache = /* @__PURE__ */ new Map();
var REVERSE_DEPS_MAX_WARM_ROOTS = 8;
var REVERSE_DEPS_IDLE_EVICT_MS_DEFAULT = 20 * 6e4;
function reverseDepsIdleEvictMs() {
  return positiveIntEnv("PI_LENS_REVERSE_DEPS_IDLE_EVICT_MS", REVERSE_DEPS_IDLE_EVICT_MS_DEFAULT, MAX_TIMER_DELAY_MS);
}
function deleteReverseDepsEntry(key) {
  const entry = reverseDepsIndexCache.get(key);
  if (entry?.idleTimer !== void 0)
    clearTimeout(entry.idleTimer);
  if (entry)
    entry.idleTimer = void 0;
  reverseDepsIndexCache.delete(key);
}
function touchReverseDepsEntry(key, entry, armIdleTimer = true) {
  entry.lastUsedAt = Date.now();
  if (entry.idleTimer !== void 0)
    clearTimeout(entry.idleTimer);
  entry.idleTimer = void 0;
  if (!armIdleTimer)
    return;
  const stamp = entry.lastUsedAt;
  entry.idleTimer = setTimeout(() => {
    if (reverseDepsIndexCache.get(key) !== entry || entry.lastUsedAt !== stamp)
      return;
    deleteReverseDepsEntry(key);
  }, reverseDepsIdleEvictMs());
  entry.idleTimer.unref?.();
}
function setReverseDepsEntry(key, entry, armIdleTimer = true) {
  const previous = reverseDepsIndexCache.get(key);
  if (previous?.idleTimer !== void 0) {
    clearTimeout(previous.idleTimer);
    previous.idleTimer = void 0;
  }
  const resident = { ...entry, lastUsedAt: Date.now() };
  reverseDepsIndexCache.set(key, resident);
  touchReverseDepsEntry(key, resident, armIdleTimer);
  while (reverseDepsIndexCache.size > REVERSE_DEPS_MAX_WARM_ROOTS) {
    const victim = [...reverseDepsIndexCache.entries()].sort(([, a], [, b]) => a.lastUsedAt - b.lastUsedAt)[0];
    if (!victim)
      break;
    deleteReverseDepsEntry(victim[0]);
  }
}
function reverseDepsReuseEnabled() {
  return process.env.PI_LENS_REVERSE_DEPS_REUSE !== "0";
}
function clearReverseDepsIndexCache() {
  for (const key of reverseDepsIndexCache.keys())
    deleteReverseDepsEntry(key);
}
function _getReverseDepsIndexCacheKeysForTests() {
  return [...reverseDepsIndexCache.entries()].sort(([, a], [, b]) => a.lastUsedAt - b.lastUsedAt).map(([key]) => key);
}
function _seedReverseDepsIndexCacheForTests(key, index, generation) {
  setReverseDepsEntry(key, { index, savedToSnapshot: false, generation });
}
var UNPLACED_REFERRER_NAMED = 3;
var CASCADE_TRANSITIVE_DEPTH = positiveIntEnv("PI_LENS_CASCADE_TRANSITIVE_DEPTH", 2);
var CASCADE_GRAPH_KINDS = /* @__PURE__ */ new Set([
  "jsts",
  "python",
  "go",
  "rust",
  "ruby",
  "cxx",
  "java"
]);
function isIgnoredCascadeNeighbor(filePath, cwd) {
  try {
    return getProjectIgnoreMatcher(cwd).isIgnored(filePath, false);
  } catch {
    return false;
  }
}
async function updateWordIndexForCascade(args) {
  const { wordIndex, filePath, content, onUpdated, dbg, sessionRoot } = args;
  if (!wordIndex || !wordIndex.forward)
    return;
  if (content === void 0)
    return;
  if (!canWriteAnalysisRoot(resolveAnalysisRoot(filePath, sessionRoot))) {
    emitBounded("adopted_root_writer_skipped", `${filePath}:word-index`, {
      filePath,
      durationMs: 0,
      metadata: { writer: "word-index" }
    }, { ledgerKind: "adopted-root-writer-skipped", risingEdgePer: "identity" });
    return;
  }
  const byteLength = Buffer.byteLength(content, "utf-8");
  if (byteLength > WORD_INDEX_MAX_BYTES) {
    await removeWordIndexDocumentAsync(wordIndex, filePath);
    dbg?.(`word-index per-edit: dropped ${filePath} (over size cap)`);
  } else {
    await updateWordIndexDocumentForEdit(wordIndex, {
      path: filePath,
      content
    });
    dbg?.(`word-index per-edit: updated ${filePath}`);
  }
  onUpdated?.(wordIndex);
}
var IMPLICIT_SCOPE_NEIGHBOR_CAP = MAX_FILES * 2;
function implicitScopeDependentsOf(changedFile, index) {
  const changed = normalizeMapKey(changedFile);
  if (isGoSourceFile(changed)) {
    const peerOf = goPackagePeersOf(changed);
    return {
      files: peerOf ? (goPackageFiles(nodePath.dirname(changedFile)) ?? []).map((file) => normalizeMapKey(file)).filter((peer) => peerOf(peer) && goPackagePeersOf(peer)?.(changed) === true) : []
    };
  }
  let changedFeeds;
  const feeds = () => changedFeeds ??= classifyJsTsGlobalScope(changedFile) === "feeds";
  const reaches = (candidate) => implicitScopeOf(candidate, feeds)?.(changed) === true;
  if (!feeds())
    return { files: [] };
  const reached = rankFilesByReverseDependencyCentrality(index).filter(reaches);
  return reached.length > IMPLICIT_SCOPE_NEIGHBOR_CAP ? {
    files: reached.slice(0, IMPLICIT_SCOPE_NEIGHBOR_CAP),
    cut: {
      checked: IMPLICIT_SCOPE_NEIGHBOR_CAP,
      total: reached.length
    }
  } : { files: reached };
}
async function computeCascadeForFile(filePath, cwd, options = {}) {
  const reverseDepsTimersToRelease = /* @__PURE__ */ new Set();
  const reverseDepsEntriesAtStart = new Set(reverseDepsIndexCache.values());
  const cascadeStart = Date.now();
  try {
    const { hasBlockers = false, dbg, turnSeq = 0, orderTurn, writeSeq, projectRoot, seqState, turnEndCascadeSettleStart, fileContent, wordIndex, onWordIndexUpdated, sessionOwner } = options;
    const widgetOrder = writeOrderToken(orderTurn, writeSeq);
    ensureCascadeTurnScope(turnSeq);
    if (hasBlockers) {
      logCascade({
        phase: "cascade_skip",
        filePath,
        reason: "primary_has_blockers"
      });
      if (CASCADE_GRAPH_KINDS.has(detectFileKind(filePath) ?? "")) {
        sessionOwner?.cell.blockedExporters.set(normalizeMapKey(resolveRunnerPath(cwd, filePath)), true);
      }
      const blockedRun = {
        filePath,
        result: void 0,
        neighborCount: 0,
        diagnosticCount: 0,
        skipReason: "blockers"
      };
      logCascadeDelivery(blockedRun, "skipped-blocked", "dropped", { turnSeq });
      return blockedRun;
    }
    const fileKind = detectFileKind(filePath);
    if (!fileKind) {
      logCascade({ phase: "cascade_skip", filePath, reason: "non_code_file" });
      return {
        filePath,
        result: void 0,
        neighborCount: 0,
        diagnosticCount: 0,
        skipReason: "non_code"
      };
    }
    const normalizedFile = resolveRunnerPath(cwd, filePath);
    const normalizedFileKey = normalizeMapKey(normalizedFile);
    primaryFilesThisTurn.add(normalizedFileKey);
    await updateWordIndexForCascade({
      wordIndex,
      filePath: nodePath.resolve(filePath),
      content: fileContent,
      sessionRoot: projectRoot ?? cwd,
      onUpdated: onWordIndexUpdated,
      dbg
    });
    let impact = {
      filePath: normalizedFile,
      changedSymbols: [],
      directImporters: [],
      directCallers: [],
      neighborFiles: [],
      riskFlags: []
    };
    let sortedNeighbors = [];
    let importerSet = /* @__PURE__ */ new Set();
    let callerSet = /* @__PURE__ */ new Set();
    let referenceCount = 0;
    let cascadeCandidateCount = 0;
    let cascadeEligibleCount = 0;
    let cascadeFilterDroppedCount = 0;
    let cascadeBudgetTruncated = 0;
    let transitiveTruncated = false;
    let implicitScopeCut;
    let cascadeNeighbourBudget = CASCADE_NEIGHBOUR_BUDGET;
    let cascadeBudgetRemainingMs = 0;
    let cascadeBudgetZone = "fits";
    let cascadeDeliveryWindowMs = 0;
    if (CASCADE_GRAPH_KINDS.has(fileKind)) {
      const graphStart = Date.now();
      const graph = await buildOrUpdateGraph2(cwd, [normalizedFile], sessionFacts, seqState);
      const graphMs = Date.now() - graphStart;
      const graphBuildInfo = getGraphBuildInfoForGraph(graph);
      const graphBuildInfoTrustworthy = graphBuildInfoIsTrustworthy(graph);
      const workspaceKey = normalizeMapKey(cwd);
      const cachedReverseDeps = reverseDepsIndexCache.get(workspaceKey);
      if (cachedReverseDeps) {
        touchReverseDepsEntry(workspaceKey, cachedReverseDeps, false);
        reverseDepsTimersToRelease.add(workspaceKey);
      }
      const importDelta = getGraphImportChanges(graph);
      const deltaContiguous = importDelta !== void 0 && importDelta.fromGeneration !== void 0 && cachedReverseDeps !== void 0 && cachedReverseDeps.generation === importDelta.fromGeneration;
      const importChanges = deltaContiguous ? importDelta.changes : void 0;
      const importsChanged = importChanges?.some((change) => change.existedBefore !== change.existsAfter || change.priorTargets.length !== change.newTargets.length || change.priorTargets.some((target, index) => target !== change.newTargets[index]));
      const canReuse = reverseDepsReuseEnabled() && cachedReverseDeps !== void 0 && (graph.buildGeneration !== void 0 && cachedReverseDeps.generation === graph.buildGeneration || importChanges !== void 0 && !importsChanged);
      let reverseDepsIndex;
      let reverseDepsSaved;
      if (canReuse && cachedReverseDeps) {
        reverseDepsIndex = cachedReverseDeps.index;
        reverseDepsSaved = cachedReverseDeps.savedToSnapshot;
        cachedReverseDeps.generation = graph.buildGeneration;
        logCascade({
          phase: "reverse_deps_cache",
          filePath,
          durationMs: Date.now() - graphStart,
          metadata: {
            action: "reused_unchanged",
            savedToSnapshot: reverseDepsSaved,
            importsFileCount: Object.keys(reverseDepsIndex.imports).length,
            importedByFileCount: Object.keys(reverseDepsIndex.importedBy).length
          }
        });
      } else if (cachedReverseDeps && importChanges && importsChanged) {
        reverseDepsIndex = patchReverseDependencyIndex(cachedReverseDeps.index, importChanges);
        reverseDepsSaved = writeReverseDependencyIndexToSnapshot({
          cwd,
          index: reverseDepsIndex,
          dbg
        });
        setReverseDepsEntry(workspaceKey, {
          index: reverseDepsIndex,
          savedToSnapshot: reverseDepsSaved,
          generation: graph.buildGeneration
        }, false);
        reverseDepsTimersToRelease.add(workspaceKey);
        logCascade({
          phase: "reverse_deps_cache",
          filePath,
          durationMs: Date.now() - graphStart,
          metadata: {
            action: "patched_import_changes",
            changedFileCount: importChanges.length,
            savedToSnapshot: reverseDepsSaved
          }
        });
      } else {
        reverseDepsIndex = buildReverseDependencyIndexFromGraph({
          cwd,
          graph
        });
        reverseDepsSaved = graphBuildInfo.mode !== "skipped" && writeReverseDependencyIndexToSnapshot({
          cwd,
          index: reverseDepsIndex,
          dbg
        });
        setReverseDepsEntry(workspaceKey, {
          index: reverseDepsIndex,
          savedToSnapshot: reverseDepsSaved,
          generation: graph.buildGeneration
        }, false);
        reverseDepsTimersToRelease.add(workspaceKey);
        logCascade({
          phase: "reverse_deps_cache",
          filePath,
          durationMs: Date.now() - graphStart,
          metadata: {
            action: "refresh_from_review_graph",
            savedToSnapshot: reverseDepsSaved,
            importsFileCount: Object.keys(reverseDepsIndex.imports).length,
            importedByFileCount: Object.keys(reverseDepsIndex.importedBy).length,
            importEdgeCount: Object.values(reverseDepsIndex.imports).reduce((total, imports) => total + imports.length, 0)
          }
        });
      }
      const graphFileCount = new Set([...graph.nodes.values()].flatMap((n) => n.filePath ? [n.filePath] : [])).size;
      logCascade({
        phase: "graph_build",
        filePath,
        graphBuiltMs: graphMs,
        graphReused: graphBuildInfo.reused,
        graphNodeCount: graph.nodes.size,
        graphFileCount,
        graphChangedSymbolCount: (graph.changedSymbolsByFile.get(normalizedFileKey) ?? []).length,
        metadata: {
          graphBuildMode: graphBuildInfo.mode,
          skipReason: graphBuildInfo.skipReason,
          sourceFileCount: graphBuildInfo.sourceFileCount,
          maxFileCount: graphBuildInfo.maxFileCount,
          // #451: when the seq fast path fell back (or was skipped), why — so
          // cascade.log surfaces the fast-path hit/miss rate.
          seqFastpathFallback: graphBuildInfo.seqFastpathFallback
        }
      });
      impact = computeImpactCascade2(graph, normalizedFile, cwd);
      if ((graphBuildInfo.mode === "skipped" || graph.persistCoverage?.partial === true || // #3605: a wasm trap cost some file its symbols and imports.
      (graphBuildInfo.wasmTrappedFiles ?? 0) > 0 || // #3678 F-B: once the process-wide runtime aborts, later builds
      // contain no tree-sitter symbols and may have no trapped-file count.
      isTreeSitterWasmAborted() || !graphBuildInfoTrustworthy) && !impact.indeterminate) {
        const coverage = graph.persistCoverage;
        impact.indeterminate = {
          reason: "graph_degraded",
          detail: !graphBuildInfoTrustworthy ? (
            // #1179 fail-closed: the graph's own build-info was not found under
            // its identity and the global slot may be a sibling build's — don't
            // trust its mode. Surface an honest "unknown" advisory rather than a
            // (possibly sibling-derived) all-clear.
            "review graph coverage unknown \u2014 build state unavailable for this graph"
          ) : graphBuildInfo.mode === "skipped" ? graphBuildInfo.skipReason === "too_many_files" ? graphBuildInfo.sourceFileCountTruncated ? `review graph disabled \u2014 more than ${graphBuildInfo.maxFileCount ?? "?"} non-test source files (cap ${graphBuildInfo.maxFileCount ?? "?"})` : `review graph disabled \u2014 ${graphBuildInfo.sourceFileCount ?? "?"} non-test source files over the ${graphBuildInfo.maxFileCount ?? "?"} cap` : graphBuildInfo.skipReason === "unsafe_root" ? "review graph skipped \u2014 workspace root is at/above home dir" : `review graph unavailable (${graphBuildInfo.skipReason ?? "skipped"})` : isTreeSitterWasmAborted() ? "review graph degraded \u2014 tree-sitter is disabled for this process until restart" : graphBuildInfo.wasmTrappedFiles ? graphWasmTrapDetail(graphBuildInfo.wasmTrappedFiles) : coverage?.sourceFilesTruncated ? "review graph partial \u2014 source walk stopped at its visited-entry budget" : "review graph partial \u2014 persisted graph coverage is incomplete",
          sourceFileCount: graphBuildInfo.sourceFileCount,
          maxFileCount: graphBuildInfo.maxFileCount
        };
      }
      const reverseDepNeighbors = getAffectedFilesFromIndex(reverseDepsIndex, normalizedFile, 1, MAX_FILES * 2);
      logCascade({
        phase: "reverse_deps_cache",
        filePath,
        metadata: {
          action: "merge_neighbors",
          depth: 1,
          neighborCount: reverseDepNeighbors.length,
          neighbors: reverseDepNeighbors.slice(0, 10)
        }
      });
      if (reverseDepNeighbors.length > 0) {
        impact.directImporters = [
          .../* @__PURE__ */ new Set([...impact.directImporters, ...reverseDepNeighbors])
        ];
        impact.neighborFiles = [
          .../* @__PURE__ */ new Set([...impact.neighborFiles, ...reverseDepNeighbors])
        ];
        logCascade({
          phase: "neighbor_snapshot",
          filePath,
          neighborFile: "[reverse-deps-cache]",
          diagnosticCount: reverseDepNeighbors.length,
          autoPropagate: false,
          metadata: { reverseDepsCache: true }
        });
      }
      const implicitDependents = implicitScopeDependentsOf(normalizedFile, reverseDepsIndex);
      implicitScopeCut = implicitDependents.cut;
      if (implicitDependents.files.length > 0) {
        impact.neighborFiles = [
          .../* @__PURE__ */ new Set([...impact.neighborFiles, ...implicitDependents.files])
        ];
        logCascade({
          phase: "neighbor_snapshot",
          filePath,
          neighborFile: "[implicit-scope]",
          diagnosticCount: implicitDependents.files.length,
          autoPropagate: false,
          metadata: { implicitScope: true, ...implicitDependents.cut }
        });
      }
      if (impact.changedSymbols.length > 0) {
        const lspService2 = getLSPService();
        const symbolNodeIds = graph.symbolNodesByFile.get(normalizedFileKey) ?? [];
        const refFiles = /* @__PURE__ */ new Set();
        const refsStart = Date.now();
        for (const symbolName of impact.changedSymbols.slice(0, 3)) {
          const symbolNodeId = symbolNodeIds.find((id) => {
            const node2 = graph.nodes.get(id);
            return node2?.symbolName === symbolName;
          });
          if (!symbolNodeId)
            continue;
          const node = graph.nodes.get(symbolNodeId);
          const line = Number(node?.metadata?.nameLine ?? node?.metadata?.line ?? 0);
          const column = Number(node?.metadata?.nameColumn ?? node?.metadata?.column ?? 0);
          if (line <= 0)
            continue;
          let refsTimer;
          try {
            const refs = await Promise.race([
              lspService2.references(normalizedFile, line - 1, column - 1, false),
              new Promise((_, reject) => {
                refsTimer = setTimeout(() => reject(new Error("timeout")), 750);
              })
            ]);
            for (const ref of refs) {
              const resolved = uriToDiskPath(ref.uri);
              if (normalizeMapKey(resolved) !== normalizedFileKey && nodeFs.existsSync(resolved)) {
                refFiles.add(normalizeMapKey(resolved));
              }
            }
          } catch {
          } finally {
            if (refsTimer !== void 0)
              clearTimeout(refsTimer);
          }
          if (Date.now() - refsStart > 1200)
            break;
        }
        if (refFiles.size > 0) {
          impact.neighborFiles = [
            .../* @__PURE__ */ new Set([...impact.neighborFiles, ...refFiles])
          ];
          logCascade({
            phase: "neighbor_snapshot",
            filePath,
            neighborFile: "[lsp-references]",
            diagnosticCount: refFiles.size,
            durationMs: Date.now() - refsStart,
            autoPropagate: false,
            metadata: { lspReferences: true }
          });
        }
      }
      {
        const settleStart = turnEndCascadeSettleStart?.();
        const elapsedMs = turnEndCascadeSettleStart ? settleStart !== void 0 && Number.isFinite(settleStart) ? Math.max(0, Date.now() - settleStart) : 0 : Date.now() - cascadeStart;
        const decision = deriveCascadeNeighbourBudget({ elapsedMs });
        cascadeNeighbourBudget = decision.budget;
        cascadeBudgetRemainingMs = decision.remainingMs;
        cascadeBudgetZone = decision.zone;
        cascadeDeliveryWindowMs = decision.deliveryWindowMs;
      }
      if (CASCADE_TRANSITIVE_DEPTH > 1) {
        const transitive = computeTransitiveImpact2(graph, normalizedFile, {
          maxDepth: CASCADE_TRANSITIVE_DEPTH,
          maxHits: cascadeNeighbourBudget
        });
        transitiveTruncated = transitive.truncated;
        const added = [
          ...new Set(transitive.hits.map((hit) => hit.file).filter((file) => file && normalizeMapKey(file) !== normalizedFileKey))
        ].filter((file) => !impact.neighborFiles.includes(file));
        if (added.length > 0) {
          impact.neighborFiles = [...impact.neighborFiles, ...added];
          logCascade({
            phase: "neighbor_snapshot",
            filePath,
            neighborFile: "[transitive-impact]",
            diagnosticCount: added.length,
            autoPropagate: false,
            metadata: {
              transitive: true,
              maxDepth: CASCADE_TRANSITIVE_DEPTH,
              maxDepthReached: transitive.maxDepthReached,
              truncated: transitive.truncated
            }
          });
        }
      }
      const unblockedImporters = [...impact.neighborFiles].map((file) => normalizeMapKey(file)).filter((file) => sessionOwner?.cell.blockedExporters.has(file)).flatMap((file) => {
        const cap = MAX_FILES * 2;
        const importers = getAffectedFilesFromIndex(reverseDepsIndex, file, 1, cap + 1);
        if (importers.length > cap)
          transitiveTruncated = true;
        return importers.slice(0, cap);
      });
      if (unblockedImporters.length > 0) {
        impact.neighborFiles = [
          .../* @__PURE__ */ new Set([...impact.neighborFiles, ...unblockedImporters])
        ];
        logCascade({
          phase: "neighbor_snapshot",
          filePath,
          neighborFile: "[blocked-exporter]",
          diagnosticCount: unblockedImporters.length,
          autoPropagate: false,
          metadata: { blockedExporter: true }
        });
      }
      cascadeCandidateCount = impact.neighborFiles.length;
      impact.directImporters = impact.directImporters.filter((f) => !isTestRoleCollateral(f));
      impact.directCallers = impact.directCallers.filter((f) => !isTestRoleCollateral(f));
      impact.neighborFiles = impact.neighborFiles.filter((f) => !isTestRoleCollateral(f));
      importerSet = new Set(impact.directImporters);
      callerSet = new Set(impact.directCallers);
      const importerOrCallerSet = /* @__PURE__ */ new Set([
        ...impact.directImporters,
        ...impact.directCallers
      ]);
      referenceCount = impact.neighborFiles.filter((n) => !importerOrCallerSet.has(n)).length;
      const eligibleNeighbors = [...impact.neighborFiles].filter((n) => nodeFs.existsSync(n)).filter((n) => !isExternalOrVendorFile(n, cwd)).filter((n) => !isIgnoredCascadeNeighbor(n, cwd)).filter((n) => !primaryFilesThisTurn.has(normalizeMapKey(n))).sort((a, b) => {
        const rank = (p) => importerSet.has(p) ? 0 : callerSet.has(p) ? 1 : 2;
        return rank(a) - rank(b);
      });
      if (eligibleNeighbors.length === 0 && !impact.indeterminate) {
        const unplaced = (impact.nameOnlyReferrers ?? []).filter((f) => !primaryFilesThisTurn.has(normalizeMapKey(f)) && nodeFs.existsSync(f));
        if (unplaced.length > 0) {
          const shown = unplaced.slice(0, UNPLACED_REFERRER_NAMED).map((f) => toPosix(nodePath.relative(cwd, f))).join(", ");
          const more = unplaced.length > UNPLACED_REFERRER_NAMED ? ` (+${unplaced.length - UNPLACED_REFERRER_NAMED} more)` : "";
          impact.indeterminate = {
            reason: "unresolved_reference",
            detail: `${unplaced.length} file(s) reference a changed symbol by name alone, and several definitions share the name: ${shown}${more}`,
            unplacedReferrerCount: unplaced.length
          };
        }
      }
      cascadeEligibleCount = eligibleNeighbors.length;
      cascadeFilterDroppedCount = Math.max(0, cascadeCandidateCount - cascadeEligibleCount);
      cascadeBudgetTruncated = Math.max(0, eligibleNeighbors.length - cascadeNeighbourBudget);
      sortedNeighbors = eligibleNeighbors.slice(0, cascadeNeighbourBudget);
      if (cascadeBudgetTruncated > 0 || transitiveTruncated || implicitScopeCut) {
        const budget = {
          candidateCount: cascadeCandidateCount,
          eligibleCount: cascadeEligibleCount,
          selectedCount: sortedNeighbors.length,
          truncatedCount: cascadeBudgetTruncated,
          ...transitiveTruncated && { transitiveTruncated: true }
        };
        const detailParts = [
          ...cascadeBudgetTruncated > 0 ? [
            `cascade neighbor budget checked ${budget.selectedCount} of ${budget.eligibleCount} eligible dependents (${budget.truncatedCount} omitted)`
          ] : [],
          ...transitiveTruncated ? [
            "transitive expansion was capped before all eligible dependents were enumerated"
          ] : [],
          ...implicitScopeCut ? [
            `implicit-scope expansion checked ${implicitScopeCut.checked} of ${implicitScopeCut.total} JS/TS files`
          ] : []
        ];
        const detail = detailParts.join("; ");
        impact.indeterminate = impact.indeterminate ? {
          ...impact.indeterminate,
          detail: impact.indeterminate.detail ? `${impact.indeterminate.detail}; ${detail}` : detail,
          budget
        } : { reason: "budget_truncated", detail, budget };
      }
    } else {
      logCascade({
        phase: "cascade_skip",
        filePath,
        reason: "unsupported_graph_kind",
        metadata: { fileKind }
      });
      return {
        filePath,
        result: void 0,
        neighborCount: 0,
        diagnosticCount: 0,
        skipReason: "non_code"
      };
    }
    logCascade({
      phase: "neighbors_computed",
      filePath,
      neighborCount: sortedNeighbors.length,
      totalNeighborCount: impact.neighborFiles.length,
      importerCount: impact.directImporters.length,
      callerCount: impact.directCallers.length,
      referenceCount: Math.max(0, referenceCount),
      riskFlags: impact.riskFlags,
      metadata: {
        neighbors: sortedNeighbors.slice(0, 10),
        candidateNeighborCount: cascadeCandidateCount,
        eligibleNeighborCount: cascadeEligibleCount,
        filterDroppedCount: cascadeFilterDroppedCount,
        budgetTrimmedCount: cascadeBudgetTruncated
      }
    });
    const lspService = getLSPService();
    const allDiags = await lspService.getAllDiagnostics();
    const sent = lspService.getTrackedContent?.(normalizedFile, cwd);
    const editSentAt = fileContent !== void 0 && sent?.hash === hashDiagnosticContent(fileContent) ? sent.changedAtMs ?? cascadeStart : cascadeStart;
    const editWindow = { editSentAt, cascadeStart };
    const neighbors = [];
    let producedLspData = false;
    let coldSnapshotPaths = [];
    let fallbackBindingRejected = false;
    const noLspCandidatePaths = /* @__PURE__ */ new Set();
    let collectLaterSkipped = 0;
    let deferredTouches = 0;
    let silentWaitTouches = 0;
    let commandPullTouches = 0;
    let coldTouches = 0;
    let coldLoadingTouches = 0;
    let passiveSnapshotHits = 0;
    let noLspConfigured = 0;
    let touchFailures = 0;
    let policyElapsedMs = 0;
    const rawErrorsByPath = /* @__PURE__ */ new Map();
    const observedPaths = [];
    const unconfirmedByServer = /* @__PURE__ */ new Map();
    const noteUnconfirmed = (serverId, reason, waitMs, neighborPath) => {
      const key = `${reason}:${serverId}`;
      const group = unconfirmedByServer.get(key) ?? {
        serverId,
        reason,
        waitMs,
        paths: []
      };
      group.waitMs = Math.max(group.waitMs, waitMs);
      group.paths.push(neighborPath);
      unconfirmedByServer.set(key, group);
    };
    const policyCounts = {
      suppressed: 0,
      auxSuppressed: 0,
      total: 0,
      inputTruncated: 0
    };
    const cascadeDisplay = (rawDiags, neighborPath, neighborContent) => {
      const started = Date.now();
      const errors = rawDiags.filter((d) => d.severity === 1);
      rawErrorsByPath.set(neighborPath, errors.length);
      const policyInput = errors.slice(0, MAX_POLICY_INPUT_PER_FILE);
      const result = applyCascadeDisplayPolicy(policyInput, {
        cwd,
        policyRoot: projectRoot ?? cwd,
        filePath: neighborPath,
        displayCap: MAX_PER_FILE,
        ...neighborContent !== void 0 && { content: neighborContent }
      });
      policyCounts.suppressed += result.suppressed;
      policyCounts.auxSuppressed += result.auxSuppressed;
      policyCounts.total += result.total;
      policyCounts.inputTruncated += errors.length - policyInput.length;
      policyElapsedMs += Date.now() - started;
      return result.diagnostics;
    };
    if (sortedNeighbors.length > 0) {
      const snapshotPaths = sortedNeighbors.filter(shouldReadCascadeFromSnapshot);
      const activePaths = sortedNeighbors.filter((n) => !shouldReadCascadeFromSnapshot(n));
      coldSnapshotPaths = [];
      for (const neighborPath of snapshotPaths) {
        const neighborStart = Date.now();
        const entry = allDiags.get(normalizeMapKey(neighborPath));
        const snapshotAgeSec = entry ? Math.round((Date.now() - entry.ts) / 1e3) : void 0;
        const postEdit = entry != null && isPostEditObservation(entry.ts, entry.diags, neighborPath, editWindow);
        const boundToDisk = postEdit ? readBoundToCurrentDisk(entry) : void 0;
        const bindingRejected = boundToDisk === false;
        const snapshotValid = postEdit && !bindingRejected;
        if (!snapshotValid) {
          logCascade({
            phase: "neighbor_snapshot",
            filePath,
            neighborFile: neighborPath,
            diagnosticCount: 0,
            durationMs: Date.now() - neighborStart,
            autoPropagate: true,
            snapshotMissing: entry == null,
            snapshotAgeSec,
            coldSnapshot: true,
            // #1095: distinguish a binding-rejected fall-through (post-edit but the
            // server's view diverged from disk) from a missing or pre-edit one.
            ...bindingRejected && {
              metadata: { bindingState: bindingStateLabel(boundToDisk) }
            },
            // #4486: a snapshot from before this compute started.
            ...entry != null && !postEdit && { metadata: { predatesCascade: true } }
          });
          coldSnapshotPaths.push(neighborPath);
          continue;
        }
        const diags = cascadeDisplay(entry.diags, neighborPath);
        producedLspData = true;
        passiveSnapshotHits++;
        observedPaths.push(neighborPath);
        const durationMs = Date.now() - neighborStart;
        logCascade({
          phase: "neighbor_snapshot",
          filePath,
          neighborFile: neighborPath,
          diagnosticCount: diags.length,
          durationMs,
          autoPropagate: true,
          snapshotMissing: false,
          snapshotAgeSec
        });
        reconcileCascadeNeighborLspErrors(neighborPath, cascadeReconcilableLspErrors(entry.diags, neighborPath), widgetOrder, entry.ts);
        neighbors.push({
          filePath: neighborPath,
          reason: neighborReason(importerSet, callerSet, neighborPath),
          diagnostics: diags,
          lspTouched: false,
          durationMs
        });
      }
      const touchResults = await Promise.allSettled([...activePaths, ...coldSnapshotPaths].map(async (neighborPath) => {
        const isColdSnapshot = coldSnapshotPaths.includes(neighborPath);
        const neighborStart = Date.now();
        const cacheKey = normalizeMapKey(neighborPath);
        const configuredServerCount = getServersForFileWithConfig(neighborPath).length;
        if (configuredServerCount === 0) {
          noLspConfigured++;
          noLspCandidatePaths.add(cacheKey);
          logCascade({
            phase: "neighbor_fallback",
            filePath,
            neighborFile: neighborPath,
            fallbackUsed: false,
            error: "no_lsp_server_configured"
          });
          return void 0;
        }
        const readStamp = performance.now();
        const readAtMs = Date.now();
        const content = await nodeFs.promises.readFile(neighborPath, "utf8");
        if (isTierAwareCascadeEnabled()) {
          try {
            const snapshots = await lspService.getCapabilitySnapshots?.(neighborPath) ?? [];
            const tier = classifyCascadeWaitTier(lspService, neighborPath, snapshots);
            if (tier === "command-pull")
              commandPullTouches++;
            if (tier === "tier3-silent" || tier === "collect-later" || tier === "diagnostics-unsupported") {
              const spawnedForTouch = await lspService.getClientForFile(neighborPath);
              if (spawnedForTouch) {
                const touchedClient = spawnedForTouch.client;
                const versionBefore = touchedClient.diagnosticsVersion;
                const touchedAt2 = Date.now();
                await lspService.touchFile(neighborPath, content, {
                  diagnostics: "none",
                  collectDiagnostics: false,
                  silent: true,
                  source: "cascade",
                  clientScope: "primary",
                  readStamp
                });
                if (tier === "diagnostics-unsupported") {
                  logCascade({
                    phase: "cascade_skip",
                    filePath,
                    neighborFile: neighborPath,
                    durationMs: Date.now() - neighborStart,
                    lspServerCount: configuredServerCount,
                    coldSnapshot: isColdSnapshot,
                    metadata: {
                      serverId: spawnedForTouch.client.serverId,
                      waitTier: tier
                    }
                  });
                  return void 0;
                }
                silentWaitTouches++;
                await touchedClient.waitForDiagnostics(neighborPath, SILENT_PUSH_WAIT_MS, { minVersion: versionBefore });
                const published = touchedClient.getDiagnosticsVersionForPath(neighborPath) > versionBefore ? touchedClient.getDiagnostics(neighborPath) : void 0;
                if (published) {
                  const diags2 = cascadeDisplay(published, neighborPath, content);
                  producedLspData = true;
                  observedPaths.push(neighborPath);
                  const durationMs3 = Date.now() - neighborStart;
                  logCascade({
                    phase: "neighbor_touch",
                    filePath,
                    neighborFile: neighborPath,
                    diagnosticCount: diags2.length,
                    durationMs: durationMs3,
                    lspTouched: true,
                    lspServerCount: configuredServerCount,
                    coldSnapshot: isColdSnapshot,
                    metadata: {
                      serverId: touchedClient.serverId,
                      waitTier: tier,
                      silentWait: "answered"
                    }
                  });
                  reconcileCascadeNeighborLspErrors(neighborPath, cascadeReconcilableLspErrors(published, neighborPath), widgetOrder, readAtMs);
                  return {
                    filePath: neighborPath,
                    reason: neighborReason(importerSet, callerSet, neighborPath),
                    diagnostics: diags2,
                    lspTouched: true,
                    checkedAt: readAtMs,
                    durationMs: durationMs3
                  };
                }
                const recordTouch = () => recordOutstandingCascadeTouch({
                  filePath: neighborPath,
                  serverId: touchedClient.serverId,
                  touchedAt: touchedAt2,
                  client: new WeakRef(touchedClient),
                  ...sessionOwner ? {
                    owner: sessionOwner.scope,
                    ownerCell: sessionOwner.cell
                  } : {}
                });
                recordTouch();
                noteUnconfirmed(touchedClient.serverId, "no-answer", SILENT_PUSH_WAIT_MS, neighborPath);
                const durationMs2 = Date.now() - neighborStart;
                if (tier === "collect-later")
                  collectLaterSkipped++;
                deferredTouches++;
                logCascade({
                  phase: "cascade_tier3_skip",
                  filePath,
                  neighborFile: neighborPath,
                  durationMs: durationMs2,
                  lspServerCount: configuredServerCount,
                  coldSnapshot: isColdSnapshot,
                  metadata: {
                    serverId: touchedClient.serverId,
                    waitTier: tier,
                    silentWait: "unconfirmed",
                    silentWaitMs: SILENT_PUSH_WAIT_MS
                  }
                });
                return void 0;
              }
            }
          } catch (tierErr) {
            dbg?.(`cascade tier-aware skip attempt failed for ${neighborPath}, falling back to full wait: ${tierErr}`);
          }
        }
        coldTouches++;
        let touchedAt = Date.now();
        const touchNeighbor = (resendUnchanged) => {
          touchedAt = Date.now();
          return lspService.touchFile(neighborPath, content, {
            diagnostics: "document",
            collectDiagnostics: true,
            maxClientWaitMs: isColdSnapshot ? 1e3 : 2e3,
            silent: true,
            source: "cascade",
            clientScope: "primary",
            readStamp,
            nameUnansweredPrimaries: true,
            ...resendUnchanged && { resendUnchanged: true }
          });
        };
        const firstTouch = await touchNeighbor(false);
        const firstReused = firstTouch !== void 0 && firstTouch.inconclusiveReason !== "primary-unavailable" && isPreEditAnswer(firstTouch, neighborPath, editWindow) ? readReusedAnswer(firstTouch) : void 0;
        const retouchedAnswer = firstReused?.rechecks ? firstReused : void 0;
        const retouched = retouchedAnswer !== void 0;
        const rawDiags = retouched ? await touchNeighbor(true) ?? firstTouch : firstTouch;
        if (!rawDiags) {
          if (!lspService.checkDestroyed())
            return void 0;
          const durationMs2 = Date.now() - neighborStart;
          logCascade({
            phase: "neighbor_touch",
            filePath,
            neighborFile: neighborPath,
            diagnosticCount: 0,
            durationMs: durationMs2,
            lspTouched: true,
            lspServerCount: configuredServerCount,
            coldSnapshot: isColdSnapshot,
            metadata: {
              inconclusive: true,
              inconclusiveReason: "service-destroyed"
            }
          });
          return {
            filePath: neighborPath,
            reason: neighborReason(importerSet, callerSet, neighborPath),
            diagnostics: [],
            lspTouched: true,
            inconclusive: true,
            durationMs: durationMs2
          };
        }
        if (rawDiags.inconclusiveReason === "primary-unavailable") {
          const serverIds = rawDiags.inconclusiveServerIds ?? [];
          const cause = rawDiags.primaryUnavailableCause ?? "unstarted";
          const preEditAnswer = isPreEditAnswer(rawDiags, neighborPath, editWindow) ? readReusedAnswer(rawDiags) : void 0;
          const bindingRejected2 = readBoundToCurrentDisk(rawDiags) === false;
          const diags2 = preEditAnswer || bindingRejected2 ? [] : cascadeDisplay(rawDiags.diags, neighborPath, content);
          const durationMs2 = Date.now() - neighborStart;
          logCascade({
            phase: "neighbor_touch",
            filePath,
            neighborFile: neighborPath,
            diagnosticCount: diags2.length,
            durationMs: durationMs2,
            lspTouched: true,
            lspServerCount: configuredServerCount,
            coldSnapshot: isColdSnapshot,
            metadata: {
              inconclusive: true,
              ...readInconclusiveAttribution(rawDiags),
              primaryUnavailableCause: cause,
              ...preEditAnswer && {
                preEditAnswer: true,
                answerServerId: preEditAnswer.serverId,
                answerPublishedAt: preEditAnswer.publishedAt,
                cascadeStart,
                editSentAt
              },
              ...bindingRejected2 && {
                bindingState: bindingStateLabel(false)
              }
            }
          });
          return {
            filePath: neighborPath,
            reason: neighborReason(importerSet, callerSet, neighborPath),
            diagnostics: diags2,
            lspTouched: true,
            primaryUnavailable: { serverIds: [...serverIds], cause },
            durationMs: durationMs2
          };
        }
        const reusedAnswer = readReusedAnswer(rawDiags);
        if (isPreEditAnswer(rawDiags, neighborPath, editWindow) && reusedAnswer !== void 0) {
          const durationMs2 = Date.now() - neighborStart;
          noteUnconfirmed(reusedAnswer.serverId, "pre-edit-answer", 0, neighborPath);
          incrementDegradationCount({
            kind: "cascade-pre-edit-answer",
            subject: `${reusedAnswer.serverId}:${normalizeMapKey(neighborPath)}`,
            reason: `no publication for this dependent since the edit, so the cached answer is ${Math.max(0, editSentAt - reusedAnswer.publishedAt)} ms older than the edit${retouched ? " (re-touched once, and the server did not answer it)" : ""}`
          });
          logCascade({
            phase: "neighbor_touch",
            filePath,
            neighborFile: neighborPath,
            diagnosticCount: 0,
            durationMs: durationMs2,
            lspTouched: true,
            lspServerCount: configuredServerCount,
            coldSnapshot: isColdSnapshot,
            metadata: {
              preEditAnswer: true,
              answerServerId: reusedAnswer.serverId,
              answerPublishedAt: reusedAnswer.publishedAt,
              cascadeStart,
              editSentAt,
              answerAgeMs: cascadeStart - reusedAnswer.publishedAt,
              ...retouched && { retouched: true }
            }
          });
          return void 0;
        }
        const confirmed = isConfirmedTouch(rawDiags);
        const bindingRejected = readBoundToCurrentDisk(rawDiags) === false;
        const inconclusive = readInconclusive(rawDiags);
        if (inconclusive && retouchedAnswer !== void 0) {
          incrementDegradationCount({
            kind: "cascade-pre-edit-answer",
            subject: `${retouchedAnswer.serverId}:${normalizeMapKey(neighborPath)}`,
            reason: "re-touched once and the re-touch did not conclude (its notify write or diagnostics wait lapsed)"
          });
        }
        const unconfirmedServerIds = touchCoverageGap(rawDiags);
        const diags = bindingRejected ? [] : cascadeDisplay(rawDiags.diags, neighborPath, content);
        const durationMs = Date.now() - neighborStart;
        const inconclusiveIds = rawDiags.inconclusiveServerIds?.length ? rawDiags.inconclusiveServerIds : rawDiags.coldSpawnServerIds ?? [];
        const coldLoadingServerIds = isTierAwareCascadeEnabled() && inconclusive && (rawDiags.inconclusiveReason ?? "diagnostics-wait") === "diagnostics-wait" ? inconclusiveIds.filter((id) => (rawDiags.coldSpawnServerIds ?? []).includes(id)) : [];
        if (coldLoadingServerIds.length === 0)
          producedLspData = true;
        if (confirmed)
          observedPaths.push(neighborPath);
        logCascade({
          phase: "neighbor_touch",
          filePath,
          neighborFile: neighborPath,
          diagnosticCount: diags.length,
          durationMs,
          lspTouched: true,
          lspServerCount: configuredServerCount,
          coldSnapshot: isColdSnapshot,
          // #1104: an unconfirmed touch has two independent, otherwise
          // indistinguishable causes — `inconclusive` (the notify/diagnostics
          // wait lapsed its deadline) and bound-false (`bindingState`, #1095 —
          // diagnostics computed against a diverged disk state). Surface
          // `inconclusive` unconditionally so cascade.log alone (no
          // cross-referencing latency.log) tells them apart; `bindingState`
          // stays conditional since "bound" carries no extra signal.
          metadata: {
            inconclusive,
            // #1549: WHICH primary and WHICH deadline, present only when the
            // touch actually reported itself inconclusive.
            ...inconclusive && readInconclusiveAttribution(rawDiags),
            ...bindingRejected && {
              bindingState: bindingStateLabel(false)
            },
            ...unconfirmedServerIds.length > 0 && {
              unconfirmedServerIds: [...unconfirmedServerIds]
            },
            // #5675: the one trace that a re-sent document is what
            // concluded (or failed to conclude) this neighbour; the
            // failure rows above carry the same flag.
            ...retouched && { retouched: true }
          }
        });
        if (coldLoadingServerIds.length > 0) {
          const serverId = coldLoadingServerIds[0];
          const warm = await lspService.getWarmClientForFile?.(neighborPath);
          const recordTouch = () => recordOutstandingCascadeTouch({
            filePath: neighborPath,
            serverId,
            touchedAt,
            ...warm?.client && { client: new WeakRef(warm.client) },
            ...sessionOwner && {
              owner: sessionOwner.scope,
              ownerCell: sessionOwner.cell
            }
          });
          recordTouch();
          coldLoadingTouches++;
          noteUnconfirmed(serverId, "server-loading", isColdSnapshot ? 1e3 : 2e3, neighborPath);
          return void 0;
        }
        if (confirmed) {
          reconcileCascadeNeighborLspErrors(neighborPath, cascadeReconcilableLspErrors(rawDiags.diags, neighborPath), widgetOrder, readAtMs);
        }
        if (isTierAwareCascadeEnabled() && (inconclusive || bindingRejected || unconfirmedServerIds.length > 0)) {
          const reason = inconclusive ? rawDiags.inconclusiveReason ?? "diagnostics-wait" : bindingRejected ? "binding-rejected" : "no-answer";
          const ids = rawDiags.inconclusiveServerIds?.length ? rawDiags.inconclusiveServerIds : !inconclusive && unconfirmedServerIds.length > 0 ? unconfirmedServerIds : ["lsp"];
          for (const id of ids) {
            noteUnconfirmed(id, reason, isColdSnapshot ? 1e3 : 2e3, neighborPath);
          }
        }
        return {
          filePath: neighborPath,
          reason: neighborReason(importerSet, callerSet, neighborPath),
          diagnostics: diags,
          lspTouched: true,
          checkedAt: readAtMs,
          ...(inconclusive || bindingRejected) && {
            inconclusive: true
          },
          // #1459: carry the coverage gap to the agent-facing surface. A
          // scanner whose breaker was open, whose resync the fan-out gate
          // deferred, or whom the aux grace timer cut off never looked at this
          // file — without this the neighbour reaches the agent as
          // `{ diagnostics: [] }` with no marker, which is the false-clean the
          // touch already refuses to claim for itself.
          ...unconfirmedServerIds.length > 0 && {
            unconfirmedServerIds: [...unconfirmedServerIds]
          },
          durationMs
        };
      }));
      const allTouchPaths = [...activePaths, ...coldSnapshotPaths];
      for (let i = 0; i < touchResults.length; i++) {
        const result = touchResults[i];
        const neighborPath = allTouchPaths[i];
        if (result.status === "fulfilled") {
          if (result.value)
            neighbors.push(result.value);
        } else {
          touchFailures++;
          dbg?.(`cascade neighbor touch error for ${neighborPath}: ${result.reason}`);
          const entry = allDiags.get(normalizeMapKey(neighborPath));
          const postEdit = entry != null && isPostEditObservation(entry.ts, entry.diags, neighborPath, editWindow);
          const boundToDisk = postEdit ? readBoundToCurrentDisk(entry) : void 0;
          const bindingRejected = boundToDisk === false;
          if (bindingRejected)
            fallbackBindingRejected = true;
          logCascade({
            phase: "neighbor_fallback",
            filePath,
            neighborFile: neighborPath,
            fallbackUsed: true,
            error: String(result.reason),
            // #1104: distinguish a binding-rejected fallback (post-edit but the
            // server's view diverged from disk) from a missing or pre-edit one —
            // same conditional pattern as the neighbor_touch/neighbor_snapshot
            // phases above.
            ...bindingRejected && {
              metadata: { bindingState: bindingStateLabel(boundToDisk) }
            }
          });
          const diags = postEdit && !bindingRejected ? cascadeDisplay(entry.diags, neighborPath) : [];
          neighbors.push({
            filePath: neighborPath,
            reason: "fallback",
            diagnostics: diags,
            lspTouched: false
          });
        }
      }
    }
    if (producedLspData && noLspCandidatePaths.size > 0) {
      const bindingRejected = appendFallbackNeighbors(neighbors, allDiags, normalizedFileKey, cwd, filePath, cascadeDisplay, editWindow, noLspCandidatePaths);
      if (bindingRejected)
        fallbackBindingRejected = true;
    } else if (!producedLspData) {
      const bindingRejected = appendFallbackNeighbors(neighbors, allDiags, normalizedFileKey, cwd, filePath, cascadeDisplay, editWindow);
      if (bindingRejected)
        fallbackBindingRejected = true;
      if (neighbors.some((n) => n.reason === "fallback")) {
        logCascade({
          phase: "neighbor_fallback",
          filePath,
          fallbackUsed: true,
          neighborCount: neighbors.length
        });
      }
    }
    recordCascadeFindingPolicy({
      filePath,
      durationMs: policyElapsedMs,
      suppressed: policyCounts.suppressed,
      total: policyCounts.total,
      auxSuppressed: policyCounts.auxSuppressed,
      inputTruncated: policyCounts.inputTruncated
    });
    sessionOwner?.cell.blockedExporters.delete(normalizedFileKey);
    const unansweredPrimaries = splitCascadeUnansweredPrimaries(neighbors);
    const primaryUnavailableToldBefore = unansweredPrimaries.dropped.length > 0;
    const visibleNeighbors = [
      ...unansweredPrimaries.answered,
      ...unansweredPrimaries.unanswered
    ];
    const layout = cascadeSectionLayout(cwd, impact, visibleNeighbors.length, impact.neighborFiles.length, policyCounts.suppressed, policyCounts.inputTruncated);
    const neighborBlock = formatCascadeNeighborDiagnostics(cwd, visibleNeighbors, { noun: layout.noun, includeReason: layout.includeReason });
    const format = (unansweredPrimaryNote) => composeCascadeSection(neighborBlock, layout, unansweredPrimaryNote);
    const notes = unansweredPrimaries.notes;
    const formatted = format(notes.map((note) => note.line).join("\n"));
    if (!formatted && fallbackBindingRejected && !impact.indeterminate) {
      impact.indeterminate = {
        reason: "lsp_binding_rejected",
        detail: "cascade fallback diagnostics were withheld \u2014 stale snapshot content did not match current disk (binding rejected)"
      };
    }
    const filesWithErrors = visibleNeighbors.filter((n) => n.diagnostics.length > 0).length;
    const selectedOutcomeCount = passiveSnapshotHits + silentWaitTouches + coldTouches + noLspConfigured;
    const unconfirmedServers = [...unconfirmedByServer.values()];
    const unconfirmedCount = unconfirmedServers.reduce((sum, group) => sum + group.paths.length, 0);
    const unconfirmed = unconfirmedCount > 0 ? { count: unconfirmedCount, servers: unconfirmedServers } : void 0;
    const observedNeighborPaths = observedPaths.length > 0 ? observedPaths.slice() : void 0;
    let rawErrors = 0;
    for (const count of rawErrorsByPath.values())
      rawErrors += count;
    const selectedOutcomeGap = Math.max(0, sortedNeighbors.length - selectedOutcomeCount);
    logCascade({
      phase: "cascade_result",
      filePath,
      neighborCount: visibleNeighbors.length,
      diagnosticCount: visibleNeighbors.reduce((sum, n) => sum + n.diagnostics.length, 0),
      metadata: {
        filesWithErrors,
        hasOutput: formatted.length > 0,
        indeterminateReason: impact.indeterminate?.reason,
        candidateNeighborCount: cascadeCandidateCount,
        eligibleNeighborCount: cascadeEligibleCount,
        filterDroppedCount: cascadeFilterDroppedCount,
        selectedNeighborCount: sortedNeighbors.length,
        selectedOutcomeCount,
        selectedOutcomeGap,
        passiveSnapshotHits,
        noLspConfigured,
        touchFailures,
        // #1444: >0 means "answers are still outstanding", not "nothing found".
        collectLaterSkipped,
        // Log when cascade ran but found nothing — distinguishes "clean" from "no signal"
        noNeighbors: visibleNeighbors.length === 0,
        noErrors: visibleNeighbors.length > 0 && filesWithErrors === 0,
        // #1446 item 5: outcome counts as numbers instead of an inference
        // from `coldSnapshot`/`snapshotMissing` flags scattered across
        // per-neighbor `neighbor_touch`/`neighbor_snapshot` rows.
        // F1: passive snapshots + silentWaitTouches + coldTouches + no-server
        // selections partition the selected neighbours; touchFailures and
        // commandPullTouches are subtypes of coldTouches, deferredTouches
        // (unanswered, recorded outstanding) a subtype of silentWaitTouches,
        // and coldLoadingTouches a subtype of coldTouches (tier-aware path
        // only, so the kill switch keeps master's metadata verbatim).
        silentWaitTouches,
        deferredTouches,
        coldTouches,
        commandPullTouches,
        ...isTierAwareCascadeEnabled() && { coldLoadingTouches },
        // #4485: neighbours left unanswered within their bound; >0 means the
        // run is not a clean verdict for them.
        unconfirmed: unconfirmedCount,
        // #4485: ERRORs as observed, before the display policy and caps
        // (there is no delta to count before any more, #4487).
        rawErrors,
        // #1446 item 4: the budget in force and how many eligible candidates
        // it cut off this run — the correctness half (a truncated run being
        // silently discarded) is #1443.
        // #1462: `neighborBudget` is now the DERIVED budget (still "the one in
        // force"); `neighborBudgetCeiling` is the flat cap, `budgetRemainingMs`
        // the on-time window left when it was sized, and `budgetZone` the rule
        // that decided it. Only `budgetZone: "narrowed"` shortens a walk — the
        // other three keep the flat cap, so a row where budget < ceiling is a
        // deliberate rescue, never a cold-start stub. `budgetDeliveryWindowMs`
        // records how long the pipeline (turn_end settle + quiet-window drain)
        // keeps a slow run alive, which is why the other zones can afford to
        // stay wide.
        //
        // NOTE for whoever reads these rows: `budgetTruncated` INVERTS under a
        // narrowed budget — it is `eligible - budget`, so a smaller budget
        // mechanically raises it. Compare truncation WITHIN a zone, never
        // across one.
        neighborBudget: cascadeNeighbourBudget,
        neighborBudgetCeiling: CASCADE_NEIGHBOUR_BUDGET,
        budgetRemainingMs: cascadeBudgetRemainingMs,
        budgetZone: cascadeBudgetZone,
        budgetDeliveryWindowMs: cascadeDeliveryWindowMs,
        budgetTruncated: cascadeBudgetTruncated,
        transitiveTruncated,
        budgetTrimmedCount: cascadeBudgetTruncated,
        budgetDerivationDisabled: cascadeBudgetZone === "no-rescue-window",
        budgetDerivationDisabledReason: cascadeBudgetZone === "no-rescue-window" ? "no-rescue-window" : void 0,
        neighbors: visibleNeighbors.slice(0, 10).map((n) => ({
          file: toPosix(n.filePath).split("/").slice(-2).join("/"),
          diagnostics: n.diagnostics.length,
          rawErrors: rawErrorsByPath.get(n.filePath) ?? 0
        }))
      }
    });
    const diagCount = visibleNeighbors.reduce((sum, n) => sum + n.diagnostics.length, 0);
    cascadeSessionStats.runs += 1;
    cascadeSessionStats.diagnosticsSurfaced += diagCount;
    cascadeSessionStats.coldSnapshotTouches += coldSnapshotPaths.length;
    if (!formatted) {
      if (impact.indeterminate || unconfirmed || primaryUnavailableToldBefore) {
        return {
          filePath,
          result: void 0,
          neighborCount: visibleNeighbors.length,
          diagnosticCount: diagCount,
          skipReason: "indeterminate",
          ...impact.indeterminate && { indeterminate: impact.indeterminate },
          selectedNeighborPaths: sortedNeighbors.slice(),
          ...unconfirmed && { unconfirmed },
          ...observedNeighborPaths && { observedNeighborPaths }
        };
      }
      const skipReason = visibleNeighbors.length === 0 ? "no_neighbors" : "clean";
      return {
        filePath,
        result: void 0,
        neighborCount: visibleNeighbors.length,
        diagnosticCount: diagCount,
        skipReason,
        ...observedNeighborPaths && { observedNeighborPaths }
      };
    }
    getDiagnosticTracker().trackShown(visibleNeighbors.flatMap((n) => n.diagnostics));
    return {
      filePath,
      result: {
        filePath,
        impact,
        neighbors: visibleNeighbors,
        formatted,
        // #4403 round 5 (V1): turn_end drops a line whose servers were
        // delivered or already shown this turn (clients/cascade-format.ts).
        ...notes.length > 0 && {
          unansweredPrimaries: { notes, formattedWithoutNotes: format() }
        },
        // #4487: turn_end re-renders the neighbours this result owns.
        layout
      },
      neighborCount: visibleNeighbors.length,
      diagnosticCount: diagCount,
      // #4495 round 3: the read bound of the neighbours listed above that
      // carry none of their own (the cached answers).
      checkedAt: editSentAt,
      ...unconfirmed && { unconfirmed },
      ...observedNeighborPaths && { observedNeighborPaths },
      // #1023: even when some fallback neighbors surfaced, a degraded graph means
      // the dependent set is INCOMPLETE — carry the marker so the turn-end seam
      // still notes downstream impact was under-computed this turn.
      ...impact.indeterminate && { indeterminate: impact.indeterminate }
    };
  } finally {
    for (const key of reverseDepsTimersToRelease) {
      const entry = reverseDepsIndexCache.get(key);
      if (entry?.idleTimer !== void 0)
        clearTimeout(entry.idleTimer);
      if (entry)
        entry.idleTimer = void 0;
    }
    for (const [key, entry] of reverseDepsIndexCache) {
      if (entry.idleTimer !== void 0)
        clearTimeout(entry.idleTimer);
      entry.idleTimer = void 0;
      if (!reverseDepsTimersToRelease.has(key) && reverseDepsEntriesAtStart.has(entry)) {
        reverseDepsTimersToRelease.add(key);
      }
    }
    for (const timer of astGrepWarnDebounceTimers.values())
      clearTimeout(timer);
    astGrepWarnDebounceTimers.clear();
    releaseWorkspaceTopologyIdleTimers();
  }
}
function appendFallbackNeighbors(neighbors, allDiags, normalizedFileKey, cwd, filePath, cascadeDisplay, editWindow, allowedPaths) {
  const seen = new Set(neighbors.map((n) => normalizeMapKey(n.filePath)));
  let bindingRejected = false;
  for (const [diagPath, entry] of allDiags) {
    const { diags } = entry;
    const diagKey = normalizeMapKey(diagPath);
    if (diagKey === normalizedFileKey || seen.has(diagKey))
      continue;
    if (allowedPaths && !allowedPaths.has(diagKey))
      continue;
    if (primaryFilesThisTurn.has(diagKey))
      continue;
    if (isExternalOrVendorFile(diagPath, cwd))
      continue;
    if (isIgnoredCascadeNeighbor(diagPath, cwd))
      continue;
    if (isTestRoleCollateral(diagPath))
      continue;
    if (!nodeFs.existsSync(diagPath))
      continue;
    if (!isPostEditObservation(entry.ts, diags, diagPath, editWindow))
      continue;
    const boundToDisk = readBoundToCurrentDisk(entry);
    if (boundToDisk === false) {
      bindingRejected = true;
      logCascade({
        phase: "neighbor_fallback",
        filePath,
        neighborFile: diagPath,
        fallbackUsed: false,
        metadata: { bindingState: bindingStateLabel(false) }
      });
      continue;
    }
    const errors = cascadeDisplay(diags, diagPath);
    if (errors.length === 0)
      continue;
    neighbors.push({
      filePath: diagPath,
      reason: "fallback",
      diagnostics: errors,
      lspTouched: false
    });
    seen.add(diagKey);
    if (neighbors.length >= MAX_FILES)
      break;
  }
  return bindingRejected;
}
function shouldReadCascadeFromSnapshot(filePath) {
  return getServersForFileWithConfig(filePath).some((server) => server.autoPropagateDiagnostics === true);
}
function neighborReason(importerSet, callerSet, neighborPath) {
  if (importerSet.has(neighborPath))
    return "imports";
  if (callerSet.has(neighborPath))
    return "calls";
  return "references";
}
function cascadeSectionLayout(cwd, impact, listedNeighbors, totalNeighbors, policySuppressed, policyInputTruncated) {
  const truncated = totalNeighbors - listedNeighbors;
  let truncationLine = "";
  if (truncated > 0) {
    const truncatedNames = impact.neighborFiles.slice(listedNeighbors, listedNeighbors + 3).map((p) => toRunnerDisplayPath(cwd, p)).join(", ");
    const moreLabel = truncatedNames ? `${truncated} more dependent file(s): ${truncatedNames}` : `${truncated} more dependent file(s)`;
    truncationLine = `... and ${moreLabel}`;
  }
  return {
    cwd,
    noun: "neighbor",
    includeReason: true,
    header: formatImpactCascade2(impact, RUNTIME_CONFIG.pipeline.cascadeMaxFiles) ?? "",
    truncationLine,
    // #3157 round 3, N1: `policyInputTruncated > 0` means this run's own
    // cost bound declined to evaluate findings that exist — the #1459
    // coverage-gap case, not a verdict — so it must speak even with nothing
    // to render, with the same closing clause as the "did not cover" line
    // for a neighbour no scanner looked at (`clients/cascade-format.ts`).
    coverageLine: policyInputTruncated > 0 ? `\u26A0\uFE0F Cascade did not evaluate ${policyInputTruncated} finding(s) \u2014 the per-neighbor policy input is bounded at ${MAX_POLICY_INPUT_PER_FILE}; no findings does NOT mean clean here.` : "",
    policySuppressed
  };
}
async function dispatchLint(filePath, cwd, pi, modifiedRanges, projectRoot) {
  const ctx = createDispatchContext(filePath, cwd, pi, sessionFacts, true, modifiedRanges, projectRoot);
  sessionFacts.clearFileFactsFor(ctx.filePath);
  try {
    const kind = ctx.kind;
    if (!kind)
      return "";
    const groups = withSpotbugsGroup(kind, getDispatchGroupsForKind(kind, pi), ctx);
    if (groups.length === 0)
      return "";
    await runProviders(ctx);
    const result = await dispatchForFile(ctx, groups, sessionRunnerRegistry);
    trackSessionSlopStats(ctx, result.diagnostics);
    return result.output;
  } finally {
    sessionFacts.endDispatchFor(ctx.filePath);
  }
}
async function dispatchLintWithResult(filePath, cwd, pi, modifiedRanges, logContext, options) {
  const created = createDispatchContext(filePath, cwd, pi, sessionFacts, options?.blockingOnly ?? true, modifiedRanges, options?.projectRoot, options?.writeIndex, options?.telemetryModel, options?.telemetryProvider, options?.sessionGeneration, options?.sessionId, options?.analysisRootMode);
  const ctx = options?.owedRanges?.size || options?.recordedRunnerIds?.size ? {
    ...created,
    ...options.owedRanges?.size && { owedRanges: options.owedRanges },
    ...options.recordedRunnerIds?.size && {
      recordedRunnerIds: options.recordedRunnerIds
    }
  } : created;
  sessionFacts.clearFileFactsFor(ctx.filePath);
  try {
    const kind = ctx.kind;
    if (!kind) {
      return emptyDispatchResult(unchecked(NO_ANALYZER_REASON, { inapplicable: true }));
    }
    const groups = withSpotbugsGroup(kind, getDispatchGroupsForKind(kind, pi), ctx);
    if (groups.length === 0) {
      return skipGeneratedFile(ctx) ?? emptyDispatchResult(unchecked(noPrimaryCheckerReason(!pi.getFlag("no-lsp"))));
    }
    await runProviders(ctx);
    const result = await dispatchForFile(
      ctx,
      groups,
      sessionRunnerRegistry,
      void 0,
      // exactOptionalPropertyTypes: omit the key rather than pass
      // `undefined`, which the target option type rejects (#3791).
      {
        ...options?.dedupeCoverageNotice !== void 0 && {
          dedupeCoverageNotice: options.dedupeCoverageNotice
        }
      }
    );
    trackSessionSlopStats(ctx, result.diagnostics);
    if (kind === "jsts" && logContext) {
      scheduleAstGrepWarningScan(filePath, cwd, pi, logContext);
    }
    return result;
  } finally {
    sessionFacts.endDispatchFor(ctx.filePath);
  }
}
async function recheckRecordedRunners(filePath, workspaceRoot, pi, options) {
  const ctx = {
    ...createDispatchContext(filePath, resolveLanguageRootForFile(filePath, workspaceRoot), pi, sessionFacts, true, options.ranges, nodePath.resolve(workspaceRoot), void 0, void 0, void 0, options.sessionGeneration, options.sessionId, options.analysisRootMode),
    recordedRunnerIds: options.runnerIds,
    importRecheck: true
  };
  if (!ctx.kind)
    return [];
  sessionFacts.clearFileFactsFor(ctx.filePath);
  try {
    await runProviders(ctx);
    return await recheckRunners(ctx, withSpotbugsGroup(ctx.kind, getDispatchGroupsForKind(ctx.kind, pi), ctx), options.runnerIds, sessionRunnerRegistry);
  } finally {
    sessionFacts.endDispatchFor(ctx.filePath);
  }
}
async function capturePreEditLinterFindings(filePath, workspaceRoot, pi, session, signal, spanless = false, before) {
  if (pi.getFlag("no-delta"))
    return { outcome: "skipped", reason: "no-delta" };
  const analysisRootMode = resolveAnalysisRoot(filePath, workspaceRoot);
  if (analysisRootMode === "none" || analysisRootMode === "adopted")
    return { outcome: "skipped", reason: "outside-session-root" };
  const projectRoot = nodePath.resolve(workspaceRoot);
  const dispatchCwd = resolveLanguageRootForFile(filePath, workspaceRoot);
  const keyPath = normalizeMapKey(resolveRunnerPath(dispatchCwd, filePath));
  const baselineKey = deltaBaselineFactKey(keyPath);
  const seedKey = preEditSeedFactKey(keyPath);
  const dispatched = () => sessionFacts.hasBoundedSessionFact(baselineKey) || sessionFacts.wasBoundedSessionFactEvicted(baselineKey) || sessionFacts.hasBoundedSessionFact(seedKey);
  if (dispatched())
    return { outcome: "skipped", reason: "already-dispatched" };
  if (preEditCapturesInFlight.has(keyPath))
    return { outcome: "skipped", reason: "in-flight" };
  if (!before && !nodeFs.existsSync(resolveRunnerPath(dispatchCwd, filePath))) {
    sessionFacts.setBoundedSessionFact(preEditAbsentFactKey(keyPath), true);
    return { outcome: "skipped", reason: "absent-before" };
  }
  if (preEditCapturesInFlight.size >= MAX_PRE_EDIT_CAPTURES) {
    recordDegradationOnce({
      kind: "pre-edit-capture-incomplete",
      subject: "pre-edit",
      reason: "capacity"
    });
    return { outcome: "skipped", reason: "capacity" };
  }
  const admit = (id) => classifyObservedRunner(projectRoot, id) === "inline";
  const prepared = await prepareSeedLaneRun([
    filePath,
    dispatchCwd,
    projectRoot,
    analysisRootMode,
    pi,
    spanless,
    preEditCaptureFacts,
    admit
  ], before && { dir: nodePath.dirname(filePath), read: () => before(signal) });
  if ("skip" in prepared)
    return { outcome: "skipped", reason: prepared.skip };
  const run = prepared.run;
  const { ctx, content } = run;
  const controller = new AbortController();
  const captureSignal = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal;
  preEditCapturesInFlight.set(keyPath, controller);
  try {
    const result = await spawnAbortScope.run(captureSignal, () => dispatchSeedLanes(run, preEditCaptureFacts));
    if (captureSignal.aborted)
      return { outcome: "discarded", reason: "aborted" };
    if (!session.isCurrent())
      return { outcome: "discarded", reason: "session-replaced" };
    if (dispatched())
      return { outcome: "discarded", reason: "already-dispatched" };
    if (run.bytesOnDisk) {
      let now;
      try {
        now = nodeFs.readFileSync(ctx.filePath);
      } catch {
        now = void 0;
      }
      if (!now?.equals(run.before))
        return { outcome: "discarded", reason: "bytes-changed" };
    }
    const seed = seedFromCapture(result.blockers, content, spanless, pi.getFlag("lens-warnings-as-errors") === true ? result.warnings.flatMap((d) => isPromotableWarning(d) ? [d] : []) : []);
    sessionFacts.setBoundedSessionFact(seedKey, seed);
    sessionFacts.setBoundedSessionFact(earlierLookFactKey(keyPath), preEditCaptureFacts.getBoundedSessionFact(earlierLookFactKey(ctx.filePath)));
    return {
      outcome: "seeded",
      seeded: seed.length,
      runners: run.groups.flatMap((g) => g.runnerIds)
    };
  } finally {
    preEditCapturesInFlight.delete(keyPath);
    dropSeedCopy(run);
  }
}
function selectSeedLanes(filePath, dispatchCwd, projectRoot, analysisRootMode, pi, spanless, facts, admit, copyAt) {
  const created = createDispatchContext(filePath, dispatchCwd, pi, facts, true, void 0, projectRoot, void 0, void 0, void 0, void 0, void 0, analysisRootMode);
  const base = {
    ...created,
    deltaMode: false,
    preEditCapture: true,
    hasTool: (command) => checkToolAvailability(command)
  };
  const kind = base.kind;
  if (!kind)
    return { skip: "no-kind" };
  const attributeGenerated = isAttributeGeneratedFile(base);
  if (base.fileRole === "generated" && !attributeGenerated)
    return { skip: "generated" };
  const groups = withSpotbugsGroup(kind, getDispatchGroupsForKind(kind, pi), base).flatMap((group) => {
    const runnerIds = group.runnerIds.filter((id) => isPreEditSeedRunner(id, spanless) && admit(id) && (!attributeGenerated || isSecretScanRunner(id)));
    return runnerIds.length > 0 ? [{ ...group, runnerIds }] : [];
  });
  if (groups.length === 0)
    return { skip: attributeGenerated ? "generated" : "no-linter" };
  const readsDisk = copyAt !== void 0 && groups.some((group) => group.runnerIds.some((id) => sessionRunnerRegistry.get(id)?.lintsGivenContent !== true));
  return readsDisk ? { ctx: { ...base, filePath: normalizeMapKey(copyAt) }, groups, copyAt } : { ctx: base, groups };
}
function existingDirOf(file) {
  const start = nodePath.dirname(file);
  for (const dir of walkUpDirs(start, { spelling: true }))
    if (nodeFs.existsSync(dir))
      return dir;
  return start;
}
function dropSeedCopy(run) {
  if (run.copy)
    nodeFs.rmSync(run.copy, { force: true });
}
function seedCopyName(dir, filePath) {
  return nodePath.join(dir, `pi-lens-seed-${randomBytes(4).toString("hex")}.${nodePath.basename(filePath)}`);
}
var SEED_COPY_EXCLUDE = "pi-lens-seed-*";
async function ensureSeedCopyExcluded(dir) {
  try {
    const found = await safeSpawnAsync("git", ["rev-parse", "--git-common-dir"], { cwd: dir, timeout: 5e3, resourceLabel: "seed-copy-exclude" });
    const exited = found.status;
    if (exited === null)
      throw new Error("git rev-parse gave no answer: " + String(found.failure));
    if (exited !== 0)
      return;
    const excludeFile = nodePath.resolve(dir, found.stdout.trim(), "info", "exclude");
    const held = nodeFs.existsSync(excludeFile) ? nodeFs.readFileSync(excludeFile, "utf8") : "";
    if (held.split(/\r?\n/).some((line) => line.trim() === SEED_COPY_EXCLUDE))
      return;
    nodeFs.mkdirSync(nodePath.dirname(excludeFile), { recursive: true });
    nodeFs.appendFileSync(excludeFile, (held === "" || held.endsWith("\n") ? "" : "\n") + SEED_COPY_EXCLUDE + "\n");
  } catch (failure) {
    recordDegradationOnce({
      kind: "seed-exclude-unwritable",
      subject: "info/exclude",
      reason: `the seed copy is not excluded from git: ${failure instanceof Error ? failure.message : String(failure)}`
    });
  }
}
async function prepareSeedLaneRun(args, given) {
  const [filePath] = args;
  const lanes = selectSeedLanes(...args, given && seedCopyName(given.dir, filePath));
  if ("skip" in lanes)
    return lanes;
  if (!given) {
    let before2;
    try {
      before2 = nodeFs.readFileSync(lanes.ctx.filePath);
    } catch {
      return { skip: "unreadable" };
    }
    return {
      run: {
        ...lanes,
        before: before2,
        content: before2.toString("utf8"),
        bytesOnDisk: true
      }
    };
  }
  const earlier = await given.read();
  if (earlier === "absent")
    return { skip: "absent-before" };
  if (earlier === "unreadable")
    return { skip: "unreadable" };
  const { content } = earlier;
  const before = Buffer.from(content, "utf8");
  if (lanes.copyAt === void 0)
    return {
      run: {
        ...lanes,
        ctx: { ...lanes.ctx, givenContent: content },
        before,
        content,
        bytesOnDisk: false
      }
    };
  await ensureSeedCopyExcluded(given.dir);
  try {
    nodeFs.writeFileSync(lanes.copyAt, content, { flag: "wx" });
  } catch {
    nodeFs.rmSync(lanes.copyAt, { force: true });
    return { skip: "copy-unwritable" };
  }
  return {
    run: { ...lanes, before, content, bytesOnDisk: true, copy: lanes.copyAt }
  };
}
async function dispatchSeedLanes({ ctx, groups, content }, facts) {
  facts.clearFileFactsFor(ctx.filePath);
  facts.setFileFact(ctx.filePath, "file.content", content);
  try {
    return await dispatchForFile(ctx, groups, sessionRunnerRegistry, void 0, {
      dedupeCoverageNotice: false
    });
  } finally {
    facts.endDispatchFor(ctx.filePath);
  }
}
async function collectStagedLaneBlockers(filePath, workspaceRoot, pi, stagedContent) {
  const analysisRootMode = resolveAnalysisRoot(filePath, workspaceRoot);
  if (analysisRootMode === "none" || analysisRootMode === "adopted")
    return { outcome: "skipped", reason: "outside-session-root" };
  const projectRoot = nodePath.resolve(workspaceRoot);
  const prepared = await prepareSeedLaneRun([
    filePath,
    resolveLanguageRootForFile(filePath, workspaceRoot),
    projectRoot,
    analysisRootMode,
    pi,
    true,
    stagedDeltaFacts,
    () => true
  ], stagedContent === void 0 ? void 0 : {
    dir: existingDirOf(filePath),
    read: async () => ({ content: stagedContent })
  });
  if ("skip" in prepared)
    return { outcome: "skipped", reason: prepared.skip };
  let result;
  try {
    result = await dispatchSeedLanes(prepared.run, stagedDeltaFacts);
  } finally {
    dropSeedCopy(prepared.run);
  }
  const rows = new Map((result.latencyReport?.runners ?? []).map((row) => [row.runnerId, row]));
  const unanswered = (result.inconclusiveSources?.runnerIds ?? []).flatMap((id) => {
    const row = rows.get(id);
    if (row?.status === "skipped" && row.skipReason !== void 0)
      return [];
    const how = [row?.status, row?.failureKind].filter(Boolean).join(": ");
    return [how ? `${id} (${how})` : id];
  });
  return { outcome: "ran", blockers: result.blockers, unanswered };
}
async function dispatchLintDetailed(filePath, cwd, pi, options) {
  const empty = emptyDispatchResult(unchecked("no runner ran for this file"));
  const ctx = createDispatchContext(filePath, cwd, pi, sessionFacts, options?.blockingOnly ?? false, options?.modifiedRanges, options?.projectRoot);
  sessionFacts.clearFileFactsFor(ctx.filePath);
  try {
    const kind = ctx.kind;
    if (!kind)
      return { result: empty, runners: [] };
    const groups = withSpotbugsGroup(kind, getDispatchGroupsForKind(kind, pi), ctx);
    if (groups.length === 0)
      return { result: empty, runners: [] };
    const runners = [];
    const sink = (runnerId, result2) => {
      runners.push({ runnerId, result: result2 });
    };
    await runProviders(ctx);
    const result = await dispatchForFile(ctx, groups, sessionRunnerRegistry, sink);
    trackSessionSlopStats(ctx, result.diagnostics);
    return { result, runners };
  } finally {
    sessionFacts.endDispatchFor(ctx.filePath);
  }
}
async function getAvailableRunners(filePath, options = {}) {
  const kind = detectFileKind(filePath);
  if (!kind)
    return [];
  const normalizedPath = toPosix(filePath);
  const pathForFilter = normalizedPath.startsWith("/") ? normalizedPath : `/${normalizedPath}`;
  const { configCwd } = options;
  return sessionRunnerRegistry.getForKind(kind, pathForFilter).flatMap((r) => configCwd && r.requiresConfig?.(configCwd(r.id)) === false ? [] : [r.id]);
}
function getRunnerPolicySkips(filePath, ctx) {
  const skips = /* @__PURE__ */ new Map();
  const kind = detectFileKind(filePath);
  if (!kind)
    return skips;
  const normalizedPath = toPosix(filePath);
  const pathForFilter = normalizedPath.startsWith("/") ? normalizedPath : `/${normalizedPath}`;
  for (const runner of sessionRunnerRegistry.getForKind(kind, pathForFilter)) {
    const reason = runner.policySkip?.({
      ...ctx,
      filePath,
      suppressTelemetry: true
    });
    if (reason)
      skips.set(runner.id, reason);
  }
  return skips;
}

export {
  getDiagnosticTracker,
  getToolPlan,
  laneCopyStandsFor,
  disabledRunnersOf,
  configuredLintForFile,
  isUnconfiguredLinter,
  isOld,
  inFileBeforeNote,
  markLateAnswerRows,
  setRequirePreExistingFixes,
  asksOldErrorFixes,
  noteAnsweredErrors,
  errorGoneAt,
  unreadIds,
  noteCutWarnings,
  noteDroppedWarnings,
  createDispatchContext,
  getLatencyReports,
  clearLatencyReports,
  formatLatencyReport,
  cascadeSettleWaitMs,
  markUnreconciledFindings,
  formatCacheAgeLabel,
  dispositionSuppressedLine,
  unconfirmedBlockerNote,
  admitSessionAllClear,
  DEPENDENCY_DRIFT_MAX_DELIVERIES,
  admitBlockerReplay,
  resetBlockerReplayState,
  admitsProjectWideFindings,
  formatCascadeNeighborDiagnostics,
  composeCascadeSection,
  cascadeCarrySuffix,
  markCascadeUnansweredPrimariesDelivered,
  renderCascadeResult,
  cascadeStillPresentSince,
  recordDeliveredCascadeNeighbor,
  forgetCascadePendingNeighbor,
  settleCascadePendingAfterWrite,
  listCascadePendingNeighbors,
  loadSg,
  canHandle,
  getLang,
  evaluateAstGrepRules,
  buildOrUpdateGraph2 as buildOrUpdateGraph,
  runProviders,
  runRules,
  resetPsScriptAnalyzerAvailability,
  applyProjectLensConfig,
  runAstGrepWarningScan,
  getDispatchSlopScoreSummary,
  getDispatchSlopScoreLine,
  getDispatchGroupsForKind,
  resetDispatchBaselines,
  getCascadeSessionStats,
  getDispatchCascadeCacheStats,
  reverseDepsReuseEnabled,
  clearReverseDepsIndexCache,
  _getReverseDepsIndexCacheKeysForTests,
  _seedReverseDepsIndexCacheForTests,
  CASCADE_GRAPH_KINDS,
  computeCascadeForFile,
  dispatchLint,
  dispatchLintWithResult,
  recheckRecordedRunners,
  capturePreEditLinterFindings,
  collectStagedLaneBlockers,
  dispatchLintDetailed,
  getAvailableRunners,
  getRunnerPolicySkips
};
