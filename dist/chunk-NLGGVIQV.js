import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  convertLspDiagnostics,
  createBusPublisher,
  createLiveBusEmitter,
  isBusPublishEnabled,
  lineContentHash
} from "./chunk-ESIBBOZR.js";
import {
  collectForwardImportMtimes
} from "./chunk-66W4RVUF.js";
import {
  exceedsLspSyncLimits,
  goPackageFiles,
  isGoSourceFile,
  lineTextAt
} from "./chunk-JLRXH3UO.js";
import {
  resolveSessionConfigRoot
} from "./chunk-NQELZLCJ.js";
import {
  findLocalOpengrepConfig,
  findLocalTyposConfig,
  isServerDisabled
} from "./chunk-BI6BTWWV.js";
import {
  defineSessionStore
} from "./chunk-KA3X5C2X.js";
import {
  ANY_POSITION,
  displayedMessage,
  findingClassKey,
  findingIdentity,
  foldedFindingIdentity,
  messageIsCutWhenDisplayed,
  messageWithoutRulePrefix,
  normalizeMessage,
  normalizeRuleId,
  retainRecordedFindings,
  stableFindingId
} from "./chunk-SIF2NEGD.js";
import {
  IN_FLIGHT_REASON,
  hasUsableResult,
  semanticFor
} from "./chunk-XZQX7QPD.js";
import {
  getAstGrepRuleSources
} from "./chunk-B4S27HJM.js";
import {
  findLocalZizmorConfig
} from "./chunk-CME6VUSD.js";
import {
  readFileContent
} from "./chunk-Z3CXADAH.js";
import {
  jsonObjectStore,
  readDurableStore,
  recordDurableStoreFault
} from "./chunk-RGZVJ7X6.js";
import {
  js_yaml_default
} from "./chunk-WHH2H52H.js";
import {
  getGlobalPiLensDir,
  getProjectDataDir,
  isIgnoredByGitignoreLines
} from "./chunk-LXWVPSRW.js";
import {
  PathKeyedMap,
  compareOrdinal,
  ignoreBaseDir,
  isSubagentSession,
  resolveOnePiLensConfigDocument,
  resolvePiLensConfig
} from "./chunk-532IIGQB.js";
import {
  hashFileBytes,
  incrementDegradationCount,
  recordDegradationOnce
} from "./chunk-2K3MBIZS.js";
import {
  configSearchDirs,
  freshnessFromMtime,
  getPiLensGlobalConfigPath,
  holdsCanonicalProjectConfig,
  statFindingPath
} from "./chunk-TJKH47KH.js";
import {
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getLogLimit,
  getProcessSingleton,
  logLatency
} from "./chunk-NNAUY4RR.js";
import {
  positiveIntEnv
} from "./chunk-IUOGRQO4.js";
import {
  R,
  isUnderDir,
  isWindowsPath,
  isWithinIdentity,
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeMapKey,
  pathToUri,
  pathsEqual,
  relativeInside,
  toPosix,
  toProjectRelativePath
} from "./chunk-VKQI3QBW.js";
import {
  BoundedFifoMap,
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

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

// dist/clients/widget-state.js
import { readFileSync as readFileSync3 } from "node:fs";
import { stat } from "node:fs/promises";

// dist/clients/lsp-budget.js
var DEFAULT_LSP_BUDGET_IDLE_TIMEOUT_MS = 6e4;
function getLspBudgetIdleTimeoutMs() {
  return positiveIntEnv("PI_LENS_LSP_BUDGET_IDLE_TIMEOUT_MS", DEFAULT_LSP_BUDGET_IDLE_TIMEOUT_MS);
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
function isSecretDiagnostic(d) {
  return d.defectClass === "secrets" || classifyDefect(d.rule, d.tool, d.message) === "secrets";
}

// dist/clients/dispatch/rule-ignores.js
import * as path2 from "node:path";

// dist/clients/dispatch/runners/yaml-rule-parser.js
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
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
    entries = fs.readdirSync(ruleDir, { withFileTypes: true }).sort((a, b2) => compareOrdinal(a.name, b2.name));
  } catch {
    return [];
  }
  const files2 = [];
  for (const entry of entries) {
    const full = path.join(ruleDir, entry.name);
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
      content = fs.readFileSync(file, "utf-8");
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
    hash.update(path.relative(ruleDir, file));
    hash.update("\0");
    try {
      hash.update(fs.readFileSync(file));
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
  if (!fs.existsSync(ruleDir)) {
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
      const stat2 = fs.statSync(file);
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
    if (!source.exists)
      continue;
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
  const pathApi = isWindowsPath(root) || isWindowsPath(filePath) ? path2.win32 : path2.posix;
  const relative2 = relativeInside(root, filePath, pathApi);
  const outsideRoot = relative2 === void 0;
  const displayPath = toPosix(outsideRoot ? filePath : relative2);
  return patterns.some((pattern) => (!outsideRoot || !toPosix(pattern).endsWith("/**")) && R(displayPath, pattern, { dot: true }));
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
    const m2 = (standaloneOnly ? NOSEMGREP_STANDALONE_RE : NOSEMGREP_RE).exec(text);
    if (!m2)
      return false;
    if (m2[1] === void 0)
      return true;
    return m2[1].split(",").map((s) => s.trim()).filter(Boolean).includes(ruleId);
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
function enabledAuxiliaryLspServerIds(getFlag, filePath) {
  if (shouldDegradeAuxiliaryLsp() || isSubagentSession())
    return [];
  return AUXILIARY_LSP_PROFILES.flatMap((p) => isEnabledByConfiguration(p, getFlag, filePath) ? [p.serverId] : []);
}
function configDisabledAuxiliaryLspServerIds(getFlag, filePath) {
  return new Set(AUXILIARY_LSP_PROFILES.flatMap((p) => p.enabledByDefault && (!isEnabledByConfiguration(p, getFlag, filePath) || filePath !== void 0 && isServerDisabled(p.serverId, filePath)) ? [p.serverId] : []));
}
function enabledDefaultAuxiliaryServerIds(notRunServerIds) {
  return AUXILIARY_LSP_PROFILES.flatMap((p) => p.enabledByDefault && !notRunServerIds?.has(p.serverId) ? [p.serverId] : []);
}
function enabledOptInAuxiliaryLspServerIds(getFlag, filePath) {
  return new Set(AUXILIARY_LSP_PROFILES.flatMap((p) => !p.enabledByDefault && isEnabledByConfiguration(p, getFlag, filePath) ? [p.serverId] : []));
}
var WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS = /* @__PURE__ */ new Set(["opengrep"]);
function canGoUnasked(serverId) {
  return isOptInAuxiliaryServerId(serverId) || WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS.has(serverId);
}
function isAuxiliarySwitchedOff(serverId, getFlag, filePath) {
  if (isServerDisabled(serverId, filePath))
    return true;
  const profile = AUXILIARY_LSP_PROFILES.find((p) => p.serverId === serverId);
  return getFlag !== void 0 && profile !== void 0 && !isEnabledByConfiguration(profile, getFlag, filePath);
}
function auxiliaryServersNotRun(getFlag, filePath) {
  return /* @__PURE__ */ new Set([
    ...configDisabledAuxiliaryLspServerIds(getFlag, filePath),
    ...enabledOptInAuxiliaryLspServerIds(getFlag, filePath)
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
function isEnabledByConfiguration(profile, getFlag, filePath) {
  if (!profile.enabledByDefault) {
    return profile.optInFlag !== void 0 && getFlag(profile.optInFlag, filePath) === true;
  }
  return !(profile.killSwitchFlag && getFlag(profile.killSwitchFlag, filePath) === true);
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
  for (const [i, d] of diagnostics.entries()) {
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
    d.tool = profile.tool;
    d.semantic = profile.semantic(rawLspDiags[i], { blockingAllowed });
    if (d.semantic !== "blocking" && d.severity === "error") {
      d.reportedSeverity = "error";
      d.severity = "warning";
    }
    const defectClass = profile.defectClass?.(rawLspDiags[i]);
    if (defectClass)
      d.defectClass = defectClass;
  }
  return suppressedIndices.size ? diagnostics.filter((_2, i) => !suppressedIndices.has(i)) : diagnostics;
}

// dist/clients/diagnostic-line-freshness.js
import * as fs2 from "node:fs";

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
  const fd = fs2.openSync(filePath, "r");
  try {
    const buffer = Buffer.allocUnsafe(Math.min(NEWLINE_SCAN_CHUNK_BYTES, sizeBytes) || 1);
    let newlineCount = 0;
    let position = 0;
    while (position < sizeBytes) {
      const bytesRead = fs2.readSync(fd, buffer, 0, buffer.length, position);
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
    fs2.closeSync(fd);
  }
}
function getCachedLineCount(filePath, cache = sharedLineCountCache) {
  let stat2;
  try {
    stat2 = fs2.statSync(filePath);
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
    sizeBytes = fs2.statSync(args.filePath).size;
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
function findingsPastEof(args) {
  const cited = args.findings.flatMap((finding) => {
    const line = args.lineOf(finding);
    return line === void 0 ? [] : [{ finding, line }];
  });
  if (cited.length === 0)
    return [];
  const { diagnostics } = demotePastEofDiagnostics({
    store: args.store,
    cwd: args.cwd,
    filePath: args.filePath,
    diagnostics: cited.map(({ line }) => ({ line })),
    ...args.resync && { resync: args.resync }
  });
  return cited.flatMap(({ finding }, i) => diagnostics[i]?.stale === true ? [finding] : []);
}
function resyncDocumentOnPastEof(filePath) {
  void (async () => {
    try {
      const [{ getOwnedLspService }, content] = await Promise.all([
        import("./chunk-OC3E2XPH.js"),
        fs2.promises.readFile(filePath, "utf-8")
      ]);
      await getOwnedLspService().openFile(filePath, content, {
        preserveDiagnostics: false,
        // Its stored findings lie past the end of this very text.
        resendUnchanged: true
      });
    } catch {
    }
  })();
}

// node_modules/@earendil-works/pi-tui/node_modules/marked/lib/marked.esm.js
function A() {
  return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
}
var R2 = A();
function j(l3) {
  R2 = l3;
}
var z = { exec: () => null };
function I(l3) {
  let e = [];
  return (t) => {
    let n = Math.max(0, Math.min(3, t - 1)), s = e[n];
    return s || (s = l3(n), e[n] = s), s;
  };
}
function k(l3, e = "") {
  let t = typeof l3 == "string" ? l3 : l3.source, n = { replace: (s, r) => {
    let i = typeof r == "string" ? r : r.source;
    return i = i.replace(m.caret, "$1"), t = t.replace(s, i), n;
  }, getRegex: () => new RegExp(t, e) };
  return n;
}
var Oe = ((l3 = "") => {
  try {
    return !!new RegExp("(?<=1)(?<!1)" + l3);
  } catch {
    return false;
  }
})();
var m = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] +\S/, listReplaceTask: /^\[[ xX]\] +/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (l3) => new RegExp(`^( {0,3}${l3})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: I((l3) => new RegExp(`^ {0,${l3}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: I((l3) => new RegExp(`^ {0,${l3}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`)), fencesBeginRegex: I((l3) => new RegExp(`^ {0,${l3}}(?:\`\`\`|~~~)`)), headingBeginRegex: I((l3) => new RegExp(`^ {0,${l3}}#`)), htmlBeginRegex: I((l3) => new RegExp(`^ {0,${l3}}<(?:[a-z].*>|!--)`, "i")), blockquoteBeginRegex: I((l3) => new RegExp(`^ {0,${l3}}>`)) };
var Te = /^(?:[ \t]*(?:\n|$))+/;
var we = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
var ye = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/;
var q = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
var Pe = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/;
var U = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
var oe = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/;
var ae = k(oe).replace(/bull/g, U).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex();
var Se = k(oe).replace(/bull/g, U).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex();
var K = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/;
var _e = /^[^\n]+/;
var W = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/;
var $e = k(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", W).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex();
var Le = k(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, U).getRegex();
var Q = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
var X = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
var Ee = k("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", X).replace("tag", Q).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex();
var le = (l3) => k(K).replace("hr", q).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", l3).replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Q).getRegex();
var ze = le(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/);
var Me = le(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/);
var Ae = k(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Me).getRegex();
var J = { blockquote: Ae, code: we, def: $e, fences: ye, heading: Pe, hr: q, html: Ee, lheading: ae, list: Le, newline: Te, paragraph: ze, table: z, text: _e };
var se = k("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", q).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Q).getRegex();
var Ie = { ...J, lheading: Se, table: se, paragraph: k(K).replace("hr", q).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", se).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Q).getRegex() };
var Ce = { ...J, html: k(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", X).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: z, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: k(K).replace("hr", q).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", ae).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() };
var Be = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
var De = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
var ue = /^( {2,}|\\)\n(?!\s*$)/;
var qe = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
var _ = /[\p{P}\p{S}]/u;
var C = /[\s\p{P}\p{S}]/u;
var v = /[^\s\p{P}\p{S}]/u;
var ve = k(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, C).getRegex();
var He = /[\p{Pi}\p{Ps}"']/u;
var pe = /(?!~)[\p{P}\p{S}]/u;
var Ze = /(?!~)[\s\p{P}\p{S}]/u;
var Ge = /(?:[^\s\p{P}\p{S}]|~)/u;
var Qe = k(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", Oe ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex();
var ce = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/;
var Ne = k(ce, "u").replace(/punct/g, _).getRegex();
var je = k(ce, "u").replace(/punct/g, pe).getRegex();
var Fe = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/;
var Ue = k(Fe, "u").replace(/openQuote/g, He).replace(/punct/g, _).getRegex();
var he = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
var Ke = k(he, "gu").replace(/notPunctSpace/g, v).replace(/punctSpace/g, C).replace(/punct/g, _).getRegex();
var We = k(he, "gu").replace(/notPunctSpace/g, Ge).replace(/punctSpace/g, Ze).replace(/punct/g, pe).getRegex();
var Xe = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)";
var Je = k(Xe, "gu").replace(/notPunctSpace/g, v).replace(/punctSpace/g, C).replace(/punct/g, _).getRegex();
var Ve = k("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, v).replace(/punctSpace/g, C).replace(/punct/g, _).getRegex();
var Ye = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)";
var et = k(Ye, "gu").replace(/notPunctSpace/g, v).replace(/punctSpace/g, C).replace(/punct/g, _).getRegex();
var tt = k(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, _).getRegex();
var nt = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)";
var rt = k(nt, "gu").replace(/notPunctSpace/g, v).replace(/punctSpace/g, C).replace(/punct/g, _).getRegex();
var st = k(/\\(punct)/, "gu").replace(/punct/g, _).getRegex();
var it = k(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
var ot = k(X).replace("(?:-->|$)", "-->").getRegex();
var at = k("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", ot).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
var G = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/;
var lt = k(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label", G).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex();
var ke = k(/^!?\[(label)\]\[(ref)\]/).replace("label", G).replace("ref", W).getRegex();
var de = k(/^!?\[(ref)\](?:\[\])?/).replace("ref", W).getRegex();
var ut = k("reflink|nolink(?!\\()", "g").replace("reflink", ke).replace("nolink", de).getRegex();
var ie = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
var V = { _backpedal: z, anyPunctuation: st, autolink: it, blockSkip: Qe, br: ue, code: De, del: z, delLDelim: z, delRDelim: z, emStrongLDelim: Ne, emStrongRDelimAst: Ke, emStrongRDelimUnd: Ve, escape: Be, link: lt, nolink: de, punctuation: ve, reflink: ke, reflinkSearch: ut, tag: at, text: qe, url: z };
var pt = { ...V, emStrongLDelim: Ue, emStrongRDelimAst: Je, emStrongRDelimUnd: et, link: k(/^!?\[(label)\]\((.*?)\)/).replace("label", G).getRegex(), reflink: k(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", G).getRegex() };
var F = { ...V, emStrongRDelimAst: We, emStrongLDelim: je, delLDelim: tt, delRDelim: rt, url: k(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", ie).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: k(/^(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", ie).getRegex() };
var ct = { ...F, br: k(ue).replace("{2,}", "*").getRegex(), text: k(F.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() };
var H = { normal: J, gfm: Ie, pedantic: Ce };
var B = { normal: V, gfm: F, breaks: ct, pedantic: pt };
var ht = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var ge = (l3) => ht[l3];
function T(l3, e) {
  if (e) {
    if (m.escapeTest.test(l3)) return l3.replace(m.escapeReplace, ge);
  } else if (m.escapeTestNoEncode.test(l3)) return l3.replace(m.escapeReplaceNoEncode, ge);
  return l3;
}
function Y(l3) {
  try {
    l3 = encodeURI(l3).replace(m.percentDecode, "%");
  } catch {
    return null;
  }
  return l3;
}
function ee(l3, e) {
  let t = l3.replace(m.findPipe, (r, i, o) => {
    let u = false, a = i;
    for (; --a >= 0 && o[a] === "\\"; ) u = !u;
    return u ? "|" : " |";
  }), n = t.split(m.splitPipe), s = 0;
  if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), e) if (n.length > e) n.splice(e);
  else for (; n.length < e; ) n.push("");
  for (; s < n.length; s++) n[s] = n[s].trim().replace(m.slashPipe, "|");
  return n;
}
function $(l3, e, t) {
  let n = l3.length;
  if (n === 0) return "";
  let s = 0;
  for (; s < n; ) {
    let r = l3.charAt(n - s - 1);
    if (r === e && !t) s++;
    else if (r !== e && t) s++;
    else break;
  }
  return l3.slice(0, n - s);
}
function te(l3) {
  let e = l3.split(`
`), t = e.length - 1;
  for (; t >= 0 && m.blankLine.test(e[t]); ) t--;
  return e.length - t <= 2 ? l3 : e.slice(0, t + 1).join(`
`);
}
function fe(l3, e) {
  if (l3.indexOf(e[1]) === -1) return -1;
  let t = 0;
  for (let n = 0; n < l3.length; n++) if (l3[n] === "\\") n++;
  else if (l3[n] === e[0]) t++;
  else if (l3[n] === e[1] && (t--, t < 0)) return n;
  return t > 0 ? -2 : -1;
}
function me(l3, e = 0) {
  let t = e, n = "";
  for (let s of l3) if (s === "	") {
    let r = 4 - t % 4;
    n += " ".repeat(r), t += r;
  } else n += s, t++;
  return n;
}
function xe(l3, e, t, n, s) {
  let r = e.href, i = e.title || null, o = l3[1].replace(s.other.outputLinkReplace, "$1"), u = l3[0].charAt(0) === "!";
  n.state.inLink = true;
  let a = n.state.linkEmitted, p = n.state.inRawBlock;
  n.state.linkEmitted = false;
  let c = n.inlineTokens(o), h = n.state.linkEmitted;
  if (n.state.linkEmitted = a, n.state.inLink = false, !u) {
    if (h) {
      n.state.inRawBlock = p;
      return;
    }
    n.state.linkEmitted = true;
  }
  return { type: u ? "image" : "link", raw: t, href: r, title: i, text: o, tokens: c };
}
function kt(l3, e, t) {
  let n = l3.match(t.other.indentCodeCompensation);
  if (n === null) return e;
  let s = n[1];
  return e.split(`
`).map((r) => {
    let i = r.match(t.other.beginningSpace);
    if (i === null) return r;
    let [o] = i;
    return o.length >= s.length ? r.slice(s.length) : r;
  }).join(`
`);
}
var y = class {
  options;
  rules;
  lexer;
  constructor(e) {
    this.options = e || R2;
  }
  space(e) {
    let t = this.rules.block.newline.exec(e);
    if (t && t[0].length > 0) return { type: "space", raw: t[0] };
  }
  code(e) {
    let t = this.rules.block.code.exec(e);
    if (t) {
      let n = this.options.pedantic ? t[0] : te(t[0]), s = n.replace(this.rules.other.codeRemoveIndent, "");
      return { type: "code", raw: n, codeBlockStyle: "indented", text: s };
    }
  }
  fences(e) {
    let t = this.rules.block.fences.exec(e);
    if (t) {
      let n = t[0], s = kt(n, t[3] || "", this.rules);
      return { type: "code", raw: n, lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2], text: s };
    }
  }
  heading(e) {
    let t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        let s = $(n, "#");
        (this.options.pedantic || !s || this.rules.other.endingSpaceChar.test(s)) && (n = s.trim());
      }
      return { type: "heading", raw: $(t[0], `
`), depth: t[1].length, text: n, tokens: this.lexer.inline(n) };
    }
  }
  hr(e) {
    let t = this.rules.block.hr.exec(e);
    if (t) return { type: "hr", raw: $(t[0], `
`) };
  }
  blockquote(e) {
    let t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = $(t[0], `
`).split(`
`), s = "", r = "", i = [];
      for (; n.length > 0; ) {
        let o = false, u = [], a;
        for (a = 0; a < n.length; a++) if (this.rules.other.blockquoteStart.test(n[a])) u.push(n[a]), o = true;
        else if (!o) u.push(n[a]);
        else break;
        n = n.slice(a);
        let p = u.join(`
`), c = p.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${p}` : p, r = r ? `${r}
${c}` : c;
        let h = this.lexer.state.top;
        if (this.lexer.state.top = true, this.lexer.blockTokens(c, i, true), this.lexer.state.top = h, n.length === 0) break;
        let d = i.at(-1);
        if (d?.type === "code") break;
        if (d?.type === "blockquote") {
          let O = d, g = n.join(`
`), w = O.raw + `
` + g.replace(this.rules.other.blockquoteSetextReplace2, ""), E = this.blockquote(w);
          i[i.length - 1] = E, s = `${s}
${g}`, r = r.substring(0, r.length - O.text.length) + E.text;
          break;
        } else if (d?.type === "list") {
          let O = d, g = O.raw + `
` + n.join(`
`), w = this.list(g);
          i[i.length - 1] = w, s = s.substring(0, s.length - d.raw.length) + w.raw, r = r.substring(0, r.length - O.raw.length) + w.raw, n = g.substring(i.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return { type: "blockquote", raw: s, tokens: i, text: r };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim(), s = n.length > 1, r = { type: "list", raw: "", ordered: s, start: s ? +n.slice(0, -1) : "", loose: false, items: [] };
      n = s ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = s ? n : "[*+-]");
      let i = this.rules.other.listItemRegex(n), o = false;
      for (; e; ) {
        let a = false, p = "", c = "";
        if (!(t = i.exec(e)) || this.rules.block.hr.test(e)) break;
        p = t[0], e = e.substring(p.length);
        let h = me(t[2].split(`
`, 1)[0], t[1].length), d = e.split(`
`, 1)[0], O = !h.trim(), g = 0;
        if (this.options.pedantic ? (g = 2, c = h.trimStart()) : O ? g = t[1].length + 1 : (g = h.search(this.rules.other.nonSpaceChar), g = g > 4 ? 1 : g, c = h.slice(g), g += t[1].length), O && this.rules.other.blankLine.test(d) && (p += d + `
`, e = e.substring(d.length + 1), a = true), !a) {
          let w = this.rules.other.nextBulletRegex(g), E = this.rules.other.hrRegex(g), ne = this.rules.other.fencesBeginRegex(g), re = this.rules.other.headingBeginRegex(g), be = this.rules.other.htmlBeginRegex(g), Re = this.rules.other.blockquoteBeginRegex(g);
          for (; e; ) {
            let N = e.split(`
`, 1)[0], D;
            if (d = N, this.options.pedantic ? (d = d.replace(this.rules.other.listReplaceNesting, "  "), D = d) : D = d.replace(this.rules.other.tabCharGlobal, "    "), ne.test(d) || re.test(d) || be.test(d) || Re.test(d) || w.test(d) || E.test(d)) break;
            if (D.search(this.rules.other.nonSpaceChar) >= g || !d.trim()) c += `
` + D.slice(g);
            else {
              if (O || h.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || ne.test(h) || re.test(h) || E.test(h)) break;
              c += `
` + d;
            }
            O = !d.trim(), p += N + `
`, e = e.substring(N.length + 1), h = D.slice(g);
          }
        }
        r.loose || (o ? r.loose = true : this.rules.other.doubleBlankLine.test(p) && (o = true)), r.items.push({ type: "list_item", raw: p, task: !!this.options.gfm && this.rules.other.listIsTask.test(c), loose: false, text: c, tokens: [] }), r.raw += p;
      }
      let u = r.items.at(-1);
      if (u) u.raw = u.raw.trimEnd(), u.text = u.text.trimEnd();
      else return;
      r.raw = r.raw.trimEnd();
      for (let a of r.items) if (this.lexer.state.top = false, a.tokens = this.lexer.blockTokens(a.text, []), !r.loose) {
        let p = a.tokens.filter((h) => h.type === "space"), c = p.length > 0 && p.some((h) => this.rules.other.anyLine.test(h.raw));
        r.loose = c;
      }
      for (let a of r.items) {
        let p = a.tokens[0];
        if (a.task && (p?.type === "text" || p?.type === "paragraph")) {
          a.text = a.text.replace(this.rules.other.listReplaceTask, ""), p.raw = p.raw.replace(this.rules.other.listReplaceTask, ""), p.text = p.text.replace(this.rules.other.listReplaceTask, "");
          for (let h = this.lexer.inlineQueue.length - 1; h >= 0; h--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[h].src)) {
            this.lexer.inlineQueue[h].src = this.lexer.inlineQueue[h].src.replace(this.rules.other.listReplaceTask, "");
            break;
          }
          let c = this.rules.other.listTaskCheckbox.exec(a.raw);
          if (c) {
            let h = { type: "checkbox", raw: c[0] + " ", checked: c[0] !== "[ ]" };
            a.checked = h.checked, r.loose ? a.tokens[0] && ["paragraph", "text"].includes(a.tokens[0].type) && "tokens" in a.tokens[0] && a.tokens[0].tokens ? (a.tokens[0].raw = h.raw + a.tokens[0].raw, a.tokens[0].text = h.raw + a.tokens[0].text, a.tokens[0].tokens.unshift(h)) : a.tokens.unshift({ type: "paragraph", raw: h.raw, text: h.raw, tokens: [h] }) : a.tokens.unshift(h);
          }
        } else a.task && (a.task = false);
      }
      if (r.loose) for (let a of r.items) {
        a.loose = true;
        for (let p of a.tokens) p.type === "text" && (p.type = "paragraph");
      }
      return r;
    }
  }
  html(e) {
    let t = this.rules.block.html.exec(e);
    if (t) {
      let n = te(t[0]);
      return { type: "html", block: true, raw: n, pre: t[1] === "pre" || t[1] === "script" || t[1] === "style", text: n };
    }
  }
  def(e) {
    let t = this.rules.block.def.exec(e);
    if (t) {
      let n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), s = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return { type: "def", tag: n, raw: $(t[0], `
`), href: s, title: r };
    }
  }
  table(e) {
    let t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
    let n = ee(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), r = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], i = { type: "table", raw: $(t[0], `
`), header: [], align: [], rows: [] };
    if (n.length === s.length) {
      for (let o of s) this.rules.other.tableAlignRight.test(o) ? i.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? i.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? i.align.push("left") : i.align.push(null);
      for (let o = 0; o < n.length; o++) i.header.push({ text: n[o], tokens: this.lexer.inline(n[o]), header: true, align: i.align[o] });
      for (let o of r) i.rows.push(ee(o, i.header.length).map((u, a) => ({ text: u, tokens: this.lexer.inline(u), header: false, align: i.align[a] })));
      return i;
    }
  }
  lheading(e) {
    let t = this.rules.block.lheading.exec(e);
    if (t) {
      let n = t[1].trim();
      return { type: "heading", raw: $(t[0], `
`), depth: t[2].charAt(0) === "=" ? 1 : 2, text: n, tokens: this.lexer.inline(n) };
    }
  }
  paragraph(e) {
    let t = this.rules.block.paragraph.exec(e);
    if (t) {
      let n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
      return { type: "paragraph", raw: t[0], text: n, tokens: this.lexer.inline(n) };
    }
  }
  text(e) {
    let t = this.rules.block.text.exec(e);
    if (t) return { type: "text", raw: t[0], text: t[0], tokens: this.lexer.inline(t[0]) };
  }
  escape(e) {
    let t = this.rules.inline.escape.exec(e);
    if (t) return { type: "escape", raw: t[0], text: t[1] };
  }
  tag(e) {
    let t = this.rules.inline.tag.exec(e);
    if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t[0] };
  }
  link(e) {
    let t = this.rules.inline.link.exec(e);
    if (t) {
      let n = t[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
        if (!this.rules.other.endAngleBracket.test(n)) return;
        let i = $(n.slice(0, -1), "\\");
        if ((n.length - i.length) % 2 === 0) return;
      } else {
        let i = fe(t[2], "()");
        if (i === -2) return;
        if (i > -1) {
          let u = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + i;
          t[2] = t[2].substring(0, i), t[0] = t[0].substring(0, u).trim(), t[3] = "";
        }
      }
      let s = t[2], r = "";
      if (this.options.pedantic) {
        let i = this.rules.other.pedanticHrefTitle.exec(s);
        i && (s = i[1], r = i[3]);
      } else r = t[3] ? t[3].slice(1, -1) : "";
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), xe(t, { href: s && s.replace(this.rules.inline.anyPunctuation, "$1"), title: r && r.replace(this.rules.inline.anyPunctuation, "$1") }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      let s = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), r = t[s.toLowerCase()];
      if (!r) {
        let i = n[0].charAt(0);
        return { type: "text", raw: i, text: i };
      }
      return xe(n, r, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let s = this.rules.inline.emStrongLDelim.exec(e);
    if (!s || !s[1] && !s[2] && !s[3] && !s[4] || s[4] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(s[1] || s[3] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      let i = [...s[0]].length - 1, o, u, a = i, p = 0, c = s[0][0], h = n === c, d = c === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (d.lastIndex = 0, t = t.slice(-1 * e.length + i); (s = d.exec(t)) !== null; ) {
        if (o = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !o) continue;
        if (u = [...o].length, s[3] || s[4]) {
          a += u;
          continue;
        } else if (s[5] || s[6]) {
          if (i % 3 && !((i + u) % 3)) {
            p += u;
            continue;
          }
          if (h) break;
        }
        if (a -= u, a > 0) continue;
        u = Math.min(u, u + a + p);
        let O = [...s[0]][0].length, g = e.slice(0, i + s.index + O + u);
        if (Math.min(i, u) % 2) {
          let E = g.slice(1, -1);
          return { type: "em", raw: g, text: E, tokens: this.lexer.inlineTokens(E) };
        }
        let w = g.slice(2, -2);
        return { type: "strong", raw: g, text: w, tokens: this.lexer.inlineTokens(w) };
      }
    }
  }
  codespan(e) {
    let t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " "), s = this.rules.other.nonSpaceChar.test(n), r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return s && r && (n = n.substring(1, n.length - 1)), { type: "codespan", raw: t[0], text: n };
    }
  }
  br(e) {
    let t = this.rules.inline.br.exec(e);
    if (t) return { type: "br", raw: t[0] };
  }
  del(e, t, n = "") {
    let s = this.rules.inline.delLDelim.exec(e);
    if (!s) return;
    if (!(s[1] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      let i = [...s[0]].length - 1, o, u, a = i, p = this.rules.inline.delRDelim;
      for (p.lastIndex = 0, t = t.slice(-1 * e.length + i); (s = p.exec(t)) !== null; ) {
        if (o = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !o || (u = [...o].length, u !== i)) continue;
        if (s[3] || s[4]) {
          a += u;
          continue;
        }
        if (a -= u, a > 0) continue;
        u = Math.min(u, u + a);
        let c = [...s[0]][0].length, h = e.slice(0, i + s.index + c + u), d = h.slice(i, -i);
        return { type: "del", raw: h, text: d, tokens: this.lexer.inlineTokens(d) };
      }
    }
  }
  autolink(e) {
    let t = this.rules.inline.autolink.exec(e);
    if (t) {
      let n, s;
      return t[2] === "@" ? (n = t[1], s = "mailto:" + n) : (n = t[1], s = n), { type: "link", raw: t[0], text: n, href: s, tokens: [{ type: "text", raw: n, text: n }] };
    }
  }
  url(e) {
    let t;
    if (t = this.rules.inline.url.exec(e)) {
      let n, s;
      if (t[2] === "@") n = t[0], s = "mailto:" + n;
      else {
        let r;
        do
          r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (r !== t[0]);
        n = t[0], t[1] === "www." ? s = "http://" + t[0] : s = t[0];
      }
      return { type: "link", raw: t[0], text: n, href: s, tokens: [{ type: "text", raw: n, text: n }] };
    }
  }
  inlineText(e) {
    let t = this.rules.inline.text.exec(e);
    if (t) {
      let n = this.lexer.state.inRawBlock;
      return { type: "text", raw: t[0], text: t[0], escaped: n };
    }
  }
};
var x = class l {
  tokens;
  options;
  state;
  inlineQueue;
  tokenizer;
  constructor(e) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || R2, this.options.tokenizer = this.options.tokenizer || new y(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, linkEmitted: false, top: true };
    let t = { other: m, block: H.normal, inline: B.normal };
    this.options.pedantic ? (t.block = H.pedantic, t.inline = B.pedantic) : this.options.gfm && (t.block = H.gfm, this.options.breaks ? t.inline = B.breaks : t.inline = B.gfm), this.tokenizer.rules = t;
  }
  static get rules() {
    return { block: H, inline: B };
  }
  static lex(e, t) {
    return new l(t).lex(e);
  }
  static lexInline(e, t) {
    return new l(t).inlineTokens(e);
  }
  lex(e) {
    e = e.replace(m.carriageReturn, `
`), this.blockTokens(e, this.tokens);
    for (let t = 0; t < this.inlineQueue.length; t++) {
      let n = this.inlineQueue[t];
      this.inlineTokens(n.src, n.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, t = [], n = false) {
    this.tokenizer.lexer = this, this.options.pedantic && (e = e.replace(m.tabCharGlobal, "    ").replace(m.spaceLine, ""));
    let s = 1 / 0;
    for (; e; ) {
      if (e.length < s) s = e.length;
      else {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
      let r;
      if (this.options.extensions?.block?.some((o) => (r = o.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), true) : false)) continue;
      if (r = this.tokenizer.space(e)) {
        e = e.substring(r.raw.length);
        let o = t.at(-1);
        r.raw.length === 1 && o !== void 0 ? o.raw += `
` : t.push(r);
        continue;
      }
      if (r = this.tokenizer.code(e)) {
        e = e.substring(r.raw.length);
        let o = t.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.at(-1).src = o.text) : t.push(r);
        continue;
      }
      if (r = this.tokenizer.fences(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.heading(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.hr(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.blockquote(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.list(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.html(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.def(e)) {
        e = e.substring(r.raw.length);
        let o = t.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.raw, this.inlineQueue.at(-1).src = o.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = { href: r.href, title: r.title }, t.push(r));
        continue;
      }
      if (r = this.tokenizer.table(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      if (r = this.tokenizer.lheading(e)) {
        e = e.substring(r.raw.length), t.push(r);
        continue;
      }
      let i = e;
      if (this.options.extensions?.startBlock) {
        let o = 1 / 0, u = e.slice(1), a;
        this.options.extensions.startBlock.forEach((p) => {
          a = p.call({ lexer: this }, u), typeof a == "number" && a >= 0 && (o = Math.min(o, a));
        }), o < 1 / 0 && o >= 0 && (i = e.substring(0, o + 1));
      }
      if (this.state.top && (r = this.tokenizer.paragraph(i))) {
        let o = t.at(-1);
        n && o?.type === "paragraph" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
        continue;
      }
      if (r = this.tokenizer.text(e)) {
        e = e.substring(r.raw.length);
        let o = t.at(-1);
        o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + r.raw, o.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : t.push(r);
        continue;
      }
      if (e) {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
    }
    return this.state.top = true, t;
  }
  inline(e, t = []) {
    return this.inlineQueue.push({ src: e, tokens: t }), t;
  }
  linkInText(e) {
    if (!e.includes("[")) return false;
    let t = this.tokenizer.rules.inline.link;
    for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return true;
    for (let n of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
      let s = n[0], r = s.lastIndexOf("[");
      if (!(s.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, s.slice(r + 1, -1))) && !(r > 1 && this.linkInText(s.slice(1, r - 1)))) return true;
    }
    return false;
  }
  inlineTokens(e, t = []) {
    this.tokenizer.lexer = this;
    let n = e;
    if (this.tokens.links && e.includes("[")) {
      let o = this.tokenizer.rules.inline.reflinkSearch, u = (a) => {
        let p = a.lastIndexOf("[");
        if (!Object.hasOwn(this.tokens.links, a.slice(p + 1, -1))) return a;
        if (p > 1 && a.charAt(0) !== "!") {
          let c = a.slice(1, p - 1);
          if (this.linkInText(c)) return "[" + c.replace(o, u) + "][" + "a".repeat(a.length - p - 2) + "]";
        }
        return "[" + "a".repeat(a.length - 2) + "]";
      };
      n = n.replace(o, u);
    }
    n = n.replace(this.tokenizer.rules.inline.anyPunctuation, (o) => "+".repeat(o.length)), n = n.replace(this.tokenizer.rules.inline.blockSkip, (o, u, a) => {
      let p = a ? a.length : 0;
      return o.slice(0, p) + "[" + "a".repeat(o.length - p - 2) + "]";
    }), n = this.options.hooks?.emStrongMask?.call({ lexer: this }, n) ?? n;
    let s = false, r = "", i = 1 / 0;
    for (; e; ) {
      if (e.length < i) i = e.length;
      else {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
      s || (r = ""), s = false;
      let o;
      if (this.options.extensions?.inline?.some((a) => (o = a.call({ lexer: this }, e, t)) ? (e = e.substring(o.raw.length), t.push(o), true) : false)) continue;
      if (o = this.tokenizer.escape(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.tag(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.link(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.reflink(e, this.tokens.links)) {
        e = e.substring(o.raw.length);
        let a = t.at(-1);
        o.type === "text" && a?.type === "text" ? (a.raw += o.raw, a.text += o.text) : t.push(o);
        continue;
      }
      if (o = this.tokenizer.emStrong(e, n, r)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.codespan(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.br(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.del(e, n, r)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (o = this.tokenizer.autolink(e)) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      if (!this.state.inLink && (o = this.tokenizer.url(e))) {
        e = e.substring(o.raw.length), t.push(o);
        continue;
      }
      let u = e;
      if (this.options.extensions?.startInline) {
        let a = 1 / 0, p = e.slice(1), c;
        this.options.extensions.startInline.forEach((h) => {
          c = h.call({ lexer: this }, p), typeof c == "number" && c >= 0 && (a = Math.min(a, c));
        }), a < 1 / 0 && a >= 0 && (u = e.substring(0, a + 1));
      }
      if (o = this.tokenizer.inlineText(u)) {
        e = e.substring(o.raw.length), o.raw.slice(-1) !== "_" && (r = o.raw.slice(-1)), s = true;
        let a = t.at(-1);
        a?.type === "text" ? (a.raw += o.raw, a.text += o.text) : t.push(o);
        continue;
      }
      if (e) {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
    }
    return t;
  }
  infiniteLoopError(e) {
    let t = "Infinite loop on byte: " + e;
    if (this.options.silent) console.error(t);
    else throw new Error(t);
  }
};
var P = class {
  options;
  parser;
  constructor(e) {
    this.options = e || R2;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    let s = (t || "").match(m.notSpaceStart)?.[0], r = e.replace(m.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + T(s) + '">' + (n ? r : T(r, true)) + `</code></pre>
` : "<pre><code>" + (n ? r : T(r, true)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  def(e) {
    return "";
  }
  heading({ tokens: e, depth: t }) {
    return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    let t = e.ordered, n = e.start, s = "";
    for (let o = 0; o < e.items.length; o++) {
      let u = e.items[o];
      s += this.listitem(u);
    }
    let r = t ? "ol" : "ul", i = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + r + i + `>
` + s + "</" + r + `>
`;
  }
  listitem(e) {
    return `<li>${this.parser.parse(e.tokens)}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let t = "", n = "";
    for (let r = 0; r < e.header.length; r++) n += this.tablecell(e.header[r]);
    t += this.tablerow({ text: n });
    let s = "";
    for (let r = 0; r < e.rows.length; r++) {
      let i = e.rows[r];
      n = "";
      for (let o = 0; o < i.length; o++) n += this.tablecell(i[o]);
      s += this.tablerow({ text: n });
    }
    return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + s + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
    return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
  }
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${T(e, true)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    let s = this.parser.parseInline(n), r = Y(e);
    if (r === null) return s;
    e = r;
    let i = '<a href="' + e + '"';
    return t && (i += ' title="' + T(t) + '"'), i += ">" + s + "</a>", i;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    let r = Y(e);
    if (r === null) return T(n);
    e = r;
    let i = `<img src="${e}" alt="${T(n)}"`;
    return t && (i += ` title="${T(t)}"`), i += ">", i;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : T(e.text);
  }
};
var L = class {
  strong({ text: e }) {
    return e;
  }
  em({ text: e }) {
    return e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e }) {
    return e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e }) {
    return "" + e;
  }
  image({ text: e }) {
    return "" + e;
  }
  br() {
    return "";
  }
  checkbox({ raw: e }) {
    return e;
  }
};
var b = class l2 {
  options;
  renderer;
  textRenderer;
  constructor(e) {
    this.options = e || R2, this.options.renderer = this.options.renderer || new P(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new L();
  }
  static parse(e, t) {
    return new l2(t).parse(e);
  }
  static parseInline(e, t) {
    return new l2(t).parseInline(e);
  }
  parse(e) {
    this.renderer.parser = this;
    let t = "";
    for (let n = 0; n < e.length; n++) {
      let s = e[n];
      if (this.options.extensions?.renderers?.[s.type]) {
        let i = s, o = this.options.extensions.renderers[i.type].call({ parser: this }, i);
        if (o !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(i.type)) {
          t += o || "";
          continue;
        }
      }
      let r = s;
      switch (r.type) {
        case "space": {
          t += this.renderer.space(r);
          break;
        }
        case "hr": {
          t += this.renderer.hr(r);
          break;
        }
        case "heading": {
          t += this.renderer.heading(r);
          break;
        }
        case "code": {
          t += this.renderer.code(r);
          break;
        }
        case "table": {
          t += this.renderer.table(r);
          break;
        }
        case "blockquote": {
          t += this.renderer.blockquote(r);
          break;
        }
        case "list": {
          t += this.renderer.list(r);
          break;
        }
        case "checkbox": {
          t += this.renderer.checkbox(r);
          break;
        }
        case "html": {
          t += this.renderer.html(r);
          break;
        }
        case "def": {
          t += this.renderer.def(r);
          break;
        }
        case "paragraph": {
          t += this.renderer.paragraph(r);
          break;
        }
        case "text": {
          t += this.renderer.text(r);
          break;
        }
        default: {
          let i = 'Token with "' + r.type + '" type was not found.';
          if (this.options.silent) return console.error(i), "";
          throw new Error(i);
        }
      }
    }
    return t;
  }
  parseInline(e, t = this.renderer) {
    this.renderer.parser = this;
    let n = "";
    for (let s = 0; s < e.length; s++) {
      let r = e[s];
      if (this.options.extensions?.renderers?.[r.type]) {
        let o = this.options.extensions.renderers[r.type].call({ parser: this }, r);
        if (o !== false || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
          n += o || "";
          continue;
        }
      }
      let i = r;
      switch (i.type) {
        case "escape": {
          n += t.text(i);
          break;
        }
        case "html": {
          n += t.html(i);
          break;
        }
        case "link": {
          n += t.link(i);
          break;
        }
        case "image": {
          n += t.image(i);
          break;
        }
        case "checkbox": {
          n += t.checkbox(i);
          break;
        }
        case "strong": {
          n += t.strong(i);
          break;
        }
        case "em": {
          n += t.em(i);
          break;
        }
        case "codespan": {
          n += t.codespan(i);
          break;
        }
        case "br": {
          n += t.br(i);
          break;
        }
        case "del": {
          n += t.del(i);
          break;
        }
        case "text": {
          n += t.text(i);
          break;
        }
        default: {
          let o = 'Token with "' + i.type + '" type was not found.';
          if (this.options.silent) return console.error(o), "";
          throw new Error(o);
        }
      }
    }
    return n;
  }
};
var S = class {
  options;
  block;
  constructor(e) {
    this.options = e || R2;
  }
  static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
  static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
  preprocess(e) {
    return e;
  }
  postprocess(e) {
    return e;
  }
  processAllTokens(e) {
    return e;
  }
  emStrongMask(e) {
    return e;
  }
  provideLexer(e = this.block) {
    return e ? x.lex : x.lexInline;
  }
  provideParser(e = this.block) {
    return e ? b.parse : b.parseInline;
  }
};
var Z = class {
  defaults = A();
  options = this.setOptions;
  parse = this.parseMarkdown(true);
  parseInline = this.parseMarkdown(false);
  Parser = b;
  Renderer = P;
  TextRenderer = L;
  Lexer = x;
  Tokenizer = y;
  Hooks = S;
  constructor(...e) {
    this.use(...e);
  }
  walkTokens(e, t) {
    let n = [];
    for (let s of e) switch (n = n.concat(t.call(this, s)), s.type) {
      case "table": {
        let r = s;
        for (let i of r.header) n = n.concat(this.walkTokens(i.tokens, t));
        for (let i of r.rows) for (let o of i) n = n.concat(this.walkTokens(o.tokens, t));
        break;
      }
      case "list": {
        let r = s;
        n = n.concat(this.walkTokens(r.items, t));
        break;
      }
      default: {
        let r = s;
        this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach((i) => {
          let o = r[i].flat(1 / 0);
          n = n.concat(this.walkTokens(o, t));
        }) : r.tokens && (n = n.concat(this.walkTokens(r.tokens, t)));
      }
    }
    return n;
  }
  use(...e) {
    let t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      let s = { ...n };
      if (s.async = this.defaults.async || s.async || false, n.extensions && (n.extensions.forEach((r) => {
        if (!r.name) throw new Error("extension name required");
        if ("renderer" in r) {
          let i = t.renderers[r.name];
          i ? t.renderers[r.name] = function(...o) {
            let u = r.renderer.apply(this, o);
            return u === false && (u = i.apply(this, o)), u;
          } : t.renderers[r.name] = r.renderer;
        }
        if ("tokenizer" in r) {
          if (!r.level || r.level !== "block" && r.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
          let i = t[r.level];
          i ? i.unshift(r.tokenizer) : t[r.level] = [r.tokenizer], r.start && (r.level === "block" ? t.startBlock ? t.startBlock.push(r.start) : t.startBlock = [r.start] : r.level === "inline" && (t.startInline ? t.startInline.push(r.start) : t.startInline = [r.start]));
        }
        "childTokens" in r && r.childTokens && (t.childTokens[r.name] = r.childTokens);
      }), s.extensions = t), n.renderer) {
        let r = this.defaults.renderer || new P(this.defaults);
        for (let i in n.renderer) {
          if (!(i in r)) throw new Error(`renderer '${i}' does not exist`);
          if (["options", "parser"].includes(i)) continue;
          let o = i, u = n.renderer[o], a = r[o];
          r[o] = (...p) => {
            let c = u.apply(r, p);
            return c === false && (c = a.apply(r, p)), c || "";
          };
        }
        s.renderer = r;
      }
      if (n.tokenizer) {
        let r = this.defaults.tokenizer || new y(this.defaults);
        for (let i in n.tokenizer) {
          if (!(i in r)) throw new Error(`tokenizer '${i}' does not exist`);
          if (["options", "rules", "lexer"].includes(i)) continue;
          let o = i, u = n.tokenizer[o], a = r[o];
          r[o] = (...p) => {
            let c = u.apply(r, p);
            return c === false && (c = a.apply(r, p)), c;
          };
        }
        s.tokenizer = r;
      }
      if (n.hooks) {
        let r = this.defaults.hooks || new S();
        for (let i in n.hooks) {
          if (!(i in r)) throw new Error(`hook '${i}' does not exist`);
          if (["options", "block"].includes(i)) continue;
          let o = i, u = n.hooks[o], a = r[o];
          S.passThroughHooks.has(i) ? r[o] = (p) => {
            if (this.defaults.async && S.passThroughHooksRespectAsync.has(i)) return (async () => {
              let h = await u.call(r, p);
              return a.call(r, h);
            })();
            let c = u.call(r, p);
            return a.call(r, c);
          } : r[o] = (...p) => {
            if (this.defaults.async) return (async () => {
              let h = await u.apply(r, p);
              return h === false && (h = await a.apply(r, p)), h;
            })();
            let c = u.apply(r, p);
            return c === false && (c = a.apply(r, p)), c;
          };
        }
        s.hooks = r;
      }
      if (n.walkTokens) {
        let r = this.defaults.walkTokens, i = n.walkTokens;
        s.walkTokens = function(o) {
          let u = [];
          return u.push(i.call(this, o)), r && (u = u.concat(r.call(this, o))), u;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return x.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return b.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, s) => {
      let r = { ...s }, i = { ...this.defaults, ...r }, o = this.onError(!!i.silent, !!i.async);
      if (this.defaults.async === true && r.async === false) return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null) return o(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string") return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      if (i.hooks && (i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
        let u = i.hooks ? await i.hooks.preprocess(n) : n, p = await (i.hooks ? await i.hooks.provideLexer(e) : e ? x.lex : x.lexInline)(u, i), c = i.hooks ? await i.hooks.processAllTokens(p) : p;
        i.walkTokens && await Promise.all(this.walkTokens(c, i.walkTokens));
        let d = await (i.hooks ? await i.hooks.provideParser(e) : e ? b.parse : b.parseInline)(c, i);
        return i.hooks ? await i.hooks.postprocess(d) : d;
      })().catch(o);
      try {
        i.hooks && (n = i.hooks.preprocess(n));
        let a = (i.hooks ? i.hooks.provideLexer(e) : e ? x.lex : x.lexInline)(n, i);
        i.hooks && (a = i.hooks.processAllTokens(a)), i.walkTokens && this.walkTokens(a, i.walkTokens);
        let c = (i.hooks ? i.hooks.provideParser(e) : e ? b.parse : b.parseInline)(a, i);
        return i.hooks && (c = i.hooks.postprocess(c)), c;
      } catch (u) {
        return o(u);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        let s = "<p>An error occurred:</p><pre>" + T(n.message + "", true) + "</pre>";
        return t ? Promise.resolve(s) : s;
      }
      if (t) return Promise.reject(n);
      throw n;
    };
  }
};
var M = new Z();
function f(l3, e) {
  return M.parse(l3, e);
}
f.options = f.setOptions = function(l3) {
  return M.setOptions(l3), f.defaults = M.defaults, j(f.defaults), f;
};
f.getDefaults = A;
f.defaults = R2;
function dt(...l3) {
  return M.use(...l3), f.defaults = M.defaults, j(f.defaults), f;
}
f.use = dt;
f.walkTokens = function(l3, e) {
  return M.walkTokens(l3, e);
};
f.parseInline = M.parseInline;
f.Parser = b;
f.parser = b.parse;
f.Renderer = P;
f.TextRenderer = L;
f.Lexer = x;
f.lexer = x.lex;
f.Tokenizer = y;
f.Hooks = S;
f.parse = f;
var nn = f.options;
var rn = f.setOptions;
var sn = f.walkTokens;
var on = f.parseInline;
var ln = b.parse;
var un = x.lex;

// node_modules/get-east-asian-width/lookup-data.js
var ambiguousMinimalCodePoint = 161;
var ambiguousMaximumCodePoint = 1114109;
var ambiguousRanges = [161, 161, 164, 164, 167, 168, 170, 170, 173, 174, 176, 180, 182, 186, 188, 191, 198, 198, 208, 208, 215, 216, 222, 225, 230, 230, 232, 234, 236, 237, 240, 240, 242, 243, 247, 250, 252, 252, 254, 254, 257, 257, 273, 273, 275, 275, 283, 283, 294, 295, 299, 299, 305, 307, 312, 312, 319, 322, 324, 324, 328, 331, 333, 333, 338, 339, 358, 359, 363, 363, 462, 462, 464, 464, 466, 466, 468, 468, 470, 470, 472, 472, 474, 474, 476, 476, 593, 593, 609, 609, 708, 708, 711, 711, 713, 715, 717, 717, 720, 720, 728, 731, 733, 733, 735, 735, 768, 879, 913, 929, 931, 937, 945, 961, 963, 969, 1025, 1025, 1040, 1103, 1105, 1105, 8208, 8208, 8211, 8214, 8216, 8217, 8220, 8221, 8224, 8226, 8228, 8231, 8240, 8240, 8242, 8243, 8245, 8245, 8251, 8251, 8254, 8254, 8308, 8308, 8319, 8319, 8321, 8324, 8364, 8364, 8451, 8451, 8453, 8453, 8457, 8457, 8467, 8467, 8470, 8470, 8481, 8482, 8486, 8486, 8491, 8491, 8531, 8532, 8539, 8542, 8544, 8555, 8560, 8569, 8585, 8585, 8592, 8601, 8632, 8633, 8658, 8658, 8660, 8660, 8679, 8679, 8704, 8704, 8706, 8707, 8711, 8712, 8715, 8715, 8719, 8719, 8721, 8721, 8725, 8725, 8730, 8730, 8733, 8736, 8739, 8739, 8741, 8741, 8743, 8748, 8750, 8750, 8756, 8759, 8764, 8765, 8776, 8776, 8780, 8780, 8786, 8786, 8800, 8801, 8804, 8807, 8810, 8811, 8814, 8815, 8834, 8835, 8838, 8839, 8853, 8853, 8857, 8857, 8869, 8869, 8895, 8895, 8978, 8978, 9312, 9449, 9451, 9547, 9552, 9587, 9600, 9615, 9618, 9621, 9632, 9633, 9635, 9641, 9650, 9651, 9654, 9655, 9660, 9661, 9664, 9665, 9670, 9672, 9675, 9675, 9678, 9681, 9698, 9701, 9711, 9711, 9733, 9734, 9737, 9737, 9742, 9743, 9756, 9756, 9758, 9758, 9792, 9792, 9794, 9794, 9824, 9825, 9827, 9829, 9831, 9834, 9836, 9837, 9839, 9839, 9886, 9887, 9919, 9919, 9926, 9933, 9935, 9939, 9941, 9953, 9955, 9955, 9960, 9961, 9963, 9969, 9972, 9972, 9974, 9977, 9979, 9980, 9982, 9983, 10045, 10045, 10102, 10111, 11094, 11097, 12872, 12879, 57344, 63743, 65024, 65039, 65533, 65533, 127232, 127242, 127248, 127277, 127280, 127337, 127344, 127373, 127375, 127376, 127387, 127404, 917760, 917999, 983040, 1048573, 1048576, 1114109];
var fullwidthMinimalCodePoint = 12288;
var fullwidthMaximumCodePoint = 65510;
var fullwidthRanges = [12288, 12288, 65281, 65376, 65504, 65510];
var wideMinimalCodePoint = 4352;
var wideMaximumCodePoint = 262141;
var wideRanges = [4352, 4447, 8986, 8987, 9001, 9002, 9193, 9196, 9200, 9200, 9203, 9203, 9725, 9726, 9748, 9749, 9776, 9783, 9800, 9811, 9855, 9855, 9866, 9871, 9875, 9875, 9889, 9889, 9898, 9899, 9917, 9918, 9924, 9925, 9934, 9934, 9940, 9940, 9962, 9962, 9970, 9971, 9973, 9973, 9978, 9978, 9981, 9981, 9989, 9989, 9994, 9995, 10024, 10024, 10060, 10060, 10062, 10062, 10067, 10069, 10071, 10071, 10133, 10135, 10160, 10160, 10175, 10175, 11035, 11036, 11088, 11088, 11093, 11093, 11904, 11929, 11931, 12019, 12032, 12245, 12272, 12287, 12289, 12350, 12353, 12438, 12441, 12543, 12549, 12591, 12593, 12686, 12688, 12773, 12783, 12830, 12832, 12871, 12880, 42124, 42128, 42182, 43360, 43388, 44032, 55203, 63744, 64255, 65040, 65049, 65072, 65106, 65108, 65126, 65128, 65131, 94176, 94180, 94192, 94198, 94208, 101589, 101631, 101662, 101760, 101874, 110576, 110579, 110581, 110587, 110589, 110590, 110592, 110882, 110898, 110898, 110928, 110930, 110933, 110933, 110948, 110951, 110960, 111355, 119552, 119638, 119648, 119670, 126980, 126980, 127183, 127183, 127374, 127374, 127377, 127386, 127488, 127490, 127504, 127547, 127552, 127560, 127568, 127569, 127584, 127589, 127744, 127776, 127789, 127797, 127799, 127868, 127870, 127891, 127904, 127946, 127951, 127955, 127968, 127984, 127988, 127988, 127992, 128062, 128064, 128064, 128066, 128252, 128255, 128317, 128331, 128334, 128336, 128359, 128378, 128378, 128405, 128406, 128420, 128420, 128507, 128591, 128640, 128709, 128716, 128716, 128720, 128722, 128725, 128728, 128732, 128735, 128747, 128748, 128756, 128764, 128992, 129003, 129008, 129008, 129292, 129338, 129340, 129349, 129351, 129535, 129648, 129660, 129664, 129674, 129678, 129734, 129736, 129736, 129741, 129756, 129759, 129770, 129775, 129784, 131072, 196605, 196608, 262141];

// node_modules/get-east-asian-width/utilities.js
var isInRange = (ranges, codePoint) => {
  let low = 0;
  let high = Math.floor(ranges.length / 2) - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const i = mid * 2;
    if (codePoint < ranges[i]) {
      high = mid - 1;
    } else if (codePoint > ranges[i + 1]) {
      low = mid + 1;
    } else {
      return true;
    }
  }
  return false;
};

// node_modules/get-east-asian-width/lookup.js
var commonCjkCodePoint = 19968;
var [wideFastPathStart, wideFastPathEnd] = /* @__PURE__ */ findWideFastPathRange(wideRanges);
function findWideFastPathRange(ranges) {
  let fastPathStart = ranges[0];
  let fastPathEnd = ranges[1];
  for (let index = 0; index < ranges.length; index += 2) {
    const start = ranges[index];
    const end = ranges[index + 1];
    if (commonCjkCodePoint >= start && commonCjkCodePoint <= end) {
      return [start, end];
    }
    if (end - start > fastPathEnd - fastPathStart) {
      fastPathStart = start;
      fastPathEnd = end;
    }
  }
  return [fastPathStart, fastPathEnd];
}
var isAmbiguous = (codePoint) => {
  if (codePoint < ambiguousMinimalCodePoint || codePoint > ambiguousMaximumCodePoint) {
    return false;
  }
  return isInRange(ambiguousRanges, codePoint);
};
var isFullWidth = (codePoint) => {
  if (codePoint < fullwidthMinimalCodePoint || codePoint > fullwidthMaximumCodePoint) {
    return false;
  }
  return isInRange(fullwidthRanges, codePoint);
};
var isWide = (codePoint) => {
  if (codePoint >= wideFastPathStart && codePoint <= wideFastPathEnd) {
    return true;
  }
  if (codePoint < wideMinimalCodePoint || codePoint > wideMaximumCodePoint) {
    return false;
  }
  return isInRange(wideRanges, codePoint);
};

// node_modules/get-east-asian-width/index.js
function validate(codePoint) {
  if (!Number.isSafeInteger(codePoint)) {
    throw new TypeError(`Expected a code point, got \`${typeof codePoint}\`.`);
  }
}
function eastAsianWidth(codePoint, { ambiguousAsWide = false } = {}) {
  validate(codePoint);
  if (isFullWidth(codePoint) || isWide(codePoint) || ambiguousAsWide && isAmbiguous(codePoint)) {
    return 2;
  }
  return 1;
}

// node_modules/@earendil-works/pi-tui/dist/utils.js
var graphemeSegmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
var wordSegmenter = new Intl.Segmenter(void 0, { granularity: "word" });
function getGraphemeSegmenter() {
  return graphemeSegmenter;
}
function getWordSegmenter() {
  return wordSegmenter;
}
function couldBeEmoji(segment) {
  const cp = segment.codePointAt(0);
  return cp >= 126976 && cp <= 130047 || // Emoji and Pictograph
  cp >= 8960 && cp <= 9215 || // Misc technical
  cp >= 9728 && cp <= 10175 || // Misc symbols, dingbats
  cp >= 11088 && cp <= 11093 || // Specific stars/circles
  segment.includes("\uFE0F") || // Contains VS16 (emoji presentation selector)
  segment.length > 2;
}
var zeroWidthRegex = /^(?:\p{Default_Ignorable_Code_Point}|\p{Control}|\p{Mark}|\p{Surrogate})+$/v;
var leadingNonPrintingRegex = /^[\p{Default_Ignorable_Code_Point}\p{Control}\p{Format}\p{Mark}\p{Surrogate}]+/v;
var nonPrintingCharRegex = /^(?:\p{Default_Ignorable_Code_Point}|\p{Control}|\p{Format}|\p{Mark}|\p{Surrogate})$/v;
var markCharRegex = /^\p{Mark}$/v;
var terminalSpacingMarkRegex = /^(?:[\p{Spacing_Mark}--[\u1734\u302E\u302F]]|[\u065F\u0F7F\u102B\u102C\u1031\u1033-\u1035\u1038\u103A-\u103E])+$/v;
var rgiEmojiRegex = /^\p{RGI_Emoji}$/v;
var WIDTH_CACHE_SIZE = 4096;
var widthCache = /* @__PURE__ */ new Map();
var cjkBreakRegex = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\p{Script_Extensions=Bopomofo}]/u;
var cjkPunctuationRegex = new RegExp(`(?:(?=\\p{Punctuation})${cjkBreakRegex.source}|[\uFF0C\uFF0E\uFF1A\uFF1B\uFF01\uFF1F\uFF08\uFF09\uFF3B\uFF3D\uFF5B\uFF5D\u201C\u201D\u2018\u2019\u2026\u2014])`, "u");
var autocompleteSeparatorRegex = new RegExp(`(?:\\s|${cjkPunctuationRegex.source})`, "u");
var autocompleteBoundaryRegex = new RegExp(`(?:^|${autocompleteSeparatorRegex.source})`, "u");
function isPrintableAscii(str) {
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code < 32 || code > 126) {
      return false;
    }
  }
  return true;
}
function truncateFragmentToWidth(text, maxWidth) {
  if (maxWidth <= 0 || text.length === 0) {
    return { text: "", width: 0 };
  }
  if (isPrintableAscii(text)) {
    const clipped = text.slice(0, maxWidth);
    return { text: clipped, width: clipped.length };
  }
  const hasAnsi = text.includes("\x1B");
  const hasTabs = text.includes("	");
  if (!hasAnsi && !hasTabs) {
    let result2 = "";
    let width2 = 0;
    for (const segment of graphemesOf(text)) {
      const w = graphemeWidth(segment);
      if (width2 + w > maxWidth) {
        break;
      }
      result2 += segment;
      width2 += w;
    }
    return { text: result2, width: width2 };
  }
  let result = "";
  let width = 0;
  let i = 0;
  let pendingAnsi = "";
  while (i < text.length) {
    const ansi = extractAnsiCode(text, i);
    if (ansi) {
      pendingAnsi += ansi.code;
      i += ansi.length;
      continue;
    }
    if (text[i] === "	") {
      if (width + 3 > maxWidth) {
        break;
      }
      if (pendingAnsi) {
        result += pendingAnsi;
        pendingAnsi = "";
      }
      result += "	";
      width += 3;
      i++;
      continue;
    }
    let end = i;
    while (end < text.length && text[end] !== "	") {
      const nextAnsi = extractAnsiCode(text, end);
      if (nextAnsi) {
        break;
      }
      end++;
    }
    for (const segment of graphemesOf(text.slice(i, end))) {
      const w = graphemeWidth(segment);
      if (width + w > maxWidth) {
        return { text: result, width };
      }
      if (pendingAnsi) {
        result += pendingAnsi;
        pendingAnsi = "";
      }
      result += segment;
      width += w;
    }
    i = end;
  }
  return { text: result, width };
}
function finalizeTruncatedResult(prefix, prefixWidth, ellipsis, ellipsisWidth, maxWidth, pad) {
  const reset = "\x1B[0m";
  const hyperlinkClose = getActiveOsc8Close(prefix);
  const visibleWidth2 = prefixWidth + ellipsisWidth;
  let result;
  if (ellipsis.length > 0) {
    result = `${prefix}${hyperlinkClose}${reset}${ellipsis}${reset}`;
  } else {
    result = `${prefix}${hyperlinkClose}${reset}`;
  }
  return pad ? result + " ".repeat(Math.max(0, maxWidth - visibleWidth2)) : result;
}
function isStandaloneGraphemeUnit(code) {
  if (code >= 32 && code <= 126)
    return true;
  if (code >= 160 && code <= 767)
    return code !== 173;
  if (code >= 880 && code <= 1327)
    return code < 1155 || code > 1161;
  if (code >= 8208 && code <= 11263) {
    return !(code >= 8232 && code <= 8238) && !(code >= 8288 && code <= 8303) && !(code >= 8400 && code <= 8447);
  }
  return code >= 12352 && code <= 12438 || code >= 12448 && code <= 12543 || code >= 19968 && code <= 40959 || code >= 65281 && code <= 65376;
}
function isStandaloneGraphemeRun(text) {
  for (let i = 0; i < text.length; i++) {
    if (!isStandaloneGraphemeUnit(text.charCodeAt(i)))
      return false;
  }
  return true;
}
function* segmentGraphemes(text) {
  const standalone = (index) => index < 0 || index >= text.length || isStandaloneGraphemeUnit(text.charCodeAt(index));
  let complexStart = -1;
  for (let i = 0; i < text.length; i++) {
    if (standalone(i) && standalone(i - 1) && standalone(i + 1)) {
      if (complexStart >= 0) {
        for (const { segment } of graphemeSegmenter.segment(text.slice(complexStart, i)))
          yield segment;
        complexStart = -1;
      }
      yield text[i];
    } else if (complexStart < 0) {
      complexStart = i;
    }
  }
  if (complexStart >= 0) {
    for (const { segment } of graphemeSegmenter.segment(text.slice(complexStart)))
      yield segment;
  }
}
function graphemesOf(text) {
  return isStandaloneGraphemeRun(text) ? text : segmentGraphemes(text);
}
var singleUnitWidths = /* @__PURE__ */ new Map();
function graphemeWidth(segment) {
  if (segment.length !== 1)
    return clusterWidth(segment);
  const code = segment.charCodeAt(0);
  if (code >= 32 && code <= 126)
    return 1;
  if (code === 9)
    return 3;
  let width = singleUnitWidths.get(code);
  if (width === void 0) {
    width = clusterWidth(segment);
    singleUnitWidths.set(code, width);
  }
  return width;
}
function clusterWidth(segment) {
  if (terminalSpacingMarkRegex.test(segment)) {
    return [...segment].length;
  }
  if (zeroWidthRegex.test(segment)) {
    return 0;
  }
  if (couldBeEmoji(segment) && rgiEmojiRegex.test(segment)) {
    return 2;
  }
  const base = segment.replace(leadingNonPrintingRegex, "");
  const cp = base.codePointAt(0);
  if (cp === void 0) {
    return 0;
  }
  if (cp >= 127462 && cp <= 127487) {
    return 2;
  }
  let width = eastAsianWidth(cp);
  let followsMark = false;
  const chars = [...base];
  for (const char of chars.slice(1)) {
    if (terminalSpacingMarkRegex.test(char)) {
      width += 1;
      followsMark = false;
    } else if (markCharRegex.test(char)) {
      followsMark = true;
    } else if (!nonPrintingCharRegex.test(char)) {
      const c = char.codePointAt(0);
      if (followsMark || c >= 65280 && c <= 65519) {
        width += eastAsianWidth(c);
      } else if (c === 3635 || c === 3763) {
        width += 1;
      }
      followsMark = false;
    }
  }
  return width;
}
function visibleWidth(str) {
  if (str.length === 0) {
    return 0;
  }
  const simpleWidth = simpleVisibleWidth(str);
  if (simpleWidth !== -1) {
    return simpleWidth;
  }
  const cached = widthCache.get(str);
  if (cached !== void 0) {
    return cached;
  }
  let clean = str;
  if (str.includes("	")) {
    clean = clean.replace(/\t/g, "   ");
  }
  let escapeIndex = clean.indexOf("\x1B");
  if (escapeIndex !== -1) {
    let stripped = "";
    let copyFrom = 0;
    while (escapeIndex !== -1) {
      const length = ansiCodeLength(clean, escapeIndex);
      if (length > 0) {
        stripped += clean.slice(copyFrom, escapeIndex);
        escapeIndex += length;
        copyFrom = escapeIndex;
      } else {
        escapeIndex++;
      }
      escapeIndex = clean.indexOf("\x1B", escapeIndex);
    }
    clean = stripped + clean.slice(copyFrom);
  }
  let width = 0;
  for (const segment of graphemesOf(clean)) {
    width += graphemeWidth(segment);
  }
  if (widthCache.size >= WIDTH_CACHE_SIZE) {
    const firstKey = widthCache.keys().next().value;
    if (firstKey !== void 0) {
      widthCache.delete(firstKey);
    }
  }
  widthCache.set(str, width);
  return width;
}
function stripTerminalSequences(str) {
  if (!str.includes("\x1B"))
    return str;
  let result = "";
  let i = 0;
  while (i < str.length) {
    const ansi = extractAnsiCode(str, i);
    if (ansi) {
      i += ansi.length;
      continue;
    }
    result += str[i];
    i++;
  }
  return result;
}
function extractAnsiCodes(str) {
  let result = "";
  let i = str.indexOf("\x1B");
  while (i !== -1) {
    const length = ansiCodeLength(str, i);
    if (length > 0) {
      result += str.substring(i, i + length);
      i += length;
    } else {
      i++;
    }
    i = str.indexOf("\x1B", i);
  }
  return result;
}
var WHITESPACE_REGEX = /\s/;
function isWhitespaceToken(token) {
  let i = 0;
  while (i < token.length) {
    const code = token.charCodeAt(i);
    if (code === 27) {
      const length = ansiCodeLength(token, i);
      if (length === 0)
        return false;
      i += length;
    } else if (code === 32 || code >= 9 && code <= 13) {
      i++;
    } else if (code < 128 || !WHITESPACE_REGEX.test(token[i])) {
      return false;
    } else {
      i++;
    }
  }
  return true;
}
function getGraphemeCellRange(line, column) {
  let currentCol = 0;
  let i = 0;
  while (i < line.length) {
    const ansi = extractAnsiCode(line, i);
    if (ansi) {
      i += ansi.length;
      continue;
    }
    let textEnd = i;
    while (textEnd < line.length && !extractAnsiCode(line, textEnd))
      textEnd++;
    const text = line.slice(i, textEnd);
    if (isPrintableAscii(text)) {
      if (column >= currentCol && column < currentCol + text.length)
        return { start: column, end: column + 1 };
      currentCol += text.length;
      i = textEnd;
      continue;
    }
    for (const segment of graphemesOf(text)) {
      const width = graphemeWidth(segment);
      if (width > 0 && column >= currentCol && column < currentCol + width) {
        return { start: currentCol, end: currentCol + width };
      }
      currentCol += width;
    }
    i = textEnd;
  }
  return void 0;
}
function getOsc8LinkAtColumn(line, column) {
  let activeUrl;
  let currentCol = 0;
  let i = 0;
  while (i < line.length) {
    const ansi = extractAnsiCode(line, i);
    if (ansi) {
      const hyperlink2 = /^\x1b\]8;[^;]*;([^\x07\x1b]*)(?:\x07|\x1b\\)$/.exec(ansi.code);
      if (hyperlink2)
        activeUrl = hyperlink2[1] || void 0;
      i += ansi.length;
      continue;
    }
    let textEnd = i;
    while (textEnd < line.length && !extractAnsiCode(line, textEnd))
      textEnd++;
    for (const segment of graphemesOf(line.slice(i, textEnd))) {
      const width = segment === "	" ? 3 : graphemeWidth(segment);
      if (column >= currentCol && column < currentCol + width)
        return activeUrl;
      currentCol += width;
    }
    i = textEnd;
  }
  return void 0;
}
var THAI_LAO_AM_REGEX = /[\u0e33\u0eb3]/;
var THAI_LAO_AM_GLOBAL_REGEX = /[\u0e33\u0eb3]/g;
function normalizeTerminalOutput(str) {
  let normalized = str;
  if (THAI_LAO_AM_REGEX.test(normalized)) {
    normalized = normalized.replace(THAI_LAO_AM_GLOBAL_REGEX, (char) => char === "\u0E33" ? "\u0E4D\u0E32" : "\u0ECD\u0EB2");
  }
  if (!normalized.includes("	"))
    return normalized;
  let result = "";
  let i = 0;
  while (i < normalized.length) {
    const ansi = extractAnsiCode(normalized, i);
    if (ansi) {
      result += ansi.code;
      i += ansi.length;
      continue;
    }
    result += normalized[i] === "	" ? "   " : normalized[i];
    i++;
  }
  return result;
}
function extractAnsiCode(str, pos) {
  const length = ansiCodeLength(str, pos);
  return length > 0 ? { code: str.substring(pos, pos + length), length } : null;
}
function simpleVisibleWidth(str) {
  let width = 0;
  let i = 0;
  while (i < str.length) {
    const code = str.charCodeAt(i);
    if (code >= 32 && code <= 126 || code >= 9472 && code <= 9631) {
      width++;
      i++;
    } else if (code === 9) {
      width += 3;
      i++;
    } else if (code === 27) {
      const length = ansiCodeLength(str, i);
      if (length === 0)
        return -1;
      i += length;
    } else {
      return -1;
    }
  }
  return width;
}
function ansiCodeLength(str, pos) {
  if (pos >= str.length || str.charCodeAt(pos) !== 27)
    return 0;
  const next = str[pos + 1];
  if (next === "[") {
    for (let j2 = pos + 2; j2 < str.length; j2++) {
      const c = str.charCodeAt(j2);
      if (c === 109 || c === 71 || c === 75 || c === 72 || c === 74)
        return j2 + 1 - pos;
    }
    return 0;
  }
  if (next === "]" || next === "_") {
    for (let j2 = pos + 2; j2 < str.length; j2++) {
      const c = str.charCodeAt(j2);
      if (c === 7)
        return j2 + 1 - pos;
      if (c === 27 && str[j2 + 1] === "\\")
        return j2 + 2 - pos;
    }
    return 0;
  }
  return 0;
}
function parseOsc8Hyperlink(ansiCode) {
  if (!ansiCode.startsWith("\x1B]8;")) {
    return void 0;
  }
  const terminator = ansiCode.endsWith("\x07") ? "\x07" : "\x1B\\";
  const body = ansiCode.slice(4, terminator === "\x07" ? -1 : -2);
  const separatorIndex = body.indexOf(";");
  if (separatorIndex === -1) {
    return void 0;
  }
  const params = body.slice(0, separatorIndex);
  const url = body.slice(separatorIndex + 1);
  if (!url) {
    return null;
  }
  return { params, url, terminator };
}
function formatOsc8Hyperlink(hyperlink2) {
  return `\x1B]8;${hyperlink2.params};${hyperlink2.url}${hyperlink2.terminator}`;
}
function formatOsc8Close(terminator) {
  return `\x1B]8;;${terminator}`;
}
function getActiveOsc8Close(prefix) {
  if (!prefix.includes("\x1B]8;")) {
    return "";
  }
  let activeHyperlink = null;
  let i = 0;
  while (i < prefix.length) {
    const ansi = extractAnsiCode(prefix, i);
    if (ansi) {
      const hyperlink2 = parseOsc8Hyperlink(ansi.code);
      if (hyperlink2 !== void 0) {
        activeHyperlink = hyperlink2;
      }
      i += ansi.length;
    } else {
      i++;
    }
  }
  return activeHyperlink ? formatOsc8Close(activeHyperlink.terminator) : "";
}
var AnsiCodeTracker = class {
  // Track individual attributes separately so we can reset them specifically
  bold = false;
  dim = false;
  italic = false;
  underline = false;
  blink = false;
  inverse = false;
  hidden = false;
  strikethrough = false;
  fgColor = null;
  // Stores the full code like "31" or "38;5;240"
  bgColor = null;
  // Stores the full code like "41" or "48;5;240"
  activeHyperlink = null;
  process(ansiCode) {
    const hyperlink2 = parseOsc8Hyperlink(ansiCode);
    if (hyperlink2 !== void 0) {
      this.activeHyperlink = hyperlink2;
      return;
    }
    if (!ansiCode.endsWith("m")) {
      return;
    }
    const match = ansiCode.match(/\x1b\[([\d;]*)m/);
    if (!match)
      return;
    const params = match[1];
    if (params === "" || params === "0") {
      this.reset();
      return;
    }
    const parts = params.split(";");
    let i = 0;
    while (i < parts.length) {
      const code = Number.parseInt(parts[i], 10);
      if (code === 38 || code === 48) {
        if (parts[i + 1] === "5" && parts[i + 2] !== void 0) {
          const colorCode = `${parts[i]};${parts[i + 1]};${parts[i + 2]}`;
          if (code === 38) {
            this.fgColor = colorCode;
          } else {
            this.bgColor = colorCode;
          }
          i += 3;
          continue;
        } else if (parts[i + 1] === "2" && parts[i + 4] !== void 0) {
          const colorCode = `${parts[i]};${parts[i + 1]};${parts[i + 2]};${parts[i + 3]};${parts[i + 4]}`;
          if (code === 38) {
            this.fgColor = colorCode;
          } else {
            this.bgColor = colorCode;
          }
          i += 5;
          continue;
        }
      }
      switch (code) {
        case 0:
          this.reset();
          break;
        case 1:
          this.bold = true;
          break;
        case 2:
          this.dim = true;
          break;
        case 3:
          this.italic = true;
          break;
        case 4:
          this.underline = true;
          break;
        case 5:
          this.blink = true;
          break;
        case 7:
          this.inverse = true;
          break;
        case 8:
          this.hidden = true;
          break;
        case 9:
          this.strikethrough = true;
          break;
        case 21:
          this.bold = false;
          break;
        // Some terminals
        case 22:
          this.bold = false;
          this.dim = false;
          break;
        case 23:
          this.italic = false;
          break;
        case 24:
          this.underline = false;
          break;
        case 25:
          this.blink = false;
          break;
        case 27:
          this.inverse = false;
          break;
        case 28:
          this.hidden = false;
          break;
        case 29:
          this.strikethrough = false;
          break;
        case 39:
          this.fgColor = null;
          break;
        // Default fg
        case 49:
          this.bgColor = null;
          break;
        // Default bg
        default:
          if (code >= 30 && code <= 37 || code >= 90 && code <= 97) {
            this.fgColor = String(code);
          } else if (code >= 40 && code <= 47 || code >= 100 && code <= 107) {
            this.bgColor = String(code);
          }
          break;
      }
      i++;
    }
  }
  reset() {
    this.bold = false;
    this.dim = false;
    this.italic = false;
    this.underline = false;
    this.blink = false;
    this.inverse = false;
    this.hidden = false;
    this.strikethrough = false;
    this.fgColor = null;
    this.bgColor = null;
  }
  /** Clear all state for reuse. */
  clear() {
    this.reset();
    this.activeHyperlink = null;
  }
  getActiveCodes() {
    const codes = [];
    if (this.bold)
      codes.push("1");
    if (this.dim)
      codes.push("2");
    if (this.italic)
      codes.push("3");
    if (this.underline)
      codes.push("4");
    if (this.blink)
      codes.push("5");
    if (this.inverse)
      codes.push("7");
    if (this.hidden)
      codes.push("8");
    if (this.strikethrough)
      codes.push("9");
    if (this.fgColor)
      codes.push(this.fgColor);
    if (this.bgColor)
      codes.push(this.bgColor);
    let result = codes.length > 0 ? `\x1B[${codes.join(";")}m` : "";
    if (this.activeHyperlink) {
      result += formatOsc8Hyperlink(this.activeHyperlink);
    }
    return result;
  }
  getActiveBackgroundCode() {
    return this.bgColor ? `\x1B[${this.bgColor}m` : "";
  }
  hasActiveCodes() {
    return this.bold || this.dim || this.italic || this.underline || this.blink || this.inverse || this.hidden || this.strikethrough || this.fgColor !== null || this.bgColor !== null || this.activeHyperlink !== null;
  }
  /**
   * Get reset codes for attributes that need to be turned off at line end.
   * Underline and strikethrough must be closed to prevent bleeding into padding.
   * Active OSC 8 hyperlinks must be closed and re-opened on the next line.
   * Returns empty string if no attributes need closing.
   */
  getLineEndReset() {
    let result = "";
    if (this.underline) {
      result += "\x1B[24m";
    }
    if (this.strikethrough) {
      result += "\x1B[29m";
    }
    if (this.activeHyperlink) {
      result += formatOsc8Close(this.activeHyperlink.terminator);
    }
    return result;
  }
};
function updateTrackerFromText(text, tracker) {
  let i = text.indexOf("\x1B");
  while (i !== -1) {
    const length = ansiCodeLength(text, i);
    if (length > 0) {
      tracker.process(text.substring(i, i + length));
      i += length;
    } else {
      i++;
    }
    i = text.indexOf("\x1B", i);
  }
}
function getActiveBackgroundAnsi(text) {
  const tracker = new AnsiCodeTracker();
  updateTrackerFromText(text, tracker);
  return tracker.getActiveBackgroundCode();
}
function splitIntoTokensWithAnsi(text) {
  const tokens = [];
  let current = "";
  let pendingAnsi = "";
  let currentKind = null;
  let i = 0;
  const flushCurrent = () => {
    if (!current) {
      return;
    }
    tokens.push(current);
    current = "";
    currentKind = null;
  };
  while (i < text.length) {
    const ansiResult = extractAnsiCode(text, i);
    if (ansiResult) {
      pendingAnsi += ansiResult.code;
      i += ansiResult.length;
      continue;
    }
    let end = text.indexOf("\x1B", i + 1);
    while (end !== -1 && ansiCodeLength(text, end) === 0) {
      end = text.indexOf("\x1B", end + 1);
    }
    if (end === -1)
      end = text.length;
    const chunk = text.slice(i, end);
    const ascii = isPrintableAscii(chunk);
    for (const segment of graphemesOf(chunk)) {
      const segmentIsSpace = segment === " ";
      if (!ascii && !segmentIsSpace && cjkBreakRegex.test(segment)) {
        flushCurrent();
        const token = pendingAnsi + segment;
        pendingAnsi = "";
        tokens.push(token);
        continue;
      }
      const segmentKind = segmentIsSpace ? "space" : "word";
      if (current && currentKind !== segmentKind) {
        flushCurrent();
      }
      if (pendingAnsi) {
        current += pendingAnsi;
        pendingAnsi = "";
      }
      currentKind = segmentKind;
      current += segment;
    }
    i = end;
  }
  if (pendingAnsi) {
    if (current) {
      current += pendingAnsi;
    } else if (tokens.length > 0) {
      tokens[tokens.length - 1] += pendingAnsi;
    } else {
      current = pendingAnsi;
    }
  }
  if (current) {
    tokens.push(current);
  }
  return tokens;
}
function flattenLines(lines) {
  for (const line of lines)
    Number(line);
}
function wrapTextWithAnsi(text, width) {
  if (!text) {
    return [""];
  }
  const inputLines = text.split(/\r\n|\r|\n/);
  const result = [];
  const tracker = new AnsiCodeTracker();
  for (const inputLine of inputLines) {
    const prefix = result.length > 0 ? tracker.getActiveCodes() : "";
    const wrappedLines = wrapSingleLine(prefix + inputLine, width);
    for (const wrappedLine of wrappedLines) {
      result.push(wrappedLine);
    }
    updateTrackerFromText(inputLine, tracker);
  }
  return result.length > 0 ? result : [""];
}
function wrapSingleLine(line, width) {
  if (!line) {
    return [""];
  }
  const visibleLength = visibleWidth(line);
  if (visibleLength <= width) {
    return [line];
  }
  const wrapped = [];
  const tracker = new AnsiCodeTracker();
  const tokens = splitIntoTokensWithAnsi(line);
  let currentLine = "";
  let currentVisibleLength = 0;
  for (const token of tokens) {
    const tokenVisibleLength = visibleWidth(token);
    const isWhitespace = isWhitespaceToken(token);
    if (tokenVisibleLength > width && !isWhitespace) {
      if (currentLine) {
        currentLine = currentLine.trimEnd();
        const lineEndReset = tracker.getLineEndReset();
        if (lineEndReset) {
          currentLine += lineEndReset;
        }
        wrapped.push(currentLine);
        currentLine = "";
        currentVisibleLength = 0;
      }
      const broken = breakLongWord(token, width, tracker);
      for (let i = 0; i < broken.length - 1; i++) {
        wrapped.push(broken[i]);
      }
      currentLine = broken[broken.length - 1];
      currentVisibleLength = visibleWidth(currentLine);
      continue;
    }
    const totalNeeded = currentVisibleLength + tokenVisibleLength;
    if (totalNeeded > width && currentVisibleLength > 0) {
      let lineToWrap = currentLine.trimEnd();
      if (isWhitespace) {
        lineToWrap += extractAnsiCodes(token);
        updateTrackerFromText(token, tracker);
      }
      const lineEndReset = tracker.getLineEndReset();
      if (lineEndReset) {
        lineToWrap += lineEndReset;
      }
      wrapped.push(lineToWrap);
      if (isWhitespace) {
        currentLine = tracker.getActiveCodes();
        currentVisibleLength = 0;
        continue;
      }
      currentLine = tracker.getActiveCodes() + token;
      currentVisibleLength = tokenVisibleLength;
    } else if (isWhitespace && totalNeeded > width && token.includes("\x1B")) {
      currentLine += extractAnsiCodes(token);
    } else {
      currentLine += token;
      currentVisibleLength += tokenVisibleLength;
    }
    updateTrackerFromText(token, tracker);
  }
  if (currentLine) {
    wrapped.push(currentLine);
  }
  return wrapped.length > 0 ? wrapped.map((line2) => line2.trimEnd()) : [""];
}
var PUNCTUATION_REGEX = /[(){}[\]<>.,;:'"!?+\-=*/\\|&%^$#@~`]/;
function isWhitespaceChar(char) {
  return /\s/.test(char);
}
function breakLongWord(word, width, tracker) {
  const lines = [];
  let currentLine = tracker.getActiveCodes();
  let currentWidth = 0;
  let i = 0;
  const segments = [];
  while (i < word.length) {
    const ansiResult = extractAnsiCode(word, i);
    if (ansiResult) {
      segments.push({ type: "ansi", value: ansiResult.code });
      i += ansiResult.length;
    } else {
      let end = i;
      while (end < word.length) {
        const nextAnsi = extractAnsiCode(word, end);
        if (nextAnsi)
          break;
        end++;
      }
      const textPortion = word.slice(i, end);
      for (const segment of graphemesOf(textPortion)) {
        segments.push({ type: "grapheme", value: segment });
      }
      i = end;
    }
  }
  for (const seg of segments) {
    if (seg.type === "ansi") {
      currentLine += seg.value;
      tracker.process(seg.value);
      continue;
    }
    const grapheme = seg.value;
    if (!grapheme)
      continue;
    const graphemeWidth2 = visibleWidth(grapheme);
    if (currentWidth + graphemeWidth2 > width) {
      const lineEndReset = tracker.getLineEndReset();
      if (lineEndReset) {
        currentLine += lineEndReset;
      }
      lines.push(currentLine);
      currentLine = tracker.getActiveCodes();
      currentWidth = 0;
    }
    currentLine += grapheme;
    currentWidth += graphemeWidth2;
  }
  if (currentLine) {
    lines.push(currentLine);
  }
  return lines.length > 0 ? lines : [""];
}
function applyBackgroundToLine(line, width, bgFn) {
  const visibleLen = visibleWidth(line);
  const paddingNeeded = Math.max(0, width - visibleLen);
  const padding = " ".repeat(paddingNeeded);
  const withPadding = line + padding;
  return bgFn(withPadding);
}
function truncateToWidth(text, maxWidth, ellipsis = "...", pad = false) {
  if (maxWidth <= 0) {
    return "";
  }
  if (text.length === 0) {
    return pad ? " ".repeat(maxWidth) : "";
  }
  const ellipsisWidth = visibleWidth(ellipsis);
  if (ellipsisWidth >= maxWidth) {
    const textWidth = visibleWidth(text);
    if (textWidth <= maxWidth) {
      return pad ? text + " ".repeat(maxWidth - textWidth) : text;
    }
    const clippedEllipsis = truncateFragmentToWidth(ellipsis, maxWidth);
    if (clippedEllipsis.width === 0) {
      return pad ? " ".repeat(maxWidth) : "";
    }
    return finalizeTruncatedResult("", 0, clippedEllipsis.text, clippedEllipsis.width, maxWidth, pad);
  }
  if (isPrintableAscii(text)) {
    if (text.length <= maxWidth) {
      return pad ? text + " ".repeat(maxWidth - text.length) : text;
    }
    const targetWidth2 = maxWidth - ellipsisWidth;
    return finalizeTruncatedResult(text.slice(0, targetWidth2), targetWidth2, ellipsis, ellipsisWidth, maxWidth, pad);
  }
  const targetWidth = maxWidth - ellipsisWidth;
  let result = "";
  let pendingAnsi = "";
  let visibleSoFar = 0;
  let keptWidth = 0;
  let keepContiguousPrefix = true;
  let overflowed = false;
  let exhaustedInput = false;
  const hasAnsi = text.includes("\x1B");
  const hasTabs = text.includes("	");
  if (!hasAnsi && !hasTabs) {
    for (const segment of graphemesOf(text)) {
      const width = graphemeWidth(segment);
      if (keepContiguousPrefix && keptWidth + width <= targetWidth) {
        result += segment;
        keptWidth += width;
      } else {
        keepContiguousPrefix = false;
      }
      visibleSoFar += width;
      if (visibleSoFar > maxWidth) {
        overflowed = true;
        break;
      }
    }
    exhaustedInput = !overflowed;
  } else {
    let i = 0;
    while (i < text.length) {
      const ansi = extractAnsiCode(text, i);
      if (ansi) {
        pendingAnsi += ansi.code;
        i += ansi.length;
        continue;
      }
      if (text[i] === "	") {
        if (keepContiguousPrefix && keptWidth + 3 <= targetWidth) {
          if (pendingAnsi) {
            result += pendingAnsi;
            pendingAnsi = "";
          }
          result += "	";
          keptWidth += 3;
        } else {
          keepContiguousPrefix = false;
          pendingAnsi = "";
        }
        visibleSoFar += 3;
        if (visibleSoFar > maxWidth) {
          overflowed = true;
          break;
        }
        i++;
        continue;
      }
      let end = i;
      while (end < text.length && text[end] !== "	") {
        const nextAnsi = extractAnsiCode(text, end);
        if (nextAnsi) {
          break;
        }
        end++;
      }
      for (const segment of graphemesOf(text.slice(i, end))) {
        const width = graphemeWidth(segment);
        if (keepContiguousPrefix && keptWidth + width <= targetWidth) {
          if (pendingAnsi) {
            result += pendingAnsi;
            pendingAnsi = "";
          }
          result += segment;
          keptWidth += width;
        } else {
          keepContiguousPrefix = false;
          pendingAnsi = "";
        }
        visibleSoFar += width;
        if (visibleSoFar > maxWidth) {
          overflowed = true;
          break;
        }
      }
      if (overflowed) {
        break;
      }
      i = end;
    }
    exhaustedInput = i >= text.length;
  }
  if (!overflowed && exhaustedInput) {
    return pad ? text + " ".repeat(Math.max(0, maxWidth - visibleSoFar)) : text;
  }
  return finalizeTruncatedResult(result, keptWidth, ellipsis, ellipsisWidth, maxWidth, pad);
}
function sliceByColumn(line, startCol, length, strict = false) {
  return sliceWithWidth(line, startCol, length, strict).text;
}
function sliceWithWidth(line, startCol, length, strict = false) {
  if (length <= 0)
    return { text: "", width: 0 };
  const endCol = startCol + length;
  let result = "", resultWidth = 0, currentCol = 0, i = 0, pendingAnsi = "";
  while (i < line.length) {
    const ansi = extractAnsiCode(line, i);
    if (ansi) {
      if (currentCol >= startCol && currentCol < endCol) {
        result += pendingAnsi + ansi.code;
        pendingAnsi = "";
      } else if (currentCol < startCol && !ansi.code.startsWith("\x1B_"))
        pendingAnsi += ansi.code;
      i += ansi.length;
      continue;
    }
    let textEnd = i;
    while (textEnd < line.length && !extractAnsiCode(line, textEnd))
      textEnd++;
    const text = line.slice(i, textEnd);
    if (isPrintableAscii(text)) {
      const from = Math.max(0, startCol - currentCol);
      const to = Math.min(text.length, endCol - currentCol);
      if (to > from) {
        result += pendingAnsi + text.slice(from, to);
        pendingAnsi = "";
        resultWidth += to - from;
      }
      currentCol += text.length;
      i = textEnd;
      if (currentCol >= endCol)
        break;
      continue;
    }
    for (const segment of graphemesOf(text)) {
      const w = graphemeWidth(segment);
      const inRange = currentCol >= startCol && currentCol < endCol;
      const fits = !strict || currentCol + w <= endCol;
      if (inRange && fits) {
        if (pendingAnsi) {
          result += pendingAnsi;
          pendingAnsi = "";
        }
        result += segment;
        resultWidth += w;
      }
      currentCol += w;
      if (currentCol >= endCol)
        break;
    }
    i = textEnd;
    if (currentCol >= endCol)
      break;
  }
  return { text: result, width: resultWidth };
}
var pooledStyleTracker = new AnsiCodeTracker();
function extractSegments(line, beforeEnd, afterStart, afterLen, strictAfter = false) {
  let before = "", beforeWidth = 0, after = "", afterWidth = 0;
  let currentCol = 0, i = 0;
  let pendingAnsiBefore = "";
  let afterStarted = false;
  const afterEnd = afterStart + afterLen;
  pooledStyleTracker.clear();
  while (i < line.length) {
    const ansi = extractAnsiCode(line, i);
    if (ansi) {
      pooledStyleTracker.process(ansi.code);
      if (currentCol < beforeEnd) {
        pendingAnsiBefore += ansi.code;
      } else if (currentCol >= afterStart && currentCol < afterEnd && (afterStarted || ansi.code.startsWith("\x1B_"))) {
        after += ansi.code;
      }
      i += ansi.length;
      continue;
    }
    let textEnd = i;
    while (textEnd < line.length && !extractAnsiCode(line, textEnd))
      textEnd++;
    for (const segment of graphemesOf(line.slice(i, textEnd))) {
      const w = graphemeWidth(segment);
      if (currentCol < beforeEnd && currentCol + w <= beforeEnd) {
        if (pendingAnsiBefore) {
          before += pendingAnsiBefore;
          pendingAnsiBefore = "";
        }
        before += segment;
        beforeWidth += w;
      } else if (currentCol >= afterStart && currentCol < afterEnd) {
        const fits = !strictAfter || currentCol + w <= afterEnd;
        if (fits) {
          if (!afterStarted) {
            after += pooledStyleTracker.getActiveCodes();
            afterStarted = true;
          }
          after += segment;
          afterWidth += w;
        }
      }
      currentCol += w;
      if (afterLen <= 0 ? currentCol >= beforeEnd : currentCol >= afterEnd)
        break;
    }
    i = textEnd;
    if (afterLen <= 0 ? currentCol >= beforeEnd : currentCol >= afterEnd)
      break;
  }
  return { before, beforeWidth, after, afterWidth };
}

// node_modules/@earendil-works/pi-tui/dist/autocomplete.js
var tokenStartRegex = new RegExp(`${autocompleteBoundaryRegex.source}$`, "u");

// node_modules/@earendil-works/pi-tui/dist/oklab.js
var K1 = 0.206;
var K2 = 0.03;
var K3 = (1 + K1) / (1 + K2);

// node_modules/@earendil-works/pi-tui/dist/colors.js
var NUMBER_PATTERN = String.raw`[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?`;
var OKLCH_PATTERN = new RegExp(`^oklch\\(\\s*(${NUMBER_PATTERN})(%)?\\s+(${NUMBER_PATTERN})\\s+(${NUMBER_PATTERN})(?:deg)?\\s*\\)$`, "i");
var OKHSL_PATTERN = new RegExp(`^okhsl\\(\\s*(${NUMBER_PATTERN})(?:deg)?\\s+(${NUMBER_PATTERN})(%)?\\s+(${NUMBER_PATTERN})(%)?\\s*\\)$`, "i");
var GRAY_VALUES = Array.from({ length: 24 }, (_2, index) => 8 + index * 10);

// node_modules/@earendil-works/pi-tui/dist/tui.js
import { performance as performance2 } from "node:perf_hooks";

// node_modules/@earendil-works/pi-tui/dist/keys.js
var _kittyProtocolActive = false;
var SYMBOL_KEYS = /* @__PURE__ */ new Set([
  "`",
  "-",
  "=",
  "[",
  "]",
  "\\",
  ";",
  "'",
  ",",
  ".",
  "/",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "+",
  "|",
  "~",
  "{",
  "}",
  ":",
  "<",
  ">",
  "?"
]);
var SHIFTED_SYMBOL_KEYS = new Set("~!@#$%^&*()_+|{}:<>?");
var MODIFIER_NAMES = ["shift", "alt", "ctrl", "super"];
var MODIFIERS = {
  shift: 1,
  alt: 2,
  ctrl: 4,
  super: 8
};
var LOCK_MASK = 64 + 128;
var CODEPOINTS = {
  escape: 27,
  tab: 9,
  enter: 13,
  space: 32,
  backspace: 127,
  kpEnter: 57414
  // Numpad Enter (Kitty protocol)
};
var ARROW_CODEPOINTS = {
  up: -1,
  down: -2,
  right: -3,
  left: -4
};
var FUNCTIONAL_CODEPOINTS = {
  delete: -10,
  insert: -11,
  pageUp: -12,
  pageDown: -13,
  home: -14,
  end: -15,
  f1: -21,
  f2: -22,
  f3: -23,
  f4: -24,
  f5: -25,
  f6: -26,
  f7: -27,
  f8: -28,
  f9: -29,
  f10: -30,
  f11: -31,
  f12: -32
};
var KITTY_FUNCTIONAL_PUA_START = 57344;
var KITTY_FUNCTIONAL_PUA_END = 63743;
var KITTY_FUNCTIONAL_KEY_EQUIVALENTS = /* @__PURE__ */ new Map([
  [57399, 48],
  // KP_0 -> 0
  [57400, 49],
  // KP_1 -> 1
  [57401, 50],
  // KP_2 -> 2
  [57402, 51],
  // KP_3 -> 3
  [57403, 52],
  // KP_4 -> 4
  [57404, 53],
  // KP_5 -> 5
  [57405, 54],
  // KP_6 -> 6
  [57406, 55],
  // KP_7 -> 7
  [57407, 56],
  // KP_8 -> 8
  [57408, 57],
  // KP_9 -> 9
  [57409, 46],
  // KP_DECIMAL -> .
  [57410, 47],
  // KP_DIVIDE -> /
  [57411, 42],
  // KP_MULTIPLY -> *
  [57412, 45],
  // KP_SUBTRACT -> -
  [57413, 43],
  // KP_ADD -> +
  [57415, 61],
  // KP_EQUAL -> =
  [57416, 44],
  // KP_SEPARATOR -> ,
  [57417, ARROW_CODEPOINTS.left],
  [57418, ARROW_CODEPOINTS.right],
  [57419, ARROW_CODEPOINTS.up],
  [57420, ARROW_CODEPOINTS.down],
  [57421, FUNCTIONAL_CODEPOINTS.pageUp],
  [57422, FUNCTIONAL_CODEPOINTS.pageDown],
  [57423, FUNCTIONAL_CODEPOINTS.home],
  [57424, FUNCTIONAL_CODEPOINTS.end],
  [57425, FUNCTIONAL_CODEPOINTS.insert],
  [57426, FUNCTIONAL_CODEPOINTS.delete]
]);
function normalizeKittyFunctionalCodepoint(codepoint) {
  return KITTY_FUNCTIONAL_KEY_EQUIVALENTS.get(codepoint) ?? codepoint;
}
function normalizeShiftedLetterIdentityCodepoint(codepoint, modifier) {
  const effectiveModifier = modifier & ~LOCK_MASK;
  if ((effectiveModifier & MODIFIERS.shift) !== 0 && codepoint >= 65 && codepoint <= 90) {
    return codepoint + 32;
  }
  return codepoint;
}
function getLogicalShiftedSymbolCandidate(codepoint, modifier, allowedSymbols) {
  if (codepoint === void 0 || (modifier & MODIFIERS.shift) === 0)
    return void 0;
  const normalizedCodepoint = normalizeKittyFunctionalCodepoint(codepoint);
  if (!allowedSymbols.has(String.fromCharCode(normalizedCodepoint)))
    return void 0;
  return { codepoint: normalizedCodepoint, modifier: modifier & ~MODIFIERS.shift };
}
var LEGACY_KEY_SEQUENCES = {
  up: ["\x1B[A", "\x1BOA"],
  down: ["\x1B[B", "\x1BOB"],
  right: ["\x1B[C", "\x1BOC"],
  left: ["\x1B[D", "\x1BOD"],
  home: ["\x1B[H", "\x1BOH", "\x1B[1~", "\x1B[7~"],
  end: ["\x1B[F", "\x1BOF", "\x1B[4~", "\x1B[8~"],
  insert: ["\x1B[2~"],
  delete: ["\x1B[3~"],
  pageUp: ["\x1B[5~", "\x1B[[5~"],
  pageDown: ["\x1B[6~", "\x1B[[6~"],
  clear: ["\x1B[E", "\x1BOE"],
  f1: ["\x1BOP", "\x1B[11~", "\x1B[[A"],
  f2: ["\x1BOQ", "\x1B[12~", "\x1B[[B"],
  f3: ["\x1BOR", "\x1B[13~", "\x1B[[C"],
  f4: ["\x1BOS", "\x1B[14~", "\x1B[[D"],
  f5: ["\x1B[15~", "\x1B[[E"],
  f6: ["\x1B[17~"],
  f7: ["\x1B[18~"],
  f8: ["\x1B[19~"],
  f9: ["\x1B[20~"],
  f10: ["\x1B[21~"],
  f11: ["\x1B[23~"],
  f12: ["\x1B[24~"]
};
var LEGACY_SHIFT_SEQUENCES = {
  up: ["\x1B[a"],
  down: ["\x1B[b"],
  right: ["\x1B[c"],
  left: ["\x1B[d"],
  clear: ["\x1B[e"],
  insert: ["\x1B[2$"],
  delete: ["\x1B[3$"],
  pageUp: ["\x1B[5$"],
  pageDown: ["\x1B[6$"],
  home: ["\x1B[7$"],
  end: ["\x1B[8$"]
};
var LEGACY_CTRL_SEQUENCES = {
  up: ["\x1BOa"],
  down: ["\x1BOb"],
  right: ["\x1BOc"],
  left: ["\x1BOd"],
  clear: ["\x1BOe"],
  insert: ["\x1B[2^"],
  delete: ["\x1B[3^"],
  pageUp: ["\x1B[5^"],
  pageDown: ["\x1B[6^"],
  home: ["\x1B[7^"],
  end: ["\x1B[8^"]
};
var matchesLegacySequence = (data, sequences) => sequences.includes(data);
var matchesLegacyModifierSequence = (data, key, modifier) => {
  if (modifier === MODIFIERS.shift) {
    return matchesLegacySequence(data, LEGACY_SHIFT_SEQUENCES[key]);
  }
  if (modifier === MODIFIERS.ctrl) {
    return matchesLegacySequence(data, LEGACY_CTRL_SEQUENCES[key]);
  }
  return false;
};
var _lastEventType = "press";
function isKeyRelease(data) {
  if (data.includes("\x1B[200~")) {
    return false;
  }
  if (data.includes(":3u") || data.includes(":3~") || data.includes(":3A") || data.includes(":3B") || data.includes(":3C") || data.includes(":3D") || data.includes(":3H") || data.includes(":3F") || data.includes(":3P") || data.includes(":3Q") || data.includes(":3S")) {
    return true;
  }
  return false;
}
function parseEventType(eventTypeStr) {
  if (!eventTypeStr)
    return "press";
  const eventType = parseInt(eventTypeStr, 10);
  if (eventType === 2)
    return "repeat";
  if (eventType === 3)
    return "release";
  return "press";
}
function parseKittySequence(data) {
  const csiUMatch = data.match(/^\x1b\[(\d+)(?::(\d*))?(?::(\d+))?(?:;(\d+))?(?::(\d+))?u$/);
  if (csiUMatch) {
    const codepoint = parseInt(csiUMatch[1], 10);
    const shiftedKey = csiUMatch[2] && csiUMatch[2].length > 0 ? parseInt(csiUMatch[2], 10) : void 0;
    const baseLayoutKey = csiUMatch[3] ? parseInt(csiUMatch[3], 10) : void 0;
    const modValue = csiUMatch[4] ? parseInt(csiUMatch[4], 10) : 1;
    const eventType = parseEventType(csiUMatch[5]);
    _lastEventType = eventType;
    return { codepoint, shiftedKey, baseLayoutKey, modifier: modValue - 1, eventType };
  }
  const arrowMatch = data.match(/^\x1b\[1;(\d+)(?::(\d+))?([ABCD])$/);
  if (arrowMatch) {
    const modValue = parseInt(arrowMatch[1], 10);
    const eventType = parseEventType(arrowMatch[2]);
    const arrowCodes = { A: -1, B: -2, C: -3, D: -4 };
    _lastEventType = eventType;
    return { codepoint: arrowCodes[arrowMatch[3]], modifier: modValue - 1, eventType };
  }
  const funcMatch = data.match(/^\x1b\[(\d+)(?:;(\d+))?(?::(\d+))?~$/);
  if (funcMatch) {
    const keyNum = parseInt(funcMatch[1], 10);
    const modValue = funcMatch[2] ? parseInt(funcMatch[2], 10) : 1;
    const eventType = parseEventType(funcMatch[3]);
    const funcCodes = {
      2: FUNCTIONAL_CODEPOINTS.insert,
      3: FUNCTIONAL_CODEPOINTS.delete,
      5: FUNCTIONAL_CODEPOINTS.pageUp,
      6: FUNCTIONAL_CODEPOINTS.pageDown,
      7: FUNCTIONAL_CODEPOINTS.home,
      8: FUNCTIONAL_CODEPOINTS.end,
      11: FUNCTIONAL_CODEPOINTS.f1,
      12: FUNCTIONAL_CODEPOINTS.f2,
      13: FUNCTIONAL_CODEPOINTS.f3,
      14: FUNCTIONAL_CODEPOINTS.f4,
      15: FUNCTIONAL_CODEPOINTS.f5,
      17: FUNCTIONAL_CODEPOINTS.f6,
      18: FUNCTIONAL_CODEPOINTS.f7,
      19: FUNCTIONAL_CODEPOINTS.f8,
      20: FUNCTIONAL_CODEPOINTS.f9,
      21: FUNCTIONAL_CODEPOINTS.f10,
      23: FUNCTIONAL_CODEPOINTS.f11,
      24: FUNCTIONAL_CODEPOINTS.f12
    };
    const codepoint = funcCodes[keyNum];
    if (codepoint !== void 0) {
      _lastEventType = eventType;
      return { codepoint, modifier: modValue - 1, eventType };
    }
  }
  const homeEndMatch = data.match(/^\x1b\[1;(\d+)(?::(\d+))?([HF])$/);
  if (homeEndMatch) {
    const modValue = parseInt(homeEndMatch[1], 10);
    const eventType = parseEventType(homeEndMatch[2]);
    const codepoint = homeEndMatch[3] === "H" ? FUNCTIONAL_CODEPOINTS.home : FUNCTIONAL_CODEPOINTS.end;
    _lastEventType = eventType;
    return { codepoint, modifier: modValue - 1, eventType };
  }
  const fKeyMatch = data.match(/^\x1b\[(?:1;(\d+)(?::(\d+))?)?([PQS])$/);
  if (fKeyMatch) {
    const modValue = fKeyMatch[1] ? parseInt(fKeyMatch[1], 10) : 1;
    const eventType = parseEventType(fKeyMatch[2]);
    const fKeyCodes = {
      P: FUNCTIONAL_CODEPOINTS.f1,
      Q: FUNCTIONAL_CODEPOINTS.f2,
      S: FUNCTIONAL_CODEPOINTS.f4
    };
    _lastEventType = eventType;
    return { codepoint: fKeyCodes[fKeyMatch[3]], modifier: modValue - 1, eventType };
  }
  return null;
}
function matchesKittySequence(data, expectedCodepoint, expectedModifier) {
  const parsed = parseKittySequence(data);
  if (!parsed)
    return false;
  const actualMod = parsed.modifier & ~LOCK_MASK;
  const expectedMod = expectedModifier & ~LOCK_MASK;
  const normalizedCodepoint = normalizeShiftedLetterIdentityCodepoint(normalizeKittyFunctionalCodepoint(parsed.codepoint), parsed.modifier);
  const normalizedExpectedCodepoint = normalizeShiftedLetterIdentityCodepoint(normalizeKittyFunctionalCodepoint(expectedCodepoint), expectedModifier);
  if (actualMod === expectedMod && normalizedCodepoint === normalizedExpectedCodepoint)
    return true;
  const logicalShiftedSymbol = getLogicalShiftedSymbolCandidate(parsed.shiftedKey, actualMod, SYMBOL_KEYS);
  if (logicalShiftedSymbol && (logicalShiftedSymbol.modifier & ~LOCK_MASK) === expectedMod && logicalShiftedSymbol.codepoint === normalizeKittyFunctionalCodepoint(expectedCodepoint)) {
    return true;
  }
  if (actualMod !== expectedMod)
    return false;
  if (parsed.baseLayoutKey !== void 0 && parsed.baseLayoutKey === expectedCodepoint) {
    const cp = normalizedCodepoint;
    const isLatinLetter = cp >= 97 && cp <= 122;
    const isKnownSymbol = SYMBOL_KEYS.has(String.fromCharCode(cp));
    if (!isLatinLetter && !isKnownSymbol)
      return true;
  }
  return false;
}
function parseModifyOtherKeysSequence(data) {
  const match = data.match(/^\x1b\[27;(\d+);(\d+)~$/);
  if (!match)
    return null;
  const modValue = parseInt(match[1], 10);
  const codepoint = parseInt(match[2], 10);
  return { codepoint, modifier: modValue - 1 };
}
function matchesModifyOtherKeys(data, expectedKeycode, expectedModifier) {
  const parsed = parseModifyOtherKeysSequence(data);
  if (!parsed)
    return false;
  return parsed.codepoint === expectedKeycode && parsed.modifier === expectedModifier;
}
function isWindowsTerminalSession() {
  return Boolean(process.env.WT_SESSION) && !process.env.SSH_CONNECTION && !process.env.SSH_CLIENT && !process.env.SSH_TTY;
}
function matchesRawBackspace(data, expectedModifier) {
  if (data === "\x7F")
    return expectedModifier === 0;
  if (data !== "\b")
    return false;
  return isWindowsTerminalSession() ? expectedModifier === MODIFIERS.ctrl : expectedModifier === 0;
}
function rawCtrlChar(key) {
  const char = key.toLowerCase();
  const code = char.charCodeAt(0);
  if (code >= 97 && code <= 122 || char === "[" || char === "\\" || char === "]" || char === "_") {
    return String.fromCharCode(code & 31);
  }
  if (char === "-") {
    return String.fromCharCode(31);
  }
  return null;
}
function isDigitKey(key) {
  return key >= "0" && key <= "9";
}
function matchesPrintableModifyOtherKeys(data, expectedKeycode, expectedModifier) {
  const parsed = parseModifyOtherKeysSequence(data);
  if (!parsed)
    return false;
  const physicalMatch = parsed.modifier === expectedModifier && normalizeShiftedLetterIdentityCodepoint(parsed.codepoint, parsed.modifier) === normalizeShiftedLetterIdentityCodepoint(expectedKeycode, expectedModifier);
  if (physicalMatch)
    return true;
  const logicalShiftedSymbol = getLogicalShiftedSymbolCandidate(parsed.codepoint, parsed.modifier, SHIFTED_SYMBOL_KEYS);
  return logicalShiftedSymbol?.modifier === expectedModifier && logicalShiftedSymbol.codepoint === expectedKeycode;
}
function parseKeyId(keyId) {
  let key = keyId.toLowerCase();
  const modifiers = /* @__PURE__ */ new Set();
  while (true) {
    const modifier = MODIFIER_NAMES.find((name) => key.startsWith(`${name}+`));
    if (!modifier)
      break;
    if (modifiers.has(modifier))
      return null;
    modifiers.add(modifier);
    key = key.slice(modifier.length + 1);
  }
  if (!key || key.includes("+") && key !== "+")
    return null;
  return {
    key,
    ctrl: modifiers.has("ctrl"),
    shift: modifiers.has("shift"),
    alt: modifiers.has("alt"),
    super: modifiers.has("super")
  };
}
function matchesKey(data, keyId) {
  const parsed = parseKeyId(keyId);
  if (!parsed)
    return false;
  const { key, ctrl, shift, alt, super: superModifier } = parsed;
  let modifier = 0;
  if (shift)
    modifier |= MODIFIERS.shift;
  if (alt)
    modifier |= MODIFIERS.alt;
  if (ctrl)
    modifier |= MODIFIERS.ctrl;
  if (superModifier)
    modifier |= MODIFIERS.super;
  switch (key) {
    case "escape":
    case "esc":
      if (modifier !== 0)
        return false;
      return data === "\x1B" || matchesKittySequence(data, CODEPOINTS.escape, 0) || matchesModifyOtherKeys(data, CODEPOINTS.escape, 0);
    case "space":
      if (!_kittyProtocolActive) {
        if (modifier === MODIFIERS.ctrl && data === "\0") {
          return true;
        }
        if (modifier === MODIFIERS.alt && data === "\x1B ") {
          return true;
        }
      }
      if (modifier === 0) {
        return data === " " || matchesKittySequence(data, CODEPOINTS.space, 0) || matchesModifyOtherKeys(data, CODEPOINTS.space, 0);
      }
      return matchesKittySequence(data, CODEPOINTS.space, modifier) || matchesModifyOtherKeys(data, CODEPOINTS.space, modifier);
    case "tab":
      if (modifier === MODIFIERS.shift) {
        return data === "\x1B[Z" || matchesKittySequence(data, CODEPOINTS.tab, MODIFIERS.shift) || matchesModifyOtherKeys(data, CODEPOINTS.tab, MODIFIERS.shift);
      }
      if (modifier === 0) {
        return data === "	" || matchesKittySequence(data, CODEPOINTS.tab, 0);
      }
      return matchesKittySequence(data, CODEPOINTS.tab, modifier) || matchesModifyOtherKeys(data, CODEPOINTS.tab, modifier);
    case "enter":
    case "return":
      if (modifier === MODIFIERS.shift) {
        if (matchesKittySequence(data, CODEPOINTS.enter, MODIFIERS.shift) || matchesKittySequence(data, CODEPOINTS.kpEnter, MODIFIERS.shift)) {
          return true;
        }
        if (matchesModifyOtherKeys(data, CODEPOINTS.enter, MODIFIERS.shift)) {
          return true;
        }
        if (_kittyProtocolActive) {
          return data === "\x1B\r" || data === "\n";
        }
        return false;
      }
      if (modifier === MODIFIERS.alt) {
        if (matchesKittySequence(data, CODEPOINTS.enter, MODIFIERS.alt) || matchesKittySequence(data, CODEPOINTS.kpEnter, MODIFIERS.alt)) {
          return true;
        }
        if (matchesModifyOtherKeys(data, CODEPOINTS.enter, MODIFIERS.alt)) {
          return true;
        }
        if (!_kittyProtocolActive) {
          return data === "\x1B\r";
        }
        return false;
      }
      if (modifier === 0) {
        return data === "\r" || !_kittyProtocolActive && data === "\n" || data === "\x1BOM" || // SS3 M (numpad enter in some terminals)
        matchesKittySequence(data, CODEPOINTS.enter, 0) || matchesKittySequence(data, CODEPOINTS.kpEnter, 0);
      }
      return matchesKittySequence(data, CODEPOINTS.enter, modifier) || matchesKittySequence(data, CODEPOINTS.kpEnter, modifier) || matchesModifyOtherKeys(data, CODEPOINTS.enter, modifier);
    case "backspace":
      if (modifier === MODIFIERS.alt) {
        if (data === "\x1B\x7F" || data === "\x1B\b") {
          return true;
        }
        return matchesKittySequence(data, CODEPOINTS.backspace, MODIFIERS.alt) || matchesModifyOtherKeys(data, CODEPOINTS.backspace, MODIFIERS.alt);
      }
      if (modifier === MODIFIERS.ctrl) {
        if (matchesRawBackspace(data, MODIFIERS.ctrl))
          return true;
        return matchesKittySequence(data, CODEPOINTS.backspace, MODIFIERS.ctrl) || matchesModifyOtherKeys(data, CODEPOINTS.backspace, MODIFIERS.ctrl);
      }
      if (modifier === 0) {
        return matchesRawBackspace(data, 0) || matchesKittySequence(data, CODEPOINTS.backspace, 0) || matchesModifyOtherKeys(data, CODEPOINTS.backspace, 0);
      }
      return matchesKittySequence(data, CODEPOINTS.backspace, modifier) || matchesModifyOtherKeys(data, CODEPOINTS.backspace, modifier);
    case "insert":
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.insert) || matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.insert, 0);
      }
      if (matchesLegacyModifierSequence(data, "insert", modifier)) {
        return true;
      }
      return matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.insert, modifier);
    case "delete":
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.delete) || matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.delete, 0);
      }
      if (matchesLegacyModifierSequence(data, "delete", modifier)) {
        return true;
      }
      return matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.delete, modifier);
    case "clear":
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.clear);
      }
      return matchesLegacyModifierSequence(data, "clear", modifier);
    case "home":
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.home) || matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.home, 0);
      }
      if (matchesLegacyModifierSequence(data, "home", modifier)) {
        return true;
      }
      return matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.home, modifier);
    case "end":
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.end) || matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.end, 0);
      }
      if (matchesLegacyModifierSequence(data, "end", modifier)) {
        return true;
      }
      return matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.end, modifier);
    case "pageup":
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.pageUp) || matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.pageUp, 0);
      }
      if (matchesLegacyModifierSequence(data, "pageUp", modifier)) {
        return true;
      }
      return matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.pageUp, modifier);
    case "pagedown":
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.pageDown) || matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.pageDown, 0);
      }
      if (matchesLegacyModifierSequence(data, "pageDown", modifier)) {
        return true;
      }
      return matchesKittySequence(data, FUNCTIONAL_CODEPOINTS.pageDown, modifier);
    case "up":
      if (modifier === MODIFIERS.alt) {
        return data === "\x1Bp" || matchesKittySequence(data, ARROW_CODEPOINTS.up, MODIFIERS.alt);
      }
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.up) || matchesKittySequence(data, ARROW_CODEPOINTS.up, 0);
      }
      if (matchesLegacyModifierSequence(data, "up", modifier)) {
        return true;
      }
      return matchesKittySequence(data, ARROW_CODEPOINTS.up, modifier);
    case "down":
      if (modifier === MODIFIERS.alt) {
        return data === "\x1Bn" || matchesKittySequence(data, ARROW_CODEPOINTS.down, MODIFIERS.alt);
      }
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.down) || matchesKittySequence(data, ARROW_CODEPOINTS.down, 0);
      }
      if (matchesLegacyModifierSequence(data, "down", modifier)) {
        return true;
      }
      return matchesKittySequence(data, ARROW_CODEPOINTS.down, modifier);
    case "left":
      if (modifier === MODIFIERS.alt) {
        return data === "\x1B[1;3D" || !_kittyProtocolActive && data === "\x1BB" || data === "\x1Bb" || matchesKittySequence(data, ARROW_CODEPOINTS.left, MODIFIERS.alt);
      }
      if (modifier === MODIFIERS.ctrl) {
        return data === "\x1B[1;5D" || matchesLegacyModifierSequence(data, "left", MODIFIERS.ctrl) || matchesKittySequence(data, ARROW_CODEPOINTS.left, MODIFIERS.ctrl);
      }
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.left) || matchesKittySequence(data, ARROW_CODEPOINTS.left, 0);
      }
      if (matchesLegacyModifierSequence(data, "left", modifier)) {
        return true;
      }
      return matchesKittySequence(data, ARROW_CODEPOINTS.left, modifier);
    case "right":
      if (modifier === MODIFIERS.alt) {
        return data === "\x1B[1;3C" || !_kittyProtocolActive && data === "\x1BF" || data === "\x1Bf" || matchesKittySequence(data, ARROW_CODEPOINTS.right, MODIFIERS.alt);
      }
      if (modifier === MODIFIERS.ctrl) {
        return data === "\x1B[1;5C" || matchesLegacyModifierSequence(data, "right", MODIFIERS.ctrl) || matchesKittySequence(data, ARROW_CODEPOINTS.right, MODIFIERS.ctrl);
      }
      if (modifier === 0) {
        return matchesLegacySequence(data, LEGACY_KEY_SEQUENCES.right) || matchesKittySequence(data, ARROW_CODEPOINTS.right, 0);
      }
      if (matchesLegacyModifierSequence(data, "right", modifier)) {
        return true;
      }
      return matchesKittySequence(data, ARROW_CODEPOINTS.right, modifier);
    case "f1":
    case "f2":
    case "f3":
    case "f4":
    case "f5":
    case "f6":
    case "f7":
    case "f8":
    case "f9":
    case "f10":
    case "f11":
    case "f12": {
      const functionKey = key;
      if (modifier === 0 && matchesLegacySequence(data, LEGACY_KEY_SEQUENCES[functionKey])) {
        return true;
      }
      return matchesKittySequence(data, FUNCTIONAL_CODEPOINTS[functionKey], modifier);
    }
  }
  if (key.length === 1 && (key >= "a" && key <= "z" || isDigitKey(key) || SYMBOL_KEYS.has(key))) {
    const codepoint = key.charCodeAt(0);
    const rawCtrl = rawCtrlChar(key);
    const isLetter = key >= "a" && key <= "z";
    const isDigit = isDigitKey(key);
    if (modifier === MODIFIERS.ctrl + MODIFIERS.alt && !_kittyProtocolActive && rawCtrl) {
      if (data === `\x1B${rawCtrl}`)
        return true;
    }
    if (modifier === MODIFIERS.alt && !_kittyProtocolActive && (isLetter || isDigit || SYMBOL_KEYS.has(key))) {
      if (data === `\x1B${key}`)
        return true;
    }
    if (modifier === MODIFIERS.ctrl) {
      if (rawCtrl && data === rawCtrl)
        return true;
      return matchesKittySequence(data, codepoint, MODIFIERS.ctrl) || matchesPrintableModifyOtherKeys(data, codepoint, MODIFIERS.ctrl);
    }
    if (modifier === MODIFIERS.shift + MODIFIERS.ctrl) {
      return matchesKittySequence(data, codepoint, MODIFIERS.shift + MODIFIERS.ctrl) || matchesPrintableModifyOtherKeys(data, codepoint, MODIFIERS.shift + MODIFIERS.ctrl);
    }
    if (modifier === MODIFIERS.shift) {
      if (isLetter && data === key.toUpperCase())
        return true;
      return matchesKittySequence(data, codepoint, MODIFIERS.shift) || matchesPrintableModifyOtherKeys(data, codepoint, MODIFIERS.shift);
    }
    if (modifier !== 0) {
      return matchesKittySequence(data, codepoint, modifier) || matchesPrintableModifyOtherKeys(data, codepoint, modifier);
    }
    return data === key || matchesKittySequence(data, codepoint, 0) || matchesPrintableModifyOtherKeys(data, codepoint, 0);
  }
  return false;
}
var KITTY_CSI_U_REGEX = /^\x1b\[(\d+)(?::(\d*))?(?::(\d+))?(?:;(\d+))?(?::(\d+))?u$/;
var KITTY_PRINTABLE_ALLOWED_MODIFIERS = MODIFIERS.shift | LOCK_MASK;
function isControlCodepoint(codepoint) {
  return codepoint < 32 || codepoint === 127 || codepoint >= 128 && codepoint <= 159;
}
function decodeKittyPrintable(data) {
  const match = data.match(KITTY_CSI_U_REGEX);
  if (!match)
    return void 0;
  const codepoint = Number.parseInt(match[1] ?? "", 10);
  if (!Number.isFinite(codepoint))
    return void 0;
  const shiftedKey = match[2] && match[2].length > 0 ? Number.parseInt(match[2], 10) : void 0;
  const modValue = match[4] ? Number.parseInt(match[4], 10) : 1;
  const modifier = Number.isFinite(modValue) ? modValue - 1 : 0;
  if ((modifier & ~KITTY_PRINTABLE_ALLOWED_MODIFIERS) !== 0)
    return void 0;
  if (modifier & (MODIFIERS.alt | MODIFIERS.ctrl))
    return void 0;
  let effectiveCodepoint = codepoint;
  if (modifier & MODIFIERS.shift && typeof shiftedKey === "number") {
    effectiveCodepoint = shiftedKey;
  }
  effectiveCodepoint = normalizeKittyFunctionalCodepoint(effectiveCodepoint);
  if (!Number.isFinite(effectiveCodepoint) || isControlCodepoint(effectiveCodepoint))
    return void 0;
  if (effectiveCodepoint >= KITTY_FUNCTIONAL_PUA_START && effectiveCodepoint <= KITTY_FUNCTIONAL_PUA_END) {
    return void 0;
  }
  try {
    return String.fromCodePoint(effectiveCodepoint);
  } catch {
    return void 0;
  }
}
function decodeModifyOtherKeysPrintable(data) {
  const parsed = parseModifyOtherKeysSequence(data);
  if (!parsed)
    return void 0;
  const modifier = parsed.modifier & ~LOCK_MASK;
  if ((modifier & ~MODIFIERS.shift) !== 0)
    return void 0;
  if (!Number.isFinite(parsed.codepoint) || isControlCodepoint(parsed.codepoint))
    return void 0;
  try {
    return String.fromCodePoint(parsed.codepoint);
  } catch {
    return void 0;
  }
}
function decodePrintableKey(data) {
  return decodeKittyPrintable(data) ?? decodeModifyOtherKeysPrintable(data);
}

// node_modules/@earendil-works/pi-tui/dist/terminal-colors.js
function hexToRgb(hex) {
  const normalized = hex.startsWith("#") ? hex.slice(1) : hex;
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b2 = parseInt(normalized.slice(4, 6), 16);
  return { r, g, b: b2 };
}
function parseOscHexChannel(channel) {
  if (!/^[0-9a-f]+$/i.test(channel)) {
    return void 0;
  }
  const max = 16 ** channel.length - 1;
  if (max <= 0) {
    return void 0;
  }
  return Math.round(parseInt(channel, 16) / max * 255);
}
var OSC_COLOR_RESPONSE_PATTERN = /^\x1b\](?:(1[01])|4;(\d{1,3}));([^\x07\x1b]*)(?:\x07|\x1b\\)$/i;
var COLOR_SCHEME_REPORT_PATTERN = /^(?:\x1b\[\?997;(1|2)n)+$/;
function parseOscColorResponse(data) {
  const match = data.match(OSC_COLOR_RESPONSE_PATTERN);
  if (!match) {
    return void 0;
  }
  const target = match[1] === "10" ? "foreground" : match[1] === "11" ? "background" : Number.parseInt(match[2], 10);
  return { target, rgb: parseOscColorValue(match[3]) };
}
function parseOscColorValue(rawValue) {
  const value = rawValue.trim();
  if (value.startsWith("#")) {
    const hex = value.slice(1);
    if (/^[0-9a-f]{6}$/i.test(hex)) {
      return hexToRgb(value);
    }
    if (/^[0-9a-f]{12}$/i.test(hex)) {
      const r2 = parseOscHexChannel(hex.slice(0, 4));
      const g2 = parseOscHexChannel(hex.slice(4, 8));
      const b3 = parseOscHexChannel(hex.slice(8, 12));
      return r2 !== void 0 && g2 !== void 0 && b3 !== void 0 ? { r: r2, g: g2, b: b3 } : void 0;
    }
    return void 0;
  }
  const rgbValue = value.replace(/^rgba?:/i, "");
  const [red, green, blue] = rgbValue.split("/");
  if (red === void 0 || green === void 0 || blue === void 0) {
    return void 0;
  }
  const r = parseOscHexChannel(red);
  const g = parseOscHexChannel(green);
  const b2 = parseOscHexChannel(blue);
  return r !== void 0 && g !== void 0 && b2 !== void 0 ? { r, g, b: b2 } : void 0;
}
function parseTerminalColorSchemeReport(data) {
  const match = data.match(COLOR_SCHEME_REPORT_PATTERN);
  if (!match) {
    return void 0;
  }
  return match[1] === "2" ? "light" : "dark";
}

// node_modules/@earendil-works/pi-tui/dist/terminal-image.js
import { execSync } from "node:child_process";
var cachedCapabilities = null;
var capabilityOverrides = {};
var cellDimensions = { widthPx: 9, heightPx: 18 };
function setCellDimensions(dims) {
  cellDimensions = dims;
}
function probeTmuxHyperlinks() {
  try {
    const termfeatures = execSync("tmux display-message -p '#{client_termfeatures}'", {
      encoding: "utf8",
      timeout: 250,
      stdio: ["ignore", "pipe", "ignore"]
    });
    return termfeatures.split(",").map((feature) => feature.trim()).includes("hyperlinks");
  } catch {
    return false;
  }
}
function detectCapabilitiesFromEnvironment(tmuxForwardsHyperlink) {
  const termProgram = process.env.TERM_PROGRAM?.toLowerCase() || "";
  const terminalEmulator = process.env.TERMINAL_EMULATOR?.toLowerCase() || "";
  const term = process.env.TERM?.toLowerCase() || "";
  const colorTerm = process.env.COLORTERM?.toLowerCase() || "";
  const hasTrueColorHint = colorTerm === "truecolor" || colorTerm === "24bit" || term.endsWith("-direct");
  const isWindowsConsole = process.platform === "win32";
  if (process.env.TMUX || term.startsWith("tmux")) {
    return { images: null, trueColor: hasTrueColorHint, hyperlinks: tmuxForwardsHyperlink() };
  }
  if (term.startsWith("screen")) {
    return { images: null, trueColor: term.endsWith("-direct"), hyperlinks: false };
  }
  if (termProgram === "herdr") {
    return { images: "kitty", trueColor: hasTrueColorHint, hyperlinks: true };
  }
  if (termProgram === "rex") {
    return { images: "kitty", trueColor: true, hyperlinks: true };
  }
  if (termProgram === "orca" && process.env.ORCA_IMAGE_PROTOCOL === "kitty") {
    return { images: "kitty", trueColor: true, hyperlinks: true };
  }
  if (process.env.KITTY_WINDOW_ID || termProgram === "kitty") {
    return { images: "kitty", trueColor: true, hyperlinks: true };
  }
  if (termProgram === "ghostty" || term.includes("ghostty") || process.env.GHOSTTY_RESOURCES_DIR) {
    return { images: "kitty", trueColor: true, hyperlinks: true };
  }
  if (process.env.WEZTERM_PANE || termProgram === "wezterm") {
    return { images: "kitty", trueColor: true, hyperlinks: true };
  }
  if (termProgram === "warpterminal" || process.env.WARP_SESSION_ID || process.env.WARP_TERMINAL_SESSION_UUID) {
    return { images: "kitty", trueColor: true, hyperlinks: true };
  }
  if (process.env.ITERM_SESSION_ID || termProgram === "iterm.app") {
    return { images: "iterm2", trueColor: true, hyperlinks: true };
  }
  if (process.env.WT_SESSION) {
    return { images: null, trueColor: true, hyperlinks: true };
  }
  const isAlacritty = termProgram === "alacritty" || term.startsWith("alacritty") || process.env.ALACRITTY_WINDOW_ID;
  if (isAlacritty || termProgram === "vscode" || termProgram === "zed") {
    return { images: null, trueColor: true, hyperlinks: true };
  }
  if (terminalEmulator === "jetbrains-jediterm") {
    return { images: null, trueColor: true, hyperlinks: false };
  }
  if (isWindowsConsole) {
    return { images: null, trueColor: true, hyperlinks: false };
  }
  return { images: null, trueColor: hasTrueColorHint, hyperlinks: false };
}
function parseBooleanCapabilityOverride(value) {
  return value === "1" ? true : value === "0" ? false : void 0;
}
function detectCapabilities(tmuxForwardsHyperlink = probeTmuxHyperlinks) {
  const hyperlinks = parseBooleanCapabilityOverride(process.env.PI_HYPERLINKS);
  const detected = detectCapabilitiesFromEnvironment(hyperlinks === void 0 ? tmuxForwardsHyperlink : () => hyperlinks);
  const imageProtocol = process.env.PI_IMAGE_PROTOCOL?.toLowerCase();
  const images = imageProtocol === "kitty" || imageProtocol === "iterm2" ? imageProtocol : imageProtocol === "none" || imageProtocol === "0" ? null : void 0;
  const trueColor = parseBooleanCapabilityOverride(process.env.PI_TRUE_COLOR);
  return {
    ...detected,
    ...images !== void 0 ? { images } : {},
    ...trueColor !== void 0 ? { trueColor } : {},
    ...hyperlinks !== void 0 ? { hyperlinks } : {}
  };
}
function getCapabilities() {
  if (!cachedCapabilities) {
    const hyperlinks = capabilityOverrides.hyperlinks;
    cachedCapabilities = {
      ...detectCapabilities(hyperlinks === void 0 ? void 0 : () => hyperlinks),
      ...capabilityOverrides
    };
  }
  return cachedCapabilities;
}
function setCapabilities(caps) {
  cachedCapabilities = caps;
}
var KITTY_PREFIX = "\x1B_G";
var ITERM2_PREFIX = "\x1B]1337;File=";
function isImageLine(line) {
  if (line.startsWith(KITTY_PREFIX) || line.startsWith(ITERM2_PREFIX)) {
    return true;
  }
  return line.includes(KITTY_PREFIX) || line.includes(ITERM2_PREFIX);
}
function getImageLineExtent(line) {
  const kittyStart = line.indexOf(KITTY_PREFIX);
  if (kittyStart !== -1) {
    const controls = /\x1b_G([^;]*);/.exec(line)?.[1] ?? "";
    const columnValue2 = /(?:^|,)c=(\d+)(?:,|$)/.exec(controls)?.[1];
    const columns = columnValue2 === void 0 ? getRegisteredKittyImageMetadataFromControls(controls)?.columns : Number.parseInt(columnValue2, 10);
    const startCol2 = visibleWidth(line.slice(0, kittyStart));
    const rows = getKittyImagePlacementRows(line) ?? 1;
    return { firstRow: 0, lastRow: rows - 1, startCol: startCol2, endCol: startCol2 + (columns ?? Infinity) };
  }
  const iterm2Start = line.indexOf(ITERM2_PREFIX);
  if (iterm2Start === -1)
    return void 0;
  const before = line.slice(0, iterm2Start);
  const moveUp = /\x1b\[(\d+)A$/.exec(before);
  const columnValue = /[;=]width=(\d+)[;:]/.exec(line.slice(iterm2Start))?.[1];
  const startCol = visibleWidth(moveUp ? before.slice(0, moveUp.index) : before);
  return {
    firstRow: moveUp ? -Number.parseInt(moveUp[1], 10) : 0,
    lastRow: 0,
    startCol,
    endCol: startCol + (columnValue === void 0 ? Infinity : Number.parseInt(columnValue, 10))
  };
}
function stripImageSequences(line) {
  return line.replace(/\x1b_G[^\x1b]*\x1b\\/g, "").replace(/(?:\x1b\[\d+A)?\x1b\]1337;File=[^\x07]*\x07/g, "");
}
function deleteKittyImage(imageId) {
  return `\x1B_Ga=d,d=I,i=${imageId},q=2\x1B\\`;
}
function deleteAllKittyImages() {
  return "\x1B_Ga=d,d=A,q=2\x1B\\";
}
function deleteAllKittyPlacements() {
  return "\x1B_Ga=d,d=a,q=2\x1B\\";
}
var kittyImageMetadata = /* @__PURE__ */ new Map();
var maxKittyImageRows = 0;
function getMaxKittyImageRows() {
  return maxKittyImageRows;
}
function getRegisteredKittyImageMetadataFromControls(controls) {
  const imageId = /(?:^|,)i=(\d+)(?:,|$)/.exec(controls)?.[1];
  return imageId === void 0 ? void 0 : kittyImageMetadata.get(Number.parseInt(imageId, 10));
}
function getRegisteredKittyImageMetadata(line) {
  const controls = /\x1b_G([^;]*);/.exec(line)?.[1];
  return controls === void 0 ? void 0 : getRegisteredKittyImageMetadataFromControls(controls);
}
function getExplicitKittyImageRows(controls) {
  const value = /(?:^|,)r=(\d+)(?:,|$)/.exec(controls)?.[1];
  if (value === void 0)
    return void 0;
  const rows = Number.parseInt(value, 10);
  return rows > 0 ? rows : void 0;
}
function getKittyImageRowsFromControls(controls, fallbackRows) {
  return getExplicitKittyImageRows(controls) ?? fallbackRows;
}
function getKittyImageMetadata(line) {
  const metadata = getRegisteredKittyImageMetadata(line);
  if (!metadata)
    return void 0;
  return {
    imageId: metadata.imageId,
    columns: metadata.columns,
    rows: metadata.rows,
    widthPx: metadata.widthPx,
    heightPx: metadata.heightPx
  };
}
var KITTY_PLACEMENT_CONTROL_KEYS = /* @__PURE__ */ new Set([
  "i",
  "p",
  "x",
  "y",
  "w",
  "h",
  "X",
  "Y",
  "c",
  "r",
  "C",
  "U",
  "z",
  "P",
  "Q",
  "H",
  "V"
]);
function getKittyImagePlacementRows(line) {
  const controls = /\x1b_G([^;]*);/.exec(line)?.[1];
  if (controls === void 0)
    return void 0;
  const explicitRows = getExplicitKittyImageRows(controls);
  if (explicitRows !== void 0)
    return explicitRows;
  return getRegisteredKittyImageMetadataFromControls(controls)?.rows;
}
function getKittyImagePlacement(line) {
  const match = /\x1b_G([^;]*);/.exec(line);
  if (!match)
    return void 0;
  const metadata = getRegisteredKittyImageMetadataFromControls(match[1]);
  if (!metadata)
    return void 0;
  let commandStart = match.index;
  let commandControls = match[1];
  let transmissionEnd;
  while (true) {
    const terminator = line.indexOf("\x1B\\", commandStart + KITTY_PREFIX.length);
    if (terminator === -1)
      return void 0;
    transmissionEnd = terminator + 2;
    if (!/(?:^|,)m=1(?:,|$)/.test(commandControls))
      break;
    commandStart = transmissionEnd;
    if (!line.startsWith(KITTY_PREFIX, commandStart))
      return void 0;
    const controlsEnd = line.indexOf(";", commandStart + KITTY_PREFIX.length);
    if (controlsEnd === -1)
      return void 0;
    commandControls = line.slice(commandStart + KITTY_PREFIX.length, controlsEnd);
  }
  const controls = match[1].split(",").filter((control) => KITTY_PLACEMENT_CONTROL_KEYS.has(control.split("=", 1)[0] ?? ""));
  const sequence = `\x1B_Ga=p,q=2,${controls.join(",")}\x1B\\`;
  return {
    imageId: metadata.imageId,
    transmissionGeneration: metadata.transmissionGeneration,
    transmissionBytes: transmissionEnd - match.index,
    estimatedDecodedBytes: metadata.widthPx * metadata.heightPx * 4,
    rows: getKittyImageRowsFromControls(match[1], metadata.rows),
    sequence,
    replacementLine: `${line.slice(0, match.index)}${sequence}${line.slice(transmissionEnd)}`
  };
}
function cropKittyImageLine(line, hiddenRows, visibleRows) {
  const metadata = getKittyImageMetadata(line);
  const match = /\x1b_G([^;]*);/.exec(line);
  if (!metadata || !match || hiddenRows < 0 || hiddenRows >= metadata.rows || visibleRows <= 0)
    return line;
  const croppedRows = Math.min(visibleRows, metadata.rows - hiddenRows);
  if (hiddenRows === 0 && croppedRows === metadata.rows)
    return line;
  const sourceY = Math.floor(metadata.heightPx * hiddenRows / metadata.rows);
  const sourceEnd = Math.ceil(metadata.heightPx * (hiddenRows + croppedRows) / metadata.rows);
  const sourceHeight = Math.max(1, Math.min(metadata.heightPx, sourceEnd) - sourceY);
  const controls = match[1].split(",").filter((control) => !/^[yhr]=/.test(control));
  controls.push(`y=${sourceY}`, `h=${sourceHeight}`, `r=${croppedRows}`);
  return `${line.slice(0, match.index)}\x1B_G${controls.join(",")};${line.slice(match.index + match[0].length)}`;
}

// node_modules/@earendil-works/pi-tui/dist/tui.js
function dispatchMouseEvent(component, event) {
  const result = component.handleMouse?.(event);
  if (!result)
    return void 0;
  if ("target" in result) {
    const forwarded = result;
    return forwarded.focus && component.handleInput ? { ...forwarded, focusTarget: component } : forwarded;
  }
  if (!result.handled && !result.capture && !result.focus)
    return void 0;
  return {
    ...result,
    handled: true,
    ...result.focus ? { focusTarget: component } : {},
    target: {
      component,
      originX: event.screenX - event.x,
      originY: event.screenY - event.y,
      width: event.width,
      height: event.height
    }
  };
}
function retargetMouseEvent(event, target) {
  return {
    ...event,
    x: event.screenX - target.originX,
    y: event.screenY - target.originY,
    width: target.width,
    height: target.height
  };
}
var TERMINAL_PALETTE_SIZE = 16;
var TERMINAL_COLOR_REPLY_COUNT = 2 + TERMINAL_PALETTE_SIZE;
var TERMINAL_COLOR_QUERY = `\x1B]10;?\x07\x1B]11;?\x07${Array.from({ length: TERMINAL_PALETTE_SIZE }, (_2, index) => `\x1B]4;${index};?\x07`).join("")}\x1B[c`;
var DEVICE_ATTRIBUTES_RESPONSE_PATTERN = /^\x1b\[\?[\d;]*c$/;
function isFocusable(component) {
  return component !== null && "focused" in component;
}
var CURSOR_MARKER = "\x1B_pi:c\x07";
var FAKE_CURSOR_START = "\x1B_pi:fc\x07";
var FAKE_CURSOR_END = "\x1B_pi:/fc\x07";
var FOCUSED_FAKE_CURSOR = /(\x1b_pi:c\x07)\x1b_pi:fc\x07(.*?)(?:\x1b_pi:\/fc\x07|$)/s;
function renderFakeCursor(text) {
  return `${FAKE_CURSOR_START}${text}${FAKE_CURSOR_END}`;
}
function parseSizeValue(value, referenceSize) {
  if (value === void 0)
    return void 0;
  if (typeof value === "number")
    return value;
  const match = value.match(/^(\d+(?:\.\d+)?)%$/);
  if (match) {
    return Math.floor(referenceSize * parseFloat(match[1]) / 100);
  }
  return void 0;
}
var RENDER_CHILD_LINES = /* @__PURE__ */ Symbol("renderChildLines");
var RENDERED_CHILD_LINES = /* @__PURE__ */ Symbol("renderedChildLines");
var ChildLines = class {
  width;
  children;
  /** Each child's output. An unchanged child's entry takes the array it returned last, see renderChildLines. */
  entries;
  /** Number of lines. */
  height;
  joined;
  constructor(width, children, entries) {
    this.width = width;
    this.children = children;
    this.entries = entries;
    let height = 0;
    for (const entry of entries)
      height += entryHeight(entry);
    this.height = height;
  }
  /** The children's lines as one array. The first call copies every line, through nested containers; later calls return the same array. */
  joinLines() {
    if (!this.joined) {
      const lines = new Array(this.height);
      appendEntries(this.entries, lines, 0);
      this.joined = lines;
    }
    return this.joined;
  }
  /** The place `row` shows, kept in a form that finds it again in these children's lines at another width. */
  anchorAt(row) {
    const path8 = [];
    let current = this;
    let offset = row;
    while (true) {
      let index = 0;
      while (index < current.entries.length && offset >= entryHeight(current.entries[index])) {
        offset -= entryHeight(current.entries[index]);
        index++;
      }
      const entry = current.entries[index];
      if (!entry)
        return void 0;
      path8.push(index);
      if (entry.kind === "nested") {
        current = entry.childLines;
        continue;
      }
      let textBefore = 0;
      for (let line = 0; line < offset; line++)
        textBefore += countText(entry.lines[line]);
      let place = { kind: "text" };
      if (countText(entry.lines[offset]) === 0) {
        let blankRowsAbove = 0;
        while (blankRowsAbove < offset && countText(entry.lines[offset - blankRowsAbove - 1]) === 0)
          blankRowsAbove++;
        place = { kind: "blank", blankRowsAbove };
      }
      return { path: path8, component: current.children[index], textBefore, place };
    }
  }
  /** The row that shows `anchor` in these lines. Undefined when another component is at the anchor's path. */
  rowOf(anchor) {
    const found = followPath(this, anchor.path, anchor.component);
    if (!found)
      return void 0;
    const { lines } = found;
    let index = 0;
    let count = 0;
    if (anchor.place.kind === "text") {
      while (index < lines.length && count + countText(lines[index]) <= anchor.textBefore) {
        count += countText(lines[index]);
        index++;
      }
    } else {
      while (index < lines.length && count < anchor.textBefore)
        count += countText(lines[index++]);
      for (let blank = 0; blank < anchor.place.blankRowsAbove && index + 1 < lines.length; blank++) {
        if (countText(lines[index + 1]) > 0)
          break;
        index++;
      }
    }
    return found.row + Math.min(index, Math.max(0, lines.length - 1));
  }
};
function followPath(childLines, path8, component) {
  let current = childLines;
  let row = 0;
  for (let depth = 0; depth < path8.length; depth++) {
    const index = path8[depth];
    const entry = current.entries[index];
    if (!entry)
      return void 0;
    for (let previous = 0; previous < index; previous++)
      row += entryHeight(current.entries[previous]);
    if (depth === path8.length - 1) {
      return entry.kind === "lines" && current.children[index] === component ? { row, lines: entry.lines } : void 0;
    }
    if (entry.kind !== "nested")
      return void 0;
    current = entry.childLines;
  }
  return void 0;
}
function countText(line) {
  let count = 0;
  for (let index = 0; index < line.length; index++) {
    const code = line.charCodeAt(index);
    if (code === 27) {
      const ansi = extractAnsiCode(line, index);
      if (ansi)
        index += ansi.length - 1;
    } else if (code > 32 && code !== 160 && (code < 9472 || code > 9631)) {
      count++;
    }
  }
  return count;
}
function entryHeight(entry) {
  return entry.kind === "lines" ? entry.lines.length : entry.childLines.height;
}
function appendEntries(entries, into, at2) {
  for (const entry of entries) {
    if (entry.kind === "nested") {
      at2 = appendEntries(entry.childLines.entries, into, at2);
      continue;
    }
    const part = entry.lines;
    for (let index = 0; index < part.length; index++)
      into[at2++] = part[index];
  }
  return at2;
}
function sameLines(a, b2) {
  if (a === b2)
    return true;
  if (a.length !== b2.length)
    return false;
  for (let index = 0; index < a.length; index++) {
    if (a[index] !== b2[index])
      return false;
  }
  return true;
}
function isPlainContainer(component) {
  return component instanceof Container && component.render === containerRender;
}
function getRenderedChildLines(component) {
  return component instanceof Container ? component[RENDERED_CHILD_LINES]() : void 0;
}
function renderChildLines(children, width, previous) {
  const count = children.length;
  const reusable = previous?.width === width && previous.children.length === count ? previous : void 0;
  let entries = reusable ? void 0 : [];
  for (let index = 0; index < count; index++) {
    const child = children[index];
    const entry = renderEntry(child, width, reusable?.children[index] === child ? reusable.entries[index] : void 0);
    if (entries) {
      entries.push(entry);
      continue;
    }
    const previousEntry = reusable.entries[index];
    if (entry === previousEntry)
      continue;
    if (child === reusable.children[index] && entry.kind === "lines" && previousEntry.kind === "lines" && sameLines(entry.lines, previousEntry.lines)) {
      reusable.entries[index] = entry;
      continue;
    }
    entries = reusable.entries.slice(0, index);
    entries.push(entry);
  }
  if (!entries)
    return reusable;
  return new ChildLines(width, children.slice(), entries);
}
function renderEntry(child, width, previous) {
  if (isPlainContainer(child)) {
    const childLines = child[RENDER_CHILD_LINES](width);
    return previous?.kind === "nested" && previous.childLines === childLines ? previous : { kind: "nested", childLines };
  }
  const lines = child.render(width);
  return previous?.kind === "lines" && previous.lines === lines ? previous : { kind: "lines", lines };
}
function dispatchMouseToChildLines(layout, event) {
  let childY = 0;
  for (let index = 0; index < layout.children.length; index++) {
    const childHeight = entryHeight(layout.entries[index]);
    if (event.y >= childY && event.y < childY + childHeight) {
      return dispatchMouseEvent(layout.children[index], { ...event, y: event.y - childY, height: childHeight });
    }
    childY += childHeight;
  }
  return void 0;
}
var Container = class {
  children = [];
  childLines;
  addChild(component) {
    this.children.push(component);
  }
  removeChild(component) {
    const index = this.children.indexOf(component);
    if (index !== -1) {
      this.children.splice(index, 1);
    }
  }
  clear() {
    this.children = [];
  }
  invalidate() {
    for (const child of this.children) {
      child.invalidate?.();
    }
  }
  handleMouse(event) {
    if (event.y < 0 || event.y >= event.height)
      return void 0;
    const layout = this.childLines?.width === event.width ? this.childLines : renderChildLines(this.children, event.width, void 0);
    const result = dispatchMouseToChildLines(layout, event);
    if (result?.focus && this.handleInput)
      return { ...result, focusTarget: this };
    return result;
  }
  render(width) {
    return this[RENDER_CHILD_LINES](width).joinLines();
  }
  /**
   * Render the children and keep their output without joining it. A parent container calls this instead of render()
   * on a nested plain container, so the lines are joined once, by the outermost container. Keyed by a module symbol, so
   * it is not public and no subclass method can take its place by name.
   */
  [RENDER_CHILD_LINES](width) {
    this.childLines = renderChildLines(this.children, width, this.childLines);
    return this.childLines;
  }
  /** The child lines of the last render, read by getRenderedChildLines. */
  [RENDERED_CHILD_LINES]() {
    return this.childLines;
  }
};
var containerRender = Container.prototype.render;
var SEGMENT_RESET = "\x1B[0m\x1B]8;;\x07";
function compositeTuiLine(baseLine, overlayLine, startCol, overlayWidth, totalWidth) {
  if (isImageLine(baseLine))
    return baseLine;
  const afterStart = startCol + overlayWidth;
  const base = extractSegments(baseLine, startCol, afterStart, totalWidth - afterStart, true);
  const overlay = sliceWithWidth(overlayLine, 0, overlayWidth, true);
  const beforePad = Math.max(0, startCol - base.beforeWidth);
  const overlayPad = Math.max(0, overlayWidth - overlay.width);
  const actualBeforeWidth = Math.max(startCol, base.beforeWidth);
  const actualOverlayWidth = Math.max(overlayWidth, overlay.width);
  const afterTarget = Math.max(0, totalWidth - actualBeforeWidth - actualOverlayWidth);
  const afterPad = Math.max(0, afterTarget - base.afterWidth);
  const result = base.before + " ".repeat(beforePad) + SEGMENT_RESET + overlay.text + " ".repeat(overlayPad) + SEGMENT_RESET + base.after + " ".repeat(afterPad);
  return visibleWidth(result) <= totalWidth ? result : sliceByColumn(result, 0, totalWidth, true);
}
function hideImagesUnderOverlay(lines, overlay, viewportStart) {
  if (overlay.height === 0)
    return;
  for (let index = Math.max(0, viewportStart - getMaxKittyImageRows()); index < lines.length; index++) {
    const line = lines[index];
    const extent = getImageLineExtent(line);
    if (!extent)
      continue;
    const firstRow = index + extent.firstRow - viewportStart;
    const lastRow = index + extent.lastRow - viewportStart;
    if (firstRow < overlay.row + overlay.height && lastRow >= overlay.row && extent.startCol < overlay.col + overlay.width && extent.endCol > overlay.col) {
      lines[index] = stripImageSequences(line);
    }
  }
}
var VIEWPORT_TUI = /* @__PURE__ */ Symbol.for("@earendil-works/pi-tui/viewport");
var TuiBase = class _TuiBase extends Container {
  terminal;
  focusedComponent = null;
  inputListeners = /* @__PURE__ */ new Set();
  /** Global callback for debug key (Shift+Ctrl+D). Called before input is forwarded to focused component. */
  onDebug;
  suspendSignalHandler;
  suspendSignalListener = () => this.suspendSignalHandler?.();
  // From start() until stop(). Unlike `stopped`, false before the first start().
  ownsTerminal = false;
  suspendSignalListening = false;
  renderRequested = false;
  /**
   * Whether a render request since the last frame may have changed component output. Only
   * `requestViewRender()` leaves it false, so a renderer may reuse the previous frame's output.
   */
  contentChanged = true;
  immediateRenderScheduled = false;
  renderTimer;
  lastRenderAt = 0;
  static MIN_RENDER_INTERVAL_MS = 16;
  // Frames that change content wait twice the median cost of the last five, so rendering a long transcript takes at
  // most about half a core; the median ignores a single slow frame (a GC pause, a resize). The cap keeps a slow frame
  // rate from lagging behind streamed text.
  static MAX_RENDER_INTERVAL_MS = 100;
  static FRAME_COST_SAMPLES = 5;
  frameCosts = [];
  frameCostIndex = 0;
  /** A scroll, selection or other view change is waiting for a frame; it renders at the minimum interval. */
  viewChangeRequested = false;
  showHardwareCursor = false;
  clearOnShrink = false;
  fullRedrawCount = 0;
  stopped = false;
  /**
   * Color queries waiting for their DA1 reply, oldest first. Terminals answer in order, so color
   * replies belong to the oldest one. Queries stay here after a timeout to collect late replies.
   */
  pendingTerminalColorQueries = [];
  terminalColorSchemeListeners = /* @__PURE__ */ new Set();
  terminalColorSchemeNotificationsEnabled = false;
  /** Directory for debug/crash logs. When undefined, debug logging is disabled and crash dumps fall back to the OS temp directory. */
  logDirectory;
  // Overlay stack for modal components rendered on top of base content
  focusOrderCounter = 0;
  overlayStack = [];
  renderedOverlayLayouts = [];
  get hasOverlayEntries() {
    return this.overlayStack.length > 0;
  }
  overlayFocusRestore = { status: "inactive" };
  constructor(terminal, showHardwareCursor, logDirectory) {
    super();
    this.terminal = terminal;
    this.logDirectory = logDirectory;
    if (showHardwareCursor !== void 0) {
      this.showHardwareCursor = showHardwareCursor;
    }
  }
  resetRenderState() {
  }
  beforeTerminalStart() {
  }
  afterTerminalStart() {
  }
  beforeTerminalStop(_options) {
  }
  afterTerminalStop(_options) {
  }
  /** Mode resets written before the terminal's own resets when the process exits without stop(). */
  getExitRestorePrefix() {
    return `${this.terminalColorSchemeNotificationsEnabled ? "\x1B[?2031l" : ""}\x1B[?25h`;
  }
  /** Mode resets written after the terminal's own resets when the process exits without stop(). */
  getExitRestoreSuffix() {
    return "";
  }
  /**
   * Last-resort restore for exit paths that skip stop(), e.g. a direct process.exit() (#11170).
   * Hard kills and native aborts run no JavaScript and cannot be covered.
   */
  exitRestoreHandler = () => {
    if (this.stopped)
      return;
    try {
      this.terminal.restoreOnExit?.(this.getExitRestorePrefix(), this.getExitRestoreSuffix());
    } catch {
    }
  };
  get fullRedraws() {
    return this.fullRedrawCount;
  }
  getShowHardwareCursor() {
    return this.showHardwareCursor;
  }
  setShowHardwareCursor(enabled) {
    if (this.showHardwareCursor === enabled)
      return;
    this.showHardwareCursor = enabled;
    if (!enabled) {
      this.hideTerminalCursor();
    }
    this.requestRender();
  }
  getClearOnShrink() {
    return this.clearOnShrink;
  }
  /**
   * Set whether to trigger full re-render when content shrinks.
   * When true, empty rows are cleared when content shrinks.
   * When false (default), empty rows remain (reduces redraws on slower terminals).
   */
  setClearOnShrink(enabled) {
    this.clearOnShrink = enabled;
  }
  getFocusedComponent() {
    return this.focusedComponent;
  }
  setFocus(component) {
    this.setFocusInternal({ component, overlayFocusRestore: "clear" });
  }
  setFocusInternal({ component, overlayFocusRestore }) {
    this.contentChanged = true;
    const previousFocus = this.focusedComponent;
    let nextFocus = component;
    const previousFocusedOverlay = previousFocus ? this.overlayStack.find((entry) => entry.component === previousFocus && this.isOverlayVisible(entry)) : void 0;
    const nextFocusIsOverlay = nextFocus ? this.overlayStack.some((entry) => entry.component === nextFocus) : false;
    const restoreState = this.getVisibleOverlayFocusRestore();
    if (nextFocus && !nextFocusIsOverlay) {
      if (restoreState.status === "blocked" && restoreState.blockedBy === previousFocus) {
        if (restoreState.resume.status === "focus-target" || !this.isComponentMounted(restoreState.blockedBy)) {
          nextFocus = this.resolveBlockedOverlayFocusResume(restoreState);
        } else {
          this.overlayFocusRestore = {
            status: "blocked",
            overlay: restoreState.overlay,
            blockedBy: nextFocus,
            resume: restoreState.resume
          };
        }
      } else if (previousFocusedOverlay && restoreState.status !== "inactive" && restoreState.overlay === previousFocusedOverlay && !this.isOverlayFocusAncestor(previousFocusedOverlay, nextFocus)) {
        this.overlayFocusRestore = {
          status: "blocked",
          overlay: previousFocusedOverlay,
          blockedBy: nextFocus,
          resume: { status: "restore-overlay" }
        };
      }
    } else if (nextFocus === null) {
      if (restoreState.status === "blocked" && restoreState.blockedBy === previousFocus) {
        nextFocus = this.resolveBlockedOverlayFocusResume(restoreState);
      } else if (overlayFocusRestore === "clear") {
        this.clearOverlayFocusRestore();
      }
    }
    if (isFocusable(this.focusedComponent)) {
      this.focusedComponent.focused = false;
    }
    this.focusedComponent = nextFocus;
    if (isFocusable(nextFocus)) {
      nextFocus.focused = true;
    }
    const focusedOverlay = nextFocus ? this.overlayStack.find((entry) => entry.component === nextFocus && this.isOverlayVisible(entry)) : void 0;
    if (focusedOverlay) {
      this.overlayFocusRestore = { status: "eligible", overlay: focusedOverlay };
    }
  }
  clearOverlayFocusRestore() {
    this.overlayFocusRestore = { status: "inactive" };
  }
  clearOverlayFocusRestoreFor(overlay) {
    if (this.overlayFocusRestore.status !== "inactive" && this.overlayFocusRestore.overlay === overlay) {
      this.clearOverlayFocusRestore();
    }
  }
  resolveBlockedOverlayFocusResume(restoreState) {
    if (restoreState.resume.status === "restore-overlay")
      return restoreState.overlay.component;
    this.clearOverlayFocusRestore();
    return restoreState.resume.target;
  }
  getVisibleOverlayFocusRestore() {
    const restoreState = this.overlayFocusRestore;
    if (restoreState.status === "inactive")
      return restoreState;
    if (!this.overlayStack.includes(restoreState.overlay) || !this.isOverlayVisible(restoreState.overlay)) {
      return { status: "inactive" };
    }
    return restoreState;
  }
  isOverlayFocusAncestor(entry, component) {
    const visited = /* @__PURE__ */ new Set();
    let current = entry.preFocus;
    while (current && !visited.has(current)) {
      visited.add(current);
      if (current === component)
        return true;
      current = this.overlayStack.find((overlay) => overlay.component === current)?.preFocus ?? null;
    }
    return false;
  }
  retargetOverlayPreFocus(removed) {
    for (const overlay of this.overlayStack) {
      if (overlay !== removed && overlay.preFocus === removed.component) {
        overlay.preFocus = removed.preFocus;
      }
    }
  }
  getMountedRoots() {
    return this.children;
  }
  isComponentMounted(component) {
    return this.getMountedRoots().some((child) => this.containsComponent(child, component));
  }
  containsComponent(root, target) {
    if (root === target)
      return true;
    if (!(root instanceof Container))
      return false;
    return root.children.some((child) => this.containsComponent(child, target));
  }
  /**
   * Show an overlay component with configurable positioning and sizing.
   * Returns a handle to control the overlay's visibility.
   */
  showOverlay(component, options) {
    const entry = {
      component,
      ...options === void 0 ? {} : { options },
      preFocus: this.focusedComponent,
      hidden: false,
      focusOrder: ++this.focusOrderCounter
    };
    this.overlayStack.push(entry);
    if (!options?.nonCapturing && this.isOverlayVisible(entry)) {
      this.setFocus(component);
    }
    this.hideTerminalCursor();
    this.requestRender();
    return {
      hide: () => {
        const index = this.overlayStack.indexOf(entry);
        if (index !== -1) {
          this.clearOverlayFocusRestoreFor(entry);
          this.retargetOverlayPreFocus(entry);
          this.overlayStack.splice(index, 1);
          if (this.focusedComponent === component) {
            const topVisible = this.getTopmostVisibleOverlay();
            this.setFocus(topVisible?.component ?? entry.preFocus);
          }
          if (this.overlayStack.length === 0)
            this.hideTerminalCursor();
          this.requestRender();
        }
      },
      setHidden: (hidden) => {
        if (entry.hidden === hidden)
          return;
        entry.hidden = hidden;
        if (hidden) {
          this.clearOverlayFocusRestoreFor(entry);
          if (this.focusedComponent === component) {
            const topVisible = this.getTopmostVisibleOverlay();
            this.setFocus(topVisible?.component ?? entry.preFocus);
          }
        } else {
          if (!options?.nonCapturing && this.isOverlayVisible(entry)) {
            entry.focusOrder = ++this.focusOrderCounter;
            this.setFocus(component);
          }
        }
        this.requestRender();
      },
      isHidden: () => entry.hidden,
      focus: () => {
        if (!this.overlayStack.includes(entry) || !this.isOverlayVisible(entry))
          return;
        entry.focusOrder = ++this.focusOrderCounter;
        this.setFocus(component);
        this.requestRender();
      },
      unfocus: (unfocusOptions) => {
        const isFocused = this.focusedComponent === component;
        const restoreState = this.overlayFocusRestore;
        const hasPendingRestore = restoreState.status !== "inactive" && restoreState.overlay === entry;
        if (!isFocused && !hasPendingRestore)
          return;
        if (restoreState.status === "blocked" && restoreState.overlay === entry && this.focusedComponent === restoreState.blockedBy) {
          if (unfocusOptions) {
            this.overlayFocusRestore = {
              status: "blocked",
              overlay: entry,
              blockedBy: restoreState.blockedBy,
              resume: { status: "focus-target", target: unfocusOptions.target }
            };
          } else {
            this.clearOverlayFocusRestore();
          }
          this.requestRender();
          return;
        }
        this.clearOverlayFocusRestoreFor(entry);
        if (isFocused || unfocusOptions) {
          const topVisible = this.getTopmostVisibleOverlay();
          const fallbackTarget = topVisible && topVisible !== entry ? topVisible.component : entry.preFocus;
          this.setFocus(unfocusOptions ? unfocusOptions.target : fallbackTarget);
        }
        this.requestRender();
      },
      isFocused: () => this.focusedComponent === component,
      getBounds: () => {
        if (!this.overlayStack.includes(entry) || !this.isOverlayVisible(entry) || !entry.bounds)
          return void 0;
        return { ...entry.bounds };
      }
    };
  }
  /** Hide the topmost overlay and restore previous focus. */
  hideOverlay() {
    const overlay = this.overlayStack[this.overlayStack.length - 1];
    if (!overlay)
      return;
    this.clearOverlayFocusRestoreFor(overlay);
    this.retargetOverlayPreFocus(overlay);
    this.overlayStack.pop();
    if (this.focusedComponent === overlay.component) {
      const topVisible = this.getTopmostVisibleOverlay();
      this.setFocus(topVisible?.component ?? overlay.preFocus);
    }
    if (this.overlayStack.length === 0)
      this.hideTerminalCursor();
    this.requestRender();
  }
  /** Hide the cursor while running. After stop(), the shell owns the cursor and it must stay visible. */
  hideTerminalCursor() {
    if (!this.stopped)
      this.terminal.hideCursor();
  }
  /** Check if there are any visible overlays */
  hasOverlay() {
    return this.overlayStack.some((o) => this.isOverlayVisible(o));
  }
  /** Check if the focused component is a visible overlay */
  isOverlayFocused() {
    return this.overlayStack.some((entry) => entry.component === this.focusedComponent && this.isOverlayVisible(entry));
  }
  /** Keep overlay containers as keyboard focus owners when a nested control is clicked. */
  resolveMouseFocusTarget(component) {
    for (let index = this.overlayStack.length - 1; index >= 0; index--) {
      const overlay = this.overlayStack[index];
      if (this.isOverlayVisible(overlay) && this.containsComponent(overlay.component, component)) {
        return overlay.component;
      }
    }
    return component;
  }
  /** Dispatch to the visually topmost overlay under the pointer. */
  dispatchMouseToOverlay(event) {
    for (let index = this.renderedOverlayLayouts.length - 1; index >= 0; index--) {
      const layout = this.renderedOverlayLayouts[index];
      if (event.screenX < layout.col || event.screenX >= layout.col + layout.width || event.screenY < layout.row || event.screenY >= layout.row + layout.height) {
        continue;
      }
      const result = dispatchMouseEvent(layout.entry.component, {
        ...event,
        x: event.screenX - layout.col,
        y: event.screenY - layout.row,
        width: layout.width,
        height: layout.height
      });
      return result ? {
        hit: true,
        result: result.focus ? { ...result, focusTarget: layout.entry.component } : result
      } : { hit: true };
    }
    return { hit: false };
  }
  /** Check if an overlay entry is currently visible */
  isOverlayVisible(entry) {
    if (entry.hidden)
      return false;
    if (entry.options?.visible) {
      return entry.options.visible(this.terminal.columns, this.terminal.rows);
    }
    return true;
  }
  /** Find the visual-frontmost visible capturing overlay, if any */
  getTopmostVisibleOverlay() {
    let topmost;
    for (const overlay of this.overlayStack) {
      if (overlay.options?.nonCapturing || !this.isOverlayVisible(overlay))
        continue;
      if (!topmost || overlay.focusOrder > topmost.focusOrder) {
        topmost = overlay;
      }
    }
    return topmost;
  }
  invalidate() {
    for (const root of this.getMountedRoots())
      root.invalidate();
    for (const overlay of this.overlayStack)
      overlay.component.invalidate();
  }
  start() {
    this.stopped = false;
    process.off("exit", this.exitRestoreHandler);
    process.on("exit", this.exitRestoreHandler);
    this.ownsTerminal = true;
    this.updateSuspendSignalListener();
    this.beforeTerminalStart();
    this.terminal.start((data) => this.handleTerminalInput(data), () => this.requestRender());
    this.afterTerminalStart();
    this.terminal.hideCursor();
    if (this.terminalColorSchemeNotificationsEnabled) {
      this.terminal.write("\x1B[?2031h");
    }
    this.queryCellSize();
    this.requestRender();
  }
  addInputListener(listener) {
    this.inputListeners.add(listener);
    return () => {
      this.inputListeners.delete(listener);
    };
  }
  removeInputListener(listener) {
    this.inputListeners.delete(listener);
  }
  onTerminalColorSchemeChange(listener) {
    this.terminalColorSchemeListeners.add(listener);
    return () => {
      this.terminalColorSchemeListeners.delete(listener);
    };
  }
  setTerminalColorSchemeNotifications(enabled) {
    if (this.terminalColorSchemeNotificationsEnabled === enabled) {
      return;
    }
    this.terminalColorSchemeNotificationsEnabled = enabled;
    if (!this.stopped) {
      this.terminal.write(enabled ? "\x1B[?2031h" : "\x1B[?2031l");
    }
  }
  setSuspendSignalHandler(handler) {
    this.suspendSignalHandler = handler;
    this.updateSuspendSignalListener();
  }
  // Listen only while the TUI owns the terminal. After stop(), a child (external editor,
  // interactive command) owns it, and a listener would keep SIGTSTP from stopping the process.
  // Only real changes touch the listener: removing the last one restores the default action,
  // so an off/on pair would let a SIGTSTP in between stop the process with the TUI running.
  updateSuspendSignalListener() {
    const listen = this.ownsTerminal && this.suspendSignalHandler !== void 0;
    if (listen === this.suspendSignalListening)
      return;
    this.suspendSignalListening = listen;
    if (listen)
      process.on("SIGTSTP", this.suspendSignalListener);
    else
      process.off("SIGTSTP", this.suspendSignalListener);
  }
  queryCellSize() {
    if (!getCapabilities().images) {
      return;
    }
    this.terminal.write("\x1B[16t");
  }
  stop(options = {}) {
    this.stopped = true;
    process.off("exit", this.exitRestoreHandler);
    this.cancelRenderTimer();
    if (this.terminalColorSchemeNotificationsEnabled) {
      this.terminal.write("\x1B[?2031l");
    }
    this.beforeTerminalStop(options);
    this.terminal.showCursor();
    this.terminal.stop();
    this.afterTerminalStop(options);
    this.ownsTerminal = false;
    this.updateSuspendSignalListener();
  }
  renderNow(force = false) {
    if (force)
      this.resetRenderState();
    this.contentChanged = true;
    this.renderRequested = false;
    this.cancelRenderTimer();
    this.renderFrame();
  }
  requestRender(force = false) {
    if (force) {
      this.resetRenderState();
      this.requestImmediateRender();
      return;
    }
    this.contentChanged = true;
    this.requestFrame();
  }
  /**
   * Request a frame for a change that leaves component output unchanged, such as a scroll position. It renders at
   * the minimum interval, also when expensive content frames are spaced out.
   */
  requestViewRender() {
    this.viewChangeRequested = true;
    if (this.renderTimer) {
      this.cancelRenderTimer();
      this.scheduleRender();
      return;
    }
    this.requestFrame();
  }
  requestFrame() {
    if (this.renderRequested)
      return;
    this.renderRequested = true;
    process.nextTick(() => this.scheduleRender());
  }
  /** Render a frame and record its cost when it may have changed content. */
  renderFrame() {
    const measured = this.contentChanged;
    this.viewChangeRequested = false;
    this.lastRenderAt = performance2.now();
    this.doRender();
    if (!measured)
      return;
    this.frameCosts[this.frameCostIndex] = performance2.now() - this.lastRenderAt;
    this.frameCostIndex = (this.frameCostIndex + 1) % _TuiBase.FRAME_COST_SAMPLES;
  }
  getRenderInterval() {
    if (this.viewChangeRequested || this.frameCosts.length === 0)
      return _TuiBase.MIN_RENDER_INTERVAL_MS;
    const sorted = [...this.frameCosts].sort((a, b2) => a - b2);
    const interval = 2 * sorted[Math.floor(sorted.length / 2)];
    return Math.min(_TuiBase.MAX_RENDER_INTERVAL_MS, Math.max(_TuiBase.MIN_RENDER_INTERVAL_MS, interval));
  }
  requestImmediateRender() {
    this.contentChanged = true;
    this.cancelRenderTimer();
    this.renderRequested = true;
    if (this.immediateRenderScheduled)
      return;
    this.immediateRenderScheduled = true;
    process.nextTick(() => {
      this.immediateRenderScheduled = false;
      if (this.stopped || !this.renderRequested)
        return;
      this.cancelRenderTimer();
      this.renderRequested = false;
      this.renderFrame();
    });
  }
  cancelRenderTimer() {
    if (!this.renderTimer)
      return;
    clearTimeout(this.renderTimer);
    this.renderTimer = void 0;
  }
  scheduleRender() {
    if (this.stopped || this.renderTimer || !this.renderRequested) {
      return;
    }
    const elapsed = performance2.now() - this.lastRenderAt;
    const delay = Math.max(0, this.getRenderInterval() - elapsed);
    this.renderTimer = setTimeout(() => {
      this.renderTimer = void 0;
      if (this.stopped || !this.renderRequested) {
        return;
      }
      this.renderRequested = false;
      this.renderFrame();
      if (this.renderRequested) {
        this.scheduleRender();
      }
    }, delay);
  }
  handleTerminalInput(data) {
    if (this.consumeTerminalColorResponse(data)) {
      return;
    }
    if (this.consumeTerminalColorSchemeReport(data)) {
      return;
    }
    if (this.inputListeners.size > 0) {
      let current = data;
      for (const listener of this.inputListeners) {
        const result = listener(current);
        if (result?.consume) {
          return;
        }
        if (result?.data !== void 0) {
          current = result.data;
        }
      }
      if (current.length === 0) {
        return;
      }
      data = current;
    }
    if (this.consumeCellSizeResponse(data)) {
      return;
    }
    if (matchesKey(data, "shift+ctrl+d") && this.onDebug) {
      this.onDebug();
      return;
    }
    const focusedOverlay = this.overlayStack.find((o) => o.component === this.focusedComponent);
    if (focusedOverlay && !this.isOverlayVisible(focusedOverlay)) {
      const topVisible = this.getTopmostVisibleOverlay();
      if (topVisible) {
        this.setFocus(topVisible.component);
      } else {
        this.setFocusInternal({ component: focusedOverlay.preFocus, overlayFocusRestore: "preserve" });
      }
    }
    const focusIsOverlay = this.overlayStack.some((o) => o.component === this.focusedComponent);
    if (!focusIsOverlay) {
      const restoreState = this.getVisibleOverlayFocusRestore();
      if (restoreState.status === "eligible") {
        this.setFocus(restoreState.overlay.component);
      } else if (restoreState.status === "blocked" && restoreState.blockedBy !== this.focusedComponent) {
        if (restoreState.resume.status === "restore-overlay") {
          this.setFocus(restoreState.overlay.component);
        } else {
          this.clearOverlayFocusRestore();
          this.setFocus(restoreState.resume.target);
        }
      }
    }
    if (this.focusedComponent?.handleInput) {
      if (isKeyRelease(data) && !this.focusedComponent.wantsKeyRelease) {
        return;
      }
      this.focusedComponent.handleInput(data);
      this.requestImmediateRender();
    }
  }
  consumeTerminalColorResponse(data) {
    const query = this.pendingTerminalColorQueries[0];
    if (!query) {
      return false;
    }
    if (DEVICE_ATTRIBUTES_RESPONSE_PATTERN.test(data)) {
      this.pendingTerminalColorQueries.shift();
      this.completeTerminalColorQuery(query);
      return true;
    }
    const response = parseOscColorResponse(data);
    if (!response) {
      return false;
    }
    const { target, rgb } = response;
    const key = String(target);
    if (!query.deliver || query.replied.has(key)) {
      return true;
    }
    query.replied.add(key);
    if (target === "foreground") {
      query.foreground = rgb;
    } else if (target === "background") {
      query.background = rgb;
    } else if (target < TERMINAL_PALETTE_SIZE) {
      query.palette[target] = rgb;
    }
    if (query.replied.size === TERMINAL_COLOR_REPLY_COUNT) {
      this.completeTerminalColorQuery(query);
    }
    return true;
  }
  terminalColorQueryResult(query) {
    const palette = query.palette.every((color) => color !== void 0) ? query.palette : void 0;
    return { foreground: query.foreground, background: query.background, palette };
  }
  completeTerminalColorQuery(query) {
    const deliver = query.deliver;
    query.deliver = void 0;
    clearTimeout(query.timer);
    deliver?.(this.terminalColorQueryResult(query));
  }
  consumeTerminalColorSchemeReport(data) {
    const scheme = parseTerminalColorSchemeReport(data);
    if (!scheme) {
      return false;
    }
    for (const listener of this.terminalColorSchemeListeners) {
      listener(scheme);
    }
    return true;
  }
  consumeCellSizeResponse(data) {
    const match = data.match(/^\x1b\[6;(\d+);(\d+)t$/);
    if (!match) {
      return false;
    }
    const heightPx = parseInt(match[1], 10);
    const widthPx = parseInt(match[2], 10);
    if (heightPx <= 0 || widthPx <= 0) {
      return true;
    }
    setCellDimensions({ widthPx, heightPx });
    this.invalidate();
    this.requestRender();
    return true;
  }
  /**
   * Resolve overlay layout from options.
   * Returns { width, row, col, maxHeight } for rendering.
   */
  resolveOverlayLayout(options, overlayHeight, termWidth, termHeight) {
    const opt = options ?? {};
    const margin = typeof opt.margin === "number" ? { top: opt.margin, right: opt.margin, bottom: opt.margin, left: opt.margin } : opt.margin ?? {};
    const marginTop = Math.max(0, margin.top ?? 0);
    const marginRight = Math.max(0, margin.right ?? 0);
    const marginBottom = Math.max(0, margin.bottom ?? 0);
    const marginLeft = Math.max(0, margin.left ?? 0);
    const availWidth = Math.max(1, termWidth - marginLeft - marginRight);
    const availHeight = Math.max(1, termHeight - marginTop - marginBottom);
    let width = parseSizeValue(opt.width, termWidth) ?? Math.min(80, availWidth);
    if (opt.minWidth !== void 0) {
      width = Math.max(width, opt.minWidth);
    }
    width = Math.max(1, Math.min(width, availWidth));
    let maxHeight = parseSizeValue(opt.maxHeight, termHeight);
    if (maxHeight !== void 0) {
      maxHeight = Math.max(1, Math.min(maxHeight, availHeight));
    }
    const effectiveHeight = maxHeight !== void 0 ? Math.min(overlayHeight, maxHeight) : overlayHeight;
    let row;
    let col;
    if (opt.row !== void 0) {
      if (typeof opt.row === "string") {
        const match = opt.row.match(/^(\d+(?:\.\d+)?)%$/);
        if (match) {
          const maxRow = Math.max(0, availHeight - effectiveHeight);
          const percent = parseFloat(match[1]) / 100;
          row = marginTop + Math.floor(maxRow * percent);
        } else {
          row = this.resolveAnchorRow("center", effectiveHeight, availHeight, marginTop);
        }
      } else {
        row = opt.row;
      }
    } else {
      const anchor = opt.anchor ?? "center";
      row = this.resolveAnchorRow(anchor, effectiveHeight, availHeight, marginTop);
    }
    if (opt.col !== void 0) {
      if (typeof opt.col === "string") {
        const match = opt.col.match(/^(\d+(?:\.\d+)?)%$/);
        if (match) {
          const maxCol = Math.max(0, availWidth - width);
          const percent = parseFloat(match[1]) / 100;
          col = marginLeft + Math.floor(maxCol * percent);
        } else {
          col = this.resolveAnchorCol("center", width, availWidth, marginLeft);
        }
      } else {
        col = opt.col;
      }
    } else {
      const anchor = opt.anchor ?? "center";
      col = this.resolveAnchorCol(anchor, width, availWidth, marginLeft);
    }
    if (opt.offsetY !== void 0)
      row += opt.offsetY;
    if (opt.offsetX !== void 0)
      col += opt.offsetX;
    row = Math.max(marginTop, Math.min(row, termHeight - marginBottom - effectiveHeight));
    col = Math.max(marginLeft, Math.min(col, termWidth - marginRight - width));
    return { width, row, col, maxHeight };
  }
  resolveAnchorRow(anchor, height, availHeight, marginTop) {
    switch (anchor) {
      case "top-left":
      case "top-center":
      case "top-right":
        return marginTop;
      case "bottom-left":
      case "bottom-center":
      case "bottom-right":
        return marginTop + availHeight - height;
      case "left-center":
      case "center":
      case "right-center":
        return marginTop + Math.floor((availHeight - height) / 2);
    }
  }
  resolveAnchorCol(anchor, width, availWidth, marginLeft) {
    switch (anchor) {
      case "top-left":
      case "left-center":
      case "bottom-left":
        return marginLeft;
      case "top-right":
      case "right-center":
      case "bottom-right":
        return marginLeft + availWidth - width;
      case "top-center":
      case "center":
      case "bottom-center":
        return marginLeft + Math.floor((availWidth - width) / 2);
    }
  }
  /** Composite all overlays into content lines (sorted by focusOrder, higher = on top). */
  compositeOverlays(lines, termWidth, termHeight) {
    if (this.overlayStack.length === 0) {
      this.renderedOverlayLayouts = [];
      return lines;
    }
    const result = [...lines];
    for (const entry of this.overlayStack)
      entry.bounds = void 0;
    const rendered = [];
    let minLinesNeeded = result.length;
    const visibleEntries = this.overlayStack.filter((e) => this.isOverlayVisible(e));
    visibleEntries.sort((a, b2) => a.focusOrder - b2.focusOrder);
    for (const entry of visibleEntries) {
      const { component, options } = entry;
      const { width, maxHeight } = this.resolveOverlayLayout(options, 0, termWidth, termHeight);
      let overlayLines = this.resolveFakeCursors(component.render(width));
      if (maxHeight !== void 0 && overlayLines.length > maxHeight) {
        overlayLines = overlayLines.slice(0, maxHeight);
      }
      const { row, col } = this.resolveOverlayLayout(options, overlayLines.length, termWidth, termHeight);
      entry.bounds = { row, col, width, height: overlayLines.length };
      rendered.push({ entry, overlayLines, row, col, w: width });
      minLinesNeeded = Math.max(minLinesNeeded, row + overlayLines.length);
    }
    this.renderedOverlayLayouts = rendered.map(({ entry, row, col, w, overlayLines }) => ({
      entry,
      row,
      col,
      width: w,
      height: overlayLines.length
    }));
    const workingHeight = Math.max(result.length, termHeight, minLinesNeeded);
    while (result.length < workingHeight) {
      result.push("");
    }
    const viewportStart = Math.max(0, workingHeight - termHeight);
    for (const { overlayLines, row, col, w } of rendered) {
      hideImagesUnderOverlay(result, { row, col, width: w, height: overlayLines.length }, viewportStart);
      for (let i = 0; i < overlayLines.length; i++) {
        const idx = viewportStart + row + i;
        if (idx >= 0 && idx < result.length) {
          const truncatedOverlayLine = visibleWidth(overlayLines[i]) > w ? sliceByColumn(overlayLines[i], 0, w, true) : overlayLines[i];
          result[idx] = this.compositeLineAt(result[idx], truncatedOverlayLine, col, w, termWidth);
        }
      }
    }
    return result;
  }
  applyLineResets(lines) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!isImageLine(line))
        lines[i] = this.prepareTextLine(line) + SEGMENT_RESET;
    }
    return lines;
  }
  /**
   * Make a text line ready for the terminal, except for the SEGMENT_RESET that ends it: drop cursor
   * markers and normalize it. Returns the same string when there is nothing to change.
   */
  prepareTextLine(line) {
    return normalizeTerminalOutput(line.includes(CURSOR_MARKER) ? line.replaceAll(CURSOR_MARKER, "") : line);
  }
  compositeLineAt(baseLine, overlayLine, startCol, overlayWidth, totalWidth) {
    return compositeTuiLine(baseLine, overlayLine, startCol, overlayWidth, totalWidth);
  }
  /**
   * Find and extract cursor position from rendered lines.
   * Searches for CURSOR_MARKER, calculates its position, and strips it from the output.
   * Only scans the bottom terminal height lines (visible viewport).
   * @param lines - Rendered lines to search
   * @param height - Terminal height (visible viewport size)
   * @returns Cursor position { row, col } or null if no marker found
   */
  extractCursorPosition(lines, height) {
    const viewportTop = Math.max(0, lines.length - height);
    for (let row = lines.length - 1; row >= viewportTop; row--) {
      const line = lines[row];
      const markerIndex = line.indexOf(CURSOR_MARKER);
      if (markerIndex !== -1) {
        const beforeMarker = line.slice(0, markerIndex);
        const col = visibleWidth(beforeMarker);
        lines[row] = line.replaceAll(CURSOR_MARKER, "");
        return { row, col };
      }
    }
    return null;
  }
  /**
   * Resolve fake cursor markers to reverse video. When the hardware cursor is shown, a fake cursor
   * directly after CURSOR_MARKER is dropped because the terminal cursor is drawn there. Fake cursors
   * of components without focus have no CURSOR_MARKER and stay visible.
   */
  resolveFakeCursors(lines) {
    return lines.map((line) => this.resolveFakeCursor(line));
  }
  /** Resolve the fake cursor markers of one line; see resolveFakeCursors(). */
  resolveFakeCursor(line) {
    if (!line.includes(FAKE_CURSOR_START))
      return line;
    const resolved = this.showHardwareCursor ? line.replace(FOCUSED_FAKE_CURSOR, "$1$2") : line;
    return resolved.replaceAll(FAKE_CURSOR_START, "\x1B[7m").replaceAll(FAKE_CURSOR_END, "\x1B[27m");
  }
  /**
   * Query the terminal's theme colors: the default foreground (OSC 10), the default background
   * (OSC 11), and ANSI colors 0-15 (OSC 4), followed by a DA1 request that marks the end of the
   * replies. Resolves when the DA1 reply or all color replies arrive, or when the timeout expires.
   * Colors the terminal did not report are undefined; the palette is only set when all 16 arrived.
   * @param timeoutMs Query timeout in milliseconds, for terminals that do not answer DA1 either.
   * @param onLateReply Receives the replies if the query completes after the timeout, e.g. over slow links.
   */
  queryTerminalColors({ timeoutMs, onLateReply }) {
    return new Promise((resolve5) => {
      const query = {
        palette: Array.from({ length: TERMINAL_PALETTE_SIZE }, () => void 0),
        replied: /* @__PURE__ */ new Set(),
        deliver: resolve5,
        timer: void 0
      };
      query.timer = setTimeout(() => {
        query.deliver = onLateReply;
        resolve5(this.terminalColorQueryResult(query));
      }, timeoutMs);
      this.pendingTerminalColorQueries.push(query);
      this.terminal.write(TERMINAL_COLOR_QUERY);
    });
  }
};

// node_modules/@earendil-works/pi-tui/dist/keybindings.js
var TUI_KEYBINDINGS = {
  "tui.editor.cursorUp": { defaultKeys: "up", description: "Move cursor up" },
  "tui.editor.cursorDown": { defaultKeys: "down", description: "Move cursor down" },
  "tui.editor.historyPrevious": {
    defaultKeys: [],
    description: "Select previous prompt history entry"
  },
  "tui.editor.historyNext": {
    defaultKeys: [],
    description: "Select next prompt history entry"
  },
  "tui.editor.cursorLeft": {
    defaultKeys: ["left", "ctrl+b"],
    description: "Move cursor left"
  },
  "tui.editor.cursorRight": {
    defaultKeys: ["right", "ctrl+f"],
    description: "Move cursor right"
  },
  "tui.editor.cursorWordLeft": {
    defaultKeys: ["alt+left", "ctrl+left", "alt+b"],
    description: "Move cursor word left"
  },
  "tui.editor.cursorWordRight": {
    defaultKeys: ["alt+right", "ctrl+right", "alt+f"],
    description: "Move cursor word right"
  },
  "tui.editor.cursorLineStart": {
    defaultKeys: ["home", "ctrl+a"],
    description: "Move to line start"
  },
  "tui.editor.cursorLineEnd": {
    defaultKeys: ["end", "ctrl+e"],
    description: "Move to line end"
  },
  "tui.editor.jumpForward": {
    defaultKeys: "ctrl+]",
    description: "Jump forward to character"
  },
  "tui.editor.jumpBackward": {
    defaultKeys: "ctrl+alt+]",
    description: "Jump backward to character"
  },
  "tui.editor.pageUp": { defaultKeys: ["pageUp", "ctrl+pageUp"], description: "Page up" },
  "tui.editor.pageDown": { defaultKeys: ["pageDown", "ctrl+pageDown"], description: "Page down" },
  "tui.editor.deleteCharBackward": {
    defaultKeys: ["backspace", "shift+backspace"],
    description: "Delete character backward"
  },
  "tui.editor.deleteCharForward": {
    defaultKeys: ["delete", "shift+delete", "ctrl+d"],
    description: "Delete character forward"
  },
  "tui.editor.deleteWordBackward": {
    defaultKeys: ["ctrl+w", "alt+backspace"],
    description: "Delete word backward"
  },
  "tui.editor.deleteWordForward": {
    defaultKeys: ["alt+d", "alt+delete"],
    description: "Delete word forward"
  },
  "tui.editor.deleteToLineStart": {
    defaultKeys: "ctrl+u",
    description: "Delete to line start"
  },
  "tui.editor.deleteToLineEnd": {
    defaultKeys: "ctrl+k",
    description: "Delete to line end"
  },
  "tui.editor.yank": { defaultKeys: "ctrl+y", description: "Yank" },
  "tui.editor.yankPop": { defaultKeys: "alt+y", description: "Yank pop" },
  "tui.editor.undo": { defaultKeys: "ctrl+-", description: "Undo" },
  "tui.input.newLine": { defaultKeys: ["shift+enter", "ctrl+j"], description: "Insert newline" },
  "tui.input.submit": { defaultKeys: "enter", description: "Submit input" },
  "tui.input.tab": { defaultKeys: "tab", description: "Tab / autocomplete" },
  "tui.input.copy": { defaultKeys: "ctrl+c", description: "Copy selection" },
  "tui.select.up": { defaultKeys: "up", description: "Move selection up" },
  "tui.select.down": { defaultKeys: "down", description: "Move selection down" },
  "tui.select.pageUp": { defaultKeys: "pageUp", description: "Selection page up" },
  "tui.select.pageDown": {
    defaultKeys: "pageDown",
    description: "Selection page down"
  },
  "tui.select.confirm": { defaultKeys: "enter", description: "Confirm selection" },
  "tui.select.cancel": {
    defaultKeys: ["escape", "ctrl+c"],
    description: "Cancel selection"
  },
  // These intentionally shadow the unmodified editor bindings in fullscreen mode.
  "tui.altScreen.pageUp": {
    defaultKeys: "pageUp",
    description: "Scroll viewport up one page"
  },
  "tui.altScreen.pageDown": {
    defaultKeys: "pageDown",
    description: "Scroll viewport down one page"
  },
  "tui.altScreen.halfPageUp": {
    defaultKeys: [],
    description: "Scroll viewport up half a page"
  },
  "tui.altScreen.halfPageDown": {
    defaultKeys: [],
    description: "Scroll viewport down half a page"
  },
  "tui.altScreen.lineUp": {
    defaultKeys: [],
    description: "Scroll viewport up one line"
  },
  "tui.altScreen.lineDown": {
    defaultKeys: [],
    description: "Scroll viewport down one line"
  },
  "tui.altScreen.previousPrompt": {
    defaultKeys: ["ctrl+shift+up", "ctrl+up"],
    description: "Jump to previous semantic prompt"
  },
  "tui.altScreen.nextPrompt": {
    defaultKeys: ["ctrl+shift+down", "ctrl+down"],
    description: "Jump to next semantic prompt"
  },
  "tui.altScreen.search": {
    defaultKeys: "ctrl+shift+f",
    description: "Search the primary scroll view"
  },
  "tui.altScreen.searchNext": {
    defaultKeys: ["enter", "ctrl+g"],
    description: "Select the next search match"
  },
  "tui.altScreen.searchPrevious": {
    defaultKeys: ["shift+enter", "ctrl+shift+g"],
    description: "Select the previous search match"
  },
  "tui.altScreen.searchClose": {
    defaultKeys: "escape",
    description: "Close transcript search"
  },
  "tui.altScreen.top": { defaultKeys: "ctrl+home", description: "Scroll viewport to top" },
  "tui.altScreen.bottom": { defaultKeys: "ctrl+end", description: "Scroll viewport to bottom" }
};
function normalizeKeys(keys) {
  if (keys === void 0)
    return [];
  const keyList = Array.isArray(keys) ? keys : [keys];
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  for (const key of keyList) {
    if (!seen.has(key)) {
      seen.add(key);
      result.push(key);
    }
  }
  return result;
}
var KeybindingsManager = class {
  definitions;
  userBindings;
  keysById = /* @__PURE__ */ new Map();
  conflicts = [];
  constructor(definitions, userBindings = {}) {
    this.definitions = definitions;
    this.userBindings = userBindings;
    this.rebuild();
  }
  rebuild() {
    this.keysById.clear();
    this.conflicts = [];
    const userClaims = /* @__PURE__ */ new Map();
    for (const [keybinding, keys] of Object.entries(this.userBindings)) {
      if (!(keybinding in this.definitions))
        continue;
      for (const key of normalizeKeys(keys)) {
        const claimants = userClaims.get(key) ?? /* @__PURE__ */ new Set();
        claimants.add(keybinding);
        userClaims.set(key, claimants);
      }
    }
    for (const [key, keybindings] of userClaims) {
      if (keybindings.size > 1) {
        this.conflicts.push({ key, keybindings: [...keybindings] });
      }
    }
    for (const [id, definition] of Object.entries(this.definitions)) {
      const userKeys = this.userBindings[id];
      const keys = userKeys === void 0 ? normalizeKeys(definition.defaultKeys) : normalizeKeys(userKeys);
      this.keysById.set(id, keys);
    }
  }
  matches(data, keybinding) {
    const keys = this.keysById.get(keybinding) ?? [];
    for (const key of keys) {
      if (matchesKey(data, key))
        return true;
    }
    return false;
  }
  getKeys(keybinding) {
    return [...this.keysById.get(keybinding) ?? []];
  }
  getDefinition(keybinding) {
    return this.definitions[keybinding];
  }
  getConflicts() {
    return this.conflicts.map((conflict) => ({ ...conflict, keybindings: [...conflict.keybindings] }));
  }
  setUserBindings(userBindings) {
    this.userBindings = userBindings;
    this.rebuild();
  }
  getUserBindings() {
    return { ...this.userBindings };
  }
  getResolvedBindings() {
    const resolved = {};
    for (const id of Object.keys(this.definitions)) {
      const keys = this.keysById.get(id) ?? [];
      resolved[id] = keys.length === 1 ? keys[0] : [...keys];
    }
    return resolved;
  }
};
var globalKeybindings = null;
function getKeybindings() {
  if (!globalKeybindings) {
    globalKeybindings = new KeybindingsManager(TUI_KEYBINDINGS);
  }
  return globalKeybindings;
}

// node_modules/@earendil-works/pi-tui/dist/components/text.js
var Text = class {
  text;
  paddingX;
  // Left/right padding
  paddingY;
  // Top/bottom padding
  customBgFn;
  // Cache for rendered output
  cachedText;
  cachedWidth;
  cachedLines;
  constructor(text = "", paddingX = 1, paddingY = 1, customBgFn) {
    this.text = text;
    this.paddingX = paddingX;
    this.paddingY = paddingY;
    this.customBgFn = customBgFn;
  }
  setText(text) {
    if (text === this.text)
      return;
    this.text = text;
    this.cachedText = void 0;
    this.cachedWidth = void 0;
    this.cachedLines = void 0;
  }
  setCustomBgFn(customBgFn) {
    this.customBgFn = customBgFn;
    this.cachedText = void 0;
    this.cachedWidth = void 0;
    this.cachedLines = void 0;
  }
  setPaddingX(paddingX) {
    this.paddingX = paddingX;
    this.invalidate();
  }
  invalidate() {
    this.cachedText = void 0;
    this.cachedWidth = void 0;
    this.cachedLines = void 0;
  }
  render(width) {
    if (this.cachedLines && this.cachedText === this.text && this.cachedWidth === width) {
      return this.cachedLines;
    }
    if (!this.text || this.text.trim() === "") {
      const result2 = [];
      this.cachedText = this.text;
      this.cachedWidth = width;
      this.cachedLines = result2;
      return result2;
    }
    const normalizedText = this.text.replace(/\t/g, "   ");
    const paddingX = Math.min(this.paddingX, Math.max(0, Math.floor((width - 1) / 2)));
    const contentWidth = Math.max(1, width - paddingX * 2);
    const wrappedLines = wrapTextWithAnsi(normalizedText, contentWidth);
    const leftMargin = " ".repeat(paddingX);
    const rightMargin = " ".repeat(paddingX);
    const contentLines = [];
    for (const line of wrappedLines) {
      const lineWithMargins = leftMargin + line + rightMargin;
      if (this.customBgFn) {
        contentLines.push(applyBackgroundToLine(lineWithMargins, width, this.customBgFn));
      } else {
        const visibleLen = visibleWidth(lineWithMargins);
        const paddingNeeded = Math.max(0, width - visibleLen);
        contentLines.push(lineWithMargins + " ".repeat(paddingNeeded));
      }
    }
    const emptyLine = " ".repeat(width);
    const emptyLines = [];
    for (let i = 0; i < this.paddingY; i++) {
      const line = this.customBgFn ? applyBackgroundToLine(emptyLine, width, this.customBgFn) : emptyLine;
      emptyLines.push(line);
    }
    const result = [...emptyLines, ...contentLines, ...emptyLines];
    flattenLines(result);
    this.cachedText = this.text;
    this.cachedWidth = width;
    this.cachedLines = result;
    return result.length > 0 ? result : [""];
  }
};

// node_modules/@earendil-works/pi-tui/dist/kill-ring.js
var KillRing = class {
  ring = [];
  /**
   * Add text to the kill ring.
   *
   * @param text - The killed text to add
   * @param opts - Push options
   * @param opts.prepend - If accumulating, prepend (backward deletion) or append (forward deletion)
   * @param opts.accumulate - Merge with the most recent entry instead of creating a new one
   */
  push(text, opts) {
    if (!text)
      return;
    if (opts.accumulate && this.ring.length > 0) {
      const last = this.ring.pop();
      this.ring.push(opts.prepend ? text + last : last + text);
    } else {
      this.ring.push(text);
    }
  }
  /** Get most recent entry without modifying the ring. */
  peek() {
    return this.ring.length > 0 ? this.ring[this.ring.length - 1] : void 0;
  }
  /** Move last entry to front (for yank-pop cycling). */
  rotate() {
    if (this.ring.length > 1) {
      const last = this.ring.pop();
      this.ring.unshift(last);
    }
  }
  get length() {
    return this.ring.length;
  }
};

// node_modules/@earendil-works/pi-tui/dist/undo-stack.js
var UNDO_STACK_LIMIT = 1e3;
var UndoStack = class {
  stack = [];
  /** Push a deep clone of the given state onto the stack, dropping the oldest snapshot when full. */
  push(state) {
    if (this.stack.length >= UNDO_STACK_LIMIT)
      this.stack.shift();
    this.stack.push(structuredClone(state));
  }
  /** Pop and return the most recent snapshot, or undefined if empty. */
  pop() {
    return this.stack.pop();
  }
  /** Remove all snapshots. */
  clear() {
    this.stack.length = 0;
  }
  get length() {
    return this.stack.length;
  }
};

// node_modules/@earendil-works/pi-tui/dist/word-navigation.js
var wordSegmenter2 = getWordSegmenter();
function findWordBackward(text, cursor, options) {
  if (cursor <= 0)
    return 0;
  const textBeforeCursor = text.slice(0, cursor);
  const segmentFn = options?.segment;
  const isAtomic = options?.isAtomicSegment;
  const segments = segmentFn ? [...segmentFn(textBeforeCursor)] : [...wordSegmenter2.segment(textBeforeCursor)];
  let newCursor = cursor;
  while (segments.length > 0 && !isAtomic?.(segments[segments.length - 1]?.segment || "") && isWhitespaceChar(segments[segments.length - 1]?.segment || "")) {
    newCursor -= segments.pop()?.segment.length || 0;
  }
  if (segments.length === 0)
    return newCursor;
  const last = segments[segments.length - 1];
  if (isAtomic?.(last.segment)) {
    newCursor -= last.segment.length;
  } else if (last.isWordLike) {
    const segment = last.segment;
    const matches = [...segment.matchAll(new RegExp(PUNCTUATION_REGEX, "g"))];
    if (matches.length <= 0) {
      newCursor -= segment.length;
    } else {
      const lastMatch = matches[matches.length - 1];
      newCursor -= segment.length - (lastMatch.index + lastMatch[0].length);
    }
  } else {
    while (segments.length > 0 && !isAtomic?.(segments[segments.length - 1]?.segment || "") && !segments[segments.length - 1]?.isWordLike && !isWhitespaceChar(segments[segments.length - 1]?.segment || "")) {
      newCursor -= segments.pop()?.segment.length || 0;
    }
  }
  return newCursor;
}
function findWordForward(text, cursor, options) {
  if (cursor >= text.length)
    return text.length;
  const textAfterCursor = text.slice(cursor);
  const segmentFn = options?.segment;
  const isAtomic = options?.isAtomicSegment;
  const segments = segmentFn ? segmentFn(textAfterCursor) : wordSegmenter2.segment(textAfterCursor);
  const iterator = segments[Symbol.iterator]();
  let next = iterator.next();
  let newCursor = cursor;
  while (!next.done && !isAtomic?.(next.value.segment) && isWhitespaceChar(next.value.segment)) {
    newCursor += next.value.segment.length;
    next = iterator.next();
  }
  if (next.done)
    return newCursor;
  if (isAtomic?.(next.value.segment)) {
    newCursor += next.value.segment.length;
  } else if (next.value.isWordLike) {
    newCursor += PUNCTUATION_REGEX.exec(next.value.segment)?.index ?? next.value.segment.length;
  } else {
    while (!next.done && !isAtomic?.(next.value.segment) && !next.value.isWordLike && !isWhitespaceChar(next.value.segment)) {
      newCursor += next.value.segment.length;
      next = iterator.next();
    }
  }
  return newCursor;
}

// node_modules/@earendil-works/pi-tui/dist/components/editor.js
var graphemeSegmenter2 = getGraphemeSegmenter();
var wordSegmenter3 = getWordSegmenter();
var unquotedAutocompleteSuffixRegex = new RegExp(`(?:(?!${autocompleteSeparatorRegex.source}).)*`, "u");
var autocompleteTokenStartSource = `${autocompleteBoundaryRegex.source}[([{<\`]*`;
var removedTriggerTokenRegex = new RegExp(`^(?:"[^"]*|${unquotedAutocompleteSuffixRegex.source})$`, "u");

// node_modules/@earendil-works/pi-tui/dist/layout-node.js
var LAYOUT_NODE = /* @__PURE__ */ Symbol.for("@earendil-works/pi-tui/layout-node");
function getLayoutNode(component) {
  const candidate = component;
  return typeof candidate[LAYOUT_NODE] === "function" ? candidate[LAYOUT_NODE]() : void 0;
}

// node_modules/@earendil-works/pi-tui/dist/components/stack.js
function isStackEntry(child) {
  return !("render" in child);
}
function normalizeSize(value, fallback) {
  return value === void 0 || !Number.isFinite(value) ? fallback : Math.max(0, Math.floor(value));
}
var Stack = class extends Container {
  entries = [];
  gap;
  align;
  constructor(children = [], options = {}) {
    super();
    this.gap = normalizeSize(options.gap, 0);
    this.align = options.align ?? "stretch";
    for (const child of children) {
      if (isStackEntry(child))
        this.addChild(child.component, child);
      else
        this.addChild(child);
    }
  }
  addChild(component, options = {}) {
    super.addChild(component);
    this.entries.push({
      component,
      ...options.basis === void 0 ? {} : { basis: options.basis },
      ...options.grow === void 0 ? {} : { grow: normalizeSize(options.grow, 0) },
      ...options.shrink === void 0 ? {} : { shrink: normalizeSize(options.shrink, 1) },
      ...options.minSize === void 0 ? {} : { minSize: normalizeSize(options.minSize, 0) },
      ...options.maxSize === void 0 ? {} : { maxSize: normalizeSize(options.maxSize, Number.MAX_SAFE_INTEGER) },
      ...options.visible === void 0 ? {} : { visible: options.visible }
    });
  }
  removeChild(component) {
    super.removeChild(component);
    const index = this.entries.findIndex((entry) => entry.component === component);
    if (index !== -1)
      this.entries.splice(index, 1);
  }
  clear() {
    super.clear();
    this.entries.length = 0;
  }
  [LAYOUT_NODE]() {
    return {
      type: this.layoutType,
      entries: this.entries,
      gap: this.gap,
      align: this.align
    };
  }
};
function visibleStackEntries(entries, viewport) {
  return entries.filter((entry) => entry.visible?.(viewport) ?? true);
}
function clampSize(size, entry) {
  const min = Math.max(0, Math.floor(entry.minSize ?? 0));
  const max = Math.max(min, Math.floor(entry.maxSize ?? Number.MAX_SAFE_INTEGER));
  return Math.max(min, Math.min(max, Math.max(0, Math.floor(size))));
}
function distribute(sizes, entries, amount, mode) {
  let remaining = amount;
  while (remaining > 0) {
    const candidates = entries.map((entry, index) => ({ entry, index })).filter(({ entry, index }) => {
      if (mode === "grow") {
        return (entry.grow ?? 0) > 0 && sizes[index] < (entry.maxSize ?? Number.MAX_SAFE_INTEGER);
      }
      return (entry.shrink ?? 1) > 0 && sizes[index] > (entry.minSize ?? 0);
    });
    if (candidates.length === 0)
      return;
    const totalWeight = candidates.reduce((sum, { entry, index }) => {
      return sum + (mode === "grow" ? entry.grow ?? 0 : (entry.shrink ?? 1) * Math.max(1, sizes[index]));
    }, 0);
    let distributed = 0;
    for (const { entry, index } of candidates) {
      if (remaining <= 0)
        break;
      const weight = mode === "grow" ? entry.grow ?? 0 : (entry.shrink ?? 1) * Math.max(1, sizes[index]);
      const proposed = Math.max(1, Math.floor(remaining * weight / totalWeight));
      const capacity = mode === "grow" ? (entry.maxSize ?? Number.MAX_SAFE_INTEGER) - sizes[index] : sizes[index] - (entry.minSize ?? 0);
      const delta = Math.min(remaining, proposed, capacity);
      if (delta <= 0)
        continue;
      sizes[index] = sizes[index] + (mode === "grow" ? delta : -delta);
      remaining -= delta;
      distributed += delta;
    }
    if (distributed === 0)
      return;
  }
}
function allocateStackSizes(entries, intrinsicSizes, availableSize, gap) {
  const sizes = entries.map((entry, index) => clampSize(entry.basis === void 0 || entry.basis === "auto" ? intrinsicSizes[index] ?? 0 : entry.basis, entry));
  if (availableSize === void 0)
    return sizes;
  const contentSize = Math.max(0, Math.floor(availableSize) - Math.max(0, entries.length - 1) * gap);
  const total = sizes.reduce((sum, size) => sum + size, 0);
  if (total < contentSize)
    distribute(sizes, entries, contentSize - total, "grow");
  else if (total > contentSize)
    distribute(sizes, entries, total - contentSize, "shrink");
  return sizes;
}

// node_modules/@earendil-works/pi-tui/dist/components/input.js
var segmenter = getGraphemeSegmenter();
var Input = class {
  value = "";
  cursor = 0;
  // Cursor position in the value
  prompt;
  placeholder;
  placeholderStyle;
  renderedStartColumn = 0;
  onSubmit;
  onEscape;
  /** Focusable interface - set by TUI when focus changes */
  focused = false;
  // Bracketed paste mode buffering
  pasteBuffer = "";
  isInPaste = false;
  // Kill ring for Emacs-style kill/yank operations
  killRing = new KillRing();
  lastAction = null;
  // Undo support
  undoStack = new UndoStack();
  constructor(options = {}) {
    this.prompt = options.prompt ?? "> ";
    this.placeholder = options.placeholder ?? "";
    this.placeholderStyle = options.placeholderStyle ?? ((text) => text);
  }
  getValue() {
    return this.value;
  }
  /**
   * Replace the value and put the cursor after it, as `Editor.setText` does, so typing continues a prefilled value.
   * The change is one undo step, and typing, kills and yank-pop after it do not continue edits from before it.
   */
  setValue(value) {
    this.lastAction = null;
    if (value !== this.value)
      this.pushUndo();
    this.value = value;
    this.cursor = value.length;
  }
  handleInput(data) {
    if (data.includes("\x1B[200~")) {
      this.isInPaste = true;
      this.pasteBuffer = "";
      data = data.replace("\x1B[200~", "");
    }
    if (this.isInPaste) {
      this.pasteBuffer += data;
      const endIndex = this.pasteBuffer.indexOf("\x1B[201~");
      if (endIndex !== -1) {
        const pasteContent = this.pasteBuffer.substring(0, endIndex);
        this.handlePaste(pasteContent);
        this.isInPaste = false;
        const remaining = this.pasteBuffer.substring(endIndex + 6);
        this.pasteBuffer = "";
        if (remaining) {
          this.handleInput(remaining);
        }
      }
      return;
    }
    const kb = getKeybindings();
    if (kb.matches(data, "tui.select.cancel")) {
      if (this.onEscape)
        this.onEscape();
      return;
    }
    if (kb.matches(data, "tui.editor.undo")) {
      this.undo();
      return;
    }
    if (kb.matches(data, "tui.input.submit") || data === "\n") {
      if (this.onSubmit)
        this.onSubmit(this.value);
      return;
    }
    if (kb.matches(data, "tui.editor.deleteCharBackward")) {
      this.handleBackspace();
      return;
    }
    if (kb.matches(data, "tui.editor.deleteCharForward")) {
      this.handleForwardDelete();
      return;
    }
    if (kb.matches(data, "tui.editor.deleteWordBackward")) {
      this.deleteWordBackwards();
      return;
    }
    if (kb.matches(data, "tui.editor.deleteWordForward")) {
      this.deleteWordForward();
      return;
    }
    if (kb.matches(data, "tui.editor.deleteToLineStart")) {
      this.deleteToLineStart();
      return;
    }
    if (kb.matches(data, "tui.editor.deleteToLineEnd")) {
      this.deleteToLineEnd();
      return;
    }
    if (kb.matches(data, "tui.editor.yank")) {
      this.yank();
      return;
    }
    if (kb.matches(data, "tui.editor.yankPop")) {
      this.yankPop();
      return;
    }
    if (kb.matches(data, "tui.editor.cursorLeft")) {
      this.lastAction = null;
      if (this.cursor > 0) {
        const beforeCursor = this.value.slice(0, this.cursor);
        const graphemes = [...segmenter.segment(beforeCursor)];
        const lastGrapheme = graphemes[graphemes.length - 1];
        this.cursor -= lastGrapheme ? lastGrapheme.segment.length : 1;
      }
      return;
    }
    if (kb.matches(data, "tui.editor.cursorRight")) {
      this.lastAction = null;
      if (this.cursor < this.value.length) {
        const afterCursor = this.value.slice(this.cursor);
        const graphemes = [...segmenter.segment(afterCursor)];
        const firstGrapheme = graphemes[0];
        this.cursor += firstGrapheme ? firstGrapheme.segment.length : 1;
      }
      return;
    }
    if (kb.matches(data, "tui.editor.cursorLineStart")) {
      this.lastAction = null;
      this.cursor = 0;
      return;
    }
    if (kb.matches(data, "tui.editor.cursorLineEnd")) {
      this.lastAction = null;
      this.cursor = this.value.length;
      return;
    }
    if (kb.matches(data, "tui.editor.cursorWordLeft")) {
      this.moveWordBackwards();
      return;
    }
    if (kb.matches(data, "tui.editor.cursorWordRight")) {
      this.moveWordForwards();
      return;
    }
    const printable = decodePrintableKey(data);
    if (printable !== void 0) {
      this.insertCharacter(printable);
      return;
    }
    const hasControlChars = [...data].some((ch) => {
      const code = ch.charCodeAt(0);
      return code < 32 || code === 127 || code >= 128 && code <= 159;
    });
    if (!hasControlChars) {
      this.insertCharacter(data);
    }
  }
  handleMouse(event) {
    if (event.type !== "press" || event.button !== "left" || event.y !== 0)
      return void 0;
    const visibleColumn = Math.max(0, event.x - 2);
    const targetColumn = this.renderedStartColumn + visibleColumn;
    let currentColumn = 0;
    this.cursor = this.value.length;
    for (const grapheme of segmenter.segment(this.value)) {
      const nextColumn = currentColumn + visibleWidth(grapheme.segment);
      if (targetColumn < nextColumn) {
        this.cursor = grapheme.index;
        break;
      }
      currentColumn = nextColumn;
    }
    this.lastAction = null;
    return { handled: true, focus: true };
  }
  insertCharacter(char) {
    if (isWhitespaceChar(char) || this.lastAction !== "type-word") {
      this.pushUndo();
    }
    this.lastAction = "type-word";
    this.value = this.value.slice(0, this.cursor) + char + this.value.slice(this.cursor);
    this.cursor += char.length;
  }
  handleBackspace() {
    this.lastAction = null;
    if (this.cursor > 0) {
      this.pushUndo();
      const beforeCursor = this.value.slice(0, this.cursor);
      const graphemes = [...segmenter.segment(beforeCursor)];
      const lastGrapheme = graphemes[graphemes.length - 1];
      const graphemeLength = lastGrapheme ? lastGrapheme.segment.length : 1;
      this.value = this.value.slice(0, this.cursor - graphemeLength) + this.value.slice(this.cursor);
      this.cursor -= graphemeLength;
    }
  }
  handleForwardDelete() {
    this.lastAction = null;
    if (this.cursor < this.value.length) {
      this.pushUndo();
      const afterCursor = this.value.slice(this.cursor);
      const graphemes = [...segmenter.segment(afterCursor)];
      const firstGrapheme = graphemes[0];
      const graphemeLength = firstGrapheme ? firstGrapheme.segment.length : 1;
      this.value = this.value.slice(0, this.cursor) + this.value.slice(this.cursor + graphemeLength);
    }
  }
  deleteToLineStart() {
    if (this.cursor === 0)
      return;
    this.pushUndo();
    const deletedText = this.value.slice(0, this.cursor);
    this.killRing.push(deletedText, { prepend: true, accumulate: this.lastAction === "kill" });
    this.lastAction = "kill";
    this.value = this.value.slice(this.cursor);
    this.cursor = 0;
  }
  deleteToLineEnd() {
    if (this.cursor >= this.value.length)
      return;
    this.pushUndo();
    const deletedText = this.value.slice(this.cursor);
    this.killRing.push(deletedText, { prepend: false, accumulate: this.lastAction === "kill" });
    this.lastAction = "kill";
    this.value = this.value.slice(0, this.cursor);
  }
  deleteWordBackwards() {
    if (this.cursor === 0)
      return;
    const wasKill = this.lastAction === "kill";
    this.pushUndo();
    const oldCursor = this.cursor;
    this.moveWordBackwards();
    const deleteFrom = this.cursor;
    this.cursor = oldCursor;
    const deletedText = this.value.slice(deleteFrom, this.cursor);
    this.killRing.push(deletedText, { prepend: true, accumulate: wasKill });
    this.lastAction = "kill";
    this.value = this.value.slice(0, deleteFrom) + this.value.slice(this.cursor);
    this.cursor = deleteFrom;
  }
  deleteWordForward() {
    if (this.cursor >= this.value.length)
      return;
    const wasKill = this.lastAction === "kill";
    this.pushUndo();
    const oldCursor = this.cursor;
    this.moveWordForwards();
    const deleteTo = this.cursor;
    this.cursor = oldCursor;
    const deletedText = this.value.slice(this.cursor, deleteTo);
    this.killRing.push(deletedText, { prepend: false, accumulate: wasKill });
    this.lastAction = "kill";
    this.value = this.value.slice(0, this.cursor) + this.value.slice(deleteTo);
  }
  yank() {
    const text = this.killRing.peek();
    if (!text)
      return;
    this.pushUndo();
    this.value = this.value.slice(0, this.cursor) + text + this.value.slice(this.cursor);
    this.cursor += text.length;
    this.lastAction = "yank";
  }
  yankPop() {
    if (this.lastAction !== "yank" || this.killRing.length <= 1)
      return;
    this.pushUndo();
    const prevText = this.killRing.peek() || "";
    this.value = this.value.slice(0, this.cursor - prevText.length) + this.value.slice(this.cursor);
    this.cursor -= prevText.length;
    this.killRing.rotate();
    const text = this.killRing.peek() || "";
    this.value = this.value.slice(0, this.cursor) + text + this.value.slice(this.cursor);
    this.cursor += text.length;
    this.lastAction = "yank";
  }
  pushUndo() {
    this.undoStack.push({ value: this.value, cursor: this.cursor });
  }
  undo() {
    const snapshot = this.undoStack.pop();
    if (!snapshot)
      return;
    this.value = snapshot.value;
    this.cursor = snapshot.cursor;
    this.lastAction = null;
  }
  moveWordBackwards() {
    if (this.cursor === 0)
      return;
    this.lastAction = null;
    this.cursor = findWordBackward(this.value, this.cursor);
  }
  moveWordForwards() {
    if (this.cursor >= this.value.length)
      return;
    this.lastAction = null;
    this.cursor = findWordForward(this.value, this.cursor);
  }
  handlePaste(pastedText) {
    this.lastAction = null;
    this.pushUndo();
    const cleanText = pastedText.replace(/\r\n/g, "").replace(/\r/g, "").replace(/\n/g, "").replace(/\t/g, "    ");
    this.value = this.value.slice(0, this.cursor) + cleanText + this.value.slice(this.cursor);
    this.cursor += cleanText.length;
  }
  invalidate() {
  }
  render(width) {
    const availableWidth = width - visibleWidth(this.prompt);
    if (availableWidth <= 0) {
      return [truncateToWidth(this.prompt, width, "")];
    }
    if (this.value.length === 0 && this.placeholder) {
      const placeholder = truncateToWidth(this.placeholder, availableWidth, "");
      const graphemes2 = [...segmenter.segment(placeholder)];
      const atCursor2 = graphemes2[0]?.segment ?? " ";
      const afterCursor2 = placeholder.slice(atCursor2.length);
      const marker2 = this.focused ? CURSOR_MARKER : "";
      const cursorChar2 = renderFakeCursor(this.placeholderStyle(atCursor2));
      const textWithCursor2 = marker2 + cursorChar2 + this.placeholderStyle(afterCursor2);
      const padding2 = " ".repeat(Math.max(0, availableWidth - visibleWidth(textWithCursor2)));
      return [this.prompt + textWithCursor2 + padding2];
    }
    let visibleText = "";
    let cursorDisplay = this.cursor;
    this.renderedStartColumn = 0;
    const totalWidth = visibleWidth(this.value);
    if (totalWidth < availableWidth) {
      visibleText = this.value;
    } else {
      const scrollWidth = this.cursor === this.value.length ? availableWidth - 1 : availableWidth;
      const cursorCol = visibleWidth(this.value.slice(0, this.cursor));
      if (scrollWidth > 0) {
        const halfWidth = Math.floor(scrollWidth / 2);
        let startCol = 0;
        if (cursorCol < halfWidth) {
          startCol = 0;
        } else if (cursorCol > totalWidth - halfWidth) {
          startCol = Math.max(0, totalWidth - scrollWidth);
        } else {
          startCol = Math.max(0, cursorCol - halfWidth);
        }
        this.renderedStartColumn = startCol;
        visibleText = sliceByColumn(this.value, startCol, scrollWidth, true);
        const beforeCursor2 = sliceByColumn(this.value, startCol, Math.max(0, cursorCol - startCol), true);
        cursorDisplay = beforeCursor2.length;
      } else {
        visibleText = "";
        cursorDisplay = 0;
      }
    }
    const graphemes = [...segmenter.segment(visibleText.slice(cursorDisplay))];
    const cursorGrapheme = graphemes[0];
    const beforeCursor = visibleText.slice(0, cursorDisplay);
    const atCursor = cursorGrapheme?.segment ?? " ";
    const afterCursor = visibleText.slice(cursorDisplay + atCursor.length);
    const marker = this.focused ? CURSOR_MARKER : "";
    const cursorChar = renderFakeCursor(atCursor);
    const textWithCursor = beforeCursor + marker + cursorChar + afterCursor;
    const visualLength = visibleWidth(textWithCursor);
    const padding = " ".repeat(Math.max(0, availableWidth - visualLength));
    const line = this.prompt + textWithCursor + padding;
    return [line];
  }
};

// node_modules/marked-cjk-friendly/dist/index.js
var CJK = "\\u1100-\\u11ff\\u20a9\\u2329-\\u232a\\u2630-\\u2637\\u268a-\\u268f\\u2e80-\\u2e99\\u2e9b-\\u2ef3\\u2f00-\\u2fd5\\u2ff0-\\u303e\\u3041-\\u3096\\u3099-\\u30ff\\u3105-\\u312f\\u3131-\\u318e\\u3190-\\u31e5\\u31ef-\\u321e\\u3220-\\u3247\\u3250-\\ua48c\\ua490-\\ua4c6\\ua960-\\ua97c\\uac00-\\ud7a3\\ud7b0-\\ud7c6\\ud7cb-\\ud7fb\\uf900-\\ufaff\\ufe10-\\ufe19\\ufe30-\\ufe52\\ufe54-\\ufe66\\ufe68-\\ufe6b\\uff01-\\uffbe\\uffc2-\\uffc7\\uffca-\\uffcf\\uffd2-\\uffd7\\uffda-\\uffdc\\uffe0-\\uffe6\\uffe8-\\uffee\\u{16fe0}-\\u{16fe4}\\u{16ff0}-\\u{16ff6}\\u{17000}-\\u{18cda}\\u{18cff}-\\u{18d20}\\u{18d80}-\\u{18df2}\\u{18e00}-\\u{19191}\\u{191a0}-\\u{191d2}\\u{1aff0}-\\u{1aff3}\\u{1aff5}-\\u{1affb}\\u{1affd}-\\u{1affe}\\u{1b000}-\\u{1b128}\\u{1b132}\\u{1b150}-\\u{1b152}\\u{1b155}\\u{1b164}-\\u{1b168}\\u{1b170}-\\u{1b2fb}\\u{1d300}-\\u{1d356}\\u{1d360}-\\u{1d376}\\u{1f1ae}\\u{1f200}\\u{1f202}\\u{1f210}-\\u{1f219}\\u{1f21b}-\\u{1f22e}\\u{1f230}-\\u{1f231}\\u{1f237}\\u{1f23b}\\u{1f240}-\\u{1f248}\\u{1f260}-\\u{1f265}\\u{1f7da}\\u{20000}-\\u{3fffd}";
var cjkTest = new RegExp(`[${CJK}]`, "u");
var punctuationCjk = new RegExp(`^((?![*_])[\\s\\p{P}\\p{S}${CJK}])`, "u");
function buildRDelimAst(punct, punctSpace, notPunctSpace) {
  return new RegExp(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)${punct}(\\*+)(?=[\\s]|$)|${notPunctSpace}(\\*+)(?!\\*)(?=${punctSpace}|$)|(?!\\*)${punctSpace}(\\*+)(?=${notPunctSpace})|[\\s](\\*+)(?!\\*)(?=${punct})|(?!\\*)${punct}(\\*+)(?!\\*)(?=${punct})|${notPunctSpace}(\\*+)(?=${notPunctSpace})`, "gu");
}
function buildRDelimUnd(punct, punctSpace, notPunctSpace) {
  return new RegExp(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)${punct}(_+)(?=[\\s]|$)|${notPunctSpace}(_+)(?!_)(?=${punctSpace}|$)|(?!_)${punctSpace}(_+)(?=${notPunctSpace})|[\\s](_+)(?!_)(?=${punct})|(?!_)${punct}(_+)(?!_)(?=${punct})`, "gu");
}
function buildRDelimDel(punct, punctSpace, notPunctSpace) {
  return new RegExp(`^[^~]+(?=[^~])|(?!~)${punct}(~~?)(?=[\\s]|$)|${notPunctSpace}(~~?)(?!~)(?=${punctSpace}|$)|(?!~)${punctSpace}(~~?)(?=${notPunctSpace})|[\\s](~~?)(?!~)(?=${punct})|(?!~)${punct}(~~?)(?!~)(?=${punct})|${notPunctSpace}(~~?)(?=${notPunctSpace})`, "gu");
}
var cjkPunct = `[\\p{P}\\p{S}${CJK}]`;
var cjkPunctSpace = `[\\s\\p{P}\\p{S}${CJK}]`;
var cjkNotPunctSpace = `[^\\s\\p{P}\\p{S}${CJK}]`;
var cjkDelPunct = `(?![*_])[\\p{P}\\p{S}${CJK}]`;
var cjkDelPunctSpace = `(?![*_])[\\s\\p{P}\\p{S}${CJK}]`;
var cjkDelNotPunctSpace = `(?:[^\\s\\p{P}\\p{S}${CJK}]|[*_])`;
var cjkPunctGfm = `(?!~)[\\p{P}\\p{S}${CJK}]`;
var cjkPunctSpaceGfm = `(?!~)[\\s\\p{P}\\p{S}${CJK}]`;
var cjkNotPunctSpaceGfm = `(?:[^\\s\\p{P}\\p{S}${CJK}]|~)`;
var emStrongRDelimAstCjk = buildRDelimAst(cjkPunct, cjkPunctSpace, cjkNotPunctSpace);
var emStrongRDelimAstCjkGfm = buildRDelimAst(cjkPunctGfm, cjkPunctSpaceGfm, cjkNotPunctSpaceGfm);
var emStrongRDelimUndCjk = buildRDelimUnd(cjkPunct, cjkPunctSpace, cjkNotPunctSpace);
var delRDelimCjk = buildRDelimDel(cjkDelPunct, cjkDelPunctSpace, cjkDelNotPunctSpace);
function isPrevCharCjk(prevChar, maskedSrc, src) {
  let prevIsCjk = punctuationCjk.test(prevChar);
  if (!prevIsCjk && prevChar) {
    const prevIdx = maskedSrc.length - src.length;
    if (prevIdx >= 1) {
      let idx = prevIdx - 1;
      let code = maskedSrc.charCodeAt(idx);
      if (code >= 65024 && code <= 65038 && idx >= 1) {
        idx--;
        code = maskedSrc.charCodeAt(idx);
      }
      if ((code & 64512) === 56320 && idx >= 1) {
        const cp = maskedSrc.codePointAt(idx - 1);
        if (cp !== void 0 && cp > 65535) {
          if (cp >= 917760 && cp <= 917999) prevIsCjk = true;
          else prevIsCjk = cjkTest.test(String.fromCodePoint(cp));
        }
      } else prevIsCjk = cjkTest.test(String.fromCharCode(code));
    }
  }
  return prevIsCjk;
}
function isCjkAdjacentToDelimiter(rightMatch, clippedMaskedSrc) {
  if (!(rightMatch[1] || rightMatch[2] || rightMatch[3] || rightMatch[4])) return false;
  const charBefore = String.fromCodePoint(rightMatch[0].codePointAt(0));
  const afterPos = rightMatch.index + rightMatch[0].length;
  const charAfter = afterPos < clippedMaskedSrc.length ? String.fromCodePoint(clippedMaskedSrc.codePointAt(afterPos)) : "";
  return cjkTest.test(charBefore) || cjkTest.test(charAfter);
}
function usesModernEmStrongLayout(match) {
  return match.length >= 5;
}
function hasEmStrongLeadContent(match) {
  return Boolean(match[1] || match[2] || match[3] || match[4]);
}
function isEmStrongUnderscoreWordChar(match) {
  return usesModernEmStrongLayout(match) ? Boolean(match[4]) : Boolean(match[3]);
}
function getEmStrongOpeningPunctuation(match) {
  if (usesModernEmStrongLayout(match)) return match[1] || match[3] || "";
  return match[1] || match[2] || "";
}
function markedCjkFriendly() {
  return { tokenizer: {
    emStrong(src, maskedSrc, prevChar = "") {
      const { rules } = this;
      const match = rules.inline.emStrongLDelim.exec(src);
      if (!match) return false;
      const modernEmStrongLayout = usesModernEmStrongLayout(match);
      if (modernEmStrongLayout && !hasEmStrongLeadContent(match)) return;
      if (isEmStrongUnderscoreWordChar(match) && prevChar.match(rules.other.unicodeAlphaNumeric)) return false;
      const nextChar = getEmStrongOpeningPunctuation(match);
      const prevIsCjk = isPrevCharCjk(prevChar, maskedSrc, src);
      if (!nextChar || !prevChar || rules.inline.punctuation.exec(prevChar) || prevIsCjk || cjkTest.test(nextChar)) {
        const lLength = [...match[0]].length - 1;
        let rDelim;
        let rLength;
        let delimTotal = lLength;
        let midDelimTotal = 0;
        const prevCharIsSameDelimiter = modernEmStrongLayout && prevChar === match[0][0];
        const isGfm = rules.inline.emStrongRDelimAst.source.includes("(?!~)");
        let endReg;
        if (match[0][0] === "*") endReg = isGfm ? emStrongRDelimAstCjkGfm : emStrongRDelimAstCjk;
        else endReg = emStrongRDelimUndCjk;
        endReg.lastIndex = 0;
        const clippedMaskedSrc = maskedSrc.slice(-1 * src.length + lLength);
        let rMatch;
        while ((rMatch = endReg.exec(clippedMaskedSrc)) != null) {
          rDelim = rMatch[1] || rMatch[2] || rMatch[3] || rMatch[4] || rMatch[5] || rMatch[6];
          if (!rDelim) continue;
          rLength = [...rDelim].length;
          const isCjkAdjacent = isCjkAdjacentToDelimiter(rMatch, clippedMaskedSrc);
          const isLeftOnly = Boolean(rMatch[3] || rMatch[4]);
          const isBoth = Boolean(rMatch[5] || rMatch[6]);
          if (isLeftOnly && !isCjkAdjacent) {
            delimTotal += rLength;
            continue;
          }
          if (isBoth || isCjkAdjacent) {
            if (lLength % 3 && !((lLength + rLength) % 3)) {
              midDelimTotal += rLength;
              continue;
            }
            if (prevCharIsSameDelimiter && isBoth) break;
          }
          delimTotal -= rLength;
          if (delimTotal > 0) continue;
          rLength = Math.min(rLength, rLength + delimTotal + midDelimTotal);
          const lastCharLength = rMatch[0].codePointAt(0) > 65535 ? 2 : 1;
          const raw = src.slice(0, lLength + rMatch.index + lastCharLength + rLength);
          if (Math.min(lLength, rLength) % 2) {
            const text2 = raw.slice(1, -1);
            return {
              type: "em",
              raw,
              text: text2,
              tokens: this.lexer.inlineTokens(text2)
            };
          }
          const text = raw.slice(2, -2);
          return {
            type: "strong",
            raw,
            text,
            tokens: this.lexer.inlineTokens(text)
          };
        }
      }
    },
    del(src, maskedSrc, prevChar = "") {
      const { rules } = this;
      const match = rules.inline.delLDelim.exec(src);
      if (!match) return false;
      const nextChar = match[1] || "";
      const prevIsCjk = isPrevCharCjk(prevChar, maskedSrc, src);
      if (!nextChar || !prevChar || rules.inline.punctuation.exec(prevChar) || prevIsCjk || cjkTest.test(nextChar)) {
        const lLength = [...match[0]].length - 1;
        let rDelim;
        let rLength;
        let delimTotal = lLength;
        delRDelimCjk.lastIndex = 0;
        const clippedMaskedSrc = maskedSrc.slice(-1 * src.length + lLength);
        let rMatch;
        while ((rMatch = delRDelimCjk.exec(clippedMaskedSrc)) != null) {
          rDelim = rMatch[1] || rMatch[2] || rMatch[3] || rMatch[4] || rMatch[5] || rMatch[6];
          if (!rDelim) continue;
          rLength = [...rDelim].length;
          if (rLength !== lLength) continue;
          const isCjkAdjacent = isCjkAdjacentToDelimiter(rMatch, clippedMaskedSrc);
          if ((rMatch[3] || rMatch[4]) && !isCjkAdjacent) {
            delimTotal += rLength;
            continue;
          }
          delimTotal -= rLength;
          if (delimTotal > 0) continue;
          rLength = Math.min(rLength, rLength + delimTotal);
          const lastCharLength = rMatch[0].codePointAt(0) > 65535 ? 2 : 1;
          const raw = src.slice(0, lLength + rMatch.index + lastCharLength + rLength);
          const text = raw.slice(lLength, -lLength);
          return {
            type: "del",
            raw,
            text,
            tokens: this.lexer.inlineTokens(text)
          };
        }
      }
    }
  } };
}

// node_modules/@earendil-works/pi-tui/dist/components/markdown.js
var STRICT_STRIKETHROUGH_REGEX = /^(~~)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/;
var MarkdownTokenizer = class extends y {
  url(src) {
    const token = super.url(src);
    if (!token)
      return void 0;
    const punctuationIndex = token.raw.search(cjkPunctuationRegex);
    return punctuationIndex < 0 ? token : super.url(token.raw.slice(0, punctuationIndex));
  }
  del(src) {
    const match = STRICT_STRIKETHROUGH_REGEX.exec(src);
    if (!match) {
      return void 0;
    }
    const text = match[2];
    return {
      type: "del",
      raw: match[0],
      text,
      tokens: this.lexer.inlineTokens(text)
    };
  }
};
function isEscaped(source, index) {
  let backslashes = 0;
  for (let position = index - 1; position >= 0 && source[position] === "\\"; position--) {
    backslashes++;
  }
  return backslashes % 2 === 1;
}
function findClosingDelimiter(source, closing, start) {
  let index = source.indexOf(closing, start);
  while (index >= 0 && isEscaped(source, index)) {
    index = source.indexOf(closing, index + closing.length);
  }
  return index;
}
function looksLikePendingDollarMath(source) {
  return /\\[A-Za-z]+|[_^=+*/<>()[\]|±≤≥≠≈∈→⇒∞∫∑√-]/.test(source);
}
function tokenizeInlineLatex(source) {
  let opening = "";
  let closing = "";
  if (source.startsWith("$$")) {
    opening = "$$";
    closing = "$$";
  } else if (source.startsWith("\\(")) {
    opening = "\\(";
    closing = "\\)";
  } else if (source.startsWith("\\[")) {
    opening = "\\[";
    closing = "\\]";
  } else if (source.startsWith("$") && !/^\$\s/.test(source)) {
    opening = "$";
    closing = "$";
  } else {
    return void 0;
  }
  const closingIndex = findClosingDelimiter(source, closing, opening.length);
  if (closingIndex >= 0 && opening === "$" && (/\s$/.test(source.slice(opening.length, closingIndex)) || /^\d/.test(source.slice(closingIndex + 1)) || /^[A-Z_][A-Z0-9_]*(?:[^A-Za-z0-9_\s])?$/.test(source.slice(opening.length, closingIndex)) && /^[A-Za-z_][A-Za-z0-9_]*/.test(source.slice(closingIndex + 1)) || source.slice(opening.length, closingIndex).includes("`"))) {
    return void 0;
  }
  if (closingIndex < 0) {
    const pendingSource = source.slice(opening.length);
    if (opening.startsWith("\\") || !/^\d/.test(pendingSource) && !pendingSource.includes("\n") && looksLikePendingDollarMath(pendingSource)) {
      return { type: "latex", raw: source, text: pendingSource, pending: true };
    }
    return void 0;
  }
  const text = source.slice(opening.length, closingIndex);
  if (!text || text.includes("\n")) {
    return void 0;
  }
  const raw = source.slice(0, closingIndex + closing.length);
  return { type: "latex", raw, text };
}
var TABLE_DELIMITER_ROW_REGEX = /^ {0,3}\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/;
function containsTableStart(source) {
  const lines = source.split("\n");
  for (let index = 0; index < lines.length - 1; index++) {
    const delimiterRow = lines[index + 1];
    if ((delimiterRow.includes("|") || lines[index].includes("|")) && TABLE_DELIMITER_ROW_REGEX.test(delimiterRow)) {
      return true;
    }
  }
  return false;
}
function tokenizeBlockLatex(source) {
  const dollarMatch = /^ {0,3}\$\$[ \t]*(?:\n)?([\s\S]*?)\$\$[ \t]*(?:\n|$)/.exec(source);
  if (dollarMatch?.[1] && !containsTableStart(dollarMatch[1])) {
    return { type: "latexBlock", raw: dollarMatch[0], text: dollarMatch[1].trim() };
  }
  const bracketMatch = /^ {0,3}\\\[[ \t]*(?:\n)?([\s\S]*?)\\\][ \t]*(?:\n|$)/.exec(source);
  if (bracketMatch?.[1] && !containsTableStart(bracketMatch[1])) {
    return { type: "latexBlock", raw: bracketMatch[0], text: bracketMatch[1].trim() };
  }
  const pendingBracket = /^ {0,3}\\\[[ \t]*(?:\n)?([\s\S]*)$/.exec(source);
  if (pendingBracket?.[1] && !containsTableStart(pendingBracket[1])) {
    return { type: "latexBlock", raw: pendingBracket[0], text: pendingBracket[1], pending: true };
  }
  const pendingDollar = /^ {0,3}\$\$[ \t]*(?:\n)?([\s\S]*)$/.exec(source);
  if (pendingDollar?.[1] && looksLikePendingDollarMath(pendingDollar[1]) && !containsTableStart(pendingDollar[1])) {
    return { type: "latexBlock", raw: pendingDollar[0], text: pendingDollar[1], pending: true };
  }
  return void 0;
}
var LATEX_MARKDOWN_EXTENSIONS = [
  {
    name: "latexBlock",
    level: "block",
    start(source) {
      const blankLine = /\n[ \t]*\n/.exec(source);
      const match = /(?:^|\n) {0,3}(?:\$\$|\\\[)/.exec(blankLine ? source.slice(0, blankLine.index) : source);
      return match ? match.index + (match[0].startsWith("\n") ? 1 : 0) : void 0;
    },
    tokenizer: tokenizeBlockLatex
  },
  {
    name: "latex",
    level: "inline",
    start(source) {
      const indices = [source.indexOf("$"), source.indexOf("\\("), source.indexOf("\\[")].filter((index) => index >= 0);
      return indices.length > 0 ? Math.min(...indices) : void 0;
    },
    tokenizer: tokenizeInlineLatex
  }
];
var markdownParser = new Z();
markdownParser.setOptions({
  tokenizer: new MarkdownTokenizer()
});
markdownParser.use({
  tokenizer: { emStrong: markedCjkFriendly().tokenizer?.emStrong },
  extensions: [...LATEX_MARKDOWN_EXTENSIONS]
});

// node_modules/@earendil-works/pi-tui/dist/components/scroll-view.js
var ScrollView = class extends Container {
  child;
  followEnd;
  primary;
  overscroll;
  scrollbarTrackStyle;
  scrollbarThumbStyle;
  currentScrollbar;
  scrollbarHideDelayMs;
  currentScrollTop = 0;
  contentHeight = 0;
  currentViewportHeight = 0;
  /**
   * The child's lines at the last layout, to map the top row onto rewrapped content: the child replaces its own when
   * it renders at a new width, before this view's layout. Usually the same object the child holds. Kept only while it
   * can be used: the child is a container whose lines match the laid-out rows, and the view is not following the end
   * (which needs no anchor), so a following view holds no reference to old output.
   */
  contentLines;
  /**
   * The anchor the last width change scrolled to. Used again on the next width change until a scroll or a content
   * change, so resizing back and forth returns to the same row: anchoring afresh at each width would move to the
   * start of the row holding the anchor, one row further up each time.
   */
  resizeAnchor;
  followingEnd;
  followSuppressedAtEnd = false;
  requestRenderCallback;
  transientScrollbarVisible = false;
  scrollbarActive = false;
  scrollbarHideTimer;
  constructor(component, options = {}) {
    super();
    if (options.axis !== void 0 && options.axis !== "vertical") {
      throw new Error(`Unsupported ScrollView axis: ${options.axis}`);
    }
    this.child = component;
    this.children.push(component);
    this.followEnd = (options.follow ?? "none") === "end";
    this.followingEnd = this.followEnd;
    this.primary = options.primary ?? false;
    this.overscroll = options.overscroll ?? "chain";
    this.currentScrollbar = options.scrollbar ?? "hidden";
    this.scrollbarTrackStyle = options.scrollbarTrackStyle ?? ((text) => `\x1B[90m${text}\x1B[39m`);
    this.scrollbarThumbStyle = options.scrollbarThumbStyle ?? ((text) => `\x1B[37m${text}\x1B[39m`);
    this.scrollbarHideDelayMs = Math.max(0, Math.floor(options.scrollbarHideDelayMs ?? 1e3));
  }
  get scrollTop() {
    return this.currentScrollTop;
  }
  get isFollowingEnd() {
    return this.followingEnd;
  }
  get viewportHeight() {
    return this.currentViewportHeight;
  }
  get scrollbar() {
    return this.currentScrollbar;
  }
  get isScrollbarVisible() {
    if (this.scrollbar === "always")
      return this.currentViewportHeight > 0;
    return this.scrollbar === "auto" && this.contentHeight > this.currentViewportHeight && this.transientScrollbarVisible;
  }
  get isScrollbarActive() {
    return this.scrollbarActive;
  }
  setScrollbar(scrollbar) {
    if (scrollbar === this.currentScrollbar)
      return;
    this.currentScrollbar = scrollbar;
    if (scrollbar !== "auto")
      this.hideTransientScrollbar();
    else if (this.scrollbarActive)
      this.markScrollbarActivity();
    this.requestRenderCallback?.();
  }
  getContentWidth(width) {
    return this.scrollbar === "always" && width > 1 ? width - 1 : width;
  }
  markScrollbarActivity() {
    if (this.scrollbar !== "auto" || this.contentHeight <= this.currentViewportHeight)
      return;
    this.transientScrollbarVisible = true;
    if (this.scrollbarHideTimer) {
      clearTimeout(this.scrollbarHideTimer);
      this.scrollbarHideTimer = void 0;
    }
    if (this.scrollbarActive)
      return;
    this.scrollbarHideTimer = setTimeout(() => {
      this.scrollbarHideTimer = void 0;
      this.transientScrollbarVisible = false;
      this.requestRenderCallback?.();
    }, this.scrollbarHideDelayMs);
    this.scrollbarHideTimer.unref();
  }
  hideTransientScrollbar() {
    this.transientScrollbarVisible = false;
    if (!this.scrollbarHideTimer)
      return;
    clearTimeout(this.scrollbarHideTimer);
    this.scrollbarHideTimer = void 0;
  }
  setScrollbarActive(active) {
    if (active === this.scrollbarActive)
      return;
    this.scrollbarActive = active;
    this.markScrollbarActivity();
    this.requestRenderCallback?.();
  }
  scrollTo(scrollTop, options = {}) {
    const requested = Number.isFinite(scrollTop) ? Math.trunc(scrollTop) : this.currentScrollTop;
    const maxScrollTop = Math.max(0, this.contentHeight - this.currentViewportHeight);
    const next = Math.max(0, Math.min(maxScrollTop, requested));
    const nextFollowSuppressedAtEnd = options.disableFollow === true && next === maxScrollTop;
    const nextFollowingEnd = !nextFollowSuppressedAtEnd && this.followEnd && next === maxScrollTop;
    if (next === this.currentScrollTop && nextFollowingEnd === this.followingEnd && nextFollowSuppressedAtEnd === this.followSuppressedAtEnd) {
      return;
    }
    const moved = next !== this.currentScrollTop;
    if (moved)
      this.resizeAnchor = void 0;
    this.currentScrollTop = next;
    this.followingEnd = nextFollowingEnd;
    this.followSuppressedAtEnd = nextFollowSuppressedAtEnd;
    if (moved)
      this.markScrollbarActivity();
    this.requestRenderCallback?.();
  }
  scrollBy(lines) {
    const requested = Number.isFinite(lines) ? Math.trunc(lines) : 0;
    if (requested === 0)
      return 0;
    const maxScrollTop = Math.max(0, this.contentHeight - this.currentViewportHeight);
    const start = this.followingEnd ? maxScrollTop : this.currentScrollTop;
    const next = Math.max(0, Math.min(maxScrollTop, start + requested));
    const moved = next - start;
    const wasFollowingEnd = this.followingEnd;
    if (moved !== 0)
      this.resizeAnchor = void 0;
    this.currentScrollTop = next;
    this.followingEnd = this.followEnd && next === maxScrollTop;
    this.followSuppressedAtEnd = false;
    if (moved !== 0)
      this.markScrollbarActivity();
    if (moved !== 0 || this.followingEnd !== wasFollowingEnd)
      this.requestRenderCallback?.();
    return requested - moved;
  }
  scrollToStart() {
    const changed = this.currentScrollTop !== 0 || this.followingEnd !== (this.followEnd && this.contentHeight <= this.currentViewportHeight);
    this.currentScrollTop = 0;
    this.followingEnd = this.followEnd && this.contentHeight <= this.currentViewportHeight;
    this.followSuppressedAtEnd = false;
    if (changed) {
      this.resizeAnchor = void 0;
      this.markScrollbarActivity();
      this.requestRenderCallback?.();
    }
  }
  scrollToEnd() {
    const next = Math.max(0, this.contentHeight - this.currentViewportHeight);
    const changed = this.currentScrollTop !== next || this.followingEnd !== this.followEnd;
    this.currentScrollTop = next;
    this.followingEnd = this.followEnd;
    this.followSuppressedAtEnd = false;
    if (changed) {
      this.resizeAnchor = void 0;
      this.markScrollbarActivity();
      this.requestRenderCallback?.();
    }
  }
  updateLayout(contentHeight, viewportHeight, requestRender2) {
    this.contentHeight = Math.max(0, Math.floor(contentHeight));
    this.currentViewportHeight = Math.max(0, Math.floor(viewportHeight));
    this.requestRenderCallback = requestRender2;
    const previousContent = this.contentLines;
    const rendered = getRenderedChildLines(this.child);
    const content = rendered?.height === this.contentHeight ? rendered : void 0;
    const maxScrollTop = Math.max(0, this.contentHeight - this.currentViewportHeight);
    let anchor;
    if (this.followingEnd) {
      this.currentScrollTop = maxScrollTop;
    } else {
      let scrollTop = this.currentScrollTop;
      if (content && previousContent && content.width !== previousContent.width) {
        anchor = this.resizeAnchor ?? previousContent.anchorAt(scrollTop);
        const row = anchor && content.rowOf(anchor);
        if (row === void 0)
          anchor = void 0;
        else
          scrollTop = row;
      }
      this.currentScrollTop = Math.max(0, Math.min(scrollTop, maxScrollTop));
      if (anchor && this.currentScrollTop === maxScrollTop)
        this.followSuppressedAtEnd = true;
    }
    if (this.currentScrollTop < maxScrollTop)
      this.followSuppressedAtEnd = false;
    if (this.followEnd && this.currentScrollTop === maxScrollTop && !this.followSuppressedAtEnd) {
      this.followingEnd = true;
    }
    if (this.followingEnd) {
      this.contentLines = void 0;
      this.resizeAnchor = void 0;
    } else {
      this.contentLines = content;
      if (anchor)
        this.resizeAnchor = anchor;
      else if (content !== previousContent)
        this.resizeAnchor = void 0;
    }
    if (this.contentHeight <= this.currentViewportHeight)
      this.hideTransientScrollbar();
  }
  addChild(_component) {
    throw new Error("ScrollView has exactly one child");
  }
  removeChild(_component) {
    throw new Error("ScrollView child cannot be removed");
  }
  clear() {
    throw new Error("ScrollView child cannot be cleared");
  }
  render(width) {
    const contentWidth = this.getContentWidth(width);
    const lines = this.child.render(contentWidth);
    return contentWidth === width ? lines : lines.map((line) => `${line} `);
  }
  [LAYOUT_NODE]() {
    return { type: "scroll", component: this.child, state: this };
  }
};

// node_modules/@earendil-works/pi-tui/dist/native-platform.js
import { createRequire as createRequire2 } from "node:module";

// node_modules/@earendil-works/pi-tui/dist/native-module-path.js
import { createRequire } from "node:module";
var moduleRequire = createRequire(import.meta.url);

// node_modules/@earendil-works/pi-tui/dist/native-platform.js
var cjsRequire = createRequire2(import.meta.url);

// node_modules/@earendil-works/pi-tui/dist/terminal.js
var DESIRED_KITTY_KEYBOARD_PROTOCOL_FLAGS = 7;
var KITTY_KEYBOARD_PROTOCOL_QUERY = `\x1B[>${DESIRED_KITTY_KEYBOARD_PROTOCOL_FLAGS}u\x1B[?u`;

// node_modules/@earendil-works/pi-tui/dist/alt-screen-search.js
var segmenter2 = getGraphemeSegmenter();
var PRINTABLE_ASCII = /^[\x20-\x7e]*$/;
function buildSearchCorpus(lines) {
  const chunks = [];
  const spans = [];
  let textLength = 0;
  let pendingSeparator = false;
  const appendSeparator = () => {
    if (!pendingSeparator)
      return;
    chunks.push(" ");
    textLength += 1;
    pendingSeparator = false;
  };
  for (let row = 0; row < lines.length; row++) {
    const line = stripTerminalSequences(lines[row] ?? "");
    let column = 0;
    if (PRINTABLE_ASCII.test(line)) {
      let index = 0;
      while (index < line.length) {
        if (line.charCodeAt(index) === 32) {
          if (textLength > 0)
            pendingSeparator = true;
          column += 1;
          index += 1;
          continue;
        }
        let end = index + 1;
        while (end < line.length && line.charCodeAt(end) !== 32)
          end += 1;
        appendSeparator();
        const text = line.slice(index, end);
        chunks.push(text);
        spans.push({
          textStart: textLength,
          textEnd: textLength + text.length,
          row,
          startCol: column,
          endCol: column + text.length,
          linearColumns: true
        });
        textLength += text.length;
        column += text.length;
        index = end;
      }
    } else {
      for (const grapheme of segmenter2.segment(line)) {
        const text = grapheme.segment;
        const width = visibleWidth(text);
        if (/^\s+$/u.test(text)) {
          if (textLength > 0)
            pendingSeparator = true;
          column += width;
          continue;
        }
        appendSeparator();
        chunks.push(text);
        spans.push({
          textStart: textLength,
          textEnd: textLength + text.length,
          row,
          startCol: column,
          endCol: column + width,
          linearColumns: false
        });
        textLength += text.length;
        column += width;
      }
    }
    if (textLength > 0)
      pendingSeparator = true;
  }
  return { text: chunks.join(""), spans };
}
function normalizeQuery(query) {
  return query.replace(/\s+/gu, " ").trim();
}
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function findSearchCorpusMatches(corpus, normalizedQuery) {
  if (!normalizedQuery)
    return [];
  const expression = new RegExp(escapeRegExp(normalizedQuery), "giu");
  const matches = [];
  let spanIndex = 0;
  for (const match of corpus.text.matchAll(expression)) {
    const start = match.index;
    const end = start + match[0].length;
    while (spanIndex < corpus.spans.length && corpus.spans[spanIndex].textEnd <= start)
      spanIndex += 1;
    const segments = [];
    for (let index = spanIndex; index < corpus.spans.length; index++) {
      const span = corpus.spans[index];
      if (span.textStart >= end)
        break;
      if (span.textEnd <= start)
        continue;
      const startCol = span.linearColumns ? span.startCol + Math.max(start, span.textStart) - span.textStart : span.startCol;
      const endCol = span.linearColumns ? span.startCol + Math.min(end, span.textEnd) - span.textStart : span.endCol;
      const previous = segments[segments.length - 1];
      if (previous && previous.row === span.row && startCol <= previous.endCol) {
        previous.endCol = Math.max(previous.endCol, endCol);
      } else {
        segments.push({ row: span.row, startCol, endCol });
      }
    }
    while (spanIndex < corpus.spans.length && corpus.spans[spanIndex].textEnd <= end)
      spanIndex += 1;
    if (segments.length > 0)
      matches.push({ segments });
  }
  return matches;
}
var AltScreenSearchIndex = class {
  sourceLines;
  corpus;
  normalizedQuery;
  matches = [];
  search(lines, query) {
    let sourceChanged = this.sourceLines?.length !== lines.length;
    if (!sourceChanged && this.sourceLines) {
      for (let index = 0; index < lines.length; index++) {
        if (this.sourceLines[index] === lines[index])
          continue;
        sourceChanged = true;
        break;
      }
    }
    if (sourceChanged || !this.corpus) {
      this.sourceLines = Array.from(lines);
      this.corpus = buildSearchCorpus(lines);
    }
    const normalizedQuery = normalizeQuery(query);
    const changed = sourceChanged || normalizedQuery !== this.normalizedQuery;
    if (changed) {
      this.normalizedQuery = normalizedQuery;
      this.matches = findSearchCorpusMatches(this.corpus, normalizedQuery);
    }
    return { matches: this.matches, changed };
  }
};
function getAltScreenSearchMatchKey(match) {
  const first = match.segments[0];
  const last = match.segments[match.segments.length - 1];
  return first && last ? `${first.row}:${first.startCol}:${last.row}:${last.endCol}` : "";
}
var AltScreenSearchComponent = class {
  input = new Input({
    prompt: " ",
    placeholder: "Find in transcript",
    placeholderStyle: (text) => `\x1B[2m${text}\x1B[22m`
  });
  onQueryChange;
  navigationButtonStyle;
  resultCount = 0;
  resultIndex = -1;
  previousButtonStart = -1;
  previousButtonEnd = -1;
  nextButtonStart = -1;
  nextButtonEnd = -1;
  hoveredNavigationDirection;
  _focused = false;
  constructor(onQueryChange, navigationButtonStyle = (text) => text) {
    this.onQueryChange = onQueryChange;
    this.navigationButtonStyle = navigationButtonStyle;
  }
  get focused() {
    return this._focused;
  }
  set focused(value) {
    this._focused = value;
    this.input.focused = value;
  }
  setResult(index, count) {
    this.resultIndex = index;
    this.resultCount = count;
  }
  getNavigationDirectionAt(row, column) {
    if (row !== 2)
      return void 0;
    if (column >= this.previousButtonStart && column < this.previousButtonEnd)
      return -1;
    if (column >= this.nextButtonStart && column < this.nextButtonEnd)
      return 1;
    return void 0;
  }
  setHoveredNavigationDirection(direction) {
    if (direction === this.hoveredNavigationDirection)
      return false;
    this.hoveredNavigationDirection = direction;
    return true;
  }
  handleInput(data) {
    const previous = this.input.getValue();
    this.input.handleInput(data);
    const query = this.input.getValue();
    if (query !== previous)
      this.onQueryChange(query);
  }
  invalidate() {
    this.input.invalidate();
  }
  render(width) {
    const safeWidth = Math.max(1, width);
    const innerWidth = Math.max(0, safeWidth - 2);
    const formatKey = (key) => key ? key.split("+").map((part) => {
      if (process.platform === "darwin" && part.toLowerCase() === "alt")
        return "Option";
      return part.charAt(0).toUpperCase() + part.slice(1);
    }).join("+") : "Unbound";
    const keybindings = getKeybindings();
    const previousKey = formatKey(keybindings.getKeys("tui.altScreen.searchPrevious")[0]);
    const nextKey = formatKey(keybindings.getKeys("tui.altScreen.searchNext")[0]);
    const query = this.input.getValue();
    const result = !query ? "" : this.resultCount === 0 ? "No matches" : `${this.resultIndex + 1}/${this.resultCount}`;
    const resultSpace = Math.max(0, innerWidth - 3);
    const visibleResult = truncateToWidth(result, resultSpace, "");
    const resultText = visibleResult ? `\x1B[2m ${visibleResult} \x1B[22m` : "";
    const inputWidth = Math.max(0, innerWidth - visibleWidth(resultText));
    const inputLine = truncateToWidth(this.input.render(Math.max(1, inputWidth))[0] ?? "", inputWidth, "");
    const inputPadding = " ".repeat(Math.max(0, inputWidth - visibleWidth(inputLine)));
    const content = `${inputLine}${inputPadding}${resultText}`;
    let previousButton = `\u2191 ${previousKey}`;
    let nextButton = `\u2193 ${nextKey}`;
    let separator = " \xB7 ";
    const outerGapWidth = 1;
    const availableControlsWidth = Math.max(0, innerWidth - outerGapWidth * 2 - 1);
    let controlsWidth = visibleWidth(previousButton) + visibleWidth(separator) + visibleWidth(nextButton);
    if (controlsWidth > availableControlsWidth) {
      previousButton = "\u2191";
      nextButton = "\u2193";
      separator = " ";
      controlsWidth = visibleWidth(previousButton) + visibleWidth(separator) + visibleWidth(nextButton);
    }
    const showButtons = controlsWidth <= availableControlsWidth;
    const renderedButtons = showButtons ? this.navigationButtonStyle(previousButton, this.hoveredNavigationDirection === -1) + separator + this.navigationButtonStyle(nextButton, this.hoveredNavigationDirection === 1) : "";
    const outerGapsWidth = showButtons ? outerGapWidth * 2 : 0;
    const rightRuleWidth = renderedButtons && innerWidth > controlsWidth + outerGapsWidth ? 1 : 0;
    const leftRuleWidth = Math.max(0, innerWidth - (showButtons ? controlsWidth : 0) - outerGapsWidth - rightRuleWidth);
    const previousStart = 1 + leftRuleWidth + outerGapWidth;
    this.previousButtonStart = showButtons ? previousStart : -1;
    this.previousButtonEnd = showButtons ? previousStart + visibleWidth(previousButton) : -1;
    this.nextButtonStart = showButtons ? this.previousButtonEnd + visibleWidth(separator) : -1;
    this.nextButtonEnd = showButtons ? this.nextButtonStart + visibleWidth(nextButton) : -1;
    if (safeWidth === 1)
      return ["\u250C", "\u2502", "\u2514"];
    return [
      `\u250C${"\u2500".repeat(innerWidth)}\u2510`,
      `\u2502${content}\u2502`,
      `\u2514${"\u2500".repeat(leftRuleWidth)}${renderedButtons ? " " : ""}${renderedButtons}${renderedButtons ? " " : ""}${"\u2500".repeat(rightRuleWidth)}\u2518`
    ];
  }
};

// node_modules/@earendil-works/pi-tui/dist/components/alt-screen-flash.js
var DEFAULT_DURATION_MS = 1e3;
var AltScreenFlashContainer = class {
  entries = [];
  nextId = 0;
  requestRender;
  constructor(requestRender2) {
    this.requestRender = requestRender2;
  }
  flash(message, durationMs = DEFAULT_DURATION_MS) {
    const id = this.nextId++;
    const timer = setTimeout(() => {
      const index = this.entries.findIndex((entry) => entry.id === id);
      if (index === -1)
        return;
      this.entries.splice(index, 1);
      this.requestRender();
    }, Math.max(0, durationMs));
    timer.unref();
    this.entries.push({ id, message, timer });
    this.requestRender();
  }
  dispose() {
    for (const entry of this.entries)
      clearTimeout(entry.timer);
    this.entries.length = 0;
  }
  invalidate() {
  }
  render(width) {
    return this.entries.map((entry) => {
      const message = truncateToWidth(` ${entry.message} `, width, "");
      return `\x1B[7m${message}\x1B[27m`;
    });
  }
};

// node_modules/@earendil-works/pi-tui/dist/layout.js
var OSC133_ZONE_PREFIX = /^(?:\x1b\]133;[ABC](?:\x07|\x1b\\))+/;
function intersect(a, b2) {
  const x2 = Math.max(a.x, b2.x);
  const y2 = Math.max(a.y, b2.y);
  const right = Math.min(a.x + a.width, b2.x + b2.width);
  const bottom = Math.min(a.y + a.height, b2.y + b2.height);
  return { x: x2, y: y2, width: Math.max(0, right - x2), height: Math.max(0, bottom - y2) };
}
function renderCached(context, component, width) {
  const safeWidth = Math.max(1, Math.floor(width));
  let widths = context.renderCache.get(component);
  if (!widths) {
    widths = /* @__PURE__ */ new Map();
    context.renderCache.set(component, widths);
  }
  let lines = widths.get(safeWidth);
  if (!lines) {
    lines = context.reusableOutput?.get(component)?.get(safeWidth) ?? component.render(safeWidth);
    widths.set(safeWidth, lines);
  }
  return lines;
}
function measureHeight(context, component, width) {
  return renderCached(context, component, width).length;
}
function measureWidth(context, component, width) {
  return renderCached(context, component, width).reduce((max, line) => Math.max(max, visibleWidth(line)), 0);
}
function withParent(box, parent) {
  box.parent = parent;
  return box;
}
function translateBox(box, deltaY) {
  box.rect.y += deltaY;
  for (const child of box.children)
    translateBox(child, deltaY);
}
function updateClips(box, parentClip) {
  box.clip = intersect(parentClip, box.rect);
  for (const child of box.children)
    updateClips(child, box.clip);
}
function layoutComponent(context, component, x2, y2, width, height, clip) {
  const safeWidth = Math.max(1, Math.floor(width));
  const node = getLayoutNode(component);
  if (!node) {
    const lines = renderCached(context, component, safeWidth);
    const allocatedHeight2 = height === void 0 ? lines.length : Math.max(0, Math.floor(height));
    let lineOffset = 0;
    if (lines.length > allocatedHeight2 && allocatedHeight2 > 0) {
      const cursorLine = lines.findIndex((line) => line.includes(CURSOR_MARKER));
      if (cursorLine >= allocatedHeight2)
        lineOffset = cursorLine - allocatedHeight2 + 1;
    }
    return {
      component,
      rect: { x: x2, y: y2, width: safeWidth, height: allocatedHeight2 },
      clip: intersect(clip, { x: x2, y: y2, width: safeWidth, height: allocatedHeight2 }),
      children: [],
      lines,
      lineOffset,
      layer: 0
    };
  }
  if (node.type === "scroll") {
    const previousScrollTop = node.state.scrollTop;
    const contentWidth = node.state.getContentWidth(safeWidth);
    const childBox = layoutComponent(context, node.component, x2, y2 - previousScrollTop, contentWidth, void 0, clip);
    const contentHeight = childBox.rect.height;
    const viewportHeight = height === void 0 ? contentHeight : Math.max(0, Math.floor(height));
    node.state.updateLayout(contentHeight, viewportHeight, context.requestRender);
    translateBox(childBox, previousScrollTop - node.state.scrollTop);
    const scrollView = node.state;
    if (node.state.primary || !context.primaryScrollView)
      context.primaryScrollView = scrollView;
    const rect2 = { x: x2, y: y2, width: safeWidth, height: viewportHeight };
    const childClip = intersect(clip, rect2);
    const box2 = {
      component,
      rect: rect2,
      clip: childClip,
      children: [childBox],
      scrollView,
      scrollContentLines: renderCached(context, node.component, contentWidth),
      layer: 0
    };
    childBox.parent = box2;
    updateClips(childBox, childClip);
    return box2;
  }
  const entries = visibleStackEntries(node.entries, context.viewport);
  const gapTotal = Math.max(0, entries.length - 1) * node.gap;
  if (node.type === "vstack") {
    const intrinsicHeights2 = entries.map((entry) => typeof entry.basis === "number" ? entry.basis : measureHeight(context, entry.component, safeWidth));
    const sizes = allocateStackSizes(entries, intrinsicHeights2, height, node.gap);
    const naturalHeight = sizes.reduce((sum, size) => sum + size, 0) + gapTotal;
    const allocatedHeight2 = height === void 0 ? naturalHeight : Math.max(0, Math.floor(height));
    const rect2 = { x: x2, y: y2, width: safeWidth, height: allocatedHeight2 };
    const box2 = {
      component,
      rect: rect2,
      clip: intersect(clip, rect2),
      children: [],
      layer: 0
    };
    let childY = y2;
    for (let index = 0; index < entries.length; index++) {
      box2.children.push(withParent(layoutComponent(context, entries[index].component, x2, childY, safeWidth, sizes[index], box2.clip), box2));
      childY += sizes[index] + node.gap;
    }
    return box2;
  }
  const intrinsicWidths = entries.map((entry) => typeof entry.basis === "number" ? entry.basis : measureWidth(context, entry.component, safeWidth));
  const widths = allocateStackSizes(entries, intrinsicWidths, safeWidth, node.gap);
  const intrinsicHeights = entries.map((entry, index) => measureHeight(context, entry.component, Math.max(1, widths[index])));
  const allocatedHeight = height === void 0 ? intrinsicHeights.reduce((max, childHeight) => Math.max(max, childHeight), 0) : Math.max(0, height);
  const rect = { x: x2, y: y2, width: safeWidth, height: allocatedHeight };
  const box = {
    component,
    rect,
    clip: intersect(clip, rect),
    children: [],
    layer: 0
  };
  let childX = x2;
  for (let index = 0; index < entries.length; index++) {
    const naturalChildHeight = intrinsicHeights[index];
    const childHeight = node.align === "stretch" ? allocatedHeight : Math.min(allocatedHeight, naturalChildHeight);
    let childY = y2;
    if (node.align === "center")
      childY += Math.floor((allocatedHeight - childHeight) / 2);
    else if (node.align === "end")
      childY += allocatedHeight - childHeight;
    const childWidth = widths[index];
    if (childWidth === 0) {
      box.children.push({
        component: entries[index].component,
        rect: { x: childX, y: childY, width: 0, height: childHeight },
        clip: { x: childX, y: childY, width: 0, height: 0 },
        children: [],
        parent: box,
        layer: 0
      });
    } else {
      box.children.push(withParent(layoutComponent(context, entries[index].component, childX, childY, childWidth, childHeight, box.clip), box));
    }
    childX += childWidth + node.gap;
  }
  return box;
}
function replaceScrollbarCell(line, column, totalWidth, replacement, preserveTargetBackground) {
  if (isImageLine(line))
    return line;
  const graphemeRange = getGraphemeCellRange(line, column);
  const start = graphemeRange?.start ?? column;
  const end = graphemeRange?.end ?? column + 1;
  const before = sliceByColumn(line, 0, start, true);
  const target = sliceByColumn(line, start, end - start, true);
  const after = sliceByColumn(line, end, Math.max(0, totalWidth - end), true);
  let targetPrefix = "";
  let targetIndex = 0;
  while (targetIndex < target.length) {
    const ansi = extractAnsiCode(target, targetIndex);
    if (!ansi)
      break;
    targetPrefix += ansi.code;
    targetIndex += ansi.length;
  }
  const beforePadding = " ".repeat(Math.max(0, start - visibleWidth(before)));
  const cellPaddingBefore = " ".repeat(Math.max(0, column - start));
  const cellPaddingAfter = " ".repeat(Math.max(0, end - column - 1));
  const targetStyle = `\x1B[0m\x1B]8;;\x07${preserveTargetBackground ? getActiveBackgroundAnsi(targetPrefix) : ""}`;
  return `${before}${beforePadding}${targetStyle}${cellPaddingBefore}${replacement}${cellPaddingAfter}${after}`;
}
function getScrollbarGeometry(box, includeHiddenAuto = false) {
  if (!box.scrollView || box.rect.width <= 0 || box.rect.height <= 0)
    return void 0;
  const contentHeight = box.children[0]?.rect.height ?? box.scrollContentLines?.length ?? 0;
  const trackHeight = box.rect.height;
  const canRevealHiddenAuto = includeHiddenAuto && box.scrollView.scrollbar === "auto" && contentHeight > trackHeight;
  if (!box.scrollView.isScrollbarVisible && !canRevealHiddenAuto)
    return void 0;
  const minThumbHeight = Math.min(2, trackHeight);
  const thumbHeight = Math.max(minThumbHeight, Math.min(trackHeight, Math.round(trackHeight * trackHeight / contentHeight)));
  const maxScrollTop = Math.max(0, contentHeight - trackHeight);
  const maxThumbTop = trackHeight - thumbHeight;
  const thumbOffset = maxScrollTop === 0 ? 0 : Math.round(box.scrollView.scrollTop / maxScrollTop * maxThumbTop);
  const column = box.rect.x + box.rect.width - 1;
  if (column < box.clip.x || column >= box.clip.x + box.clip.width)
    return void 0;
  return {
    column,
    trackTop: box.rect.y,
    trackHeight,
    thumbTop: box.rect.y + thumbOffset,
    thumbHeight,
    maxScrollTop
  };
}
function paintScrollbar(box, screen, totalWidth) {
  const geometry = getScrollbarGeometry(box);
  if (!geometry || !box.scrollView)
    return;
  for (let offset = 0; offset < geometry.trackHeight; offset++) {
    const row = geometry.trackTop + offset;
    if (row < box.clip.y || row >= box.clip.y + box.clip.height || row < 0 || row >= screen.length)
      continue;
    const isThumb = row >= geometry.thumbTop && row < geometry.thumbTop + geometry.thumbHeight;
    const replacement = isThumb ? box.scrollView.scrollbarThumbStyle(box.scrollView.isScrollbarActive ? "\u2588" : "\u2503") : box.scrollView.scrollbarTrackStyle("\u2502");
    screen[row] = replaceScrollbarCell(screen[row] ?? "", geometry.column, totalWidth, replacement, box.scrollView.scrollbar !== "always");
  }
}
function paintBox(box, screen, totalWidth) {
  if (box.lines) {
    const offset = box.lineOffset ?? 0;
    const firstRow = Math.max(box.rect.y, box.clip.y, 0);
    const lastRow = Math.min(box.rect.y + box.rect.height, box.clip.y + box.clip.height, screen.length);
    for (let row = firstRow; row < lastRow; row++) {
      const sourceLine = box.lines[offset + row - box.rect.y];
      if (sourceLine === void 0)
        continue;
      let line = sourceLine.replace(OSC133_ZONE_PREFIX, "");
      const imageMetadata = getKittyImageMetadata(line);
      if (imageMetadata) {
        const clipBottom = Math.min(screen.length, box.clip.y + box.clip.height);
        const visibleRows = Math.min(imageMetadata.rows, clipBottom - row);
        if (visibleRows < imageMetadata.rows)
          line = cropKittyImageLine(line, 0, visibleRows);
      }
      if (box.rect.x === 0 && box.rect.width >= totalWidth && (isImageLine(line) || !screen[row])) {
        screen[row] = line;
      } else {
        screen[row] = compositeTuiLine(screen[row] ?? "", line, box.rect.x, box.rect.width, totalWidth);
      }
    }
  }
  for (const child of box.children)
    paintBox(child, screen, totalWidth);
  if (box.scrollView && box.scrollContentLines && box.scrollView.scrollTop > 0 && box.rect.height > 0) {
    const scrollTop = box.scrollView.scrollTop;
    const minRow = Math.max(0, scrollTop - getMaxKittyImageRows());
    for (let imageRow = scrollTop - 1; imageRow >= minRow; imageRow--) {
      const imageLine = box.scrollContentLines[imageRow] ?? "";
      if (!isImageLine(imageLine))
        continue;
      const metadata = getKittyImageMetadata(imageLine);
      if (!metadata)
        continue;
      const hiddenRows = scrollTop - imageRow;
      if (hiddenRows < metadata.rows) {
        const visibleRows = Math.min(box.rect.height, metadata.rows - hiddenRows);
        const cropped = cropKittyImageLine(imageLine, hiddenRows, visibleRows);
        if (box.rect.x === 0 && box.rect.width >= totalWidth)
          screen[box.rect.y] = cropped;
      }
      break;
    }
  }
  paintScrollbar(box, screen, totalWidth);
}
function renderLayoutFrame(root, width, height, requestRender2, reusableOutput) {
  const safeWidth = Math.max(1, Math.floor(width));
  const safeHeight = Math.max(1, Math.floor(height));
  const renderCache = /* @__PURE__ */ new Map();
  const context = {
    viewport: { width: safeWidth, height: safeHeight },
    renderCache,
    reusableOutput,
    requestRender: requestRender2,
    primaryScrollView: void 0
  };
  const rootBox = layoutComponent(context, root, 0, 0, safeWidth, safeHeight, {
    x: 0,
    y: 0,
    width: safeWidth,
    height: safeHeight
  });
  const lines = Array.from({ length: safeHeight }, () => "");
  paintBox(rootBox, lines, safeWidth);
  return {
    root: rootBox,
    width: safeWidth,
    height: safeHeight,
    lines,
    ...context.primaryScrollView === void 0 ? {} : { primaryScrollView: context.primaryScrollView },
    renderCache
  };
}
function containsPoint(rect, x2, y2) {
  return x2 >= rect.x && x2 < rect.x + rect.width && y2 >= rect.y && y2 < rect.y + rect.height;
}
function getLayoutBoxesAt(frame, x2, y2) {
  const result = [];
  const visit = (box, depth) => {
    if (!containsPoint(box.clip, x2, y2))
      return;
    result.push({ box, depth });
    for (const child of box.children)
      visit(child, depth + 1);
  };
  visit(frame.root, 0);
  result.sort((a, b2) => b2.box.layer - a.box.layer || b2.depth - a.depth);
  return result.map(({ box }) => box);
}
function getScrollViewBox(frame, scrollView) {
  const visit = (box) => {
    if (box.scrollView === scrollView)
      return box;
    for (const child of box.children) {
      const match = visit(child);
      if (match)
        return match;
    }
    return void 0;
  };
  return visit(frame.root);
}
function getScrollViewsAt(frame, x2, y2) {
  const result = [];
  const visit = (box, depth) => {
    if (!containsPoint(box.clip, x2, y2))
      return;
    if (box.scrollView && containsPoint(box.rect, x2, y2))
      result.push({ scrollView: box.scrollView, depth });
    for (const child of box.children)
      visit(child, depth + 1);
  };
  visit(frame.root, 0);
  result.sort((a, b2) => b2.depth - a.depth);
  return result.map((entry) => entry.scrollView);
}

// node_modules/@earendil-works/pi-tui/dist/wheel-scroll.js
var BURST_GAP_MS = 5;
var GESTURE_GAP_MS = 200;
var REFERENCE_GAP_MS = 100;
var MAX_AUTO_LINES = 6;
function terminalAcceleratesWheel() {
  const env = process.env;
  return process.platform === "darwin" && env.SSH_CONNECTION === void 0 && env.SSH_CLIENT === void 0 && env.SSH_TTY === void 0;
}
var WheelScrollAccelerator = class {
  lines;
  accelerate;
  lastTime = Number.NEGATIVE_INFINITY;
  lastDirection = 0;
  averageGap;
  carry = 0;
  constructor(lines = "auto", accelerate = !terminalAcceleratesWheel()) {
    this.lines = lines;
    this.accelerate = accelerate;
  }
  setLines(lines) {
    this.lines = lines;
    this.reset();
  }
  /** Return the positive line count for a wheel event in `direction` at time `now` (milliseconds). */
  next(direction, now) {
    if (this.lines !== "auto")
      return Number.isFinite(this.lines) ? Math.max(1, Math.floor(this.lines)) : 1;
    if (!this.accelerate)
      return 1;
    const gap = now - this.lastTime;
    const sameGesture = direction === this.lastDirection && gap <= GESTURE_GAP_MS;
    this.lastTime = now;
    this.lastDirection = direction;
    if (!sameGesture) {
      this.averageGap = void 0;
      this.carry = 0;
      return 1;
    }
    if (gap < BURST_GAP_MS)
      return 1;
    this.averageGap = this.averageGap === void 0 ? gap : (this.averageGap + gap) / 2;
    const lines = Math.min(MAX_AUTO_LINES, Math.max(1, REFERENCE_GAP_MS / this.averageGap)) + this.carry;
    const whole = Math.floor(lines);
    this.carry = lines - whole;
    return whole;
  }
  reset() {
    this.lastTime = Number.NEGATIVE_INFINITY;
    this.lastDirection = 0;
    this.averageGap = void 0;
    this.carry = 0;
  }
};

// node_modules/@earendil-works/pi-tui/dist/tui-alt-screen.js
var ENTER_ALT_SCREEN = "\x1B[?1049h";
var EXIT_ALT_SCREEN = "\x1B[?1049l";
var DISABLE_AUTOWRAP = "\x1B[?7l";
var ENABLE_AUTOWRAP = "\x1B[?7h";
var ENABLE_BUTTON_MOTION_MOUSE = "\x1B[?1000h\x1B[?1002h\x1B[?1004h\x1B[?1006h";
var ENABLE_ALL_MOTION_MOUSE = "\x1B[?1000h\x1B[?1002h\x1B[?1003h\x1B[?1004h\x1B[?1006h";
var DISABLE_MOUSE = "\x1B[?1006l\x1B[?1004l\x1B[?1003l\x1B[?1002l\x1B[?1000l";
var FOCUS_IN = "\x1B[I";
var FOCUS_OUT = "\x1B[O";
var BEGIN_SYNCHRONIZED_OUTPUT = "\x1B[?2026h";
var END_SYNCHRONIZED_OUTPUT = "\x1B[?2026l";
var OSC133_ZONE_PREFIX2 = /^(?:\x1b\]133;[ABC](?:\x07|\x1b\\))+/;
var OSC133_PROMPT_START = /^\x1b\]133;A(?:\x07|\x1b\\)/;
var PAGE_SCROLL_OVERLAP = 4;
var ALT_WHEEL_SCROLL_MULTIPLIER = 5;
var MAX_CACHED_OFFSCREEN_KITTY_IMAGES = 16;
var MAX_CACHED_OFFSCREEN_KITTY_TRANSMISSION_BYTES = 32 * 1024 * 1024;
var MAX_CACHED_OFFSCREEN_KITTY_DECODED_BYTES = 64 * 1024 * 1024;
var DOUBLE_CLICK_INTERVAL_MS = 500;
var COPY_ERROR_FLASH_DURATION_MS = 5e3;
var TERMINAL_WORD_SELECTION_JOINERS = /* @__PURE__ */ new Set(["/", "-", "+", "\\", "~", "_", "."]);
var wordSegmenter4 = getWordSegmenter();
var RIGHT_CLICK_PASTING_TERMINALS = /* @__PURE__ */ new Set(["vscode", "tabby"]);
function terminalPastesOnRightClick() {
  const termProgram = process.env.TERM_PROGRAM?.toLowerCase();
  return termProgram !== void 0 && RIGHT_CLICK_PASTING_TERMINALS.has(termProgram);
}
var TuiAltScreen = class extends TuiBase {
  mode = "fullscreen";
  [VIEWPORT_TUI] = true;
  previousScreen = [];
  lastDocument = [];
  previousScreenWidth = 0;
  previousScreenHeight = 0;
  layoutRoot;
  currentLayout;
  implicitDocument;
  implicitScrollView;
  flashes;
  altScreenActive = false;
  imageProtocol = null;
  savedCapabilities;
  uploadedKittyImages = /* @__PURE__ */ new Map();
  selectionAnchor;
  selectionFocus;
  selectionGranularity = "character";
  selectionInitialRange;
  lastClick;
  selectionDragPointer;
  selectionAutoScrollDirection = 0;
  selectionAutoScrollTimer;
  selectionPressActive = false;
  scrollbarDrag;
  scrollbarHover;
  scrollToEndIndicatorRect;
  activeSearch;
  pressedUrl;
  selectionDragged = false;
  mouseCapture;
  mousePressTarget;
  mousePressPoint;
  mousePressMoved = false;
  lastComponentClick;
  wheelScroll;
  mouseEnabled;
  searchMatchStyle;
  searchCurrentMatchStyle;
  searchNavigationButtonStyle;
  scrollToEndIndicator;
  openUrl;
  onRightClickPaste;
  copyOnSelect;
  copySelection;
  constructor(terminal, showHardwareCursor, logDirectory, options = {}) {
    super(terminal, showHardwareCursor, logDirectory);
    this.implicitDocument = {
      render: (width) => super.render(width),
      handleMouse: (event) => super.handleMouse(event),
      invalidate: () => {
        for (const child of this.children)
          child.invalidate();
      }
    };
    this.implicitScrollView = new ScrollView(this.implicitDocument, { follow: "end", primary: true });
    this.flashes = new AltScreenFlashContainer(() => this.requestRender());
    this.wheelScroll = new WheelScrollAccelerator(options.wheelScrollLines ?? 1);
    this.mouseEnabled = options.mouse ?? true;
    this.searchMatchStyle = options.searchMatchStyle ?? ((text) => `\x1B[4m${text}\x1B[24m`);
    this.searchCurrentMatchStyle = options.searchCurrentMatchStyle ?? ((text) => `\x1B[1;7m${text}\x1B[22;27m`);
    this.searchNavigationButtonStyle = options.searchNavigationButtonStyle ?? ((text) => text);
    this.scrollToEndIndicator = options.scrollToEndIndicator;
    this.openUrl = options.openUrl;
    this.onRightClickPaste = options.onRightClickPaste;
    this.copyOnSelect = options.copyOnSelect ?? true;
    this.copySelection = options.copySelection;
    this.addInputListener((data) => this.handleViewportInput(data));
  }
  get viewportTop() {
    return this.getPrimaryScrollView().scrollTop;
  }
  get isFollowingOutput() {
    return this.getPrimaryScrollView().isFollowingEnd;
  }
  setWheelScrollLines(lines) {
    this.wheelScroll.setLines(lines);
  }
  getCopyOnSelect() {
    return this.copyOnSelect;
  }
  setCopyOnSelect(enabled) {
    this.copyOnSelect = enabled;
  }
  /** Whether the fullscreen viewport has a non-empty active text selection. */
  hasActiveSelection() {
    return this.getActiveSelectionText() !== void 0;
  }
  /** Copy the active fullscreen text selection, if any, using the configured selection clipboard path. */
  async copyActiveSelectionToClipboard() {
    const text = this.getActiveSelectionText();
    if (!text)
      return false;
    return this.copyTextToClipboard(text);
  }
  /** Drop the text selection and multi-click history, e.g. before the host replaces the transcript. */
  resetTextSelection() {
    this.clearTextSelection();
    this.lastClick = void 0;
  }
  /** The lines of the last rendered frame, one per terminal row, as written to the terminal. */
  getScreenLines() {
    return [...this.previousScreen];
  }
  setLayoutRoot(component) {
    if (this.layoutRoot === component)
      return;
    this.layoutRoot = component;
    this.currentLayout = void 0;
    this.requestRender();
  }
  render(width) {
    return this.layoutRoot?.render(width) ?? super.render(width);
  }
  getMountedRoots() {
    return this.layoutRoot ? [this.layoutRoot] : this.children;
  }
  getPrimaryScrollView() {
    return this.currentLayout?.primaryScrollView ?? this.implicitScrollView;
  }
  beforeTerminalStart() {
    this.stopSelectionAutoScroll();
    this.selectionPressActive = false;
    this.stopScrollbarHover();
    this.stopScrollbarDrag();
    this.flashes.dispose();
    this.altScreenActive = true;
    const capabilities = getCapabilities();
    this.imageProtocol = capabilities.images;
    this.uploadedKittyImages.clear();
    if (capabilities.images === "iterm2") {
      this.savedCapabilities = capabilities;
      setCapabilities({ ...capabilities, images: null });
      this.invalidate();
    }
    this.lastDocument = [];
    this.selectionAnchor = void 0;
    this.selectionFocus = void 0;
    this.selectionGranularity = "character";
    this.selectionInitialRange = void 0;
    this.lastClick = void 0;
    this.pressedUrl = void 0;
    this.selectionDragged = false;
    this.clearComponentMouseGesture();
    this.lastComponentClick = void 0;
    this.resetRenderState();
    const term = process.env.TERM?.toLowerCase() ?? "";
    const mouseSequence = process.env.TMUX !== void 0 || process.env.ZELLIJ !== void 0 || process.env.STY !== void 0 || term.startsWith("tmux") || term.startsWith("screen") ? ENABLE_BUTTON_MOTION_MOUSE : ENABLE_ALL_MOTION_MOUSE;
    this.terminal.write(`${ENTER_ALT_SCREEN}${DISABLE_AUTOWRAP}${this.mouseEnabled ? mouseSequence : ""}\x1B[2J\x1B[H\x1B[?25l`);
  }
  beforeTerminalStop(_options) {
    this.closeSearch();
    this.stopSelectionAutoScroll();
    this.selectionPressActive = false;
    this.stopScrollbarHover();
    this.stopScrollbarDrag();
    this.clearComponentMouseGesture();
    this.flashes.dispose();
    if (!this.altScreenActive)
      return;
    this.terminal.write(`${BEGIN_SYNCHRONIZED_OUTPUT}${this.deleteKittyImages()}${this.mouseEnabled ? DISABLE_MOUSE : ""}${ENABLE_AUTOWRAP}${END_SYNCHRONIZED_OUTPUT}`);
    this.uploadedKittyImages.clear();
  }
  afterTerminalStop(options) {
    if (!this.altScreenActive)
      return;
    this.altScreenActive = false;
    if (options.preserveScreen) {
      this.terminal.write(`${BEGIN_SYNCHRONIZED_OUTPUT}${EXIT_ALT_SCREEN}\x1B[?25h${END_SYNCHRONIZED_OUTPUT}`);
    } else {
      const width = Math.max(1, this.terminal.columns);
      const documentLines = this.resolveFakeCursors(this.render(width)).map((line) => line.replace(OSC133_ZONE_PREFIX2, ""));
      this.lastDocument = this.applyLineResets(documentLines.map((line) => line.replaceAll(CURSOR_MARKER, ""))).map((line) => isImageLine(line) || visibleWidth(line) <= width ? line : sliceByColumn(line, 0, width, true));
      let buffer = `${BEGIN_SYNCHRONIZED_OUTPUT}${EXIT_ALT_SCREEN}${DISABLE_AUTOWRAP}`;
      for (let row = 0; row < this.lastDocument.length; row++) {
        if (row > 0)
          buffer += "\r\n";
        buffer += `\r\x1B[2K${this.lastDocument[row] ?? ""}`;
      }
      buffer += `\x1B[0m${ENABLE_AUTOWRAP}\r
\x1B[?25h${END_SYNCHRONIZED_OUTPUT}`;
      this.terminal.write(buffer);
    }
    if (this.savedCapabilities) {
      setCapabilities(this.savedCapabilities);
      this.savedCapabilities = void 0;
    }
  }
  getExitRestorePrefix() {
    const prefix = super.getExitRestorePrefix();
    if (!this.altScreenActive)
      return prefix;
    return `${END_SYNCHRONIZED_OUTPUT}${this.mouseEnabled ? DISABLE_MOUSE : ""}${ENABLE_AUTOWRAP}${prefix}`;
  }
  getExitRestoreSuffix() {
    return `${super.getExitRestoreSuffix()}${this.altScreenActive ? `${EXIT_ALT_SCREEN}\x1B[?25h` : ""}`;
  }
  deleteKittyImages() {
    return this.imageProtocol === "kitty" ? deleteAllKittyImages() : "";
  }
  prepareKittyScreen(screen) {
    const visibleImageIds = /* @__PURE__ */ new Set();
    const lines = screen.map((line) => {
      const placement = getKittyImagePlacement(line);
      if (!placement)
        return line;
      visibleImageIds.add(placement.imageId);
      const cachedImage = this.uploadedKittyImages.get(placement.imageId);
      const nextCachedImage = {
        transmissionGeneration: placement.transmissionGeneration,
        transmissionBytes: placement.transmissionBytes,
        estimatedDecodedBytes: placement.estimatedDecodedBytes
      };
      if (cachedImage)
        this.uploadedKittyImages.delete(placement.imageId);
      this.uploadedKittyImages.set(placement.imageId, nextCachedImage);
      return cachedImage?.transmissionGeneration === placement.transmissionGeneration ? placement.replacementLine : line;
    });
    let cachedOffscreenImageCount = 0;
    let cachedOffscreenTransmissionBytes = 0;
    let cachedOffscreenDecodedBytes = 0;
    for (const [imageId, cachedImage] of this.uploadedKittyImages) {
      if (visibleImageIds.has(imageId))
        continue;
      cachedOffscreenImageCount += 1;
      cachedOffscreenTransmissionBytes += cachedImage.transmissionBytes;
      cachedOffscreenDecodedBytes += cachedImage.estimatedDecodedBytes;
    }
    let evictedImageDeletion = "";
    for (const [imageId, cachedImage] of this.uploadedKittyImages) {
      if (cachedOffscreenImageCount <= MAX_CACHED_OFFSCREEN_KITTY_IMAGES && cachedOffscreenTransmissionBytes <= MAX_CACHED_OFFSCREEN_KITTY_TRANSMISSION_BYTES && cachedOffscreenDecodedBytes <= MAX_CACHED_OFFSCREEN_KITTY_DECODED_BYTES) {
        break;
      }
      if (visibleImageIds.has(imageId))
        continue;
      evictedImageDeletion += deleteKittyImage(imageId);
      this.uploadedKittyImages.delete(imageId);
      cachedOffscreenImageCount -= 1;
      cachedOffscreenTransmissionBytes -= cachedImage.transmissionBytes;
      cachedOffscreenDecodedBytes -= cachedImage.estimatedDecodedBytes;
    }
    return { lines, evictedImageDeletion };
  }
  resetRenderState() {
    this.previousScreen = [];
    this.previousScreenWidth = 0;
    this.previousScreenHeight = 0;
    this.currentLayout = void 0;
  }
  scrollBy(lines) {
    this.getPrimaryScrollView().scrollBy(lines);
    this.requestViewRender();
  }
  scrollToTop() {
    this.getPrimaryScrollView().scrollToStart();
    this.requestViewRender();
  }
  scrollToBottom() {
    this.getPrimaryScrollView().scrollToEnd();
    this.requestViewRender();
  }
  scrollToPrompt(direction) {
    if (!this.currentLayout)
      return;
    const scrollView = this.getPrimaryScrollView();
    const lines = getScrollViewBox(this.currentLayout, scrollView)?.scrollContentLines;
    if (!lines)
      return;
    for (let row = scrollView.scrollTop + direction; row >= 0 && row < lines.length; row += direction) {
      if (!OSC133_PROMPT_START.test(lines[row] ?? ""))
        continue;
      scrollView.scrollTo(row);
      this.requestViewRender();
      return;
    }
  }
  toggleSearch() {
    if (this.activeSearch) {
      this.closeSearch();
      return;
    }
    const component = new AltScreenSearchComponent((query) => this.updateSearchQuery(query), this.searchNavigationButtonStyle);
    const search = {
      component,
      index: new AltScreenSearchIndex(),
      query: "",
      matches: [],
      selectedIndex: -1,
      anchorRow: this.getPrimaryScrollView().scrollTop,
      selectionMode: "query"
    };
    this.activeSearch = search;
    search.overlay = this.showOverlay(component, {
      anchor: "top-right",
      width: "40%",
      minWidth: 32,
      margin: 1
    });
  }
  closeSearch() {
    const search = this.activeSearch;
    if (!search)
      return;
    this.activeSearch = void 0;
    search.overlay?.hide();
    this.requestRender();
  }
  updateSearchQuery(query) {
    const search = this.activeSearch;
    if (!search || query === search.query)
      return;
    const selected = search.matches[search.selectedIndex];
    search.anchorRow = selected?.segments[0]?.row ?? this.getPrimaryScrollView().scrollTop;
    search.query = query;
    search.selectionMode = "query";
    search.component.setResult(-1, 0);
    this.requestRender();
  }
  navigateSearch(direction) {
    const search = this.activeSearch;
    if (!search?.query)
      return;
    search.selectionMode = direction < 0 ? "previous" : "next";
    this.requestRender();
  }
  getSearchNavigationDirectionAt(x2, y2) {
    const search = this.activeSearch;
    const bounds = search?.overlay?.getBounds();
    if (!search || !bounds)
      return void 0;
    if (x2 < bounds.col || x2 >= bounds.col + bounds.width || y2 < bounds.row || y2 >= bounds.row + bounds.height) {
      return void 0;
    }
    return search.component.getNavigationDirectionAt(y2 - bounds.row, x2 - bounds.col);
  }
  handleSearchMouseEvent(event) {
    const search = this.activeSearch;
    if (!search)
      return false;
    const direction = this.getSearchNavigationDirectionAt(event.x, event.y);
    if (search.component.setHoveredNavigationDirection(direction))
      this.requestRender();
    if (direction === void 0 || event.release || (event.button & 32) !== 0 || (event.button & 3) !== 0) {
      return false;
    }
    this.navigateSearch(direction);
    return true;
  }
  refreshSearch(layout) {
    const search = this.activeSearch;
    if (!search)
      return false;
    const scrollView = layout.primaryScrollView ?? this.implicitScrollView;
    const box = getScrollViewBox(layout, scrollView);
    const lines = box?.scrollContentLines;
    if (!lines || !search.query.trim()) {
      search.matches = [];
      search.selectedIndex = -1;
      search.selectedKey = void 0;
      search.selectionMode = "retain";
      search.component.setResult(-1, 0);
      return false;
    }
    const shouldRevealSelection = search.selectionMode !== "retain";
    const result = search.index.search(lines, search.query);
    const matches = result.matches;
    search.matches = matches;
    if (!result.changed && search.selectionMode === "retain")
      return false;
    const exactIndex = result.changed ? search.selectedKey ? matches.findIndex((match) => getAltScreenSearchMatchKey(match) === search.selectedKey) : -1 : search.selectedIndex;
    let selectedIndex = -1;
    if (matches.length > 0) {
      if (search.selectionMode === "query") {
        let low = 0;
        let high = matches.length;
        while (low < high) {
          const middle = low + Math.floor((high - low) / 2);
          if ((matches[middle].segments[0]?.row ?? 0) < search.anchorRow)
            low = middle + 1;
          else
            high = middle;
        }
        selectedIndex = low < matches.length ? low : 0;
      } else if (search.selectionMode === "next") {
        const baseIndex = exactIndex >= 0 ? exactIndex : Math.min(search.selectedIndex, matches.length - 1);
        selectedIndex = baseIndex < 0 ? 0 : (baseIndex + 1) % matches.length;
      } else if (search.selectionMode === "previous") {
        const baseIndex = exactIndex >= 0 ? exactIndex : Math.min(search.selectedIndex, matches.length - 1);
        selectedIndex = baseIndex < 0 ? matches.length - 1 : (baseIndex - 1 + matches.length) % matches.length;
      } else {
        selectedIndex = exactIndex >= 0 ? exactIndex : Math.min(Math.max(0, search.selectedIndex), matches.length - 1);
      }
    }
    search.selectedIndex = selectedIndex;
    search.selectedKey = selectedIndex >= 0 ? getAltScreenSearchMatchKey(matches[selectedIndex]) : void 0;
    search.selectionMode = "retain";
    search.component.setResult(selectedIndex, matches.length);
    if (!shouldRevealSelection)
      return false;
    const selected = matches[selectedIndex];
    const firstSegment = selected?.segments[0];
    const lastSegment = selected?.segments[selected.segments.length - 1];
    if (!box || !firstSegment || !lastSegment || scrollView.viewportHeight <= 0)
      return false;
    const before = scrollView.scrollTop;
    const visibleBottom = before + scrollView.viewportHeight - 1;
    let target = before;
    if (firstSegment.row < before || lastSegment.row > visibleBottom) {
      target = firstSegment.row - Math.floor(scrollView.viewportHeight / 3);
    }
    scrollView.scrollTo(target, { disableFollow: true });
    return scrollView.scrollTop !== before;
  }
  /** Show a transient message in the alternate-screen flash stack. */
  flash(message, durationMs) {
    this.flashes.flash(message, durationMs);
  }
  /** Focused overlays and components that capture viewport input receive viewport keys instead of the transcript. */
  shouldDeferViewportInput() {
    if (this.getFocusedComponent()?.capturesViewportInput)
      return true;
    return this.isOverlayFocused() && this.activeSearch?.overlay?.isFocused() !== true;
  }
  clearComponentMouseGesture() {
    this.mouseCapture = void 0;
    this.mousePressTarget = void 0;
    this.mousePressPoint = void 0;
    this.mousePressMoved = false;
  }
  handleViewportInput(data) {
    if (data === FOCUS_OUT) {
      const hadActiveSelection = this.selectionPressActive;
      const hadNonEmptyActiveSelection = hadActiveSelection && this.getSelectionBounds() !== void 0;
      this.selectionPressActive = false;
      this.stopSelectionAutoScroll();
      this.stopScrollbarHover();
      if (this.activeSearch?.component.setHoveredNavigationDirection(void 0))
        this.requestRender();
      this.stopScrollbarDrag();
      this.pressedUrl = void 0;
      this.selectionDragged = false;
      this.clearComponentMouseGesture();
      this.lastComponentClick = void 0;
      if (hadActiveSelection) {
        this.selectionAnchor = void 0;
        this.selectionFocus = void 0;
        this.selectionGranularity = "character";
        this.selectionInitialRange = void 0;
        if (hadNonEmptyActiveSelection)
          this.requestRender();
      }
      this.lastClick = void 0;
      return { consume: true };
    }
    if (data === FOCUS_IN)
      return { consume: true };
    const wheelEvent = this.parseWheelEvent(data);
    if (wheelEvent) {
      const lines = this.wheelScroll.next(wheelEvent.direction, performance.now());
      const wheelDelta = wheelEvent.direction * ((wheelEvent.button & 8) !== 0 ? lines * ALT_WHEEL_SCROLL_MULTIPLIER : lines);
      const event = this.createMouseEvent("wheel", wheelEvent.button, wheelEvent.x, wheelEvent.y, { wheelDelta });
      const overlay = this.dispatchMouseToOverlay(event);
      const result = overlay.result ?? (overlay.hit ? void 0 : this.dispatchMouseToLayout(event));
      if (result) {
        if (this.applyMouseDispatchResult(event, result))
          this.requestRender();
        return { consume: true };
      }
      this.routeWheel(wheelEvent, wheelDelta);
      return { consume: true };
    }
    const mouseEvent = this.parseSgrMouseEvent(data);
    if (mouseEvent) {
      this.handleMouseEvent(mouseEvent);
      return { consume: true };
    }
    if (this.isMouseSequence(data))
      return { consume: true };
    const keybindings = getKeybindings();
    const isRelease = isKeyRelease(data);
    if (keybindings.matches(data, "tui.altScreen.search")) {
      if (!isRelease)
        this.toggleSearch();
      return { consume: true };
    }
    if (this.activeSearch?.overlay?.isFocused()) {
      if (keybindings.matches(data, "tui.altScreen.searchNext")) {
        if (!isRelease)
          this.navigateSearch(1);
        return { consume: true };
      }
      if (keybindings.matches(data, "tui.altScreen.searchPrevious")) {
        if (!isRelease)
          this.navigateSearch(-1);
        return { consume: true };
      }
      if (keybindings.matches(data, "tui.altScreen.searchClose")) {
        if (!isRelease)
          this.closeSearch();
        return { consume: true };
      }
    }
    if (this.shouldDeferViewportInput())
      return void 0;
    if (keybindings.matches(data, "tui.altScreen.pageUp")) {
      if (!isRelease) {
        this.scrollBy(-Math.max(1, this.getPrimaryScrollView().viewportHeight - PAGE_SCROLL_OVERLAP));
      }
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.pageDown")) {
      if (!isRelease) {
        this.scrollBy(Math.max(1, this.getPrimaryScrollView().viewportHeight - PAGE_SCROLL_OVERLAP));
      }
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.halfPageUp")) {
      if (!isRelease)
        this.scrollBy(-Math.max(1, Math.floor(this.getPrimaryScrollView().viewportHeight / 2)));
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.halfPageDown")) {
      if (!isRelease)
        this.scrollBy(Math.max(1, Math.floor(this.getPrimaryScrollView().viewportHeight / 2)));
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.lineUp")) {
      if (!isRelease)
        this.scrollBy(-1);
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.lineDown")) {
      if (!isRelease)
        this.scrollBy(1);
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.previousPrompt")) {
      if (!isRelease)
        this.scrollToPrompt(-1);
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.nextPrompt")) {
      if (!isRelease)
        this.scrollToPrompt(1);
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.top")) {
      if (!isRelease)
        this.scrollToTop();
      return { consume: true };
    }
    if (keybindings.matches(data, "tui.altScreen.bottom")) {
      if (!isRelease)
        this.scrollToBottom();
      return { consume: true };
    }
    return void 0;
  }
  decodeMouseButton(button) {
    switch (button & 3) {
      case 0:
        return "left";
      case 1:
        return "middle";
      case 2:
        return "right";
      default:
        return "none";
    }
  }
  createMouseEvent(type, button, x2, y2, extra = {}) {
    return {
      type,
      button: type === "wheel" ? "none" : this.decodeMouseButton(button),
      x: x2,
      y: y2,
      screenX: x2,
      screenY: y2,
      width: Math.max(1, this.terminal.columns),
      height: Math.max(1, this.terminal.rows),
      shift: (button & 4) !== 0,
      alt: (button & 8) !== 0,
      ctrl: (button & 16) !== 0,
      ...extra.wheelDelta === void 0 ? {} : { wheelDelta: extra.wheelDelta },
      ...extra.clickCount === void 0 ? {} : { clickCount: extra.clickCount }
    };
  }
  dispatchMouseToLayout(event) {
    if (!this.currentLayout)
      return void 0;
    const visited = /* @__PURE__ */ new Set();
    const boxes = getLayoutBoxesAt(this.currentLayout, event.screenX, event.screenY);
    for (const box of boxes) {
      if (visited.has(box.component))
        continue;
      if (getLayoutNode(box.component) && box.component.handleMouse === Container.prototype.handleMouse)
        continue;
      visited.add(box.component);
      const result = dispatchMouseEvent(box.component, {
        ...event,
        x: event.screenX - box.rect.x,
        y: event.screenY - box.rect.y,
        width: box.rect.width,
        height: box.rect.height
      });
      if (result)
        return result;
    }
    return void 0;
  }
  applyMouseDispatchResult(event, result) {
    const focusTarget = this.resolveMouseFocusTarget(result.focusTarget ?? result.target.component);
    const focusChanged = result.focus === true && this.getFocusedComponent() !== focusTarget;
    if (result.focus)
      this.setFocus(focusTarget);
    if (result.capture)
      this.mouseCapture = result.target;
    return result.render ?? (focusChanged || event.type === "press" || event.type === "click" || event.type === "drag" || event.type === "wheel");
  }
  dispatchMouseToTarget(event, target) {
    return dispatchMouseEvent(target.component, retargetMouseEvent(event, target));
  }
  getComponentClickCount(target, x2, y2) {
    const now = Date.now();
    const previous = this.lastComponentClick;
    const count = previous && now - previous.timestamp <= DOUBLE_CLICK_INTERVAL_MS && previous.component === target.component && previous.x === x2 && previous.y === y2 ? previous.count % 3 + 1 : 1;
    this.lastComponentClick = { timestamp: now, count, component: target.component, x: x2, y: y2 };
    return count;
  }
  clearTextSelection() {
    this.stopSelectionAutoScroll();
    this.selectionPressActive = false;
    this.selectionAnchor = void 0;
    this.selectionFocus = void 0;
    this.selectionGranularity = "character";
    this.selectionInitialRange = void 0;
    this.pressedUrl = void 0;
    this.selectionDragged = false;
  }
  handleMouseEvent(raw) {
    const isMotion = (raw.button & 32) !== 0;
    const type = raw.release ? "release" : isMotion ? this.decodeMouseButton(raw.button) === "none" ? "move" : "drag" : "press";
    const event = this.createMouseEvent(type, raw.button, raw.x, raw.y);
    if (this.mouseCapture || this.mousePressTarget) {
      const target = this.mouseCapture ?? this.mousePressTarget;
      if (this.mousePressPoint && (raw.x !== this.mousePressPoint.x || raw.y !== this.mousePressPoint.y)) {
        this.mousePressMoved = true;
        this.lastComponentClick = void 0;
      }
      let render = false;
      const targetResult = this.dispatchMouseToTarget(event, target);
      if (targetResult)
        render = this.applyMouseDispatchResult(event, targetResult);
      if (raw.release) {
        if (!this.mousePressMoved && this.mousePressPoint?.x === raw.x && this.mousePressPoint.y === raw.y) {
          const clickEvent = this.createMouseEvent("click", raw.button, raw.x, raw.y, {
            clickCount: this.getComponentClickCount(target, raw.x, raw.y)
          });
          const clickResult = this.dispatchMouseToTarget(clickEvent, target);
          if (clickResult)
            render = this.applyMouseDispatchResult(clickEvent, clickResult) || render;
        }
        this.clearComponentMouseGesture();
      }
      if (render)
        this.requestRender();
      return;
    }
    if (this.handleSearchMouseEvent(raw))
      return;
    const overlay = this.dispatchMouseToOverlay(event);
    if (!overlay.hit) {
      if (this.handleScrollToEndIndicatorMouseEvent(raw))
        return;
      const scrollbarHandled = this.handleScrollbarMouseEvent(raw);
      if (!this.scrollbarDrag)
        this.updateScrollbarHover(raw.x, raw.y);
      if (scrollbarHandled)
        return;
    } else {
      this.stopScrollbarHover();
    }
    const result = overlay.result ?? (overlay.hit ? void 0 : this.dispatchMouseToLayout(event));
    if (result) {
      const render = this.applyMouseDispatchResult(event, result);
      if (type === "press") {
        this.clearTextSelection();
        this.mousePressTarget = result.target;
        this.mousePressPoint = { x: raw.x, y: raw.y };
        this.mousePressMoved = false;
      }
      if (render)
        this.requestRender();
      return;
    }
    if (this.handleRightClickPaste(raw))
      return;
    this.handleSelectionMouseEvent(raw);
  }
  parseWheelEvent(data) {
    const sgr = /^\x1b\[<(\d+);(\d+);(\d+)[Mm]$/.exec(data);
    if (sgr) {
      const button = Number.parseInt(sgr[1], 10);
      if ((button & 64) === 0)
        return void 0;
      const direction = button & 3;
      if (direction !== 0 && direction !== 1)
        return void 0;
      return {
        direction: direction === 0 ? -1 : 1,
        x: Number.parseInt(sgr[2], 10) - 1,
        y: Number.parseInt(sgr[3], 10) - 1,
        button
      };
    }
    if (data.length === 6 && data.startsWith("\x1B[M")) {
      const button = data.charCodeAt(3) - 32;
      if ((button & 64) === 0)
        return void 0;
      const direction = button & 3;
      if (direction !== 0 && direction !== 1)
        return void 0;
      return {
        direction: direction === 0 ? -1 : 1,
        x: data.charCodeAt(4) - 33,
        y: data.charCodeAt(5) - 33,
        button
      };
    }
    return void 0;
  }
  routeWheel(event, delta) {
    let remaining = delta;
    const seen = /* @__PURE__ */ new Set();
    for (const scrollView of this.currentLayout ? getScrollViewsAt(this.currentLayout, event.x, event.y) : []) {
      seen.add(scrollView);
      remaining = scrollView.scrollBy(remaining);
      if (remaining === 0 || scrollView.overscroll === "contain")
        break;
    }
    const primary = this.getPrimaryScrollView();
    if (remaining !== 0 && !seen.has(primary))
      primary.scrollBy(remaining);
    this.updateScrollbarHover(event.x, event.y);
    this.requestViewRender();
  }
  parseSgrMouseEvent(data) {
    const match = /^\x1b\[<(\d+);(\d+);(\d+)([Mm])$/.exec(data);
    if (!match)
      return void 0;
    return {
      button: Number.parseInt(match[1], 10),
      x: Number.parseInt(match[2], 10) - 1,
      y: Number.parseInt(match[3], 10) - 1,
      release: match[4] === "m"
    };
  }
  handleRightClickPaste(event) {
    if (!this.onRightClickPaste || process.platform !== "win32" || terminalPastesOnRightClick() || event.release || event.button !== 2) {
      return false;
    }
    try {
      this.onRightClickPaste();
    } catch {
    }
    return true;
  }
  handleScrollToEndIndicatorMouseEvent(event) {
    const rect = this.scrollToEndIndicatorRect;
    if (!rect || event.release || (event.button & 32) !== 0 || (event.button & 3) !== 0)
      return false;
    if (event.y !== rect.row || event.x < rect.column || event.x >= rect.column + rect.width)
      return false;
    this.scrollToBottom();
    return true;
  }
  getScrollbarTargetAt(x2, y2, includeHiddenAuto = false) {
    if (this.hasOverlay() || !this.currentLayout)
      return void 0;
    for (const scrollView of getScrollViewsAt(this.currentLayout, x2, y2)) {
      const box = getScrollViewBox(this.currentLayout, scrollView);
      const geometry = box ? getScrollbarGeometry(box, includeHiddenAuto) : void 0;
      if (geometry && x2 === geometry.column && y2 >= geometry.trackTop && y2 < geometry.trackTop + geometry.trackHeight) {
        return { scrollView, geometry };
      }
    }
    return void 0;
  }
  setScrollbarHover(scrollView) {
    if (scrollView === this.scrollbarHover)
      return;
    this.scrollbarHover?.setScrollbarActive(false);
    this.scrollbarHover = scrollView;
    this.scrollbarHover?.setScrollbarActive(true);
  }
  updateScrollbarHover(x2, y2) {
    this.setScrollbarHover(this.getScrollbarTargetAt(x2, y2, true)?.scrollView);
  }
  stopScrollbarHover() {
    this.setScrollbarHover(void 0);
  }
  scrollScrollbarToPointer(scrollView, geometry, pointerY, grabOffset) {
    const maxThumbOffset = geometry.trackHeight - geometry.thumbHeight;
    const thumbOffset = Math.max(0, Math.min(maxThumbOffset, pointerY - geometry.trackTop - grabOffset));
    const scrollTop = maxThumbOffset === 0 ? 0 : Math.round(thumbOffset / maxThumbOffset * geometry.maxScrollTop);
    scrollView.scrollTo(scrollTop);
  }
  handleScrollbarMouseEvent(event) {
    if (this.scrollbarDrag) {
      if (event.release) {
        this.stopScrollbarDrag();
        return true;
      }
      const box = this.currentLayout ? getScrollViewBox(this.currentLayout, this.scrollbarDrag.scrollView) : void 0;
      const geometry = box ? getScrollbarGeometry(box) : void 0;
      if (geometry) {
        this.scrollScrollbarToPointer(this.scrollbarDrag.scrollView, geometry, event.y, this.scrollbarDrag.grabOffset);
      }
      return true;
    }
    if (event.release || (event.button & 32) !== 0 || (event.button & 3) !== 0)
      return false;
    const target = this.getScrollbarTargetAt(event.x, event.y);
    if (!target)
      return false;
    this.stopSelectionAutoScroll();
    this.selectionPressActive = false;
    this.selectionAnchor = void 0;
    this.selectionFocus = void 0;
    this.selectionGranularity = "character";
    this.selectionInitialRange = void 0;
    this.lastClick = void 0;
    this.pressedUrl = void 0;
    this.selectionDragged = false;
    this.setScrollbarHover(target.scrollView);
    const onThumb = event.y >= target.geometry.thumbTop && event.y < target.geometry.thumbTop + target.geometry.thumbHeight;
    const grabOffset = onThumb ? event.y - target.geometry.thumbTop : Math.floor(target.geometry.thumbHeight / 2);
    if (!onThumb)
      this.scrollScrollbarToPointer(target.scrollView, target.geometry, event.y, grabOffset);
    this.scrollbarDrag = {
      scrollView: target.scrollView,
      grabOffset
    };
    return true;
  }
  stopScrollbarDrag() {
    this.scrollbarDrag = void 0;
  }
  getScrollSelectionPoint(scrollView, x2, y2) {
    if (!this.currentLayout)
      return void 0;
    const box = getScrollViewBox(this.currentLayout, scrollView);
    if (!box || box.rect.height <= 0 || box.clip.height <= 0)
      return void 0;
    const visibleTop = Math.max(0, box.rect.y, box.clip.y);
    const visibleBottom = Math.min(this.terminal.rows - 1, box.rect.y + box.rect.height - 1, box.clip.y + box.clip.height - 1);
    if (visibleBottom < visibleTop)
      return void 0;
    const pointerRow = Math.max(visibleTop, Math.min(visibleBottom, y2));
    const maxContentRow = Math.max(0, (box.scrollContentLines?.length ?? 1) - 1);
    return {
      row: Math.max(0, Math.min(maxContentRow, scrollView.scrollTop + pointerRow - box.rect.y)),
      col: Math.max(0, Math.min(box.rect.width - 1, x2 - box.rect.x)),
      scrollView
    };
  }
  getSelectionPoint(event, scrollView) {
    if (scrollView) {
      const point = this.getScrollSelectionPoint(scrollView, event.x, event.y);
      if (point)
        return point;
    }
    return {
      row: Math.max(0, Math.min(this.terminal.rows - 1, event.y)),
      col: Math.max(0, Math.min(this.terminal.columns - 1, event.x))
    };
  }
  getSelectionSourceLine(point) {
    if (point.scrollView && this.currentLayout) {
      const lines = getScrollViewBox(this.currentLayout, point.scrollView)?.scrollContentLines;
      if (lines)
        return lines[point.row] ?? "";
    }
    return this.previousScreen[point.row] ?? "";
  }
  getWordSelection(point) {
    const line = stripTerminalSequences(this.getSelectionSourceLine(point));
    const segments = [];
    let start = 0;
    for (const segment of wordSegmenter4.segment(line)) {
      const end = start + visibleWidth(segment.segment);
      const joiner = TERMINAL_WORD_SELECTION_JOINERS.has(segment.segment);
      segments.push({ start, end, selectable: segment.isWordLike === true || joiner, joiner });
      start = end;
    }
    const clickedSegmentIndex = segments.findIndex((segment) => point.col >= segment.start && point.col < segment.end);
    if (clickedSegmentIndex < 0)
      return void 0;
    const canJoin = (left, right) => left.selectable && right.selectable && (left.joiner || right.joiner);
    let selectionStart = segments[clickedSegmentIndex].start;
    let selectionEnd = segments[clickedSegmentIndex].end;
    for (let index = clickedSegmentIndex; index > 0 && canJoin(segments[index - 1], segments[index]); index--) {
      selectionStart = segments[index - 1].start;
    }
    for (let index = clickedSegmentIndex; index < segments.length - 1 && canJoin(segments[index], segments[index + 1]); index++) {
      selectionEnd = segments[index + 1].end;
    }
    return {
      start: { ...point, col: selectionStart },
      end: { ...point, col: selectionEnd, boundary: true }
    };
  }
  getLineSelection(point) {
    return {
      start: { ...point, col: 0 },
      end: { ...point, col: visibleWidth(this.getSelectionSourceLine(point)), boundary: true }
    };
  }
  updateSelectionFocus(point) {
    if (this.selectionGranularity === "character" || !this.selectionInitialRange) {
      this.selectionFocus = point;
      return;
    }
    const range = this.selectionGranularity === "word" ? this.getWordSelection(point) : this.getLineSelection(point);
    if (!range)
      return;
    const initial = this.selectionInitialRange;
    const targetBeforeInitial = range.start.row < initial.start.row || range.start.row === initial.start.row && range.start.col < initial.start.col;
    if (targetBeforeInitial) {
      this.selectionAnchor = initial.end;
      this.selectionFocus = range.start;
    } else {
      this.selectionAnchor = initial.start;
      this.selectionFocus = range.end;
    }
  }
  getClickCount(point, word) {
    const now = Date.now();
    const previous = this.lastClick;
    const count = word && previous && now - previous.timestamp <= DOUBLE_CLICK_INTERVAL_MS && previous.row === point.row && previous.scrollView === point.scrollView && previous.wordStart === word.start.col && previous.wordEnd === word.end.col ? previous.count % 3 + 1 : 1;
    this.lastClick = word ? {
      timestamp: now,
      count,
      row: point.row,
      scrollView: point.scrollView,
      wordStart: word.start.col,
      wordEnd: word.end.col
    } : void 0;
    return count;
  }
  updateSelectionAutoScroll(event) {
    const scrollView = this.selectionAnchor?.scrollView;
    if (!scrollView || !this.currentLayout) {
      this.stopSelectionAutoScroll();
      return;
    }
    const box = getScrollViewBox(this.currentLayout, scrollView);
    if (!box || box.rect.height <= 0 || box.clip.height <= 0) {
      this.stopSelectionAutoScroll();
      return;
    }
    const visibleTop = Math.max(0, box.rect.y, box.clip.y);
    const visibleBottom = Math.min(this.terminal.rows - 1, box.rect.y + box.rect.height - 1, box.clip.y + box.clip.height - 1);
    this.selectionDragPointer = { x: event.x, y: event.y };
    this.selectionAutoScrollDirection = event.y <= visibleTop ? -1 : event.y >= visibleBottom ? 1 : 0;
    if (this.selectionAutoScrollDirection === 0) {
      this.stopSelectionAutoScroll();
      return;
    }
    if (this.selectionAutoScrollTimer)
      return;
    this.selectionAutoScrollTimer = setInterval(() => this.autoScrollSelection(), 50);
    this.selectionAutoScrollTimer.unref();
  }
  autoScrollSelection() {
    const scrollView = this.selectionAnchor?.scrollView;
    const pointer = this.selectionDragPointer;
    const direction = this.selectionAutoScrollDirection;
    if (!scrollView || !pointer || direction === 0) {
      this.stopSelectionAutoScroll();
      return;
    }
    const remaining = scrollView.scrollBy(direction);
    if (remaining === direction) {
      this.stopSelectionAutoScroll();
      return;
    }
    const point = this.getScrollSelectionPoint(scrollView, pointer.x, pointer.y);
    if (point)
      this.updateSelectionFocus(point);
    this.requestViewRender();
  }
  stopSelectionAutoScroll() {
    if (this.selectionAutoScrollTimer) {
      clearInterval(this.selectionAutoScrollTimer);
      this.selectionAutoScrollTimer = void 0;
    }
    this.selectionAutoScrollDirection = 0;
    this.selectionDragPointer = void 0;
  }
  handleSelectionMouseEvent(event) {
    const button = event.button & 3;
    if (button !== 0 && !(event.release && button === 3))
      return;
    const anchorScrollView = this.selectionAnchor?.scrollView;
    const point = this.getSelectionPoint(event, anchorScrollView);
    if (event.release) {
      if (!this.selectionPressActive)
        return;
      this.selectionPressActive = false;
      this.stopSelectionAutoScroll();
      if (!this.selectionAnchor)
        return;
      this.updateSelectionFocus(point);
      const isClick = !this.selectionDragged && this.selectionAnchor.scrollView === point.scrollView && this.selectionAnchor.row === point.row && this.selectionAnchor.col === point.col;
      const clickedUrl = isClick ? this.pressedUrl : void 0;
      this.pressedUrl = void 0;
      if (clickedUrl && this.openUrl) {
        this.selectionAnchor = void 0;
        this.selectionFocus = void 0;
        try {
          this.openUrl(clickedUrl);
        } catch {
        }
        this.requestRender();
        return;
      }
      if (isClick) {
        const clickEvent = this.createMouseEvent("click", event.button, event.x, event.y, {
          clickCount: this.lastClick?.count ?? 1
        });
        const overlay = this.dispatchMouseToOverlay(clickEvent);
        const result = overlay.result ?? (overlay.hit ? void 0 : this.dispatchMouseToLayout(clickEvent));
        if (result) {
          const render = this.applyMouseDispatchResult(clickEvent, result);
          this.clearTextSelection();
          if (render)
            this.requestRender();
          return;
        }
      }
      if (this.copyOnSelect)
        void this.copySelectionToClipboard();
      this.requestRender();
      return;
    }
    if ((event.button & 32) !== 0) {
      if (!this.selectionPressActive || !this.selectionAnchor)
        return;
      this.selectionDragged = true;
      this.lastClick = void 0;
      this.pressedUrl = void 0;
      this.updateSelectionFocus(point);
      this.updateSelectionAutoScroll(event);
      this.requestRender();
      return;
    }
    this.stopSelectionAutoScroll();
    this.selectionPressActive = true;
    const scrollView = !this.hasOverlay() && this.currentLayout ? getScrollViewsAt(this.currentLayout, event.x, event.y)[0] : void 0;
    const anchor = this.getSelectionPoint(event, scrollView);
    const word = this.getWordSelection(anchor);
    const clickCount = this.getClickCount(anchor, word);
    const range = clickCount === 2 ? word : clickCount === 3 ? this.getLineSelection(anchor) : void 0;
    this.selectionGranularity = range ? clickCount === 2 ? "word" : "line" : "character";
    this.selectionInitialRange = range;
    this.selectionAnchor = range?.start ?? anchor;
    this.selectionFocus = range?.end ?? anchor;
    this.selectionDragged = false;
    this.pressedUrl = range ? void 0 : getOsc8LinkAtColumn(this.previousScreen[Math.max(0, Math.min(this.terminal.rows - 1, event.y))] ?? "", Math.max(0, Math.min(this.terminal.columns - 1, event.x)));
    this.requestRender();
  }
  getSelectionBounds() {
    if (!this.selectionAnchor || !this.selectionFocus)
      return void 0;
    if (this.selectionAnchor.scrollView !== this.selectionFocus.scrollView)
      return void 0;
    const anchorBeforeFocus = this.selectionAnchor.row < this.selectionFocus.row || this.selectionAnchor.row === this.selectionFocus.row && this.selectionAnchor.col < this.selectionFocus.col;
    if (this.selectionAnchor.row === this.selectionFocus.row && this.selectionAnchor.col === this.selectionFocus.col) {
      return void 0;
    }
    return anchorBeforeFocus ? { start: this.selectionAnchor, end: this.selectionFocus } : { start: this.selectionFocus, end: this.selectionAnchor };
  }
  getSelectionColumns(line, row, selection, minColumn = 0, maxColumn = visibleWidth(line)) {
    const lineWidth = visibleWidth(line);
    let start = Math.max(0, minColumn);
    let end = Math.min(lineWidth, maxColumn);
    if (row === selection.start.row) {
      start = getGraphemeCellRange(line, selection.start.col)?.start ?? Math.min(selection.start.col, lineWidth);
    }
    if (row === selection.end.row) {
      end = selection.end.boundary ? Math.min(selection.end.col, lineWidth) : getGraphemeCellRange(line, selection.end.col)?.end ?? Math.min(selection.end.col + 1, lineWidth);
    }
    return { start: Math.max(minColumn, start), end: Math.min(maxColumn, end) };
  }
  getActiveSelectionText() {
    const selection = this.getSelectionBounds();
    if (!selection)
      return void 0;
    let sourceLines = this.previousScreen;
    if (selection.start.scrollView) {
      if (!this.currentLayout)
        return void 0;
      const box = getScrollViewBox(this.currentLayout, selection.start.scrollView);
      if (!box?.scrollContentLines)
        return void 0;
      sourceLines = box.scrollContentLines;
    }
    const lines = [];
    for (let row = selection.start.row; row <= selection.end.row; row++) {
      const line = sourceLines[row] ?? "";
      const columns = this.getSelectionColumns(line, row, selection);
      lines.push(stripTerminalSequences(sliceByColumn(line, columns.start, Math.max(0, columns.end - columns.start), true)).trimEnd());
    }
    const text = lines.join("\n");
    return text.length === 0 ? void 0 : text;
  }
  async copySelectionToClipboard() {
    const text = this.getActiveSelectionText();
    if (!text)
      return false;
    return this.copyTextToClipboard(text);
  }
  async copyTextToClipboard(text) {
    if (this.copySelection) {
      const result = await this.copySelection(text);
      const ok = result === true;
      this.flash(ok ? "Copied!" : typeof result === "string" ? result : "Copy failed", ok ? void 0 : COPY_ERROR_FLASH_DURATION_MS);
      return ok;
    }
    this.terminal.write(`\x1B]52;c;${Buffer.from(text).toString("base64")}\x07`);
    this.flash("Copied!");
    return true;
  }
  applySearchTextHighlight(text, current) {
    const style = current ? this.searchCurrentMatchStyle : this.searchMatchStyle;
    let result = "";
    let plainStart = 0;
    let index = 0;
    while (index < text.length) {
      const ansi = extractAnsiCode(text, index);
      if (!ansi) {
        index += 1;
        continue;
      }
      if (index > plainStart)
        result += style(text.slice(plainStart, index));
      result += ansi.code;
      index += ansi.length;
      plainStart = index;
    }
    if (plainStart < text.length)
      result += style(text.slice(plainStart));
    return result;
  }
  applySearchHighlights(screen, layout) {
    const search = this.activeSearch;
    if (!search || search.selectedIndex < 0 || search.matches.length === 0)
      return screen;
    const scrollView = layout.primaryScrollView ?? this.implicitScrollView;
    const box = getScrollViewBox(layout, scrollView);
    if (!box)
      return screen;
    const rangesByRow = /* @__PURE__ */ new Map();
    const scrollbarColumn = getScrollbarGeometry(box)?.column;
    const minRow = Math.max(0, box.rect.y, box.clip.y);
    const maxRow = Math.min(screen.length, box.rect.y + box.rect.height, box.clip.y + box.clip.height);
    const minColumn = Math.max(0, box.rect.x, box.clip.x);
    const maxColumn = Math.min(this.terminal.columns, box.rect.x + box.rect.width, box.clip.x + box.clip.width, scrollbarColumn ?? Number.POSITIVE_INFINITY);
    const minContentRow = scrollView.scrollTop + minRow - box.rect.y;
    const maxContentRow = scrollView.scrollTop + maxRow - box.rect.y - 1;
    let low = 0;
    let high = search.matches.length;
    while (low < high) {
      const middle = low + Math.floor((high - low) / 2);
      const match = search.matches[middle];
      const lastRow = match.segments[match.segments.length - 1]?.row ?? -1;
      if (lastRow < minContentRow)
        low = middle + 1;
      else
        high = middle;
    }
    for (let matchIndex = low; matchIndex < search.matches.length; matchIndex++) {
      const match = search.matches[matchIndex];
      if ((match.segments[0]?.row ?? 0) > maxContentRow)
        break;
      for (const segment of match.segments) {
        const row = box.rect.y + segment.row - scrollView.scrollTop;
        if (row < minRow || row >= maxRow)
          continue;
        const startCol = Math.max(minColumn, box.rect.x + segment.startCol);
        const endCol = Math.min(maxColumn, box.rect.x + segment.endCol);
        if (endCol <= startCol)
          continue;
        const ranges = rangesByRow.get(row) ?? [];
        ranges.push({ startCol, endCol, current: matchIndex === search.selectedIndex });
        rangesByRow.set(row, ranges);
      }
    }
    const result = [...screen];
    for (const [row, ranges] of rangesByRow) {
      let line = result[row] ?? "";
      if (isImageLine(line))
        continue;
      const lineWidth = visibleWidth(line);
      for (const range of ranges.sort((a, b2) => b2.startCol - a.startCol)) {
        const startCol = Math.min(range.startCol, lineWidth);
        const endCol = Math.min(range.endCol, lineWidth);
        if (endCol <= startCol)
          continue;
        const before = sliceByColumn(line, 0, startCol, true);
        const highlighted = sliceByColumn(line, startCol, endCol - startCol, true);
        const after = sliceByColumn(line, endCol, Math.max(0, lineWidth - endCol), true);
        line = `${before}${this.applySearchTextHighlight(highlighted, range.current)}${after}`;
      }
      result[row] = line;
    }
    return result;
  }
  applySelectionHighlight(text) {
    let result = "\x1B[7m";
    let index = 0;
    while (index < text.length) {
      const ansi = extractAnsiCode(text, index);
      if (!ansi) {
        result += text[index];
        index += 1;
        continue;
      }
      result += ansi.code;
      if (ansi.code.endsWith("m"))
        result += "\x1B[7m";
      index += ansi.length;
    }
    return `${result}\x1B[27m`;
  }
  applySelection(screen, layout = this.currentLayout) {
    const selection = this.getSelectionBounds();
    if (!selection)
      return screen;
    let screenSelection = selection;
    let minRow = 0;
    let maxRow = screen.length - 1;
    let minColumn = 0;
    let maxColumn = this.terminal.columns;
    if (selection.start.scrollView) {
      if (!layout)
        return screen;
      const box = getScrollViewBox(layout, selection.start.scrollView);
      if (!box)
        return screen;
      minRow = Math.max(0, box.rect.y, box.clip.y);
      maxRow = Math.min(screen.length - 1, box.rect.y + box.rect.height - 1, box.clip.y + box.clip.height - 1);
      minColumn = Math.max(0, box.rect.x, box.clip.x);
      maxColumn = Math.min(this.terminal.columns, box.rect.x + box.rect.width, box.clip.x + box.clip.width);
      screenSelection = {
        start: {
          ...selection.start,
          row: box.rect.y + selection.start.row - selection.start.scrollView.scrollTop,
          col: box.rect.x + selection.start.col
        },
        end: {
          ...selection.end,
          row: box.rect.y + selection.end.row - selection.start.scrollView.scrollTop,
          col: box.rect.x + selection.end.col
        }
      };
    }
    return screen.map((line, row) => {
      if (row < minRow || row > maxRow || row < screenSelection.start.row || row > screenSelection.end.row || isImageLine(line)) {
        return line;
      }
      const lineWidth = visibleWidth(line);
      const columns = this.getSelectionColumns(line, row, screenSelection, minColumn, maxColumn);
      if (columns.end <= columns.start)
        return line;
      const before = sliceByColumn(line, 0, columns.start, true);
      const selected = sliceByColumn(line, columns.start, columns.end - columns.start, true);
      const after = sliceByColumn(line, columns.end, Math.max(0, lineWidth - columns.end), true);
      return `${before}${this.applySelectionHighlight(selected)}${after}`;
    });
  }
  isMouseSequence(data) {
    return /^\x1b\[<\d+;\d+;\d+[Mm]$/.test(data) || data.length === 6 && data.startsWith("\x1B[M");
  }
  compositeScrollToEndIndicator(screen, layout, width) {
    this.scrollToEndIndicatorRect = void 0;
    const scrollView = layout.primaryScrollView ?? this.implicitScrollView;
    if (!this.scrollToEndIndicator || !scrollView.followEnd || scrollView.isFollowingEnd)
      return screen;
    const box = getScrollViewBox(layout, scrollView);
    const clip = box?.clip;
    if (!clip || clip.width <= 0 || clip.height <= 0)
      return screen;
    const row = clip.y + clip.height - 1;
    if (row >= screen.length || isImageLine(screen[row] ?? ""))
      return screen;
    const scrollbarColumn = box ? getScrollbarGeometry(box)?.column : void 0;
    const label = truncateToWidth(this.scrollToEndIndicator(), clip.width, "");
    const labelWidth = visibleWidth(label);
    const column = clip.x + Math.floor((clip.width - labelWidth) / 2);
    const rightEdge = scrollbarColumn ?? clip.x + clip.width;
    const availableWidth = Math.max(0, rightEdge - column);
    const text = truncateToWidth(label, availableWidth, "");
    const textWidth = visibleWidth(text);
    if (textWidth === 0)
      return screen;
    const result = [...screen];
    result[row] = compositeTuiLine(result[row] ?? "", text, column, textWidth, width);
    this.scrollToEndIndicatorRect = { row, column, width: textWidth };
    return result;
  }
  compositeFlashes(screen, width, height) {
    const flashLines = this.flashes.render(width).slice(-height);
    if (flashLines.length === 0)
      return screen;
    const result = [...screen];
    while (result.length < height)
      result.push("");
    for (let row = 0; row < flashLines.length; row++) {
      const line = flashLines[row];
      const flashWidth = visibleWidth(line);
      if (flashWidth === 0)
        continue;
      result[row] = compositeTuiLine(result[row] ?? "", line, width - flashWidth, flashWidth, width);
    }
    return result;
  }
  doRender() {
    if (this.stopped || !this.altScreenActive)
      return;
    const width = Math.max(1, this.terminal.columns);
    const height = Math.max(1, this.terminal.rows);
    const root = this.layoutRoot ?? this.implicitScrollView;
    const requestViewRender = () => this.requestViewRender();
    const reusableOutput = this.contentChanged ? void 0 : this.currentLayout?.renderCache;
    this.contentChanged = false;
    let nextLayout = renderLayoutFrame(root, width, height, requestViewRender, reusableOutput);
    if (this.refreshSearch(nextLayout)) {
      nextLayout = renderLayoutFrame(root, width, height, requestViewRender, nextLayout.renderCache);
    }
    let screen = this.resolveFakeCursors(nextLayout.lines.map((line) => line.replace(OSC133_ZONE_PREFIX2, "")));
    screen = this.applySearchHighlights(screen, nextLayout);
    screen = this.compositeScrollToEndIndicator(screen, nextLayout, width);
    screen = this.compositeOverlays(screen, width, height);
    if (screen.length > height)
      screen = screen.slice(screen.length - height);
    screen = this.applySelection(screen, nextLayout);
    screen = this.compositeFlashes(screen, width, height);
    const cursorPos = this.extractCursorPosition(screen, height);
    screen = this.applyLineResets(screen).map((line) => {
      if (isImageLine(line) || visibleWidth(line) <= width)
        return line;
      return sliceByColumn(line, 0, width, true);
    });
    const fullRedraw = this.previousScreen.length === 0 || this.previousScreenWidth !== width || this.previousScreenHeight !== height;
    const changedRows = screen.map((line, row) => line !== this.previousScreen[row]);
    const imageAnchorsNeedRedraw = screen.some((line, row) => changedRows[row] && (isImageLine(line) || isImageLine(this.previousScreen[row] ?? "")));
    const imageCellsNeedRedraw = !imageAnchorsNeedRedraw && this.imageProtocol === "kitty" && changedRows.some(Boolean) && screen.some((line, row) => {
      const placementRows = getKittyImagePlacementRows(line);
      if (placementRows === void 0)
        return false;
      for (let coveredRow = row; coveredRow < row + placementRows; coveredRow++) {
        if (changedRows[coveredRow])
          return true;
      }
      return false;
    });
    const imagesNeedRedraw = imageAnchorsNeedRedraw || imageCellsNeedRedraw;
    const redrawImages = fullRedraw || imagesNeedRedraw;
    const hadUploadedKittyImages = this.uploadedKittyImages.size > 0;
    const preparedKittyScreen = redrawImages && this.imageProtocol === "kitty" ? this.prepareKittyScreen(screen) : { lines: screen, evictedImageDeletion: "" };
    let buffer = BEGIN_SYNCHRONIZED_OUTPUT;
    if (fullRedraw) {
      this.fullRedrawCount += 1;
      if (this.imageProtocol === "kitty" && hadUploadedKittyImages) {
        buffer += deleteAllKittyPlacements();
      } else {
        buffer += `${this.deleteKittyImages()}\x1B[2J`;
      }
    } else if (imagesNeedRedraw) {
      if (this.imageProtocol === "iterm2")
        buffer += "\x1B[2J";
      else if (this.imageProtocol === "kitty")
        buffer += deleteAllKittyPlacements();
    }
    buffer += preparedKittyScreen.evictedImageDeletion;
    const drawKittyImagesLast = redrawImages && this.imageProtocol === "kitty" && screen.some(isImageLine);
    if (drawKittyImagesLast) {
      for (let row = 0; row < height; row++) {
        if (!fullRedraw && !imagesNeedRedraw && screen[row] === this.previousScreen[row])
          continue;
        buffer += `\x1B[${row + 1};1H\x1B[2K`;
      }
      for (let row = 0; row < height; row++) {
        if (!fullRedraw && !imagesNeedRedraw && screen[row] === this.previousScreen[row])
          continue;
        if (isImageLine(preparedKittyScreen.lines[row] ?? ""))
          continue;
        buffer += `\x1B[${row + 1};1H${preparedKittyScreen.lines[row] ?? ""}`;
      }
      for (let row = 0; row < height; row++) {
        if (!fullRedraw && !imagesNeedRedraw && screen[row] === this.previousScreen[row])
          continue;
        if (!isImageLine(preparedKittyScreen.lines[row] ?? ""))
          continue;
        buffer += `\x1B[${row + 1};1H${preparedKittyScreen.lines[row] ?? ""}`;
      }
    } else {
      for (let row = 0; row < height; row++) {
        if (!fullRedraw && !imagesNeedRedraw && screen[row] === this.previousScreen[row])
          continue;
        buffer += `\x1B[${row + 1};1H\x1B[2K${preparedKittyScreen.lines[row] ?? ""}`;
      }
    }
    if (cursorPos) {
      buffer += `\x1B[${cursorPos.row + 1};${Math.min(width, cursorPos.col) + 1}H`;
      buffer += this.getShowHardwareCursor() ? "\x1B[?25h" : "\x1B[?25l";
    } else {
      buffer += "\x1B[?25l";
    }
    buffer += END_SYNCHRONIZED_OUTPUT;
    this.terminal.write(buffer);
    this.previousScreen = screen;
    this.previousScreenWidth = width;
    this.previousScreenHeight = height;
    this.currentLayout = nextLayout;
  }
};

// node_modules/@earendil-works/pi-tui/dist/tui-main-screen.js
var MAX_RENDER_WRITE_CHARS = 1024 * 1024;

// dist/clients/inline-blocker-fields.js
import { isAbsolute, resolve } from "node:path";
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
  const cited = root !== void 0 && !isAbsolute(d.filePath) ? resolve(root, d.filePath) : d.filePath;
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
function formatBlockerPlaces(blockers, filePath) {
  const { places, unplaced } = inlineBlockerPlacement(blockers, filePath);
  const shown = places.slice(0, MAX_SHOWN_PLACES).map((place) => `L${place.line} ${shortBlockerRule(place.rule)}`);
  const more = places.length - shown.length;
  if (more > 0)
    shown.push(`+${more} more`);
  const parts = [];
  if (shown.length > 0)
    parts.push(` (${shown.join(", ")})`);
  if (unplaced.movedLine > 0)
    parts.push(`; ${unplaced.movedLine} whose line could not be re-placed in these bytes`);
  if (unplaced.noLineInThisFile > 0)
    parts.push(`; ${unplaced.noLineInThisFile} with no line in this file`);
  return parts.join("");
}
var MAX_SHOWN_PLACES = 5;
var MAX_SHOWN_RULE_CHARS = 32;
function shortBlockerRule(rule) {
  return rule.length > MAX_SHOWN_RULE_CHARS ? `${rule.slice(0, MAX_SHOWN_RULE_CHARS - 1)}\u2026` : rule;
}
function noteSuffix(note) {
  return note === void 0 ? "" : ` ${note}`;
}
function stillUnfixedLine(blockers, filePath, note, where = "", untold = 0) {
  const count = Math.max(1, blockers.length);
  const told = untold === 0 ? " reported earlier" : `, ${untold} not told in full yet`;
  return `\u{1F534} Still unfixed${where}: ${count} blocker${count === 1 ? "" : "s"}${told}${formatBlockerPlaces(blockers, filePath)}.${noteSuffix(note)}`;
}

// dist/clients/blocker-ledger.js
import * as fs3 from "node:fs";
import * as path3 from "node:path";

// dist/clients/dispatch/utils/format-utils.js
var EMOJI = {
  blocking: "\u{1F534}",
  warning: "\u{1F7E1}",
  fixed: "\u2705",
  info: "\u2139\uFE0F",
  silent: "\u{1F4CA}",
  none: ""
};
function crossFileRowLabel(d, editedFile, root) {
  return editedFile !== void 0 && isCrossFileBlocker(d, editedFile, root) ? `${d.filePath} ` : "";
}
function formatDiagnostic(d, renderedFor) {
  const line = d.line ? `L${d.line}: ` : "";
  const indented = d.message.split("\n").join("\n  ");
  const fix = d.fixSuggestion ? `
    \u{1F4A1} Fix: ${d.fixSuggestion}` : "";
  const label = renderedFor ? crossFileRowLabel(d, renderedFor.editedFile, renderedFor.root) : "";
  return `  ${label}${line}${indented}${fix}`;
}
var DELTA_UNUSED_PROMOTION_NOTE = "new in this edit \u2192 blocks in delta mode; pre-existing unused declarations only advise.";
var WARNINGS_AS_ERRORS_PROMOTION_NOTE = "warning on a line this edit changed \u2192 blocks under --lens-warnings-as-errors; warnings elsewhere only advise.";
var PROMOTION_NOTES = [
  DELTA_UNUSED_PROMOTION_NOTE,
  WARNINGS_AS_ERRORS_PROMOTION_NOTE
];
function formatPromotionNotes(diagnostics) {
  const notes = /* @__PURE__ */ new Set();
  for (const d of diagnostics) {
    if (d.promotionNote)
      notes.add(d.promotionNote);
  }
  if (notes.size === 0)
    return "";
  return [...notes].map((note) => `  \u2139\uFE0F ${note}
`).join("");
}
var MAX_SHOWN_FINDINGS = 10;
function formatDiagnostics(diagnostics, semantic, maxDisplay = MAX_SHOWN_FINDINGS, renderedFor) {
  if (diagnostics.length === 0)
    return "";
  const emoji = EMOJI[semantic] ?? EMOJI.warning;
  let output = "";
  if (semantic === "blocking") {
    output += `
${emoji} STOP \u2014 ${diagnostics.length} issue(s) must be fixed:
`;
  } else if (semantic === "warning") {
    output += `
${emoji} ${diagnostics.length} warning(s):
`;
  } else if (semantic === "fixed") {
    output += `
${emoji} Auto-fixed ${diagnostics.length} issue(s):
`;
  }
  for (const d of diagnostics.slice(0, maxDisplay)) {
    output += `${formatDiagnostic(d, renderedFor)}
`;
  }
  if (diagnostics.length > maxDisplay) {
    output += `  ... and ${diagnostics.length - maxDisplay} more
`;
  }
  output += formatPromotionNotes(diagnostics);
  return output;
}

// dist/clients/line-alignment.js
var MAX_ALIGNMENT_LINES = 1e5;
var MAX_ALIGNMENT_EDITS = 1e3;
var MAX_OWED_LINE_TEXTS = 4096;
function lineHashesOf(text) {
  const lines = text.split(/\r?\n/);
  if (lines.length > MAX_ALIGNMENT_LINES)
    return void 0;
  return Uint32Array.from(lines, lineHashOf);
}
function lineHashOf(line) {
  return Number.parseInt(lineContentHash(line), 16);
}
function stampLineHashes(findings, content, isOwn) {
  if (content === void 0)
    return [...findings];
  let lines;
  return findings.map((d) => {
    if (d.lineHash !== void 0 || d.line === void 0 || !isOwn(d))
      return d;
    lines ??= content.split(/\r?\n/);
    const text = lines[d.line - 1];
    return text === void 0 ? d : { ...d, lineHash: lineHashOf(text) };
  });
}
function alignLines(before, after, maxEdits = MAX_ALIGNMENT_EDITS) {
  const n = before.length;
  const m2 = after.length;
  let prefix = 0;
  while (prefix < n && prefix < m2 && before[prefix] === after[prefix])
    prefix += 1;
  let suffix = 0;
  while (suffix < n - prefix && suffix < m2 - prefix && before[n - 1 - suffix] === after[m2 - 1 - suffix])
    suffix += 1;
  const a = before.slice(prefix, n - suffix);
  const b2 = after.slice(prefix, m2 - suffix);
  const middle = myersMatches(a, b2, maxEdits);
  if (middle === void 0)
    return void 0;
  return (line) => {
    const index = line - 1;
    if (!Number.isInteger(index) || index < 0 || index >= n)
      return void 0;
    if (index < prefix)
      return line;
    if (index >= n - suffix)
      return index + (m2 - n) + 1;
    const target = middle[index - prefix] ?? -1;
    return target === -1 ? void 0 : prefix + target + 1;
  };
}
function myersMatches(a, b2, maxEdits) {
  const n = a.length;
  const m2 = b2.length;
  const matches = new Int32Array(n).fill(-1);
  if (n === 0 || m2 === 0)
    return matches;
  const limit = Math.min(n + m2, maxEdits);
  const offset = limit + 1;
  const v2 = new Int32Array(2 * limit + 3);
  const furthest = (k2) => v2[offset + k2] ?? 0;
  const trace = [];
  for (let d = 0; d <= limit; d += 1) {
    trace.push(v2.slice(offset - d - 1, offset + d + 2));
    for (let k2 = -d; k2 <= d; k2 += 2) {
      let x2 = k2 === -d || k2 !== d && furthest(k2 - 1) < furthest(k2 + 1) ? furthest(k2 + 1) : furthest(k2 - 1) + 1;
      let y2 = x2 - k2;
      while (x2 < n && y2 < m2 && a[x2] === b2[y2]) {
        x2 += 1;
        y2 += 1;
      }
      v2[offset + k2] = x2;
      if (x2 >= n && y2 >= m2) {
        backtrack(trace, n, m2, matches);
        return matches;
      }
    }
  }
  return void 0;
}
function backtrack(trace, n, m2, matches) {
  let x2 = n;
  let y2 = m2;
  for (const [d, v2] of [...trace.entries()].reverse()) {
    const at2 = (k3) => v2[k3 + d + 1] ?? 0;
    const k2 = x2 - y2;
    const prevK = k2 === -d || k2 !== d && at2(k2 - 1) < at2(k2 + 1) ? k2 + 1 : k2 - 1;
    const prevX = at2(prevK);
    const prevY = prevX - prevK;
    while (x2 > prevX && y2 > prevY) {
      x2 -= 1;
      y2 -= 1;
      matches[x2] = y2;
    }
    if (d > 0) {
      x2 = prevX;
      y2 = prevY;
    }
  }
}
function linesOfRanges(ranges) {
  const lines = [];
  for (const { start, end } of ranges)
    for (let line = start; line <= end; line += 1)
      lines.push(line);
  return lines;
}
function rangesOfLines(lines) {
  const sorted = [...new Set(lines)].sort((a, b2) => a - b2);
  const ranges = [];
  for (const line of sorted) {
    const last = ranges.at(-1);
    if (last && line === last.end + 1)
      last.end = line;
    else
      ranges.push({ start: line, end: line });
  }
  return ranges;
}
function owedContentOf(ranges, lineHashes) {
  if (lineHashes === void 0)
    return "whole-file";
  const texts = /* @__PURE__ */ new Set();
  for (const line of linesOfRanges(ranges)) {
    const hash = lineHashes[line - 1];
    if (hash !== void 0)
      texts.add(hash);
    if (texts.size > MAX_OWED_LINE_TEXTS)
      return "whole-file";
  }
  return Uint32Array.from(texts).sort();
}
function owedByContentOnly(anchor) {
  const owedContent = new Map(anchor?.owedContent ?? []);
  for (const [runnerId, ranges] of anchor?.owedRanges ?? [])
    owedContent.set(runnerId, owedContentOf(ranges, anchor?.lineHashes));
  return owedContent.size > 0 ? { lineHashes: void 0, owedRanges: /* @__PURE__ */ new Map(), owedContent } : void 0;
}

// dist/clients/blocker-ledger.js
function gateCountedRecords(records) {
  return records.flatMap((entry) => entry.policySuppressed ? [] : [{ filePath: entry.filePath, summary: entry.summary.trim() }]);
}
function narrowedRecord(existing, kept, root) {
  return {
    ...existing,
    summary: formatDiagnostics(kept, "blocking", void 0, {
      editedFile: existing.filePath,
      root
    }).trim(),
    diagnostics: kept,
    sources: inlineBlockerSources(kept),
    lines: inlineBlockerLines(kept, existing.filePath)
  };
}
function ownsRow(source, row) {
  return source.serverId !== void 0 ? row.serverId === source.serverId && (row.runnerId === "lsp" || row.runnerId === source.serverId) : row.runnerId === source.runnerId && row.serverId !== source.runnerId;
}
function importReaderOf(row) {
  if (inlineBlockerSourceOf(row) === "lsp")
    return { serverId: row.serverId ?? "lsp" };
  return row.runnerId === void 0 || row.runnerId === "lsp" || !ownsRow({ runnerId: row.runnerId }, row) ? void 0 : { runnerId: row.runnerId };
}
function recordBlockerFreshnessUnknown(filePath) {
  recordDegradationOnce({
    kind: "inline-blocker-freshness-unknown",
    subject: normalizeMapKey(filePath),
    reason: "pi-lens could not read whether the file changed since its verdict, so its recorded blocker stays (#5932)"
  });
}
function bytesSince(filePath, read) {
  if (read.sha256 === void 0 || read.size === void 0)
    return "changed";
  try {
    if (fs3.statSync(filePath).size !== read.size)
      return "changed";
    return hashFileBytes(filePath) === read.sha256 ? "same" : "changed";
  } catch {
    recordBlockerFreshnessUnknown(filePath);
    return "unknown";
  }
}
function outsideChangeOf(entry) {
  const facts = statFindingPath(entry.filePath);
  const freshness = entry.recordedAtMs === void 0 ? "indeterminate" : freshnessFromMtime({
    mtimeMs: facts.state === "present" ? facts.mtimeMs : void 0,
    referenceMs: entry.recordedAtMs
  }).verdict;
  if (freshness === "fresh")
    return "fresh";
  if (freshness === "indeterminate") {
    recordBlockerFreshnessUnknown(entry.filePath);
    return "unknown";
  }
  const bytes = bytesSince(entry.filePath, {
    size: entry.recordedSize,
    sha256: entry.recordedHash
  });
  return bytes === "changed" ? "changed" : bytes === "same" ? "fresh" : "unknown";
}
function rearmOnReobservation(existing, seen, root) {
  if (seen.rows.length === 0 || seen.readAtMs === void 0 || seen.size === void 0 || seen.sha256 === void 0 || seen.sha256 === existing.recordedHash || // A look read before pi-lens's own write is about bytes the write
  // replaced: order it as `retireUnobservedRunnerBlockers` does (CR1).
  seen.readAtMs <= (existing.rewrittenAtMs ?? existing.recordedAtMs ?? 0))
    return void 0;
  const {
    // The turn end's suppression verdict was about the old rows, as in
    // `recordDeferredInlineBlockers`; the next turn end re-derives it (F1).
    policySuppressed: _policySuppressed,
    staleReason: _staleReason,
    staleDeliveryCount: _staleDeliveryCount,
    rewrittenAtMs: _rewrittenAtMs,
    analysisAnchor: _analysisAnchor,
    outsideChangeRefused: _outsideChangeRefused,
    goneImport: _goneImport,
    ...kept
  } = existing;
  return {
    ...narrowedRecord(kept, [...seen.rows], root),
    stale: false,
    recordedAtMs: seen.readAtMs,
    recordedSize: seen.size,
    recordedHash: seen.sha256,
    ...seen.anchor && { analysisAnchor: seen.anchor }
  };
}
var MAX_RESOLVED_BLOCKER_FILES = 10;
var MAX_OWED_ANCHORS = 16;
function raisersAnswered(blocked, answered) {
  const rows = blocked.diagnostics ?? [];
  return rows.length > 0 && rows.every((row) => answered?.includes(row.runnerId ?? row.tool) === true);
}
var BlockerLedger = class {
  ctx;
  constructor(ctx) {
    this.ctx = ctx;
  }
  _pendingInlineBlockers = new PathKeyedMap(normalizeMapKey);
  /**
   * #5998: how many own writes of each file are running ({@link holdOwnWrite}).
   * Until one settles, nobody can tell its bytes from an outside change.
   */
  _ownWritesRunning = new PathKeyedMap(normalizeMapKey);
  /**
   * #4484 round 4: per file, what its last applied inline verdict left owed
   * (`setAnalysisAnchor`), for a file whose record is gone or has no anchor.
   * The positions live on the blocker record
   * (`InlineBlockerRecord.analysisAnchor`). Round 5: this keeps each owing
   * runner's owed line texts (`owedByContentOnly`, at most
   * `MAX_OWED_LINE_TEXTS` hashes per runner, 16 KB), not only its id, so
   * the next write owes it only the lines with those texts, never the whole
   * file for a skip. Replaced by every applied verdict of the file and
   * cleared per session.
   */
  _owedRunners = new PathKeyedMap(normalizeMapKey);
  /**
   * #4484 round 5: for a file with no blocker record, its last verdict's
   * whole anchor (line hashes too), so the next write still remaps owed
   * positions exactly (verify probe P23). At most `MAX_OWED_ANCHORS` files,
   * 400 KB each; an evicted file falls back to `_owedRunners`' owed line
   * texts, a superset. Cleared per session.
   */
  _owedAnchors = new PathKeyedMap(normalizeMapKey, MAX_OWED_ANCHORS);
  /**
   * #3507: one per-path order for BOTH verbs on `_pendingInlineBlockers`,
   * the widget store's guard shape (`widget-state.ts` diagnosticsWriteGuard).
   * Pipelines of two same-file edits overlap under pi's parallel tools, so
   * an older run that settles last must neither erase nor replace the newer
   * run's verdict (#1198 invariants 1-2). The last applied token lives here,
   * not on the record, so it survives a clear.
   */
  _inlineBlockerWriteOrder = new WriteOrderingGuard();
  /**
   * #3218 criterion 2: inline blockers a fresh clean verdict retired this
   * turn, keyed by resolved path so a file is named once. Bounded at
   * `MAX_RESOLVED_BLOCKER_FILES`; the overflow is counted so the delivery can
   * still say "… and N more" (counting retire events past the cap). The
   * turn-end composer consumes it, so a retire is delivered exactly once; an
   * entry no turn_end delivered stays until one does, and session reset clears
   * it.
   */
  _resolvedBlockerFilesThisTurn = new PathKeyedMap(normalizeMapKey);
  _resolvedBlockerFilesDropped = 0;
  /** Every record and its side state: `session_start` (`resetForSession`). */
  clear() {
    this._pendingInlineBlockers.clear();
    this._owedRunners.clear();
    this._owedAnchors.clear();
    this._inlineBlockerWriteOrder.clear();
    this._resolvedBlockerFilesThisTurn.clear();
    this._resolvedBlockerFilesDropped = 0;
  }
  /**
   * Record the turn-end policy verdict on every live inline-blocker record
   * (#3248): `true` for a file whose every blocker the policy suppressed,
   * `false` for every other record in the map.
   *
   * ONE writer, rewriting the WHOLE axis each turn end, so the verdict can
   * never outlive the pass that made it: a record demoted since, or one whose
   * survivors came back because the file's bytes moved under a content-bound
   * anchor, is cleared by the same call that sets its sibling. A fresh
   * dispatch replaces the record wholesale (`recordInlineBlockers`), so a NEW
   * blocker is never born pre-suppressed (#1198 ordering): a record born
   * suppressed holds only carried rows the same policy suppressed (G2, PR
   * #5909 verify).
   *
   * #4921: `of` names the turn session whose pass this is; it rewrites only
   * that session's records, the ones its pass judged. Omitted: every record.
   *
   * @returns how many records this call CHANGED — 0 means the gate's view of
   * the map is already what the policy just decided.
   */
  applyInlineBlockerPolicyVerdicts(suppressedFilePaths, of) {
    const suppressed = new Set(suppressedFilePaths.map((filePath) => path3.resolve(filePath)));
    let changed = 0;
    for (const [key, entry] of this._pendingInlineBlockers.entries()) {
      if (of && !this.ownedBy(entry, of.sessionId))
        continue;
      const policySuppressed = suppressed.has(path3.resolve(entry.filePath));
      if ((entry.policySuppressed ?? false) === policySuppressed)
        continue;
      this._pendingInlineBlockers.set(key, { ...entry, policySuppressed });
      changed += 1;
    }
    return changed;
  }
  /** Whether this session holds an inline-blocker entry for the file. */
  hasInlineBlocker(filePath) {
    return this._pendingInlineBlockers.has(filePath);
  }
  /**
   * #4921: the turn session that owns the file's inline-blocker record, or
   * undefined when the file has none.
   */
  inlineBlockerOwner(filePath) {
    const entry = this._pendingInlineBlockers.get(filePath);
    return entry ? entry.session ?? this.ctx.turnSession(void 0) : void 0;
  }
  /** #4921: whether a record (or its Resolved note) is `sessionId`'s turn's. */
  ownedBy(entry, sessionId) {
    return (entry.session ?? this.ctx.turnSession(void 0)) === this.ctx.turnSession(sessionId);
  }
  /**
   * Record a file's blocking verdict. Returns its freshness baseline, or
   * undefined when a newer dispatch of the same file already recorded or
   * cleared it (#3507). `recordedAtMs` is the pipeline's analysis read time
   * (#3503); a caller without one stamps now.
   */
  recordInlineBlockers(filePath, summary, writeIndex, sources, lines, contentBaseline, diagnostics, orderTurn = this.ctx.orderTurn(), recordedAtMs = Date.now(), sessionId, policySuppressed) {
    const writeOrder = writeOrderToken(orderTurn, writeIndex);
    if (!this._inlineBlockerWriteOrder.shouldWrite(normalizeMapKey(filePath), writeOrder))
      return void 0;
    this._resolvedBlockerFilesThisTurn.delete(filePath);
    this._pendingInlineBlockers.set(filePath, {
      filePath,
      summary,
      writeIndex,
      writeOrder,
      sources,
      lines,
      diagnostics,
      recordedAtMs,
      stale: false,
      ...policySuppressed === true && { policySuppressed: true },
      ...contentBaseline ? {
        recordedSize: contentBaseline.size,
        recordedHash: contentBaseline.sha256
      } : {},
      ...this.ctx.recordSession(sessionId)
    });
    return recordedAtMs;
  }
  /**
   * #3814: add a settled collect-later runner's blocking findings to the file's
   * inline-blocker record, the one channel the commit gate's latch
   * (`updateGitGuardStatus`) and the turn-end replay both read. A deferred
   * runner answers after `recordInlineBlockers` has run for its edit, so it
   * MERGES into the record instead of replacing it: the fast runners' blockers
   * for the same bytes stay.
   *
   * Idempotent by finding identity, because two callers hand the same answer
   * here: the commit gate (before turn end) and the turn-end drain (after).
   * Ordering needs no token of its own: the caller admits only answers the
   * path-freshness gate called current, and a later write to the file replaces
   * or clears the whole record (`recordInlineBlockers` / `clearInlineBlockers`).
   * A new record carries the analysed bytes' baseline, so a disposition verdict
   * on it is confirmable by the gate (`firstExpiredSuppressionVerdict`); a
   * merge keeps the existing baseline and its stale demotion. An existing
   * record with no structured diagnostics is left alone: the file already
   * blocks, and merging into text alone would drop it from the replay.
   *
   * @returns how many findings were new to the record (0 = a replay).
   */
  recordDeferredInlineBlockers(filePath, blocking, analysed, sessionId) {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (existing && !existing.diagnostics)
      return 0;
    const identity = (d) => findingClassKey(d) ?? JSON.stringify([foldedFindingIdentity(d), d.line, d.column]);
    const known = new Set((existing?.diagnostics ?? []).map(identity));
    const added = blocking.flatMap((d) => known.has(identity(d)) ? [] : [d]);
    if (added.length === 0)
      return 0;
    const diagnostics = [...existing?.diagnostics ?? [], ...added];
    this._pendingInlineBlockers.set(key, {
      ...existing ?? {
        filePath,
        recordedAtMs: analysed.recordedAtMs,
        stale: false,
        ...analysed.contentBaseline ? {
          recordedSize: analysed.contentBaseline.size,
          recordedHash: analysed.contentBaseline.sha256
        } : {},
        ...this.ctx.recordSession(sessionId)
      },
      summary: formatDiagnostics(diagnostics, "blocking", void 0, {
        editedFile: filePath,
        root: this.ctx.projectRoot()
      }).trim(),
      diagnostics,
      // The same two derivations the pipeline's writer uses: `lines` keeps only
      // this file's own rows, `sources` pins an untagged finding as "unknown".
      sources: [
        .../* @__PURE__ */ new Set([
          ...existing?.sources ?? [],
          ...inlineBlockerSources(added)
        ])
      ],
      lines: [
        ...existing?.lines ?? [],
        ...inlineBlockerLines(added, filePath)
      ],
      // #6541: the added findings are no result of the deleted import, so the
      // gate no longer releases the file for it.
      goneImport: void 0,
      // The turn-end policy verdict was about the OLD set; the added findings
      // passed the policy already and the next turn end re-derives the rest.
      policySuppressed: false
    });
    return added.length;
  }
  /**
   * #4484 round 2: the file's recorded blocking diagnostics, which the next
   * write's pipeline carries forward unless a conclusive observation from
   * their own source shows them gone. Undefined when nothing is recorded or
   * the record holds text only.
   */
  getInlineBlockerDiagnostics(filePath) {
    return this._pendingInlineBlockers.get(filePath)?.diagnostics;
  }
  /**
   * #4484 round 3: the anchor the next write's pipeline aligns to: the line
   * hashes of the bytes the file's blocker record is about, and the lines
   * still owed. Round 4: it is the record's own anchor. A file without one
   * (no record, or a record a collect-later settle started) gets no hashes,
   * so the pipeline cannot align. Round 5: it gets the owed line texts.
   */
  getAnalysisAnchor(filePath) {
    return this._pendingInlineBlockers.get(filePath)?.analysisAnchor ?? this._owedAnchors.get(filePath) ?? this._owedRunners.get(filePath);
  }
  /**
   * #4484 round 3: store the anchor of an inline verdict that just applied
   * (`recordInlineBlockers` or `clearInlineBlockers` returned applied), so it
   * always describes the bytes the record is about. Round 4: it goes on the
   * record, and lives as long as the record; what is owed goes apart
   * (`_owedRunners`, by content since round 5), so it outlives a record that
   * a later retire drops. Round 5: a file with no record keeps its whole
   * anchor too (`_owedAnchors`, bounded).
   */
  setAnalysisAnchor(filePath, anchor) {
    const existing = this._pendingInlineBlockers.get(filePath);
    if (existing) {
      const key = filePath;
      const { analysisAnchor: _dropped, ...rest } = existing;
      this._pendingInlineBlockers.set(key, anchor ? { ...rest, analysisAnchor: anchor } : rest);
    }
    const owed = owedByContentOnly(anchor);
    if (owed)
      this._owedRunners.set(filePath, owed);
    else
      this._owedRunners.delete(filePath);
    if (owed && anchor?.lineHashes && !existing)
      this._owedAnchors.set(filePath, anchor);
    else
      this._owedAnchors.delete(filePath);
  }
  /**
   * #4484 round 2: a settled collect-later run is the observation that can
   * retire the blockers its runner left pending while it was in flight. Its
   * runner's recorded blockers (`ownsRow`, which also takes a late
   * answer's server) that the run no longer observes leave the
   * record; blockers from other sources, and from a server the run left
   * unconfirmed, stay. A blocker is still observed only at its own line, in
   * range or withheld by the run's edit-range gate (#4484 round 3). The run
   * must be about the recorded bytes: marked after
   * they were read (`recordedAtMs`, or `rewrittenAtMs` once pi-lens's own
   * write moved the record, #5998), with the file still holding them
   * (`recordedHash`). An emptied record is deleted and its file is noted
   * Resolved for turn end, as a clean write's clear does.
   *
   * @returns how many recorded blockers the run retired.
   */
  retireUnobservedRunnerBlockers(filePath, run) {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing?.diagnostics || run.sha256 === void 0 || existing.recordedHash !== run.sha256 || existing.recordedAtMs === void 0 || run.markedAtMs < (existing.rewrittenAtMs ?? existing.recordedAtMs) || run.markedAtMs < (existing.importsCheckedAtMs ?? 0))
      return 0;
    const unconfirmed = new Set(run.unconfirmedServerIds);
    const answered = new Set(run.answeredServerIds);
    const unanswered = (d) => !ownsRow(run, d) || d.serverId !== void 0 && unconfirmed.has(d.serverId) || run.answeredServerIds !== void 0 && (d.serverId === void 0 || !answered.has(d.serverId));
    const { kept, retired } = retainRecordedFindings(existing.diagnostics, run.observed, {
      positionOf: (d) => d.positionStale ? ANY_POSITION : d.line,
      keepUnobserved: unanswered
    });
    if (retired.length === 0) {
      if (existing.diagnostics.some((d) => d.unconfirmedBy && !unanswered(d)))
        this._pendingInlineBlockers.set(key, {
          ...existing,
          diagnostics: existing.diagnostics.map((d) => {
            if (unanswered(d))
              return d;
            const { unconfirmedBy: _by, recheckRunning: _run, ...row } = d;
            return row;
          })
        });
      return 0;
    }
    if (kept.length === 0) {
      this.noteResolvedBlockerFile(existing, void 0, false);
      this._pendingInlineBlockers.delete(key);
      return retired.length;
    }
    this._pendingInlineBlockers.set(key, narrowedRecord(existing, kept, this.ctx.projectRoot()));
    return retired.length;
  }
  /**
   * #6560: an import of the file changed after these verdicts and the file did
   * not. Each row whose verdict may read the import is marked "not checked"
   * (`Diagnostic.unconfirmedBy`), with its runner's new check named as running;
   * it stays a blocker until an answer retires it. A language server's row is
   * marked in a mixed record too, as a record of nothing else is demoted
   * (`sweepInlineBlockerFreshness`). A row of an auxiliary server, or one with
   * no known runner, reads its own file and keeps its verdict.
   *
   * `checkedAtMs` is absent when no check was started, so the next turn end
   * asks again.
   */
  markImportsChanged(filePath, check) {
    const existing = this._pendingInlineBlockers.get(filePath);
    if (!existing?.diagnostics)
      return;
    this._pendingInlineBlockers.set(filePath, {
      ...existing,
      ...check.checkedAtMs !== void 0 && {
        importsCheckedAtMs: check.checkedAtMs
      },
      diagnostics: existing.diagnostics.map((d) => {
        const source = importReaderOf(d);
        if (source === void 0)
          return d;
        const { recheckRunning: _earlier, ...row } = d;
        return {
          ...row,
          unconfirmedBy: source.serverId ?? source.runnerId,
          ...source.serverId === void 0 && check.running.has(source.runnerId) && {
            recheckRunning: true
          }
        };
      })
    });
  }
  /**
   * #6560: `runnerId`'s check of the file ended with no verdict. Its rows stay
   * blockers and stay "not checked"; the check is no longer running.
   */
  endRecheckWithoutVerdict(filePath, runnerId) {
    const existing = this._pendingInlineBlockers.get(filePath);
    if (!existing?.diagnostics?.some((d) => d.recheckRunning && ownsRow({ runnerId }, d)))
      return;
    this._pendingInlineBlockers.set(filePath, {
      ...existing,
      diagnostics: existing.diagnostics.map((d) => {
        if (!ownsRow({ runnerId }, d))
          return d;
        const { recheckRunning: _ended, ...row } = d;
        return row;
      })
    });
  }
  /**
   * #3218 criterion 2: remember one file whose blocker a clean verdict just
   * retired, for the turn-end "Resolved" line. Called from the two retire
   * seams (`clearInlineBlockers` and `retireInlineBlockerOnConfirmedClean`)
   * with the record that was removed and the retiring write's order, so the
   * composer never has to re-derive the count from rendered text. Bounded at
   * `MAX_RESOLVED_BLOCKER_FILES`; the overflow is counted for the "… and N
   * more" tail.
   */
  noteResolvedBlockerFile(record, retiringWriteOrder, confirmedClean) {
    if (!this._resolvedBlockerFilesThisTurn.has(record.filePath) && this._resolvedBlockerFilesThisTurn.size >= MAX_RESOLVED_BLOCKER_FILES) {
      this._resolvedBlockerFilesDropped += 1;
      return;
    }
    this._resolvedBlockerFilesThisTurn.set(record.filePath, {
      filePath: record.filePath,
      blockerCount: record.diagnostics?.length ?? record.lines?.length ?? 1,
      // A write order token carries its turn above the write index
      // (`writeOrderToken`); the line names only the write.
      writeIndex: confirmedClean || retiringWriteOrder === void 0 ? void 0 : retiringWriteOrder % 2 ** 32,
      confirmedClean,
      turnIndex: this.ctx.turnIndex(),
      ...record.session === void 0 ? {} : { session: record.session }
    });
  }
  /**
   * Clear a file's verdict after a clean dispatch. Returns false when a newer
   * dispatch of the same file already recorded or cleared it (#3507), or when
   * `analysis` ran without authorship over the very bytes the record is about
   * (#4137 round 3). Such a run withholds the blocker channel (#3226), so its
   * clean result is no evidence against an authored verdict on the same bytes;
   * before this, an opaque recovery of bytes the agent authored cleared the
   * record whenever the already-analysed latch was gone (a concurrent
   * session's turn start, the session's own next turn), and turn end then
   * reported a false "Resolved". The refusal consumes no write order and is
   * counted as `blocker-clear-refused` per file key. A record with no
   * `recordedHash` (#2982: the file was unreadable or over the baseline cap at
   * record time) cannot be matched and is cleared as before.
   *
   * #4484: a blocker is pending until a fresh observation no longer holds it,
   * so a run whose own observation still holds `analysis.blocking` blockers
   * never clears the record, whatever its authorship or its delta said; it
   * is refused and counted the same way. #5998: that observation is also a
   * fresh read of the file that finds it blocked, so it re-arms the record at
   * what it observed (`rearmOnReobservation`): its rows and the bytes it read
   * become the record's, and every judge reads the record as current.
   */
  clearInlineBlockers(filePath, writeIndex, orderTurn = this.ctx.orderTurn(), analysis) {
    const existing = this._pendingInlineBlockers.get(filePath);
    if (existing && (analysis?.blocking ?? 0) > 0) {
      incrementDegradationCount({
        kind: "blocker-clear-refused",
        subject: normalizeMapKey(filePath),
        reason: "the clearing run still observed a blocker on the file; the record stays until an observation holds none (#4484)"
      });
      const rearmed = rearmOnReobservation(existing, {
        rows: analysis?.observed ?? [],
        readAtMs: analysis?.readAtMs,
        size: analysis?.size,
        sha256: analysis?.sha256,
        anchor: analysis?.anchor
      }, this.ctx.projectRoot());
      if (rearmed)
        this._pendingInlineBlockers.set(filePath, rearmed);
      return false;
    }
    if (existing && analysis && (!analysis.authored || existing.moved && !raisersAnswered(existing, analysis.answered)) && analysis.sha256 !== void 0 && existing.recordedHash === analysis.sha256) {
      incrementDegradationCount({
        kind: "blocker-clear-refused",
        subject: normalizeMapKey(filePath),
        reason: analysis.authored ? "an analysis read the bytes of a renamed file without an answer from the runners that raised its blocker; it does not retire the record (#6541)" : "an analysis without authorship read the bytes an authored verdict is about; its clean result does not retire the record (#4137)"
      });
      return false;
    }
    if (!this._inlineBlockerWriteOrder.shouldWrite(normalizeMapKey(filePath), writeOrderToken(orderTurn, writeIndex)))
      return false;
    if (existing) {
      this.noteResolvedBlockerFile(existing, writeOrderToken(orderTurn, writeIndex), false);
    }
    this._pendingInlineBlockers.delete(filePath);
    return true;
  }
  /**
   * #1631: demote a cached blocker to stale without dropping it (#1419
   * demote-not-drop). Called by the turn-boundary freshness sweep when the
   * file or one of its forward imports drifted on disk after the verdict.
   * Idempotent: re-marking an already-stale entry (for ANY reason) is a
   * no-op — a `"past-eof"` demotion already took this record out of the
   * authoritative channel, and `sweepInlineBlockerFreshness` re-checks next
   * turn once that heals. Returns true only when this call transitioned the
   * entry to stale, so a caller can log the demotion exactly once.
   */
  markInlineBlockerStale(filePath, reason = "dependency-drift") {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing || existing.stale)
      return false;
    this._pendingInlineBlockers.set(key, {
      ...existing,
      stale: true,
      staleReason: reason
    });
    return true;
  }
  /**
   * #6541: an import of the file resolves to `gone`, an absolute path that was
   * deleted, so its verdict needs a new check. The dependency-drift demotion,
   * plus the path the commit gate checks and quotes; it also covers a record
   * another gate demoted already. Only a resolved import may be passed: the
   * gate releases on it.
   */
  markImportGone(filePath, gone) {
    const existing = this._pendingInlineBlockers.get(filePath);
    if (!existing || existing.goneImport === gone)
      return false;
    this._pendingInlineBlockers.set(filePath, {
      ...existing,
      stale: true,
      staleReason: "dependency-drift",
      goneImport: gone
    });
    return true;
  }
  /**
   * #6541: a renamed file keeps its finding. `movedTo` names the files that now
   * hold the bytes the record is about, asked once per record whose own file
   * is gone; without a name the record drops as a deleted file's does. A
   * destination that has a record keeps its findings too. The
   * next check of the new path settles the record as it settles any other.
   */
  carryMovedBlockers(movedTo) {
    for (const [from, blocked] of this._pendingInlineBlockers.entries()) {
      if (statFindingPath(from).state !== "missing")
        continue;
      const fromKey = normalizeMapKey(from);
      for (const to of movedTo(blocked)) {
        const held = this._pendingInlineBlockers.get(to);
        this._pendingInlineBlockers.set(to, {
          ...blocked,
          filePath: to,
          moved: true,
          ...blocked.diagnostics && {
            diagnostics: blocked.diagnostics.map((d) => d.filePath && normalizeMapKey(d.filePath) === fromKey ? { ...d, filePath: to } : d)
          }
        });
        if (held)
          this.keepHeldFindings(to, held);
      }
    }
  }
  /**
   * #6541: add the findings `to` held before a moved record was carried onto
   * it. The result is a live record of the bytes now there, held until every
   * runner that raised either set answers. A record with text only keeps the
   * text of both, and no runner's answer covers it.
   */
  keepHeldFindings(to, held) {
    const carried = this._pendingInlineBlockers.get(to);
    if (!carried)
      return;
    const { staleReason: _staleReason, analysisAnchor: _analysisAnchor, diagnostics, ...rest } = carried;
    const live = {
      ...rest,
      stale: false,
      goneImport: void 0,
      policySuppressed: false
    };
    if (!diagnostics || !held.diagnostics) {
      this._pendingInlineBlockers.set(to, {
        ...live,
        summary: [held.summary, carried.summary].join("\n"),
        sources: [
          .../* @__PURE__ */ new Set([
            ...held.sources ?? ["unknown"],
            ...carried.sources ?? ["unknown"]
          ])
        ]
      });
      return;
    }
    this._pendingInlineBlockers.set(to, { ...live, diagnostics });
    const older = held.recordedHash !== carried.recordedHash;
    this.recordDeferredInlineBlockers(to, held.diagnostics.map((d) => older ? { ...d, positionStale: true } : d), { recordedAtMs: Date.now() });
  }
  /**
   * #1641: re-derive the past-EOF demotion for one inline-blocker record.
   * Unlike {@link markInlineBlockerStale} (a one-way latch for the
   * dependency-drift gate), this RE-ARMS: called every turn end with the
   * gate's freshly-computed verdict, it can both demote (rising edge) and
   * heal (falling edge — a transient shrink-then-restore of the file). Never
   * touches a record a sibling gate demoted (`staleReason !== "past-eof"`
   * while `stale`) — composing with #1631's dependency-drift gate means each
   * gate only heals its own demotions. Returns true only on an actual
   * transition, so the caller logs/resyncs exactly once per edge.
   */
  setInlineBlockerPastEofStale(filePath, isPastEof) {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing)
      return false;
    if (existing.stale && existing.staleReason !== "past-eof")
      return false;
    const currentlyPastEof = !!existing.stale && existing.staleReason === "past-eof";
    if (currentlyPastEof === isPastEof)
      return false;
    this._pendingInlineBlockers.set(key, {
      ...existing,
      stale: isPastEof,
      staleReason: isPastEof ? "past-eof" : void 0
    });
    return true;
  }
  /**
   * #2982: re-derive the self-drift demotion for one inline-blocker record.
   *
   * Modelled on {@link setInlineBlockerPastEofStale}, not on
   * {@link markInlineBlockerStale}: it RE-ARMS rather than latching, so a
   * file whose bytes drift and then come back (a checkout, a revert, an
   * editor writing the original content) un-demotes on the next sweep
   * instead of staying demoted for the session. That re-arm covers a file whose
   * bytes COME BACK; it does not cover an agent rewrite that never returns to
   * them, which is why this axis carries its own delivery cap
   * (`SELF_DRIFT_MAX_DELIVERIES`, #4990) — a record that heals before the cap
   * un-demotes and is never retired, so the security-provenance concern
   * (#2982 review) still holds.
   *
   * Composes with the sibling gates the same way they compose with each
   * other: it never touches a record another gate demoted, and never heals a
   * demotion it did not make. Returns true only on an actual transition, so
   * the caller counts exactly one edge.
   */
  setInlineBlockerSelfDriftStale(filePath, isSelfDrift) {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing)
      return false;
    if (existing.stale && existing.staleReason !== "self-drift")
      return false;
    const currentlySelfDrift = !!existing.stale && existing.staleReason === "self-drift";
    if (currentlySelfDrift === isSelfDrift)
      return false;
    const { staleReason: _cleared, staleDeliveryCount: _clearedCount, ...rest } = existing;
    this._pendingInlineBlockers.set(key, {
      ...rest,
      stale: isSelfDrift,
      ...isSelfDrift ? { staleReason: "self-drift" } : {}
    });
    return true;
  }
  /**
   * #1944: retire a past-EOF demotion after its ONE degraded delivery.
   *
   * The past-EOF gate demotes and re-arms, but nothing ever retired the
   * record, so a blocker whose file shrank past the cited lines re-served on
   * every turn end for the rest of the session — measured live at 80+
   * minutes on session 01a0234c. The re-serve is unbounded, not the six
   * turns the first evidence window suggested.
   *
   * It is unbounded because the record cannot resolve itself. The two
   * clearing events (`clearInlineBlockers` on a later dispatch of the same
   * path, `retireInlineBlockerOnConfirmedClean` on a fresh clean verdict)
   * both need the file to be looked at again, and the agent has no reason to
   * look: the coordinates it was handed do not exist. "Re-run to confirm" is
   * an instruction this record makes impossible to follow.
   *
   * So the delivery surface retires it after serving it once, degraded. That
   * is a DROP, which #1419's demote-not-drop rule normally forbids; the
   * exception is narrow and stated here. The finding was already delivered
   * this turn with its dead coordinates annotated, and what remains is a
   * message pinned to a line the file does not have. `deadLines` is required
   * and must be non-empty, so a record stale for any OTHER reason, or
   * past-EOF with no identified dead line, still stands.
   *
   * @returns true when an entry was retired — the caller records it, so the
   * suppression is never silent (#1432 Gap 1).
   */
  retireDemotedPastEofBlocker(filePath, deadLines) {
    const key = this.pastEofRetireKey(filePath, deadLines);
    if (key === void 0)
      return false;
    this._pendingInlineBlockers.delete(key);
    return true;
  }
  /**
   * #3813: the retire rule of {@link retireDemotedPastEofBlocker}, without
   * the delete. The turn-end composer asks it at render time (to word the
   * retirement note) and only retires once the cap has let the delivery
   * through; the rule stays here, in one place.
   */
  wouldRetireDemotedPastEofBlocker(filePath, deadLines) {
    return this.pastEofRetireKey(filePath, deadLines) !== void 0;
  }
  /** The store key of the record the past-EOF retire rule admits, if any. */
  pastEofRetireKey(filePath, deadLines) {
    if (deadLines.length === 0)
      return void 0;
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing)
      return void 0;
    if (!existing.stale)
      return void 0;
    return (existing.staleReason ?? "past-eof") === "past-eof" ? key : void 0;
  }
  /**
   * #1950 fix-round F1: read the current delivery count WITHOUT committing
   * an increment. `runtime-turn.ts` needs the count a delivery would reach
   * BEFORE it knows whether that delivery will actually reach the agent —
   * the turn-end signature dedupe (`turn-end-findings-last`) can suppress a
   * turn whose rendered content is identical to the last one, and a
   * suppressed turn must not advance the counter (the agent never saw it).
   * The caller peeks, renders the tentative body, and only calls
   * {@link incrementInlineBlockerStaleDelivery} once it knows the turn's
   * content is NOT being suppressed.
   */
  peekInlineBlockerStaleDeliveryCount(filePath) {
    const key = filePath;
    return this._pendingInlineBlockers.get(key)?.staleDeliveryCount ?? 0;
  }
  /**
   * #1950: commit one more turn end that re-served this record while
   * `stale`. The caller (`runtime-turn.ts`) only calls this for a
   * `"dependency-drift"` or `"self-drift"` demotion — a `"past-eof"`
   * demotion retires after its own single delivery (#1944,
   * `retireDemotedPastEofBlocker`) and never accumulates a count — and only
   * AFTER confirming the turn's content will not be suppressed by the
   * signature dedupe (see {@link peekInlineBlockerStaleDeliveryCount}), or
   * (#6623) for a turn with other `writtenFiles` than the last one counted,
   * when the transcript still shows the note, so this never counts plain
   * turn-end loop iterations. Returns the new count, or 0 when there is no entry to count
   * against (already retired, or never recorded).
   */
  incrementInlineBlockerStaleDelivery(filePath, writtenFiles = "") {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing)
      return 0;
    const next = (existing.staleDeliveryCount ?? 0) + 1;
    this._pendingInlineBlockers.set(key, {
      ...existing,
      staleDeliveryCount: next,
      staleCountedFiles: writtenFiles
    });
    return next;
  }
  /**
   * #1950/#4990: retire a drift demotion once it has been delivered its axis's
   * cap with no re-run confirming or clearing it.
   * `"dependency-drift"` retires at `DEPENDENCY_DRIFT_MAX_DELIVERIES` and
   * `"self-drift"` at `SELF_DRIFT_MAX_DELIVERIES` (both decided by the caller,
   * `runtime-turn.ts`, which also owns the count). Unlike
   * {@link retireDemotedPastEofBlocker}, the record is NOT provably
   * unrecoverable — its coordinates are still in bounds, and a fresh dispatch
   * of the file could still confirm or clear it. This is a bounded-noise cap,
   * not a "this can never resolve" verdict, and the caller's ledger reason must
   * say so (`demoted-finding-retired`'s "capped, re-run can still confirm" vs.
   * past-EOF's "retired, unrecoverable").
   *
   * Only ever touches the named axis's OWN demotion: a record demoted by a
   * sibling gate on the same file is that gate's record to retire, not this
   * one's.
   *
   * @returns true when an entry was retired — the caller records it, so the
   * suppression is never silent (#1432 Gap 1).
   */
  retireDemotedDriftBlocker(filePath, reason) {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing)
      return false;
    if (!existing.stale)
      return false;
    if (existing.staleReason !== reason)
      return false;
    this._pendingInlineBlockers.delete(key);
    return true;
  }
  /**
   * Retire a file's inline blocker because a FRESH, content-bound diagnostic
   * verdict proved it gone (#1561).
   *
   * The map was invalidated by exactly two events: a later dispatch of the
   * SAME path returning no blockers, and that path ceasing to exist (#1245).
   * Neither covers the common case that produced #1561 — a blocker on file F
   * whose cause lives in file G. Fixing G re-dispatches G, not F, so F's
   * verdict was never re-taken and "Unresolved from this turn" was re-injected
   * for the rest of the session. In the live case the agent then ran
   * `lsp_diagnostics` on F, pi-lens answered "confirmed clean", and the
   * blocker was STILL re-served on the next three turn ends: #571 wired that
   * tool's confirmed result into the widget footer and stopped there.
   *
   * This is the seam #1198 invariant 4 left undecided, decided: an affirmative
   * clean from the authoritative current view retires the stale verdict.
   *
   * Ordering (#1198 invariants 1-2). Both stores draw from the same
   * `nextWriteIndex()` counter, ordered turn first (#3540: the counter
   * restarts at every turn), so when both sides are stamped the retire
   * requires the clean verdict to be strictly NEWER. A slow old clean that
   * settles after a fresh dispatch found real blockers must not erase them.
   * When either side is unstamped the two cannot be ordered at all; the fresh
   * confirmed verdict wins, because it is the only one of the two backed by an
   * actual observation of current content. Only production's single record site
   * is stamped, so in practice the unstamped branch is legacy callers/tests.
   *
   * COVERAGE (#1561 F1). A blocker is retired only by a verdict that can speak
   * for the tools that raised it. Inline blockers come from the whole dispatch,
   * not just the language server: `dispatcher.ts` collects every
   * `semantic === "blocking"` diagnostic across all runners, so eslint,
   * biome-check, actionlint, elixir/gleam-check and ast-grep security rules all
   * land in this map. A language-server check knows nothing about any of them,
   * so the coverage test is per ROW (#4990 gap 1): the diagnostics whose source
   * the verdict covered leave the record, the rest stay, and a record with no
   * structured rows fails CLOSED and is never retired, because "we don't know
   * what raised this" must not resolve to "an LSP check can clear it".
   *
   * Before #4990 the test was all-or-nothing on `record.sources`, so a record
   * with `["lsp", "oxlint"]` outlived a confirmed-clean typescript verdict
   * forever: one server cannot speak for the oxlint row, and the oxlint row was
   * never re-dispatched either. Per-source row retirement is the same filter
   * the record's own builder already applies (`inlineBlockerSources`), so a
   * partly-covered record narrows to what the verdict did not speak for and
   * keeps gating only on those rows.
   *
   * @returns true when the record was retired OR narrowed (at least one source
   * row left it). The caller records either, so a drop is never silent
   * (#1432 Gap 1).
   */
  retireInlineBlockerOnConfirmedClean(filePath, confirmedAtWriteOrder, coveredSources) {
    const key = filePath;
    const existing = this._pendingInlineBlockers.get(key);
    if (!existing)
      return false;
    if (existing.writeOrder !== void 0 && confirmedAtWriteOrder !== void 0 && confirmedAtWriteOrder <= existing.writeOrder) {
      return false;
    }
    if (!existing.sources || existing.sources.length === 0)
      return false;
    const covered = new Set(coveredSources ?? []);
    if (existing.sources.every((source) => covered.has(source))) {
      this.noteResolvedBlockerFile(existing, void 0, true);
      this._pendingInlineBlockers.delete(key);
      return true;
    }
    const diagnostics = existing.diagnostics;
    if (!diagnostics || diagnostics.length === 0)
      return false;
    const kept = diagnostics.filter((diagnostic) => !covered.has(inlineBlockerSourceOf(diagnostic)));
    if (kept.length === diagnostics.length)
      return false;
    if (kept.length === 0) {
      this.noteResolvedBlockerFile(existing, void 0, true);
      this._pendingInlineBlockers.delete(key);
      return true;
    }
    this._pendingInlineBlockers.set(key, narrowedRecord(existing, kept, this.ctx.projectRoot()));
    return true;
  }
  /**
   * #5020: retire the rows of other files' records that cite a file a fresh
   * observation has settled. A chart-wide runner (helm-lint, helm-render) or an
   * import-following one (mypy, phpstan) reports a blocking row against a file
   * it did not dispatch for, so the row lands in the WRITTEN file's record
   * (#1641). That record is re-taken only by a dispatch of the written file,
   * which the agent has no reason to make once the cited file is fixed or gone:
   * `clearInlineBlockers` never ran for it, and the commit gate stayed shut with
   * nothing left to fix.
   *
   * The row is another file's claim, so the cited file's own state retires it
   * (`why`), and only two states do. `"cited-file-clean"`: the cited file was
   * dispatched and the runner that raised the row answered with no blocker of
   * its own on it (the caller proves that; `shouldRetire` is its verdict per
   * row). `"cited-file-missing"`: the cited file no longer exists, which the
   * #1245 reconcile already decides for a record's OWN file. Everything else
   * stays, rows with no structured diagnostics included (fail closed), and so
   * does a row that cites no file (`isCrossFileBlocker` is total).
   *
   * A clean verdict retires only a record it is strictly newer than
   * (`confirmedAtWriteOrder`, turn first), as `retireInlineBlockerOnConfirmedClean`
   * orders its own: a slow old clean must not erase a newer observation.
   *
   * `of` limits the retire to one session's records, the partition
   * `getInlineBlockersSnapshot` reads. Omitted, every session's record is
   * judged.
   *
   * @returns one entry per record that lost rows, with the session that owns
   * it, so the caller can bring the commit gate (the latch and the persisted
   * record) back in line. Counted once per file in the degradation ledger.
   */
  retireForeignRows(why, shouldRetire, confirmedAtWriteOrder, of) {
    const changed = [];
    for (const existing of this.getInlineBlockersSnapshot(of)) {
      const key = existing.filePath;
      if (confirmedAtWriteOrder !== void 0 && existing.writeOrder !== void 0 && confirmedAtWriteOrder <= existing.writeOrder)
        continue;
      const diagnostics = existing.diagnostics;
      if (!diagnostics)
        continue;
      const retired = [];
      const kept = [];
      for (const row of diagnostics) {
        (isCrossFileBlocker(row, existing.filePath) && shouldRetire(row) ? retired : kept).push(row);
      }
      if (retired.length === 0)
        continue;
      this.ctx.retireWidgetCitedRows(existing.filePath, retired);
      changed.push({
        filePath: existing.filePath,
        owner: existing.session ?? this.ctx.turnSession(void 0)
      });
      incrementDegradationCount({
        kind: "cross-file-row-retired",
        subject: normalizeMapKey(existing.filePath),
        reason: why === "cited-file-clean" ? "a row naming another file left the record: that file was dispatched and its runner reported nothing on it (#5020)" : "a row naming another file left the record: that file no longer exists (#5020)"
      });
      if (kept.length === 0) {
        if (why === "cited-file-clean")
          this.noteResolvedBlockerFile(existing, void 0, true);
        this._pendingInlineBlockers.delete(key);
      } else {
        this._pendingInlineBlockers.set(key, narrowedRecord(existing, kept, this.ctx.projectRoot()));
      }
    }
    return changed;
  }
  /**
   * #5020: the rows whose cited file is gone, for the two reads the commit gate
   * depends on (the turn end and the gate's own evaluation). Only an ABSOLUTE
   * cite is judged: a relative one is relative to whatever the runner ran in,
   * which the record does not keep, so a row that cannot be placed stays
   * (fail closed) rather than being resolved against a guess.
   *
   * Both reads persist what they retire into the caller's own cwd cache, and
   * each caller retires only its OWN session's records (`of`, required): the
   * acting session's own records, whose cache is the coordinator root's cache
   * or the session cwd's, whichever wrote them. A sweep by another session at
   * another cwd would write the wrong project's cache and leave the owner's
   * record refusing its next commit (PR #5033 round 3, F1 and item 4).
   * Another session's dead cite is that session's own turn end or commit gate
   * to retire.
   */
  retireForeignRowsOfMissingFiles(of) {
    return this.retireForeignRows("cited-file-missing", (row) => path3.isAbsolute(row.filePath) && !fs3.existsSync(row.filePath), void 0, of);
  }
  /**
   * #5932: retire `of`'s records whose own file changed on disk after the read
   * the record's binding names (`outsideChangeOf`). Such a record is no longer
   * evidence of a live blocker, and the file reads as not checked, never as
   * clean. Bytes a read found blocked are no change (a revert, a touch): the
   * blocker holds. A record pi-lens cannot judge stays a blocker with one
   * record per file per session. A deleted file is the snapshot's reconcile.
   *
   * #5999 D1 (replaces the gate-first retire of #5948 F2): for the commit
   * gate (`gate`), a changed record in the committed tree that the gate
   * counts is first kept and named in `refused`, so the gate refuses once and
   * asks for a re-check. A run that reads the file in between re-arms the
   * record if the blocker is still there (`rearmOnReobservation`) or clears it
   * if not; the next gate that still finds the file changed and unread
   * retires it. A record outside the committed tree is left to its own
   * tree's gate or the session read, so no other commit spends its refusal;
   * a record the disposition policy suppresses whole held no commit, so it
   * retires at once.
   *
   * pi-lens's own write is no outside change (#5998): each writer moves the
   * binding over it (`followOwnWrite`), and until that writer has ended its
   * file's record stays (`holdOwnWrite`).
   *
   * The session read and the commit gate call this before they read the
   * store, each for its own session, as `retireForeignRowsOfMissingFiles`.
   *
   * #6541: a record whose import was deleted (`goneImport`) takes the same two
   * steps at the gate, while the import is still missing: once it is back the
   * verdict is about this project again. The session read leaves it: it shows
   * as stale there.
   *
   * @returns the retired records, with their owners, so the caller can bring
   * the persisted record back in line, and the files refused this time.
   */
  retireInlineBlockersChangedOnDisk(of) {
    const retired = [];
    const refused = [];
    for (const existing of this.getInlineBlockersSnapshot(of)) {
      if (this._ownWritesRunning.has(existing.filePath))
        continue;
      const inScope = of.gate?.inScope;
      if (inScope && !inScope(existing.filePath))
        continue;
      const change = outsideChangeOf(existing);
      const goneImport = change !== "changed" && of.gate && existing.goneImport !== void 0 && statFindingPath(existing.goneImport).state === "missing" ? existing.goneImport : void 0;
      if (change !== "changed" && goneImport === void 0)
        continue;
      if (of.gate && !existing.policySuppressed && existing.outsideChangeRefused !== true) {
        this._pendingInlineBlockers.set(existing.filePath, {
          ...existing,
          outsideChangeRefused: true
        });
        refused.push({ filePath: existing.filePath, goneImport });
        continue;
      }
      this._pendingInlineBlockers.delete(existing.filePath);
      retired.push({
        filePath: existing.filePath,
        owner: existing.session ?? this.ctx.turnSession(void 0)
      });
      recordDegradationOnce({
        kind: "inline-blocker-file-changed",
        subject: normalizeMapKey(existing.filePath),
        reason: goneImport === void 0 ? "the file changed on disk after the verdict read it, so its recorded blocker no longer holds the all-clear or the commit gate (#5932)" : "a file it imported was deleted after the verdict, so its recorded blocker no longer holds the commit gate (#6541)"
      });
    }
    return { retired, refused };
  }
  /**
   * #5998: one of pi-lens's own writers starts on the file. The returned
   * release runs once, when it has ended.
   */
  holdOwnWrite(filePath) {
    const running = this._ownWritesRunning;
    running.set(filePath, (running.get(filePath) ?? 0) + 1);
    return () => {
      const left = (running.get(filePath) ?? 1) - 1;
      if (left > 0)
        running.set(filePath, left);
      else
        running.delete(filePath);
    };
  }
  /**
   * #5998: pi-lens's own writer (a formatter, an autofix) replaced the bytes
   * with hash `beforeSha256` by `after`. No check ran, so nothing was fixed:
   * the record's binding, when it was those bytes, moves to the new ones, and
   * the record stays a blocker for the gate, the turn end and the session
   * read. A binding that was not those bytes does not move: somebody else had
   * changed the file first, and their change keeps its own rule.
   *
   * `rewrite` places the record's rows in the new bytes and says whether the
   * disposition policy still suppresses them all there; it runs only when the
   * verdict's own baseline moves. Returns whether that one did, so the caller
   * moves the anchor with it.
   */
  followOwnWrite(filePath, beforeSha256, after, rewrite) {
    const existing = this._pendingInlineBlockers.get(filePath);
    if (!existing || after.sha256 === beforeSha256)
      return false;
    if (existing.recordedHash !== beforeSha256)
      return false;
    const { diagnostics, policySuppressed } = rewrite({
      diagnostics: existing.diagnostics ?? [],
      policySuppressed: existing.policySuppressed === true
    });
    this._pendingInlineBlockers.set(filePath, {
      // A record that holds text only has no row to place.
      ...existing.diagnostics ? narrowedRecord(existing, diagnostics, this.ctx.projectRoot()) : existing,
      recordedSize: after.size,
      recordedHash: after.sha256,
      rewrittenAtMs: Date.now(),
      policySuppressed
    });
    return true;
  }
  /**
   * #3218 criterion 2: a retirement no turn_end has delivered yet. The
   * read-only turn_end path uses it to fall through to the composer instead of
   * returning early, so a `lens_diagnostics` confirmation reaches the agent.
   */
  hasResolvedBlockerFiles() {
    return this._resolvedBlockerFilesThisTurn.size > 0;
  }
  /**
   * #3218 criterion 2: hand the turn-end composer the retired files it can
   * deliver, and remove exactly those, so a retire is delivered once. An entry
   * `holdBack` names STAYS for the next turn_end: the composer holds back a
   * file its own message still lists as unresolved (a retire that landed after
   * the blockers were snapshotted), because one message must never say both,
   * and a line that would not fit the message cap (called in list order).
   * The "… and N more" overflow count rides with a batch that lists files and
   * is otherwise kept, so a bare tail is never delivered.
   *
   * #4921: `of` names the consuming turn session; another session's note
   * stays for that session's turn end, unseen by `holdBack`.
   */
  consumeResolvedBlockerFiles(holdBack, of) {
    const files2 = [];
    const held = [];
    for (const entry of this._resolvedBlockerFilesThisTurn.values()) {
      if (of && !this.ownedBy(entry, of.sessionId))
        held.push(entry);
      else
        (holdBack(entry) ? held : files2).push(entry);
    }
    this._resolvedBlockerFilesThisTurn.clear();
    for (const entry of held) {
      this._resolvedBlockerFilesThisTurn.set(entry.filePath, entry);
    }
    if (files2.length === 0)
      return { files: files2, dropped: 0 };
    const dropped = this._resolvedBlockerFilesDropped;
    this._resolvedBlockerFilesDropped = 0;
    return { files: files2, dropped };
  }
  reconcileInlineBlockers() {
    const survivors = [];
    for (const [displayPath, value] of this._pendingInlineBlockers.entries()) {
      const facts = statFindingPath(displayPath);
      if (facts.state === "missing")
        continue;
      if (facts.state === "unknown")
        recordBlockerFreshnessUnknown(displayPath);
      survivors.push([displayPath, value]);
    }
    if (survivors.length !== this._pendingInlineBlockers.size) {
      this._pendingInlineBlockers.clear();
      for (const [displayPath, value] of survivors) {
        this._pendingInlineBlockers.set(displayPath, value);
      }
    }
  }
  /**
   * Stale-entry reconcile (#1245): a blocker recorded for a file that has
   * since been deleted can never be cleared — `clearInlineBlockers` fires
   * only on a LATER dispatch of the same path, which a deleted file never
   * gets. Every read of the blocker map (turn_end injection, git-guard
   * size/summary, `syncGitGuardRecord`) therefore drops entries whose file no
   * longer exists on disk: a blocker for a deleted file is stale by
   * definition (the agent cannot fix it), so it must not re-surface every
   * turn or gate a commit. The map is tiny (per-turn blockers) and reads are
   * bounded (once per turn_end / tool_result), so the probe cost is
   * negligible.
   *
   * #4921: `of` names a turn session, and the snapshot holds only that
   * session's records: what its turn end may deliver, sweep or re-judge.
   * Omitted, every record: the commit gate's view, which answers for the
   * tree whichever session wrote the blocker.
   */
  getInlineBlockersSnapshot(of) {
    this.reconcileInlineBlockers();
    const records = [...this._pendingInlineBlockers.values()];
    return of ? records.filter((entry) => this.ownedBy(entry, of.sessionId)) : records;
  }
  consumeInlineBlockers() {
    const entries = this.getInlineBlockersSnapshot();
    this._pendingInlineBlockers.clear();
    return entries;
  }
};

// dist/clients/diagnostic-dispositions.js
import * as fs4 from "node:fs";
import * as path5 from "node:path";

// dist/clients/disposition-logger.js
import * as path4 from "node:path";
var DISPOSITION_LOG_DIR = getGlobalPiLensLogDir();
var DISPOSITION_LOG_FILE = path4.join(DISPOSITION_LOG_DIR, "dispositions.log");
var DISPOSITION_LOG_BACKUP_FILE = path4.join(DISPOSITION_LOG_DIR, "dispositions.log.1");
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
  return path5.join(getProjectDataDir(cwd), "cache", "diagnostic-dispositions.json");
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
      mode: -1,
      size: -1,
      state: empty,
      fault: fault2
    };
    return empty;
  }
  if (stateCache && stateCache.path === p && !stateCache.missing && stateCache.mtimeMs === stat2.mtimeMs && stateCache.ctimeMs === stat2.ctimeMs && stateCache.mode === stat2.mode && stateCache.size === stat2.size) {
    return servedFromCache(stateCache, p);
  }
  let fault = null;
  const state = readDurableStore(p, STATE_SHAPE, (err) => {
    fault = { kind: err.fault, cause: err.cause };
  });
  stateCache = {
    path: p,
    missing: false,
    mtimeMs: stat2.mtimeMs,
    ctimeMs: stat2.ctimeMs,
    mode: stat2.mode,
    size: stat2.size,
    state,
    fault
  };
  return state;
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
  const message = candidate.rawMessage ?? candidate.message;
  const spellings = [];
  if (messageIsCutWhenDisplayed(message)) {
    spellings.push(displayedMessage(message));
  }
  if (candidate.semantic !== "blocking")
    return spellings;
  for (const spelling of [message, ...spellings]) {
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
  const matched = matchedDispositions(diagnostics, cwd, filePath, content);
  return matched.size === 0 ? diagnostics : diagnostics.filter((d) => !matched.has(d));
}
function addDispositionMatch(matched, key, anchor, disposition) {
  const known = matched.get(key);
  if (known === void 0) {
    matched.set(key, { anchor, disposition, anchors: [anchor] });
    return;
  }
  if (!known.anchors.includes(anchor))
    known.anchors.push(anchor);
  if (known.disposition === "defer" && disposition !== "defer") {
    known.anchor = anchor;
    known.disposition = disposition;
  }
}
function matchedDispositions(diagnostics, cwd, filePath, content) {
  const matched = /* @__PURE__ */ new Map();
  if (!diagnostics.length)
    return matched;
  const dispositions = readState(cwd).dispositions;
  if (nothingToApply(dispositions, cwd))
    return matched;
  const deferred = deferredAnchorsFor(cwd);
  const aliases = messageAliases(diagnostics);
  for (const d of diagnostics) {
    const isBlocking2 = d.semantic === "blocking";
    const messages = [d.message, ...aliases.get(d) ?? []];
    for (const message of messages) {
      const { strict, weak } = anchorsForDiagnostic(cwd, filePath, message === d.message ? d : { ...d, message }, content);
      if (dispositions?.[strict]?.disposition === "false-positive") {
        addDispositionMatch(matched, d, strict, "false-positive");
      }
      if (!isBlocking2 && dispositions?.[weak]?.disposition === "suppress") {
        addDispositionMatch(matched, d, weak, "suppress");
      }
      if (!isBlocking2 && deferred?.has(weak)) {
        addDispositionMatch(matched, d, weak, "defer");
      }
    }
  }
  return matched;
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

// dist/clients/dispatch/inline-suppressions.js
var SUPPRESS_RE = /(?:\/\/|#)\s*pi-lens-ignore:\s*(.+)/;
var TRAILING_REASON_RE = /(?:\s+--\s+|\s+—\s+|:\s+).+$/u;
function splitInlineSuppressionPayload(payload) {
  const reasonMatch = TRAILING_REASON_RE.exec(payload);
  const trailingReason = reasonMatch?.[0];
  if (reasonMatch === null || trailingReason === void 0) {
    return { ruleList: payload, trailingReason: "" };
  }
  return {
    ruleList: payload.slice(0, reasonMatch.index),
    trailingReason
  };
}
function parseInlineSuppressionRuleIds(payload) {
  const { ruleList } = splitInlineSuppressionPayload(payload);
  return ruleList.split(",").map((rule) => rule.trim()).filter(Boolean);
}
function applyInlineSuppressions(diagnostics, content) {
  if (!content || !diagnostics.length)
    return diagnostics;
  const suppressed = /* @__PURE__ */ new Set();
  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const m2 = SUPPRESS_RE.exec(lines[i]);
    if (!m2)
      continue;
    const payload = m2[1];
    if (payload === void 0)
      continue;
    const rules = parseInlineSuppressionRuleIds(payload);
    const suppressedLine = i + 1;
    const nextLine = i + 2;
    for (const ruleId of rules) {
      for (const key of /* @__PURE__ */ new Set([ruleId, normalizeRuleId(ruleId)])) {
        suppressed.add(`${suppressedLine}:${key}`);
        suppressed.add(`${nextLine}:${key}`);
      }
    }
  }
  if (suppressed.size === 0)
    return diagnostics;
  return diagnostics.filter((d) => {
    const rawId = d.rule ?? d.id ?? "";
    const line = d.line ?? 1;
    if (suppressed.has(`${line}:${rawId}`))
      return false;
    const normId = normalizeRuleId(rawId);
    return normId === rawId || !suppressed.has(`${line}:${normId}`);
  });
}

// dist/clients/dispatch/rule-policy.js
import * as nodePath from "node:path";
function resolveDispatchPolicyConfig(root) {
  return resolvePiLensConfig({
    cwd: root,
    globalDir: getGlobalPiLensDir(),
    globalConfigPath: getPiLensGlobalConfigPath(),
    excludeLegacyProjectDocuments: holdsCanonicalProjectConfig(root)
  });
}
function configOwnerFor(filePath, root) {
  return resolveSessionConfigRoot(nodePath.resolve(root, filePath), root).register ?? root;
}
function resolveDispatchPolicyConfigForFile(filePath, root) {
  return resolveDispatchPolicyConfig(configOwnerFor(filePath, root));
}
function ruleThresholdFromResolution(resolution, ruleId) {
  const rules = resolution.value.rules;
  const threshold = rules?.[ruleId]?.threshold;
  return typeof threshold === "number" && threshold > 0 ? threshold : void 0;
}
function rulePolicyMapFromResolution(resolution, root) {
  const rules = resolution.value.rules;
  const map = rulePolicyMapFromConfig(rules);
  if (!map || !Object.values(map).some((entry) => entry?.ignorePaths)) {
    return map;
  }
  const anchored = anchoredIgnorePaths(resolution.documents, root);
  for (const [key, entry] of Object.entries(map)) {
    if (!entry?.ignorePaths)
      continue;
    const paths = anchored.get(key);
    if (paths && paths.length > 0)
      entry.ignorePaths = paths;
    else
      delete entry.ignorePaths;
  }
  return map;
}
function documentDir(document) {
  return nodePath.dirname(document.file);
}
function ignorePathsDocuments(documents, root) {
  const projectDirs = configSearchDirs(root, void 0, true);
  const gitRoot = projectDirs[projectDirs.length - 1];
  if (gitRoot === void 0)
    return documents;
  const globalDocs = [];
  const aboveDocs = [];
  const insideDocs = [];
  let hasDocAtGitRoot = false;
  for (const document of documents) {
    if (document.location.lspScoped)
      continue;
    if (document.tier === "global") {
      globalDocs.push(document);
      continue;
    }
    const dir = documentDir(document);
    if (pathsEqual(dir, gitRoot)) {
      hasDocAtGitRoot = true;
      insideDocs.push(document);
    } else if (isUnderDir(dir, gitRoot)) {
      insideDocs.push(document);
    } else {
      aboveDocs.push(document);
    }
  }
  if (hasDocAtGitRoot) {
    return [...globalDocs, ...insideDocs];
  }
  const nearestAbove = aboveDocs[aboveDocs.length - 1];
  return nearestAbove === void 0 ? [...globalDocs, ...insideDocs] : [...globalDocs, nearestAbove, ...insideDocs];
}
function anchoredIgnorePaths(documents, root) {
  const byKey = /* @__PURE__ */ new Map();
  for (const document of ignorePathsDocuments(documents, root)) {
    if (document.location.lspScoped)
      continue;
    const rules = resolveOnePiLensConfigDocument(document).value.rules;
    if (!rules || typeof rules !== "object" || Array.isArray(rules))
      continue;
    const baseDir = document.tier === "global" ? root : ignoreBaseDir(document, root);
    for (const [key, rawEntry] of Object.entries(rules)) {
      const ignorePaths = rawEntry?.ignorePaths;
      if (!Array.isArray(ignorePaths))
        continue;
      const patterns = [];
      for (const pattern of ignorePaths) {
        if (typeof pattern === "string")
          patterns.push(pattern);
      }
      const scopes = byKey.get(key) ?? [];
      scopes.push({ baseDir, patterns });
      byKey.set(key, scopes);
    }
  }
  return byKey;
}
function projectRulePolicy(root, known) {
  const ownerByDir = /* @__PURE__ */ new Map();
  const mapByOwner = /* @__PURE__ */ new Map();
  const ownerOf = (filePath) => {
    const dir = nodePath.dirname(nodePath.resolve(root, filePath));
    let owner = ownerByDir.get(dir);
    if (owner === void 0) {
      owner = configOwnerFor(filePath, root);
      ownerByDir.set(dir, owner);
    }
    return owner;
  };
  let unseeded = known;
  return {
    root,
    forFile(filePath) {
      if (unseeded) {
        mapByOwner.set(ownerOf(unseeded.filePath), unseeded.map);
        unseeded = void 0;
      }
      const owner = ownerOf(filePath);
      if (!mapByOwner.has(owner)) {
        mapByOwner.set(owner, rulePolicyMapFromResolution(resolveDispatchPolicyConfig(owner), root));
      }
      return mapByOwner.get(owner);
    }
  };
}
function isProjectRulePolicy(policy) {
  return typeof policy.forFile === "function";
}
function ruleIgnoredForPath(ruleId, filePath, root, policyMap) {
  const normalized = normalizeRuleId(ruleId);
  const scopes = [];
  for (const [configuredId, entry] of Object.entries(policyMap ?? {})) {
    if (normalizeRuleId(configuredId) !== normalized || !entry?.ignorePaths)
      continue;
    const rootLines = [];
    for (const item of entry.ignorePaths) {
      if (typeof item === "string")
        rootLines.push(item);
      else
        scopes.push(item);
    }
    if (rootLines.length > 0)
      scopes.push({ baseDir: root, patterns: rootLines });
  }
  const absolute = nodePath.resolve(root, filePath);
  return scopes.some((scope) => isIgnoredByGitignoreLines(scope.patterns, scope.baseDir, absolute));
}
function evaluateRulePolicy(ruleId, policyMap) {
  if (!policyMap)
    return { dropped: false };
  const raw = ruleId || "";
  const norm = normalizeRuleId(raw);
  if (scanList(policyMap, (e) => e.disable, raw, norm).matched) {
    return { dropped: true };
  }
  const select = scanList(policyMap, (e) => e.select, raw, norm);
  return { dropped: select.sawEntry && !select.matched };
}
function scanList(policyMap, pick, raw, norm) {
  let sawEntry = false;
  for (const entry of Object.values(policyMap)) {
    for (const candidate of (entry && pick(entry)) ?? []) {
      sawEntry = true;
      if (matchesRule(candidate, raw, norm))
        return { matched: true, sawEntry };
    }
  }
  return { matched: false, sawEntry };
}
function matchesRule(entry, raw, normalized) {
  if (entry === raw)
    return true;
  return normalizeRuleId(entry) === normalized;
}
function applyRulePolicy(diagnostics, policy, options) {
  if (!policy)
    return diagnostics;
  const project = isProjectRulePolicy(policy) ? policy : void 0;
  if (!project && !hasOutputFilter(policy))
    return diagnostics;
  const anchored = project ? { ...options, root: project.root } : options;
  return diagnostics.filter((d) => {
    const map = project ? project.forFile(d.filePath ?? options.filePath) : policy;
    return !map || !hasOutputFilter(map) || keptByRulePolicy(d, map, anchored);
  });
}
function hasOutputFilter(policyMap) {
  for (const rawEntry of Object.values(policyMap)) {
    if (!rawEntry || typeof rawEntry !== "object" || Array.isArray(rawEntry)) {
      continue;
    }
    const entry = rawEntry;
    if ((entry.disable?.length ?? 0) > 0 || (entry.select?.length ?? 0) > 0 || (entry.ignorePaths?.length ?? 0) > 0) {
      return true;
    }
  }
  return false;
}
function keptByRulePolicy(d, policyMap, options) {
  const ruleId = d.rule ?? d.code;
  if (!ruleId)
    return true;
  const filePath = d.filePath ?? options.filePath;
  if (filePath && ruleIgnoredForPath(ruleId, filePath, options.root, policyMap))
    return false;
  const { dropped } = evaluateRulePolicy(ruleId, policyMap);
  return !dropped;
}
function rulePolicyMapFromConfig(rules) {
  if (!rules)
    return void 0;
  const members = (list) => Array.isArray(list) ? list.flatMap((member) => {
    const trimmed = typeof member === "string" ? member.trim() : "";
    return trimmed.length > 0 ? [trimmed] : [];
  }) : [];
  let built;
  for (const [key, rawEntry] of Object.entries(rules)) {
    if (!rawEntry || typeof rawEntry !== "object" || Array.isArray(rawEntry)) {
      continue;
    }
    const entry = rawEntry;
    const disable = members(entry.disable);
    const select = members(entry.select);
    const hasIgnorePaths = (entry.ignorePaths?.length ?? 0) > 0;
    if (disable.length === 0 && select.length === 0 && !hasIgnorePaths) {
      continue;
    }
    built ??= {};
    built[key] = {
      ...disable.length > 0 ? { disable } : {},
      ...select.length > 0 ? { select } : {},
      ...hasIgnorePaths ? { ignorePaths: entry.ignorePaths } : {}
    };
  }
  return built;
}

// dist/clients/dispatch/finding-policy.js
function applyFindingPolicy(diagnostics, options) {
  const inlineKept = applyInlineSuppressions(diagnostics, options.content);
  const disposed = filterDisposed(inlineKept, options);
  return {
    kept: applyRulePolicy(disposed, options.policyMap, {
      root: options.cwd,
      filePath: options.filePath
    }),
    inlineKept,
    disposed
  };
}
function applyFindingPolicyByOwner(diagnostics, options) {
  const own = [];
  const byOwner = /* @__PURE__ */ new Map();
  for (const d of diagnostics) {
    const owner = d.filePath;
    if (!owner || owner === options.filePath) {
      own.push(d);
      continue;
    }
    const group = byOwner.get(owner);
    if (group)
      group.push(d);
    else
      byOwner.set(owner, [d]);
  }
  for (const [owner, group] of byOwner) {
    if (!pathsEqual(owner, options.filePath))
      continue;
    own.push(...group);
    byOwner.delete(owner);
  }
  if (byOwner.size === 0)
    return applyFindingPolicy(diagnostics, options);
  const inlineKept = /* @__PURE__ */ new Set();
  const disposed = /* @__PURE__ */ new Set();
  const kept = /* @__PURE__ */ new Set();
  const collect = (result) => {
    for (const d of result.inlineKept)
      inlineKept.add(d);
    for (const d of result.disposed)
      disposed.add(d);
    for (const d of result.kept)
      kept.add(d);
  };
  collect(applyFindingPolicy(own, options));
  for (const [owner, group] of byOwner) {
    const content = trustedCitedOwnerContent(owner, options.cwd, () => readFileContent(owner));
    if (content === void 0) {
      collect({
        kept: applyRulePolicy(group, options.policyMap, {
          root: options.cwd,
          filePath: owner
        }),
        inlineKept: group,
        disposed: group
      });
      continue;
    }
    collect(applyFindingPolicy(group, { ...options, filePath: owner, content }));
  }
  const inOrder = (survivors) => diagnostics.flatMap((d) => survivors.has(d) ? [d] : []);
  return {
    kept: inOrder(kept),
    inlineKept: inOrder(inlineKept),
    disposed: inOrder(disposed)
  };
}
function loadProjectRulePolicy(cwd) {
  return projectRulePolicy(cwd);
}
function filterDisposed(diagnostics, options) {
  const matched = findingDispositions(diagnostics, options);
  return matched.size === 0 ? diagnostics : diagnostics.filter((diagnostic) => !matched.has(diagnostic));
}
function findingDispositions(diagnostics, options) {
  const identities = options.identities;
  if (!identities) {
    return matchedDispositions(diagnostics, options.cwd, options.filePath, options.content);
  }
  const matched = /* @__PURE__ */ new Map();
  if (!diagnostics.length || !hasAnyDispositionMarks(options.cwd)) {
    return matched;
  }
  const expanded = diagnostics.flatMap((diagnostic) => identities(diagnostic).map(({ asBlocker, ...identity }) => ({
    diagnostic,
    candidate: {
      ...identity,
      message: diagnostic.message,
      ...diagnostic.rawMessage !== void 0 && {
        rawMessage: diagnostic.rawMessage
      },
      ...diagnostic.line !== void 0 && { line: diagnostic.line },
      ...asBlocker === true ? { semantic: "blocking" } : diagnostic.semantic !== void 0 && {
        semantic: diagnostic.semantic
      },
      finding: diagnostic
    }
  })));
  const byCandidate = matchedDispositions(expanded.map((entry) => entry.candidate), options.cwd, options.filePath, options.content);
  for (const { diagnostic, candidate } of expanded) {
    const match = byCandidate.get(candidate);
    if (!match)
      continue;
    addDispositionMatch(matched, diagnostic, match.anchor, match.disposition);
    const all = matched.get(diagnostic)?.anchors ?? [];
    for (const anchor of match.anchors) {
      if (!all.includes(anchor))
        all.push(anchor);
    }
  }
  return matched;
}
function renderedDispositionIdentities(diagnostic) {
  if (diagnostic.semantic === "blocking")
    return inlineBlockerIdentities(diagnostic);
  return [
    {
      ...diagnostic.tool !== void 0 && { tool: diagnostic.tool },
      ...diagnostic.rule !== void 0 && { rule: diagnostic.rule }
    }
  ];
}
function probeIdentities(canonical, raw) {
  const rendered = [
    [canonical.tool, canonical.rule]
  ];
  if (raw !== void 0 && (raw.source !== void 0 || raw.code !== void 0)) {
    rendered.push([
      raw.source,
      raw.code === void 0 ? void 0 : String(raw.code)
    ]);
  }
  return expandRenderedIdentities(rendered);
}
function renderedRuleIdentities(diagnostic) {
  return expandRenderedIdentities([[diagnostic.tool, diagnostic.rule]]);
}
function inlineBlockerIdentities(diagnostic) {
  return expandRenderedIdentities([
    [diagnostic.tool, diagnostic.rule],
    [void 0, void 0]
  ]);
}
function applyPushedFindingPolicy(findings, options) {
  const { kept } = applyFindingPolicyByOwner(findings, {
    cwd: options.cwd,
    filePath: options.filePath,
    content: options.content ?? "",
    // The file's own config owner decides, so a nested `.pi-lens.json` applies.
    policyMap: loadProjectRulePolicy(options.cwd),
    identities: renderedRuleIdentities
  });
  return { kept, suppressed: findings.length - kept.length };
}
function applyPushedFindingPolicyByFile(findings, cwd) {
  const byFile = /* @__PURE__ */ new Map();
  for (const finding of findings) {
    const group = byFile.get(finding.filePath);
    if (group)
      group.push(finding);
    else
      byFile.set(finding.filePath, [finding]);
  }
  const kept = [];
  let suppressed = 0;
  for (const [filePath, group] of byFile) {
    const policy = applyPushedFindingPolicy(group, {
      cwd,
      filePath,
      content: readFileContent(filePath)
    });
    kept.push(...policy.kept);
    suppressed += policy.suppressed;
  }
  return { kept, suppressed };
}
function expandRenderedIdentities(rendered) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const [tool, rule] of rendered) {
    for (const candidateTool of [tool, void 0]) {
      const key = `${candidateTool ?? ""}\0${rule ?? ""}`;
      if (seen.has(key))
        continue;
      seen.add(key);
      out.push({
        ...candidateTool !== void 0 && { tool: candidateTool },
        ...rule !== void 0 && { rule }
      });
    }
  }
  return out;
}
function applyLspFindingPolicy(diagnostics, options) {
  if (!diagnostics.length)
    return { kept: diagnostics, inlineKept: diagnostics };
  const content = options.content ?? "";
  const anchored = [];
  for (const diagnostic of diagnostics) {
    if (diagnostic.range?.start?.line !== void 0)
      anchored.push(diagnostic);
  }
  if (!anchored.length)
    return { kept: diagnostics, inlineKept: diagnostics };
  const converted = convertLspDiagnostics(anchored, options.filePath);
  retagAuxiliaryDiagnostics(converted, anchored, content, {
    cwd: options.cwd,
    fileRole: options.fileRole
  });
  const rawByConverted = /* @__PURE__ */ new Map();
  for (const [index, diagnostic] of converted.entries()) {
    const raw = anchored[index];
    if (raw !== void 0)
      rawByConverted.set(diagnostic, raw);
  }
  const { kept, inlineKept } = applyFindingPolicy(converted, {
    cwd: options.cwd,
    filePath: options.filePath,
    content,
    policyMap: options.policyMap,
    identities: (diagnostic) => probeIdentities(diagnostic, rawByConverted.get(diagnostic))
  });
  const survivorsOf = (survivors) => {
    if (survivors.length === converted.length)
      return diagnostics;
    const keptConverted = new Set(survivors);
    const dropped = /* @__PURE__ */ new Set();
    for (const [diagnostic, raw] of rawByConverted) {
      if (!keptConverted.has(diagnostic))
        dropped.add(raw);
    }
    return diagnostics.filter((d) => !dropped.has(d));
  };
  return { kept: survivorsOf(kept), inlineKept: survivorsOf(inlineKept) };
}
function filterFindingsByDisposition(findings, cwd, toDiagnostic) {
  if (findings.length === 0)
    return { kept: findings, suppressed: 0 };
  const candidates = findings.flatMap((finding) => {
    const diagnostic = toDiagnostic(finding);
    return renderedRuleIdentities(diagnostic).map((identity) => ({
      finding,
      candidate: {
        filePath: diagnostic.filePath,
        message: diagnostic.message,
        ...diagnostic.line !== void 0 && { line: diagnostic.line },
        ...diagnostic.semantic !== void 0 && {
          semantic: diagnostic.semantic
        },
        ...identity.tool !== void 0 && { tool: identity.tool },
        ...identity.rule !== void 0 && { rule: identity.rule },
        finding: diagnostic
      }
    }));
  });
  const survivors = new Set(applyDispositionsMultiFile(candidates.map((c) => c.candidate), cwd, (d) => d.filePath));
  const disposed = /* @__PURE__ */ new Set();
  for (const candidate of candidates) {
    if (!survivors.has(candidate.candidate))
      disposed.add(candidate.finding);
  }
  const kept = disposed.size === 0 ? findings : findings.filter((finding) => !disposed.has(finding));
  return { kept, suppressed: findings.length - kept.length };
}

// dist/clients/dispatch/pending-runner-findings.js
var pending = [];
function decisionRunnerFindings(entries) {
  return entries.filter((entry) => entry.deliveryReplay !== true);
}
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
    retryNote: entry.retryNote,
    retryClosed: entry.retryClosed,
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
    await new Promise((resolve5) => {
      const timer = setTimeout(resolve5, maxWaitMs);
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
async function whenRunnersSettle(runs) {
  await Promise.allSettled(pending.flatMap((entry) => runs.some((run) => run.runnerId === entry.runnerId && pathsEqual(run.filePath, entry.filePath)) ? [entry.promise] : []));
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
import * as path6 from "node:path";
function sessionsDir(cwd) {
  return path6.join(getProjectDataDir(cwd), "sessions");
}
function sessionStateFileName(sessionId) {
  return `${sessionId.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 200)}.json`;
}
async function dropStaleFiles(widget, savedAt) {
  const checked = await Promise.all(widget.files.map(async (file) => {
    try {
      const st2 = await fs5.stat(file.filePath);
      return freshnessFromMtime({
        mtimeMs: st2.mtimeMs,
        referenceMs: savedAt,
        toleranceMs: 1
      }).verdict === "fresh" ? file : void 0;
    } catch {
      return void 0;
    }
  }));
  return {
    ...widget,
    files: checked.filter((f2) => f2 !== void 0)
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
      const fileEntries = args.files.map((f2) => {
        const normPath = normalizeFilePath(f2.path);
        const { capped, truncated } = capDiagnostics(f2.diagnostics);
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
function wasPreviouslyReportedDirty(path8) {
  return reportedDirtyPaths.has(normalizeFilePath(path8));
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
var widgetTurn = 0;
function pruneInactiveFileRecords(now = Date.now()) {
  if (files.size <= MAX_INACTIVE_FILE_RECORDS)
    return;
  const victims = [...files.entries()].filter(([, rec]) => now - rec.touchedAt > ACTIVE_FILE_IDLE_MS && !hasLiveDiagnostic(rec)).sort(([, a], [, b2]) => a.touchedAt - b2.touchedAt);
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
function groupDispositions(group, cwd, anchor, content) {
  if (group.some((row) => row.messageFlattened === true)) {
    recordDegradationOnce({
      kind: "widget-disposition-reconcile-fallback",
      subject: anchor,
      reason: "rows restored from an older snapshot keep only the flattened message, so a mark spelled from the first line of a multi-line finding cannot match them until the file is checked again"
    });
  }
  return findingDispositions(group, {
    cwd,
    filePath: anchor,
    content,
    identities: renderedDispositionIdentities
  });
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
      source = readFileSync3(target.filePath, "utf8");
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
  const matched = /* @__PURE__ */ new Map();
  const keep = (found) => {
    for (const [row, match] of found)
      matched.set(row, match);
  };
  for (const [anchor, group] of groups) {
    if (anchor === target.filePath) {
      keep(groupDispositions(group, cwd, anchor, source));
      continue;
    }
    const decision = citedAnchorMarks(anchor, group);
    const anchorContent = decision.marks === "strict" ? decision.content : "";
    keep(groupDispositions(group, cwd, anchor, anchorContent));
  }
  const normalized = current.flatMap((diagnostic) => {
    const anchor = diagnostic.citedFile ?? target.filePath;
    const decision = anchor === target.filePath ? void 0 : citedMarks.get(anchor);
    const refused = decision?.marks === "refused";
    const anchorContent = decision === void 0 ? source : decision.marks === "strict" ? decision.content : "";
    const entry = refused ? void 0 : matched.get(diagnostic);
    if (entry?.disposition === "false-positive" || entry?.disposition === "suppress") {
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
    const flagged = !refused && getDisposition(cwd, anchorsForDiagnostic(cwd, anchor, diagnostic, anchorContent).weak)?.disposition === "flagged";
    return flagged ? [{ ...baseDiagnostic, flagged: true }] : [baseDiagnostic];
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
  widgetTurn = 0;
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
    rawMessages: true,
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
function migrateEntryStamps(entries, recordTouchedAt, flattened) {
  return (entries ?? []).map((d) => {
    const { stale: _stale, staleDeliveryCount: _staleDeliveryCount, footerRetired: _footerRetired, staleReason: _staleReason, ...rest } = d;
    const restored = d.staleReason === "changed" ? asChanged(rest) : rest;
    const stamped = restored.observedAt == null ? { ...restored, observedAt: recordTouchedAt } : restored;
    return flattened && stamped.rawMessage === void 0 ? { ...stamped, messageFlattened: true } : stamped;
  });
}
function savedWithoutProofOfCheck(f2) {
  return (f2.formatters ?? []).length > 0 && typeof f2.uncheckedReason !== "string" && !(f2.runners ?? []).some(([, run]) => hasUsableResult(run)) && (f2.allDiagnostics ?? []).length === 0;
}
function importWidgetState(state) {
  if (!state || typeof state.version !== "number" || state.version < 1 || state.version > WIDGET_STATE_VERSION) {
    return false;
  }
  files.clear();
  diagnosticsWriteGuard.clear();
  runnerWriteGuard.clear();
  for (const f2 of state.files ?? []) {
    const recordTouchedAt = f2.touchedAt ?? Date.now();
    const importedOwed = typeof f2.uncheckedReason === "string" ? f2.deferredCoverageOwed ?? classifyDeferredCoverage(f2.uncheckedReason) : void 0;
    const migratedAllDiagnostics = migrateEntryStamps(f2.allDiagnostics, recordTouchedAt, state.rawMessages !== true);
    files.set(fileMapKey(f2.filePath), {
      filePath: f2.filePath,
      runners: new Map(f2.runners ?? []),
      // Failure entries do NOT survive a session restore (#1348 review):
      // a fmt-failed marker is live advice about THIS session's last
      // attempt; rehydrating one from a snapshot shows a stale failure the
      // current session never observed (and same-mtime fixes would never
      // clear it). Successes rehydrate as before.
      formatters: new Map((f2.formatters ?? []).filter(([, outcome]) => outcome?.success !== false)),
      diagnostics: migrateEntryStamps(f2.diagnostics, recordTouchedAt, state.rawMessages !== true),
      allDiagnostics: migratedAllDiagnostics,
      diagnosticCounts: countDiagnostics(migratedAllDiagnostics),
      hasFinalDiagnosticsSnapshot: (f2.hasFinalDiagnosticsSnapshot ?? false) && !savedWithoutProofOfCheck(f2),
      ...typeof f2.uncheckedReason === "string" && {
        uncheckedReason: f2.uncheckedReason,
        ...f2.uncheckedInapplicable === true && {
          uncheckedInapplicable: true
        },
        ...importedOwed !== void 0 && {
          deferredCoverageOwed: importedOwed
        }
      },
      touchedAt: recordTouchedAt,
      touchedTurn: widgetTurn
    });
  }
  pruneInactiveFileRecords();
  sessionLanguages = state.sessionLanguages ?? [];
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
    const state = payload;
    if (!state?.files)
      return { itemsIn: 0, itemsKept: 0 };
    const fresh = await dropStaleFiles(state, ctx.savedAt);
    if (!_scope.isLive())
      return { itemsIn: state.files.length, itemsKept: 0 };
    importWidgetState(fresh);
    const files2 = getFileDiagnosticSummaries().map((f2) => ({
      filePath: f2.filePath,
      diagnostics: toBusEntries(f2.diagnostics.filter((d) => d.stale !== true))
    }));
    publishDiagnostics({
      cwd: ctx.cwd,
      files: files2.filter((f2) => f2.diagnostics.length > 0 || wasPreviouslyReportedDirty(f2.filePath)).map((f2) => ({ path: f2.filePath, diagnostics: f2.diagnostics }))
    });
    return { itemsIn: state.files.length, itemsKept: fresh.files.length };
  },
  reset: () => clearWidgetState(),
  reason: "the diagnostics a conversation's edits produced, which a resume and a relaunch show again"
});
function toBusEntries(rows) {
  return rows.flatMap((d) => {
    const tier = classifyDiagnosticTier(d);
    if (d.disposition !== void 0 || tier === void 0)
      return [];
    return [
      {
        severity: tier === "advisory" ? d.severity === "info" ? "info" : "hint" : tier,
        message: d.rawMessage ?? d.message,
        tool: d.tool ?? "unknown",
        ...d.rule !== void 0 && { ruleId: d.rule },
        ...d.line !== void 0 && { line: d.line },
        ...d.col !== void 0 && { col: d.col },
        ...d.fixable !== void 0 && { fixable: d.fixable }
      }
    ];
  });
}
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
  rec.touchedTurn = widgetTurn;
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
function recordDiagnostics(filePath, diagnostics, writeIndex, observedAt, unchecked, keepServerIds) {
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
  if (unchecked?.scanners && keepServerIds?.size) {
    const silent = new Set(unchecked.scanners.silentServerIds);
    rec.owedNote = {
      reason: unchecked.reason,
      servers: new Map([...keepServerIds].map((id) => [
        id,
        silent.has(id) ? "gave up" : "deferred"
      ])),
      readAtMs: observedTs,
      otherReason: unchecked.scanners.otherReason
    };
  } else
    delete rec.owedNote;
  const incoming = normalizeDiagnostics(filePath, diagnostics, observedTs);
  const carried = new Set(incoming.map(placeOf));
  let unasked = rec.allDiagnostics.filter((d) => d.disposition === void 0 && d.serverId !== void 0 && keepServerIds?.has(d.serverId) && !carried.has(placeOf(d)));
  if (unasked.length > 0) {
    const mtimeMs = mtimeOf(filePath);
    unasked = unasked.map((d) => freshnessFromMtime({
      mtimeMs,
      referenceMs: d.observedAt ?? rec.touchedAt
    }).verdict === "stale" ? asChanged(d) : d);
  }
  commitDiagnostics(rec, filePath, [...incoming, ...unasked], observedTs, key);
  return true;
}
function recordLateServerAnswer(filePath, serverId, diagnostics, { readAtMs, proven }) {
  const mtimeMs = mtimeOf(filePath);
  const changed = freshnessFromMtime({ mtimeMs, referenceMs: readAtMs }).verdict === "stale";
  const noteChanged = foldOwedServer({ filePath, serverId, markedAtMs: readAtMs }, proven && !changed ? "answered" : "unproven");
  if (changed) {
    if (noteChanged)
      requestRender();
    return;
  }
  const key = fileMapKey(filePath);
  const held = files.get(key);
  const newer = (held?.allDiagnostics ?? []).filter((d) => d.serverId === serverId && (d.observedAt ?? held?.touchedAt ?? 0) > readAtMs);
  const told = new Set(newer.map(placeOf));
  const own = diagnostics.map((d) => ({ ...d, serverId }));
  const rows = own.filter((d) => normalizeDiagnostics(filePath, [d], readAtMs).every((row) => !told.has(placeOf(row))));
  if (!proven) {
    if (rows.length > 0)
      addIncompleteScanRows(filePath, rows, void 0, readAtMs);
    else if (noteChanged)
      requestRender();
    return;
  }
  if (rows.length === 0 && !held)
    return;
  const rec = getOrCreate(filePath, key);
  commitDiagnostics(rec, filePath, [
    ...normalizeDiagnostics(filePath, rows, readAtMs),
    ...newer,
    // Never by tool name: a linter can share a server's (`eslint`).
    ...rec.allDiagnostics.filter((d) => d.serverId !== serverId)
  ], readAtMs, key);
}
function settleOwedServer(request, outcome) {
  if (foldOwedServer(request, outcome))
    requestRender();
}
function foldOwedServer({ filePath, serverId, markedAtMs }, outcome) {
  const rec = files.get(fileMapKey(filePath));
  const note = rec?.owedNote;
  if (!rec || !note || rec.uncheckedReason !== note.reason)
    return false;
  if (markedAtMs < note.readAtMs)
    return false;
  const state = note.servers.get(serverId);
  if (!state || state === "unproven" && outcome === "gave up")
    return false;
  if (outcome === "answered")
    note.servers.delete(serverId);
  else
    note.servers.set(serverId, outcome);
  if (note.servers.size === 0) {
    if (note.otherReason)
      rec.uncheckedReason = note.otherReason;
    else
      delete rec.uncheckedReason;
    delete rec.deferredCoverageOwed;
    delete rec.owedNote;
    return true;
  }
  const inState = (wanted) => [...note.servers].flatMap(([id, held]) => held === wanted ? [id] : []);
  const deferred = inState("deferred");
  const gaveUp = inState("gave up");
  const parts = [
    ...deferred.length > 0 ? [`${deferred.join(", ")} deferred`] : [],
    ...inState("unproven").map((id) => `${id}'s late answer is not confirmed for the current file`),
    ...gaveUp.length > 0 ? [`${gaveUp.join(", ")} did not answer`] : []
  ];
  const scannersPart = `${parts.join(", ")} (diagnostics are incomplete)`;
  note.reason = note.otherReason ? `${scannersPart}; ${note.otherReason}` : scannersPart;
  const changed = rec.uncheckedReason !== note.reason;
  rec.uncheckedReason = note.reason;
  return changed;
}
function mtimeOf(filePath) {
  const facts = statFindingPath(filePath);
  return "mtimeMs" in facts ? facts.mtimeMs : void 0;
}
function asChanged(d) {
  return d.staleReason === "changed" ? d : { ...d, stale: true, staleReason: "changed" };
}
function normalizeDiagnostics(filePath, diagnostics, observedTs) {
  return diagnostics.map((d) => {
    const rule = d.rule ?? d.id;
    return {
      severity: d.severity ?? "info",
      semantic: d.semantic,
      message: toSingleLineMessage(d.message),
      // A display transform never feeds identity: keep the runner's text
      // where flattening changed it.
      ...d.message !== void 0 && d.message !== toSingleLineMessage(d.message) && {
        rawMessage: d.message
      },
      line: d.line,
      col: d.column,
      rule,
      tool: d.tool,
      ...d.fixable !== void 0 && { fixable: d.fixable },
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
    return readFileSync3(filePath, "utf8");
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
    retained.sort((a, b2) => (b2.observedAt ?? 0) - (a.observedAt ?? 0));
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
  rec.touchedTurn = widgetTurn;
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
function isOutOfDate(d) {
  return d.stale === true && d.staleReason !== "dependency-drift";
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
    if (isOutOfDate(diagnostic))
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
    if (isOutOfDate(diagnostic))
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
function isLspErrorEntry(d) {
  return d.tool === "lsp" && (d.semantic === "blocking" || d.severity === "error");
}
function reconcileCascadeNeighborLspErrors(filePath, lspErrorDiagnostics, writeIndex, observedAt) {
  const key = fileMapKey(filePath);
  if (!diagnosticsWriteGuard.shouldWrite(key, writeIndex))
    return;
  runnerWriteGuard.shouldWrite(key, writeIndex);
  const observedTs = observedAt ?? Date.now();
  const rec = getOrCreate(filePath);
  const incoming = normalizeDiagnostics(filePath, lspErrorDiagnostics, observedTs);
  const preserved = rec.allDiagnostics.filter((d) => !isLspErrorEntry(d));
  commitDiagnostics(rec, filePath, [...incoming, ...preserved], observedTs);
}
function recordDeferredRunnerOutcome(filePath, runnerId, diagnostics, writeIndex, unchecked = "clear", options = {}) {
  const key = fileMapKey(filePath);
  if (!diagnosticsWriteGuard.shouldWrite(key, writeIndex))
    return false;
  runnerWriteGuard.shouldWrite(key, writeIndex);
  const observedTs = options.observedAt ?? Date.now();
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
  const ownsRow2 = (d) => d.runnerId !== void 0 ? d.runnerId === runnerId : d.tool === runnerId || d.serverId === runnerId;
  const promotedByRecorded = new Map((options.promotedMatches ?? []).map((m2) => [m2.recordedKey, m2.observedKey]));
  const incomingQueue = /* @__PURE__ */ new Map();
  incoming.forEach((d, i) => {
    const k2 = `${foldedFindingIdentity(d)}@${d.line ?? "?"}`;
    const queue = incomingQueue.get(k2);
    if (queue)
      queue.push(i);
    else
      incomingQueue.set(k2, [i]);
  });
  const preserved = rec.allDiagnostics.filter((d) => {
    const k2 = `${foldedFindingIdentity(d)}@${d.line ?? "?"}`;
    const promotedObservedKey = promotedByRecorded.get(k2);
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
    const queue = incomingQueue.get(k2);
    if (queue !== void 0 && queue.length > 0) {
      const candidate = incoming[queue[0]];
      if (d.serverId !== void 0 && unconfirmed.has(d.serverId) && candidate?.serverId !== d.serverId) {
        return true;
      }
      queue.shift();
      return false;
    }
    if (options.replaceRunnerRows === false) {
      return !(ownsRow2(d) && d.serverId !== void 0 && answered.has(d.serverId) && !stillObserved.has(k2));
    }
    if (!ownsRow2(d))
      return true;
    if (d.serverId !== void 0 && unconfirmed.has(d.serverId))
      return true;
    return stillObserved.has(k2);
  });
  commitDiagnostics(rec, filePath, [
    ...incoming,
    // D-r7b/r6-F6: preserved rows carry the flag only while the
    // queue still holds their re-check (every settle path).
    ...preserved.map((d) => {
      if (!ownsRow2(d))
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
function reconcileScanDiagnostics(filePath, diagnostics, confirmed, writeIndex, observedAt, incomplete = false, keepServerIds) {
  if (!confirmed)
    return false;
  if (incomplete) {
    addIncompleteScanRows(filePath, diagnostics, writeIndex, observedAt);
    return false;
  }
  return recordDiagnostics(filePath, diagnostics, writeIndex, observedAt, void 0, keepServerIds);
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
async function reconcileStaleWidgetFiles(onStaleFile, getFlag) {
  const entries = [...files.entries()];
  const verdicts = await Promise.all(
    // `mapKey` is the normalized `files` key (used for deletion); stat the
    // record's real display path, not the lowercased key (#1020).
    entries.map(async ([mapKey, rec]) => {
      let mtimeMs;
      try {
        mtimeMs = (await stat(rec.filePath)).mtimeMs;
      } catch {
        if (rec.allDiagnostics.length === 0 || statFindingPath(rec.filePath).state === "missing")
          return { mapKey, action: "missing" };
        recordBlockerFreshnessUnknown(rec.filePath);
        return { mapKey, action: "keep" };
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
      const survivors = rec.allDiagnostics.flatMap((d) => {
        const current = d.anchorSpan !== void 0 && spans !== void 0 ? spans.has(d.anchorSpan) : !mtimeStale(d);
        if (current)
          return [d];
        return d.disposition === void 0 && d.serverId !== void 0 && canGoUnasked(d.serverId) && !isAuxiliarySwitchedOff(d.serverId, getFlag, rec.filePath) ? [asChanged(d)] : [];
      });
      if (survivors.length === rec.allDiagnostics.length && survivors.every((d, i) => d === rec.allDiagnostics[i])) {
        return { mapKey, action: "keep" };
      }
      return { mapKey, action: "stale", mtimeMs, survivors };
    })
  );
  let changed = 0;
  for (const v2 of verdicts) {
    if (v2.action === "keep")
      continue;
    const rec = files.get(v2.mapKey);
    if (rec)
      onStaleFile?.(rec.filePath);
    changed += 1;
    if (v2.action === "missing") {
      files.delete(v2.mapKey);
      continue;
    }
    if (!rec)
      continue;
    rec.allDiagnostics = v2.survivors;
    rec.diagnostics = capStoredDiagnostics(v2.survivors);
    rec.diagnosticCounts = countDiagnostics(v2.survivors);
    rec.hasFinalDiagnosticsSnapshot = false;
    rec.touchedAt = Math.max(Date.now(), v2.mtimeMs);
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
function listWidgetCheckedFiles() {
  return [...files.values()].flatMap((rec) => rec.hasFinalDiagnosticsSnapshot || rec.allDiagnostics.some((d) => isBlocking(d) && d.tool === "lsp") ? [rec.filePath] : []);
}
function markWidgetFileDependencyGone(filePath, imported) {
  const rec = files.get(fileMapKey(filePath));
  if (!rec)
    return false;
  const wasFinal = rec.hasFinalDiagnosticsSnapshot === true;
  rec.hasFinalDiagnosticsSnapshot = false;
  const demoted = imported && markWidgetFileBlockersStale(filePath, "dependency-drift");
  if (wasFinal && !demoted)
    requestRender();
  return wasFinal || demoted;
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
      hasFinalSnapshot: !isPendingAnalysis(rec),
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
    touchedAt: Date.now(),
    touchedTurn: widgetTurn
  };
}
function holdsDrawableFindings(rec) {
  return classifyFileTier(rec) !== "clean" || holdsOutOfDateRow(rec);
}
function hasLiveDiagnostic(rec) {
  return rec.diagnostics.length > 0 && (rec.hasFinalDiagnosticsSnapshot || holdsDrawableFindings(rec));
}
function isPendingAnalysis(rec) {
  return !rec.hasFinalDiagnosticsSnapshot || holdsOutOfDateRow(rec);
}
function holdsOutOfDateRow(rec) {
  return rec.allDiagnostics.some((d) => d.disposition === void 0 && isOutOfDate(d));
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

// dist/clients/lsp/created-import-targets.js
import * as fs6 from "node:fs";
import * as path7 from "node:path";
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
    content = fs6.readFileSync(filePath, "utf8");
  } catch {
    return false;
  }
  return exceedsLspSyncLimits(content).tooLarge;
}
var COMMENT = /\/\*[\s\S]*?\*\/|\/\/[^\n]*/g;
function holdsReexport(text) {
  return [text, text.replace(COMMENT, "")].some((form) => form.split(";").some((run) => {
    const at2 = run.search(/\bexport\b/);
    return at2 >= 0 && /\bfrom\b/.test(run.slice(at2));
  }));
}
function reexportsFrom(target, seen) {
  let answer = seen.get(target);
  if (answer === void 0) {
    try {
      answer = holdsReexport(fs6.readFileSync(target, "utf8"));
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
  const { extractForwardImports } = await import("./chunk-CHFVUDBJ.js");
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
      listed.add(path7.resolve(file));
  }
  const dirs = new Set([...listed].map((file) => path7.dirname(file)));
  const peers = [];
  for (const dir of dirs) {
    for (const peer of goPackageFiles(dir) ?? []) {
      if (!listed.has(peer))
        peers.push(peer);
    }
  }
  return peers;
}

export {
  reexportsFrom,
  importTargetsToAnnounce,
  goPackageFilesToAnnounce,
  getLspBudgetIdleTimeoutMs,
  shouldShortenLspIdleTimeout,
  shouldPreferPullOnlyDiagnostics,
  STALE_LINE_MARKER,
  PAST_EOF_STALE_MARKER,
  demotePastEofDiagnostics,
  findingsPastEof,
  resyncDocumentOnPastEof,
  Text,
  writeOrderToken,
  inlineBlockerSourceOf,
  inlineBlockerLines,
  isCrossFileBlocker,
  formatBlockerPlaces,
  MAX_SHOWN_PLACES,
  stillUnfixedLine,
  DELTA_UNUSED_PROMOTION_NOTE,
  WARNINGS_AS_ERRORS_PROMOTION_NOTE,
  PROMOTION_NOTES,
  formatDiagnostics,
  lineHashesOf,
  lineHashOf,
  stampLineHashes,
  alignLines,
  linesOfRanges,
  rangesOfLines,
  gateCountedRecords,
  ownsRow,
  importReaderOf,
  outsideChangeOf,
  BlockerLedger,
  anchorsForDiagnostic,
  hasAnyDispositionMarks,
  hasStrictDispositionMarks,
  getDisposition,
  resetDeferredDispositions,
  applyDispositions,
  applyWeakDispositions,
  applyDispositionsMultiFile,
  applyWeakDispositionsMultiFile,
  cachedAnchorMarks,
  resolveDispatchPolicyConfigForFile,
  ruleThresholdFromResolution,
  rulePolicyMapFromResolution,
  projectRulePolicy,
  ruleIgnoredForPath,
  applyRulePolicy,
  applyFindingPolicy,
  applyFindingPolicyByOwner,
  loadProjectRulePolicy,
  renderedRuleIdentities,
  inlineBlockerIdentities,
  applyPushedFindingPolicy,
  applyPushedFindingPolicyByFile,
  applyLspFindingPolicy,
  filterFindingsByDisposition,
  decisionRunnerFindings,
  deferRunnerFindings,
  requeueRunnerFindings,
  drainPendingRunnerFindings,
  isRunnerRecheckQueued,
  whenRunnersSettle,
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
  recordLateServerAnswer,
  settleOwedServer,
  classifyDiagnosticTier,
  reconcileCascadeNeighborLspErrors,
  recordDeferredRunnerOutcome,
  getWidgetDeferredCoverageOwed,
  reconcileScanDiagnostics,
  reconcileCorrelatedScanDiagnostics,
  reconcileStaleWidgetFiles,
  reconcileStaleWidgetDependencyBlockers,
  getWidgetBlockingFilesForSweep,
  markWidgetFileBlockersStale,
  listWidgetCheckedFiles,
  markWidgetFileDependencyGone,
  drainRenderedDependencyDriftFilePaths,
  incrementWidgetDependencyDriftDelivery,
  retireWidgetDependencyDriftBlockers,
  getFileDiagnosticSummaries,
  getSuppressedDiagnostics,
  countRetainedSuppressedRows,
  retireWidgetCitedRows,
  recordLsp,
  classifyDefect,
  classifyDiagnostic,
  isSecretDiagnostic,
  MAX_BLOCKING_RULE_COMPLEXITY,
  isOverlyBroadPattern,
  isStructuredRule,
  calculateRuleComplexity,
  buildEffectiveAstGrepCatalog,
  isRuleIgnoredForPath,
  isOptInAuxiliaryServerId,
  enabledAuxiliaryLspServerIds,
  configDisabledAuxiliaryLspServerIds,
  enabledDefaultAuxiliaryServerIds,
  WORKSPACE_SWEEP_EXCLUDED_SERVER_IDS,
  auxiliaryServersNotRun,
  auxiliaryNotRunSentences,
  findAuxiliaryProfileForSource,
  dropExcludedServers,
  applyAuxiliarySuppressions,
  retagAuxiliaryDiagnostics
};
