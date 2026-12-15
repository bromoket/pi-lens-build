import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  FILE_CHANGED,
  FILE_CREATED,
  TSSERVER_REQUEST_COMMAND,
  applyWorkspaceEdit,
  attemptTsserverSyncDiagnostics,
  auxiliaryCoverageGap,
  auxiliaryPublicationEvidence,
  bindingStateLabel,
  buildScopeKey,
  captureAuxPublicationBacklog,
  captureRenameExpectedContent,
  classifyCascadeWaitTier,
  classifyServerWaitTier,
  composeBoundToCurrentDisk,
  createBusPublisher,
  createDiskBindingCache,
  createLSPClient,
  createLiveBusEmitter,
  createWorkspaceDiagnosticsCacheContext,
  defineSessionStore,
  fetchTsserverProjectIdentity,
  getReverseDepsFromIndex,
  hashDiagnosticContent,
  isBusPublishEnabled,
  isLspRequestTimeoutError,
  judgeSilence,
  killProcessTree,
  lineContentHash,
  loadReverseDependencyIndexFromSnapshot,
  markPendingAuxiliaryCoverage,
  mergeWorkspaceTextEditsByPriority,
  napiFallbackCoveredSince,
  noteWorkspaceFilesChangedOnDisk,
  primaryUnavailableCause,
  raceToCompletion,
  recordLspMutation,
  resolvePrimaryServerForWaitPolicy,
  resolveTouchVerdict,
  summarizeWorkspaceEdit,
  touchCoverageGap,
  touchPrimaryAnswered,
  validateWorkspaceEdit,
  warmAnswerBinding,
  watchedTypeForOpen,
  workspaceFileCreatedAtFor
} from "./chunk-HD7H64UN.js";
import {
  displayedMessage,
  findingIdentity,
  foldedFindingIdentity,
  messageIsCutWhenDisplayed,
  messageWithoutRulePrefix,
  normalizeMessage,
  stableFindingId
} from "./chunk-3GYZUNQ2.js";
import {
  resolveAnalysisRoot,
  resolveAnalysisRootPath
} from "./chunk-MC7L4CDL.js";
import {
  emitBounded
} from "./chunk-WTKAGYIQ.js";
import {
  acquireWorkspaceSweepHold,
  configureLspServiceLifecycle,
  getOwnedLspService,
  peekOwnedLspService,
  resetOwnedLspService
} from "./chunk-HHZMM73F.js";
import {
  declinesLooseFileRoot,
  declinesProjectlessRoot,
  disabledPrimaries,
  enforceLspRootCeiling,
  findLocalOpengrepConfig,
  findLocalTyposConfig,
  getServerById,
  getServerInitOverride,
  getServersForFileWithConfig,
  getSessionRootsForTelemetry,
  getStrategy,
  hasProjectBoundaryMarker,
  isAuxiliary,
  isDirectLspCommandTemporarilyUnavailable,
  isOutsideAllSessionRoots,
  isTsgoLaunchVariant,
  languagePolicyForLspFile,
  measuredQuietWindowMs,
  refuseUntrustedLspExecution,
  resetClassicTsRepairGuard,
  resetLspLaunchAvailabilityGeneration,
  resolveLspServerCwd,
  serverTraits,
  withLspProjectCodePermission
} from "./chunk-IR2P5EFQ.js";
import {
  getAstGrepRuleSources
} from "./chunk-OTXFBYEV.js";
import {
  collectForwardImportMtimes
} from "./chunk-GRKUOQRZ.js";
import {
  RUNTIME_CONFIG,
  exceedsLspSyncLimits,
  goPackageFiles,
  isGoSourceFile,
  lineTextAt
} from "./chunk-M42GFSM4.js";
import {
  EXTENSION_TO_LSP_ID,
  LANGUAGES,
  lspLanguageId,
  resolveFilenameLanguage
} from "./chunk-TWY6JNSQ.js";
import {
  diagnosticsIpcPathForCwd,
  requestWarmCodeActions,
  requestWarmDiagnostics
} from "./chunk-I4CYTENB.js";
import {
  IN_FLIGHT_REASON,
  hasUsableResult,
  semanticFor
} from "./chunk-2BSPY267.js";
import {
  CONTENT_HASH_MAX_BYTES,
  hashContentBytes,
  stampContentBytes
} from "./chunk-CIA7X2PZ.js";
import {
  findLocalZizmorConfig,
  logSessionStart
} from "./chunk-DTWL72SQ.js";
import {
  findLocalBinUpwards,
  isProjectLocalBinPath
} from "./chunk-IRNE2B3C.js";
import {
  js_yaml_default
} from "./chunk-WHH2H52H.js";
import {
  getLspCapableKinds
} from "./chunk-IEEXQK3N.js";
import {
  createSingleFlight
} from "./chunk-5ISNYMZX.js";
import {
  jsonObjectStore,
  readDurableStore,
  recordDurableStoreFault
} from "./chunk-AIR3UDQA.js";
import {
  HOOK_WALL_BUDGET_MS,
  assertInstallAllowed,
  bounded,
  combineAbortSignals,
  getAmbientAbortSignal,
  getProjectDataDir,
  getProjectIgnoreMatcher,
  getProjectTrustState,
  isEphemeralCheckoutRoot,
  isExcludedDirName,
  isLspSpawnAllowedByTrust,
  isSubagentSession,
  projectTrustDenialReason,
  readAdoptedProjectTrust,
  readInstanceRegistry,
  realIsPidAlive,
  sampleProcessTreeCpuPercent,
  selectLivePeerInstances,
  untilAborted,
  withBudget,
  withDeadline
} from "./chunk-YQPGVPP6.js";
import {
  compareOrdinal,
  detectFileRole,
  incrementDegradationCount,
  readProjectJson,
  recordDegradation,
  recordDegradationOnce
} from "./chunk-WIVGLEVM.js";
import {
  SPECIAL_FILENAMES,
  getLanguageId,
  isJstsFactFile
} from "./chunk-2ADFB3UU.js";
import {
  freshnessFromMtime
} from "./chunk-X54FP746.js";
import {
  MAX_TIMER_DELAY_MS,
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getLogLimit,
  getMaxLogSizeMB,
  getProcessSingleton,
  getTurnId,
  isLspInstallDisabled,
  isTestMode,
  logLatency,
  nonNegativeIntEnv,
  phaseFinished,
  phaseStarted,
  positiveIntEnv,
  toPositiveFinite
} from "./chunk-FDIBYLGY.js";
import {
  BoundedFifoMap,
  BoundedLruCache,
  basenameForShape,
  isAtOrAboveHomeDir,
  isWindowsPath,
  isWithinForm,
  isWithinIdentity,
  minimatch,
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeLoggedPath,
  normalizeMapKey,
  pathToUri,
  pathsEqual,
  realpathOrResolve,
  relativeInside,
  rootsOverlap,
  toPosix,
  toProjectRelativePath,
  uriToPath,
  walkUpDirs
} from "./chunk-RUUHKDJQ.js";

// dist/clients/cascade-types.js
var CASCADE_DIAGNOSTICS_TTL_MS = 24e4;

// dist/clients/lsp/index.js
import * as nodeFs2 from "node:fs";
import fs7 from "node:fs/promises";
import os from "node:os";
import path12 from "node:path";
import { URL } from "node:url";

// dist/clients/lsp/created-import-targets.js
import * as fs from "node:fs";
import * as path from "node:path";
var CREATED_IMPORT_SCAN_MAX_FILES = 32;
function rollup() {
  return getProcessSingleton("lsp-created-import-scan-rollup", 1, () => ({
    cwd: "",
    calls: 0,
    importers: 0,
    targets: 0,
    capped: 0,
    oversized: 0,
    totalMs: 0,
    maxMs: 0
  }));
}
function overLspSyncLimits(filePath) {
  let content;
  try {
    content = fs.readFileSync(filePath, "utf8");
  } catch {
    return false;
  }
  return exceedsLspSyncLimits(content).tooLarge;
}
var COMMENT = /\/\*[\s\S]*?\*\/|\/\/[^\n]*/g;
function holdsReexport(text) {
  return [text, text.replace(COMMENT, "")].some((form) => form.split(";").some((run) => {
    const at = run.search(/\bexport\b/);
    return at >= 0 && /\bfrom\b/.test(run.slice(at));
  }));
}
function reexportsFrom(target, seen) {
  let answer = seen.get(target);
  if (answer === void 0) {
    try {
      answer = holdsReexport(fs.readFileSync(target, "utf8"));
    } catch {
      answer = true;
    }
    seen.set(target, answer);
  }
  return answer;
}
async function importTargetsToAnnounce(cwd, importers, onScope) {
  if (importers.length === 0)
    return [];
  const started = performance.now();
  const tally = rollup();
  if (importers.length > CREATED_IMPORT_SCAN_MAX_FILES) {
    tally.capped += 1;
    recordDegradationOnce({
      kind: "lsp-created-import-scan-incomplete",
      subject: "capped",
      reason: `resolved the imports of ${CREATED_IMPORT_SCAN_MAX_FILES} of ${importers.length} files in one diagnostics call`
    });
  }
  const { extractForwardImports } = await import("./chunk-4HROEZS3.js");
  const targets = /* @__PURE__ */ new Set();
  const reexports = /* @__PURE__ */ new Map();
  let resolved = 0;
  for (const importer of importers.slice(0, CREATED_IMPORT_SCAN_MAX_FILES)) {
    if (overLspSyncLimits(importer)) {
      tally.oversized += 1;
      recordDegradationOnce({
        kind: "lsp-created-import-scan-incomplete",
        subject: "oversized",
        reason: "skipped resolving the imports of a file over the LSP sync limits (the LSP does not sync it, so it has no answer to refresh)"
      });
      continue;
    }
    resolved += 1;
    const scope = await extractForwardImports(cwd, importer);
    if (onScope) {
      const complete = scope.complete && !scope.targets.some((target) => reexportsFrom(target, reexports));
      onScope(importer, { ...scope, complete });
    }
    for (const target of scope.targets)
      targets.add(target);
  }
  const elapsedMs = performance.now() - started;
  tally.cwd = cwd;
  tally.calls += 1;
  tally.importers += resolved;
  tally.targets += targets.size;
  tally.totalMs += elapsedMs;
  tally.maxMs = Math.max(tally.maxMs, Math.round(elapsedMs));
  return [...targets];
}
function goPackageFilesToAnnounce(files2) {
  const listed = /* @__PURE__ */ new Set();
  for (const file of files2) {
    if (isGoSourceFile(file))
      listed.add(path.resolve(file));
  }
  const dirs = new Set([...listed].map((file) => path.dirname(file)));
  const peers = [];
  for (const dir of dirs) {
    for (const peer of goPackageFiles(dir) ?? []) {
      if (!listed.has(peer))
        peers.push(peer);
    }
  }
  return peers;
}

// dist/clients/lsp-budget.js
var DEFAULT_LSP_BUDGET_IDLE_TIMEOUT_MS = 6e4;
function getLspBudgetIdleTimeoutMs() {
  return toPositiveFinite(process.env.PI_LENS_LSP_BUDGET_IDLE_TIMEOUT_MS) || DEFAULT_LSP_BUDGET_IDLE_TIMEOUT_MS;
}
var cachedDecision;
function shouldDegradeAuxiliaryLsp() {
  return cachedDecision?.degradeAuxiliary ?? false;
}
function shouldShortenLspIdleTimeout() {
  return cachedDecision?.shortenIdleTimeout ?? false;
}
function shouldPreferPullOnlyDiagnostics() {
  return cachedDecision?.preferPullOnly ?? false;
}

// dist/clients/dispatch/diagnostic-taxonomy.js
var SILENT_ERROR_HINTS = [
  "empty-catch",
  "no-discarded-error",
  "unchecked-throwing-call",
  "bare-except",
  "empty-rescue",
  "swallow",
  "silent"
];
var INJECTION_HINTS = [
  "sql-injection",
  "command-injection",
  "template-injection",
  "xss",
  "eval",
  "exec",
  "inner-html",
  "javascript-url"
];
var SECRET_HINTS = [
  "secret",
  "token",
  "password",
  "api-key",
  "hardcoded-secrets"
];
var ASYNC_HINTS = [
  "await-in-loop",
  "promise",
  "concurrency",
  "async",
  "then-catch"
];
function hasAny(haystack, hints) {
  return hints.some((h) => haystack.includes(h));
}
function classifyDefect(rule, tool, message) {
  const text = `${rule ?? ""} ${tool ?? ""} ${message ?? ""}`.toLowerCase();
  if (hasAny(text, SILENT_ERROR_HINTS))
    return "silent-error";
  if (hasAny(text, INJECTION_HINTS))
    return "injection";
  if (hasAny(text, SECRET_HINTS))
    return "secrets";
  if (hasAny(text, ASYNC_HINTS))
    return "async-misuse";
  if (text.includes("no-") || text.includes("return") || text.includes("constructor")) {
    return "correctness";
  }
  if (text.includes("unsafe") || text.includes("security") || text.includes("ssrf") || text.includes("path-traversal") || text.includes("deserial") || text.includes("auth-bypass") || text.includes("crypto"))
    return "safety";
  if (text.includes("style") || text.includes("format"))
    return "style";
  return "unknown";
}
function classifyDiagnostic(d) {
  return classifyDefect(d.rule, d.tool, d.message);
}

// dist/clients/dispatch/rule-ignores.js
import * as path3 from "node:path";

// dist/clients/dispatch/runners/yaml-rule-parser.js
import { createHash } from "node:crypto";
import * as fs2 from "node:fs";
import * as path2 from "node:path";
var OVERLY_BROAD_PATTERNS = ["$NAME", "$FIELD", "$_", "$X", "$VAR", "$EXPR"];
var MAX_BLOCKING_RULE_COMPLEXITY = 8;
var RULES_CACHE_FRESHNESS_CADENCE_MS = 2e3;
var rulesCache = new BoundedLruCache(64);
var blockingRulesCache = new BoundedLruCache(64);
var contentRulesCache = new BoundedLruCache(64);
var contentBlockingRulesCache = new BoundedLruCache(64);
function loadYamlRules(ruleDir, severityFilter) {
  return getCachedRules(ruleDir, severityFilter);
}
function findYamlRuleFiles(ruleDir) {
  let entries;
  try {
    entries = fs2.readdirSync(ruleDir, { withFileTypes: true }).sort((a, b) => compareOrdinal(a.name, b.name));
  } catch {
    return [];
  }
  const files2 = [];
  for (const entry of entries) {
    const full = path2.join(ruleDir, entry.name);
    if (entry.isDirectory()) {
      files2.push(...findYamlRuleFiles(full));
    } else if (entry.isFile() && /\.ya?ml$/i.test(entry.name)) {
      files2.push(full);
    }
  }
  return files2;
}
function loadYamlRuleFiles(files2, severityFilter) {
  const rules = [];
  for (const file of files2) {
    let content;
    try {
      content = fs2.readFileSync(file, "utf-8");
    } catch {
      continue;
    }
    const documents = content.split(/^---\s*$/m).filter((doc) => doc.trim());
    for (const document of documents) {
      const rule = parseSimpleYaml(document.trim());
      if (!rule?.id) {
        recordDegradationOnce({
          kind: "ast-grep-rule-invalid",
          subject: file,
          reason: "ast-grep rule could not be parsed"
        });
        continue;
      }
      if (severityFilter && rule.severity !== severityFilter)
        continue;
      rules.push(rule);
    }
  }
  return rules;
}
function loadYamlRulesFresh(ruleDir, severityFilter) {
  const files2 = findYamlRuleFiles(ruleDir);
  const hash = createHash("sha256");
  for (const file of files2) {
    hash.update(path2.relative(ruleDir, file));
    hash.update("\0");
    try {
      hash.update(fs2.readFileSync(file));
    } catch {
      hash.update("missing");
    }
    hash.update("\0");
  }
  const signature = hash.digest("hex");
  const cache = severityFilter === "error" ? contentBlockingRulesCache : contentRulesCache;
  const cached = cache.get(ruleDir);
  if (cached?.signature === signature)
    return cached.rules;
  const rules = loadYamlRuleFiles(files2, severityFilter);
  cache.set(ruleDir, { rules, signature });
  return rules;
}
function getCachedRules(ruleDir, severityFilter) {
  if (!fs2.existsSync(ruleDir)) {
    return [];
  }
  const cache = severityFilter === "error" ? blockingRulesCache : rulesCache;
  const cached = cache.get(ruleDir);
  const now = Date.now();
  if (cached && now - cached.checkedAtMs < RULES_CACHE_FRESHNESS_CADENCE_MS) {
    return cached.rules;
  }
  const files2 = findYamlRuleFiles(ruleDir);
  const fileStamps = files2.flatMap((file) => {
    try {
      const stat2 = fs2.statSync(file);
      return [{ path: file, mtimeMs: stat2.mtimeMs, size: stat2.size }];
    } catch {
      return [];
    }
  });
  const metadataMatches = cached?.files.length === fileStamps.length && cached.files.every((file, index) => file.path === fileStamps[index].path && file.mtimeMs === fileStamps[index].mtimeMs && file.size === fileStamps[index].size);
  if (cached && metadataMatches) {
    cached.checkedAtMs = now;
    return cached.rules;
  }
  const rules = loadYamlRuleFiles(files2, severityFilter);
  cache.set(ruleDir, { rules, files: fileStamps, checkedAtMs: now });
  return rules;
}
function isOverlyBroadPattern(pattern) {
  if (!pattern)
    return false;
  if (typeof pattern !== "string")
    return false;
  if (OVERLY_BROAD_PATTERNS.includes(pattern.trim()))
    return true;
  return /^\$[A-Z_]+$/i.test(pattern.trim());
}
function isStructuredRule(rule) {
  if (!rule.rule)
    return false;
  const hasRichPattern = typeof rule.rule.pattern === "object" && rule.rule.pattern !== null;
  return !!(hasRichPattern || rule.rule.has || rule.rule.any || rule.rule.all || rule.rule.not || rule.rule.regex);
}
function calculateRuleComplexity(condition) {
  if (!condition)
    return 0;
  let score = 0;
  if (condition.has)
    score += 3;
  if (condition.not)
    score += 2;
  if (condition.regex)
    score += 2;
  if (condition.any)
    score += condition.any.length * 2;
  if (condition.all)
    score += condition.all.length * 3;
  if (condition.has)
    score += calculateRuleComplexity(condition.has);
  if (condition.not)
    score += calculateRuleComplexity(condition.not);
  if (condition.any) {
    for (const sub of condition.any)
      score += calculateRuleComplexity(sub);
  }
  if (condition.all) {
    for (const sub of condition.all)
      score += calculateRuleComplexity(sub);
  }
  return score;
}
function parseSimpleYaml(content) {
  let parsed;
  try {
    parsed = js_yaml_default.load(content);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object")
    return null;
  const rule = parsed;
  return rule.id ? rule : null;
}

// dist/clients/dispatch/ast-grep-catalog.js
function buildEffectiveAstGrepCatalog(root) {
  const sources = [];
  const effectiveRules = /* @__PURE__ */ new Map();
  for (const source of getAstGrepRuleSources(root)) {
    const rules = source.origin === "project" ? loadYamlRulesFresh(source.dir) : loadYamlRules(source.dir);
    sources.push({ source, rules });
    for (const rule of rules) {
      if (effectiveRules.has(rule.id))
        continue;
      effectiveRules.set(rule.id, { rule, source });
    }
  }
  return { sources, effectiveRules };
}

// dist/clients/dispatch/rule-ignores.js
function isRuleIgnoredForPath(filePath, root, patterns) {
  if (!patterns || patterns.length === 0)
    return false;
  const pathApi = isWindowsPath(root) || isWindowsPath(filePath) ? path3.win32 : path3.posix;
  const relative2 = relativeInside(root, filePath, pathApi);
  const outsideRoot = relative2 === void 0;
  const displayPath = toPosix(outsideRoot ? filePath : relative2);
  return patterns.some((pattern) => (!outsideRoot || !toPosix(pattern).endsWith("/**")) && minimatch(displayPath, pattern, { dot: true }));
}
function loadRuleIgnorePatterns(root) {
  const patterns = /* @__PURE__ */ new Map();
  for (const [id, { rule }] of buildEffectiveAstGrepCatalog(root).effectiveRules) {
    if (rule.ignores?.length)
      patterns.set(id, rule.ignores);
  }
  return patterns;
}

// dist/clients/dispatch/auxiliary-lsp.js
var NOSEMGREP_RE = /(?:#|\/\/)\s*nosemgrep(?::\s*(.+))?/i;
var NOSEMGREP_STANDALONE_RE = /^\s*(?:#|\/\/)\s*nosemgrep(?::\s*(.+))?\s*$/i;
function isNosemgrepSuppressed(d, content) {
  const startLine = d.range?.start?.line;
  if (startLine == null)
    return false;
  const ruleId = String(d.code ?? "");
  const checkLine = (text, standaloneOnly) => {
    if (!text)
      return false;
    const m = (standaloneOnly ? NOSEMGREP_STANDALONE_RE : NOSEMGREP_RE).exec(text);
    if (!m)
      return false;
    if (m[1] === void 0)
      return true;
    return m[1].split(",").map((s) => s.trim()).filter(Boolean).includes(ruleId);
  };
  return checkLine(lineTextAt(content, startLine), false) || checkLine(lineTextAt(content, startLine - 1), true);
}
var ZIZMOR_IGNORE_RE = /#\s*zizmor:\s*ignore\[([^\]]+)\]/i;
function isZizmorIgnoreSuppressed(d, content) {
  const startLine = d.range?.start?.line;
  if (startLine == null)
    return false;
  const line = lineTextAt(content, startLine);
  if (!line)
    return false;
  const match = ZIZMOR_IGNORE_RE.exec(line);
  if (!match)
    return false;
  const ruleId = String(d.code ?? "").toLowerCase();
  return match[1].split(",").map((s) => s.trim().toLowerCase()).includes(ruleId);
}
var blockOnErrorWhenAllowed = (d, { blockingAllowed }) => semanticFor(blockingAllowed && d.severity === 1 ? "error" : "warning");
var AUXILIARY_LSP_PROFILES = [
  {
    serverId: "opengrep",
    tool: "opengrep",
    // Opengrep is a Semgrep fork and tags LSP diagnostics `source: "Semgrep"`.
    sourceMatch: /opengrep|semgrep/i,
    killSwitchFlag: "no-opengrep",
    enabledByDefault: true,
    // The LSP diagnostic carries severity + rule id but NOT confidence (the
    // CLI's metadata.confidence is stripped). Opengrep's login-free `auto`
    // Community set is uniformly ERROR/LOW-confidence audit-tier, so blocking on
    // it would be a firehose. We honor ERROR→blocking ONLY when the repo
    // supplies its own curated rules (the author's deliberate severity); the
    // auto set is advisory. Either way, findings surface via lens_diagnostics.
    allowBlocking: (cwd) => Boolean(findLocalOpengrepConfig(cwd)),
    semantic: blockOnErrorWhenAllowed,
    defectClass: (d) => classifyDefect(String(d.code ?? ""), "opengrep", d.message ?? ""),
    // Honor the canonical Semgrep suppression the user already knows (#441).
    isSuppressed: isNosemgrepSuppressed
  },
  {
    serverId: "ast-grep",
    tool: "ast-grep",
    // ast-grep tags its LSP diagnostics `source: "ast-grep"`.
    sourceMatch: /ast[-_]?grep/i,
    killSwitchFlag: "no-ast-grep",
    enabledByDefault: true,
    // Matches the in-process ast-grep-napi runner's own `skipTestFiles: true`
    // (#687) — that flag stops applying the moment the ast-grep binary is
    // present, since the napi runner then skips entirely in favor of this
    // LSP surface, which had no test-file gating of its own.
    skipTestFiles: true,
    // The ast-grep LSP runs either the repo's own sgconfig (when present) or
    // pi-lens's shipped baseline sgconfig. In both cases the rule severity is
    // deliberate, so preserve ast-grep's severity semantics: ERROR can block,
    // WARNING/INFO stay advisory.
    allowBlocking: () => true,
    semantic: blockOnErrorWhenAllowed,
    defectClass: (d) => classifyDefect(String(d.code ?? ""), "ast-grep", d.message ?? "")
  },
  {
    serverId: "zizmor",
    tool: "zizmor",
    // zizmor tags its LSP diagnostics `source: "zizmor"`.
    sourceMatch: /zizmor/i,
    killSwitchFlag: "no-zizmor",
    enabledByDefault: true,
    // zizmor's default ("regular") persona is a curated, low-false-positive
    // audit set, but as an always-on advisory we only let it BLOCK when the repo
    // opts in with its own `zizmor.yml` (the author's deliberate severities /
    // ignores). Advisory otherwise — findings still surface via lens_diagnostics.
    // zizmor maps High→ERROR(1), Medium/Low→WARNING(2), Informational→INFO(3).
    allowBlocking: (cwd) => Boolean(findLocalZizmorConfig(cwd)),
    semantic: blockOnErrorWhenAllowed,
    defectClass: (d) => classifyDefect(String(d.code ?? ""), "zizmor", d.message ?? ""),
    // Honor zizmor's own native per-finding suppression (#971) — a documented
    // escape hatch for a workflow-context judgment call the audit itself has no
    // way to make (checkout-only vs. artifact-uploading job; a locally-built
    // tarball install vs. an arbitrary remote package).
    isSuppressed: isZizmorIgnoreSuppressed
  },
  {
    serverId: "typos",
    tool: "typos",
    // typos-lsp tags its LSP diagnostics `source: "typos"`.
    sourceMatch: /typos/i,
    killSwitchFlag: "no-typos",
    enabledByDefault: true,
    // typos is allow-list based (only KNOWN misspellings with a known
    // correction), but as an always-on advisory we only let it BLOCK when the
    // repo opts in with its own `typos.toml`/`_typos.toml`/`.typos.toml` (the
    // team's curated dictionary + chosen severity). Advisory otherwise —
    // findings still surface via lens_diagnostics. Note typos-lsp's default
    // severity is WARNING, so even with a config it stays advisory unless the
    // repo raises `diagnostic-severity` to Error.
    allowBlocking: (cwd) => Boolean(findLocalTyposConfig(cwd)),
    semantic: blockOnErrorWhenAllowed,
    // A misspelling is a documentation/quality defect — not security or
    // correctness. "style" is the closest taxonomy class.
    defectClass: () => "style"
  },
  {
    serverId: "fallow",
    tool: "fallow",
    // fallow-lsp tags its LSP diagnostics `source: "fallow"`.
    sourceMatch: /fallow/i,
    // #4929: opt-in. Off unless `--lens-fallow` / `fallow.enabled=true` is set;
    // it overlaps knip, jscpd and madge, which keep running either way.
    enabledByDefault: false,
    optInFlag: "lens-fallow",
    // Advisory in this cut: no `allowBlocking`, so even an ERROR-severity
    // finding stays a warning. fallow publishes unused-code findings as LSP
    // HINT (severity 4, the editor's greyed-out tag); those stay advisory too.
    semantic: () => "warning",
    defectClass: (d) => {
      const code = String(d.code ?? "");
      if (code.startsWith("unused-"))
        return "unused-value";
      if (/^(security-|tainted-sink|dangerous-html|client-server-leak)/.test(code))
        return "safety";
      return void 0;
    }
  }
];
function isOptInAuxiliaryServerId(serverId) {
  return AUXILIARY_LSP_PROFILES.some((p) => p.serverId === serverId && !p.enabledByDefault);
}
function enabledAuxiliaryLspServerIds(getFlag) {
  if (shouldDegradeAuxiliaryLsp() || isSubagentSession())
    return [];
  return AUXILIARY_LSP_PROFILES.flatMap((p) => isEnabledByConfiguration(p, getFlag) ? [p.serverId] : []);
}
function configDisabledAuxiliaryLspServerIds(getFlag) {
  return new Set(AUXILIARY_LSP_PROFILES.flatMap((p) => p.enabledByDefault && !isEnabledByConfiguration(p, getFlag) ? [p.serverId] : []));
}
function enabledOptInAuxiliaryLspServerIds(getFlag) {
  return new Set(AUXILIARY_LSP_PROFILES.flatMap((p) => !p.enabledByDefault && isEnabledByConfiguration(p, getFlag) ? [p.serverId] : []));
}
function auxiliaryServersNotRun(getFlag) {
  return /* @__PURE__ */ new Set([
    ...configDisabledAuxiliaryLspServerIds(getFlag),
    ...enabledOptInAuxiliaryLspServerIds(getFlag)
  ]);
}
function auxiliaryNotRunSentences(notRunServerIds, switchedOffLabel = "Switched off, not run") {
  const ids = [...notRunServerIds];
  const switchedOff = ids.filter((id) => !isOptInAuxiliaryServerId(id));
  const optIn = ids.filter((id) => isOptInAuxiliaryServerId(id));
  return [
    ...switchedOff.length > 0 ? [`${switchedOffLabel}: ${switchedOff.join(", ")}.`] : [],
    ...optIn.length > 0 ? [`Opt-in, not run by this check: ${optIn.join(", ")}.`] : []
  ];
}
function isEnabledByConfiguration(profile, getFlag) {
  if (!profile.enabledByDefault) {
    return profile.optInFlag !== void 0 && getFlag(profile.optInFlag) === true;
  }
  return !(profile.killSwitchFlag && getFlag(profile.killSwitchFlag) === true);
}
var profileForSourceCache = /* @__PURE__ */ new Map();
function findAuxiliaryProfileForSource(source) {
  if (!source)
    return void 0;
  const cached = profileForSourceCache.get(source);
  if (cached !== void 0 || profileForSourceCache.has(source))
    return cached;
  const found = AUXILIARY_LSP_PROFILES.find((p) => p.sourceMatch.test(source));
  profileForSourceCache.set(source, found);
  return found;
}
function isAuxiliaryDiagnosticSuppressed(d, content) {
  const profile = findAuxiliaryProfileForSource(d.source);
  return Boolean(profile?.isSuppressed?.(d, content));
}
function dropExcludedServers(answer, excludeServerIds) {
  const kept = (serverId) => !excludeServerIds?.has(serverId ?? "");
  return {
    ...answer,
    diagnostics: answer.diagnostics.filter((d) => kept(d.serverId ?? findAuxiliaryProfileForSource(d.source)?.serverId)),
    ...answer.unconfirmedServerIds !== void 0 && {
      unconfirmedServerIds: answer.unconfirmedServerIds.filter(kept)
    },
    ...answer.answeredServerIds !== void 0 && {
      answeredServerIds: answer.answeredServerIds.filter(kept)
    }
  };
}
function applyAuxiliarySuppressions(diagnostics, content, opts) {
  const { filePath, scanRoot } = opts ?? {};
  const ruleIgnores = filePath && scanRoot ? loadRuleIgnorePatterns(scanRoot) : void 0;
  return diagnostics.filter((d) => {
    if (isAuxiliaryDiagnosticSuppressed(d, content))
      return false;
    if (opts?.fileRole === "test") {
      const profile = findAuxiliaryProfileForSource(d.source);
      if (profile?.skipTestFiles)
        return false;
    }
    if (ruleIgnores !== void 0 && findAuxiliaryProfileForSource(d.source)?.tool === "ast-grep" && isRuleIgnoredForPath(filePath, scanRoot, ruleIgnores.get(String(d.code)))) {
      return false;
    }
    return true;
  });
}
function retagAuxiliaryDiagnostics(diagnostics, rawLspDiags, content, ctx) {
  const blockingAllowedByProfile = /* @__PURE__ */ new Map();
  const suppressedIndices = /* @__PURE__ */ new Set();
  for (let i = 0; i < diagnostics.length; i++) {
    const profile = findAuxiliaryProfileForSource(rawLspDiags[i]?.source);
    if (!profile)
      continue;
    if (profile.skipTestFiles && ctx.fileRole === "test") {
      suppressedIndices.add(i);
      continue;
    }
    if (isAuxiliaryDiagnosticSuppressed(rawLspDiags[i], content)) {
      suppressedIndices.add(i);
      continue;
    }
    let blockingAllowed = blockingAllowedByProfile.get(profile);
    if (blockingAllowed === void 0) {
      blockingAllowed = profile.allowBlocking?.(ctx.cwd) ?? false;
      blockingAllowedByProfile.set(profile, blockingAllowed);
    }
    const d = diagnostics[i];
    d.tool = profile.tool;
    d.semantic = profile.semantic(rawLspDiags[i], { blockingAllowed });
    if (d.semantic !== "blocking" && d.severity === "error") {
      d.severity = "warning";
    }
    const defectClass = profile.defectClass?.(rawLspDiags[i]);
    if (defectClass)
      d.defectClass = defectClass;
  }
  return suppressedIndices.size ? diagnostics.filter((_, i) => !suppressedIndices.has(i)) : diagnostics;
}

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
    const stat2 = deps.stat ?? defaultStat;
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
        return { key, seen, stat: await stat2(key) };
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
        landed = await deps.resync(key, content, driftAgeMs, readStamp);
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
import path4 from "node:path";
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
  const ext = path4.extname(filePath).toLowerCase();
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
function groupFilesByPrimaryServer(files2) {
  const byServer = /* @__PURE__ */ new Map();
  for (const filePath of files2) {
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
import path8 from "node:path";

// dist/clients/widget-state.js
import { readFileSync as readFileSync4 } from "node:fs";
import { stat } from "node:fs/promises";

// dist/clients/diagnostic-line-freshness.js
import * as fs3 from "node:fs";

// dist/clients/stale-marker.js
var STALE_LINE_MARKER = "[stale \u2014 re-run to confirm]";

// dist/clients/diagnostic-line-freshness.js
var PAST_EOF_STALE_MARKER = `${STALE_LINE_MARKER} \u2014 line past EOF`;
var MAX_LOGGED_PAST_EOF_LINES = 3;
var MAX_GATE_BYTES = 4 * 1024 * 1024;
var NEWLINE_SCAN_CHUNK_BYTES = 64 * 1024;
var NEWLINE_BYTE = 10;
var MAX_SHARED_CACHE_ENTRIES = 512;
var sharedLineCountCache = new BoundedFifoMap(MAX_SHARED_CACHE_ENTRIES);
function rememberInSharedCache(cache, filePath, entry) {
  cache.set(filePath, entry);
}
function countNewlinesChunked(filePath, sizeBytes) {
  const fd = fs3.openSync(filePath, "r");
  try {
    const buffer = Buffer.allocUnsafe(Math.min(NEWLINE_SCAN_CHUNK_BYTES, sizeBytes) || 1);
    let newlineCount = 0;
    let position = 0;
    while (position < sizeBytes) {
      const bytesRead = fs3.readSync(fd, buffer, 0, buffer.length, position);
      if (bytesRead <= 0)
        break;
      for (let i = 0; i < bytesRead; i++) {
        if (buffer[i] === NEWLINE_BYTE)
          newlineCount++;
      }
      position += bytesRead;
    }
    return newlineCount;
  } finally {
    fs3.closeSync(fd);
  }
}
function getCachedLineCount(filePath, cache = sharedLineCountCache) {
  let stat2;
  try {
    stat2 = fs3.statSync(filePath);
  } catch {
    return void 0;
  }
  if (stat2.size === 0)
    return void 0;
  const cached = cache.get(filePath);
  if (cached && cached.mtimeMs === stat2.mtimeMs && cached.size === stat2.size) {
    return cached.lineCount;
  }
  if (stat2.size > MAX_GATE_BYTES)
    return void 0;
  let newlineCount;
  try {
    newlineCount = countNewlinesChunked(filePath, stat2.size);
  } catch {
    return void 0;
  }
  const lineCount = newlineCount + 1;
  rememberInSharedCache(cache, filePath, {
    mtimeMs: stat2.mtimeMs,
    size: stat2.size,
    lineCount
  });
  return lineCount;
}
function demotePastEofDiagnostics(args) {
  const { diagnostics } = args;
  if (diagnostics.length === 0) {
    return { diagnostics: [], demotedCount: 0 };
  }
  const lineCount = getCachedLineCount(args.filePath, args.lineCountCache ?? sharedLineCountCache);
  if (lineCount === void 0) {
    return { diagnostics: [...diagnostics], demotedCount: 0 };
  }
  const risingEdgeLines = [];
  const out = diagnostics.map((d) => {
    if (d.stale && d.staleReason !== void 0 && d.staleReason !== "past-eof")
      return d;
    const isPastEof = typeof d.line === "number" && d.line > lineCount;
    if (isPastEof === !!d.stale)
      return d;
    if (isPastEof)
      risingEdgeLines.push(d.line);
    return {
      ...d,
      stale: isPastEof,
      staleReason: isPastEof ? "past-eof" : void 0
    };
  });
  if (risingEdgeLines.length === 0) {
    return { diagnostics: out, demotedCount: 0 };
  }
  let sizeBytes;
  try {
    sizeBytes = fs3.statSync(args.filePath).size;
  } catch {
    sizeBytes = 0;
  }
  logLatency({
    type: "phase",
    phase: "diagnostic_past_eof",
    filePath: args.cwd,
    durationMs: 0,
    metadata: {
      store: args.store,
      file: toProjectRelativePath(args.filePath, args.cwd),
      sizeBytes,
      actualLineCount: lineCount,
      demotedCount: risingEdgeLines.length,
      sampleCitedLines: risingEdgeLines.slice(0, MAX_LOGGED_PAST_EOF_LINES)
    }
  });
  if (args.resync) {
    try {
      args.resync(args.filePath);
    } catch {
    }
  }
  return { diagnostics: out, demotedCount: risingEdgeLines.length };
}
function resyncDocumentOnPastEof(filePath) {
  void (async () => {
    try {
      const [{ getOwnedLspService: getOwnedLspService2 }, content] = await Promise.all([
        import("./chunk-EVQSPW6T.js"),
        fs3.promises.readFile(filePath, "utf-8")
      ]);
      await getOwnedLspService2().openFile(filePath, content, { preserveDiagnostics: false });
    } catch {
    }
  })();
}

// dist/clients/deps/pi-tui.js
import { Text, truncateToWidth, visibleWidth } from "@earendil-works/pi-tui";

// dist/clients/write-ordering-guard.js
function writeOrderToken(turnIndex, writeIndex) {
  return turnIndex === void 0 || writeIndex === void 0 ? void 0 : turnIndex * 2 ** 32 + writeIndex;
}
var WriteOrderingGuard = class {
  lastSeen = /* @__PURE__ */ new Map();
  /**
   * Returns `true` if a write with `token` for `key` should proceed, and
   * `false` if it's superseded (a write with a higher token for the same
   * key was already recorded) and should be dropped.
   *
   * On `true` with a defined `token`, records it as the new last-seen value
   * for `key` — including on a tie (a write whose token matches the last
   * recorded one is not superseded, and re-recording the same token is a
   * no-op either way). The very first write for a key always proceeds
   * (nothing to compare against yet).
   */
  shouldWrite(key, token) {
    if (token === void 0)
      return true;
    const last = this.lastSeen.get(key);
    if (last !== void 0 && token < last)
      return false;
    this.lastSeen.set(key, token);
    return true;
  }
  /** Allocate the next ordered position for a writer admitted without a token. */
  nextToken(key) {
    const last = this.lastSeen.get(key);
    const next = (last ?? 0) + 1;
    this.lastSeen.set(key, next);
    return next;
  }
  /** Drop tracked ordering state for `key` (e.g. on cache eviction). */
  delete(key) {
    this.lastSeen.delete(key);
  }
  /** Drop all tracked ordering state. */
  clear() {
    this.lastSeen.clear();
  }
};

// dist/clients/inline-blocker-fields.js
import { isAbsolute, resolve as resolve2 } from "node:path";
function inlineBlockerSourceOf(diagnostic) {
  return diagnostic.tool?.trim() || "unknown";
}
function inlineBlockerSources(blockers) {
  return [...new Set(blockers.map(inlineBlockerSourceOf))];
}
function inlineBlockerLines(blockers, filePath) {
  return inlineBlockerPlaces(blockers, filePath).map((place) => place.line);
}
function isCrossFileBlocker(d, filePath, root) {
  if (!d.filePath)
    return false;
  const cited = root !== void 0 && !isAbsolute(d.filePath) ? resolve2(root, d.filePath) : d.filePath;
  return normalizeEphemeralMapKey(cited) !== normalizeEphemeralMapKey(filePath);
}
function inlineBlockerPlacement(blockers, filePath) {
  const places = [];
  let movedLine = 0;
  for (const d of blockers) {
    if (isCrossFileBlocker(d, filePath))
      continue;
    if (typeof d.line !== "number")
      continue;
    if (d.positionStale) {
      movedLine += 1;
      continue;
    }
    places.push({
      line: d.line,
      rule: d.rule?.trim() || inlineBlockerSourceOf(d)
    });
  }
  return {
    places,
    unplaced: {
      movedLine,
      noLineInThisFile: blockers.length - places.length - movedLine
    }
  };
}
function inlineBlockerPlaces(blockers, filePath) {
  return inlineBlockerPlacement(blockers, filePath).places;
}

// dist/clients/diagnostic-dispositions.js
import * as fs4 from "node:fs";
import * as path6 from "node:path";

// dist/clients/disposition-logger.js
import * as path5 from "node:path";
var DISPOSITION_LOG_DIR = getGlobalPiLensLogDir();
var DISPOSITION_LOG_FILE = path5.join(DISPOSITION_LOG_DIR, "dispositions.log");
var DISPOSITION_LOG_BACKUP_FILE = path5.join(DISPOSITION_LOG_DIR, "dispositions.log.1");
var MAX_LOG_BYTES = Math.max(128 * 1024, getLogLimit("dispositionMaxBytes"));
var writer = createNdjsonLogger({
  filePath: DISPOSITION_LOG_FILE,
  maxBytes: MAX_LOG_BYTES,
  backupPath: DISPOSITION_LOG_BACKUP_FILE
});

// dist/clients/disposition-publish.js
var liveEmitter = createLiveBusEmitter();
var publisher = createBusPublisher(liveEmitter, {
  module: "disposition-publish"
});

// dist/clients/diagnostic-dispositions.js
var deferredByCwd = /* @__PURE__ */ new Map();
var widgetDispositionReconciler = null;
function registerWidgetDispositionReconciler(reconciler) {
  widgetDispositionReconciler = reconciler;
}
function deferredAnchorsFor(cwd) {
  return deferredByCwd.get(normalizeMapKey(cwd));
}
function hasDeferredThisSession(cwd) {
  return deferredByCwd.has(normalizeMapKey(cwd));
}
function nothingToApply(dispositions, cwd) {
  return !dispositions && !hasDeferredThisSession(cwd);
}
var normalizeMessage2 = normalizeMessage;
function strictAnchorSpan(content, line) {
  if (content === void 0 || line === void 0)
    return void 0;
  const lines = content.split(/\r?\n/);
  if (line < 1 || line > lines.length)
    return void 0;
  return lineContentHash(lines[line - 1] ?? "");
}
function strictAnchorSpansIn(content) {
  const spans = /* @__PURE__ */ new Set();
  for (const line of content.split(/\r?\n/))
    spans.add(lineContentHash(line));
  return spans;
}
function computeStrictAnchor(args) {
  return stableFindingId("dd:", {
    cwd: args.cwd,
    filePath: args.filePath,
    parts: [
      args.tool ?? "",
      args.rule ?? "",
      normalizeMessage2(args.message),
      // An absent/out-of-range line hashes the empty string, exactly as the
      // pre-#3183 `lines[args.line - 1] ?? ""` fallback did: stable, but less
      // resistant to a same-file/rule/message collision (see
      // `DispositionAnchorArgs.content`).
      strictAnchorSpan(args.content, args.line) ?? lineContentHash("")
    ]
  });
}
function computeWeakAnchor(args) {
  return stableFindingId("ddw:", {
    cwd: args.cwd,
    filePath: args.filePath,
    parts: [args.tool ?? "", args.rule ?? "", normalizeMessage2(args.message)]
  });
}
function anchorsForDiagnostic(cwd, filePath, diagnostic, content) {
  const args = {
    cwd,
    filePath,
    tool: diagnostic.tool,
    rule: diagnostic.rule,
    message: diagnostic.message,
    line: diagnostic.line,
    content
  };
  return { strict: computeStrictAnchor(args), weak: computeWeakAnchor(args) };
}
function statePath(cwd) {
  return path6.join(getProjectDataDir(cwd), "cache", "diagnostic-dispositions.json");
}
var stateCache = null;
var dispositionStatSync = fs4.statSync;
function hasAnyDispositionMarks(cwd) {
  return Boolean(readState(cwd).dispositions) || hasDeferredThisSession(cwd);
}
function hasStrictDispositionMarks(cwd) {
  const dispositions = readState(cwd).dispositions;
  if (!dispositions)
    return false;
  for (const key of Object.keys(dispositions)) {
    if (dispositions[key]?.disposition === "false-positive")
      return true;
  }
  return false;
}
var multiFileReadFileSync = fs4.readFileSync;
function readState(cwd) {
  const p = statePath(cwd);
  let stat2;
  try {
    stat2 = dispositionStatSync(p);
  } catch (err) {
    const faulted = err.code !== "ENOENT";
    if (stateCache && stateCache.path === p && stateCache.missing && stateCache.fault !== null === faulted) {
      return servedFromCache(stateCache, p);
    }
    const empty = {};
    const fault2 = faulted ? { kind: "unreadable", cause: err } : null;
    if (fault2)
      recordDurableStoreFault(p, fault2.kind, fault2.cause);
    stateCache = {
      path: p,
      missing: true,
      mtimeMs: -1,
      ctimeMs: -1,
      size: -1,
      state: empty,
      fault: fault2
    };
    return empty;
  }
  if (stateCache && stateCache.path === p && !stateCache.missing && stateCache.mtimeMs === stat2.mtimeMs && stateCache.ctimeMs === stat2.ctimeMs && stateCache.size === stat2.size) {
    return servedFromCache(stateCache, p);
  }
  let fault = null;
  const state2 = readDurableStore(p, STATE_SHAPE, (err) => {
    fault = { kind: err.fault, cause: err.cause };
  });
  stateCache = {
    path: p,
    missing: false,
    mtimeMs: stat2.mtimeMs,
    ctimeMs: stat2.ctimeMs,
    size: stat2.size,
    state: state2,
    fault
  };
  return state2;
}
function servedFromCache(entry, p) {
  if (entry.fault) {
    recordDurableStoreFault(p, entry.fault.kind, entry.fault.cause);
  }
  return entry.state;
}
var STATE_SHAPE = jsonObjectStore(["dispositions"]);
function getDisposition(cwd, anchor) {
  return readState(cwd).dispositions?.[anchor];
}
function resetDeferredDispositions() {
  deferredByCwd.clear();
}
function aliasSpellings(candidate) {
  const spellings = [];
  if (messageIsCutWhenDisplayed(candidate.message)) {
    spellings.push(displayedMessage(candidate.message));
  }
  if (candidate.semantic !== "blocking")
    return spellings;
  for (const spelling of [candidate.message, ...spellings]) {
    const bare = messageWithoutRulePrefix(spelling, candidate.rule);
    if (bare !== void 0)
      spellings.push(bare);
  }
  return spellings;
}
function messageAliases(candidates) {
  const spelled = /* @__PURE__ */ new Map();
  const owners = /* @__PURE__ */ new Map();
  const keyOf = (identity, message) => [identity.tool ?? "", identity.rule ?? "", normalizeMessage2(message)].join("\0");
  const ownerOf = (candidate) => keyOf(candidate.finding ?? candidate, candidate.message);
  for (const candidate of candidates) {
    const spellings = aliasSpellings(candidate);
    if (spellings.length === 0)
      continue;
    spelled.set(candidate, spellings);
    const owner = ownerOf(candidate);
    for (const spelling of spellings) {
      const key = keyOf(candidate, spelling);
      const known = owners.get(key);
      if (known === void 0)
        owners.set(key, /* @__PURE__ */ new Set([owner]));
      else
        known.add(owner);
    }
  }
  if (spelled.size === 0)
    return /* @__PURE__ */ new Map();
  for (const candidate of candidates) {
    owners.get(keyOf(candidate, candidate.message))?.add(ownerOf(candidate));
  }
  const aliases = /* @__PURE__ */ new Map();
  for (const [candidate, spellings] of spelled) {
    const kept = [];
    for (const spelling of spellings) {
      if ((owners.get(keyOf(candidate, spelling))?.size ?? 0) === 1) {
        kept.push(spelling);
      }
    }
    if (kept.length > 0)
      aliases.set(candidate, kept);
  }
  return aliases;
}
function applyDispositions(diagnostics, cwd, filePath, content) {
  if (!diagnostics.length)
    return diagnostics;
  const dispositions = readState(cwd).dispositions;
  if (nothingToApply(dispositions, cwd))
    return diagnostics;
  const deferred = deferredAnchorsFor(cwd);
  const aliases = messageAliases(diagnostics);
  return diagnostics.filter((d) => {
    const isBlocking2 = d.semantic === "blocking";
    const messages = [d.message, ...aliases.get(d) ?? []];
    for (const message of messages) {
      const { strict, weak } = anchorsForDiagnostic(cwd, filePath, message === d.message ? d : { ...d, message }, content);
      if (!isBlocking2 && deferred?.has(weak))
        return false;
      if (dispositions?.[strict]?.disposition === "false-positive") {
        return false;
      }
      if (!isBlocking2 && dispositions?.[weak]?.disposition === "suppress") {
        return false;
      }
    }
    return true;
  });
}
function applyWeakDispositions(diagnostics, cwd, filePath) {
  if (!diagnostics.length)
    return diagnostics;
  const dispositions = readState(cwd).dispositions;
  if (nothingToApply(dispositions, cwd))
    return diagnostics;
  const deferred = deferredAnchorsFor(cwd);
  return diagnostics.filter((d) => {
    if (d.semantic === "blocking")
      return true;
    const weak = computeWeakAnchor({
      cwd,
      filePath,
      tool: d.tool,
      rule: d.rule,
      message: d.message,
      line: d.line
    });
    if (deferred?.has(weak))
      return false;
    if (dispositions?.[weak]?.disposition === "suppress")
      return false;
    return true;
  });
}
function applyDispositionsMultiFile(diagnostics, cwd, filePathOf) {
  return filterPerFileGroup(diagnostics, cwd, filePathOf, (group, filePath) => {
    let content = "";
    try {
      content = multiFileReadFileSync(filePath, "utf-8");
    } catch {
    }
    return applyDispositions(group, cwd, filePath, content);
  });
}
function applyWeakDispositionsMultiFile(diagnostics, cwd, filePathOf) {
  return filterPerFileGroup(diagnostics, cwd, filePathOf, (group, filePath) => applyWeakDispositions(group, cwd, filePath));
}
function trustedCitedOwnerContent(anchor, cwd, read) {
  if (!isWithinIdentity(anchor, cwd))
    return void 0;
  return read();
}
function cachedAnchorMarks(input) {
  const { anchor, cwd, rows, cited, strictAnchors } = input;
  if (!cited && !strictAnchors)
    return { marks: "weak-only" };
  let stat2;
  try {
    stat2 = fs4.statSync(anchor);
  } catch {
    return cited ? { marks: "refused" } : { marks: "weak-only" };
  }
  let content;
  if (cited) {
    content = trustedCitedOwnerContent(anchor, cwd, () => input.readContent(anchor, stat2));
    if (content === void 0)
      return { marks: "refused" };
  }
  if (!strictAnchors)
    return { marks: "weak-only" };
  const referenceMs = rows.reduce((latest, row) => Math.max(latest, row.observedAt ?? 0), 0);
  if (referenceMs > 0 && freshnessFromMtime({ mtimeMs: stat2.mtimeMs, referenceMs }).verdict === "stale") {
    return { marks: "weak-only" };
  }
  content ??= input.readContent(anchor, stat2);
  if (content === void 0) {
    return { marks: "weak-only" };
  }
  return { marks: "strict", content };
}
function filterPerFileGroup(diagnostics, cwd, filePathOf, applyGroup) {
  if (!diagnostics.length)
    return diagnostics;
  const dispositions = readState(cwd).dispositions;
  if (nothingToApply(dispositions, cwd))
    return diagnostics;
  const groups = /* @__PURE__ */ new Map();
  for (const d of diagnostics) {
    const filePath = filePathOf(d);
    const group = groups.get(filePath);
    if (group)
      group.push(d);
    else
      groups.set(filePath, [d]);
  }
  const kept = /* @__PURE__ */ new Set();
  for (const [filePath, group] of groups) {
    for (const d of applyGroup(group, filePath)) {
      kept.add(d);
    }
  }
  return diagnostics.filter((d) => kept.has(d));
}

// dist/clients/dispatch/pending-runner-findings.js
var pending = [];
function settledSnapshot(entry) {
  return {
    filePath: entry.filePath,
    cwd: entry.cwd,
    projectRoot: entry.projectRoot,
    runnerId: entry.runnerId,
    markedAtMs: entry.markedAtMs,
    writeIndex: entry.writeIndex,
    // #3758/#3813: carry the producer's handle so a requeued snapshot keeps
    // the scope that owned it, and the gate's peek can fence with it.
    session: entry.session,
    sessionId: entry.sessionId,
    carriedFromTurnKey: entry.carriedFromTurnKey,
    deliveryReplay: entry.deliveryReplay,
    result: entry.result
  };
}
var MAX_PENDING_RUNNER_FINDINGS = 50;
function ownedByLiveSession(entry, site) {
  if (entry.session === void 0)
    return true;
  return entry.session.guardedWrite(`${site}:${entry.runnerId}:${entry.filePath}`, () => true) !== void 0;
}
function deferRunnerFindings(entry) {
  const { session, sessionId, ...owned } = entry;
  if (session !== void 0 && session.guardedWrite(`${entry.runnerId}:${entry.filePath}`, () => true) === void 0) {
    void entry.promise.catch(() => void 0);
    return;
  }
  const tracked = {
    ...owned,
    session,
    sessionId,
    settled: false
  };
  void tracked.promise.then((result) => {
    tracked.result = result;
    tracked.settled = true;
  }, (error) => {
    tracked.result = {
      status: "failed",
      diagnostics: [],
      semantic: "warning",
      failureKind: "exception",
      failureMessage: String(error).slice(0, 200)
    };
    tracked.settled = true;
  });
  track(tracked);
}
function requeueRunnerFindings(entry) {
  const { result, ...owned } = entry;
  track({
    ...owned,
    session: entry.session,
    sessionId: entry.sessionId,
    promise: Promise.resolve(result),
    settled: true,
    result
  });
}
function track(tracked) {
  pending.push(tracked);
  if (pending.length > MAX_PENDING_RUNNER_FINDINGS) {
    const evicted = pending.shift();
    if (evicted) {
      incrementDegradationCount({
        kind: "runner-findings-evicted",
        subject: `${evicted.runnerId}:${evicted.filePath}`,
        reason: `pending runner cap ${MAX_PENDING_RUNNER_FINDINGS}`
      });
    }
  }
}
async function drainPendingRunnerFindings(maxWaitMs = 2e3, currentSession, currentSessionId, turnKey) {
  if (pending.length === 0)
    return [];
  const current = pending.splice(0, pending.length);
  const results = [];
  if (maxWaitMs === 0)
    await Promise.resolve();
  if (maxWaitMs > 0 && current.some((entry) => !entry.settled)) {
    await new Promise((resolve3) => {
      const timer = setTimeout(resolve3, maxWaitMs);
      timer.unref?.();
    });
  }
  for (const entry of current) {
    if (!ownedByLiveSession(entry, "turn-end"))
      continue;
    if (currentSessionId !== void 0 && entry.sessionId !== void 0 && entry.sessionId !== currentSessionId) {
      pending.push(entry);
      continue;
    }
    if (currentSession !== void 0 && entry.session !== void 0 && entry.session.generation !== currentSession.generation) {
      pending.push(entry);
      continue;
    }
    if (entry.settled && entry.result) {
      results.push(settledSnapshot(entry));
    } else {
      if (turnKey !== void 0 && entry.carriedFromTurnKey === void 0)
        entry.carriedFromTurnKey = turnKey;
      pending.push(entry);
    }
  }
  return results;
}
function isRunnerRecheckQueued(filePath, runnerId) {
  return pending.some((entry) => !entry.settled && entry.runnerId === runnerId && pathsEqual(entry.filePath, filePath));
}
function dropStaleRunnerFindings(entry) {
  if (!entry.result)
    return;
  incrementDegradationCount({
    kind: "runner-findings-stale",
    subject: `${entry.runnerId}:${entry.filePath}`,
    reason: "completed result was older than the latest file edit"
  });
}
function resetPendingRunnerFindings() {
  pending.length = 0;
}
function pendingRunnerFindingsSize() {
  return pending.length;
}

// dist/clients/session-state-store.js
import { promises as fs5 } from "node:fs";
import * as path7 from "node:path";
function sessionsDir(cwd) {
  return path7.join(getProjectDataDir(cwd), "sessions");
}
function sessionStateFileName(sessionId) {
  return `${sessionId.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 200)}.json`;
}
async function dropStaleFiles(widget, savedAt) {
  const checked = await Promise.all(widget.files.map(async (file) => {
    try {
      const st = await fs5.stat(file.filePath);
      return freshnessFromMtime({
        mtimeMs: st.mtimeMs,
        referenceMs: savedAt,
        toleranceMs: 1
      }).verdict === "fresh" ? file : void 0;
    } catch {
      return void 0;
    }
  }));
  return {
    ...widget,
    files: checked.filter((f) => f !== void 0)
  };
}

// dist/clients/diagnostics-publish.js
var BUS_DIAGNOSTICS_EVENT = "pilens:diagnostics";
var BUS_DIAGNOSTICS_VERSION = 1;
var MAX_DIAGNOSTICS_PER_FILE_EVENT = 12;
var liveEmitter2 = createLiveBusEmitter();
var publisher2 = createBusPublisher(liveEmitter2, {
  module: "diagnostics-publish"
});
var seqCounter = 0;
var reportedDirtyPaths = /* @__PURE__ */ new Set();
function capDiagnostics(diagnostics) {
  if (diagnostics.length <= MAX_DIAGNOSTICS_PER_FILE_EVENT) {
    return { capped: diagnostics, truncated: false };
  }
  const errors = diagnostics.filter((d) => d.severity === "error");
  const rest = diagnostics.filter((d) => d.severity !== "error");
  if (errors.length >= MAX_DIAGNOSTICS_PER_FILE_EVENT) {
    return {
      capped: errors.slice(0, MAX_DIAGNOSTICS_PER_FILE_EVENT),
      truncated: true
    };
  }
  return {
    capped: [
      ...errors,
      ...rest.slice(0, MAX_DIAGNOSTICS_PER_FILE_EVENT - errors.length)
    ],
    truncated: true
  };
}
function publishDiagnostics(args) {
  if (args.origin === "bus")
    return;
  if (args.files.length === 0)
    return;
  publisher2.publish({
    event: BUS_DIAGNOSTICS_EVENT,
    enabled: isBusPublishEnabled(),
    cwd: args.cwd,
    build: (cwd) => {
      const fileEntries = args.files.map((f) => {
        const normPath = normalizeFilePath(f.path);
        const { capped, truncated } = capDiagnostics(f.diagnostics);
        if (capped.length > 0) {
          reportedDirtyPaths.add(normPath);
        } else {
          reportedDirtyPaths.delete(normPath);
        }
        const entry = {
          path: normPath,
          diagnostics: capped
        };
        if (truncated)
          entry.truncated = true;
        return entry;
      });
      seqCounter += 1;
      return {
        v: BUS_DIAGNOSTICS_VERSION,
        source: "pi-lens",
        cwd,
        seq: seqCounter,
        ts: Date.now(),
        files: fileEntries
      };
    },
    emittedFields: (payload) => ({
      fileCount: payload.files.length,
      seq: payload.seq
    }),
    dbg: args.dbg
  });
}
function wasPreviouslyReportedDirty(path13) {
  return reportedDirtyPaths.has(normalizeFilePath(path13));
}

// dist/clients/widget-state.js
function fileMapKey(filePath) {
  return normalizeEphemeralMapKey(filePath);
}
function isBlocking(d) {
  if (d.disposition)
    return false;
  if (d.stale)
    return false;
  if (d.semantic === "blocking")
    return true;
  if (d.semantic == null && d.severity === "error")
    return true;
  return false;
}
function classifyDeferredCoverage(reason) {
  if (reason === IN_FLIGHT_REASON)
    return "in-flight";
  if (reason.includes("deferred") && reason.endsWith("(diagnostics are incomplete)"))
    return "deferred-servers";
  return void 0;
}
var files = /* @__PURE__ */ new Map();
var sessionLanguages = [];
var requestRenderFn = null;
var widgetChangeFn = null;
var diagnosticsWriteGuard = new WriteOrderingGuard();
var runnerWriteGuard = new WriteOrderingGuard();
var MAX_STORED_DIAGNOSTICS_PER_FILE = 12;
var MAX_RETAINED_SUPPRESSED_PER_FILE = 12;
var MAX_INACTIVE_FILE_RECORDS = 1024;
var ACTIVE_FILE_IDLE_MS = 30 * 6e4;
var MAX_LSP_SERVER_RECORDS = 128;
var lspServers = new BoundedFifoMap(MAX_LSP_SERVER_RECORDS);
var nextInactivePruneSize = MAX_INACTIVE_FILE_RECORDS + 1;
function pruneInactiveFileRecords(now = Date.now()) {
  if (files.size <= MAX_INACTIVE_FILE_RECORDS)
    return;
  const victims = [...files.entries()].filter(([, rec]) => now - rec.touchedAt > ACTIVE_FILE_IDLE_MS && !hasLiveDiagnostic(rec)).sort(([, a], [, b]) => a.touchedAt - b.touchedAt);
  for (const [key] of victims) {
    if (files.size <= MAX_INACTIVE_FILE_RECORDS)
      break;
    files.delete(key);
  }
}
function maybePruneInactiveFileRecords() {
  if (files.size < nextInactivePruneSize)
    return;
  pruneInactiveFileRecords();
  nextInactivePruneSize = Number.POSITIVE_INFINITY;
}
function reconcileWidgetDisposition(cwd, target, _disposition, content) {
  const current = getFileDiagnostics(target.filePath);
  if (!current) {
    recordDegradationOnce({
      kind: "widget-disposition-reconcile-fallback",
      subject: target.filePath,
      reason: "the marked finding's widget record is absent"
    });
    return;
  }
  let source = content ?? target.content;
  if (source === void 0) {
    try {
      source = readFileSync4(target.filePath, "utf8");
    } catch {
      recordDegradationOnce({
        kind: "widget-disposition-reconcile-fallback",
        subject: target.filePath,
        reason: "the disposition anchor content could not be read"
      });
      source = "";
    }
  }
  const groups = /* @__PURE__ */ new Map();
  for (const diagnostic of current) {
    const anchor = diagnostic.citedFile ?? target.filePath;
    const group = groups.get(anchor);
    if (group)
      group.push(diagnostic);
    else
      groups.set(anchor, [diagnostic]);
  }
  const citedMarks = /* @__PURE__ */ new Map();
  const citedAnchorMarks = (anchor, group) => {
    const hit = citedMarks.get(anchor);
    if (hit)
      return hit;
    const decision = cachedAnchorMarks({
      cwd,
      anchor,
      rows: group,
      cited: true,
      strictAnchors: true,
      // Best-effort like `applyDispositionsMultiFile`'s read, and through
      // this module's own reader so an anchor whose bytes cannot be had
      // still leaves its bounded `widget-mark-anchor-unreadable` record.
      readContent: (filePath) => readContentOrUndefined(filePath)
    });
    citedMarks.set(anchor, decision);
    return decision;
  };
  const active = /* @__PURE__ */ new Set();
  for (const [anchor, group] of groups) {
    if (anchor === target.filePath) {
      for (const d of applyDispositions(group, cwd, anchor, source)) {
        active.add(d);
      }
      continue;
    }
    const decision = citedAnchorMarks(anchor, group);
    const anchorContent = decision.marks === "strict" ? decision.content : "";
    for (const d of applyDispositions(group, cwd, anchor, anchorContent)) {
      active.add(d);
    }
  }
  const normalized = current.flatMap((diagnostic) => {
    const anchor = diagnostic.citedFile ?? target.filePath;
    const decision = anchor === target.filePath ? void 0 : citedMarks.get(anchor);
    const refused = decision?.marks === "refused";
    const anchorContent = decision === void 0 ? source : decision.marks === "strict" ? decision.content : "";
    const { strict, weak } = anchorsForDiagnostic(cwd, anchor, diagnostic, anchorContent);
    const entry = refused ? void 0 : getDisposition(cwd, strict) ?? getDisposition(cwd, weak);
    if (!active.has(diagnostic) && (entry?.disposition === "false-positive" || entry?.disposition === "suppress")) {
      const { anchorSpan: _previousSpan, ...base } = diagnostic;
      const span = entry.disposition === "false-positive" ? strictAnchorSpan(anchorContent, diagnostic.line) : void 0;
      return [
        {
          ...base,
          disposition: entry.disposition,
          flagged: false,
          ...span === void 0 ? {} : { anchorSpan: span }
        }
      ];
    }
    if (diagnostic.suppressedRetained)
      return [];
    const {
      disposition: _disposition2,
      flagged: _flagged,
      // #3183: a row that is no longer disposition-tagged has no mark to
      // anchor, so its span goes with the tag — leaving it would exempt a LIVE
      // row from the sweep's mtime gate.
      anchorSpan: _anchorSpan,
      ...baseDiagnostic
    } = diagnostic;
    return entry?.disposition === "flagged" ? [{ ...baseDiagnostic, flagged: true }] : [baseDiagnostic];
  });
  const rec = getOrCreate(target.filePath);
  const writeIndex = admitWidgetDiagnosticsWrite(target.filePath);
  if (!diagnosticsWriteGuard.shouldWrite(fileMapKey(target.filePath), writeIndex))
    return;
  commitDiagnostics(rec, target.filePath, normalized, Date.now(), fileMapKey(target.filePath), { retainSuppressed: false, keepUnfinished: true });
}
function admitWidgetDiagnosticsWrite(filePath, writeIndex) {
  const key = fileMapKey(filePath);
  const token = writeIndex ?? diagnosticsWriteGuard.nextToken(key);
  diagnosticsWriteGuard.shouldWrite(key, token);
  runnerWriteGuard.shouldWrite(key, token);
  return token;
}
registerWidgetDispositionReconciler((cwd, target, disposition) => reconcileWidgetDisposition(cwd, target, disposition, target.content));
var renderedDependencyDriftFiles = /* @__PURE__ */ new Set();
function clearWidgetState() {
  files.clear();
  renderedDependencyDriftFiles.clear();
  lspServers.clear();
  sessionLanguages = [];
  requestRenderFn = null;
  resetClearHide();
  diagnosticsWriteGuard.clear();
  runnerWriteGuard.clear();
  nextInactivePruneSize = MAX_INACTIVE_FILE_RECORDS + 1;
  requestRender();
}
var WIDGET_STATE_VERSION = 3;
function exportWidgetState() {
  return {
    version: WIDGET_STATE_VERSION,
    sessionLanguages: [...sessionLanguages],
    files: [...files.values()].map((rec) => ({
      filePath: rec.filePath,
      runners: [...rec.runners.entries()],
      formatters: [...rec.formatters.entries()],
      diagnostics: rec.diagnostics,
      allDiagnostics: rec.allDiagnostics,
      diagnosticCounts: rec.diagnosticCounts,
      hasFinalDiagnosticsSnapshot: rec.hasFinalDiagnosticsSnapshot,
      ...rec.uncheckedReason !== void 0 && {
        uncheckedReason: rec.uncheckedReason
      },
      ...rec.uncheckedInapplicable && { uncheckedInapplicable: true },
      ...rec.deferredCoverageOwed !== void 0 && {
        deferredCoverageOwed: rec.deferredCoverageOwed
      },
      touchedAt: rec.touchedAt
    }))
  };
}
function migrateEntryStamps(entries, recordTouchedAt) {
  return (entries ?? []).map((d) => {
    const { stale: _stale, staleDeliveryCount: _staleDeliveryCount, footerRetired: _footerRetired, staleReason: _staleReason, ...rest } = d;
    return rest.observedAt == null ? { ...rest, observedAt: recordTouchedAt } : rest;
  });
}
function savedWithoutProofOfCheck(f) {
  return (f.formatters ?? []).length > 0 && typeof f.uncheckedReason !== "string" && !(f.runners ?? []).some(([, run]) => hasUsableResult(run)) && (f.allDiagnostics ?? []).length === 0;
}
function importWidgetState(state2) {
  if (!state2 || typeof state2.version !== "number" || state2.version < 1 || state2.version > WIDGET_STATE_VERSION) {
    return false;
  }
  files.clear();
  diagnosticsWriteGuard.clear();
  runnerWriteGuard.clear();
  for (const f of state2.files ?? []) {
    const recordTouchedAt = f.touchedAt ?? Date.now();
    const importedOwed = typeof f.uncheckedReason === "string" ? f.deferredCoverageOwed ?? classifyDeferredCoverage(f.uncheckedReason) : void 0;
    const migratedAllDiagnostics = migrateEntryStamps(f.allDiagnostics, recordTouchedAt);
    files.set(fileMapKey(f.filePath), {
      filePath: f.filePath,
      runners: new Map(f.runners ?? []),
      // Failure entries do NOT survive a session restore (#1348 review):
      // a fmt-failed marker is live advice about THIS session's last
      // attempt; rehydrating one from a snapshot shows a stale failure the
      // current session never observed (and same-mtime fixes would never
      // clear it). Successes rehydrate as before.
      formatters: new Map((f.formatters ?? []).filter(([, outcome]) => outcome?.success !== false)),
      diagnostics: migrateEntryStamps(f.diagnostics, recordTouchedAt),
      allDiagnostics: migratedAllDiagnostics,
      diagnosticCounts: countDiagnostics(migratedAllDiagnostics),
      hasFinalDiagnosticsSnapshot: (f.hasFinalDiagnosticsSnapshot ?? false) && !savedWithoutProofOfCheck(f),
      ...typeof f.uncheckedReason === "string" && {
        uncheckedReason: f.uncheckedReason,
        ...f.uncheckedInapplicable === true && {
          uncheckedInapplicable: true
        },
        ...importedOwed !== void 0 && {
          deferredCoverageOwed: importedOwed
        }
      },
      touchedAt: recordTouchedAt
    });
  }
  pruneInactiveFileRecords();
  sessionLanguages = state2.sessionLanguages ?? [];
  requestRender();
  return true;
}
var widgetStore = defineSessionStore({
  name: "widget",
  policy: {
    startup: "adopt",
    new: "reset",
    resume: "adopt",
    fork: "none",
    reload: "none"
  },
  snapshot: () => exportWidgetState(),
  restore: async (_scope, payload, ctx) => {
    clearWidgetState();
    const state2 = payload;
    if (!state2?.files)
      return { itemsIn: 0, itemsKept: 0 };
    const fresh = await dropStaleFiles(state2, ctx.savedAt);
    if (!_scope.isLive())
      return { itemsIn: state2.files.length, itemsKept: 0 };
    importWidgetState(fresh);
    const files2 = getFileDiagnosticSummaries().map((f) => ({
      filePath: f.filePath,
      diagnostics: f.diagnostics.flatMap((d) => {
        const tier = classifyDiagnosticTier(d);
        if (d.stale === true || tier === void 0)
          return [];
        return [
          {
            severity: tier === "advisory" ? d.severity === "info" ? "info" : "hint" : tier,
            message: d.message,
            tool: d.tool ?? "unknown",
            ...d.rule !== void 0 && { ruleId: d.rule },
            ...d.line !== void 0 && { line: d.line },
            ...d.col !== void 0 && { col: d.col }
          }
        ];
      })
    }));
    publishDiagnostics({
      cwd: ctx.cwd,
      files: files2.filter((f) => f.diagnostics.length > 0 || wasPreviouslyReportedDirty(f.filePath)).map((f) => ({ path: f.filePath, diagnostics: f.diagnostics }))
    });
    return { itemsIn: state2.files.length, itemsKept: fresh.files.length };
  },
  reset: () => clearWidgetState(),
  reason: "the diagnostics a conversation's edits produced, which a resume and a relaunch show again"
});
function setSessionLanguages(langs) {
  sessionLanguages = langs;
  requestRender();
}
function recordRunner(filePath, runnerId, status, diagnosticCount, durationMs, writeIndex) {
  const key = fileMapKey(filePath);
  if (!runnerWriteGuard.shouldWrite(key, writeIndex))
    return;
  diagnosticsWriteGuard.shouldWrite(key, writeIndex);
  const rec = getOrCreate(filePath);
  rec.runners.set(runnerId, { status, count: diagnosticCount, durationMs });
  rec.hasFinalDiagnosticsSnapshot = false;
  rec.touchedAt = Date.now();
  files.set(fileMapKey(filePath), rec);
  requestRender();
}
function toSingleLineMessage(message) {
  return (message ?? "").replace(/\s+/g, " ").trim();
}
function widgetDiagnosticUri(filePath, line, column) {
  const base = pathToUri(filePath);
  return line != null ? `${base}#L${line}${column != null ? `:${column}` : ""}` : base;
}
function recordDiagnostics(filePath, diagnostics, writeIndex, observedAt, unchecked) {
  const key = fileMapKey(filePath);
  if (!diagnosticsWriteGuard.shouldWrite(key, writeIndex))
    return false;
  runnerWriteGuard.shouldWrite(key, writeIndex);
  const observedTs = observedAt ?? Date.now();
  const rec = getOrCreate(filePath, key);
  if (unchecked === void 0) {
    delete rec.uncheckedReason;
    delete rec.uncheckedInapplicable;
    delete rec.deferredCoverageOwed;
  } else {
    rec.uncheckedReason = unchecked.reason;
    if (unchecked.inapplicable)
      rec.uncheckedInapplicable = true;
    else
      delete rec.uncheckedInapplicable;
    const owed = classifyDeferredCoverage(unchecked.reason);
    if (owed === void 0)
      delete rec.deferredCoverageOwed;
    else
      rec.deferredCoverageOwed = owed;
  }
  commitDiagnostics(rec, filePath, normalizeDiagnostics(filePath, diagnostics, observedTs), observedTs, key);
  return true;
}
function normalizeDiagnostics(filePath, diagnostics, observedTs) {
  return diagnostics.map((d) => {
    const rule = d.rule ?? d.id;
    return {
      severity: d.severity ?? "info",
      semantic: d.semantic,
      message: toSingleLineMessage(d.message),
      line: d.line,
      col: d.column,
      rule,
      tool: d.tool,
      uri: widgetDiagnosticUri(filePath, d.line, d.column),
      observedAt: observedTs,
      ...d.filePath !== void 0 && isCrossFileBlocker(d, filePath) ? { citedFile: d.filePath } : {},
      // #5788 review F1: only a carried row has the marker.
      ...d.unconfirmedBy !== void 0 && {
        unconfirmedBy: d.unconfirmedBy,
        ...isRunnerRecheckQueued(filePath, d.runnerId ?? d.unconfirmedBy) && {
          recheckRunning: true
        }
      },
      ...d.serverId !== void 0 && { serverId: d.serverId },
      // #6146 thread 5: the producing runner's identity, so a later
      // settle of that runner replaces exactly its own rows.
      ...d.runnerId !== void 0 && { runnerId: d.runnerId }
    };
  });
}
var retentionIdentity = findingIdentity;
function readContentOrUndefined(filePath) {
  try {
    return readFileSync4(filePath, "utf8");
  } catch {
    recordDegradationOnce({
      kind: "widget-mark-anchor-unreadable",
      subject: filePath,
      reason: "the marked file could not be read, so its suppressed rows fall back to the file-mtime retirement gate and the footer chip may under-count it"
    });
    return void 0;
  }
}
function readAnchorSpans(filePath) {
  const content = readContentOrUndefined(filePath);
  return content === void 0 ? void 0 : strictAnchorSpansIn(content);
}
function retainSuppressedRows(previous, incoming, filePath) {
  const tagged = previous.filter((d) => d.disposition !== void 0);
  if (tagged.length === 0)
    return incoming;
  const reported = /* @__PURE__ */ new Map();
  for (const d of incoming) {
    const id = retentionIdentity(d);
    const bucket = reported.get(id);
    if (bucket)
      bucket.push(d);
    else
      reported.set(id, [d]);
  }
  const content = tagged.some((d) => d.anchorSpan !== void 0 && reported.has(retentionIdentity(d))) ? readContentOrUndefined(filePath) : void 0;
  const spans = content === void 0 ? void 0 : strictAnchorSpansIn(content);
  const retained = tagged.filter((d) => {
    const collisions = reported.get(retentionIdentity(d));
    if (collisions === void 0)
      return true;
    if (d.anchorSpan === void 0 || spans === void 0)
      return false;
    if (!spans.has(d.anchorSpan))
      return false;
    return !collisions.some((i) => strictAnchorSpan(content, i.line) === d.anchorSpan);
  });
  if (retained.length > MAX_RETAINED_SUPPRESSED_PER_FILE) {
    retained.sort((a, b) => (b.observedAt ?? 0) - (a.observedAt ?? 0));
    recordDegradationOnce({
      kind: "widget-suppressed-retention-capped",
      subject: filePath,
      reason: `${retained.length - MAX_RETAINED_SUPPRESSED_PER_FILE} suppressed row(s) beyond the ${MAX_RETAINED_SUPPRESSED_PER_FILE}-row per-file retention cap are no longer counted by the footer chip`
    });
    retained.length = MAX_RETAINED_SUPPRESSED_PER_FILE;
  }
  return [
    ...incoming,
    ...retained.map((d) => d.suppressedRetained ? d : { ...d, suppressedRetained: true })
  ];
}
function commitDiagnostics(rec, filePath, incoming, observedAt, key = fileMapKey(filePath), { retainSuppressed = true, keepUnfinished = false } = {}) {
  const wasFinal = rec.hasFinalDiagnosticsSnapshot;
  const priorTouchedAt = rec.touchedAt;
  const normalized = retainSuppressed ? retainSuppressedRows(rec.allDiagnostics, incoming, filePath) : incoming;
  rec.diagnosticCounts = countDiagnostics(normalized);
  rec.diagnostics = capStoredDiagnostics(normalized);
  rec.allDiagnostics = normalized;
  const unfinished = keepUnfinished && !wasFinal;
  rec.hasFinalDiagnosticsSnapshot = !unfinished;
  rec.touchedAt = unfinished ? priorTouchedAt : freshestObservation(normalized, observedAt ?? Date.now());
  files.set(key, rec);
  requestRender();
}
function classifyDiagnosticTier(d) {
  if (d.severity === "error")
    return "error";
  if (d.severity === "warning")
    return "warning";
  if (d.severity === "hint" || d.severity === "info")
    return "advisory";
  return void 0;
}
function countDiagnostics(diags) {
  let blocking = 0;
  let errors = 0;
  let warnings = 0;
  for (const diagnostic of diags) {
    if (diagnostic.disposition)
      continue;
    if (isBlocking(diagnostic))
      blocking++;
    if (diagnostic.stale && (diagnostic.staleReason ?? "past-eof") === "past-eof")
      continue;
    const tier = classifyDiagnosticTier(diagnostic);
    if (tier === "error")
      errors++;
    else if (tier === "warning")
      warnings++;
  }
  return { blocking, errors, warnings };
}
function countAdvisories(diags) {
  let advisories = 0;
  for (const diagnostic of diags) {
    if (diagnostic.stale && (diagnostic.staleReason ?? "past-eof") === "past-eof")
      continue;
    if (classifyDiagnosticTier(diagnostic) === "advisory")
      advisories++;
  }
  return advisories;
}
function applyPastEofGate(rec, lineCountCache) {
  if (rec.allDiagnostics.length === 0)
    return;
  const { diagnostics } = demotePastEofDiagnostics({
    store: "widget-state",
    cwd: process.cwd(),
    filePath: rec.filePath,
    diagnostics: rec.allDiagnostics,
    lineCountCache
  });
  rec.allDiagnostics = diagnostics;
  rec.diagnostics = capStoredDiagnostics(diagnostics);
  rec.diagnosticCounts = countDiagnostics(diagnostics);
}
function freshestObservation(diags, fallback) {
  let newest;
  for (const d of diags) {
    if (d.observedAt != null && (newest === void 0 || d.observedAt > newest)) {
      newest = d.observedAt;
    }
  }
  return newest ?? fallback;
}
function recordDeferredRunnerOutcome(filePath, runnerId, diagnostics, writeIndex, unchecked = "clear", options = {}) {
  const key = fileMapKey(filePath);
  if (!diagnosticsWriteGuard.shouldWrite(key, writeIndex))
    return false;
  runnerWriteGuard.shouldWrite(key, writeIndex);
  const observedTs = Date.now();
  const rec = getOrCreate(filePath, key);
  if (unchecked === "clear") {
    delete rec.uncheckedReason;
    delete rec.uncheckedInapplicable;
    delete rec.deferredCoverageOwed;
  } else if (unchecked !== "keep") {
    rec.uncheckedReason = unchecked.reason;
    delete rec.uncheckedInapplicable;
    if (options.owedCoverage !== void 0)
      rec.deferredCoverageOwed = options.owedCoverage;
  }
  const incoming = normalizeDiagnostics(filePath, diagnostics.map((d) => ({ ...d, runnerId: d.runnerId ?? runnerId })), observedTs);
  const answered = new Set(options.answeredServerIds ?? []);
  const unconfirmed = new Set(options.unconfirmedServerIds ?? []);
  const stillObserved = new Set((options.outOfEditScope ?? []).map((d) => `${foldedFindingIdentity({ ...d, message: d.message ?? "" })}@${d.line ?? "?"}`));
  const ownsRow = (d) => d.runnerId !== void 0 ? d.runnerId === runnerId : d.tool === runnerId || d.serverId === runnerId;
  const promotedByRecorded = new Map((options.promotedMatches ?? []).map((m) => [m.recordedKey, m.observedKey]));
  const incomingQueue = /* @__PURE__ */ new Map();
  incoming.forEach((d, i) => {
    const k = `${foldedFindingIdentity(d)}@${d.line ?? "?"}`;
    const queue = incomingQueue.get(k);
    if (queue)
      queue.push(i);
    else
      incomingQueue.set(k, [i]);
  });
  const preserved = rec.allDiagnostics.filter((d) => {
    const k = `${foldedFindingIdentity(d)}@${d.line ?? "?"}`;
    const promotedObservedKey = promotedByRecorded.get(k);
    if (promotedObservedKey !== void 0 && isBlocking(d)) {
      const observedQueue = incomingQueue.get(promotedObservedKey);
      const candidate = observedQueue?.[0] !== void 0 ? incoming[observedQueue[0]] : void 0;
      if (candidate && d.serverId && unconfirmed.has(d.serverId) && candidate.serverId !== d.serverId)
        return true;
      if (candidate && !isBlocking(candidate)) {
        candidate.severity = "error";
        candidate.semantic = "blocking";
      }
      observedQueue?.shift();
      return false;
    }
    const queue = incomingQueue.get(k);
    if (queue !== void 0 && queue.length > 0) {
      const candidate = incoming[queue[0]];
      if (d.serverId !== void 0 && unconfirmed.has(d.serverId) && candidate?.serverId !== d.serverId) {
        return true;
      }
      queue.shift();
      return false;
    }
    if (options.replaceRunnerRows === false) {
      return !(ownsRow(d) && d.serverId !== void 0 && answered.has(d.serverId) && !stillObserved.has(k));
    }
    if (!ownsRow(d))
      return true;
    if (d.serverId !== void 0 && unconfirmed.has(d.serverId))
      return true;
    return stillObserved.has(k);
  });
  commitDiagnostics(rec, filePath, [
    ...incoming,
    // D-r7b/r6-F6: preserved rows carry the flag only while the
    // queue still holds their re-check (every settle path).
    ...preserved.map((d) => {
      if (!ownsRow(d))
        return d;
      if (options.recheckStillQueued === true)
        return { ...d, recheckRunning: true };
      const { recheckRunning: _running, ...row } = d;
      return row;
    })
  ], observedTs, key, { keepUnfinished: options.finishSnapshot === false });
  return true;
}
function getWidgetDeferredCoverageOwed(filePath) {
  return files.get(fileMapKey(filePath))?.deferredCoverageOwed;
}
function reconcileScanDiagnostics(filePath, diagnostics, confirmed, writeIndex, observedAt, incomplete = false) {
  if (!confirmed)
    return false;
  if (incomplete) {
    addIncompleteScanRows(filePath, diagnostics, writeIndex, observedAt);
    return false;
  }
  return recordDiagnostics(filePath, diagnostics, writeIndex, observedAt);
}
function placeOf(d) {
  return JSON.stringify([
    d.tool,
    d.rule,
    d.severity,
    d.line ?? null,
    d.message
  ]);
}
function addIncompleteScanRows(filePath, diagnostics, writeIndex, observedAt) {
  if (diagnostics.length === 0)
    return;
  const key = fileMapKey(filePath);
  if (!diagnosticsWriteGuard.shouldWrite(key, writeIndex))
    return;
  runnerWriteGuard.shouldWrite(key, writeIndex);
  const observedTs = observedAt ?? Date.now();
  const rec = getOrCreate(filePath, key);
  const incoming = normalizeDiagnostics(filePath, diagnostics, observedTs);
  const kept = [...rec.allDiagnostics];
  for (const row of incoming) {
    const i = kept.findIndex((d) => d.disposition === void 0 && placeOf(d) === placeOf(row));
    if (i >= 0)
      kept.splice(i, 1);
  }
  commitDiagnostics(rec, filePath, [...incoming, ...kept], observedTs, key, {
    // The record's own rows are in the set already, marks and all.
    retainSuppressed: false,
    keepUnfinished: true
  });
}
function reconcileCorrelatedScanDiagnostics(filePath, diagnostics, writeIndex, observedAt) {
  const key = fileMapKey(filePath);
  if (!diagnosticsWriteGuard.shouldWrite(key, writeIndex))
    return;
  runnerWriteGuard.shouldWrite(key, writeIndex);
  const observedTs = observedAt ?? Date.now();
  const correlated = diagnostics.map((diagnostic) => ({
    ...diagnostic,
    observedAt: diagnostic.observedAt ?? observedTs
  }));
  const rec = getOrCreate(filePath, key);
  commitDiagnostics(rec, filePath, correlated, observedTs, key, {
    keepUnfinished: true
  });
}
async function reconcileStaleWidgetFiles(onStaleFile) {
  const entries = [...files.entries()];
  const verdicts = await Promise.all(
    // `mapKey` is the normalized `files` key (used for deletion); stat the
    // record's real display path, not the lowercased key (#1020).
    entries.map(async ([mapKey, rec]) => {
      let mtimeMs;
      try {
        mtimeMs = (await stat(rec.filePath)).mtimeMs;
      } catch {
        return { mapKey, action: "missing" };
      }
      if (rec.allDiagnostics.length === 0) {
        return freshnessFromMtime({ mtimeMs, referenceMs: rec.touchedAt }).verdict === "stale" ? {
          mapKey,
          action: "stale",
          mtimeMs,
          survivors: []
        } : { mapKey, action: "keep" };
      }
      const mtimeStale = (d) => freshnessFromMtime({
        mtimeMs,
        referenceMs: d.observedAt ?? rec.touchedAt
      }).verdict === "stale";
      const spans = rec.allDiagnostics.some((d) => d.anchorSpan !== void 0 && mtimeStale(d)) ? readAnchorSpans(rec.filePath) : void 0;
      const survivors = rec.allDiagnostics.filter((d) => d.anchorSpan !== void 0 && spans !== void 0 ? spans.has(d.anchorSpan) : !mtimeStale(d));
      if (survivors.length === rec.allDiagnostics.length) {
        return { mapKey, action: "keep" };
      }
      return { mapKey, action: "stale", mtimeMs, survivors };
    })
  );
  let changed = 0;
  for (const v of verdicts) {
    if (v.action === "keep")
      continue;
    const rec = files.get(v.mapKey);
    if (rec)
      onStaleFile?.(rec.filePath);
    changed += 1;
    if (v.action === "missing") {
      files.delete(v.mapKey);
      continue;
    }
    if (!rec)
      continue;
    rec.allDiagnostics = v.survivors;
    rec.diagnostics = capStoredDiagnostics(v.survivors);
    rec.diagnosticCounts = countDiagnostics(v.survivors);
    rec.hasFinalDiagnosticsSnapshot = false;
    rec.touchedAt = Math.max(Date.now(), v.mtimeMs);
  }
  if (changed > 0)
    requestRender();
  return changed;
}
async function reconcileStaleWidgetDependencyBlockers(cwd, turnIndex) {
  let demoted = 0;
  let truncatedImports = 0;
  for (const [, rec] of files.entries()) {
    if (!rec.allDiagnostics.some((d) => isBlocking(d) && d.tool === "lsp"))
      continue;
    let importMtimes = [];
    try {
      const result = await collectForwardImportMtimes(cwd, rec.filePath, void 0, turnIndex);
      importMtimes = result.mtimes;
      if (result.truncated)
        truncatedImports += 1;
    } catch {
      importMtimes = [];
    }
    if (importMtimes.length === 0)
      continue;
    let changed = false;
    for (const d of rec.allDiagnostics) {
      if (!isBlocking(d) || d.tool !== "lsp")
        continue;
      const baseline = d.observedAt ?? rec.touchedAt;
      if (importMtimes.some((im) => freshnessFromMtime({
        mtimeMs: im.mtimeMs,
        referenceMs: baseline
      }).verdict === "stale")) {
        d.stale = true;
        d.staleReason = "dependency-drift";
        changed = true;
        demoted += 1;
      }
    }
    if (changed) {
      rec.diagnosticCounts = countDiagnostics(rec.allDiagnostics);
      rec.diagnostics = capStoredDiagnostics(rec.allDiagnostics);
    }
  }
  if (demoted > 0)
    requestRender();
  return { demoted, truncatedImports };
}
function getWidgetBlockingFilesForSweep() {
  const out = [];
  for (const rec of files.values()) {
    let earliest;
    for (const d of rec.allDiagnostics) {
      if (!isBlocking(d) || d.tool !== "lsp")
        continue;
      const observedAt = d.observedAt ?? rec.touchedAt;
      if (earliest === void 0 || observedAt < earliest)
        earliest = observedAt;
    }
    if (earliest !== void 0)
      out.push({ filePath: rec.filePath, recordedAtMs: earliest });
  }
  return out;
}
function markWidgetFileBlockersStale(filePath, reason) {
  const rec = files.get(fileMapKey(filePath));
  if (!rec)
    return false;
  let changed = false;
  for (const d of rec.allDiagnostics) {
    if (!isBlocking(d) || d.tool !== "lsp")
      continue;
    d.stale = true;
    d.staleReason = reason;
    changed = true;
  }
  if (changed) {
    rec.diagnosticCounts = countDiagnostics(rec.allDiagnostics);
    rec.diagnostics = capStoredDiagnostics(rec.allDiagnostics);
    requestRender();
  }
  return changed;
}
function isDependencyDriftDemoted(d) {
  return d.stale === true && d.staleReason === "dependency-drift" && d.footerRetired !== true;
}
function drainRenderedDependencyDriftFilePaths() {
  const out = [...renderedDependencyDriftFiles];
  renderedDependencyDriftFiles.clear();
  return out;
}
function incrementWidgetDependencyDriftDelivery(filePath) {
  const rec = files.get(fileMapKey(filePath));
  if (!rec)
    return 0;
  let next = 0;
  for (const d of rec.allDiagnostics) {
    if (isDependencyDriftDemoted(d)) {
      next = (d.staleDeliveryCount ?? 0) + 1;
      d.staleDeliveryCount = next;
    }
  }
  return next;
}
function retireWidgetDependencyDriftBlockers(filePath) {
  const rec = files.get(fileMapKey(filePath));
  if (!rec)
    return false;
  let changed = false;
  for (const d of rec.allDiagnostics) {
    if (isDependencyDriftDemoted(d)) {
      d.footerRetired = true;
      changed = true;
    }
  }
  if (!changed)
    return false;
  renderedDependencyDriftFiles.delete(rec.filePath);
  requestRender();
  return true;
}
function getFileDiagnosticSummaries() {
  return [...files.values()].map((rec) => {
    applyPastEofGate(rec);
    const live = rec.allDiagnostics.filter((d) => d.disposition === void 0);
    return {
      filePath: rec.filePath,
      blocking: rec.diagnosticCounts.blocking,
      errors: rec.diagnosticCounts.errors,
      warnings: rec.diagnosticCounts.warnings,
      advisories: countAdvisories(live),
      hasFinalSnapshot: rec.hasFinalDiagnosticsSnapshot,
      ...rec.uncheckedReason !== void 0 && {
        uncheckedReason: rec.uncheckedReason
      },
      ...rec.uncheckedInapplicable === true && {
        uncheckedInapplicable: true
      },
      diagnostics: live.map((d) => ({ ...d }))
    };
  });
}
function getSuppressedDiagnostics(filePath) {
  const rec = files.get(fileMapKey(filePath));
  const rows = [];
  for (const d of rec?.allDiagnostics ?? []) {
    if (d.disposition !== void 0)
      rows.push({ ...d });
  }
  return rows;
}
function countRetainedSuppressedRows(filePath) {
  const rec = files.get(fileMapKey(filePath));
  if (!rec)
    return 0;
  let n = 0;
  for (const d of rec.allDiagnostics)
    if (d.suppressedRetained)
      n += 1;
  return n;
}
function getFileDiagnostics(filePath) {
  const rec = files.get(fileMapKey(filePath));
  if (!rec)
    return void 0;
  applyPastEofGate(rec);
  return rec.allDiagnostics.map((d) => ({ ...d }));
}
function citedRowKey(row) {
  return JSON.stringify([
    normalizeEphemeralMapKey(row.citedFile ?? ""),
    row.line ?? null,
    findingIdentity(row)
  ]);
}
function retireWidgetCitedRows(filePath, retired) {
  const rec = files.get(fileMapKey(filePath));
  if (!rec)
    return 0;
  const gone = new Set(normalizeDiagnostics(filePath, retired, 0).flatMap((row) => row.citedFile === void 0 ? [] : [citedRowKey(row)]));
  const kept = rec.allDiagnostics.filter((row) => !gone.has(citedRowKey(row)));
  const dropped = rec.allDiagnostics.length - kept.length;
  if (dropped === 0)
    return 0;
  rec.allDiagnostics = kept;
  rec.diagnostics = capStoredDiagnostics(kept);
  rec.diagnosticCounts = countDiagnostics(kept);
  requestRender();
  return dropped;
}
function recordLsp(serverId, root, status, durationMs) {
  const normalizedRoot = normalizeMapKey(root);
  const key = `${serverId}@${normalizedRoot}`;
  const mapped = status === "spawn_start" ? "spawning" : status === "spawn_success" ? "ready" : "failed";
  lspServers.set(key, { serverId, root, status: mapped, durationMs });
  requestRender();
}
var clearSinceMs = null;
var clearHideTimer = null;
function resetClearHide() {
  if (clearHideTimer !== null)
    clearTimeout(clearHideTimer);
  clearHideTimer = null;
  clearSinceMs = null;
}
function classifyFileTier(rec) {
  if (rec.diagnosticCounts.blocking > 0)
    return "blocking";
  if (rec.diagnosticCounts.errors > 0 || rec.diagnosticCounts.warnings > 0) {
    return "warning";
  }
  return "clean";
}
function getOrCreate(filePath, key = fileMapKey(filePath)) {
  maybePruneInactiveFileRecords();
  return files.get(key) ?? {
    filePath,
    runners: /* @__PURE__ */ new Map(),
    formatters: /* @__PURE__ */ new Map(),
    diagnostics: [],
    allDiagnostics: [],
    diagnosticCounts: { blocking: 0, errors: 0, warnings: 0 },
    hasFinalDiagnosticsSnapshot: false,
    touchedAt: Date.now()
  };
}
function holdsDrawableFindings(rec) {
  return classifyFileTier(rec) !== "clean";
}
function hasLiveDiagnostic(rec) {
  return rec.diagnostics.length > 0 && (rec.hasFinalDiagnosticsSnapshot || holdsDrawableFindings(rec));
}
function capStoredDiagnostics(diagnostics) {
  if (diagnostics.length <= MAX_STORED_DIAGNOSTICS_PER_FILE)
    return diagnostics;
  const blockers = diagnostics.filter(isBlocking);
  if (blockers.length >= MAX_STORED_DIAGNOSTICS_PER_FILE) {
    return blockers.slice(0, MAX_STORED_DIAGNOSTICS_PER_FILE);
  }
  const rest = diagnostics.filter((d) => !isBlocking(d));
  return [
    ...blockers,
    ...rest.slice(0, MAX_STORED_DIAGNOSTICS_PER_FILE - blockers.length)
  ];
}
function requestRender() {
  requestRenderFn?.();
  try {
    widgetChangeFn?.();
  } catch (err) {
    recordDegradationOnce({
      kind: "widget-change-listener-failed",
      subject: "widget-store",
      reason: `store-change listener threw: ${err instanceof Error ? err.message : String(err)}`
    });
  }
}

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
  /** Consecutive failure counts for exponential backoff circuit breaker */
  failureCounts = /* @__PURE__ */ new Map();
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
  analysisRootModeForFile(filePath) {
    const roots = getSessionRootsForTelemetry(128);
    if (this.sessionCwd)
      roots.push(this.sessionCwd);
    let adopted = false;
    for (const root of new Set(roots)) {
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
    const pending2 = memo.get(server.id);
    if (pending2 !== void 0)
      return pending2;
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
      const localBinary = localCommand ? path8.isAbsolute(localCommand) ? isProjectLocalBinPath(localCommand, root) ? localCommand : void 0 : findLocalBinUpwards(localCommand, root) : void 0;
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
    if (server.availabilityKey && isDirectLspCommandTemporarilyUnavailable(server.availabilityKey)) {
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
      if (existing.isAlive())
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
    const pending2 = readAdoptedProjectTrust(root, this.trustShutdown.signal);
    this.adoptedTrust.set(key, pending2);
    return pending2;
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
          this.broken.set(key, Date.now() + BROKEN_BASE_COOLDOWN_MS);
          this.noteSpawnVerdict(key, "declined");
          return void 0;
        }
        const uCount = (this.failureCounts.get(key) ?? 0) + 1;
        this.failureCounts.set(key, uCount);
        const uCooldown = Math.min(BROKEN_BASE_COOLDOWN_MS * 2 ** (uCount - 1), BROKEN_MAX_COOLDOWN_MS);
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
          // built-in row with the same behaviour declares `echoesOwnNotice`.
          custom: server.custom,
          echoesOwnNotice: server.echoesOwnNotice,
          onDiagnosticsPublished: (serverId) => {
            this.hooks.noteDiagnosticsPublished(serverId);
          },
          // #5700: the registry's resident budget, read per spawn.
          openDocumentCap: getLspOpenDocumentCap()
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
      return { client, info: server };
    } catch (err) {
      recordLsp(server.id, root, "spawn_failed", Date.now() - startedAt);
      if (!isOptionalServer || !this.optionalFailureLogged.has(key)) {
        logSessionStart(`lsp spawn ${server.id}: failed (${Date.now() - startedAt}ms) error=${err instanceof Error ? err.message : String(err)}`);
        if (isOptionalServer) {
          this.optionalFailureLogged.add(key);
        }
      }
      const eCount = (this.failureCounts.get(key) ?? 0) + 1;
      this.failureCounts.set(key, eCount);
      const eCooldown = isOptionalServer ? OPTIONAL_LSP_RETRY_COOLDOWN_MS : Math.min(BROKEN_BASE_COOLDOWN_MS * 2 ** (eCount - 1), BROKEN_MAX_COOLDOWN_MS);
      this.broken.set(key, Date.now() + eCooldown);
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
   * #1127: `failureCounts` (spawn/init failures) and `runtimeExitCounts`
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
        cooldownUntil: this.broken.get(key) ?? 0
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
      const pending2 = Array.from(this.inFlight.values());
      this.inFlight.clear();
      const settled = await Promise.allSettled(pending2);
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

// dist/clients/lsp/auxiliary-lifecycle.js
function readEnvAuxGraceMs() {
  const raw = process.env.PI_LENS_AUX_GRACE_MS;
  if (raw === void 0)
    return void 0;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 0)
    return void 0;
  return parsed;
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
import * as path9 from "node:path";
var CASCADE_LOG_DIR = getGlobalPiLensLogDir();
var CASCADE_LOG_FILE = path9.join(CASCADE_LOG_DIR, "cascade.log");
var writer2 = createNdjsonLogger({
  filePath: CASCADE_LOG_FILE,
  maxBytes: getMaxLogSizeMB() * 1024 * 1024
});
function logCascade(entry) {
  if (isTestMode()) {
    return;
  }
  writer2.log({
    ts: (/* @__PURE__ */ new Date()).toISOString(),
    ...entry,
    filePath: normalizeLoggedPath(entry.filePath)
  });
}

// dist/clients/lsp/cascade-tier.js
function classifyCascadeWaitTier2(lspService, filePath, snapshots) {
  const primary = resolvePrimaryServerForWaitPolicy(filePath, snapshots);
  if (primary?.serverId === "typescript" && isTsgoLaunchVariant(primary.snapshot?.launchVariant) && primary.snapshot?.workspaceDiagnosticsSupport?.mode === "push-only") {
    return "collect-later";
  }
  const shared = classifyCascadeWaitTier(lspService, filePath, snapshots);
  if (shared === "tier3-silent" && primary?.serverId === "typescript" && primary.snapshot?.advertisedCommands?.includes(TSSERVER_REQUEST_COMMAND)) {
    return "command-pull";
  }
  return shared;
}
var MAX_OUTSTANDING_TOUCHES = 256;
var OUTSTANDING_TOUCH_MAX_AGE_MS = 15 * 6e4;
var _outstandingTouches = new BoundedFifoMap(MAX_OUTSTANDING_TOUCHES);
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
  const found = entry.diags.length > 0;
  return {
    filePath: touch.filePath,
    serverId: touch.serverId,
    outcome: found ? "resolved-found" : "resolved-clean",
    ageMs: now - touch.touchedAt,
    diagnosticCount: entry.diags.length,
    publishedAt: entry.ts,
    touchedAt: touch.touchedAt,
    ...found && { diagnostics: entry.diags }
  };
}
function deliverResolvedOutcome(o, guard) {
  try {
    if (o.outcome === "resolved-found" && o.diagnostics?.length) {
      const neighbor = {
        filePath: o.filePath,
        serverId: o.serverId,
        diagnostics: o.diagnostics,
        ...o.publishedAt !== void 0 ? { publishedAt: o.publishedAt } : {},
        ...o.touchedAt !== void 0 ? { touchedAt: o.touchedAt } : {}
      };
      const deliver = () => _reconcileOptions.onResolvedFound?.(neighbor);
      if (guard)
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

// dist/clients/lsp/inferred-project.js
import * as path11 from "node:path";

// dist/clients/lsp/environment-gap.js
import * as fs6 from "node:fs";
import { isBuiltin } from "node:module";
import * as path10 from "node:path";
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
      const read = readProjectJson(path10.join(dir, "package.json"));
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
function hasResolvableNodeModules(startDir, stat2 = (candidate) => fs6.statSync(candidate)) {
  let last;
  for (const dir of walkUpDirs(startDir, {
    maxDepth: ENV_NODE_MODULES_WALK_MAX_LEVELS
  })) {
    last = dir;
    try {
      stat2(path10.join(dir, "node_modules"));
      return true;
    } catch (err) {
      if (err?.code !== "ENOENT") {
        return true;
      }
    }
  }
  return last === void 0 || path10.dirname(last) !== last;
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
  const startDir = options.startDir ?? path10.dirname(realpathOrResolve(options.filePath));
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
  const relative2 = toProjectRelativePath(filePath, cwd);
  if (path11.posix.isAbsolute(relative2) || /^[A-Za-z]:/.test(relative2)) {
    const dir = relative2.slice(0, relative2.lastIndexOf("/"));
    return dir ? `${dir}/**` : relative2;
  }
  const segments = relative2.split("/").filter(Boolean);
  return segments.length > 1 ? `${segments[0]}/**` : relative2;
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
var lazyLsp = createLazyImport(() => import("./chunk-GLNEZOFH.js"));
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
async function tryWarmAttachedDiagnostics(file, content, timeoutMs, source = "per-edit") {
  if (state.local || !state.cwd || !state.incumbentPid)
    return void 0;
  const entries = await readInstanceRegistry();
  const incumbent = selectWarmAttachIncumbent(entries, state.cwd);
  if (incumbent?.pid !== state.incumbentPid) {
    promoteToLocal("incumbent-stale-or-exited");
    return void 0;
  }
  const result = await requestWarmDiagnostics(state.cwd, state.incumbentPid, file, content, timeoutMs);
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
var AUX_WAIT_DEMOTION_THRESHOLD = 5;
var AUX_WAIT_DEMOTION_RATIO = 0.9;
var AUX_WAIT_REPROMOTION_THRESHOLD = 5;
var AUX_WAIT_REPROMOTION_RATIO = 0.5;
function destinationUriPreservingSpelling(oldUri, oldFilePath, newFilePath) {
  const canonical = new URL(pathToUri(newFilePath));
  try {
    const original = new URL(oldUri);
    const authority = /^file:\/\/([^/]*)/i.exec(oldUri)?.[1] ?? "";
    if (original.protocol !== "file:" || original.host !== "" && original.hostname !== "localhost") {
      return canonical.href;
    }
    const canonicalDestination = () => `${original.protocol}//${authority}${canonical.pathname}`;
    const oldParent = path12.resolve(path12.dirname(oldFilePath));
    const newParent = path12.resolve(path12.dirname(newFilePath));
    if (normalizeMapKey(oldParent) !== normalizeMapKey(newParent)) {
      return canonicalDestination();
    }
    const slash = original.pathname.lastIndexOf("/");
    if (slash < 0)
      return canonicalDestination();
    let rawName = canonical.pathname.slice(canonical.pathname.lastIndexOf("/") + 1);
    const oldRawName = original.pathname.slice(slash + 1);
    const oldName = decodeURIComponent(oldRawName);
    const expectedOldName = path12.basename(oldFilePath);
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
var NOTIFY_BACKPRESSURE_BROKEN_AFTER = 3;
var NAV_CLIENT_WAIT_TIMEOUT_MS = Math.min(nonNegativeIntEnv("PI_LENS_LSP_NAV_CLIENT_WAIT_MS", 1500) || 1500, MAX_TIMER_DELAY_MS);
var TOUCH_DEBOUNCE_MS = nonNegativeIntEnv("PI_LENS_LSP_TOUCH_DEBOUNCE_MS", 1500);
var RECENT_TOUCH_CAP = 800;
var SCOPED_DEPENDENCY_TOUCH_MAX = 32;
var RENAME_NOTIFY_TIMEOUT_MS = Math.min(MAX_TIMER_DELAY_MS, Math.max(50, Number.parseInt(process.env.PI_LENS_LSP_RENAME_NOTIFY_TIMEOUT_MS ?? "1500", 10) || 1500));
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
function tsserverSyncChannel(client, deadlineAt, abortSignal) {
  return {
    getAdvertisedCommands: async () => client.getAdvertisedCommands(),
    executeCommand: async (_filePath, command, args) => {
      const timeoutMs = deadlineAt === void 0 ? void 0 : deadlineAt - Date.now();
      if (timeoutMs !== void 0 && timeoutMs <= 0) {
        return { executed: false, reason: "touch deadline passed" };
      }
      return client.executeReadOnlyCommand(command, args, {
        timeoutMs,
        abortSignal
      });
    },
    getSentSettings: () => client.getSentSettings?.()
  };
}
function warmupTimeoutMs() {
  const raw = Number.parseInt(process.env.PI_LENS_LSP_WARMUP_TIMEOUT_MS ?? "", 10);
  return Number.isFinite(raw) && raw > 0 ? Math.min(raw, MAX_TIMER_DELAY_MS) : 2e4;
}
function warmupRetryBackoffMs() {
  const raw = Number.parseInt(process.env.PI_LENS_LSP_WARMUP_RETRY_BACKOFF_MS ?? "", 10);
  return Number.isFinite(raw) && raw >= 0 ? Math.min(raw, MAX_TIMER_DELAY_MS) : 500;
}
function readEnvDiagnosticsWaitMs() {
  const raw = process.env.PI_LENS_LSP_DIAGNOSTICS_MAX_WAIT_MS;
  if (raw === void 0)
    return void 0;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0)
    return void 0;
  return Math.min(parsed, MAX_TIMER_DELAY_MS);
}
function readTsserverSyncGraceMs() {
  const raw = process.env.PI_LENS_TSSERVER_SYNC_GRACE_MS;
  if (raw === void 0)
    return 300;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 0)
    return 300;
  return Math.min(parsed, MAX_TIMER_DELAY_MS);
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
var WORKSPACE_SWEEP_PREOPEN_CHUNK_SIZE = (() => {
  const raw = Number(process.env.PI_LENS_LSP_WORKSPACE_PREOPEN_CHUNK);
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 8;
})();
var WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS = /* @__PURE__ */ new Set([
  "opengrep"
]);
function notifyWriteBudgetMs() {
  const raw = Number(process.env.PI_LENS_LSP_NOTIFY_BUDGET_MS);
  return Number.isFinite(raw) && raw > 0 ? Math.min(raw, MAX_TIMER_DELAY_MS) : 2e3;
}
function primaryServerWaitFloorMs(filePath, maxWaitMs) {
  const serverWaitOverrideMs = getServersForFileWithConfig(filePath).filter((s) => !isAuxiliary(s)).reduce((max, server) => Math.max(max, server.clientWaitTimeoutMs ?? 0), 0);
  return Math.max(maxWaitMs ?? 0, serverWaitOverrideMs);
}
var NOTIFY_WEDGED_BUDGET_MULTIPLIER = 5;
function notifyWedgedMs() {
  return notifyWriteBudgetMs() * NOTIFY_WEDGED_BUDGET_MULTIPLIER;
}
var NOTIFY_WEDGED_EWMA_MULTIPLIER = 2;
var NOTIFY_WEDGED_CAP_MS = 6e4;
function notifyWedgedCapMs() {
  const raw = Number(process.env.PI_LENS_LSP_NOTIFY_WEDGED_CAP_MS);
  return Number.isFinite(raw) && raw > 0 ? Math.min(raw, MAX_TIMER_DELAY_MS) : NOTIFY_WEDGED_CAP_MS;
}
function notifyStallCpuSampleMs() {
  const raw = Number(process.env.PI_LENS_LSP_NOTIFY_STALL_CPU_SAMPLE_MS);
  return Number.isFinite(raw) && raw > 0 ? raw : 1200;
}
var NOTIFY_STALL_CPU_BUSY_FLOOR_PERCENT = 10;
function workspacePullBudgetMs() {
  const raw = Number(process.env.PI_LENS_LSP_WORKSPACE_PULL_MS);
  return Number.isFinite(raw) && raw > 0 ? Math.min(raw, MAX_TIMER_DELAY_MS) : 3e4;
}
var DEFAULT_MAX_WORKSPACE_DIAGNOSTIC_FILES = 5e3;
function getMaxWorkspaceDiagnosticFiles() {
  const override = Number.parseInt(process.env.PI_LENS_LSP_WORKSPACE_MAX_FILES ?? "", 10);
  return Number.isFinite(override) && override > 0 ? override : DEFAULT_MAX_WORKSPACE_DIAGNOSTIC_FILES;
}
async function collectWorkspaceDiagnosticFiles(root, maxFiles = getMaxWorkspaceDiagnosticFiles(), signal, homeDir) {
  const files2 = [];
  if (isAtOrAboveHomeDir(realpathOrResolve(root), realpathOrResolve(homeDir ?? os.homedir())))
    return files2;
  const ignoreMatcher = getProjectIgnoreMatcher(root);
  await ignoreMatcher.ensureTrackedIndex();
  async function walk(current) {
    if (signal?.aborted || files2.length >= maxFiles)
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
      if (signal?.aborted || files2.length >= maxFiles)
        return;
      if (entry.isSymbolicLink())
        continue;
      const full = path12.join(current, entry.name);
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
        files2.push(full);
      }
    }
  }
  await walk(root);
  return files2;
}
var LSPService = class _LSPService {
  static MAX_SIBLING_ANNOUNCEMENTS = 1024;
  static MAX_UNHELD_STAMPS = 4096;
  state;
  /**
   * #4532 gap 13: per path no live client holds open, the content stamp it
   * had when this service last brought its live servers' view up to date.
   * Two writers, one meaning: the check (`unheldBytesMoved`) and every
   * watched-files event this service sends (`noteUnheldSent`). Dropped with
   * the service; an evicted path is read as one seen for the first time.
   */
  unheldStamps = new BoundedFifoMap(_LSPService.MAX_UNHELD_STAMPS);
  /** Content hashes already announced to a sibling root in this service. */
  siblingAnnouncementHashes = new BoundedFifoMap(_LSPService.MAX_SIBLING_ANNOUNCEMENTS);
  /**
   * One first-contact diagnostic wait per custom server in this service
   * generation. Concurrent touches share the probe; a hook cutoff never arms
   * the diagnostics-unsupported latch, so the next touch can try again.
   */
  firstContactWaits = /* @__PURE__ */ new Map();
  /** Session-scoped adaptive demotion for budget-hitting auxiliaries. */
  auxWaitPressureStreak = /* @__PURE__ */ new Map();
  auxWaitFastAnswerStreak = /* @__PURE__ */ new Map();
  demotedAuxiliaryServerIds = /* @__PURE__ */ new Set();
  demotedAuxiliaryBudgets = /* @__PURE__ */ new Map();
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
  notifyStallDemotions = new BoundedFifoMap(_LSPService.MAX_NOTIFY_STALL_DEMOTIONS);
  /** Aborts bounded in-flight service work when this generation is retired. */
  shutdownController = new AbortController();
  /** Client identity and lifecycle (#2372 slice 3): one per service generation. */
  clientRegistry;
  constructor(generationHandoff, sessionCwd) {
    this.clientRegistry = new ClientRegistry({
      releaseNotifyWrite: (key) => this.releaseOutstandingAuxNotifyWrite(key),
      forgetReadiness: (key) => this.forgetReadiness(key),
      forgetNotifyBacklog: (key) => {
        this.auxNotifyInflight.delete(key);
        this.auxNotifyDrainLatencyEwma.delete(key);
      },
      clearStallDemotion: (key) => {
        this.notifyStallDemotions.delete(key);
      },
      rearmFirstContact: (serverId) => {
        this.state.diagnosticsPublished.delete(serverId);
        this.state.diagnosticsUnsupported.delete(serverId);
        this.firstContactWaits.delete(serverId);
      },
      noteDiagnosticsPublished: (serverId) => {
        this.state.diagnosticsPublished.add(serverId);
        this.state.diagnosticsUnsupported.delete(serverId);
      }
    }, generationHandoff, sessionCwd);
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
  isAuxiliaryWaitDemoted(serverId, root) {
    return this.demotedAuxiliaryServerIds.has(`${serverId}:${normalizeMapKey(root ?? "")}`);
  }
  noteAuxiliaryWait(key, budgetMs, elapsedMs) {
    if (this.demotedAuxiliaryServerIds.has(key))
      return;
    if (elapsedMs < AUX_WAIT_DEMOTION_RATIO * budgetMs) {
      this.auxWaitPressureStreak.delete(key);
      return;
    }
    const streak = (this.auxWaitPressureStreak.get(key) ?? 0) + 1;
    if (streak >= AUX_WAIT_DEMOTION_THRESHOLD) {
      this.demotedAuxiliaryServerIds.add(key);
      this.demotedAuxiliaryBudgets.set(key, budgetMs);
      this.auxWaitPressureStreak.delete(key);
      this.auxWaitFastAnswerStreak.delete(key);
      recordDegradationOnce({
        kind: "aux_wait_demoted",
        subject: key,
        reason: "auxiliary reached at least 90% of its declared wait budget for five consecutive dispatches"
      });
      return;
    }
    this.auxWaitPressureStreak.set(key, streak);
  }
  noteAuxiliaryLateAnswer(key, elapsedMs) {
    if (!this.demotedAuxiliaryServerIds.has(key))
      return;
    const budgetMs = this.demotedAuxiliaryBudgets.get(key);
    if (budgetMs === void 0 || elapsedMs >= AUX_WAIT_REPROMOTION_RATIO * budgetMs) {
      this.auxWaitFastAnswerStreak.delete(key);
      return;
    }
    const streak = (this.auxWaitFastAnswerStreak.get(key) ?? 0) + 1;
    if (streak < AUX_WAIT_REPROMOTION_THRESHOLD) {
      this.auxWaitFastAnswerStreak.set(key, streak);
      return;
    }
    this.demotedAuxiliaryServerIds.delete(key);
    this.demotedAuxiliaryBudgets.delete(key);
    this.auxWaitFastAnswerStreak.delete(key);
    recordDegradationOnce({
      kind: "aux_wait_repromoted",
      subject: key,
      reason: "auxiliary produced five consecutive late answers below half its declared wait budget"
    });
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
    if (workspaceFileCreatedAtFor((id) => id === client.serverId, (root) => root === client.root) >= previous.touchedAt) {
      return false;
    }
    const sentContent = client.getSentContent?.(filePath);
    if (sentContent === void 0 || sentContent.hash !== sentContentHash) {
      return false;
    }
    return client.hasNotifyInFlight?.(filePath) === false;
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
    }, recover);
    return entry.info.id;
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
    this.notifyWriteBackpressureStreak.delete(key);
  }
  markDemonstratedReadyKey(key) {
    this.state.demonstratedReady.add(key);
    this.state.demonstratedCold.delete(key);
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
    if (this.state.clients.get(key) !== entry.client)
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
    if (this.state.clients.get(key) !== entry.client)
      return;
    this.clientRegistry.clearIdleEvictionTimer(key);
    const verdict = await this.notifyStallCpuVerdict(entry);
    if (verdict.cpuVerdict === "busy") {
      if (this.state.clients.get(key) === entry.client) {
        this.clientRegistry.scheduleIdleEviction(key, entry.info);
      }
      this.logNotifyStallCpuBusy(key, entry, filePath, 0, verdict);
      return;
    }
    if (this.state.clients.get(key) !== entry.client)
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
    if (this.state.clients.get(key) !== entry.client)
      return;
    this.clientRegistry.coolDown(key, BROKEN_BASE_COOLDOWN_MS);
    this.notifyStallDemotions.set(key, Date.now());
    void entry.client.shutdown().catch(() => {
    });
    this.clientRegistry.retireClient(key);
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
    if (this.state.clients.get(key) !== client)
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
    if (this.state.clients.get(key) !== entry.client || this.outstandingAuxNotifyWrites.get(key) !== token) {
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
    if (this.state.clients.get(key) !== entry.client || this.outstandingAuxNotifyWrites.get(key) !== token) {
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
      const current = this.state.clients.get(clientKey);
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
        if (this.outstandingAuxNotifyWrites.get(clientKey) !== token || this.state.clients.get(clientKey) !== entry.client) {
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
        if (this.outstandingAuxNotifyWrites.get(clientKey) !== token || this.state.clients.get(clientKey) !== entry.client) {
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
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        continue;
      const key = `${server.id}:${normalizeMapKey(root)}`;
      const client = this.state.clients.get(key);
      if (!client?.isAlive()) {
        const demotedAt = this.notifyStallDemotions.get(key);
        if (demotedAt !== void 0) {
          out.set(server.id, {
            diags: [],
            notifyStallDemoted: true,
            demotedAt
          });
        }
        continue;
      }
      this.notifyStallDemotions.delete(key);
      const entry = client.getAllDiagnostics().get(normalizeMapKey(filePath));
      const unattributed = client.getAnswerBacklogForPath?.(filePath)?.unattributed === true;
      out.set(server.id, {
        diags: unattributed ? [] : entry?.diags ?? [],
        publishedAt: unattributed ? void 0 : entry?.ts
      });
    }
    return out;
  }
  /** Record a fast answer observed by the turn-end late-results path. */
  async observeLateAuxiliaryAnswer(filePath, serverId, elapsedMs) {
    for (const server of getServersForFileWithConfig(filePath)) {
      if (server.id !== serverId)
        continue;
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (root === void 0)
        return;
      this.noteAuxiliaryLateAnswer(`${serverId}:${normalizeMapKey(root)}`, elapsedMs);
      return;
    }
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
    for (const server of this.serversWithLiveReaderRoots(filePath)) {
      const root = await this.clientRegistry.resolveServerRoot(server, filePath);
      if (!root)
        continue;
      this.notifyLiveClientsForServer(server.id, filePath, type, `${server.id}:${normalizeMapKey(root)}`, true);
    }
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
    for (const { filePath, type } of changes) {
      const serverIds = /* @__PURE__ */ new Set([
        ...serverIdsForConfigFile(filePath) ?? [],
        ...getServersForFileWithConfig(filePath).map((server) => server.id)
      ]);
      for (const serverId of serverIds)
        this.notifyLiveClientsForServer(serverId, filePath, type, "", true);
      this.noteUnheldSent(filePath);
    }
    for (const client of this.state.clients.values())
      if (client.isAlive())
        client.notify.flushWatched?.();
  }
  /**
   * #4532 gap 13: an event sent for `filePath` brought its live servers' view
   * up to date, so its {@link unheldStamps} record moves to the stat now (the
   * bytes hash is kept when the stat is the one already recorded), or goes
   * with the file (a Deleted event, or a path that cannot be statted). Without this, a sender that announces after it notifies
   * (#4742's head-move phase) had each path sent twice.
   */
  noteUnheldSent(filePath) {
    const key = normalizeMapKey(filePath);
    let stat2;
    try {
      stat2 = nodeFs2.statSync(filePath, { throwIfNoEntry: false });
    } catch {
      stat2 = void 0;
    }
    if (stat2 === void 0) {
      this.unheldStamps.delete(key);
      return;
    }
    const seen = this.unheldStamps.get(key);
    if (seen?.size === stat2.size && seen.mtimeMs === stat2.mtimeMs)
      return;
    this.unheldStamps.set(key, { size: stat2.size, mtimeMs: stat2.mtimeMs });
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
    if (this.checkDestroyed() || this.state.clients.size === 0)
      return;
    this.sendUnheldChanges(importTargets);
    const byServer = /* @__PURE__ */ new Map();
    for (const filePath of [...filePaths, ...importTargets]) {
      let stat2;
      try {
        stat2 = nodeFs2.statSync(filePath);
      } catch {
        continue;
      }
      for (const server of getServersForFileWithConfig(filePath)) {
        const entries = byServer.get(server.id) ?? [];
        entries.push({ filePath, stat: stat2 });
        byServer.set(server.id, entries);
      }
    }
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
   * debounced before the change pushes again.
   */
  sendUnheldChanges(filePaths) {
    const changed = [];
    const at = Date.now();
    for (const filePath of filePaths) {
      let stat2;
      try {
        stat2 = nodeFs2.statSync(filePath);
      } catch {
        continue;
      }
      const servers = getServersForFileWithConfig(filePath);
      if (!this.unheldBytesMoved(filePath, stat2, servers))
        continue;
      changed.push({ filePath, type: FILE_CHANGED });
      for (const client of this.liveClientsOf(servers, filePath))
        noteWorkspaceFilesChangedOnDisk(client.root, [normalizeMapKey(filePath)], at);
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
  unheldBytesMoved(filePath, stat2, servers) {
    const live = this.liveClientsOf(servers, filePath);
    if (live.every((client) => client.holds))
      return false;
    const key = normalizeMapKey(filePath);
    const seen = this.unheldStamps.get(key);
    if (seen?.size === stat2.size && seen.mtimeMs === stat2.mtimeMs)
      return false;
    let stamp = { size: stat2.size, mtimeMs: stat2.mtimeMs };
    if (stat2.size <= CONTENT_HASH_MAX_BYTES) {
      try {
        stamp = stampContentBytes(nodeFs2.readFileSync(filePath), stat2.mtimeMs);
      } catch (cause) {
        recordDegradationOnce({
          kind: "lsp-unheld-dependency-unreadable",
          subject: key,
          reason: `could not read a closed module to compare its bytes; a change of its stat is sent as a change: ${cause instanceof Error ? cause.message : String(cause)}`
        });
      }
    }
    this.unheldStamps.set(key, stamp);
    if (seen === void 0)
      return live.some((client) => watchedTypeForOpen(stat2.mtimeMs, client.launchedAt) === FILE_CREATED);
    return seen.sha256 === void 0 || seen.sha256 !== stamp.sha256;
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
        content = await fs7.readFile(filePath, "utf8");
      } catch {
        continue;
      }
      await this.touchFile(filePath, content, {
        diagnostics: "none",
        source: "head_move_primary",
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
    for (const changedPath of changedPaths) {
      const resolved = path12.resolve(changedPath);
      for (const server of this.serversWithLiveReaderRoots(resolved)) {
        const root = await this.clientRegistry.resolveServerRoot(server, resolved);
        if (!root)
          continue;
        const index = loadReverseDependencyIndexFromSnapshot({ cwd: root });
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
          // #3828 r3: only a target its caller queued as a save.
          saved: saved === true
        });
        return this.documentDrift.peek(filePath)?.fingerprint === fingerprintDocumentContent(content);
      },
      // #4503: the tracker's own `holdsDocument` answers this same question
      // (wired once, where the tracker is built), so the pass does not repeat
      // the wiring here.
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
    for (const client of this.state.clients.values()) {
      if (!client.isAlive())
        continue;
      if (documentIsOpenOn(client, filePath))
        return true;
    }
    return false;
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
   * Open a file in LSP (sends textDocument/didOpen)
   */
  async openFile(filePath, content, options) {
    if (this.checkDestroyed())
      return;
    const startedAt = Date.now();
    await this.withClientForFileUse(filePath, void 0, options?.spawnBudgetMs, async (spawned) => {
      const languageId = lspLanguageIdForFile(filePath);
      const sent = await spawned.client.notify.open(filePath, content, languageId, options?.preserveDiagnostics);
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
    if (typeof content === "string") {
      void this.announceToSiblings(filePath, content, contentHash2).catch((cause) => {
        incrementDegradationCount({
          kind: "lsp-sibling-announcement",
          subject: normalizeMapKey(filePath),
          reason: `sibling notification failed: ${String(cause)}`
        });
      });
    }
    const startedAt = Date.now();
    const touchAbortSignal = getAmbientAbortSignal();
    let fingerprintMemo;
    const contentFingerprint = () => fingerprintMemo ??= fingerprintDocumentContent(content);
    const hookDeadlineAt = options.hook !== void 0 && Object.hasOwn(HOOK_WALL_BUDGET_MS, options.hook) ? startedAt + HOOK_WALL_BUDGET_MS[options.hook] : void 0;
    const syncDeadlineAt = options.replyDeadlineAt === void 0 ? hookDeadlineAt : Math.min(options.replyDeadlineAt, hookDeadlineAt ?? Infinity);
    const normalizedPath = normalizeMapKey(filePath);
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
    const joinedSpawnServerIds = /* @__PURE__ */ new Set();
    const noteJoinedSpawn = (serverId, outcome) => {
      if (outcome === "cold-spawn-joined")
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
        this.getClientForFile(filePath, options.maxClientWaitMs, void 0, resolvedPrimaryRoots, waitSkipReasons, trustRefusedServerIds, noteJoinedSpawn),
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
      const entry = await this.getClientForFile(filePath, options.maxClientWaitMs, void 0, resolvedPrimaryRoots, waitSkipReasons, trustRefusedServerIds, noteJoinedSpawn);
      spawned = entry ? [entry] : [];
      serverCountAttempted = spawned.length > 0 ? 1 : getServersForFileWithConfig(filePath).length > 0 ? 1 : 0;
    }
    if (spawned.length === 0) {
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
      const notifySkippedServerIds = new Set(spawned.filter((entry) => !(options.resendUnchanged === true && serverTraits(entry.info).resendRecheck === "rechecks") && this.shouldSkipNotify(filePath, contentHash2, entry.info.id, entry.client)).map((entry) => entry.info.id));
      const notifySkipped = spawned.length > 0 && notifySkippedServerIds.size === spawned.length;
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
      const auxCoversThisContent = (serverId) => {
        const entry = spawnedByServerId.get(serverId);
        if (!entry || !isAuxiliary(entry.info))
          return false;
        return auxPublishedThisContent.has(serverId) || bindingMatchesTouchContent(entry.client.getDiagnosticBinding?.(filePath));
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
          const gated = isAuxiliary(entry.info) && clientKey !== void 0;
          let slot;
          if (gated && clientKey) {
            const barrierStartedAt = Date.now();
            await this.paceAuxNotify(clientKey, entry, filePath, queueWaitMs, {
              source,
              clientScope
            });
            const slotWaitMs = Math.max(0, queueWaitMs - (Date.now() - barrierStartedAt));
            const claim = await this.claimAuxNotifySlot(clientKey, entry, filePath, slotWaitMs);
            if ("outstandingMs" in claim) {
              notifyDeferredServerIds.push(entry.info.id);
              logLatency({
                type: "phase",
                phase: "lsp_notify_resync_deferred",
                filePath: normalizedPath,
                // The age of ANOTHER writer's outstanding write, not time this
                // caller spent (#5379).
                ageMs: claim.outstandingMs,
                metadata: {
                  serverId: entry.info.id,
                  source,
                  clientScope,
                  reason: "outstanding_write",
                  outstandingMs: claim.outstandingMs,
                  queueWaitMs
                }
              });
              return;
            }
            slot = claim;
          }
          let wrote;
          let rejected = false;
          try {
            const writeStartedAt = Date.now();
            const writePromise = entry.client.notify.open(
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
              contentHash2
            ).then((sent) => sent !== false);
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
              this.notifyWriteBackpressureStreak.delete(clientKey);
            this.markTouched(filePath, entry.info.id, entry.client);
          } else if (wrote === false) {
            supersededServerIds.push(entry.info.id);
          } else {
            notifyWriteTimedOutServerIds.push(entry.info.id);
            if (!rejected) {
              this.recordNotifyWriteBackpressure(clientKey, entry, filePath);
            }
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
      const isWarmupTouch = source === "lsp_sweep_warmup";
      let tsserverSyncConfirmed;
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
        if (!notifyWriteTimedOut && (options.collectDiagnostics === true || isWarmupTouch) && (clientScope === "primary" ? spawned.length === 1 : clientScope === "with-auxiliary") && primaryEntries.length === 1 && primaryEntries[0].client.serverId === "typescript" && getStrategy(primaryEntries[0].client.serverId, primaryEntries[0].client.getLaunchVariant?.()).silentOnClean === true) {
          try {
            const snapshots = await this.getCapabilitySnapshots(filePath);
            tsserverSyncEligible = classifyCascadeWaitTier(this, filePath, snapshots) === "tier3-silent";
          } catch {
          }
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
        const firstContactUnmeasuredServerIds = /* @__PURE__ */ new Set();
        const answeredForThisTouch = (entry) => {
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
        const perServerWaits = spawned.map((entry, entryIndex) => {
          if (hasTouchAuxiliaries && isAuxiliary(entry.info) && this.isAuxiliaryWaitDemoted(entry.info.id, entry.client.root ?? filePath)) {
            return Promise.resolve(void 0);
          }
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
              ...cancelOptions
            };
            return (!notifySkippedServerIds.has(entry.info.id) && Number.isFinite(baseline) ? entry.client.waitForDiagnostics(filePath, timeoutMs2, {
              minVersion: baseline,
              ...pullOnly && { pullOnly: true },
              ...isWarmupTouch && { pullSettleSource: "pull-warmup" },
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
              if (unanswered2 && !isAuxiliary(entry.info)) {
                expiredWaitServerIds.add(entry.info.id);
                const block = entry.client.readinessBlock?.();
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
        const primaryPhase = Promise.all(hasTouchAuxiliaries ? perServerWaits.filter((_, i) => !isAuxiliary(spawned[i].info)) : perServerWaits).then(() => {
        });
        const primaryDecided = tsserverSyncEligible ? (async () => {
          const primaryClient = primaryEntries[0].client;
          try {
            await withBudget(primaryPhase, readTsserverSyncGraceMs());
            const primaryDeadlineAt = waitArmedAt + perServerWaitTimeouts[spawned.indexOf(primaryEntries[0])];
            const answer = touchAbortSignal?.aborted === true ? void 0 : await attemptTsserverSyncDiagnostics(filePath, tsserverSyncChannel(primaryClient, syncDeadlineAt === void 0 ? primaryDeadlineAt : Math.min(primaryDeadlineAt, syncDeadlineAt), touchAbortSignal));
            if (answer === void 0) {
              await primaryPhase;
              return;
            }
            tsserverSyncConfirmed = answer;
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
            // #6013: when this aux's own wait ended, settled
            // either way, so the demotion measures it from the
            // notify.
            settledAt: Promise.allSettled([p]).then(() => Date.now()),
            serverId: spawned[i].info.id,
            client: spawned[i].client,
            baseline: diagnosticBaselines.get(spawned[i].client),
            budgetMs: perServerRaceBudgets[i],
            demoted: this.isAuxiliaryWaitDemoted(spawned[i].info.id, spawned[i].client.root ?? filePath),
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
              if (aux.demoted) {
                const demotedPublished = auxiliaryPublicationEvidence({
                  bindingMatchesContent: auxCoversThisContent(aux.serverId),
                  baseline: aux.baseline,
                  currentPathVersion: readPathVersion(aux.client),
                  earlierSendMayAnswer: auxEarlierSendMayAnswer(aux.serverId)
                });
                return {
                  serverId: aux.serverId,
                  outcome: deferredResyncServerIds.has(aux.serverId) ? "deferred" : "demoted",
                  publishedThisContent: demotedPublished,
                  publishedCount: auxPublishedCount(aux.client, demotedPublished),
                  owedSends: auxOwedSends(aux.serverId),
                  budgetMs,
                  elapsedMs: 0,
                  elapsedSinceNotifyMs: 0
                };
              }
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
              const currentPathVersion = readPathVersion(aux.client);
              const stampEvidence = {
                bindingMatchesContent: false,
                baseline: aux.baseline,
                currentPathVersion,
                raced
              };
              const publishedEvidence = auxiliaryPublicationEvidence({
                ...stampEvidence,
                earlierSendMayAnswer: auxEarlierSendMayAnswer(aux.serverId)
              });
              const stampUnbound = !publishedEvidence && auxiliaryPublicationEvidence(stampEvidence);
              const outcome = deferredResyncServerIds.has(aux.serverId) ? "deferred" : !raced ? "cut_off" : stampUnbound ? auxCoversThisContent(aux.serverId) ? "answered" : "unbound" : publishedEvidence ? "answered" : diedWaitServerIds.has(aux.serverId) ? "died" : abortedWaitServerIds.has(aux.serverId) ? "aborted" : "silent";
              const elapsedMs = Date.now() - auxWaitStartedAt;
              if (outcome !== "deferred") {
                this.noteAuxiliaryWait(`${aux.serverId}:${normalizeMapKey(aux.root)}`, budgetMs, (raced ? await aux.settledAt : Date.now()) - waitArmedAt);
              }
              return {
                serverId: aux.serverId,
                outcome,
                // #1493: carried into the coverage-gap policy so a silent
                // auxiliary that already published for these exact bytes is
                // not demoted. Logged too — it is the reason a `silent` row
                // did not narrow the touch.
                // #1586: through the one predicate, so this row and the merge
                // below cannot disagree about the same scanner.
                // #2914: binding-only by construction — the direct call
                // below is master's line; the stamp axis already decided
                // the outcome above and must not re-admit the row here.
                publishedThisContent: auxCoversThisContent(aux.serverId),
                publishedCount: auxPublishedCount(aux.client, publishedEvidence || auxCoversThisContent(aux.serverId)),
                // #6060 review F3: the backlog at the send, so a path
                // whose backlog stays is told from one that drains.
                owedSends: auxOwedSends(aux.serverId),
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
            o.outcome === "aborted" || o.outcome === "demoted") && // #2324 R2-A/R3-A: ast-grep's napi fallback is a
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
                markPendingAuxiliaryCoverage(filePath, [serverId], startedAt, void 0, void 0, captureAuxPublicationBacklog(auxWaits.find((aux) => aux.serverId === serverId)?.client, filePath));
              }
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
        })() : primaryDecided;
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
            const outcomes = auxEntries.map((entry) => {
              const baseline = diagnosticBaselines.get(entry.client);
              const currentPathVersion = readPathVersion(entry.client);
              const stampEvidence = {
                bindingMatchesContent: false,
                baseline,
                currentPathVersion
              };
              const publishedEvidence = auxiliaryPublicationEvidence({
                ...stampEvidence,
                earlierSendMayAnswer: auxEarlierSendMayAnswer(entry.info.id)
              });
              const stampUnbound = !publishedEvidence && auxiliaryPublicationEvidence(stampEvidence);
              return {
                serverId: entry.info.id,
                outcome: deferredResyncServerIds.has(entry.info.id) ? "deferred" : stampUnbound ? auxCoversThisContent(entry.info.id) ? "answered" : "unbound" : publishedEvidence ? "answered" : diedWaitServerIds.has(entry.info.id) ? "died" : abortedWaitServerIds.has(entry.info.id) ? "aborted" : "silent",
                // #2914: binding-only by construction — the direct call
                // below is master's line; the stamp axis already decided
                // the outcome above and must not re-admit the row here.
                publishedThisContent: auxCoversThisContent(entry.info.id),
                publishedCount: auxPublishedCount(entry.client, publishedEvidence || auxCoversThisContent(entry.info.id)),
                owedSends: auxOwedSends(entry.info.id),
                budgetMs: timeoutFor(entry.client.serverId),
                elapsedMs: waitedMs,
                elapsedSinceNotifyMs: waitedMs
              };
            });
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
        if (waitedMs + 20 >= timeoutMs || firstContactErroredServerIds.size > 0 || expiredWaitServerIds.size > 0) {
          const lapsed = waitedMs + 20 >= timeoutMs || [...expiredWaitServerIds].some((serverId) => !unlapsedWaitServerIds.has(serverId));
          const waited = spawned.filter((entry) => !deferredResyncServerIds.has(entry.info.id) && !diagnosticsUnsupportedServerIds.includes(entry.info.id));
          const unanswered2 = waited.filter((entry) => !answeredForThisTouch(entry));
          diagnosticsUnansweredServerIds = unanswered2.map((e) => e.info.id);
          diagnosticsUnansweredPrimaryServerIds = unanswered2.filter((entry) => !isAuxiliary(entry.info)).map((e) => e.info.id);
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
                return silentServerOf(entry, classifyServerWaitTier(entry.client.serverId, capabilities) === "tier3-silent", capabilities);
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
      const auxCoveredAtMerge = new Set(spawned.filter((entry) => auxCoversThisContent(entry.info.id)).map((entry) => entry.info.id));
      const uncoveredDeferredServerIds = notifyDeferredServerIds.filter((serverId) => !auxCoveredAtMerge.has(serverId));
      const staleWriteAuxiliaryServerIds = spawned.filter((entry) => isAuxiliary(entry.info) && notifyWriteTimedOutServerIds.includes(entry.info.id) && !auxCoveredAtMerge.has(entry.info.id)).map((entry) => entry.info.id);
      const unboundAuxiliaryServerIds = spawned.flatMap((entry) => auxEarlierSendMayAnswer(entry.info.id) && !auxCoveredAtMerge.has(entry.info.id) ? [entry.info.id] : []);
      const droppedAuxiliaryServerIds = /* @__PURE__ */ new Set([
        ...uncoveredDeferredServerIds,
        ...staleWriteAuxiliaryServerIds,
        ...unboundAuxiliaryServerIds
      ]);
      const answerAtMerge = options.collectDiagnostics ? new Map(spawned.map((entry) => [
        entry.client,
        {
          pathVersion: readPathVersion(entry.client),
          publishedAt: entry.client.getDiagnosticsPublishedAt?.(filePath)
        }
      ])) : void 0;
      const contributorDiags = spawned.map((entry) => options.collectDiagnostics ? entry.client.getDiagnostics(filePath) : []);
      const mergeCollected = (syncAnswer) => mergeLspDiagnostics([
        // #1459: a DEFERRED server's cache still holds the PREVIOUS
        // content's findings — the resync that would have cleared it never
        // ran. Merging them would report another revision's findings (and
        // its line numbers) as this touch's answer, the one hazard the
        // gate itself creates. Drop them; the gap is reported instead.
        // #1586: unless the scanner has since published for exactly these
        // bytes — `droppedAuxiliaryServerIds` is the one frozen answer the
        // coverage naming and the merged binding read too.
        ...spawned.flatMap((entry, entryIndex) => droppedAuxiliaryServerIds.has(entry.info.id) ? [] : attributeDiagnostics(entry.info.id, syncAnswer !== void 0 && entry === primaryEntries[0] ? syncAnswer : contributorDiags[entryIndex])),
        ...carriedAuxiliary.flatMap((entry) => attributeDiagnostics(entry.serverId, entry.diags))
      ]);
      let collected = options.collectDiagnostics ? mergeCollected(tsserverSyncConfirmed) : void 0;
      let syncConfirmed = tsserverSyncConfirmed !== void 0;
      const syncClient = primaryEntries[0]?.client;
      if (diagnosticsTimedOut && tsserverSyncEligible && // #5895 r11 (Greptile ALH-f): after the caller's abort no new wait
      // starts on this touch: an Escape must not buy a second wait. A
      // death still asks: the dead client refuses at once.
      // r12: the touch's own captured signal, never the ambient slot, which
      // the tool_result hook clears once the Escape resolves.
      touchAbortSignal?.aborted !== true && syncClient !== void 0 && collected !== void 0 && // #6015: the primary contributed nothing; an auxiliary's findings
      // beside it do not answer for the primary.
      syncClient.getDiagnostics(filePath).length === 0) {
        try {
          const syncResult = await attemptTsserverSyncDiagnostics(filePath, tsserverSyncChannel(syncClient, syncDeadlineAt, touchAbortSignal));
          if (syncResult !== void 0) {
            diagnosticsTimedOut = false;
            retractPrimaryTimeoutAttribution();
            syncConfirmed = true;
            collected = mergeCollected(syncResult);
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
      const verdict = resolveTouchVerdict({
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
          const merged = answerAtMerge?.get(entry.client);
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
      const content = await fs7.readFile(oldFilePath, "utf-8");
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
        { observe: false, watchedFileSink: this }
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
    const relOld = toPosix(path12.relative(cwd, oldFilePath)) || path12.basename(oldFilePath);
    const relNew = toPosix(path12.relative(cwd, newFilePath)) || path12.basename(newFilePath);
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
    const files2 = [.../* @__PURE__ */ new Set([...applied.files, oldFilePath, newFilePath])];
    if (options.mutationContext) {
      recordLspMutation(options.mutationContext, {
        results: [
          {
            ...applied,
            files: files2,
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
      files: files2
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
   * session (`isDemonstratedReady` — set by `touchFile` above): resolves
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
    if (this.checkDestroyed() || options.signal?.aborted) {
      return { performedWarmup: false, failedServerIds: [] };
    }
    const servers = getServersForFileWithConfig(representativeFile).filter((s) => !isAuxiliary(s));
    if (servers.length === 0) {
      return { performedWarmup: false, failedServerIds: [] };
    }
    const keys = await Promise.all(servers.map((server) => this.demonstratedReadyKeyFor(server, representativeFile)));
    const headOf = /* @__PURE__ */ new Map();
    const familyHead = servers.map((server) => {
      const preferredHead = server.fallbackFor === void 0 ? void 0 : headOf.get(server.fallbackFor);
      const head = preferredHead ?? server.id;
      headOf.set(server.id, head);
      return head;
    });
    const isColdAt = (i) => {
      const key = keys[i];
      if (key === void 0 || this.state.demonstratedReady.has(key)) {
        return false;
      }
      return !servers.some((_, j) => {
        const peerKey = keys[j];
        return peerKey !== void 0 && familyHead[j] === familyHead[i] && this.state.demonstratedReady.has(peerKey);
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
      if (this.state.demonstratedCold.has(key)) {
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
      const warmupAttempt = this.touchFile(representativeFile, content, {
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
    const warmedClients = keys.map((key) => key === void 0 ? void 0 : this.state.clients.get(key));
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
        if (key !== void 0 && failedServerIds.includes(servers[i].id) && this.state.clients.get(key) === warmedClients[i]) {
          this.state.demonstratedCold.add(key);
        }
      }
    }
    return {
      performedWarmup: true,
      failedServerIds,
      ...trustRefusedCause !== void 0 && { trustRefusedCause }
    };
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
    const root = path12.resolve(cwd);
    const sweepExcludedServerIds = /* @__PURE__ */ new Set([
      ...WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS,
      ...options.excludeServerIds ?? []
    ]);
    const { signal } = options;
    void this.sweepDocumentDrift().catch(() => {
    });
    const maxFiles = typeof options.maxFiles === "number" && Number.isFinite(options.maxFiles) && options.maxFiles > 0 ? Math.floor(options.maxFiles) : getMaxWorkspaceDiagnosticFiles();
    const files2 = options.files ? options.files.slice(0, maxFiles) : await collectWorkspaceDiagnosticFiles(root, maxFiles, signal);
    const perFileMs = (() => {
      const raw = Number(process.env.PI_LENS_LSP_WORKSPACE_PER_FILE_MS);
      return Number.isFinite(raw) && raw > 0 ? Math.min(raw, MAX_TIMER_DELAY_MS) : 15e3;
    })();
    const results = [];
    let completed = 0;
    let timedOutFiles = 0;
    let lastHeartbeat = Date.now();
    const workspaceDiagnosticsCacheCtx = createWorkspaceDiagnosticsCacheContext(root);
    const workspaceSweepScopeKey = buildScopeKey("all", [
      ...sweepExcludedServerIds
    ]);
    const touchScopedOpenDependencies = async (filePath) => {
      if (options.files === void 0)
        return true;
      const imports = workspaceDiagnosticsCacheCtx.importsFor(filePath);
      if (!imports)
        return false;
      const openImports = imports.filter((dependency) => this.hasLiveClientHoldingDocument(dependency));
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
          content = await fs7.readFile(dependency, "utf8");
        } catch {
          return;
        }
        await this.touchFile(dependency, content, {
          diagnostics: "none",
          source: "lens_diagnostics_full_dependency",
          clientScope: "all",
          excludeServerIds: await this.serverIdsNotHoldingDocument(dependency)
        });
      }));
      return !capped;
    };
    this.announceCreatedFiles([...files2, ...goPackageFilesToAnnounce(files2)], await importTargetsToAnnounce(root, files2.filter((filePath) => !workspaceDiagnosticsCacheCtx.servesClean(filePath, workspaceSweepScopeKey)), (filePath, scope) => workspaceDiagnosticsCacheCtx.noteImportScope(filePath, scope)));
    const cachedResults = [];
    const filesToTouch = [];
    const writeIndexByPath = /* @__PURE__ */ new Map();
    for (const filePath of files2) {
      writeIndexByPath.set(normalizeMapKey(filePath), options.nextWriteIndex?.());
      const cached = workspaceDiagnosticsCacheCtx.lookup(filePath, workspaceSweepScopeKey);
      if (cached && cached.binding.boundToCurrentDisk !== false) {
        const dependenciesConfirmed = await touchScopedOpenDependencies(filePath);
        if (dependenciesConfirmed)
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
        else
          filesToTouch.push(filePath);
      } else {
        filesToTouch.push(filePath);
      }
    }
    completed = cachedResults.length;
    if (cachedResults.length > 0) {
      options.onProgress?.(completed, files2.length);
    }
    const cacheServedKeys = new Set(cachedResults.map((result) => normalizeMapKey(result.filePath)));
    const supersededCacheKeys = /* @__PURE__ */ new Set();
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
        fileCount: files2.length,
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
        const contentHash2 = this.hashContent(content);
        const languageId = lspLanguageIdForFile(filePath);
        const preOpenAttempt = withDeadline((async () => {
          const { clients } = await this.getClientsForFile(filePath, sweepExcludedServerIds);
          for (const entry of clients) {
            let auxKey;
            if (isAuxiliary(entry.info)) {
              auxKey = await this.demonstratedReadyKeyFor(entry.info, filePath);
              if (auxKey && this.auxNotifyBacklogAtCeiling(auxKey, entry)) {
                continue;
              }
            }
            if (this.shouldSkipNotify(filePath, contentHash2, entry.info.id, entry.client) && (entry.client.getDiagnosticsVersionForPath?.(filePath) ?? 0) > 0) {
              continue;
            }
            try {
              const sent = await entry.client.notify.open(filePath, content, languageId);
              if (auxKey && sent !== false) {
                this.noteAuxNotifyIssued(auxKey, entry.client);
              }
            } catch {
            }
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
      options.onProgress?.(completed, files2.length);
    };
    const processFile = async (filePath) => {
      try {
        let content = contentCache.get(filePath);
        if (content === void 0) {
          noteScanStat(filePath);
          content = await nodeFs2.promises.readFile(filePath, "utf-8");
        }
        const attached = isWarmAttached() ? await tryWarmAttachedDiagnostics(filePath, content, perFileMs, "sweep") : void 0;
        if (attached && !attached.available) {
          await this.ensureWarmForSweep(filePath, { signal });
        }
        const answer = attached?.available ? dropExcludedServers(attached.response, sweepExcludedServerIds) : void 0;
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
        } : await withDeadline(this.touchFile(filePath, content, {
          diagnostics: "document",
          collectDiagnostics: true,
          clientScope: "all",
          source: "lens_diagnostics_full",
          // #584: opengrep's findings for a full sweep come from the
          // `opengrep-client.ts` CLI extractor (one project-wide scan,
          // cached, read via extractors.ts) instead — see the
          // `excludeServerIds` doc on `LSPTouchFileOptions`.
          excludeServerIds: sweepExcludedServerIds,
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
          fileRole: detectFileRole(filePath, content),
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
      options.onProgress?.(completed, files2.length);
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
            total: files2.length,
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
        if (this.checkDestroyed()) {
          markServiceDestroyed(group.files);
          return;
        }
        if (!isWarmAttached() && workspacePullEnabled && !group.multiServer) {
          const pullStartedAt = Date.now();
          const pulled = await this.tryWorkspacePull(group.files, perFileMs, cacheServedKeys);
          if (pulled) {
            for (const clean of pulled.extraClean) {
              supersededCacheKeys.add(normalizeMapKey(clean.filePath));
            }
            for (const result of [...pulled.results, ...pulled.extraClean]) {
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
            options.onProgress?.(completed, files2.length);
            return;
          }
        }
        const first = group.files[0];
        if (first && !isWarmAttached()) {
          const warmup = await this.ensureWarmForSweep(first, { signal });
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
            options.onProgress?.(completed, files2.length);
            return;
          }
          if (warmup.performedWarmup)
            options.onServerReady?.();
        }
        for (let chunkStart = 0; chunkStart < group.files.length; chunkStart += WORKSPACE_SWEEP_PREOPEN_CHUNK_SIZE) {
          if (signal?.aborted)
            return;
          if (this.checkDestroyed()) {
            markServiceDestroyed(group.files.slice(chunkStart));
            return;
          }
          const chunk = group.files.slice(chunkStart, chunkStart + WORKSPACE_SWEEP_PREOPEN_CHUNK_SIZE);
          await preOpenGroupFiles(chunk);
          for (const filePath of chunk) {
            if (signal?.aborted)
              return;
            if (this.checkDestroyed()) {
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
        filesChecked: files2.length,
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
      if (pullAnsweredFiles.has(result.filePath) && result.contentHash === void 0) {
        workspaceDiagnosticsCacheCtx.forget(result.filePath);
        continue;
      }
      workspaceDiagnosticsCacheCtx.record(result.filePath, workspaceSweepScopeKey, result.diagnostics, scannedAt, result.contentHash, scannedSizeByFile.get(result.filePath), scannedAtByFile.get(result.filePath));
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
      const spawned = await this.getClientForFile(first, perFileMs);
      if (!spawned)
        return void 0;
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
      return { results, extraClean };
    } catch {
      return void 0;
    }
  }
  /**
   * Get all diagnostics across all tracked files (for cascade checking)
   */
  async getAllDiagnostics(excludeServerIds) {
    const all = /* @__PURE__ */ new Map();
    const bindingsByPath = /* @__PURE__ */ new Map();
    const now = Date.now();
    for (const [_key, client] of this.state.clients) {
      const trackedPaths = client.getTrackedDiagnosticPaths();
      const missingPaths = /* @__PURE__ */ new Set();
      await Promise.all(trackedPaths.map(async (filePath) => {
        try {
          await nodeFs2.promises.access(filePath);
        } catch {
          missingPaths.add(filePath);
        }
      }));
      client.pruneDiagnostics((filePath, ts) => missingPaths.has(filePath) && !nodeFs2.existsSync(filePath) || now - ts > CASCADE_DIAGNOSTICS_TTL_MS);
      if (excludeServerIds?.has(client.serverId))
        continue;
      const clientDiags = client.getAllDiagnostics();
      for (const [filePath, entry] of clientDiags) {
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
    for (const [key, token] of this.outstandingAuxNotifyWrites) {
      this.releaseOutstandingAuxNotifyWrite(key, token);
    }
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
    for (const [key, token] of this.outstandingAuxNotifyWrites) {
      this.releaseOutstandingAuxNotifyWrite(key, token);
    }
    this.notifyStallDemotions.clear();
    this.auxNotifyDrainLatencyEwma.clear();
    this.auxNotifyInflight.clear();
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
  importTargetsToAnnounce,
  goPackageFilesToAnnounce,
  getLspBudgetIdleTimeoutMs,
  shouldShortenLspIdleTimeout,
  classifyDefect,
  classifyDiagnostic,
  MAX_BLOCKING_RULE_COMPLEXITY,
  isOverlyBroadPattern,
  isStructuredRule,
  calculateRuleComplexity,
  buildEffectiveAstGrepCatalog,
  isRuleIgnoredForPath,
  isOptInAuxiliaryServerId,
  enabledAuxiliaryLspServerIds,
  configDisabledAuxiliaryLspServerIds,
  auxiliaryServersNotRun,
  auxiliaryNotRunSentences,
  findAuxiliaryProfileForSource,
  dropExcludedServers,
  applyAuxiliarySuppressions,
  retagAuxiliaryDiagnostics,
  armDeferredLspWork,
  registerDeferredLspWork,
  SERVER_CONFIG_FILE_NAMES,
  BELOW_ROOT_CONFIG_FILE_NAMES,
  groupFilesByPrimaryServer,
  runPerServerGroups,
  STALE_LINE_MARKER,
  PAST_EOF_STALE_MARKER,
  demotePastEofDiagnostics,
  resyncDocumentOnPastEof,
  Text,
  writeOrderToken,
  WriteOrderingGuard,
  inlineBlockerSourceOf,
  inlineBlockerSources,
  inlineBlockerLines,
  isCrossFileBlocker,
  anchorsForDiagnostic,
  hasAnyDispositionMarks,
  hasStrictDispositionMarks,
  getDisposition,
  resetDeferredDispositions,
  applyDispositions,
  applyWeakDispositions,
  applyDispositionsMultiFile,
  applyWeakDispositionsMultiFile,
  trustedCitedOwnerContent,
  cachedAnchorMarks,
  deferRunnerFindings,
  requeueRunnerFindings,
  drainPendingRunnerFindings,
  isRunnerRecheckQueued,
  dropStaleRunnerFindings,
  resetPendingRunnerFindings,
  pendingRunnerFindingsSize,
  sessionsDir,
  sessionStateFileName,
  isBlocking,
  setSessionLanguages,
  recordRunner,
  widgetDiagnosticUri,
  recordDiagnostics,
  classifyDiagnosticTier,
  recordDeferredRunnerOutcome,
  getWidgetDeferredCoverageOwed,
  reconcileScanDiagnostics,
  reconcileCorrelatedScanDiagnostics,
  reconcileStaleWidgetFiles,
  reconcileStaleWidgetDependencyBlockers,
  getWidgetBlockingFilesForSweep,
  markWidgetFileBlockersStale,
  drainRenderedDependencyDriftFilePaths,
  incrementWidgetDependencyDriftDelivery,
  retireWidgetDependencyDriftBlockers,
  getFileDiagnosticSummaries,
  getSuppressedDiagnostics,
  countRetainedSuppressedRows,
  retireWidgetCitedRows,
  logCascade,
  resetCascadeTierSessionState,
  peekOutstandingCascadeTouches,
  demoteLanguageServerRows,
  demoteInferredProjectSweepResults,
  createLazyImport,
  loadLspService,
  tryWarmAttachedDiagnostics,
  tryWarmAttachedCodeActions,
  isWarmAttached,
  adaptLspService,
  getLSPService,
  peekLSPService,
  resetLSPService,
  notifyExternalFileChange,
  resyncGitChangedFiles,
  hasAuxiliaryLspPublishedForRoot
};
