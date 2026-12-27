import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  HOOK_WALL_BUDGET_MS
} from "./chunk-SQ6P77JE.js";
import {
  GLOBAL_NON_FLAG_CONFIG_SECTIONS,
  LENS_FLAGS,
  PROJECT_NON_FLAG_CONFIG_SECTIONS,
  PathKeyedMap,
  assignFlagConfigSection,
  compareOrdinal,
  detectFileRole,
  findNestedProjectMutationValue,
  findPiLensConfigInDir,
  findPiLensProjectConfig,
  flagConfigSectionKeys,
  flagValueFromConfig,
  getLensFlagSpec,
  ignoreBaseDir,
  ignoredRecordCollector,
  loadPiLensConfigInDir,
  loadPiLensProjectConfigWithChain,
  readBoundedFile,
  readConfigDocument,
  readFlagConfigValue,
  readLazyToolsSetting,
  readToolConfig,
  readToolExposureSetting,
  reportConfigReadFailure,
  reportPiLensConfigRecords,
  resolveOnePiLensConfigDocument,
  spawnAbortScope,
  spawnCooldownScope,
  warnIgnoredConfigOnce
} from "./chunk-VSDBQ5L4.js";
import {
  incrementDegradationCount,
  logExtension,
  recordDegradation,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  CANONICAL_GLOBAL_CONFIG_FILE,
  CANONICAL_PROJECT_CONFIG_FILE,
  FRESHNESS_CADENCE_MS,
  GLOBAL_CONFIG_LOCATIONS,
  LEGACY_ROOT_LSP_KEYS,
  canonicalPathIdentity,
  configSearchDirs,
  errorClassName,
  getPiLensGlobalConfigPath,
  getProductionGlobalConfigResolution,
  isResolvedGlobalConfigPath
} from "./chunk-R7SIJES5.js";
import {
  getProcessSingleton,
  logLatency,
  machineStateDir
} from "./chunk-7ZI5XSNC.js";
import {
  isSpawnUsageSamplingEnabled,
  isToolInstallDisabled,
  timerDelay
} from "./chunk-IUOGRQO4.js";
import {
  STAGE_TMP_PATTERN,
  stagePathFor,
  sweepOwnStagingFiles
} from "./chunk-LJDODBBZ.js";
import {
  $,
  basenameForShape,
  homeRelativePath,
  isAtOrAboveHomeDir,
  isExternalOrVendorFile,
  isFullyQualifiedWin32,
  isRealGitMarker,
  isUnderDir,
  isWithinForm,
  isWithinPathForm,
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeLoggedPath,
  normalizeMapKey,
  normalizePathSpelling,
  pathsEqual,
  realpathOrResolve,
  relativeInside,
  rootsOverlap,
  toDisplayPath,
  toPosix,
  toProjectRelativePath,
  walkUpDirs
} from "./chunk-5LTTHVGG.js";
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";

// dist/clients/deadline-utils.js
function combineAbortSignals(...signals) {
  const live = signals.filter((s) => s !== void 0);
  if (live.length <= 1)
    return live[0];
  if (typeof AbortSignal.any === "function")
    return AbortSignal.any(live);
  const controller = new AbortController();
  for (const s of live) {
    if (s.aborted) {
      controller.abort(s.reason);
      break;
    }
    s.addEventListener("abort", () => controller.abort(s.reason), {
      once: true
    });
  }
  return controller.signal;
}
function untilAborted(work, signal, aborted) {
  if (!signal)
    return work;
  if (signal.aborted)
    return Promise.race([work, Promise.resolve(aborted)]);
  let onAbort;
  const abortedPromise = new Promise((resolve8) => {
    onAbort = () => resolve8(aborted);
    signal.addEventListener("abort", onAbort, { once: true });
  });
  return Promise.race([work, abortedPromise]).finally(() => {
    if (onAbort)
      signal.removeEventListener("abort", onAbort);
  });
}
function withDeadline(promise, options) {
  const onTimeout = options.onTimeout ?? "reject";
  const onReject = options.onReject ?? "propagate";
  const ms = options.ms ?? (options.deadlineAt !== void 0 ? options.deadlineAt - Date.now() : 0);
  if (ms <= 0) {
    promise.catch(() => {
    });
    return onTimeout === "undefined" ? Promise.resolve(void 0) : Promise.reject(new Error(`Timeout after ${Math.max(0, ms)}ms`));
  }
  const base = onReject === "undefined" ? promise.catch(() => void 0) : promise;
  if (onReject === "propagate")
    promise.catch(() => {
    });
  let timer;
  const timeoutPromise = new Promise((resolve8, reject) => {
    timer = setTimeout(() => {
      if (onTimeout === "undefined")
        resolve8(void 0);
      else
        reject(new Error(`Timeout after ${ms}ms`));
    }, ms);
  });
  return Promise.race([base, timeoutPromise]).finally(() => {
    if (timer)
      clearTimeout(timer);
  });
}
function withBudget(promise, budgetMs) {
  return withDeadline(promise, { ms: budgetMs, onTimeout: "undefined" });
}
function deadlineAfter(ms) {
  return Date.now() + ms;
}
var BOUND_ABORTED = /* @__PURE__ */ Symbol("pi-lens/bounded/aborted");
async function bounded(work, options) {
  const { signal, shutdownSignal, hook, label } = options;
  const ms = Number.isFinite(options.ms) ? Math.max(0, options.ms) : 0;
  const startedAt = Date.now();
  let cause;
  let timer;
  let onCallerAbort;
  let onShutdownAbort;
  const workController = typeof work === "function" ? new AbortController() : void 0;
  const abandoned = new Promise((resolve8) => {
    const fire = (reason) => {
      cause ??= reason;
      resolve8(BOUND_ABORTED);
      workController?.abort();
    };
    if (signal?.aborted)
      return fire("caller-abort");
    if (shutdownSignal?.aborted)
      return fire("shutdown");
    if (ms <= 0)
      return fire("deadline");
    timer = setTimeout(() => fire("deadline"), ms);
    timer.unref?.();
    onCallerAbort = () => fire("caller-abort");
    signal?.addEventListener("abort", onCallerAbort, { once: true });
    if (shutdownSignal) {
      onShutdownAbort = () => fire("shutdown");
      shutdownSignal.addEventListener("abort", onShutdownAbort, {
        once: true
      });
    }
  });
  const promise = typeof work === "function" && workController ? spawnAbortScope.run(workController.signal, async () => work(workController.signal)) : work;
  const boxed = promise.then((value) => ({ value }));
  void boxed.catch(() => {
  });
  try {
    const settled = await Promise.race([boxed, abandoned]);
    if (settled !== BOUND_ABORTED)
      return settled.value;
    const elapsedMs = Date.now() - startedAt;
    const fired = cause ?? "deadline";
    if (fired === "deadline" || fired === "shutdown") {
      recordDegradationOnce({
        kind: fired === "deadline" ? "hook-await-exceeded" : "hook-await-abandoned",
        subject: `${hook}:${label}`,
        reason: fired === "deadline" ? `exceeded ${ms}ms budget after ${elapsedMs}ms` : `abandoned after ${elapsedMs}ms: session is shutting down (budget ${ms}ms)`,
        metadata: { hook, label, budgetMs: ms, elapsedMs, cause: fired }
      });
    }
    return void 0;
  } finally {
    if (timer !== void 0)
      clearTimeout(timer);
    if (onCallerAbort)
      signal?.removeEventListener("abort", onCallerAbort);
    if (onShutdownAbort) {
      shutdownSignal?.removeEventListener("abort", onShutdownAbort);
    }
  }
}

// dist/clients/project-trust.js
var PROJECT_CODE_REFUSED = "pi has not trusted this project, and this check can run the project's own code";
var installRefusalWarnings = /* @__PURE__ */ new Set();
var INSTALL_REFUSAL_WARNING_CAP = 200;
var answer = () => getProcessSingleton("project-trust", 1, () => ({
  state: "unknown",
  generation: 0
}));
var refusedScope;
function getProjectTrustGeneration() {
  const { generation } = answer();
  return refusedScope?.getStore() ? -1 - generation : generation;
}
function latchProjectTrustState(next) {
  const latched = answer();
  if (next === latched.state)
    return;
  latched.state = next;
  installRefusalWarnings.clear();
  latched.generation += 1;
}
function setProjectTrustState(next) {
  const previous = answer().state;
  latchProjectTrustState(next);
  if (previous !== next) {
    logExtension({
      subsystem: "project-trust",
      level: "debug",
      message: `project trust state transitioned: ${previous} -> ${next}`,
      metadata: { previous, next }
    });
  }
}
function getProjectTrustState() {
  return refusedScope?.getStore() ? "untrusted" : answer().state;
}
function isToolInstallAllowedByTrust() {
  return getProjectTrustState() !== "untrusted";
}
function assertInstallAllowed(context) {
  if (isToolInstallAllowedByTrust())
    return true;
  recordDegradationOnce({
    kind: "trust-refusal",
    subject: context,
    reason: projectTrustDenialReason()
  });
  if (!installRefusalWarnings.has(context)) {
    if (installRefusalWarnings.size >= INSTALL_REFUSAL_WARNING_CAP) {
      installRefusalWarnings.clear();
    }
    installRefusalWarnings.add(context);
    logExtension({
      subsystem: "project-trust",
      level: "warn",
      message: `install/materialization blocked: ${context}`,
      metadata: { context, trustState: getProjectTrustState() }
    });
  }
  return false;
}
function isLspSpawnAllowedByTrust() {
  return getProjectTrustState() !== "untrusted";
}
function projectTrustDenialReason() {
  return getProjectTrustState() === "untrusted" ? "project is not trusted (host isProjectTrusted() === false)" : void 0;
}
var loadProjectTrustSdk;
async function readAdoptedProjectTrust(root, shutdownSignal, insideTrustedProject = false) {
  if (!loadProjectTrustSdk)
    return getProjectTrustState();
  try {
    const sdk = await bounded(loadProjectTrustSdk(), {
      ms: HOOK_WALL_BUDGET_MS.tool_result_read_only,
      signal: void 0,
      ...shutdownSignal ? { shutdownSignal } : {},
      hook: "off_hook",
      label: "adopted-project-trust-sdk"
    });
    if (!sdk?.ProjectTrustStore || !sdk.getAgentDir || !sdk.hasTrustRequiringProjectResources || !sdk.SettingsManager) {
      throw new Error("host SDK lacks adopted project trust exports");
    }
    const agentDir = sdk.getAgentDir();
    const saved = new sdk.ProjectTrustStore(agentDir).get(root);
    const trusted = insideTrustedProject || !sdk.hasTrustRequiringProjectResources(root) ? saved ?? true : saved ?? sdk.SettingsManager.create(agentDir, agentDir, {
      projectTrusted: false
    }).getGlobalSettings().defaultProjectTrust === "always";
    return trusted ? "trusted" : "untrusted";
  } catch (trustErr) {
    recordDegradationOnce({
      kind: "lsp-registry-decision",
      subject: `adopted-trust:${root}`,
      reason: `adopted project trust unavailable: ${String(trustErr)}`
    });
    return "untrusted";
  }
}

// dist/clients/atomic-write.js
import * as fs from "node:fs";
function writeFileAtomic(targetPath, data, options) {
  const bestEffort = options?.bestEffort ?? true;
  const tmpPath = stagePathFor(targetPath);
  try {
    fs.writeFileSync(tmpPath, data, {
      encoding: typeof data === "string" ? "utf-8" : void 0,
      mode: options?.mode
    });
    fs.renameSync(tmpPath, targetPath);
  } catch (err) {
    try {
      fs.rmSync(tmpPath, { force: true });
    } catch {
    }
    if (!bestEffort)
      throw err;
  }
}
async function writeFileAtomicAsync(targetPath, data, options) {
  const bestEffort = options?.bestEffort ?? true;
  const tmpPath = stagePathFor(targetPath);
  try {
    await fs.promises.writeFile(tmpPath, data, {
      encoding: typeof data === "string" ? "utf-8" : void 0,
      mode: options?.mode
    });
    await fs.promises.rename(tmpPath, targetPath);
  } catch (err) {
    try {
      await fs.promises.rm(tmpPath, { force: true });
    } catch {
    }
    if (!bestEffort)
      throw err;
  }
}

// dist/clients/spawn-timeout-cooldown.js
import path from "node:path";
function cooldowns() {
  return getProcessSingleton("spawn-timeout-cooldown", 1, () => ({ timedOutByCommand: /* @__PURE__ */ new Map() })).timedOutByCommand;
}
function wrapperKindOf(command) {
  const ext = path.extname(command);
  return ext ? ext.slice(1) : "bare";
}
function cooldownKey(command) {
  return path.basename(command).replace(/\.[^.]+$/, "").toLowerCase();
}
function noteSpawnTimeout(input) {
  const key = cooldownKey(input.subject ?? input.command);
  cooldowns().set(key, {
    tool: input.tool,
    command: input.command,
    phase: input.phase,
    atMs: Date.now()
  });
  logLatency({
    type: "phase",
    toolName: input.tool,
    phase: "spawn_timeout_cooldown",
    filePath: normalizeLoggedPath(input.command),
    durationMs: input.durationMs ?? 0,
    status: "cooldown_armed",
    metadata: {
      command: input.command,
      ...input.subject !== void 0 && { subject: input.subject },
      wrapperKind: wrapperKindOf(input.command),
      timeoutPhase: input.phase,
      ...input.durationMs !== void 0 && {
        timeoutBudgetMs: input.durationMs
      },
      ...input.teardown && {
        teardownMs: input.teardown.ms,
        teardownOutcome: input.teardown.outcome
      }
    }
  });
}
function isInSpawnTimeoutCooldown(command) {
  return cooldowns().has(cooldownKey(command));
}
function resetSpawnTimeoutCooldowns() {
  cooldowns().clear();
}

// dist/clients/held-children.js
var FAMILY = "held-children.ledger";
var VERSION = 2;
function cell() {
  return getProcessSingleton(FAMILY, VERSION, () => ({
    ledger: void 0,
    owned: void 0
  }));
}
function provideHeldChildrenLedger(ledger) {
  cell().ledger = ledger;
}
function provideOwnedChildLedger(ledger) {
  cell().owned = ledger;
}
function recordOwnedChild(entry) {
  return cell().owned?.write(entry) ?? Promise.resolve();
}
function removeOwnedChild(pid) {
  return cell().owned?.remove(pid) ?? Promise.resolve();
}
function holdsChildren() {
  return cell().ledger?.holds() ?? false;
}
function mayHoldChildren() {
  const ledger = cell().ledger;
  if (!ledger?.mayHold)
    return true;
  return ledger.mayHold();
}
function endHeldChildren() {
  return cell().ledger?.end() ?? true;
}
function settleOwnedChildRows() {
  return cell().ledger?.settleOwnedRows() ?? Promise.resolve();
}
function releaseWhenGroupGone(pid, release2) {
  const ledger = cell().ledger;
  if (ledger)
    ledger.releaseWhenGroupGone(pid, release2);
  else
    release2();
}

// dist/clients/review-graph/git-identity.js
import * as fs2 from "node:fs";
import * as path2 from "node:path";
import { dirname, join as join2, resolve as resolve2 } from "node:path";
function createGitIdentityResolver() {
  const memo = /* @__PURE__ */ new Map();
  return (cwd) => {
    if (memo.has(cwd))
      return memo.get(cwd);
    const identity = resolveGitIdentity(cwd);
    memo.set(cwd, identity);
    return identity;
  };
}
function readCommonDir(gitDir) {
  try {
    const raw = fs2.readFileSync(path2.join(gitDir, "commondir"), "utf-8").trim();
    if (!raw)
      return gitDir;
    return path2.isAbsolute(raw) ? raw : path2.resolve(gitDir, raw);
  } catch {
    return gitDir;
  }
}
function resolveGitDir(cwd) {
  for (const dir of walkUpDirs(cwd, { spelling: true })) {
    const gitPath = path2.join(dir, ".git");
    let stat;
    try {
      stat = fs2.statSync(gitPath);
    } catch {
      continue;
    }
    if (stat.isDirectory()) {
      if (!fs2.statSync(path2.join(gitPath, "HEAD"), { throwIfNoEntry: false }))
        continue;
      return {
        gitDir: gitPath,
        commonDir: readCommonDir(gitPath),
        worktreeRoot: dir
      };
    }
    if (stat.isFile()) {
      try {
        const contents = fs2.readFileSync(gitPath, "utf-8").trim();
        const match = contents.match(/^gitdir:\s*(.+)$/);
        if (!match)
          return null;
        const linkedGitDir = path2.isAbsolute(match[1]) ? match[1] : path2.resolve(dir, match[1]);
        if (!fs2.statSync(linkedGitDir).isDirectory())
          return null;
        return {
          gitDir: linkedGitDir,
          commonDir: readCommonDir(linkedGitDir),
          worktreeRoot: dir
        };
      } catch {
        return null;
      }
    }
    return null;
  }
  return null;
}
function getResolvedGitDir(cwd) {
  let resolved;
  try {
    resolved = resolveGitDir(cwd);
  } catch {
    resolved = null;
  }
  return resolved;
}
function resolveGitCheckout(startPath) {
  const resolved = getResolvedGitDir(startPath);
  return resolved ? {
    root: realpathOrResolve(resolved.worktreeRoot),
    spelledRoot: resolved.worktreeRoot,
    commonDir: realpathOrResolve(resolved.commonDir)
  } : null;
}
function sameCheckoutOtherRoot(session, other) {
  return other !== null && !pathsEqual(other.root, session.root) && pathsEqual(other.commonDir, session.commonDir);
}
function resolveLinkedWorktreeOwner(session, absoluteFile) {
  const owner = resolveGitCheckout(dirname(absoluteFile));
  return sameCheckoutOtherRoot(session, owner) ? owner : null;
}
function listLinkedWorktreeRoots(commonDir) {
  const roots = [];
  let names;
  try {
    names = fs2.readdirSync(join2(commonDir, "worktrees"));
  } catch {
    return roots;
  }
  for (const name of names) {
    try {
      const entryDir = join2(commonDir, "worktrees", name);
      const gitFile = fs2.readFileSync(join2(entryDir, "gitdir"), "utf-8").trim();
      if (gitFile) {
        const root = realpathOrResolve(dirname(resolve2(entryDir, gitFile)));
        if (fs2.existsSync(join2(root, ".git")))
          roots.push(root);
      }
    } catch {
    }
  }
  return roots;
}
function listNestedLinkedWorktreeRoots(scanRoot) {
  const checkout = resolveGitCheckout(scanRoot);
  if (!checkout)
    return [];
  const base = realpathOrResolve(scanRoot);
  const nested = [];
  for (const root of listLinkedWorktreeRoots(checkout.commonDir)) {
    if (!pathsEqual(root, base) && isUnderDir(root, base))
      nested.push(root);
  }
  return nested;
}
function resolveRefToSha(commonDir, ref) {
  try {
    const loose = fs2.readFileSync(path2.join(commonDir, ref), "utf-8").trim();
    if (loose)
      return loose;
  } catch {
  }
  try {
    const packed = fs2.readFileSync(path2.join(commonDir, "packed-refs"), "utf-8");
    for (const line of packed.split("\n")) {
      if (line.startsWith("#") || line.startsWith("^") || !line.trim())
        continue;
      const [sha, packedRef] = line.trim().split(/\s+/, 2);
      if (packedRef === ref)
        return sha;
    }
  } catch {
  }
  return null;
}
function resolveGitIdentity(cwd) {
  try {
    const resolved = getResolvedGitDir(cwd);
    if (!resolved)
      return void 0;
    const headRaw = fs2.readFileSync(path2.join(resolved.gitDir, "HEAD"), "utf-8").trim();
    const refMatch = headRaw.match(/^ref:\s*(.+)$/);
    let headCommit;
    if (refMatch) {
      headCommit = resolveRefToSha(resolved.commonDir, refMatch[1].trim());
    } else {
      headCommit = /^[0-9a-f]{7,40}$/i.test(headRaw) ? headRaw : null;
    }
    if (!headCommit)
      return void 0;
    return {
      headCommit,
      worktreeRoot: normalizeFilePath(resolved.worktreeRoot)
    };
  } catch {
    return void 0;
  }
}

// dist/clients/session-repository.js
import { AsyncLocalStorage } from "node:async_hooks";
import * as fs3 from "node:fs";
import * as os from "node:os";
import * as path3 from "node:path";
var NODE_MODULES_BIN_DIRS = [
  path3.join("node_modules", ".bin")
];
var VENDOR_BIN_DIRS = [path3.join("vendor", "bin")];
var VENV_BIN_DIRS = [
  path3.join(".venv", "bin"),
  path3.join("venv", "bin"),
  path3.join(".venv", "Scripts"),
  path3.join("venv", "Scripts")
];
var PROJECT_BIN_DIR_WINDOWS_EXT = Object.fromEntries([
  ...VENV_BIN_DIRS.map((dir) => [dir, ".exe"]),
  ...NODE_MODULES_BIN_DIRS.map((dir) => [dir, ".cmd"])
]);
var PROJECT_LOCAL_BIN_DIRS = [
  ...NODE_MODULES_BIN_DIRS,
  ...VENDOR_BIN_DIRS,
  ...VENV_BIN_DIRS
];
function sessionRoot(home) {
  const session = realpathOrResolve(process.cwd());
  return isAtOrAboveHomeDir(session, home) ? void 0 : session;
}
function trustedProjectRoot(dir) {
  const home = realpathOrResolve(os.homedir());
  const session = sessionRoot(home);
  if (session === void 0 || !sessionRepositoryJudge()(dir))
    return void 0;
  const checkout = resolveGitCheckout(dir);
  return checkout && !isAtOrAboveHomeDir(checkout.root, home) ? checkout.root : session;
}
function* projectLocalBinDirs(dir, home = os.homedir()) {
  for (const ancestor of walkUpDirs(dir, { spelling: true, homeDir: home })) {
    for (const binDir of PROJECT_LOCAL_BIN_DIRS)
      yield path3.join(ancestor, binDir);
  }
}
function sessionRepositoryJudge() {
  const home = realpathOrResolve(os.homedir());
  const session = sessionRoot(home);
  if (session === void 0)
    return () => false;
  const sessionForm = pathForm(session);
  const dataDirForm = pathForm(realpathOrResolve(machineStateDir()));
  const binDirForms = [...projectLocalBinDirs(session, home)].filter((dir) => fs3.existsSync(dir)).map((dir) => pathForm(realpathOrResolve(dir)));
  let sessionCheckout;
  const ownerByDir = new PathKeyedMap(pathForm);
  return (target) => {
    const real = realpathOrResolve(target);
    const form = pathForm(real);
    if (isWithinForm(form, dataDirForm))
      return false;
    if (isWithinForm(form, sessionForm))
      return true;
    if (binDirForms.some((binDir) => isWithinForm(form, binDir)))
      return true;
    sessionCheckout ??= resolveGitCheckout(session);
    if (!sessionCheckout || isAtOrAboveHomeDir(sessionCheckout.root, home))
      return false;
    return ownerCommonDirForm(real) === pathForm(sessionCheckout.commonDir);
  };
  function ownerCommonDirForm(real) {
    const walked = [];
    let answer2 = null;
    for (const dir of walkUpDirs(real)) {
      const known = ownerByDir.get(dir);
      if (known !== void 0) {
        answer2 = known;
        break;
      }
      walked.push(dir);
      if (!hasGitEntry(dir))
        continue;
      const owner = resolveGitCheckout(dir);
      answer2 = owner && !isAtOrAboveHomeDir(owner.root, home) ? pathForm(owner.commonDir) : null;
      break;
    }
    for (const dir of walked)
      ownerByDir.set(dir, answer2);
    return answer2;
  }
}
function hasGitEntry(dir) {
  return fs3.existsSync(path3.join(dir, ".git"));
}
function pathForm(real) {
  return process.platform === "win32" ? normalizeEphemeralMapKey(real) : real;
}
function projectSearchJudge(root) {
  const binDirs = [...projectLocalBinDirs(root)];
  const spellings = [root, ...binDirs].map(normalizePathSpelling);
  let identities;
  return (entry) => {
    if (entry === "")
      return process.platform !== "win32";
    if (!path3.isAbsolute(entry))
      return true;
    const spelled = normalizePathSpelling(entry);
    if (spellings.some((dir) => isWithinForm(spelled, dir)))
      return true;
    if (process.platform === "win32")
      return false;
    identities ??= [
      root,
      ...binDirs.flatMap((dir) => fs3.existsSync(dir) ? [dir] : [])
    ].map(normalizeFilePath);
    const real = normalizeFilePath(entry);
    return identities.some((dir) => isWithinForm(real, dir));
  };
}
var unadmittedRootSpawns;
function withUnadmittedRootSpawns(root, run) {
  unadmittedRootSpawns ??= new AsyncLocalStorage();
  return unadmittedRootSpawns.run(root, run);
}
function unadmittedSpawnRoot() {
  return unadmittedRootSpawns?.getStore();
}
function inUnadmittedSpawnRoot(resolved) {
  const root = unadmittedRootSpawns?.getStore();
  return root !== void 0 && projectSearchJudge(root)(path3.dirname(realpathOrResolve(resolved)));
}
function isSessionRepositoryPath(target) {
  return sessionRepositoryJudge()(target);
}
function isUntrustedProjectPath(target) {
  if (getProjectTrustState() === "trusted")
    return false;
  return isSessionRepositoryPath(target);
}
function recordProjectCommandRefusal(resolvedCommand) {
  const trust = getProjectTrustState();
  const target = realpathOrResolve(resolvedCommand);
  if (recordDegradationOnce({
    kind: "trust-refusal",
    subject: `project-command:${target}`,
    reason: isSessionRepositoryPath(target) ? `lookup resolved inside the project and was refused: pi project trust is ${trust}` : "lookup resolved outside the session's project and was refused"
  })) {
    logExtension({
      subsystem: "project-trust",
      level: "warn",
      message: isSessionRepositoryPath(target) ? "lookup resolved inside the project and was refused: mark the project trusted in pi or upgrade pi" : "lookup resolved outside the session's project and was refused",
      metadata: { command: resolvedCommand, target, trust }
    });
  }
}
function admittedLookupAnswer(stdout) {
  const answer2 = stdout.trim().split(/\r?\n/)[0] || null;
  if (answer2 === null || !(isUntrustedProjectPath(answer2) || inUnadmittedSpawnRoot(answer2)))
    return answer2;
  recordProjectCommandRefusal(answer2);
  return null;
}

// dist/clients/generation-guard.js
var declaredSources = /* @__PURE__ */ new Set();
var MAX_DECLARED_SOURCES = 128;
function declare(name) {
  if (!name.trim()) {
    throw new Error("generation source needs a non-empty name");
  }
  if (declaredSources.size < MAX_DECLARED_SOURCES)
    declaredSources.add(name);
  return name;
}
var FENCE_TALLY_FAMILY = "generation-guard.fence-tally";
var FENCE_TALLY_VERSION = 1;
var OTHER_SOURCES = "(other)";
function fenceTallies() {
  return getProcessSingleton(FENCE_TALLY_FAMILY, FENCE_TALLY_VERSION, () => /* @__PURE__ */ new Map());
}
function tallyFence(sourceName, dropped) {
  const tallies = fenceTallies();
  const key = declaredSources.has(sourceName) ? sourceName : OTHER_SOURCES;
  let tally = tallies.get(key);
  if (!tally) {
    tally = { guarded: 0, dropped: 0 };
    tallies.set(key, tally);
  }
  tally.guarded += 1;
  if (dropped)
    tally.dropped += 1;
}
function recordStaleWrite(sourceName, subject, captured, observed) {
  incrementDegradationCount({
    kind: "generation-guard-stale-write",
    subject: `${sourceName}:${subject}`,
    reason: `write dropped: captured generation ${captured}, current ${observed}`
  });
}
function makeHandle(sourceName, generation, read, tallyName) {
  return {
    generation,
    isCurrent() {
      return read() === generation;
    },
    guardedWrite(subject, write) {
      const observed = read();
      if (observed !== generation) {
        tallyFence(tallyName, true);
        recordStaleWrite(sourceName, subject, generation, observed);
        return void 0;
      }
      tallyFence(tallyName, false);
      return write();
    }
  };
}
function createGenerationSource(name, store) {
  declare(name);
  const local = { generation: 0 };
  const cell2 = store ?? (() => local);
  const read = () => cell2().generation;
  return {
    name,
    current: read,
    bump() {
      const held = cell2();
      held.generation += 1;
      return held.generation;
    },
    capture() {
      return makeHandle(name, read(), read, name);
    }
  };
}
var DEFAULT_MAX_KEYS = 512;
function createGenerationMap(name, options = {}) {
  declare(name);
  const normalize = options.normalizeKey ?? ((key) => key);
  const maxKeys = Math.max(1, options.maxKeys ?? DEFAULT_MAX_KEYS);
  const stamps = new BoundedFifoMap(maxKeys);
  let nextTicket = 0;
  let invalidations = 0;
  const read = (key) => stamps.get(key) ?? 0;
  function issue(key) {
    nextTicket += 1;
    stamps.delete(key);
    const evicted = stamps.set(key, nextTicket);
    invalidations += evicted.length;
    return nextTicket;
  }
  return {
    name,
    current(key) {
      return read(normalize(key));
    },
    bump(key) {
      invalidations += 1;
      return issue(normalize(key));
    },
    capture(key) {
      const normalized = normalize(key);
      const stamp = read(normalized) || issue(normalized);
      const capturedInvalidations = invalidations;
      return makeHandle(`${name}[${normalized}]`, stamp, () => {
        if (invalidations === capturedInvalidations)
          return stamp;
        return read(normalize(key));
      }, name);
    },
    forget(key) {
      invalidations += 1;
      stamps.delete(normalize(key));
    },
    clear() {
      invalidations += 1;
      stamps.clear();
    },
    size() {
      return stamps.size;
    }
  };
}

// dist/scripts/lib/process-scan.mjs
import fs4 from "node:fs";
import os2 from "node:os";
import path4 from "node:path";
function runningOnWindows() {
  return process.platform === "win32";
}
var FIELD_COLUMNS = Object.freeze({
  pid: { wmi: "ProcessId", ps: "pid", token: "int" },
  ppid: { wmi: "ParentProcessId", ps: "ppid", token: "int" },
  ageMs: { wmi: "CreationDate", ps: "etime", token: "age" },
  // POSIX `ps rss` is KiB; `time` is cumulative [[dd-]hh:]mm:ss[.cc] or total
  // mm:ss[.cc] past 59 minutes.
  rssBytes: { wmi: "WorkingSetSize", ps: "rss", token: "int" },
  cpuTimeMs: { wmi: null, ps: "time", token: "cputime" },
  cpuKernel100ns: { wmi: "KernelModeTime", ps: null, token: "int" },
  cpuUser100ns: { wmi: "UserModeTime", ps: null, token: "int" },
  startedAt: { wmi: "CreationDate", ps: "lstart", token: "lstart" },
  pgid: { wmi: null, ps: "pgid", token: "int" },
  command: { wmi: "CommandLine", ps: "args", token: "tail" }
});
var FIELD_ORDER = Object.freeze(Object.keys(FIELD_COLUMNS));
var ALL_PROCESS_FIELDS = Object.freeze(["pid", "ppid", "command"]);
var FILTERABLE_COLUMNS = /* @__PURE__ */ new Set(["ProcessId", "Name", "CommandLine"]);
function windowsExe(name) {
  return path4.win32.join(process.env.SystemRoot ?? path4.win32.join("C:", "Windows"), "System32", name);
}
function posixPsPath() {
  try {
    if (fs4.existsSync("/bin/ps"))
      return "/bin/ps";
    if (fs4.existsSync("/usr/bin/ps"))
      return "/usr/bin/ps";
  } catch {
  }
  return "/bin/ps";
}
function normalizeProcessFields(fields) {
  const requested = new Set((fields ?? ALL_PROCESS_FIELDS).filter((field) => field in FIELD_COLUMNS));
  requested.add("pid");
  return FIELD_ORDER.filter((field) => requested.has(field));
}
function escapeWqlLikeValue(value) {
  return String(value).replaceAll("'", "''").replaceAll(/[%_]/g, (ch) => `[${ch}]`);
}
function escapeWqlStringValue(value) {
  return String(value).replaceAll("'", "''");
}
function assertPid(value) {
  const pid = Number(value);
  if (!Number.isInteger(pid) || pid <= 0) {
    throw new Error(`process filter: invalid pid ${String(value)}`);
  }
  return pid;
}
function wqlFilterExpression(filter) {
  const { column, op, values } = filter;
  if (!FILTERABLE_COLUMNS.has(column)) {
    throw new Error(`process filter: unsupported column ${String(column)}`);
  }
  const list = [...values];
  if (list.length === 0) {
    throw new Error(`process filter: ${column} filter has no values`);
  }
  if (column === "ProcessId") {
    return list.map((value) => `ProcessId=${assertPid(value)}`).join(" OR ");
  }
  if (op === "like") {
    return list.map((value) => `${column} LIKE '%${escapeWqlLikeValue(value)}%'`).join(" OR ");
  }
  return list.map((value) => `${column} = '${escapeWqlStringValue(value)}'`).join(" OR ");
}
function queryArgument(wql, filter) {
  if (!filter || filter.column === "ProcessId")
    return `"${wql}"`;
  const data = Buffer.from(wql, "utf8").toString("base64");
  return `([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${data}')))`;
}
function buildProcessQuery(fields = ALL_PROCESS_FIELDS, options = {}) {
  const layout = normalizeProcessFields(fields);
  const filter = options.filter;
  if (runningOnWindows()) {
    const windowsless = layout.filter((field) => !FIELD_COLUMNS[field].wmi);
    if (windowsless.length > 0) {
      throw new Error(`process query: ${windowsless.join(", ")} has no Windows CIM column`);
    }
    const columns2 = [
      ...new Set(layout.map((field) => FIELD_COLUMNS[field].wmi))
    ];
    const where = filter ? ` WHERE ${wqlFilterExpression(filter)}` : "";
    const excludeSelf = options.excludeSelfPid ? " | Where-Object { $_.ProcessId -ne $PID }" : "";
    const prelude = (layout.includes("ageMs") ? "$age = if ($_.CreationDate -is [datetime]) { [int64]((Get-Date) - $_.CreationDate).TotalMilliseconds } else { '' }; " : "") + (layout.includes("startedAt") ? "$st = if ($_.CreationDate -is [datetime]) { $_.CreationDate.ToUniversalTime().ToString('o') } else { '' }; " : "");
    const encoded = (expression) => `$([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes([string](${expression}))))`;
    const row = layout.map((field) => {
      if (field === "ageMs")
        return encoded("$age");
      if (field === "startedAt")
        return encoded("$st");
      return encoded(`$_.${FIELD_COLUMNS[field].wmi}`);
    }).join("`t");
    return {
      command: windowsExe("WindowsPowerShell\\v1.0\\powershell.exe"),
      args: [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        `Get-CimInstance -Query ${queryArgument(`SELECT ${columns2.join(",")} FROM Win32_Process${where}`, filter)}${excludeSelf} |ForEach-Object { ${prelude}"${row}" }`
      ],
      tabSeparated: true,
      fields: layout,
      serverSideFiltered: Boolean(filter)
    };
  }
  const unsupported = layout.filter((field) => !FIELD_COLUMNS[field].ps);
  if (unsupported.length > 0) {
    throw new Error(`process query: ${unsupported.join(", ")} has no POSIX ps column`);
  }
  if (layout.includes("startedAt") && process.platform === "linux") {
    throw new Error("process query: startedAt on Linux is read from /proc, not ps");
  }
  const columns = layout.map((field) => `${FIELD_COLUMNS[field].ps}=`).join(",");
  const pidFilter = filter && filter.column === "ProcessId" && filter.op === "eq" ? [...filter.values].map((value) => assertPid(value)) : null;
  return {
    command: posixPsPath(),
    args: pidFilter ? ["-p", pidFilter.join(","), "-o", columns] : ["-eo", columns],
    tabSeparated: false,
    fields: layout,
    serverSideFiltered: Boolean(pidFilter),
    // BSD `ps` formats `lstart` with strftime("%c") in the local zone, so
    // two readers with different locales or zones would print one process
    // two ways. Pinned, every reader prints the same text.
    ...layout.includes("startedAt") ? { env: posixStartEnv() } : {}
  };
}
function posixStartEnv() {
  return { ...process.env, LC_ALL: "C", TZ: "UTC0" };
}
function readLinuxProcessStart(pid) {
  try {
    const ticks = parseLinuxStatStart(fs4.readFileSync(`/proc/${assertPid(pid)}/stat`, "utf8"));
    const boot = fs4.readFileSync("/proc/sys/kernel/random/boot_id", "utf8").trim();
    const offset = readBoottimeOffsetTicks();
    return ticks === void 0 || offset === void 0 || !/^[0-9a-f-]{36}$/.test(boot) ? void 0 : `${Number(ticks) - offset}@${boot}`;
  } catch {
    return void 0;
  }
}
var USER_HZ = 100;
var NSEC_PER_TICK = 1e9 / USER_HZ;
var LINUX_DEFAULT_PAGE_SIZE = 4096;
function readBoottimeOffsetTicks() {
  let text;
  try {
    text = fs4.readFileSync("/proc/self/timens_offsets", "utf8");
  } catch (error) {
    return (
      /** @type {NodeJS.ErrnoException} */
      error.code === "ENOENT" ? 0 : void 0
    );
  }
  const match = /^boottime\s+(-?\d+)\s+(\d+)\s*$/m.exec(String(text));
  if (!match)
    return void 0;
  const nsec = Number(match[2]);
  if (nsec % NSEC_PER_TICK !== 0)
    return void 0;
  return Number(match[1]) * USER_HZ + nsec / NSEC_PER_TICK;
}
function parseLinuxStatFields(stat) {
  const text = String(stat ?? "");
  const close = text.lastIndexOf(")");
  if (close < 0)
    return void 0;
  const tail = text.slice(close + 1).trim();
  return tail.length > 0 ? tail.split(/\s+/) : void 0;
}
function parseLinuxStatStart(stat) {
  const fields = parseLinuxStatFields(stat);
  const start = fields?.[19];
  return /^\d+$/.test(start ?? "") ? start : void 0;
}
function parseLinuxStatUsage(stat) {
  const fields = parseLinuxStatFields(stat);
  if (!fields || fields.length <= 21)
    return void 0;
  const utimeTicks = parseNonNegativeInt(fields[11]);
  const stimeTicks = parseNonNegativeInt(fields[12]);
  const startTime = fields[19];
  const rssPages = parseNonNegativeInt(fields[21]);
  if (utimeTicks === void 0 || stimeTicks === void 0 || !/^\d+$/.test(startTime ?? "") || rssPages === void 0) {
    return void 0;
  }
  return {
    cpuTicks: utimeTicks + stimeTicks,
    rssPages,
    startTime
  };
}
function parseLinuxAuxv(buf, arch = process.arch, bigEndian = os2.endianness() === "BE") {
  const view = Buffer.isBuffer(buf) ? buf : Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength);
  const is32Bit = arch === "arm" || arch === "ia32" || arch === "mips" || arch === "mipsel";
  const ptrSize = is32Bit ? 4 : 8;
  let clkTck = USER_HZ;
  let pageSize = LINUX_DEFAULT_PAGE_SIZE;
  for (let offset = 0; offset + ptrSize * 2 <= view.byteLength; offset += ptrSize * 2) {
    const key = ptrSize === 8 ? Number(bigEndian ? view.readBigUInt64BE(offset) : view.readBigUInt64LE(offset)) : bigEndian ? view.readUInt32BE(offset) : view.readUInt32LE(offset);
    if (key === 0)
      break;
    const value = ptrSize === 8 ? Number(bigEndian ? view.readBigUInt64BE(offset + ptrSize) : view.readBigUInt64LE(offset + ptrSize)) : bigEndian ? view.readUInt32BE(offset + ptrSize) : view.readUInt32LE(offset + ptrSize);
    if (key === 6 && Number.isFinite(value) && value > 0)
      pageSize = value;
    if (key === 17 && Number.isFinite(value) && value > 0)
      clkTck = value;
  }
  return { clkTck, pageSize };
}
function readLinuxPidNamespace(pid) {
  try {
    return fs4.readlinkSync(`/proc/${assertPid(pid)}/ns/pid`);
  } catch {
    return void 0;
  }
}
function readLinuxEnvironmentVariable(pid, name) {
  let environ;
  try {
    environ = fs4.readFileSync(`/proc/${assertPid(pid)}/environ`, "utf8");
  } catch (error) {
    const code = (
      /** @type {NodeJS.ErrnoException} */
      error.code
    );
    return code === "ENOENT" || code === "ESRCH" ? { status: "gone" } : { status: "unreadable" };
  }
  const prefix = `${name}=`;
  const entry = environ.split("\0").find((item) => item.startsWith(prefix));
  return {
    status: "ok",
    value: entry === void 0 ? void 0 : entry.slice(prefix.length)
  };
}
function readLinuxGroupMembers(pgid) {
  const group = assertPid(pgid);
  const members = [];
  try {
    for (const name of fs4.readdirSync("/proc")) {
      if (!/^\d+$/.test(name))
        continue;
      let stat;
      try {
        stat = fs4.readFileSync(`/proc/${name}/stat`, "utf8");
      } catch (error) {
        const code = (
          /** @type {NodeJS.ErrnoException} */
          error.code
        );
        if (code === "ENOENT" || code === "ESRCH")
          continue;
        throw error;
      }
      const [state, , pgrp] = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
      if (Number(pgrp) === group && state !== "Z")
        members.push(Number(name));
    }
  } catch (error) {
    const code = (
      /** @type {NodeJS.ErrnoException} */
      error?.code
    );
    return { ok: false, code: code ?? String(error) };
  }
  return { ok: true, members };
}
function buildEnvironmentQuery(pids) {
  return {
    command: posixPsPath(),
    args: [
      "-E",
      "-ww",
      "-p",
      pids.map((pid) => assertPid(pid)).join(","),
      "-o",
      "pid=,command="
    ]
  };
}
function parseEnvironmentVariable(out, name) {
  const values = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  const duplicates = /* @__PURE__ */ new Set();
  const pattern = new RegExp(`(?:^|\\s)${name}=(\\S+)`);
  for (const line of String(out ?? "").split(/\r?\n/)) {
    const row = /^\s*(\d+)\s+(.*)$/.exec(line);
    if (!row)
      continue;
    const pid = Number(row[1]);
    if (duplicates.has(pid))
      continue;
    if (seen.has(pid)) {
      values.delete(pid);
      duplicates.add(pid);
      continue;
    }
    seen.add(pid);
    const value = pattern.exec(row[2]);
    if (value)
      values.set(pid, value[1]);
  }
  return { values, duplicates: [...duplicates] };
}
function parseNonNegativeInt(raw) {
  const token = String(raw ?? "").trim();
  if (!/^\d+$/.test(token))
    return void 0;
  const value = Number(token);
  return Number.isFinite(value) ? value : void 0;
}
function cpuTimeMsFromPosixTime(raw) {
  const token = String(raw ?? "").trim();
  const match = /^(?:(\d+)-)?(?:(\d+):)?(\d+):(\d+)(?:\.(\d{1,2}))?$/.exec(token);
  if (!match)
    return void 0;
  const [, daysText, hoursText, minutesText, secondsText, fractionText] = match;
  if (daysText !== void 0 && hoursText === void 0)
    return void 0;
  const days = daysText === void 0 ? 0 : Number(daysText);
  const hours = hoursText === void 0 ? 0 : Number(hoursText);
  const minutes = Number(minutesText);
  const seconds = Number(secondsText);
  const fraction = fractionText === void 0 ? 0 : Number(fractionText.padEnd(2, "0")) * 10;
  const clockMinutes = hoursText !== void 0 || daysText !== void 0;
  if (![days, hours, minutes, seconds, fraction].every(Number.isFinite) || clockMinutes && minutes >= 60 || seconds >= 60)
    return void 0;
  return (((days * 24 + hours) * 60 + minutes) * 60 + seconds) * 1e3 + fraction;
}
function ageMsFromPosixEtime(raw) {
  const token = String(raw ?? "").trim();
  if (!/^(?:\d+-)?(?:\d+:)?\d+:\d+$/.test(token))
    return void 0;
  let days = 0;
  let rest = token;
  const dash = rest.indexOf("-");
  if (dash >= 0) {
    days = Number(rest.slice(0, dash));
    rest = rest.slice(dash + 1);
  }
  const parts = rest.split(":").map(Number);
  if (parts.some((part) => !Number.isFinite(part)))
    return void 0;
  const [hours, minutes, seconds] = parts.length === 3 ? parts : [0, parts[0], parts[1]];
  return ((days * 24 + hours) * 60 * 60 + minutes * 60 + seconds) * 1e3;
}
function posixTokenPattern(field) {
  const token = FIELD_COLUMNS[field].token;
  if (token === "age")
    return "(\\S+)";
  if (token === "cputime")
    return "(\\S+)";
  if (token === "lstart")
    return "(\\S+\\s+\\S+\\s+\\d+\\s+\\d+:\\d+:\\d+\\s+\\d+)";
  return "(\\d+)";
}
var LSTART_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function isoFromLstart(raw) {
  const match = /^\w{3}\s+(\w{3})\s+(\d{1,2})\s+(\d{1,2}):(\d{2}):(\d{2})\s+(\d{4})$/.exec(String(raw ?? "").trim());
  if (!match)
    return void 0;
  const month = LSTART_MONTHS.indexOf(match[1]);
  if (month === -1)
    return void 0;
  const [day, hours, minutes, seconds, year] = [2, 3, 4, 5, 6].map((i) => Number(match[i]));
  return new Date(Date.UTC(year, month, day, hours, minutes, seconds)).toISOString();
}
function parseProcessTableWithCompleteness(out, tabSeparated, fields = ALL_PROCESS_FIELDS) {
  const layout = normalizeProcessFields(fields);
  const commandIndex = layout.indexOf("command");
  const positional = tabSeparated ? null : new RegExp(`^\\s*${layout.filter((field) => field !== "command").map((field) => posixTokenPattern(field)).join("\\s+")}${commandIndex === -1 ? "\\s*$" : "\\s+(.*)$"}`);
  const rows = [];
  let malformed = 0;
  for (const line of String(out ?? "").split(/\r?\n/)) {
    if (!line.trim())
      continue;
    let parts;
    if (tabSeparated) {
      const split = line.split("	").map((token) => Buffer.from(token, "base64").toString("utf8"));
      if (split.length < layout.length - (commandIndex === -1 ? 0 : 1)) {
        malformed++;
        continue;
      }
      parts = commandIndex === -1 ? split : [
        ...split.slice(0, commandIndex),
        split.slice(commandIndex).join("	")
      ];
    } else {
      const match = positional?.exec(line);
      if (!match) {
        malformed++;
        continue;
      }
      parts = match.slice(1);
    }
    const value = (field) => {
      const at = layout.indexOf(field);
      return at === -1 ? void 0 : parts[at];
    };
    const pidText = String(value("pid") ?? "").trim();
    if (pidText === "0")
      continue;
    const pid = Number(pidText);
    if (!Number.isInteger(pid) || pid <= 0) {
      malformed++;
      continue;
    }
    const ppid = Number(value("ppid"));
    const row = {
      pid,
      ppid: Number.isInteger(ppid) && ppid > 0 ? ppid : 0,
      command: value("command") ?? ""
    };
    for (const field of layout) {
      if (field === "pid" || field === "ppid" || field === "command")
        continue;
      const raw = value(field);
      if (field === "ageMs") {
        row.ageMs = tabSeparated ? parseNonNegativeInt(raw) : ageMsFromPosixEtime(raw ?? "");
      } else if (field === "startedAt") {
        row.startedAt = tabSeparated ? String(raw ?? "").trim() : isoFromLstart(raw ?? "");
      } else if (field === "rssBytes") {
        const kib = parseNonNegativeInt(raw);
        row.rssBytes = tabSeparated || kib === void 0 ? kib : kib * 1024;
      } else if (field === "cpuTimeMs") {
        row.cpuTimeMs = tabSeparated ? parseNonNegativeInt(raw) : cpuTimeMsFromPosixTime(raw ?? "");
      } else {
        row[field] = parseNonNegativeInt(raw);
      }
    }
    rows.push(row);
  }
  const counts = /* @__PURE__ */ new Map();
  for (const row of rows)
    counts.set(row.pid, (counts.get(row.pid) ?? 0) + 1);
  let duplicates = 0;
  for (const count of counts.values())
    if (count > 1)
      duplicates++;
  return {
    rows: rows.filter((row) => counts.get(row.pid) === 1),
    malformed,
    duplicates
  };
}

// dist/clients/child-unref.js
import { spawn as nodeSpawn } from "node:child_process";

// dist/clients/spawn-output-cap.js
var DEFAULT_MAX_OUTPUT_BYTES = 32 * 1024 * 1024;
function createBoundedOutputSink(maxBytes = DEFAULT_MAX_OUTPUT_BYTES) {
  let text = "";
  let retained = 0;
  let truncated = false;
  let observed = 0;
  return {
    append(chunk) {
      const part = typeof chunk === "string" ? chunk : chunk.toString();
      const bytes = Buffer.byteLength(part);
      observed += bytes;
      if (retained + bytes <= maxBytes) {
        retained += bytes;
        text += part;
        return;
      }
      truncated = true;
    },
    get text() {
      return text;
    },
    get truncated() {
      return truncated;
    },
    get observedBytes() {
      return observed;
    }
  };
}
function truncatedByOutputCap(result) {
  return result.outputTruncated === true && result.failure !== "timeout" && result.failure !== "aborted";
}
function killedForOutputCap(result) {
  return result.killedForOutputCap === true && result.failure !== "timeout" && result.failure !== "aborted";
}

// dist/clients/child-unref.js
function unrefChildAndPipes(child) {
  try {
    child.unref();
    for (const stream of [child.stdout, child.stderr, child.stdin]) {
      stream?.unref?.();
    }
  } catch {
  }
}
function spawnCollectStdoutResult(command, args, options, collectOptions = {}) {
  return new Promise((resolve8) => {
    let settled = false;
    let timingOut = false;
    let timer;
    const settle = (result) => {
      if (settled)
        return;
      settled = true;
      if (timer)
        clearTimeout(timer);
      resolve8(result);
    };
    try {
      const child = nodeSpawn(command, args, options);
      unrefChildAndPipes(child);
      const out = createBoundedOutputSink();
      child.stdout?.on("data", (chunk) => out.append(chunk));
      child.once("error", (error) => {
        if (timingOut)
          return;
        settle({
          stdout: "",
          status: "spawn-error",
          error,
          truncated: out.truncated
        });
      });
      child.once("close", (code, signal) => {
        if (timingOut)
          return;
        settle(code === 0 && signal === null ? { stdout: out.text, status: "ok", truncated: out.truncated } : {
          stdout: "",
          status: "exit-error",
          exitCode: code,
          exitSignal: signal,
          truncated: out.truncated
        });
      });
      const timeoutMs = collectOptions.timeoutMs;
      if (typeof timeoutMs === "number" && timeoutMs > 0) {
        timer = setTimeout(() => {
          timingOut = true;
          void terminateTimedOutChild(child, collectOptions.onTimeout).then((timeoutKill) => settle({
            stdout: out.text,
            status: "timeout",
            timeoutKill,
            truncated: out.truncated
          }));
        }, timeoutMs);
        timer.unref();
      }
    } catch (error) {
      settle({ stdout: "", status: "spawn-error", error, truncated: false });
    }
  });
}
async function terminateTimedOutChild(child, onTimeout) {
  if (onTimeout) {
    try {
      return await onTimeout(child);
    } catch {
      return "unverified";
    }
  }
  try {
    child.kill();
  } catch {
  }
  return "unverified";
}

// dist/clients/process-snapshot.js
var SNAPSHOT_REUSE_MS = 250;
var MAX_SNAPSHOT_ROWS = 4096;
var MAX_SNAPSHOT_WAITERS = 4096;
var DEFAULT_SCANNER_TIMEOUT_MS = 5e3;
var SNAPSHOT_FAMILY = "process-snapshot.scheduler";
var SNAPSHOT_VERSION = 1;
var snapshotGeneration = createGenerationSource("process-snapshot-scheduler", () => schedulerState());
var WINDOWS_FULL_FIELDS = [
  "pid",
  "ppid",
  "ageMs",
  "rssBytes",
  "cpuKernel100ns",
  "cpuUser100ns",
  "startedAt",
  "command"
];
function schedulerState() {
  return getProcessSingleton(SNAPSHOT_FAMILY, SNAPSHOT_VERSION, () => ({
    generation: 0,
    snapshot: null,
    flight: null,
    pending: [],
    microtaskQueued: false,
    ownStart: null,
    ownStartValue: void 0
  }));
}
function ownStartWaitSpent() {
  return schedulerState().ownStartWaitSpent === true;
}
function spendOwnStartWait() {
  schedulerState().ownStartWaitSpent = true;
}
function unavailableResult(generation, status = "unavailable", begunAt = Date.now()) {
  return {
    rows: [],
    status,
    serverSideFiltered: false,
    complete: false,
    truncated: false,
    begunAt,
    settledAt: Date.now(),
    generation
  };
}
function fieldsCover(acquired, requested) {
  const have = new Set(acquired);
  return requested.every((field) => field === "pid" || have.has(field));
}
function sameFilter(a, b) {
  if (a === void 0 || b === void 0)
    return a === b;
  return a.column === b.column && a.op === b.op && a.values.length === b.values.length && a.values.every((value, index) => String(value) === String(b.values[index]));
}
function covers(acquiredFields, acquiredFilter, requestFields, requestFilter) {
  if (!fieldsCover(acquiredFields, requestFields))
    return false;
  if (acquiredFilter === void 0)
    return true;
  return sameFilter(acquiredFilter, requestFilter);
}
function processImageName(command) {
  const trimmed = command.trimStart();
  let token;
  if (trimmed.startsWith('"')) {
    const end = trimmed.indexOf('"', 1);
    token = end >= 0 ? trimmed.slice(1, end) : trimmed.slice(1);
  } else {
    token = trimmed.split(/\s+/, 1)[0] ?? "";
  }
  const name = basenameForShape(token).toLowerCase();
  return process.platform !== "win32" || name.includes(".") ? name : `${name}.exe`;
}
function filterRows(rows, filter) {
  if (filter === void 0)
    return [...rows];
  if (filter.column === "ProcessId") {
    const pids = new Set(filter.values.map((value) => Number(value)));
    return rows.filter((row) => pids.has(row.pid));
  }
  if (filter.column === "Name") {
    const wanted = filter.values.map((value) => String(value).toLowerCase());
    return rows.filter((row) => {
      const name = processImageName(row.command);
      return filter.op === "like" ? wanted.some((value) => name.includes(value)) : wanted.includes(name);
    });
  }
  const needles = filter.values.map((value) => String(value).toLowerCase());
  return rows.filter((row) => {
    const command = row.command.toLowerCase();
    return filter.op === "like" ? needles.some((value) => command.includes(value)) : needles.includes(command);
  });
}
function projectRow(row, fields) {
  const out = { pid: row.pid, ppid: row.ppid, command: row.command };
  for (const field of fields) {
    if (field === "pid" || field === "ppid" || field === "command")
      continue;
    if (field === "ageMs" && row.ageMs !== void 0)
      out.ageMs = row.ageMs;
    else if (field === "rssBytes" && row.rssBytes !== void 0)
      out.rssBytes = row.rssBytes;
    else if (field === "cpuTimeMs" && row.cpuTimeMs !== void 0)
      out.cpuTimeMs = row.cpuTimeMs;
    else if (field === "cpuKernel100ns" && row.cpuKernel100ns !== void 0)
      out.cpuKernel100ns = row.cpuKernel100ns;
    else if (field === "cpuUser100ns" && row.cpuUser100ns !== void 0)
      out.cpuUser100ns = row.cpuUser100ns;
    else if (field === "startedAt" && row.startedAt !== void 0)
      out.startedAt = row.startedAt;
    else if (field === "pgid" && row.pgid !== void 0)
      out.pgid = row.pgid;
  }
  return out;
}
function projectResult(snapshot, waiter) {
  const applyLocalFilter = process.platform === "win32" || snapshot.filter === void 0 || snapshot.serverSideFiltered;
  const selected = applyLocalFilter ? filterRows(snapshot.rows, waiter.filter) : [...snapshot.rows];
  return {
    rows: selected.map((row) => projectRow(row, waiter.fields)),
    status: snapshot.status,
    exitCode: snapshot.exitCode,
    timeoutKill: snapshot.timeoutKill,
    serverSideFiltered: snapshot.filter !== void 0 && sameFilter(snapshot.filter, waiter.filter) && snapshot.serverSideFiltered,
    complete: snapshot.complete,
    truncated: snapshot.truncated,
    begunAt: snapshot.begunAt,
    settledAt: snapshot.settledAt,
    generation: snapshot.generation
  };
}
function settleWaiter(waiter, result) {
  if (waiter.done)
    return;
  waiter.done = true;
  if (waiter.timer)
    clearTimeout(waiter.timer);
  waiter.detach?.();
  waiter.resolve(result);
}
function recordCap(subject, reason) {
  incrementDegradationCount({
    kind: "process-snapshot-cap-reached",
    subject,
    reason
  });
}
function totalWaiters(state) {
  return state.pending.length + (state.flight?.waiters.length ?? 0);
}
function attachWaiterToFlight(flight, waiter) {
  flight.waiters.push(waiter);
}
function acquireSnapshot(request, options, purpose) {
  const state = schedulerState();
  const now = Date.now();
  const observedAfter = options.observedAfter ?? (purpose === "discovery" || purpose === "usage" ? 0 : now);
  const fields = request.fields.includes("pid") ? [...request.fields] : ["pid", ...request.fields];
  const filter = request.filter;
  const ttlOnly = purpose === "discovery" || purpose === "usage";
  if (options.signal?.aborted)
    return Promise.resolve(unavailableResult(snapshotGeneration.current()));
  if (process.platform === "win32" && !fieldsCover(WINDOWS_FULL_FIELDS, fields)) {
    recordCap("fields", "Windows process snapshot does not cover the requested fields");
    return Promise.resolve(unavailableResult(snapshotGeneration.current()));
  }
  if (ttlOnly && state.snapshot) {
    const snapshot = state.snapshot;
    const reuseWindowMs = now - snapshot.begunAt;
    if (snapshot.complete && snapshot.status === "ok" && reuseWindowMs >= 0 && reuseWindowMs <= SNAPSHOT_REUSE_MS && snapshot.begunAt >= observedAfter && snapshot.excludeSelfPid === (request.excludeSelfPid === true) && covers(snapshot.fields, snapshot.filter, fields, filter)) {
      const waiter = {
        fields,
        excludeSelfPid: request.excludeSelfPid === true,
        filter,
        purpose,
        timeoutMs: options.timeoutMs,
        onTimeout: options.onTimeout,
        observedAfter,
        resolve: () => {
        },
        done: false
      };
      return Promise.resolve(projectResult(snapshot, waiter));
    }
    if (reuseWindowMs > SNAPSHOT_REUSE_MS || reuseWindowMs < 0)
      state.snapshot = null;
  }
  return new Promise((resolve8) => {
    const waiter = {
      fields,
      excludeSelfPid: request.excludeSelfPid === true,
      filter,
      purpose,
      timeoutMs: options.timeoutMs,
      onTimeout: options.onTimeout,
      observedAfter,
      resolve: resolve8,
      done: false
    };
    const flight = state.flight;
    const waiterHasBudget = Number.isFinite(waiter.timeoutMs) && waiter.timeoutMs > 0;
    const waiterDeadline = now + waiter.timeoutMs;
    const compatible = flight !== null && flight.begunAt >= waiter.observedAfter && waiter.excludeSelfPid === flight.excludeSelfPid && covers(flight.fields, flight.filter, fields, filter) && (!waiterHasBudget || waiterDeadline <= flight.deadline);
    if (totalWaiters(state) >= MAX_SNAPSHOT_WAITERS) {
      recordCap("waiters", `process snapshot waiter bound (${MAX_SNAPSHOT_WAITERS}) reached; request unavailable`);
      settleWaiter(waiter, unavailableResult(snapshotGeneration.current()));
      return;
    }
    const signal = options.signal;
    const abort = () => settleWaiter(waiter, unavailableResult(snapshotGeneration.current()));
    waiter.detach = () => {
      const pendingIndex = state.pending.indexOf(waiter);
      if (pendingIndex >= 0)
        state.pending.splice(pendingIndex, 1);
      const flightWaiters = state.flight?.waiters;
      const flightIndex = flightWaiters?.indexOf(waiter) ?? -1;
      if (flightIndex >= 0)
        flightWaiters?.splice(flightIndex, 1);
      signal?.removeEventListener("abort", abort);
      if (pendingIndex >= 0 && state.pending.length === 0) {
        logLatency({
          type: "phase",
          phase: "process_snapshot_query",
          filePath: "",
          durationMs: Date.now() - now,
          metadata: {
            generation: snapshotGeneration.current(),
            platform: process.platform,
            outcome: signal?.aborted ? "aborted" : "timeout",
            queried: false,
            waiters: 0
          }
        });
      }
    };
    signal?.addEventListener("abort", abort, { once: true });
    if (waiterHasBudget) {
      waiter.deadline = waiterDeadline;
      waiter.timer = setTimeout(() => {
        const active = state.flight;
        if (active?.waiters.includes(waiter) && active.deadline <= (waiter.deadline ?? now))
          return;
        settleWaiter(waiter, unavailableResult(snapshotGeneration.current(), "timeout", now));
      }, waiter.timeoutMs);
      waiter.timer.unref?.();
    }
    if (compatible && flight) {
      attachWaiterToFlight(flight, waiter);
      return;
    }
    state.pending.push(waiter);
    if (!state.microtaskQueued && state.flight === null) {
      state.microtaskQueued = true;
      queueMicrotask(() => {
        state.microtaskQueued = false;
        flushPending(state);
      });
    }
  });
}
function flushPending(state) {
  if (state.flight || state.pending.length === 0)
    return;
  const first = state.pending[0];
  if (!first)
    return;
  const windows = process.platform === "win32";
  const shapeFields = windows ? WINDOWS_FULL_FIELDS : first.fields;
  const shapeFilter = windows ? void 0 : first.filter;
  const shapeExcludeSelfPid = first.excludeSelfPid;
  const batch = [];
  const remaining = [];
  for (const waiter of state.pending) {
    if (waiter.done)
      continue;
    if (waiter.excludeSelfPid === shapeExcludeSelfPid && covers(shapeFields, shapeFilter, waiter.fields, waiter.filter))
      batch.push(waiter);
    else
      remaining.push(waiter);
  }
  state.pending = remaining;
  if (batch.length === 0) {
    if (remaining.length > 0)
      queueMicrotask(() => flushPending(state));
    return;
  }
  const generation = snapshotGeneration.bump();
  const flightHandle = snapshotGeneration.capture();
  const begunAt = Date.now();
  const waiterTimeouts = batch.map((waiter) => Number.isFinite(waiter.timeoutMs) && waiter.timeoutMs > 0 ? waiter.timeoutMs : 0);
  const timeoutMs = Math.max(0, ...waiterTimeouts) > 0 ? Math.max(...waiterTimeouts) : DEFAULT_SCANNER_TIMEOUT_MS;
  const deadlines = batch.map((waiter) => waiter.deadline).filter((deadline2) => deadline2 !== void 0);
  const deadline = deadlines.length > 0 ? Math.max(...deadlines) : begunAt + DEFAULT_SCANNER_TIMEOUT_MS;
  const scanTimeoutMs = Math.max(1, deadline - begunAt);
  const timeoutOwner = batch.find((w) => w.timeoutMs === timeoutMs && w.onTimeout) ?? batch.find((w) => w.onTimeout);
  const flight = {
    generation,
    begunAt,
    fields: shapeFields,
    excludeSelfPid: shapeExcludeSelfPid,
    filter: shapeFilter,
    waiters: [],
    timeoutMs,
    deadline: begunAt + scanTimeoutMs,
    onTimeout: timeoutOwner?.onTimeout
  };
  state.flight = flight;
  for (const waiter of batch)
    attachWaiterToFlight(flight, waiter);
  void runAcquisition(shapeFields, shapeFilter, scanTimeoutMs, flight.onTimeout, shapeExcludeSelfPid).then((raw) => {
    const finishedAt = Date.now();
    const snapshot = {
      generation,
      rows: raw.rows,
      fields: shapeFields,
      excludeSelfPid: shapeExcludeSelfPid,
      filter: shapeFilter,
      status: raw.status,
      exitCode: raw.exitCode,
      timeoutKill: raw.timeoutKill,
      serverSideFiltered: windows ? false : raw.serverSideFiltered,
      complete: raw.complete,
      truncated: raw.truncated,
      begunAt,
      settledAt: finishedAt
    };
    if (flightHandle.isCurrent() && raw.status === "ok" && raw.complete) {
      state.snapshot = snapshot;
    }
    const purposes = {};
    for (const waiter of flight.waiters) {
      purposes[waiter.purpose] = (purposes[waiter.purpose] ?? 0) + 1;
    }
    logLatency({
      type: "phase",
      phase: "process_snapshot_query",
      filePath: "",
      durationMs: finishedAt - begunAt,
      metadata: {
        generation,
        platform: process.platform,
        purposes,
        rows: raw.rows.length,
        status: raw.status,
        complete: raw.complete,
        truncated: raw.truncated,
        queryStartedAt: begunAt,
        querySettledAt: finishedAt,
        waiters: flight.waiters.length,
        outcome: raw.complete ? "ok" : raw.status,
        queried: true,
        teardown: raw.timeoutKill ?? null
      }
    });
    for (const waiter of flight.waiters.slice()) {
      if (waiter.done)
        continue;
      settleWaiter(waiter, projectResult(snapshot, waiter));
    }
    if (state.flight === flight)
      state.flight = null;
    if (state.pending.length > 0)
      queueMicrotask(() => flushPending(state));
  });
}
async function runAcquisition(fields, filter, timeoutMs, onTimeout, excludeSelfPid) {
  let query;
  try {
    query = buildProcessQuery(fields, {
      ...filter ? { filter } : {},
      ...process.platform === "win32" && (excludeSelfPid || filter !== void 0) ? { excludeSelfPid: true } : {}
    });
  } catch {
    return {
      rows: [],
      status: "spawn-error",
      serverSideFiltered: false,
      truncated: false,
      complete: false
    };
  }
  const result = await spawnCollectStdoutResult(query.command, query.args, {
    shell: false,
    windowsHide: true,
    stdio: ["ignore", "pipe", "ignore"],
    env: query.env
  }, { timeoutMs, ...onTimeout ? { onTimeout } : {} });
  const parsed = parseProcessTableWithCompleteness(result.stdout, query.tabSeparated, query.fields);
  if (parsed.duplicates > 0) {
    recordDegradationOnce({
      kind: "process-snapshot-duplicate-pid",
      subject: "table",
      reason: `process table carried ${parsed.duplicates} duplicate pid(s); acquisition unavailable`
    });
  }
  let status = result.status;
  let rows = parsed.rows;
  let complete = result.status === "ok" && !result.truncated && parsed.malformed === 0 && parsed.duplicates === 0;
  if (rows.length > MAX_SNAPSHOT_ROWS) {
    recordCap("rows", `process snapshot row bound (${MAX_SNAPSHOT_ROWS}) exceeded; acquisition unavailable`);
    rows = [];
    status = "unavailable";
    complete = false;
  } else if (result.status === "ok" && !complete) {
    status = "unavailable";
  }
  return {
    rows,
    status,
    exitCode: result.exitCode,
    timeoutKill: result.timeoutKill,
    serverSideFiltered: query.serverSideFiltered,
    truncated: result.truncated,
    complete
  };
}
function queryProcessTable(request, options) {
  return acquireSnapshot(request, options, options.purpose ?? "discovery");
}
function validPids(pids) {
  return [...new Set(pids.filter((p) => Number.isInteger(p) && p > 0))];
}
async function queryProcessIdentities(pids, options) {
  const valid = validPids(pids);
  const identities = /* @__PURE__ */ new Map();
  if (valid.length === 0)
    return { identities, status: "ok", complete: true };
  const linux = process.platform === "linux";
  const result = await acquireSnapshot({
    fields: linux ? ["pid", "command"] : ["pid", "startedAt", "command"],
    filter: { column: "ProcessId", op: "eq", values: valid }
  }, {
    ...options,
    purpose: options.purpose ?? "identity",
    observedAfter: options.observedAfter ?? Date.now()
  }, options.purpose ?? "identity");
  for (const row of result.rows) {
    const start = linux ? readLinuxProcessStart(row.pid) : row.startedAt;
    identities.set(row.pid, {
      command: row.command,
      start: start ? start : void 0
    });
  }
  return { identities, status: result.status, complete: result.complete };
}
var OWNER_TAG_ENV = "PI_LENS_OWNER";
function formatOwnerTag(tag) {
  return `${tag.pid}:${tag.start}`;
}
function parseOwnerTag(value) {
  const match = /^(\d+):(\d+@[0-9a-f-]{36}|\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)$/.exec(value ?? "");
  if (!match)
    return void 0;
  const [, pidText = "", start = ""] = match;
  const pid = Number(pidText);
  return pid > 0 ? { pid, start } : void 0;
}
async function ownerTagForChildren(options) {
  if (process.platform === "win32")
    return void 0;
  const start = await ownProcessStart(options);
  return start === void 0 ? void 0 : formatOwnerTag({ pid: process.pid, start });
}
async function readOwnerTags(pids, options) {
  const tags = /* @__PURE__ */ new Map();
  const valid = validPids(pids);
  if (valid.length === 0 || process.platform === "win32")
    return { tags, status: "ok" };
  if (process.platform === "linux")
    return { ...readLinuxOwnerTags(valid), status: "ok" };
  const query = buildEnvironmentQuery(valid);
  const result = await spawnCollectStdoutResult(query.command, query.args, { shell: false, windowsHide: true, stdio: ["ignore", "pipe", "ignore"] }, options);
  const parsed = parseEnvironmentVariable(result.stdout, OWNER_TAG_ENV);
  for (const [pid, value] of parsed.values) {
    const tag = parseOwnerTag(value);
    if (tag)
      tags.set(pid, tag);
  }
  return {
    tags,
    status: result.status === "exit-error" ? "ok" : result.status,
    ...parsed.duplicates.length > 0 ? { unreadable: parsed.duplicates } : {}
  };
}
function readLinuxOwnerTags(pids) {
  const tags = /* @__PURE__ */ new Map();
  const unreadable = [];
  const own = ownPidNamespace();
  for (const pid of pids) {
    const read = readLinuxEnvironmentVariable(pid, OWNER_TAG_ENV);
    if (read.status === "unreadable")
      unreadable.push(pid);
    if (read.status !== "ok")
      continue;
    const namespace = readLinuxPidNamespace(pid);
    if (namespace === void 0 || namespace !== own)
      continue;
    const tag = parseOwnerTag(read.value);
    if (tag)
      tags.set(pid, tag);
  }
  return { tags, unreadable };
}
function judgeGroupOwner(group, owner, self = process.pid) {
  const { members, tags, unreadable } = group;
  if (members.includes(self))
    return "foreign";
  const proven = members.some((pid) => {
    const tag = tags.get(pid);
    return tag?.pid === owner.pid && tag.start === owner.start;
  });
  if (proven)
    return "owned";
  return members.some((pid) => unreadable.includes(pid)) ? "unconfirmed" : "foreign";
}
function judgeLinuxGroup(pgid, owner) {
  const walk = readLinuxGroupMembers(pgid);
  if (!walk.ok) {
    recordDegradationOnce({
      kind: "process-group-walk-failed",
      subject: "linux-proc",
      reason: `the /proc walk for process group ${pgid} failed (${walk.code}); the group is held and not signalled`
    });
    return "unconfirmed";
  }
  const { members } = walk;
  if (members.length === 0)
    return "empty";
  if (owner === void 0)
    return "unconfirmed";
  return judgeGroupOwner({ members, ...readLinuxOwnerTags(members) }, owner);
}
function isInPidNamespace(entry, namespace) {
  return entry.pidNamespace === void 0 || entry.pidNamespace === namespace;
}
function ownPidNamespace() {
  return process.platform === "linux" ? readLinuxPidNamespace(process.pid) : void 0;
}
function ownProcessStart(options) {
  if (process.platform === "linux")
    return Promise.resolve(readLinuxProcessStart(process.pid));
  const state = schedulerState();
  if (state.ownStartValue !== void 0)
    return Promise.resolve(state.ownStartValue);
  if (state.ownStart)
    return state.ownStart;
  const promise = readProcessStart(process.pid, {
    ...options,
    purpose: "identity",
    observedAfter: 0
  }).then((start) => {
    if (start === void 0)
      state.ownStart = null;
    else {
      state.ownStartValue = start;
      state.ownStart = promise;
    }
    return start;
  });
  state.ownStart = promise;
  return promise;
}
async function readProcessStart(pid, options) {
  if (process.platform === "linux")
    return readLinuxProcessStart(pid);
  const result = await queryProcessIdentities([pid], {
    ...options,
    purpose: options.purpose ?? "identity",
    observedAfter: options.observedAfter ?? Date.now()
  });
  return result.identities.get(pid)?.start;
}
function ownProcessStartIfKnown() {
  if (process.platform === "linux")
    return readLinuxProcessStart(process.pid);
  return schedulerState().ownStartValue;
}

// dist/clients/pid-liveness.js
function realIsPidAlive(pid) {
  if (!Number.isFinite(pid) || pid <= 0)
    return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    const code = err?.code;
    if (code === "ESRCH")
      return false;
    if (code !== "EPERM") {
      recordDegradationOnce({
        kind: "pid-liveness-unprobeable",
        subject: String(code ?? "unknown"),
        reason: `process.kill(pid, 0) threw ${String(code ?? "an error without a code")}; read as alive`
      });
    }
    return true;
  }
}
function realIsProcessGroupGone(pgid) {
  try {
    process.kill(-pgid, 0);
    return false;
  } catch (err) {
    return err?.code === "ESRCH";
  }
}

// dist/clients/generation-lock.js
import { randomInt } from "node:crypto";
import * as fs5 from "node:fs";
import * as path5 from "node:path";
var GENERATION = /^lock\.(\d+)(\.released)?$/;
function pidFileOwner(file) {
  try {
    const pid = Number(fs5.readFileSync(file, "utf8").trim().split(/\s+/)[0]);
    return Number.isInteger(pid) && pid > 0 ? pid : void 0;
  } catch {
    return void 0;
  }
}
function pidFileIsStale(file, staleMs) {
  try {
    const stat = fs5.statSync(file);
    if (Date.now() - stat.mtimeMs > staleMs)
      return true;
    const pid = pidFileOwner(file);
    return pid !== void 0 && !realIsPidAlive(pid);
  } catch {
    return false;
  }
}
function isLockContention(error) {
  const code = error?.code;
  return code === "EEXIST" || code === "EPERM" || code === "EBUSY";
}
function generationPath(dir, generation) {
  return path5.join(dir, `lock.${generation}`);
}
function releasedName(generation) {
  return `lock.${generation}.released`;
}
function topGeneration(entries) {
  let top = 0;
  for (const name of entries) {
    const match = GENERATION.exec(name);
    if (match && !match[2])
      top = Math.max(top, Number(match[1]));
  }
  return top;
}
function removeBelowPredecessor(dir, entries, generation) {
  for (const name of entries) {
    const match = GENERATION.exec(name);
    if (!match || Number(match[1]) + 1 >= generation)
      continue;
    try {
      fs5.unlinkSync(path5.join(dir, name));
    } catch {
    }
  }
}
function recordGenerationTakeover(hold) {
  incrementDegradationCount({
    kind: "generation-lock-stale-takeover",
    subject: path5.resolve(hold.dir),
    reason: `took over lock generation ${hold.generation - 1} from a dead or aged-out holder`
  });
}
function recordLegacyLockHeld(legacyPath) {
  incrementDegradationCount({
    kind: "generation-lock-legacy-held",
    subject: path5.resolve(legacyPath),
    reason: `backed off: ${path5.basename(legacyPath)} is held by another writer (one from before #3476, or a holder past the generation lease)`
  });
}
function releaseGeneration(hold) {
  const marker = path5.join(hold.dir, releasedName(hold.generation));
  try {
    fs5.writeFileSync(marker, "", { flag: "wx" });
  } catch (error) {
    if (isPlainFile(marker))
      return;
    incrementDegradationCount({
      kind: "generation-lock-release-unmarked",
      subject: path5.resolve(hold.dir),
      reason: `could not create the release marker of lock generation ${hold.generation} (${error.code ?? "unknown"})`
    });
  }
}
function isPlainFile(file) {
  try {
    return fs5.lstatSync(file).isFile();
  } catch {
    return false;
  }
}
function heartbeatIntervalMs(leaseMs) {
  return Math.max(1e3, Math.floor(leaseMs / 4));
}
function startGenerationHeartbeat(hold, intervalMs) {
  const file = generationPath(hold.dir, hold.generation);
  const timer = setInterval(() => {
    try {
      const now = /* @__PURE__ */ new Date();
      fs5.utimesSync(file, now, now);
    } catch {
    }
  }, intervalMs);
  timer.unref();
  return { stop: () => clearInterval(timer) };
}
function ownsTopGeneration(hold) {
  try {
    const entries = fs5.readdirSync(hold.dir);
    if (entries.includes(releasedName(hold.generation)))
      return false;
    return topGeneration(entries) === hold.generation;
  } catch {
    return false;
  }
}
function tryAcquireGeneration(dir, staleMs) {
  fs5.mkdirSync(dir, { recursive: true });
  const listed = fs5.readdirSync(dir);
  const top = topGeneration(listed);
  const free = top === 0 || listed.includes(releasedName(top));
  if (!free && !pidFileIsStale(generationPath(dir, top), staleMs)) {
    return void 0;
  }
  const hold = { dir, generation: top + 1, tookOverStale: !free };
  try {
    fs5.writeFileSync(generationPath(dir, hold.generation), `${process.pid} ${Date.now()}
`, { flag: "wx" });
  } catch (error) {
    if (isLockContention(error))
      return void 0;
    throw error;
  }
  let entries;
  try {
    entries = fs5.readdirSync(dir);
  } catch (cause) {
    releaseGeneration(hold);
    throw cause;
  }
  if (topGeneration(entries) > hold.generation) {
    releaseGeneration(hold);
    return void 0;
  }
  removeBelowPredecessor(dir, entries, hold.generation);
  return hold;
}
var timedOutHolders = new BoundedFifoMap(16);
function topGenerationHolder(dir) {
  try {
    const top = topGeneration(fs5.readdirSync(dir));
    return `lock.${top} ${fs5.readFileSync(generationPath(dir, top), "utf8").trim()}`;
  } catch {
    return void 0;
  }
}
function withGenerationLockSync(dir, timing, op) {
  const deadline = Date.now() + timing.waitMs;
  const timedOutHolder = timedOutHolders.get(dir);
  for (; ; ) {
    let hold;
    try {
      hold = tryAcquireGeneration(dir, timing.staleMs);
    } catch (cause) {
      return { held: false, cause };
    }
    if (hold) {
      if (hold.tookOverStale)
        recordGenerationTakeover(hold);
      try {
        return { held: true, value: op() };
      } finally {
        releaseGeneration(hold);
      }
    }
    if (timedOutHolder !== void 0 && topGenerationHolder(dir) === timedOutHolder) {
      recordDegradationOnce({
        kind: "generation-lock-wait-skipped",
        subject: dir,
        reason: `did not wait: ${timedOutHolder} still holds the lock after an earlier wait ran out`
      });
      return { held: false };
    }
    if (Date.now() >= deadline) {
      timedOutHolders.set(dir, topGenerationHolder(dir));
      return { held: false };
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, randomInt(5, 26));
  }
}

// dist/clients/instance-registry.js
import * as fs10 from "node:fs";
import * as path12 from "node:path";

// dist/clients/file-utils.js
import * as fs8 from "node:fs";
import { createHash, randomBytes } from "node:crypto";
import * as os4 from "node:os";
import * as path10 from "node:path";

// dist/clients/git-tracked-ignore.js
import { isAbsolute as isAbsolute4, join as join7 } from "node:path";

// dist/clients/safe-spawn.js
import { spawn, spawnSync } from "node:child_process";
import * as fs7 from "node:fs";
import * as path8 from "node:path";

// dist/clients/git-own-programs.js
var GIT_GLOBAL_OPTIONS_WITH_VALUE = /* @__PURE__ */ new Set([
  "-C",
  "-c",
  "--config-env",
  "--git-dir",
  "--work-tree",
  "--exec-path",
  "--namespace"
]);
var GIT_GLOBAL_OPTIONS_WITH_INLINE_VALUE = [
  "--config-env",
  "--git-dir",
  "--work-tree",
  "--exec-path",
  "--namespace"
];
function gitVerbIndex(gitTokens) {
  let i = 1;
  while (i < gitTokens.length && gitTokens[i].startsWith("-")) {
    const option = gitTokens[i];
    if (["--help", "-h", "--version", "-v", "-V"].includes(option)) {
      return void 0;
    }
    if (option === "--")
      return i + 1 < gitTokens.length ? i + 1 : void 0;
    if (["-C", "-c"].some((prefix) => option.startsWith(prefix) && option.length > prefix.length)) {
      i += 1;
      continue;
    }
    if (GIT_GLOBAL_OPTIONS_WITH_INLINE_VALUE.some((prefix) => option.startsWith(`${prefix}=`))) {
      i += 1;
      continue;
    }
    i += GIT_GLOBAL_OPTIONS_WITH_VALUE.has(option) ? 2 : 1;
  }
  return i < gitTokens.length ? i : void 0;
}
var STARTS_NOTHING = {};
var STAGES = { readsNames: true, noSubmodules: true };
var GIT_COMMANDS = /* @__PURE__ */ new Map([
  ["cat-file", STARTS_NOTHING],
  ["check-attr", STARTS_NOTHING],
  ["config", STARTS_NOTHING],
  ["for-each-ref", STARTS_NOTHING],
  ["ls-files", STARTS_NOTHING],
  ["rev-parse", STARTS_NOTHING],
  ["hash-object", { readsNames: true }],
  ["status", { readsNames: true, options: ["--ignore-submodules=dirty"] }],
  [
    "diff",
    {
      readsNames: true,
      options: ["--no-ext-diff", "--no-textconv", "--ignore-submodules=dirty"]
    }
  ],
  ["add", STAGES],
  ["commit", STAGES],
  ["mv", STAGES],
  ["rm", STAGES],
  ["update-index", STAGES]
]);
var NO_GIT_HOOKS = ["core.hooksPath", "/dev/null"];
var NO_GIT_TRANSPORT = { GIT_ALLOW_PROTOCOL: "none" };
function commandOf(args) {
  const index = gitVerbIndex(["git", ...args]);
  const at = index === void 0 ? -1 : index - 1;
  return { at, rule: GIT_COMMANDS.get(args[at] ?? "") };
}
function nameIn(key, section) {
  const end = key.lastIndexOf(".");
  return key.startsWith(`${section}.`) && end > section.length ? key.slice(section.length + 1, end) : void 0;
}
function isLfsRecord(key) {
  return key === "lfs.repositoryformatversion" || key.endsWith(".locksverify") || key.endsWith(".access");
}
function settingsAgainst(keys) {
  const filters = /* @__PURE__ */ new Set();
  const settings = /* @__PURE__ */ new Map();
  for (const key of keys) {
    const filter = nameIn(key, "filter");
    if (filter !== void 0)
      filters.add(filter);
    if (key.startsWith("lfs.") && !isLfsRecord(key))
      filters.add("lfs");
    if (key === "interactive.difffilter")
      settings.set(key, "");
    const trailer = nameIn(key, "trailer");
    if (trailer !== void 0) {
      settings.set(`trailer.${trailer}.command`, "");
      settings.set(`trailer.${trailer}.cmd`, "");
    }
    const driver = nameIn(key, "diff");
    if (driver !== void 0)
      settings.set(`diff.${driver}.textconv`, "");
    const hook = nameIn(key, "hook");
    if (hook !== void 0)
      settings.set(`hook.${hook}.event`, "");
  }
  for (const filter of filters) {
    for (const program of ["clean", "smudge", "process"])
      settings.set(`filter.${filter}.${program}`, "");
    settings.set(`filter.${filter}.required`, "false");
  }
  return { settings: [...settings], filtersOff: [...filters] };
}
function planUntrustedGit(args, ownKeys) {
  const { at, rule } = commandOf(args);
  if (!rule || rule.readsNames && !ownKeys)
    return void 0;
  return {
    args: [
      ...args.slice(0, at + 1),
      ...rule.options ?? [],
      ...args.slice(at + 1)
    ],
    ...settingsAgainst(ownKeys ?? [])
  };
}
var SHARED_SCOPES = /* @__PURE__ */ new Set([
  "system",
  "global",
  "command"
]);
async function readOwnGitKeys(args, read) {
  const { at, rule } = commandOf(args);
  if (!rule?.readsNames)
    return void 0;
  const globals = args.slice(0, at);
  if (rule.noSubmodules) {
    const index = await read([
      ...globals,
      "--no-literal-pathspecs",
      "ls-files",
      "--stage",
      "-z",
      "--",
      ":/"
    ]);
    if (index === void 0 || index.split("\0").some((entry) => entry.startsWith("160000 ")))
      return void 0;
  }
  const listed = await read([
    ...globals,
    "config",
    "--list",
    "--includes",
    "--show-scope",
    "--name-only",
    "-z"
  ]);
  if (listed === void 0 || listed.includes("\uFFFD"))
    return void 0;
  const fields = listed.split("\0");
  const keys = [];
  for (let i = 0; i + 1 < fields.length; i += 2)
    if (!SHARED_SCOPES.has(fields[i] ?? ""))
      keys.push(fields[i + 1] ?? "");
  return keys;
}

// dist/clients/resource-sampler.js
import { readFile } from "node:fs/promises";

// dist/clients/instance-reaper.js
import { spawn as nodeSpawn2 } from "node:child_process";
import * as path7 from "node:path";

// dist/clients/bounded-pid-file-lock.js
import { randomUUID } from "node:crypto";
import * as fs6 from "node:fs";
import fsp from "node:fs/promises";
import path6 from "node:path";
var waitArray = new Int32Array(new SharedArrayBuffer(4));
var UNREADABLE_LOCK_STALE_MS = 5e3;
function generationDir(lockPath) {
  return `${lockPath}s`;
}
function boundedLockIsStale(lockPath) {
  const [pidText] = fs6.readFileSync(lockPath, "utf8").split(":", 1);
  const pid = Number.parseInt(pidText ?? "", 10);
  if (Number.isSafeInteger(pid) && pid > 0)
    return !realIsPidAlive(pid);
  return Date.now() - fs6.statSync(lockPath).mtimeMs > UNREADABLE_LOCK_STALE_MS;
}
function quarantinePath(lockPath, token) {
  return `${lockPath}.quarantine-${process.pid}-${token}`;
}
async function restoreQuarantinedLock(lockPath, quarantined) {
  try {
    await fsp.rename(quarantined, lockPath);
  } catch {
  }
}
async function releaseQuarantineLock(lockPath, token) {
  const quarantined = quarantinePath(lockPath, `release-${token}`);
  let renamed = false;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      await fsp.rename(lockPath, quarantined);
      renamed = true;
      break;
    } catch (error) {
      if (error.code !== "ENOENT" || attempt === 2)
        return;
      await new Promise((resolve8) => setImmediate(resolve8));
    }
  }
  if (!renamed)
    return;
  try {
    const owner = JSON.parse(await fsp.readFile(path6.join(quarantined, "owner.json"), "utf8"));
    if (owner.token === token) {
      await fsp.rm(quarantined, { recursive: true, force: true });
    } else {
      await restoreQuarantinedLock(lockPath, quarantined);
    }
  } catch {
    await restoreQuarantinedLock(lockPath, quarantined);
  }
}
function quarantineOwnerIsStale(owner, staleMs) {
  const pidUsable = Number.isInteger(owner.pid) && owner.pid > 0;
  if (pidUsable && !realIsPidAlive(owner.pid))
    return true;
  return Number.isFinite(owner.createdAt) && Date.now() - owner.createdAt > staleMs;
}
async function reclaimQuarantineLock(lockPath, staleMs) {
  const quarantined = quarantinePath(lockPath, `reclaim-${Date.now()}-${randomUUID()}`);
  try {
    await fsp.rename(lockPath, quarantined);
  } catch {
    return false;
  }
  let stale = false;
  try {
    const owner = JSON.parse(await fsp.readFile(path6.join(quarantined, "owner.json"), "utf8"));
    stale = quarantineOwnerIsStale(owner, staleMs);
  } catch {
    try {
      stale = Date.now() - (await fsp.stat(quarantined)).mtimeMs > staleMs;
    } catch {
      stale = false;
    }
  }
  if (stale) {
    await fsp.rm(quarantined, { recursive: true, force: true });
    return true;
  }
  await restoreQuarantinedLock(lockPath, quarantined);
  return false;
}
async function tryAcquireQuarantineLock(lockPath, staleMs) {
  const owner = {
    pid: process.pid,
    createdAt: Date.now(),
    token: `${process.pid}-${Date.now()}-${randomUUID()}`
  };
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      await fsp.mkdir(lockPath);
      try {
        await fsp.writeFile(path6.join(lockPath, "owner.json"), JSON.stringify(owner), "utf8");
      } catch (error) {
        await fsp.rm(lockPath, { recursive: true, force: true }).catch(() => {
        });
        throw error;
      }
      return () => releaseQuarantineLock(lockPath, owner.token);
    } catch (error) {
      if (error.code !== "EEXIST")
        throw error;
    }
    let stale;
    try {
      const existing = JSON.parse(await fsp.readFile(path6.join(lockPath, "owner.json"), "utf8"));
      stale = quarantineOwnerIsStale(existing, staleMs);
    } catch {
      try {
        stale = Date.now() - (await fsp.stat(lockPath)).mtimeMs > staleMs;
      } catch {
        stale = true;
      }
    }
    if (!stale || !await reclaimQuarantineLock(lockPath, staleMs))
      return null;
  }
  return null;
}
async function tryAcquireQuarantineGeneration(lockPath, staleMs) {
  const hold = tryAcquireGeneration(generationDir(lockPath), staleMs);
  if (!hold)
    return "busy";
  if (hold.tookOverStale)
    recordGenerationTakeover(hold);
  let releaseLegacy;
  try {
    releaseLegacy = await tryAcquireQuarantineLock(lockPath, staleMs);
  } catch (cause) {
    releaseGeneration(hold);
    throw cause;
  }
  if (releaseLegacy) {
    const heartbeat = startGenerationHeartbeat(hold, heartbeatIntervalMs(staleMs));
    return async () => {
      heartbeat.stop();
      await releaseLegacy();
      releaseGeneration(hold);
    };
  }
  releaseGeneration(hold);
  return "legacy-held";
}
async function acquireQuarantinePidFileLock(lockPath, options) {
  const deadline = Date.now() + options.waitMs;
  let legacyHeldRecorded = false;
  for (; ; ) {
    const release2 = await tryAcquireQuarantineGeneration(lockPath, options.staleMs);
    if (typeof release2 === "function")
      return release2;
    if (release2 === "legacy-held" && !legacyHeldRecorded) {
      legacyHeldRecorded = true;
      recordLegacyLockHeld(lockPath);
    }
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      if (options.onContention === "skip-log") {
        options.logContention();
        return null;
      }
      throw new Error(options.timeoutMessage);
    }
    await new Promise((resolve8) => setTimeout(resolve8, Math.min(options.retryMs, remaining)));
  }
}
function createLegacyBoundedLock(lockPath, token) {
  try {
    fs6.writeFileSync(lockPath, token, { encoding: "utf8", flag: "wx" });
    return true;
  } catch (cause) {
    if (isLockContention(cause))
      return false;
    throw cause;
  }
}
function takeLegacyBoundedLock(lockPath, token) {
  if (createLegacyBoundedLock(lockPath, token))
    return true;
  try {
    if (!boundedLockIsStale(lockPath))
      return false;
    fs6.unlinkSync(lockPath);
  } catch {
    return false;
  }
  return createLegacyBoundedLock(lockPath, token);
}
function releaseLegacyBoundedLock(lockPath, token) {
  try {
    if (fs6.readFileSync(lockPath, "utf8") === token)
      fs6.unlinkSync(lockPath);
  } catch {
  }
}
function tryAcquireBoundedLock(lockPath, token) {
  const hold = tryAcquireGeneration(generationDir(lockPath), UNREADABLE_LOCK_STALE_MS);
  if (!hold)
    return "busy";
  if (hold.tookOverStale)
    recordGenerationTakeover(hold);
  let took;
  try {
    took = takeLegacyBoundedLock(lockPath, token);
  } catch (cause) {
    releaseGeneration(hold);
    throw cause;
  }
  if (took)
    return hold;
  releaseGeneration(hold);
  return "legacy-held";
}
var timedOutHolders2 = new BoundedFifoMap(16);
function currentHolderIdentity(dir, lockPath, hold) {
  if (hold === "busy")
    return topGenerationHolder(dir);
  try {
    const content = fs6.readFileSync(lockPath, "utf8");
    return content ? `legacy ${content}` : void 0;
  } catch {
    return void 0;
  }
}
function acquireBoundedPidFileLock(lockPath, options) {
  const token = `${process.pid}:${Date.now()}:${randomUUID()}`;
  const deadline = Date.now() + options.waitMs;
  const dir = generationDir(lockPath);
  const timedOutHolder = timedOutHolders2.get(dir);
  let legacyHeldRecorded = false;
  for (; ; ) {
    const hold = tryAcquireBoundedLock(lockPath, token);
    if (typeof hold === "object") {
      return () => {
        releaseLegacyBoundedLock(lockPath, token);
        releaseGeneration(hold);
      };
    }
    if (hold === "legacy-held" && !legacyHeldRecorded) {
      legacyHeldRecorded = true;
      recordLegacyLockHeld(lockPath);
    }
    if (timedOutHolder !== void 0 && currentHolderIdentity(dir, lockPath, hold) === timedOutHolder) {
      recordDegradationOnce({
        kind: "bounded-pid-lock-wait-skipped",
        subject: path6.resolve(dir),
        reason: `did not wait: ${timedOutHolder} still holds the lock after an earlier wait ran out`
      });
      if (options.onContention === "skip-log") {
        options.logContention();
        return null;
      }
      throw new Error(options.timeoutMessage);
    }
    if (Date.now() >= deadline) {
      timedOutHolders2.set(dir, currentHolderIdentity(dir, lockPath, hold));
      if (options.onContention === "skip-log") {
        options.logContention();
        return null;
      }
      throw new Error(options.timeoutMessage);
    }
    Atomics.wait(waitArray, 0, 0, options.retryMs);
  }
}

// dist/clients/instance-reaper.js
var STALE_HEARTBEAT_MS = 6 * 60 * 60 * 1e3;
var isWindows = process.platform === "win32";
function isInstanceKillEligible(instance, isPidAlive, startOf) {
  if (!isPidAlive(instance.pid))
    return true;
  return isAnotherProcess(instance.processStart, startOf(instance.pid));
}
function isAnotherProcess(recorded, current) {
  const bootOf = (start) => start.includes("@") ? start.slice(start.indexOf("@") + 1) : "";
  return recorded !== void 0 && current !== void 0 && current !== recorded && bootOf(current) === bootOf(recorded);
}
function isInstanceEntryStale(instance, now) {
  const heartbeatMs = Date.parse(instance.heartbeatAt);
  if (Number.isNaN(heartbeatMs))
    return true;
  return now - heartbeatMs > STALE_HEARTBEAT_MS;
}
function collectLiveMarkers(registry2, isPidAlive) {
  const liveMarkers = /* @__PURE__ */ new Set();
  for (const instance of registry2) {
    if (!isPidAlive(instance.pid))
      continue;
    for (const child of instance.lspChildren) {
      if (child.marker)
        liveMarkers.add(child.marker);
    }
  }
  return liveMarkers;
}
function classifyDeadInstanceChildren(instance, isPidAlive, matchProcess, liveMarkers, out) {
  for (const child of instance.lspChildren) {
    const childAlive = isPidAlive(child.pid);
    if (childAlive) {
      const expected = {
        command: child.command,
        marker: child.marker,
        processStart: child.processStart
      };
      const identityOk = matchProcess ? matchProcess(child.pid, expected) : true;
      if (identityOk) {
        out.childrenToKill.push({
          pid: child.pid,
          serverId: child.serverId,
          ...expected
        });
        continue;
      }
    }
    if (child.marker && !liveMarkers.has(child.marker)) {
      out.markerSearches.push({
        marker: child.marker,
        serverId: child.serverId
      });
    }
  }
}
function decideOrphanReaping(registry2, isPidAlive, matchProcess, now = Date.now(), startOf = () => void 0, judgeable = () => true) {
  const deadInstances = [];
  const staleInstances = [];
  const childrenToKill = [];
  const markerSearches = [];
  const liveMarkers = collectLiveMarkers(registry2, isPidAlive);
  for (const instance of registry2) {
    if (judgeable(instance) && isInstanceKillEligible(instance, isPidAlive, startOf)) {
      deadInstances.push(instance);
      classifyDeadInstanceChildren(instance, isPidAlive, matchProcess, liveMarkers, {
        childrenToKill,
        markerSearches
      });
    } else if (isInstanceEntryStale(instance, now)) {
      staleInstances.push(instance);
    }
  }
  return { deadInstances, staleInstances, childrenToKill, markerSearches };
}
var STAGE_PID_PATTERN = /\.stage-(\d+)-/;
function isStaleStageFile(entry, artifactPrefix) {
  if (!entry.startsWith(artifactPrefix))
    return false;
  const match = STAGE_PID_PATTERN.exec(entry);
  if (!match)
    return false;
  return !realIsPidAlive(Number(match[1]));
}
var ATOMIC_STAGE_SWEEP_MAX_ENTRIES = 512;
async function sweepAtomicWriteStages(directories, options = {}) {
  const requestedMax = options.maxEntries ?? ATOMIC_STAGE_SWEEP_MAX_ENTRIES;
  const maxEntries = Number.isFinite(requestedMax) ? Math.max(1, Math.floor(requestedMax)) : ATOMIC_STAGE_SWEEP_MAX_ENTRIES;
  const isPidAlive = options.isPidAlive ?? realIsPidAlive;
  return sweepOwnStagingFiles(directories, { maxEntries, isPidAlive });
}
async function findPidsByMarkerWindows(marker) {
  if (!isWindows || !marker)
    return [];
  const result = await queryProcessTable({
    fields: ["pid"],
    filter: { column: "CommandLine", op: "like", values: [marker] },
    // The query's own powershell.exe command line embeds the marker, so
    // without this exclusion the search matches itself.
    excludeSelfPid: true
  }, {
    timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS,
    purpose: "signal",
    observedAfter: Date.now(),
    // #2527 review F2: omitting `onTimeout` falls through to
    // child-unref.ts's default — one bare, unverified `child.kill()`, no
    // tree kill, no identity-carrying record — inside the orphan backstop
    // path, the exact abandonment `terminateScannerChild`'s own doc
    // comment says it exists to prevent. This query shares the backstop's
    // scanner identity and budget (same producer as
    // `enumerateManagedProcesses`), so it gets the same kind.
    onTimeout: (child) => terminateScannerChild(child, {
      kind: "orphan-backstop-scanner-escalated",
      timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS
    })
  });
  if (result.status !== "ok") {
    recordDegradationOnce({
      kind: "orphan-backstop-scan-failed",
      subject: "marker-search",
      reason: `marker command-line search ${result.status}`
    });
  }
  return result.rows.map((row) => row.pid);
}
async function queryIdentities(pids) {
  const result = await queryProcessIdentities(pids, {
    timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS,
    // #2527 review F2: same rationale as findPidsByMarkerWindows above —
    // route through the reaper's own tree-kill-and-verify machinery with
    // the backstop's kind rather than falling through to the unverified
    // default kill with no ledger record.
    onTimeout: (child) => terminateScannerChild(child, {
      kind: "orphan-backstop-scanner-escalated",
      timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS
    })
  });
  const psReportedNoSuchPid = !isWindows && result.status === "exit-error";
  const failed = result.status !== "ok" && !psReportedNoSuchPid;
  if (failed) {
    recordDegradationOnce({
      kind: "orphan-backstop-scan-failed",
      subject: "identity-query",
      reason: `command-line identity query ${result.status}; reap suppressed this sweep`
    });
  }
  return { identities: result.identities, failed };
}
function buildIdentityMatcher(identities) {
  return (pid, expected) => {
    const identity = identities.get(pid);
    if (identity === void 0)
      return false;
    if (expected.processStart === void 0 || identity.start !== expected.processStart)
      return false;
    const cmdline = identity.command;
    if (expected.marker && cmdline.includes(expected.marker))
      return true;
    const basename5 = path7.basename(expected.command ?? "").toLowerCase();
    if (!basename5)
      return false;
    return cmdline.toLowerCase().includes(basename5);
  };
}
var KILL_VERIFY_ATTEMPTS = 5;
var KILL_VERIFY_INTERVAL_MS = 100;
function sleepUnref(ms) {
  return new Promise((resolve8) => {
    const timer = setTimeout(resolve8, ms);
    timer.unref();
  });
}
async function killPidTree(pid, options = {}) {
  if (!Number.isFinite(pid) || pid <= 0)
    return "invalid";
  if (options.confirmIdentity && !await options.confirmIdentity())
    return "changed";
  if (isWindows) {
    try {
      const taskkill = windowsExe("taskkill.exe");
      const killer = nodeSpawn2(taskkill, ["/F", "/T", "/PID", String(pid)], {
        shell: false,
        windowsHide: true,
        stdio: "ignore"
      });
      unrefChildAndPipes(killer);
      await new Promise((resolve8) => {
        killer.once("close", () => resolve8());
        killer.once("error", () => resolve8());
      });
    } catch {
    }
  } else {
    try {
      process.kill(-pid, "SIGKILL");
    } catch {
      try {
        process.kill(pid, "SIGKILL");
      } catch {
      }
    }
  }
  return await verifyPidGone(pid, options);
}
async function verifyPidGone(pid, options = {}) {
  const isPidAlive = options.isPidAlive ?? realIsPidAlive;
  const attempts = Math.max(1, options.verifyAttempts ?? KILL_VERIFY_ATTEMPTS);
  const intervalMs = Math.max(0, options.verifyIntervalMs ?? KILL_VERIFY_INTERVAL_MS);
  for (let attempt = 0; attempt < attempts; attempt++) {
    let alive;
    try {
      alive = isPidAlive(pid);
    } catch {
      alive = true;
    }
    if (!alive)
      return "gone";
    if (attempt < attempts - 1)
      await sleepUnref(intervalMs);
  }
  return "alive";
}
async function terminateScannerChild(child, options) {
  const pid = child.pid;
  const reaped = typeof child.exitCode === "number" || typeof child.signalCode === "string";
  const outcome = reaped ? "gone" : typeof pid === "number" && pid > 0 ? await killPidTree(pid, {
    verifyAttempts: options.verifyAttempts,
    verifyIntervalMs: options.verifyIntervalMs
  }) : "invalid";
  incrementDegradationCount({
    kind: options.kind,
    subject: `${isWindows ? "win32-cim" : "posix-ps"}#${pid ?? "no-pid"}`,
    reason: `scan exceeded its ${options.timeoutMs}ms timeout; tree kill reported ${outcome}`
  });
  return outcome;
}
var BACKSTOP_SCAN_TIMEOUT_MS = 5e3;
var BACKSTOP_COOLDOWN_MS = 30 * 60 * 1e3;
function groupSearches(decision, isPidAlive) {
  const searches = [];
  for (const instance of decision.deadInstances) {
    const start = instance.processStart;
    if (start === void 0)
      continue;
    for (const child of instance.lspChildren) {
      if (isPidAlive(child.pid))
        continue;
      searches.push({
        pgid: child.pid,
        serverId: child.serverId,
        instance,
        owner: { pid: instance.pid, start }
      });
    }
  }
  return searches;
}
async function groupOwnedBy(pgid, owner) {
  const options = {
    timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS,
    purpose: "signal",
    observedAfter: Date.now(),
    onTimeout: (child) => terminateScannerChild(child, {
      kind: "orphan-backstop-scanner-escalated",
      timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS
    })
  };
  const listing = await queryProcessTable({ fields: ["pid", "pgid"] }, options);
  if (listing.status !== "ok") {
    recordDegradationOnce({
      kind: "orphan-backstop-scan-failed",
      subject: "group-members",
      reason: `process-group member listing ${listing.status}; the dead instance's entry is kept`
    });
    return void 0;
  }
  const members = listing.rows.filter((row) => row.pgid === pgid).map((row) => row.pid);
  if (members.length === 0)
    return false;
  const { tags, status, unreadable = [] } = await readOwnerTags(members, options);
  const verdict = status === "ok" ? judgeGroupOwner({ members, tags, unreadable }, owner) : "unconfirmed";
  if (verdict === "unconfirmed") {
    recordDegradationOnce({
      kind: "orphan-backstop-scan-failed",
      subject: "group-owner-tags",
      reason: `owner-tag read ${status === "ok" ? "could not read a member" : status}; the dead instance's entry is kept`
    });
    return void 0;
  }
  return verdict === "owned";
}
async function killOwnedGroup(search) {
  if (realIsProcessGroupGone(search.pgid))
    return "absent";
  const owned = await groupOwnedBy(search.pgid, search.owner);
  if (owned === void 0)
    return "unreadable";
  if (!owned)
    return "foreign";
  try {
    process.kill(-search.pgid, "SIGKILL");
  } catch {
  }
  return verifyPidGone(search.pgid, {
    isPidAlive: (pgid) => !realIsProcessGroupGone(pgid)
  });
}
async function sweepOrphans() {
  if (!isInstanceRegistryEnabled())
    return;
  const startedAt = Date.now();
  try {
    const registry2 = await readInstanceRegistry();
    if (registry2.length === 0)
      return;
    const ownNamespace = ownPidNamespace();
    const judgeable = (entry) => isInPidNamespace(entry, ownNamespace);
    const candidatePids = registry2.flatMap((instance) => [
      instance.pid,
      ...instance.lspChildren.map((child) => child.pid)
    ]);
    const { identities, failed } = await queryIdentities(candidatePids);
    const matchProcess = buildIdentityMatcher(identities);
    const decision = decideOrphanReaping(registry2, realIsPidAlive, matchProcess, Date.now(), (pid) => identities.get(pid)?.start, judgeable);
    let killedCount = 0;
    let unverifiedCount = 0;
    let identityChangedCount = 0;
    const killedServerIds = [];
    const unconfirmed = /* @__PURE__ */ new Set();
    const ownerOf = /* @__PURE__ */ new Map();
    for (const instance of decision.deadInstances)
      for (const child of instance.lspChildren)
        ownerOf.set(child.pid, instance);
    const account = (pid, serverId, outcome, owner) => {
      if (outcome === "changed") {
        identityChangedCount++;
        return;
      }
      if (outcome === "gone") {
        killedCount++;
        killedServerIds.push(serverId);
        return;
      }
      if (owner && outcome === "alive")
        unconfirmed.add(owner);
      unverifiedCount++;
      incrementDegradationCount({
        kind: "orphan-reap-kill-unverified",
        subject: `${serverId}#${pid}`,
        reason: `kill attempted, process still ${outcome === "alive" ? "alive" : "unresolvable"}`
      });
    };
    const killAndAccount = async (pid, serverId, stillSame) => {
      const outcome = await killPidTree(pid, {
        confirmIdentity: async () => stillSame((await queryIdentities([pid])).identities)
      });
      account(pid, serverId, outcome, ownerOf.get(pid));
    };
    for (const child of decision.childrenToKill) {
      await killAndAccount(child.pid, child.serverId, (now) => buildIdentityMatcher(now)(child.pid, child));
    }
    if (!isWindows) {
      for (const search of groupSearches(decision, realIsPidAlive)) {
        const outcome = await killOwnedGroup(search);
        if (outcome === "absent" || outcome === "foreign")
          continue;
        if (outcome === "unreadable") {
          unconfirmed.add(search.instance);
          continue;
        }
        account(search.pgid, search.serverId, outcome, search.instance);
      }
    }
    for (const search of decision.markerSearches) {
      try {
        const pids = await findPidsByMarkerWindows(search.marker);
        for (const pid of pids) {
          await killAndAccount(pid, search.serverId, (now) => now.get(pid)?.command.includes(search.marker) === true);
        }
      } catch {
      }
    }
    const pruneTargets = [
      ...failed ? [] : decision.deadInstances.filter((dead) => !unconfirmed.has(dead)),
      ...decision.staleInstances
    ].map((instance) => ({
      pid: instance.pid,
      processStart: instance.processStart,
      pidNamespace: instance.pidNamespace
    }));
    if (pruneTargets.length > 0) {
      try {
        await pruneDeadInstances2(pruneTargets);
      } catch {
      }
    }
    try {
      logLatency({
        type: "phase",
        phase: "orphan_lsp_reaped",
        filePath: "",
        durationMs: Date.now() - startedAt,
        metadata: {
          deadInstances: decision.deadInstances.length,
          staleInstances: decision.staleInstances.length,
          killed: killedCount,
          killUnverified: unverifiedCount,
          identityChanged: identityChangedCount,
          serverIds: killedServerIds,
          markerSearches: decision.markerSearches.length
        }
      });
    } catch {
    }
  } catch {
  }
}
async function pruneDeadInstances2(dead) {
  try {
    await pruneDeadInstances(dead);
  } catch {
  }
}

// dist/clients/resource-sampler.js
var RESOURCE_SAMPLE_QUERY_TIMEOUT_MS = 2e3;
var SPAWN_SAMPLER_LEDGER_SUBJECT = "spawn-usage-sampler";
function recordQueryFailure(subject, status, exitCode) {
  const exitReason = status === "exit-error" ? ` (exit code ${exitCode ?? "unknown"})` : "";
  recordDegradationOnce({
    kind: "resource-sampler-query-failed",
    subject,
    reason: `process-table query ${status}${exitReason}`
  });
}
function runningOnWindows2() {
  return process.platform === "win32";
}
function runningOnLinux() {
  return process.platform === "linux";
}
function walkDescendantPids(rootPid, pairs) {
  const childrenByParent = /* @__PURE__ */ new Map();
  for (const [pid, ppid] of pairs) {
    const list = childrenByParent.get(ppid);
    if (list)
      list.push(pid);
    else
      childrenByParent.set(ppid, [pid]);
  }
  const descendants = [];
  const queue = [rootPid];
  const visited = /* @__PURE__ */ new Set([rootPid]);
  while (queue.length > 0) {
    const current = queue.shift();
    for (const child of childrenByParent.get(current) ?? []) {
      if (visited.has(child))
        continue;
      visited.add(child);
      descendants.push(child);
      queue.push(child);
    }
  }
  return descendants;
}
var linuxReadOrder = createGenerationSource("resource-sampler-linux-reads");
var cpuHistory = /* @__PURE__ */ new Map();
var CPU_HISTORY_MAX_AGE_MS = 6e4;
var CPU_HISTORY_MAX_ENTRIES = 4096;
var linuxSystemConstantsPromise;
function recordCpuSample(samples, seen, pid, processIdentity, cpuMs, rssBytes, now, observation) {
  const historyKey = `${pid}:${processIdentity}`;
  for (const [key, prior] of cpuHistory) {
    if (prior.processIdentity !== processIdentity && key.startsWith(`${pid}:`)) {
      if (prior.observation > observation)
        return;
      cpuHistory.delete(key);
    }
  }
  const previous = cpuHistory.get(historyKey);
  if (previous && (previous.observation >= observation || previous.ts === now && cpuMs >= previous.cpuMs)) {
    seen.add(pid);
    if (previous.sample)
      samples.set(pid, previous.sample);
    return;
  }
  const prev = previous?.sample === void 0 ? void 0 : previous;
  if (prev && cpuMs < prev.cpuMs) {
    cpuHistory.set(historyKey, {
      processIdentity,
      cpuMs,
      ts: now,
      observation
    });
    return;
  }
  const wallMs = prev ? now - prev.ts : 0;
  let cpuPercent = 0;
  if (prev && wallMs > 0) {
    cpuPercent = (cpuMs - prev.cpuMs) / wallMs * 100;
    if (!Number.isFinite(cpuPercent) || cpuPercent < 0)
      cpuPercent = 0;
  }
  seen.add(pid);
  const sample = { rssBytes, cpuPercent };
  if (wallMs <= 0)
    sample.cpuBaseline = true;
  samples.set(pid, sample);
  cpuHistory.set(historyKey, {
    processIdentity,
    cpuMs,
    ts: now,
    observation,
    sample
  });
}
function pruneCpuHistory(seen, now) {
  for (const [key, entry] of cpuHistory) {
    const pid = Number(key.slice(0, key.indexOf(":")));
    if (!seen.has(pid) && now - entry.ts > CPU_HISTORY_MAX_AGE_MS) {
      cpuHistory.delete(key);
    }
  }
  while (cpuHistory.size > CPU_HISTORY_MAX_ENTRIES) {
    let oldestKey;
    let oldestTs = Number.POSITIVE_INFINITY;
    for (const [key, entry] of cpuHistory) {
      if (entry.ts < oldestTs) {
        oldestKey = key;
        oldestTs = entry.ts;
      }
    }
    if (oldestKey === void 0)
      break;
    cpuHistory.delete(oldestKey);
  }
}
function errnoCode(err) {
  if (typeof err !== "object" || err === null || !("code" in err)) {
    return void 0;
  }
  const { code } = err;
  return typeof code === "string" ? code : void 0;
}
async function getLinuxSystemConstants() {
  if (!linuxSystemConstantsPromise) {
    linuxSystemConstantsPromise = readFile("/proc/self/auxv").then((buf) => parseLinuxAuxv(buf)).catch(() => {
      return { clkTck: 100, pageSize: 4096 };
    });
  }
  return await linuxSystemConstantsPromise;
}
async function sampleProcessesLinux(valid) {
  const samples = /* @__PURE__ */ new Map();
  if (valid.length === 0)
    return samples;
  const { clkTck, pageSize } = await getLinuxSystemConstants();
  const observation = linuxReadOrder.bump();
  const reads = await Promise.all(valid.map(async (pid) => {
    try {
      const raw = await readFile(`/proc/${pid}/stat`, "utf8");
      return { pid, raw, readAt: Date.now() };
    } catch (err) {
      return { pid, err };
    }
  }));
  const now = Date.now();
  const seen = /* @__PURE__ */ new Set();
  let hasUnexpectedReadError = false;
  for (const entry of reads) {
    if ("err" in entry) {
      const code = errnoCode(entry.err);
      if (code === "ENOENT" || code === "ESRCH" || code === "EACCES" || code === "EPERM") {
        continue;
      }
      hasUnexpectedReadError = true;
      continue;
    }
    const parsed = parseLinuxStatUsage(entry.raw);
    if (!parsed)
      continue;
    const cpuMs = parsed.cpuTicks * 1e3 / clkTck;
    const rssBytes = parsed.rssPages * pageSize;
    recordCpuSample(samples, seen, entry.pid, parsed.startTime, cpuMs, rssBytes, entry.readAt, observation);
  }
  pruneCpuHistory(seen, now);
  if (hasUnexpectedReadError) {
    recordQueryFailure("linux-procfs-process-table", "read-error");
    if (samples.size === 0)
      return null;
  }
  return samples;
}
async function sampleProcessesThroughSnapshot(target, observedAfter) {
  const samples = /* @__PURE__ */ new Map();
  const windows = runningOnWindows2();
  const fields = windows ? ["pid", "rssBytes", "cpuKernel100ns", "cpuUser100ns", "startedAt"] : ["pid", "rssBytes", "cpuTimeMs", "startedAt"];
  const queryFields = "rootPid" in target ? [
    "pid",
    "ppid",
    "rssBytes",
    ...windows ? ["cpuKernel100ns", "cpuUser100ns"] : ["cpuTimeMs"],
    "startedAt"
  ] : fields;
  const query = await queryProcessTable("rootPid" in target ? { fields: queryFields } : {
    fields: queryFields,
    filter: { column: "ProcessId", op: "eq", values: target.pids }
  }, {
    timeoutMs: RESOURCE_SAMPLE_QUERY_TIMEOUT_MS,
    purpose: "usage",
    ...observedAfter === void 0 ? {} : { observedAfter },
    onTimeout: (child) => terminateScannerChild(child, {
      kind: "resource-sampler-scanner-escalated",
      timeoutMs: RESOURCE_SAMPLE_QUERY_TIMEOUT_MS
    })
  });
  const allPidsGone = !windows && query.status === "exit-error" && query.exitCode === 1;
  if (query.status !== "ok" && !allPidsGone) {
    recordQueryFailure(windows ? "rootPid" in target ? "windows-descendant-process-table" : "windows-process-table" : "rootPid" in target ? "posix-descendant-process-table" : "posix-process-table", query.status, query.exitCode);
    return null;
  }
  try {
    const selected = "rootPid" in target ? /* @__PURE__ */ new Set([
      target.rootPid,
      ...walkDescendantPids(target.rootPid, query.rows.map((row) => [row.pid, row.ppid]))
    ]) : null;
    const now = query.begunAt;
    const seen = /* @__PURE__ */ new Set();
    for (const row of query.rows) {
      const pid = row.pid;
      if (selected && !selected.has(pid))
        continue;
      const rssBytes = row.rssBytes;
      const processIdentity = row.startedAt ?? "";
      const cpuMs = windows ? row.cpuKernel100ns === void 0 || row.cpuUser100ns === void 0 ? void 0 : Math.round(row.cpuKernel100ns / 1e4) + Math.round(row.cpuUser100ns / 1e4) : row.cpuTimeMs;
      if (rssBytes === void 0 || cpuMs === void 0 || processIdentity.length === 0)
        continue;
      recordCpuSample(samples, seen, pid, processIdentity, cpuMs, rssBytes, now, query.generation);
    }
    pruneCpuHistory(seen, now);
  } catch {
  }
  return samples;
}
async function sampleProcesses(pids) {
  const result = /* @__PURE__ */ new Map();
  const valid = [...new Set(pids.filter((p) => Number.isFinite(p) && p > 0))];
  if (valid.length === 0)
    return result;
  if (runningOnLinux()) {
    return await sampleProcessesLinux(valid);
  }
  return await sampleProcessesThroughSnapshot({ pids: valid });
}
var UsageAccumulator = class {
  sampleCount = 0;
  cpuSampleCount = 0;
  cpuSum = 0;
  rssSum = 0;
  cpuPeak = 0;
  rssPeak = 0;
  addSample(usage) {
    this.sampleCount++;
    this.rssSum += usage.rssBytes;
    if (usage.rssBytes > this.rssPeak)
      this.rssPeak = usage.rssBytes;
    if (usage.cpuBaseline)
      return;
    this.cpuSampleCount++;
    this.cpuSum += usage.cpuPercent;
    if (usage.cpuPercent > this.cpuPeak)
      this.cpuPeak = usage.cpuPercent;
  }
  get count() {
    return this.sampleCount;
  }
  summarize() {
    if (this.sampleCount === 0)
      return null;
    return {
      sampleCount: this.sampleCount,
      ...this.cpuSampleCount > 0 ? {
        avgCpuPercent: this.cpuSum / this.cpuSampleCount,
        peakCpuPercent: this.cpuPeak
      } : {},
      avgRssBytes: this.rssSum / this.sampleCount,
      peakRssBytes: this.rssPeak
    };
  }
};
async function sampleProcessTreeCpuPercent(pid, windowMs = 1200, floorPercent = 10) {
  if (!Number.isFinite(pid) || pid <= 0) {
    return { busy: false, measured: false, cpuPercent: null };
  }
  const targetPid = pid;
  const readOnce = async () => {
    try {
      const usageByPid = runningOnWindows2() ? await sampleProcessesThroughSnapshot({ rootPid: targetPid }, Date.now()) : await sampleProcesses([targetPid]);
      if (usageByPid === null)
        return null;
      const targetUsage = usageByPid.get(targetPid);
      if (!targetUsage)
        return { cpuPercent: 0, measured: false };
      let cpuPercent = 0;
      for (const usage of usageByPid.values())
        cpuPercent += usage.cpuPercent;
      return { cpuPercent, measured: true, rated: !targetUsage.cpuBaseline };
    } catch {
      return null;
    }
  };
  const first = await readOnce();
  const second = await new Promise((resolve8) => {
    const timer = setTimeout(() => {
      void readOnce().then(resolve8);
    }, timerDelay(windowMs));
    timer.unref?.();
  });
  if (first === null && second === null) {
    return { busy: false, measured: false, cpuPercent: null };
  }
  if (first === null || second === null || !first.measured || !second.rated) {
    return { busy: false, measured: false, cpuPercent: null };
  }
  const observed = second.cpuPercent;
  return {
    busy: observed > floorPercent,
    measured: true,
    cpuPercent: observed
  };
}
var SPAWN_SAMPLE_INTERVAL_MS = 750;
var SPAWN_SAMPLE_FULL_RATE_TICKS = 8;
var SPAWN_SAMPLE_MAX_INTERVAL_MULTIPLIER = 16;
function startSpawnUsageSampler(pid, intervalMs = SPAWN_SAMPLE_INTERVAL_MS, lifetimeCapMs) {
  if (!Number.isFinite(pid) || pid <= 0) {
    return { stop: () => null };
  }
  if (!isSpawnUsageSamplingEnabled()) {
    return { stop: () => ({ sampleCount: 0, reason: "disabled" }) };
  }
  const targetPid = pid;
  const accumulator = new UsageAccumulator();
  const startedAt = Date.now();
  let stopped = false;
  let inFlight = false;
  let tickCount = 0;
  let timer;
  const tick = async () => {
    if (stopped)
      return;
    try {
      const usageByPid = runningOnWindows2() ? await sampleProcessesThroughSnapshot({ rootPid: targetPid }) : await sampleProcesses([targetPid]);
      if (usageByPid === null)
        return;
      if (stopped || usageByPid.size === 0)
        return;
      let rssBytes = 0;
      let cpuPercent = 0;
      let measuredCpu = false;
      for (const usage of usageByPid.values()) {
        rssBytes += usage.rssBytes;
        if (!usage.cpuBaseline) {
          cpuPercent += usage.cpuPercent;
          measuredCpu = true;
        }
      }
      accumulator.addSample(measuredCpu ? { rssBytes, cpuPercent } : { rssBytes, cpuPercent: 0, cpuBaseline: true });
    } catch {
    }
  };
  const releaseInFlight = () => {
    inFlight = false;
  };
  const nextDelayMs = () => {
    if (tickCount <= SPAWN_SAMPLE_FULL_RATE_TICKS)
      return intervalMs;
    const grown = intervalMs * 2 ** (tickCount - SPAWN_SAMPLE_FULL_RATE_TICKS);
    return Math.min(grown, intervalMs * SPAWN_SAMPLE_MAX_INTERVAL_MULTIPLIER);
  };
  const arm = (delayMs) => {
    timer = setTimeout(runTick, delayMs);
    timer.unref?.();
  };
  function runTick() {
    timer = void 0;
    if (stopped)
      return;
    if (Date.now() - startedAt >= lifetimeCapMs) {
      incrementDegradationCount({
        kind: "resource-sampler-lifetime-capped",
        subject: SPAWN_SAMPLER_LEDGER_SUBJECT,
        reason: `spawn sampler stopped polling at its ${lifetimeCapMs}ms lifetime cap; the child was still running`
      });
      return;
    }
    tickCount++;
    if (inFlight) {
      incrementDegradationCount({
        kind: "resource-sampler-tick-overlapped",
        subject: SPAWN_SAMPLER_LEDGER_SUBJECT,
        reason: `spawn sampler skipped a poll tick: the previous sample was still in flight after ${intervalMs}ms`
      });
    } else {
      inFlight = true;
      void tick().then(releaseInFlight, releaseInFlight);
    }
    arm(nextDelayMs());
  }
  arm(intervalMs);
  const stoppedResult = () => {
    const summary = accumulator.summarize();
    if (summary)
      return summary;
    if (tickCount === 0)
      return { sampleCount: 0, reason: "short-lived" };
    return { sampleCount: 0, reason: "unavailable" };
  };
  return {
    stop() {
      if (stopped)
        return stoppedResult();
      stopped = true;
      if (timer !== void 0)
        clearTimeout(timer);
      timer = void 0;
      return stoppedResult();
    }
  };
}

// dist/clients/background-write-drains.js
var REGISTRY_KEY = /* @__PURE__ */ Symbol.for("pi-lens.background-write-drains.v2");
var host = globalThis;
function registry() {
  const existing = host[REGISTRY_KEY];
  if (existing instanceof Map)
    return existing;
  const fresh = /* @__PURE__ */ new Map();
  host[REGISTRY_KEY] = fresh;
  return fresh;
}
function registerBackgroundWriteDrain(drain, pending) {
  registry().set(drain, pending);
}

// dist/clients/safe-spawn.js
var ownedChildLedgerWork = /* @__PURE__ */ new Set();
function trackOwnedChildLedger(work) {
  ownedChildLedgerWork.add(work);
  void work.finally(() => ownedChildLedgerWork.delete(work));
  return work;
}
async function settleOwnedChildLedger() {
  while (ownedChildLedgerWork.size > 0)
    await Promise.all(ownedChildLedgerWork);
  return void 0;
}
registerBackgroundWriteDrain(settleOwnedChildLedger, () => ownedChildLedgerWork.size > 0);
var SpawnFailureError = class extends Error {
  kind;
  cause;
  name = "SpawnFailureError";
  constructor(kind, message, cause) {
    super(message, { cause });
    this.kind = kind;
    this.cause = cause;
  }
};
function hasSpawnFailureKind(error, kind) {
  return error instanceof Error && "kind" in error && error.kind === kind;
}
function resolveTeardownOutcome(input) {
  if (input.killStartedAtMs === void 0 || input.deathObservedAtMs === void 0) {
    return void 0;
  }
  if (input.deathObservedAtMs <= input.killStartedAtMs) {
    return { ms: 0, outcome: "exited" };
  }
  return {
    ms: Math.max(0, input.deathObservedAtMs - input.killStartedAtMs),
    outcome: input.escalated ? "escalate-kill" : "killed-by-signal"
  };
}
function toError(error) {
  return error instanceof Error ? error : new Error(String(error));
}
function errorCode(error) {
  return error.code;
}
async function cwdIsUnresolvable(cwd) {
  if (cwd === void 0)
    return false;
  try {
    return !(await fs7.promises.stat(cwd)).isDirectory();
  } catch {
    return true;
  }
}
function commandProbablyPresent(command) {
  const exts = process.platform === "win32" ? [
    "",
    ...(process.env.PATHEXT ?? ".COM;.EXE;.BAT;.CMD").split(";").filter(Boolean)
  ] : [""];
  const existsWithExt = (base) => {
    for (const ext of exts) {
      try {
        if (fs7.existsSync(base + ext))
          return true;
      } catch {
      }
    }
    return false;
  };
  if (path8.isAbsolute(command))
    return existsWithExt(command);
  if (command.includes("/") || command.includes("\\"))
    return "ambiguous";
  for (const dir of (process.env.PATH ?? "").split(path8.delimiter)) {
    if (dir && existsWithExt(path8.join(dir, command)))
      return true;
  }
  return false;
}
function classifyWithCwdFlag(cause, options, cwdUnresolvable) {
  const code = errorCode(cause);
  let failure;
  if (code === "ENOENT" && cwdUnresolvable && commandProbablyPresent(options.command) !== false) {
    failure = new SpawnFailureError("cwd-unresolvable", `Cannot spawn ${options.command}: working directory is unresolvable (${options.cwd})`, cause);
  } else if (code === "ENOENT") {
    failure = new SpawnFailureError("tool-not-found", `Cannot spawn ${options.command}: tool not found (${cause.message})`, cause);
  } else if (code === "EACCES" || code === "EPERM") {
    failure = new SpawnFailureError("permission-denied", `Cannot spawn ${options.command}: permission denied`, cause);
  } else {
    failure = new SpawnFailureError("spawn-failed", `Cannot spawn ${options.command}: ${cause.message}`, cause);
  }
  recordSpawnClassification(failure, options);
  return failure;
}
var loggedSpawnClassifications = /* @__PURE__ */ new Set();
var SPAWN_CLASSIFICATION_LOG_CAP = 200;
function recordSpawnClassification(failure, options) {
  const pair = `${failure.kind}\0${options.command}`;
  if (!loggedSpawnClassifications.has(pair)) {
    if (loggedSpawnClassifications.size >= SPAWN_CLASSIFICATION_LOG_CAP) {
      loggedSpawnClassifications.clear();
    }
    loggedSpawnClassifications.add(pair);
    logExtension({
      subsystem: "safe-spawn",
      level: "debug",
      message: "spawn failure classified",
      metadata: {
        kind: failure.kind,
        command: options.command,
        cwd: options.cwd
      }
    });
  }
  if (failure.kind !== "tool-not-found") {
    recordDegradation({
      kind: "spawn-failure",
      subject: options.command,
      reason: `${failure.kind}${options.cwd ? ` in ${options.cwd}` : ""}`
    });
  }
}
async function classifySpawnFailure(error, options) {
  const cause = toError(error);
  const needsCwdProbe = errorCode(cause) === "ENOENT";
  const cwdUnresolvable = needsCwdProbe && await cwdIsUnresolvable(options.cwd);
  return classifyWithCwdFlag(cause, options, cwdUnresolvable);
}
function lifetimeState() {
  return getProcessSingleton("safe-spawn-lifetime", 1, () => ({ pids: /* @__PURE__ */ new Set(), installed: false }));
}
var PROC_PPID_READABLE = (() => {
  if (process.platform !== "linux")
    return false;
  try {
    return /^PPid:\s*\d+$/m.test(fs7.readFileSync("/proc/self/status", "utf8"));
  } catch {
    return false;
  }
})();
var VERIFIED_OWN_PID_CAP = 512;
var verifiedOwnPids = new BoundedFifoMap(VERIFIED_OWN_PID_CAP);
var HELD_OWN_PID_SWEEP_AT = 256;
function heldChildren() {
  const state = lifetimeState();
  state.held ??= new BoundedFifoMap(HELD_OWN_PID_SWEEP_AT);
  return state.held;
}
function groupReleases() {
  const state = lifetimeState();
  state.onGroupGone ??= /* @__PURE__ */ new WeakMap();
  return state.onGroupGone;
}
function evictedGroups() {
  const state = lifetimeState();
  state.evicted ??= /* @__PURE__ */ new Set();
  return state.evicted;
}
function ownOwnerTag() {
  const start = ownProcessStartIfKnown();
  return start === void 0 ? void 0 : { pid: process.pid, start };
}
function withOwnerTag(env, tag) {
  if (process.platform === "win32")
    return env;
  const tagged = { ...env };
  if (tag === void 0)
    delete tagged[OWNER_TAG_ENV];
  else
    tagged[OWNER_TAG_ENV] = tag;
  return tagged;
}
function noteUntaggedChild(pid, tag) {
  if (!pid || tag !== void 0 || process.platform === "win32")
    return;
  recordDegradationOnce({
    kind: "safe-spawn-owner-tag-unavailable",
    subject: "owner-tag",
    reason: "this process's start time was not read in time; the child carries no owner tag"
  });
}
function groupLingers(pid) {
  if (process.platform === "win32" || realIsProcessGroupGone(pid))
    return false;
  return !PROC_PPID_READABLE || judgeLinuxGroup(pid, void 0) !== "empty";
}
function retireHeld(pid, child) {
  heldChildren().delete(pid);
  const release2 = groupReleases().get(child);
  groupReleases().delete(child);
  release2?.();
}
function sweepHeldOwnPids() {
  const held = heldChildren();
  const full = held.size >= HELD_OWN_PID_SWEEP_AT;
  for (const [pid, child] of held.entriesArray()) {
    if (!full && child.exitCode === null && child.signalCode === null)
      continue;
    if (realIsProcessGroupGone(pid))
      retireHeld(pid, child);
  }
}
function holdOwnChildPid(child, site) {
  const pid = child.pid;
  const owned = isOwnLiveChild(pid, site);
  if (!owned || process.platform === "win32" || typeof pid !== "number")
    return owned;
  holdGroup(pid, child, site);
  return true;
}
function holdGroup(pid, child, site) {
  verifiedOwnPids.delete(pid);
  sweepHeldOwnPids();
  const evicted = heldChildren().set(pid, child).map(([dropped]) => dropped);
  if (evicted.length > 0) {
    const unreached = evictedGroups();
    for (const pid2 of unreached)
      if (realIsProcessGroupGone(pid2))
        unreached.delete(pid2);
    for (const dropped of evicted)
      unreached.add(dropped);
    incrementDegradationCount({
      kind: "held-own-pid-evicted",
      subject: site,
      reason: `held-pid set full of live groups at ${HELD_OWN_PID_SWEEP_AT}; dropped oldest pid ${evicted.join(",")}, a group kill after its leader dies is refused`,
      metadata: { evicted: evicted.length }
    });
  }
  installLifetimeCleanup();
}
function releaseWhenGroupGone2(pid, release2) {
  sweepHeldOwnPids();
  const child = heldChildren().get(pid);
  if (child === void 0) {
    if (!evictedGroups().has(pid) || !groupLingers(pid))
      release2();
    return;
  }
  groupReleases().set(child, release2);
  if (realIsProcessGroupGone(pid))
    retireHeld(pid, child);
}
function holdOutlivingGroup(pid, child, label) {
  if (!groupLingers(pid))
    return;
  holdGroup(pid, child, "safe-spawn");
  incrementDegradationCount({
    kind: "held-group-outlived-leader",
    subject: "safe-spawn",
    reason: `${label}: process group ${pid} outlived its leader; held until it is gone and ended at host exit`
  });
}
function releaseOwnChildPid(pid) {
  if (typeof pid !== "number")
    return;
  const held = heldChildren();
  const child = held.get(pid);
  if (child === void 0)
    return;
  if (!realIsProcessGroupGone(pid)) {
    if (child.exitCode !== null || child.signalCode !== null)
      incrementDegradationCount({
        kind: "held-group-outlived-leader",
        subject: "lsp-shutdown",
        reason: `process group ${pid} outlived its leader's exit at shutdown`
      });
    if (!endHeldGroup(pid, child, "lsp-shutdown"))
      return;
  }
  retireHeld(pid, child);
}
function endHeldChildren2() {
  const held = heldChildren();
  let allEnded = true;
  for (const [pid, child] of held.entriesArray()) {
    if (endHeldGroup(pid, child, "lsp-host-exit"))
      retireHeld(pid, child);
    else
      allEnded = false;
  }
  return allEnded && ![...evictedGroups()].some(groupLingers);
}
function endHeldGroup(pid, child, site) {
  if (realIsProcessGroupGone(pid))
    return true;
  if (!isOwnLiveChild(pid, site, child))
    return false;
  try {
    process.kill(-pid, "SIGKILL");
    return true;
  } catch (cause) {
    return errorCode(cause) === "ESRCH";
  }
}
provideHeldChildrenLedger({
  holds: () => heldChildren().size > 0 || [...evictedGroups()].some(groupLingers),
  mayHold: () => lifetimeState().pids.size > 0 || heldChildren().size > 0 || [...evictedGroups()].some(groupLingers),
  end: endHeldChildren2,
  settleOwnedRows: settleOwnedChildLedger,
  releaseWhenGroupGone: releaseWhenGroupGone2
});
function recordProcUnavailable(site) {
  if (process.platform !== "linux")
    return;
  recordDegradationOnce({
    kind: "kill-ownership-unverifiable",
    subject: site,
    reason: "/proc/self/status is unreadable on this Linux host; kill-by-pid ownership falls back to best-effort"
  });
}
function isOwnLiveChild(pid, site, handle) {
  if (typeof pid !== "number" || !Number.isInteger(pid) || pid <= 0)
    return false;
  if (!PROC_PPID_READABLE) {
    if (handle && (handle.exitCode != null || handle.signalCode != null))
      return false;
    recordProcUnavailable(site);
    return true;
  }
  let status;
  try {
    status = fs7.readFileSync(`/proc/${pid}/status`, "utf8");
  } catch {
    if (!heldChildren().has(pid) && !verifiedOwnPids.has(pid))
      return false;
    const verdict = judgeLinuxGroup(pid, ownOwnerTag());
    if (verdict === "owned" || verdict === "empty")
      return true;
    incrementDegradationCount({
      kind: "kill-foreign-pid-refused",
      subject: site,
      reason: `process group ${pid} has no running member carrying this host's tag (${verdict}) \u2014 signal refused`
    });
    return false;
  }
  const parent = /^PPid:\s*(\d+)$/m.exec(status);
  if (!parent)
    return true;
  if (Number(parent[1]) === process.pid) {
    if (!heldChildren().has(pid))
      verifiedOwnPids.set(pid, true);
    return true;
  }
  incrementDegradationCount({
    kind: "kill-foreign-pid-refused",
    subject: site,
    reason: `pid ${pid} has parent ${parent[1]}, not this process \u2014 signal refused`
  });
  return false;
}
function killPidTreeSync(pid) {
  if (process.platform === "win32") {
    try {
      const taskkill = windowsExe("taskkill.exe");
      spawnSync(taskkill, ["/F", "/T", "/PID", String(pid)], {
        shell: false,
        windowsHide: true,
        stdio: "ignore"
      });
    } catch {
    }
    return;
  }
  try {
    try {
      process.kill(-pid, "SIGKILL");
    } catch {
      process.kill(pid, "SIGKILL");
    }
  } catch {
  }
}
function installLifetimeCleanup() {
  if (lifetimeState().installed)
    return;
  lifetimeState().installed = true;
  process.once("exit", () => {
    for (const pid of lifetimeState().pids)
      killPidTreeSync(pid);
    endHeldChildren2();
  });
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
    process.once(signal, () => {
      for (const pid of lifetimeState().pids)
        killPidTreeSync(pid);
      endHeldChildren2();
      if (process.platform === "win32" && signal === "SIGHUP") {
        recordDegradationOnce({
          kind: "safe-spawn-signal-reraise-unsupported",
          subject: `${process.platform}:${signal}`,
          reason: `${process.platform} ${signal}: self signal re-raise is unsupported by the Windows libuv signal capability`,
          metadata: {
            platform: process.platform,
            signal,
            reason: "unsupported"
          }
        });
        return;
      }
      try {
        process.kill(process.pid, signal);
      } catch (error) {
        recordDegradationOnce({
          kind: "safe-spawn-signal-reraise-unsupported",
          subject: `${process.platform}:${signal}`,
          reason: `${process.platform} ${signal}: self signal re-raise was refused (${error.code ?? error.message})`,
          metadata: {
            platform: process.platform,
            signal,
            reason: "refused",
            code: error.code ?? null
          }
        });
      }
    });
  }
}
var ambientAbortSignal;
function getAmbientAbortSignal() {
  return spawnAbortScope.getStore() ?? ambientAbortSignal;
}
function cmdEscapeArg(arg) {
  if (!/[\s"&|<>^(),;=]/.test(arg))
    return arg;
  return `"${arg.replace(/"/g, '""').replace(/\\+$/, "$&$&")}"`;
}
function buildWindowsShellCommand(command, args) {
  const chcp = windowsExe("chcp.com");
  return `${chcp} 65001 >nul 2>&1 & ${[command, ...args].map(cmdEscapeArg).join(" ")}`;
}
var WINDOWS_DIRECT_RESOLVABLE_EXTS = /* @__PURE__ */ new Set([
  ".exe",
  ".com",
  ".cmd",
  ".bat"
]);
function mergeWindowsEnvironment(base, overrides) {
  const entries = /* @__PURE__ */ new Map();
  const assign = (source) => {
    if (!source)
      return;
    for (const [key, value] of Object.entries(source)) {
      const folded = key.toLowerCase();
      entries.delete(folded);
      if (value !== void 0)
        entries.set(folded, { key, value });
    }
  };
  assign(base);
  assign(overrides);
  const merged = {};
  for (const { key, value } of entries.values())
    merged[key] = value;
  return merged;
}
function windowsEnvironmentKeys(env, name) {
  const folded = name.toLowerCase();
  return Object.keys(env).filter((key) => key.toLowerCase() === folded);
}
function getWindowsEnvironmentValue(env, name) {
  const key = windowsEnvironmentKeys(env, name).at(-1);
  return key === void 0 ? void 0 : env[key];
}
function driveLetter(value) {
  const match = /^([A-Za-z]):/.exec(value);
  return match?.[1]?.toUpperCase();
}
function isDriveAbsolute(value, drive) {
  return value.length >= 3 && value[0]?.toUpperCase() === drive.toUpperCase() && value[1] === ":" && (value[2] === "\\" || value[2] === "/");
}
function isDriveAbsoluteAnyDrive(value) {
  const drive = driveLetter(value);
  return drive !== void 0 && isDriveAbsolute(value, drive);
}
function isUncWindowsPath(value) {
  return (value[0] === "\\" || value[0] === "/") && (value[1] === "\\" || value[1] === "/") && value[2] !== "\\" && value[2] !== "/";
}
function isFullyQualifiedWindowsPath(value) {
  return isFullyQualifiedWin32(value) && !isRootedWindowsPath(value);
}
function isRootedWindowsPath(value) {
  return (value[0] === "\\" || value[0] === "/") && driveLetter(value) === void 0 && !isUncWindowsPath(value);
}
function resolveRootedWindowsPath(value, driveSource) {
  const drive = driveLetter(driveSource);
  if (drive === void 0)
    return path8.win32.normalize(value);
  return path8.win32.normalize(path8.win32.resolve(`${drive}:\\`, value));
}
function getValidatedPerDriveCwd(env, drive) {
  const value = getWindowsEnvironmentValue(env, `=${drive}:`);
  if (value === void 0 || !isDriveAbsolute(value, drive))
    return void 0;
  return path8.win32.normalize(value);
}
function resolveEffectiveWindowsCwd(cwd, env) {
  if (cwd === void 0) {
    return path8.win32.normalize(process.cwd());
  }
  const requestedDrive = driveLetter(cwd);
  if (requestedDrive !== void 0 && !isDriveAbsoluteAnyDrive(cwd)) {
    const base = getValidatedPerDriveCwd(env, requestedDrive);
    return base === void 0 ? void 0 : path8.win32.normalize(path8.win32.resolve(base, cwd));
  }
  if (isFullyQualifiedWindowsPath(cwd))
    return path8.win32.normalize(cwd);
  if (isRootedWindowsPath(cwd)) {
    return resolveRootedWindowsPath(cwd, process.cwd());
  }
  return path8.win32.normalize(path8.win32.resolve(process.cwd(), cwd));
}
function resolveDriveRelativeWindowsPath(value, effectiveCwd, env) {
  const drive = driveLetter(value);
  if (drive === void 0)
    return void 0;
  const cwdDrive = effectiveCwd === void 0 ? void 0 : driveLetter(effectiveCwd);
  const base = cwdDrive?.toUpperCase() === drive ? effectiveCwd : getValidatedPerDriveCwd(env, drive);
  if (base === void 0)
    return void 0;
  return path8.win32.normalize(path8.win32.resolve(base, value));
}
function resolveWindowsPathEntry(entry, effectiveCwd, env) {
  if (driveLetter(entry) !== void 0 && !isDriveAbsoluteAnyDrive(entry)) {
    return resolveDriveRelativeWindowsPath(entry, effectiveCwd, env);
  }
  if (isFullyQualifiedWindowsPath(entry))
    return path8.win32.normalize(entry);
  if (isRootedWindowsPath(entry)) {
    return effectiveCwd === void 0 ? void 0 : resolveRootedWindowsPath(entry, effectiveCwd);
  }
  if (effectiveCwd === void 0)
    return void 0;
  return path8.win32.normalize(path8.win32.resolve(effectiveCwd, entry));
}
var WINDOWS_COMMAND_CACHE_MAX_ENTRIES = 256;
var WINDOWS_COMMAND_NEGATIVE_CACHE_TTL_MS = 1e3;
var windowsCommandCache = new BoundedFifoMap(WINDOWS_COMMAND_CACHE_MAX_ENTRIES);
function resetSafeSpawnWindowsCommandCache() {
  windowsCommandCache.clear();
  loggedSpawnClassifications.clear();
}
function cacheWindowsCommandResult(key, resolved) {
  windowsCommandCache.set(key, { resolved, checkedAt: Date.now() });
}
function getPathExts(env) {
  const raw = getWindowsEnvironmentValue(env, "PATHEXT") ?? ".COM;.EXE;.BAT;.CMD";
  return raw.split(";").map((ext) => ext.trim().toLowerCase()).filter(Boolean);
}
function statIsFile(candidate) {
  try {
    return fs7.statSync(candidate).isFile();
  } catch {
    return false;
  }
}
function resolveWindowsCommandUncached(command, effectiveCwd, env) {
  const pathExts = getPathExts(env);
  const existingExt = path8.win32.extname(command).toLowerCase();
  const hasExplicitExt = existingExt.length > 0;
  const isKnownExecutableExt = (ext) => WINDOWS_DIRECT_RESOLVABLE_EXTS.has(ext) || pathExts.includes(ext);
  const tryBase = (base) => {
    if (hasExplicitExt && isKnownExecutableExt(existingExt) && statIsFile(base)) {
      return { resolvedPath: base, ext: existingExt };
    }
    if (!hasExplicitExt || !pathExts.includes(existingExt)) {
      for (const ext of pathExts) {
        const candidate = base + ext;
        if (statIsFile(candidate))
          return { resolvedPath: candidate, ext };
      }
    }
    return null;
  };
  const hasPathSep = /[\\/]/.test(command);
  const hasDrivePrefix = driveLetter(command) !== void 0;
  if (hasPathSep || hasDrivePrefix || isFullyQualifiedWindowsPath(command)) {
    let base;
    if (isFullyQualifiedWindowsPath(command)) {
      base = path8.win32.normalize(command);
    } else if (hasDrivePrefix) {
      base = resolveDriveRelativeWindowsPath(command, effectiveCwd, env);
    } else if (isRootedWindowsPath(command)) {
      base = effectiveCwd === void 0 ? void 0 : resolveRootedWindowsPath(command, effectiveCwd);
    } else if (effectiveCwd !== void 0) {
      base = path8.win32.normalize(path8.win32.resolve(effectiveCwd, command));
    }
    return base === void 0 ? null : tryBase(base);
  }
  const pathValue = getWindowsEnvironmentValue(env, "PATH") ?? "";
  const pathDirs = pathValue.split(path8.win32.delimiter);
  for (const dir of pathDirs) {
    if (!dir)
      continue;
    const resolvedDir = resolveWindowsPathEntry(dir, effectiveCwd, env);
    if (resolvedDir === void 0)
      continue;
    const found = tryBase(path8.win32.join(resolvedDir, command));
    if (found)
      return found;
  }
  return null;
}
function resolveWindowsCommandForEnvironment(command, cwd, env) {
  const effectiveCwd = resolveEffectiveWindowsCwd(cwd, env);
  const pathValue = getWindowsEnvironmentValue(env, "PATH");
  const pathExtValue = getWindowsEnvironmentValue(env, "PATHEXT");
  const perDriveCwds = Object.entries(env).flatMap(([key, value]) => /^=[A-Za-z]:$/.test(key) ? [[key.toLowerCase(), value]] : []).sort(([left], [right]) => compareOrdinal(left, right));
  const cacheKey = JSON.stringify([
    "win32",
    command,
    pathValue === void 0 ? ["absent"] : ["present", pathValue],
    pathExtValue === void 0 ? ["absent"] : ["present", pathExtValue],
    effectiveCwd === void 0 ? ["unresolved"] : ["resolved", effectiveCwd],
    perDriveCwds
  ]);
  const cached = windowsCommandCache.get(cacheKey);
  if (cached) {
    if (cached.resolved && statIsFile(cached.resolved.resolvedPath)) {
      return cached.resolved;
    }
    if (!cached.resolved && Date.now() - cached.checkedAt <= WINDOWS_COMMAND_NEGATIVE_CACHE_TTL_MS) {
      return null;
    }
    windowsCommandCache.delete(cacheKey);
  }
  const resolved = resolveWindowsCommandUncached(command, effectiveCwd, env);
  cacheWindowsCommandResult(cacheKey, resolved);
  return resolved;
}
function resolveWindowsCommandAdmitted(command, cwd, env) {
  const admission = admitLookup(command, cwd, env);
  if (!admission.admitted) {
    return { ...admission, refusal: trustRefusalResult(command, admission) };
  }
  return {
    admitted: true,
    resolved: resolveWindowsCommandForEnvironment(command, cwd, admission.env)
  };
}
function resolveWindowsCommand(command, cwd, env) {
  return resolveWindowsCommandForEnvironment(command, cwd, env);
}
function isNpxCommand(command) {
  const base = command.split(/[\\/]/).pop() ?? command;
  return /^npx(?:\.(?:cmd|exe|bat))?$/i.test(base);
}
function disableGitFsmonitor(env) {
  addGitConfig(env, "core.fsmonitor", "false");
}
function addGitConfig(env, key, value) {
  if (process.platform === "win32") {
    const given = getWindowsEnvironmentValue(env, "GIT_CONFIG_COUNT");
    for (const spelling of windowsEnvironmentKeys(env, "GIT_CONFIG_COUNT"))
      delete env[spelling];
    if (given !== void 0)
      env.GIT_CONFIG_COUNT = given;
  }
  const count = Number(env.GIT_CONFIG_COUNT ?? 0);
  if (!Number.isInteger(count) || count < 0)
    return;
  env[`GIT_CONFIG_KEY_${count}`] = key;
  env[`GIT_CONFIG_VALUE_${count}`] = value;
  env.GIT_CONFIG_COUNT = String(count + 1);
}
function restrictWindowsProgramSearch(env) {
  if (process.platform === "win32") {
    env.NoDefaultCurrentDirectoryInExePath = "1";
  }
  return env;
}
function getSpawnEnvironment(command, overrides, stripNpmConfig) {
  const ambient = { ...process.env, GIT_OPTIONAL_LOCKS: "0" };
  const merged = restrictWindowsProgramSearch(process.platform === "win32" ? mergeWindowsEnvironment(ambient, overrides) : { ...ambient, ...overrides });
  disableGitFsmonitor(merged);
  const offline = isToolInstallDisabled() && isNpxCommand(command);
  if (!stripNpmConfig) {
    if (offline)
      merged.npm_config_offline = "true";
    return merged;
  }
  const stripped = {};
  for (const [key, value] of Object.entries(merged)) {
    if (!/^npm_config_/i.test(key))
      stripped[key] = value;
  }
  if (offline)
    stripped.npm_config_offline = "true";
  return stripped;
}
function isSpawnLookup(command) {
  if (process.platform !== "win32")
    return !command.includes("/");
  return !/[\\/]/.test(command) && driveLetter(command) === void 0;
}
function searchPathEntryDir(entry, cwd, env) {
  if (process.platform === "win32") {
    if (entry === "")
      return void 0;
    return resolveWindowsPathEntry(entry, resolveEffectiveWindowsCwd(cwd, env), env);
  }
  return posixSearchPathEntryDir(entry, cwd);
}
function posixSearchPathEntryDir(entry, cwd) {
  if (entry === "")
    return cwd;
  return path8.isAbsolute(entry) ? entry : `${cwd}${path8.sep}${entry}`;
}
function trustScopedSearchPath(pathValue, cwd = process.cwd(), env = process.env, rootEntry) {
  if (pathValue === void 0)
    return void 0;
  const trust = getProjectTrustState();
  if (trust === "trusted" && rootEntry === void 0)
    return pathValue;
  const owned = trust === "trusted" ? () => false : sessionRepositoryJudge();
  const kept = [];
  for (const entry of pathValue.split(path8.delimiter)) {
    const dir = searchPathEntryDir(entry, cwd, env);
    const bySession = dir !== void 0 && owned(dir);
    const byRoot = !bySession && rootEntry?.(entry) === true;
    if (!bySession && !byRoot) {
      kept.push(entry);
      continue;
    }
    const real = realpathOrResolve(dir ?? path8.resolve(cwd, entry));
    if (recordDegradationOnce({
      kind: "trust-refusal",
      subject: `project-path-entry:${real}`,
      reason: byRoot ? `search-path entry inside an LSP root not admitted for project code ignored: pi project trust is ${trust}` : `search-path entry inside the project ignored: pi project trust is ${trust}`
    })) {
      logExtension({
        subsystem: "project-trust",
        level: "warn",
        message: trust === "trusted" ? "search-path entry inside an LSP root not admitted for project code ignored" : "search-path entry inside the project ignored: mark the project trusted in pi or upgrade pi",
        metadata: { entry, dir: real, trust }
      });
    }
  }
  return kept.length > 0 ? kept.join(path8.delimiter) : void 0;
}
function trustScopedEnvironment(env, cwd = process.cwd(), rootEntry) {
  const keys = process.platform === "win32" ? windowsEnvironmentKeys(env, "PATH") : ["PATH"];
  const lastKey = keys.at(-1);
  if (lastKey === void 0)
    return env;
  const value = env[lastKey];
  const scoped = trustScopedSearchPath(value, cwd, env, rootEntry);
  if (scoped === value)
    return env;
  const next = { ...env };
  for (const key of keys) {
    if (scoped === void 0)
      delete next[key];
    else
      next[key] = scoped;
  }
  return next;
}
function resolveSearchPathCommand(command, pathValue, cwd) {
  if (pathValue === void 0)
    return void 0;
  for (const entry of pathValue.split(path8.delimiter)) {
    const dir = posixSearchPathEntryDir(entry, cwd);
    const candidate = `${dir}${path8.sep}${command}`;
    try {
      if (!fs7.statSync(candidate).isFile())
        continue;
      fs7.accessSync(candidate, fs7.constants.X_OK);
      return candidate;
    } catch {
    }
  }
  return void 0;
}
var RUNS_NO_PROJECT_CODE = /* @__PURE__ */ new Set(["which", "where"]);
function refuseProjectFile(executable) {
  recordProjectCommandRefusal(executable);
  const trust = getProjectTrustState();
  const why = !isSessionRepositoryPath(executable) ? "is in a folder outside the session's project" : trust === "trusted" ? "is in a folder of the project that pi has not trusted" : `is inside the project, which pi has not trusted (${trust})`;
  return { admitted: false, executable, reason: `${executable} ${why}` };
}
function admitSpawn(command, args, options, env, ownGitKeys) {
  const admission = judgeSpawn(command, args, options, env, ownGitKeys);
  if (admission.admitted)
    return admission;
  const runner = spawnCooldownScope.getStore();
  if (runner)
    runner.startRefused = true;
  return admission;
}
function judgeSpawn(command, args, options, env, ownGitKeys) {
  const admission = admitLookup(command, options?.cwd, env);
  if (!admission.admitted)
    return admission;
  const lookup = isSpawnLookup(command);
  const untrusted = getProjectTrustState() === "untrusted";
  if (!lookup) {
    const named = path8.resolve(options?.cwd ?? process.cwd(), command);
    if (untrusted && isSessionRepositoryPath(named) || inUnadmittedSpawnRoot(named))
      return refuseProjectFile(named);
  }
  if (!untrusted)
    return admission;
  const isGit = command === "git";
  const git = isGit ? planUntrustedGit(args, ownGitKeys) : void 0;
  if (isGit ? git : options?.runsProjectCode === false || lookup && RUNS_NO_PROJECT_CODE.has(command)) {
    const own = { ...admission.env, ...NO_GIT_TRANSPORT };
    for (const [key, value] of [NO_GIT_HOOKS, ...git?.settings ?? []])
      addGitConfig(own, key, value);
    return {
      admitted: true,
      env: own,
      args: git?.args ?? args,
      filtersOff: git?.filtersOff ?? []
    };
  }
  const identity = options?.cooldown || spawnCooldownScope.getStore();
  recordDegradationOnce({
    kind: "trust-refusal",
    subject: identity?.tool ?? options?.resourceLabel ?? basenameForShape(command),
    reason: PROJECT_CODE_REFUSED
  });
  return {
    admitted: false,
    executable: command,
    reason: PROJECT_CODE_REFUSED
  };
}
function admitLookup(command, cwd, env) {
  const trusted = getProjectTrustState() === "trusted";
  if (trusted && unadmittedSpawnRoot() === void 0)
    return { admitted: true, env };
  const childCwd = cwd ?? process.cwd();
  const scoped = trustScopedEnvironment(env, childCwd);
  if (!isSpawnLookup(command))
    return { admitted: true, env: scoped };
  const executable = process.platform === "win32" ? resolveWindowsCommandForEnvironment(command, cwd, scoped)?.resolvedPath : resolveSearchPathCommand(command, scoped.PATH, childCwd);
  if (executable === void 0 || !(!trusted && isSessionRepositoryPath(executable) || inUnadmittedSpawnRoot(executable)))
    return { admitted: true, env: scoped };
  return refuseProjectFile(executable);
}
var OWN_GIT_READ_MS = 5e3;
async function untrustedGitRead(args, options) {
  const result = await safeSpawnAsync("git", args, {
    ...options,
    input: "",
    cooldown: false,
    timeout: Math.min(OWN_GIT_READ_MS, options?.timeout ?? OWN_GIT_READ_MS),
    maxOutputBytes: DEFAULT_MAX_OUTPUT_BYTES
  });
  return result.status === 0 && !result.error && !result.outputTruncated ? result.stdout : void 0;
}
function trustRefusalResult(command, refusal) {
  const message = `Refusing to run "${command}": ${refusal.reason}`;
  const cause = Object.assign(new Error(message), { code: "EACCES" });
  return {
    stdout: "",
    stderr: message,
    status: null,
    error: cause,
    failure: "spawn",
    spawnFailure: new SpawnFailureError("trust-refused", message, cause)
  };
}
var CMD_UNSAFE_CHARS = /["%!\r\n]/;
function findCmdUnsafeValue(command, args) {
  if (CMD_UNSAFE_CHARS.test(command))
    return command;
  return args.find((arg) => CMD_UNSAFE_CHARS.test(arg));
}
function synthesizeEnoentError(command) {
  const err = new Error(`spawn ${command} ENOENT`);
  err.code = "ENOENT";
  err.syscall = "spawn";
  err.path = command;
  return err;
}
var utf8ConsoleCodePageApplied = false;
function ensureUtf8ConsoleCodePageOnce() {
  if (utf8ConsoleCodePageApplied)
    return;
  utf8ConsoleCodePageApplied = true;
  try {
    const cmdExe = windowsExe("cmd.exe");
    spawnSync(cmdExe, ["/d", "/s", "/c", `${windowsExe("chcp.com")} 65001 >nul 2>&1`], {
      shell: false,
      windowsHide: true,
      // #1980 population sweep: a synchronous spawn with no timeout parks
      // the event loop for as long as the child takes, and nothing here
      // bounds that. `chcp` is normally instant, but this runs before the
      // FIRST real spawn of the process, which is exactly when a cold or
      // antivirus-throttled cmd.exe is slowest. Matches the 5s bound every
      // other synchronous child-process site in this repo already carries.
      timeout: 5e3
    });
  } catch {
  }
}
var EXIT_PIPE_IDLE_GRACE_MS = 100;
var EXIT_PIPE_IDLE_MAX_WAIT_MS = 2e3;
var SPAWN_SAMPLER_TEARDOWN_GRACE_MS = 5e3;
var OWNER_TAG_WAIT_MS = 2e3;
var OWNER_TAG_READ_MS = 5e3;
async function safeSpawnAsync(command, args, options) {
  const configuredTimeout = options?.timeout !== void 0 && Number.isFinite(options.timeout) && options.timeout >= 0 ? options.timeout : 3e4;
  const deadlineRemaining = options?.deadlineAt !== void 0 && Number.isFinite(options.deadlineAt) ? options.deadlineAt - Date.now() : Number.POSITIVE_INFINITY;
  let timeout = Math.max(0, Math.min(configuredTimeout, deadlineRemaining));
  const callerSignal = options?.signal ?? (options?.ignoreAmbientSignal ? void 0 : ambientAbortSignal);
  const scopedSignal = options?.ignoreAmbientSignal ? void 0 : spawnAbortScope.getStore();
  const abortSignal = scopedSignal && callerSignal ? AbortSignal.any([scopedSignal, callerSignal]) : scopedSignal ?? callerSignal;
  const cooldown = options?.cooldown ?? (options?.ignoreAmbientSignal ? void 0 : spawnCooldownScope.getStore());
  const owner = process.platform === "win32" ? void 0 : ownOwnerTag();
  let ownerTag = owner === void 0 ? void 0 : formatOwnerTag(owner);
  const ownBudget = timeout === configuredTimeout;
  let ownGitKeys;
  if (command === "git" && !abortSignal?.aborted && getProjectTrustState() === "untrusted") {
    const deadlineAt = Date.now() + timeout;
    ownGitKeys = await readOwnGitKeys(args, (read) => untrustedGitRead(read, { ...options, deadlineAt }));
    timeout = Math.max(0, deadlineAt - Date.now());
  }
  if (ownerTag === void 0 && process.platform !== "win32" && process.platform !== "linux" && !ownStartWaitSpent() && !abortSignal?.aborted && timeout > 0 && // A command the chokepoint below will refuse leaves the one wait unspent.
  admitSpawn(command, args, options, getSpawnEnvironment(command, options?.env, options?.stripNpmConfig), ownGitKeys).admitted) {
    const waitStartedAt = Date.now();
    ownerTag = await withDeadline(untilAborted(ownerTagForChildren({ timeoutMs: OWNER_TAG_READ_MS }), abortSignal), {
      ms: Math.min(OWNER_TAG_WAIT_MS, Math.floor(timeout / 4)),
      onTimeout: "undefined"
    });
    timeout = Math.max(0, timeout - (Date.now() - waitStartedAt));
    if (ownerTag === void 0 && !abortSignal?.aborted)
      spendOwnStartWait();
  }
  let filtersOff;
  const result = await new Promise((resolve8) => {
    if (abortSignal?.aborted) {
      const cause = new Error("Spawn aborted before start");
      resolve8({
        stdout: "",
        stderr: "",
        status: null,
        error: cause,
        failure: "aborted",
        spawnFailure: new SpawnFailureError("killed", cause.message, cause)
      });
      return;
    }
    if (timeout <= 0) {
      const cause = new Error(`Process timed out after ${timeout}ms`);
      resolve8({
        stdout: "",
        stderr: "",
        status: null,
        error: cause,
        failure: "timeout",
        spawnFailure: new SpawnFailureError("timeout", cause.message, cause)
      });
      return;
    }
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let aborted = false;
    let killed = false;
    let outputTruncated = false;
    let killedForOutputCap2 = false;
    let observedOutputBytes = 0;
    let retainedOutputBytes = 0;
    let outputHandlerFailed = false;
    let streamingMatch = false;
    let resolved = false;
    let pendingSpawnError;
    let escalationTimer;
    let teardownStartedAtMs;
    let teardownEscalated = false;
    let closed = false;
    let rearmIdleGrace;
    const callerCap = options?.maxOutputBytes;
    const capFromCaller = callerCap !== void 0 && Number.isFinite(callerCap) && callerCap > 0;
    const maxOutputBytes = capFromCaller ? Math.floor(callerCap) : DEFAULT_MAX_OUTPUT_BYTES;
    const outputTruncationMarker = "\n...[output truncated]...\n";
    let retainedHead = [];
    let retainedTail = [];
    let retainedTailBytes = 0;
    let retainedTailLimit = 0;
    let truncationStream = "stderr";
    const streamingMatcher = options?.matchWhileStreaming;
    const streamingCarryBytes = streamingMatcher ? Math.max(0, streamingMatcher.source.length - 1) : 0;
    const streamingCarry = {
      stdout: "",
      stderr: ""
    };
    const bytePrefix = (text, bytes) => Buffer.from(text).subarray(0, bytes).toString();
    const byteSuffix = (text, bytes) => {
      const buffer = Buffer.from(text);
      return buffer.subarray(Math.max(0, buffer.byteLength - bytes)).toString();
    };
    const appendTail = (part, maxBytes) => {
      if (maxBytes <= 0)
        return;
      retainedTail.push({ stream: part.stream, text: part.text });
      retainedTailBytes += Buffer.byteLength(part.text);
      while (retainedTailBytes > maxBytes && retainedTail.length > 0) {
        const first = retainedTail[0];
        const excess = retainedTailBytes - maxBytes;
        const firstBytes = Buffer.byteLength(first.text);
        if (firstBytes <= excess) {
          retainedTail.shift();
          retainedTailBytes -= firstBytes;
        } else {
          first.text = byteSuffix(first.text, firstBytes - excess);
          retainedTailBytes -= excess;
        }
      }
    };
    const renderOutput = (stream) => {
      const head = retainedHead.filter((part) => part.stream === stream).map((part) => part.text).join("");
      const tail = retainedTail.filter((part) => part.stream === stream).map((part) => part.text).join("");
      const marker = stream === truncationStream ? outputTruncationMarker : "";
      return head + marker + tail;
    };
    const refreshRetainedOutputs = () => {
      stdout = renderOutput("stdout");
      stderr = renderOutput("stderr");
    };
    const appendOutput = (stream, current, chunk) => {
      const text = typeof chunk === "string" ? chunk : chunk.toString();
      if (outputTruncated) {
        appendTail({ stream, text }, retainedTailLimit);
        truncationStream = stream;
        return renderOutput(stream);
      }
      const bytes = Buffer.byteLength(text);
      if (retainedOutputBytes + bytes <= maxOutputBytes) {
        retainedOutputBytes += bytes;
        return current + text;
      }
      outputTruncated = true;
      truncationStream = stream;
      const available = Math.max(0, maxOutputBytes - Buffer.byteLength(outputTruncationMarker));
      const headBytes = Math.floor(available / 2);
      const tailBytes = available - headBytes;
      retainedTailLimit = tailBytes;
      const parts = [
        { stream: "stdout", text: stdout },
        { stream: "stderr", text: stderr },
        { stream, text }
      ];
      let headRemaining = headBytes;
      for (const part of parts) {
        if (headRemaining <= 0)
          break;
        const kept = bytePrefix(part.text, headRemaining);
        if (kept)
          retainedHead.push({ stream: part.stream, text: kept });
        headRemaining -= Buffer.byteLength(kept);
      }
      let tailRemaining = tailBytes;
      for (let index = parts.length - 1; index >= 0 && tailRemaining > 0; index--) {
        const part = parts[index];
        const kept = byteSuffix(part.text, tailRemaining);
        if (kept) {
          retainedTail.unshift({ stream: part.stream, text: kept });
          tailRemaining -= Buffer.byteLength(kept);
        }
      }
      retainedTailBytes = tailBytes - tailRemaining;
      return renderOutput(stream);
    };
    const matchStreamingChunk = (stream, chunk) => {
      if (streamingMatch || !streamingMatcher)
        return;
      const text = typeof chunk === "string" ? chunk : chunk.toString();
      streamingMatcher.lastIndex = 0;
      streamingMatch = streamingMatcher.test(streamingCarry[stream] + text);
      if (streamingCarryBytes > 0) {
        streamingCarry[stream] = Buffer.from(streamingCarry[stream] + text).subarray(-streamingCarryBytes).toString();
      }
    };
    const isWindows2 = process.platform === "win32";
    const admission = admitSpawn(command, args, options, getSpawnEnvironment(command, options?.env, options?.stripNpmConfig), ownGitKeys);
    if (!admission.admitted) {
      resolve8(trustRefusalResult(command, admission));
      return;
    }
    filtersOff = admission.filtersOff;
    const childArgs = admission.args ?? args;
    const spawnEnv = withOwnerTag(admission.env, ownerTag);
    const spawnCwd = isWindows2 ? resolveEffectiveWindowsCwd(options?.cwd, spawnEnv) ?? options?.cwd : options?.cwd;
    let spawnCmd = command;
    let spawnArgs = childArgs;
    let windowsVerbatimArguments = false;
    let resolutionError;
    if (isWindows2) {
      const resolved2 = resolveWindowsCommand(command, options?.cwd, spawnEnv);
      if (!resolved2) {
        resolutionError = synthesizeEnoentError(command);
      } else if (resolved2.ext === ".cmd" || resolved2.ext === ".bat") {
        const unsafeValue = findCmdUnsafeValue(resolved2.resolvedPath, childArgs);
        if (unsafeValue !== void 0) {
          resolutionError = new Error(`Refusing to spawn "${resolved2.resolvedPath}" via cmd.exe: ${JSON.stringify(unsafeValue)} contains a character (", %, !, or CR/LF) that cannot be safely escaped on a cmd.exe /c command line (CWE-78, #817). Rename/quote the value or invoke the tool without going through cmd.exe.`);
        } else {
          spawnCmd = windowsExe("cmd.exe");
          spawnArgs = [
            "/d",
            "/s",
            "/c",
            buildWindowsShellCommand(resolved2.resolvedPath, childArgs)
          ];
          windowsVerbatimArguments = true;
        }
      } else {
        ensureUtf8ConsoleCodePageOnce();
        spawnCmd = resolved2.resolvedPath;
        spawnArgs = childArgs;
      }
    }
    if (resolutionError) {
      void classifySpawnFailure(resolutionError, {
        command,
        cwd: options?.cwd
      }).then((spawnFailure) => resolve8({
        stdout: "",
        stderr: "",
        status: null,
        error: resolutionError,
        failure: "spawn",
        spawnFailure
      }));
      return;
    }
    let child;
    const posixProcessGroup = process.platform !== "win32";
    try {
      child = spawn(spawnCmd, spawnArgs, {
        cwd: spawnCwd,
        env: spawnEnv,
        windowsHide: true,
        shell: false,
        windowsVerbatimArguments,
        detached: posixProcessGroup
      });
    } catch (err) {
      const cause = toError(err);
      void classifySpawnFailure(cause, { command, cwd: options?.cwd }).then((spawnFailure) => resolve8({
        stdout: "",
        stderr: "",
        status: null,
        error: cause,
        failure: "spawn",
        spawnFailure
      }));
      return;
    }
    if (options?.input !== void 0) {
      child.stdin?.on("error", () => {
      });
      child.stdin?.end(options.input);
    }
    noteUntaggedChild(child.pid, ownerTag);
    const ownsChildPid = isOwnLiveChild(child.pid, "safe-spawn-register");
    if (ownsChildPid && (posixProcessGroup || options?.lifetimeCoupled)) {
      installLifetimeCleanup();
      lifetimeState().pids.add(child.pid);
    }
    let usageSampler;
    try {
      usageSampler = startSpawnUsageSampler(
        // The poll CADENCE is the sampler's own policy (it owns the backoff
        // too); the DEADLINE is this function's. Passing `undefined` rather
        // than importing the cadence constant keeps this module's view of
        // the sampler at one export, which is also what every existing
        // `vi.mock` of it provides.
        child.pid,
        void 0,
        timeout + SPAWN_SAMPLER_TEARDOWN_GRACE_MS
      );
    } catch {
      usageSampler = { stop: () => null };
    }
    const spawnStartedAt = Date.now();
    const resourceLabel = options?.resourceLabel ?? command;
    const registryChildPid = ownsChildPid ? child.pid : void 0;
    const noteOwnedChildLedgerFailure = (operation, err) => {
      recordDegradationOnce({
        kind: "safe-spawn-owned-child-registry-failed",
        subject: "owned-child-registry",
        reason: `${operation} failed: ${String(err)}`
      });
    };
    const registryChildRecorded = registryChildPid === void 0 ? Promise.resolve() : trackOwnedChildLedger(Promise.resolve().then(() => recordOwnedChild({
      pid: registryChildPid,
      serverId: `safe-spawn:${resourceLabel}`,
      command: spawnCmd,
      spawnedAtMs: spawnStartedAt
    })).catch((err) => noteOwnedChildLedgerFailure("record", err)));
    let registryChildRemoved = false;
    const removeRegistryChild = () => {
      if (registryChildPid === void 0 || registryChildRemoved)
        return;
      registryChildRemoved = true;
      void trackOwnedChildLedger(registryChildRecorded.then(() => removeOwnedChild(registryChildPid)).catch((err) => noteOwnedChildLedgerFailure("remove", err)));
    };
    const releaseRegistryChild = () => {
      if (registryChildPid === void 0)
        return;
      releaseWhenGroupGone2(registryChildPid, removeRegistryChild);
    };
    const settleOwnership = () => {
      if (!child.pid)
        return;
      lifetimeState().pids.delete(child.pid);
      if (posixProcessGroup && ownsChildPid)
        holdOutlivingGroup(child.pid, child, resourceLabel);
    };
    let killFailed = false;
    const trySend = (send) => {
      try {
        send();
        return true;
      } catch {
        return false;
      }
    };
    const noteKillFailure = (phase) => {
      if (killFailed)
        return;
      killFailed = true;
      incrementDegradationCount({
        kind: "spawn-kill-failed",
        subject: resourceLabel,
        reason: `every signal available for the ${phase} teardown was refused; the child may still be running`,
        metadata: { phase, pid: child.pid }
      });
    };
    const killTree = async (phase) => {
      if (isWindows2 && child.pid && child.pid > 0) {
        const taskkill = windowsExe("taskkill.exe");
        try {
          await new Promise((done) => {
            const killer = spawn(taskkill, ["/F", "/T", "/PID", String(child.pid)], {
              shell: false,
              windowsHide: true,
              stdio: "ignore"
            });
            killer.once("close", () => done());
            killer.once("error", () => {
              if (!trySend(() => child.kill("SIGKILL")))
                noteKillFailure(phase);
              done();
            });
          });
        } catch {
          if (!trySend(() => child.kill("SIGKILL")))
            noteKillFailure(phase);
        }
      } else if (posixProcessGroup && ownsChildPid) {
        const pgid = -child.pid;
        if (!trySend(() => process.kill(pgid, "SIGTERM"))) {
          if (!trySend(() => child.kill("SIGTERM")))
            noteKillFailure(phase);
        }
        escalationTimer = setTimeout(() => {
          const escalated = trySend(() => {
            if (realIsProcessGroupGone(-pgid) || !isOwnLiveChild(-pgid, "safe-spawn-escalation"))
              return;
            teardownEscalated = true;
            logLatency({
              type: "phase",
              phase: "spawn_group_kill_escalation",
              filePath: "",
              durationMs: 0,
              metadata: { pgid: child.pid }
            });
            trySend(() => process.kill(pgid, "SIGKILL"));
          });
          if (!escalated)
            noteKillFailure(phase);
        }, 1e3);
      } else {
        if (!trySend(() => child.kill("SIGTERM")))
          noteKillFailure(phase);
        escalationTimer = setTimeout(() => {
          if (closed)
            return;
          teardownEscalated = true;
          if (!trySend(() => child.kill("SIGKILL")))
            noteKillFailure(phase);
        }, 1e3);
      }
    };
    const onAbort = () => {
      aborted = true;
      if (!killed && !child.killed) {
        killed = true;
        void killTree("abort");
      }
    };
    abortSignal?.addEventListener("abort", onAbort, { once: true });
    let killPromise;
    const stopForOutputLimit = () => {
      const waitingForStreamingMatch = streamingMatcher !== void 0 && !streamingMatch;
      if (outputTruncated && !waitingForStreamingMatch && !killed && !child.killed) {
        killedForOutputCap2 = true;
        killed = true;
        killPromise = killTree("output-cap");
      }
    };
    const recordOutputCapTrip = () => {
      incrementDegradationCount({
        kind: "spawn-output-cap-truncated",
        subject: resourceLabel,
        reason: `retained output reached the ${maxOutputBytes}-byte ${capFromCaller ? "caller" : "default"} cap after ${observedOutputBytes} bytes; child ${killedForOutputCap2 ? "terminated" : "left running"}`,
        metadata: {
          capBytes: maxOutputBytes,
          capSource: capFromCaller ? "caller" : "default",
          observedBytes: observedOutputBytes,
          killed: killedForOutputCap2
        }
      });
    };
    const failOutputHandler = (stream, error) => {
      outputHandlerFailed = true;
      outputTruncated = true;
      incrementDegradationCount({
        kind: "spawn-output-handler-fault",
        subject: resourceLabel,
        reason: `${stream} chunk handling threw ${error.name} after ${observedOutputBytes} bytes; retention stopped and the child was terminated`,
        metadata: {
          stream,
          error: error.name,
          capBytes: maxOutputBytes,
          observedBytes: observedOutputBytes
        }
      });
      if (!killed && !child.killed) {
        killedForOutputCap2 = true;
        killed = true;
        killPromise = killTree("handler-fault");
      }
    };
    child.stdout?.setEncoding("utf-8");
    child.stderr?.setEncoding("utf-8");
    const onOutputChunk = (stream, data) => {
      if (outputHandlerFailed)
        return;
      try {
        observedOutputBytes += Buffer.byteLength(data);
        const wasTruncated = outputTruncated;
        matchStreamingChunk(stream, data);
        if (stream === "stdout")
          stdout = appendOutput(stream, stdout, data);
        else
          stderr = appendOutput(stream, stderr, data);
        if (outputTruncated)
          refreshRetainedOutputs();
        stopForOutputLimit();
        if (!wasTruncated && outputTruncated)
          recordOutputCapTrip();
        rearmIdleGrace?.();
      } catch (error) {
        failOutputHandler(stream, toError(error));
      }
    };
    child.stdout?.on("data", (data) => onOutputChunk("stdout", data));
    child.stderr?.on("data", (data) => onOutputChunk("stderr", data));
    let closeSeen = false;
    let closedAtMs;
    child.on("close", () => {
      closeSeen = true;
      closedAtMs ??= Date.now();
    });
    const timeoutId = setTimeout(() => {
      timedOut = true;
      if (!killed && !child.killed) {
        killed = true;
        teardownStartedAtMs = Date.now();
        killPromise = killTree("timeout");
      }
    }, timeout);
    let retainedUsage;
    let retainedElapsedMs;
    const stopResourceUsage = () => {
      if (retainedUsage === void 0) {
        retainedUsage = usageSampler.stop();
        retainedElapsedMs = Date.now() - spawnStartedAt;
      }
      return retainedUsage;
    };
    const finishResourceUsage = (outcome) => {
      const summary = stopResourceUsage();
      if (!summary)
        return void 0;
      const sampled = summary.sampleCount > 0;
      const elapsedMs = retainedElapsedMs ?? Date.now() - spawnStartedAt;
      const reason = sampled ? void 0 : summary.reason ?? "unavailable";
      try {
        logLatency({
          type: "phase",
          phase: "spawn_resource_usage",
          filePath: "",
          // durationMs is sampling work, not the child's lifetime (#5379).
          durationMs: 0,
          metadata: {
            command: resourceLabel,
            ...sampled ? summary : {
              sampleCount: 0,
              reason
            },
            elapsedMs,
            outcome
          }
        });
        if (reason === "unavailable") {
          incrementDegradationCount({
            kind: "spawn-usage-unsampled",
            subject: reason,
            reason: `spawn usage unsampled: ${reason}`,
            metadata: { command: resourceLabel, outcome, elapsedMs }
          });
        }
      } catch {
      }
      return sampled ? summary : void 0;
    };
    const waitForPipeIdle = () => {
      if (!child.stdout && !child.stderr)
        return Promise.resolve();
      if (closeSeen)
        return Promise.resolve();
      return new Promise((finishIdleWait) => {
        let settled2 = false;
        let graceTimer;
        let graceSettle;
        let capSettle;
        const capTimer = setTimeout(() => {
          capSettle = setImmediate(finish);
        }, EXIT_PIPE_IDLE_MAX_WAIT_MS);
        const finish = () => {
          if (settled2)
            return;
          settled2 = true;
          rearmIdleGrace = void 0;
          if (graceTimer)
            clearTimeout(graceTimer);
          clearTimeout(capTimer);
          clearImmediate(graceSettle);
          clearImmediate(capSettle);
          child.removeListener?.("close", finish);
          finishIdleWait();
        };
        child.on("close", finish);
        rearmIdleGrace = () => {
          if (graceTimer)
            clearTimeout(graceTimer);
          clearImmediate(graceSettle);
          graceTimer = setTimeout(() => {
            graceSettle = setImmediate(finish);
          }, EXIT_PIPE_IDLE_GRACE_MS);
        };
        rearmIdleGrace();
      });
    };
    let settled = false;
    const onChildSettle = (code, signal) => {
      if (settled || resolved)
        return;
      settled = true;
      closed = true;
      clearTimeout(timeoutId);
      abortSignal?.removeEventListener("abort", onAbort);
      settleOwnership();
      stopResourceUsage();
      void finalize(code, signal);
    };
    const finalize = async (code, signal) => {
      await killPromise;
      if (resolved)
        return;
      if (escalationTimer && !posixProcessGroup) {
        clearTimeout(escalationTimer);
      }
      resolved = true;
      await waitForPipeIdle();
      releaseRegistryChild();
      const settledOutcome = timedOut ? "timeout" : aborted ? "aborted" : signal ? "signal" : code === null || code < 0 ? "spawn" : "exited";
      const resourceUsage = finishResourceUsage(settledOutcome);
      const outputInfo = {
        ...outputTruncated ? { outputTruncated: true } : {},
        ...killedForOutputCap2 ? { killedForOutputCap: true } : {},
        ...killFailed ? { killFailed: true } : {}
      };
      const streamingMatchInfo = streamingMatch ? { streamingMatch: true } : {};
      const signalInfo = signal ? { signal } : {};
      if (timedOut) {
        const cause = new Error(`Process timed out after ${timeout}ms (killed with ${signal || "SIGTERM"})`);
        const timeoutTeardown = resolveTeardownOutcome({
          killStartedAtMs: teardownStartedAtMs,
          deathObservedAtMs: closedAtMs,
          escalated: teardownEscalated
        });
        resolve8({
          stdout,
          stderr,
          status: null,
          error: cause,
          failure: "timeout",
          ...signalInfo,
          ...timeoutTeardown && { timeoutTeardown },
          spawnFailure: new SpawnFailureError("timeout", cause.message, cause),
          ...outputInfo,
          ...streamingMatchInfo,
          resourceUsage
        });
      } else if (aborted) {
        const cause = new Error("Spawn aborted");
        resolve8({
          stdout,
          stderr,
          status: null,
          error: cause,
          failure: "aborted",
          ...signalInfo,
          spawnFailure: new SpawnFailureError("killed", cause.message, cause),
          ...outputInfo,
          ...streamingMatchInfo,
          resourceUsage
        });
      } else if (signal) {
        const cause = new Error(`Process killed by signal: ${signal}`);
        resolve8({
          stdout,
          stderr,
          status: null,
          error: cause,
          failure: "signal",
          ...signalInfo,
          spawnFailure: new SpawnFailureError("killed", cause.message, cause),
          ...outputInfo,
          ...streamingMatchInfo,
          resourceUsage
        });
      } else if (code === null || code < 0) {
        const cause = pendingSpawnError ?? synthesizeEnoentError(command);
        const spawnFailure = await classifySpawnFailure(cause, {
          command,
          cwd: options?.cwd
        });
        resolve8({
          stdout,
          stderr,
          status: code,
          error: cause,
          failure: "spawn",
          spawnFailure,
          ...outputInfo,
          ...streamingMatchInfo,
          resourceUsage
        });
      } else {
        resolve8({
          stdout,
          stderr,
          status: code,
          ...outputInfo,
          ...streamingMatchInfo,
          resourceUsage
        });
      }
    };
    child.on("exit", onChildSettle);
    child.on("close", onChildSettle);
    child.once("close", releaseRegistryChild);
    child.on("error", (err) => {
      pendingSpawnError = err;
      if (resolved)
        return;
      resolved = true;
      closed = true;
      clearTimeout(timeoutId);
      abortSignal?.removeEventListener("abort", onAbort);
      if (escalationTimer && !posixProcessGroup) {
        clearTimeout(escalationTimer);
      }
      settleOwnership();
      let failure = "spawn";
      if (aborted)
        failure = "aborted";
      else if (timedOut)
        failure = "timeout";
      const resourceUsage = finishResourceUsage(failure);
      const controlFailure = aborted ? new SpawnFailureError("killed", err.message, err) : timedOut ? new SpawnFailureError("timeout", err.message, err) : void 0;
      const finish = (spawnFailure) => resolve8({
        stdout,
        stderr,
        status: null,
        error: err,
        failure,
        spawnFailure,
        ...outputTruncated ? { outputTruncated: true } : {},
        ...killedForOutputCap2 ? { killedForOutputCap: true } : {},
        ...killFailed ? { killFailed: true } : {},
        ...streamingMatch ? { streamingMatch: true } : {},
        resourceUsage
      });
      if (controlFailure)
        finish(controlFailure);
      else {
        void classifySpawnFailure(err, { command, cwd: options?.cwd }).then(finish);
      }
    });
  });
  if (cooldown && result.failure === "timeout" && ownBudget && timeout > 0) {
    noteSpawnTimeout({
      tool: cooldown.tool,
      command,
      subject: cooldown.subject,
      phase: cooldown.phase,
      durationMs: timeout,
      ...result.timeoutTeardown && { teardown: result.timeoutTeardown }
    });
  }
  return filtersOff?.length ? { ...result, filtersOff } : result;
}
async function isCommandAvailableAsync(command) {
  const finder = process.platform === "win32" ? "where" : "which";
  const result = await safeSpawnAsync(finder, [command], { timeout: 5e3 });
  return result.status === 0 && !result.error;
}
async function findCommandAsync(command) {
  const finder = process.platform === "win32" ? "where" : "which";
  const result = await safeSpawnAsync(finder, [command], { timeout: 5e3 });
  if (result.status !== 0 || result.error)
    return null;
  return admittedLookupAnswer(result.stdout);
}

// dist/clients/git-tracked-ignore.js
function recordTruncatedLsFiles(parseSite) {
  recordDegradationOnce({
    kind: "git-tracked-ignore-truncated",
    subject: `git-ls-files:${parseSite}`,
    reason: "safeSpawnAsync capped git ls-files stdout"
  });
}
var MAX_LS_FILES_OUTPUT_BYTES = 16 * 1024 * 1024;
function parseGitFileIds(stdout, fileId) {
  const ids = /* @__PURE__ */ new Set();
  let previousDir = "";
  let excluded = false;
  for (const line of stdout.split("\n")) {
    const rel = line.trim();
    if (!rel)
      continue;
    const slash = rel.lastIndexOf("/");
    const dir = slash < 0 ? "" : rel.slice(0, slash);
    if (dir !== previousDir) {
      previousDir = dir;
      excluded = dir.split("/").some((segment) => isExcludedDirName(segment));
    }
    if (!excluded)
      ids.add(fileId(rel));
  }
  return ids;
}
function parseUntrackedIgnoredOutput(stdout, cwd) {
  return parseGitFileIds(stdout, (rel) => normalizeMapKey(join7(cwd, rel)));
}
async function fetchUntrackedIgnoredIds(cwd) {
  try {
    const result = await safeSpawnAsync("git", ["ls-files", "--others", "--ignored", "--exclude-standard"], {
      cwd,
      timeout: 1e4,
      maxOutputBytes: MAX_LS_FILES_OUTPUT_BYTES,
      resourceLabel: "git-tracked-ignore"
    });
    if (truncatedByOutputCap(result)) {
      recordTruncatedLsFiles("untracked-ignored");
      return void 0;
    }
    if (result.error || result.status !== 0)
      return void 0;
    return parseUntrackedIgnoredOutput(result.stdout, cwd);
  } catch {
    return void 0;
  }
}
var CACHE_TTL_MS = 3e4;
var _cache = /* @__PURE__ */ new Map();
function collectUntrackedIgnoredIds(cwd) {
  const key = normalizeMapKey(cwd);
  const now = Date.now();
  const cached = _cache.get(key);
  if (cached && now - cached.fetchedAtMs < CACHE_TTL_MS)
    return cached.promise;
  const promise = fetchUntrackedIgnoredIds(cwd);
  _cache.set(key, { promise, fetchedAtMs: now });
  return promise;
}
function parseTrackedFilesOutput(stdout, cwd) {
  const base = normalizeMapKey(cwd);
  const prefix = isAbsolute4(base) ? join7(base, "./") : "";
  return parseGitFileIds(stdout, (rel) => {
    const simple = prefix && !/(^|\/)[./]|\\/.test(rel);
    return normalizeEphemeralMapKey(simple ? prefix + rel : join7(base, rel));
  });
}
async function fetchTrackedFiles(cwd) {
  try {
    const result = await safeSpawnAsync("git", ["ls-files"], {
      cwd,
      timeout: 1e4,
      maxOutputBytes: MAX_LS_FILES_OUTPUT_BYTES,
      resourceLabel: "git-tracked-ignore"
    });
    if (truncatedByOutputCap(result)) {
      recordTruncatedLsFiles("tracked");
      return void 0;
    }
    if (result.error || result.status !== 0)
      return void 0;
    return parseTrackedFilesOutput(result.stdout, cwd);
  } catch {
    return void 0;
  }
}
var _trackedCache = /* @__PURE__ */ new Map();
var _trackedSnapshot = /* @__PURE__ */ new Map();
function collectTrackedFiles(cwd) {
  const key = normalizeEphemeralMapKey(cwd);
  const now = Date.now();
  for (const [snapshotKey, entry] of _trackedCache) {
    if (now - entry.fetchedAtMs >= CACHE_TTL_MS)
      _trackedSnapshot.delete(snapshotKey);
  }
  const cached = _trackedCache.get(key);
  if (cached && now - cached.fetchedAtMs < CACHE_TTL_MS)
    return cached.promise;
  const promise = fetchTrackedFiles(cwd).then((result) => {
    _trackedSnapshot.set(key, result);
    return result;
  });
  _trackedCache.set(key, { promise, fetchedAtMs: now });
  return promise;
}
function getTrackedFilesSnapshot(cwd) {
  return _trackedSnapshot.get(normalizeEphemeralMapKey(cwd));
}

// dist/clients/lens-config.js
function globalCanonicalLocation() {
  const location = GLOBAL_CONFIG_LOCATIONS.find((candidate) => candidate.relativePath === CANONICAL_GLOBAL_CONFIG_FILE);
  if (!location) {
    throw new Error(`no canonical global config location named ${CANONICAL_GLOBAL_CONFIG_FILE}`);
  }
  return location;
}
var LSP_QUERY_MAX_FILE_LINES_MIN = 5e3;
var LSP_QUERY_MAX_FILE_LINES_MAX = 4e4;
function warnInvalidGlobalConfigOnce(configPath, reason, code) {
  warnIgnoredConfigOnce({
    subsystem: "lens-config",
    file: configPath,
    reason,
    ...code === void 0 ? {} : { code }
  });
}
var RETIRED_CONTEXT_KEYS = [
  "retain",
  "retainMaxEntries",
  "retainMaxBytes",
  "retainMaxSessions"
];
function asConfigObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function reportGlobalConfigProbeRetention() {
  const resolution = getProductionGlobalConfigResolution();
  if (resolution.source !== "legacy-default-unprobed" && resolution.source !== "pi-coding-agent-dir-unprobed") {
    return;
  }
  recordDegradationOnce({
    kind: "config-location-probe-failed",
    subject: resolution.path,
    // #3704/#3696: subject already carries the unbounded path; keep the
    // fixed diagnostic ahead of it so the ledger cap cannot erase it.
    reason: `existence probe failed (${resolution.existsProbeFailed?.errorClassName}); the location is retained as the config source and its read failures report through PILENS_CFG_0001`,
    metadata: { subsystem: "lens-config", configPath: resolution.path }
  });
}
function reportGlobalConfigShadowing() {
  const resolution = getProductionGlobalConfigResolution();
  if (resolution.shadowedPath === void 0)
    return;
  const winningPath = canonicalPathIdentity(resolution.path);
  const shadowedPath = canonicalPathIdentity(resolution.shadowedPath);
  recordDegradationOnce({
    kind: "config-location-shadowed",
    subject: winningPath,
    reason: `shadowed global config ${toDisplayPath(shadowedPath)}; winning path is the record subject`,
    metadata: {
      subsystem: "lens-config",
      configPath: winningPath,
      shadowedPath
    },
    code: "PILENS_CFG_0010"
  });
}
function parseWidgetSection(widget, warn) {
  const widgetConfig = {};
  if (typeof widget.visible === "boolean") {
    widgetConfig.visible = widget.visible;
  } else if ("visible" in widget) {
    warn("widget.visible must be a boolean", "PILENS_CFG_0005");
  }
  if (widget.position === "aboveEditor" || widget.position === "belowEditor") {
    widgetConfig.position = widget.position;
  } else if ("position" in widget) {
    warn('widget.position must be "aboveEditor" or "belowEditor"', "PILENS_CFG_0005");
  }
  if (typeof widget.hideWhenClean === "boolean") {
    widgetConfig.hideWhenClean = widget.hideWhenClean;
  } else if ("hideWhenClean" in widget) {
    warn("widget.hideWhenClean must be a boolean", "PILENS_CFG_0005");
  }
  if (widget.autoClearTurns !== void 0) {
    if (typeof widget.autoClearTurns === "number" && Number.isInteger(widget.autoClearTurns) && widget.autoClearTurns >= 0) {
      widgetConfig.autoClearTurns = widget.autoClearTurns;
    } else {
      warn("widget.autoClearTurns must be a whole number of 0 or more (0 keeps rows until a newer check replaces them); ignored", "PILENS_CFG_0005");
    }
  }
  return widgetConfig;
}
function loadPiLensGlobalConfig(configPath) {
  const derivedPath = configPath === void 0;
  if (derivedPath) {
    reportGlobalConfigProbeRetention();
    reportGlobalConfigShadowing();
  }
  const resolvedPath = configPath ?? getPiLensGlobalConfigPath();
  const location = globalCanonicalLocation();
  const outcome = readConfigDocument(resolvedPath);
  if (outcome.status === "missing")
    return void 0;
  if (outcome.status === "error") {
    reportConfigReadFailure({
      file: resolvedPath,
      location,
      tier: "global",
      error: outcome.error,
      sourceText: outcome.sourceText
    });
    return void 0;
  }
  const { note, records: notedRecords } = ignoredRecordCollector(resolvedPath, "global");
  try {
    const parsed = outcome.value;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      note("top-level value must be an object", "PILENS_CFG_0001");
      return void 0;
    }
    const document = {
      tier: "global",
      file: resolvedPath,
      location,
      value: parsed
    };
    const resolved = resolveOnePiLensConfigDocument(document);
    reportPiLensConfigRecords(resolved.records);
    const raw = resolved.value;
    const warnInvalid = note;
    const config = {};
    const toolConfig = readToolConfig(raw, warnInvalid);
    if (toolConfig)
      config.tools = toolConfig;
    const toolsSection = asConfigObject(raw.tools);
    if (toolsSection && "lazy" in toolsSection) {
      const lazy = readLazyToolsSetting(raw);
      if (lazy === void 0)
        warnInvalid('tools.lazy must be "auto", true, or false', "PILENS_CFG_0005");
      else
        config.tools = { ...config.tools, lazy };
    }
    if (toolsSection && "exposure" in toolsSection) {
      const exposure = readToolExposureSetting(raw);
      if (exposure === void 0)
        warnInvalid('tools.exposure must be "direct" or "codemode"', "PILENS_CFG_0005");
      else
        config.tools = { ...config.tools, exposure };
    }
    for (const spec of LENS_FLAGS) {
      if (spec.readGlobal)
        continue;
      assignFlagConfigSection(raw, config, spec.configKey, warnInvalid);
    }
    const ignore = Array.isArray(raw.ignore) ? raw.ignore.filter((p) => typeof p === "string") : void 0;
    if (ignore && ignore.length > 0)
      config.ignore = ignore;
    const startup = asConfigObject(raw.startup);
    if (startup) {
      const startupConfig = {};
      const mode = startup.mode;
      const scans = asConfigObject(startup.scans);
      if (mode === "quick" || mode === "full" || mode === "minimal")
        startupConfig.mode = mode;
      else if ("mode" in startup)
        warnInvalid('startup.mode must be "quick", "full", or "minimal"', "PILENS_CFG_0005");
      if (scans) {
        if (typeof scans.enabled === "boolean") {
          startupConfig.scans = { enabled: scans.enabled };
        } else if ("enabled" in scans)
          warnInvalid("startup.scans.enabled must be a boolean", "PILENS_CFG_0005");
      }
      if (startupConfig.mode !== void 0 || startupConfig.scans !== void 0)
        config.startup = startupConfig;
    }
    const lspSection = asConfigObject(raw.lsp);
    if (lspSection && "queryMaxFileLines" in lspSection) {
      const lines = lspSection.queryMaxFileLines;
      if (typeof lines === "number" && Number.isInteger(lines) && lines >= LSP_QUERY_MAX_FILE_LINES_MIN && lines <= LSP_QUERY_MAX_FILE_LINES_MAX) {
        config.lsp = { ...config.lsp, queryMaxFileLines: lines };
      } else {
        warnInvalid(`lsp.queryMaxFileLines must be a whole number from ${LSP_QUERY_MAX_FILE_LINES_MIN} to ${LSP_QUERY_MAX_FILE_LINES_MAX}; ignored`, "PILENS_CFG_0005");
      }
    }
    const dispatch = asConfigObject(raw.dispatch);
    if (dispatch) {
      const floor = dispatch.runnerTimeoutFloorMs;
      if (typeof floor === "number" && Number.isFinite(floor) && floor > 0) {
        config.dispatch = { runnerTimeoutFloorMs: floor };
      } else {
        if ("runnerTimeoutFloorMs" in dispatch) {
          warnInvalid("dispatch.runnerTimeoutFloorMs must be a positive finite number", "PILENS_CFG_0005");
        }
        config.dispatch = { runnerTimeoutFloorMs: void 0 };
      }
    }
    const nonWriterTools = asConfigObject(raw.opaqueScan)?.nonWriterTools;
    if (Array.isArray(nonWriterTools))
      config.opaqueScan = { nonWriterTools };
    const autoFix = asConfigObject(asConfigObject(raw.actionableWarnings)?.autoFix);
    if (autoFix && "maxFixes" in autoFix) {
      if (typeof autoFix.maxFixes === "number" && Number.isFinite(autoFix.maxFixes) && autoFix.maxFixes >= 0) {
        config.actionableWarnings ??= {};
        const warnings = config.actionableWarnings;
        warnings.autoFix ??= {};
        warnings.autoFix.maxFixes = Math.floor(autoFix.maxFixes);
      } else {
        warnInvalid("actionableWarnings.autoFix.maxFixes must be a non-negative finite number", "PILENS_CFG_0005");
      }
    }
    const contextInjection = asConfigObject(raw.contextInjection);
    for (const key of ["requirePreExistingFixes", "show"]) {
      if (!contextInjection || !(key in contextInjection))
        continue;
      const value = contextInjection[key];
      if (typeof value === "boolean") {
        config.contextInjection ??= {};
        config.contextInjection[key] = value;
      } else {
        warnInvalid(`contextInjection.${key} must be a boolean`, "PILENS_CFG_0005");
      }
    }
    const retired = RETIRED_CONTEXT_KEYS.filter((key) => contextInjection && key in contextInjection);
    if (retired.length > 0)
      warnInvalid(`${retired.map((key) => `contextInjection.${key}`).join(", ")} no longer has an effect: what pi-lens tells the agent now stays in the conversation. You can remove it`, "PILENS_CFG_0011");
    const widget = asConfigObject(raw.widget);
    if (widget) {
      config.widget = parseWidgetSection(widget, warnInvalid);
    }
    const format = asConfigObject(raw.format);
    if (format) {
      config.format ??= {};
      const formatSection = config.format;
      if (format.mode === "immediate" || format.mode === "deferred") {
        formatSection.mode = format.mode;
      } else {
        if ("mode" in format) {
          warnInvalid('format.mode must be "immediate" or "deferred"', "PILENS_CFG_0005");
        }
        formatSection.mode = void 0;
      }
    }
    const knownGlobalConfigKeys = /* @__PURE__ */ new Set([
      ...flagConfigSectionKeys(LENS_FLAGS),
      ...GLOBAL_NON_FLAG_CONFIG_SECTIONS,
      ...LEGACY_ROOT_LSP_KEYS
    ]);
    for (const key of Object.keys(raw)) {
      if (!knownGlobalConfigKeys.has(key)) {
        warnInvalid(PROJECT_NON_FLAG_CONFIG_SECTIONS.includes(key) ? `"${key}" is a project-scoped pi-lens setting; set it in <project>/.pi-lens.json, not in the global config; ignored` : `unknown key "${key}" is not a recognized pi-lens setting (check for a typo); ignored`, "PILENS_CFG_0004");
      }
    }
    return config;
  } catch (error) {
    warnInvalidGlobalConfigOnce(resolvedPath, `global config could not be interpreted (${errorClassName(error)}); configuration ignored`, "PILENS_CFG_0008");
    return void 0;
  } finally {
    reportPiLensConfigRecords(notedRecords());
  }
}
function getGlobalIgnorePatterns(configPath) {
  return loadPiLensGlobalConfig(configPath)?.ignore ?? [];
}
function getGlobalLspQueryMaxFileLines(configPath) {
  return loadPiLensGlobalConfig(configPath)?.lsp?.queryMaxFileLines;
}
function resolvePiLensFlagWithSource(name, value, config, projectConfig, editedFilePath, projectRoot) {
  const spec = getLensFlagSpec(name);
  if (spec?.env && process.env[spec.env] === "1") {
    return { value: true, source: "env" };
  }
  if (value)
    return { value, source: "cli" };
  if (!spec)
    return { value, source: "default" };
  if (spec.scope === "project") {
    const nested = editedFilePath && projectRoot ? findNestedProjectMutationValue(spec, editedFilePath, projectRoot) : void 0;
    if (nested) {
      return {
        value: flagValueFromConfig(spec, nested.value),
        source: pathsEqual(nested.dir, projectRoot) ? "project" : `nested-project:${nested.dir}`
      };
    }
    const projectValue = readFlagConfigValue(projectConfig, spec.configKey);
    if (projectValue !== void 0) {
      return {
        value: flagValueFromConfig(spec, projectValue),
        source: "project"
      };
    }
  }
  const globalValue = spec.readGlobal ? spec.readGlobal(config ?? {}) : readFlagConfigValue(config, spec.configKey);
  if (globalValue !== void 0) {
    return { value: flagValueFromConfig(spec, globalValue), source: "global" };
  }
  return { value: spec.default, source: "default" };
}
function resolvePiLensFlag(name, value, config, projectConfig, editedFilePath, projectRoot) {
  return resolvePiLensFlagWithSource(name, value, config, projectConfig, editedFilePath, projectRoot).value;
}

// dist/clients/ephemeral-root.js
import * as os3 from "node:os";
import * as path9 from "node:path";
var NOT_EPHEMERAL = { checkout: false };
var classified = new BoundedFifoMap(1024);
function classifyTmpDir(dir) {
  const tmpSpelling = os3.tmpdir();
  const key = `${normalizeEphemeralMapKey(tmpSpelling)}\0${normalizeEphemeralMapKey(path9.resolve(dir))}`;
  const memo = classified.get(key);
  if (memo)
    return memo;
  const tmpRoot = realpathOrResolve(tmpSpelling);
  const real = realpathOrResolve(dir);
  let result = NOT_EPHEMERAL;
  if (isUnderDir(real, tmpRoot)) {
    for (const current of walkUpDirs(real)) {
      if (current === tmpRoot)
        break;
      if (isRealGitMarker(path9.join(current, ".git"))) {
        result = { checkout: true };
        break;
      }
    }
    if (!result.checkout) {
      const segments = path9.relative(tmpRoot, real).split(path9.sep);
      const index = segments.findIndex((segment) => /^pi-agent(?:-|$)/i.test(segment));
      if (index >= 0) {
        result = {
          checkout: false,
          stagingRoot: path9.join(tmpRoot, ...segments.slice(0, index + 1))
        };
      }
    }
  }
  classified.set(key, result);
  return result;
}
function ephemeralStagingRoot(filePath) {
  return classifyTmpDir(path9.dirname(path9.resolve(filePath))).stagingRoot;
}
function isPiOwnedTempPath(filePath) {
  const tmpRoot = realpathOrResolve(os3.tmpdir());
  const real = realpathOrResolve(filePath);
  if (!isUnderDir(real, tmpRoot))
    return false;
  const relative3 = path9.relative(tmpRoot, real);
  if (relative3.length === 0 || path9.isAbsolute(relative3))
    return false;
  const segments = relative3.split(path9.sep);
  return segments.length === 1 || /^pi-/i.test(segments[0] ?? "");
}
function isEphemeralCheckoutRoot(dir) {
  return classifyTmpDir(dir).checkout;
}

// dist/clients/file-utils.js
function getProjectDataDir(cwd) {
  const resolvedBase = projectDataBase();
  const memoKey = `${resolvedBase}\0${path10.resolve(cwd)}`;
  const cached = settledDataDirs.get(memoKey);
  if (cached !== void 0)
    return cached;
  const canonical = dataDirCanonicalRoot(cwd);
  const readable = projectDataDirReadableSlug(canonical.root);
  const hash = projectDataDirRootHash(canonical.root);
  const slug = `${(readable || "default").slice(0, 246)}-${hash}`;
  const base = isEphemeralCheckoutRoot(cwd) ? ephemeralDataBase(resolvedBase) : resolvedBase;
  const dir = path10.join(base, slug);
  if (base !== resolvedBase && pendingDataDirMigrations.length < 32) {
    pendingDataDirMigrations.push({ to: dir, outcome: "ephemeral" });
  }
  const settled = settleProjectDataDir(base, readable || "default", dir, memoKey, canonical.fallback);
  if (settled === dir) {
    adoptSpelledDataDirs(path10.resolve(cwd), base, dir, readable || "default");
  }
  return settled;
}
var OLD_DATA_NAMES = [
  "cache",
  "sessions",
  "turn-state.json",
  "worklog.jsonl",
  "diagnostic-dispositions.json",
  "actionable-warnings.jsonl",
  "change-log.jsonl",
  "code-quality-warnings.jsonl",
  "recent-touches.json",
  "observed-mutating-tools.json",
  "metrics-history.json"
];
function claimLegacyDataNotice(cwd) {
  if (process.env.PILENS_DATA_DIR?.trim())
    return false;
  const old = path10.join(path10.resolve(cwd), ".pi-lens");
  const oldKey = normalizeMapKey(old);
  const machine = [getGlobalPiLensDir(), path10.join(os4.homedir(), ".pi-lens")];
  if (machine.some((dir) => normalizeMapKey(dir) === oldKey))
    return false;
  if (!OLD_DATA_NAMES.some((name) => fs8.existsSync(path10.join(old, name)))) {
    return false;
  }
  const marker = path10.join(getProjectDataDir(cwd), OLD_DATA_NOTICE_MARKER);
  if (fs8.existsSync(marker))
    return false;
  markAdopted(marker);
  return true;
}
var ADOPT_MAX_ENTRIES = 4096;
var ADOPTED_MARKER_PREFIX = ".adopted-";
var OLD_DATA_NOTICE_MARKER = `${ADOPTED_MARKER_PREFIX}project-folder-notice`;
function adoptSpelledDataDirs(spelledRoot, base, dir, settledOldSlug) {
  const readable = projectDataDirReadableSlug(spelledRoot) || "default";
  const sources = [`${readable}-${projectDataDirRootHash(spelledRoot)}`];
  if (readable !== settledOldSlug)
    sources.push(readable);
  let copied = 0;
  let failed = 0;
  for (const source of sources) {
    const outcome = adoptSource(base, source, dir);
    copied += outcome.copied;
    failed += outcome.failed;
  }
  if ((copied > 0 || failed > 0) && pendingDataDirMigrations.length < 32) {
    pendingDataDirMigrations.push({
      to: dir,
      outcome: failed > 0 ? "adopt-failed" : "adopted"
    });
  }
}
function adoptSource(base, source, dir) {
  const from = path10.join(base, source);
  if (from === dir || !isDirectory(from))
    return { copied: 0, failed: 0 };
  const marker = path10.join(dir, `${ADOPTED_MARKER_PREFIX}${source}`);
  if (fs8.existsSync(marker))
    return { copied: 0, failed: 0 };
  const { copied, failed } = copyMissingFiles(from, dir);
  return { copied, failed: failed + (markAdopted(marker) ? 0 : 1) };
}
function markAdopted(marker) {
  try {
    fs8.mkdirSync(path10.dirname(marker), { recursive: true });
    writeFileAtomic(marker, "", { bestEffort: false });
    return true;
  } catch {
    return false;
  }
}
function isDirectory(dir) {
  try {
    return fs8.statSync(dir).isDirectory();
  } catch {
    return false;
  }
}
function copyMissingFiles(from, to) {
  let copied = 0;
  let failed = 0;
  let seen = 0;
  const pending = [""];
  while (pending.length > 0) {
    const rel = pending.pop() ?? "";
    let entries;
    try {
      entries = fs8.readdirSync(path10.join(from, rel), { withFileTypes: true });
    } catch {
      failed++;
      continue;
    }
    for (const entry of entries) {
      const name = entry.name;
      if (name.endsWith(".lock") || name.endsWith(".locks"))
        continue;
      if (STAGE_TMP_PATTERN.test(name))
        continue;
      if (name.startsWith(ADOPTED_MARKER_PREFIX))
        continue;
      const child = path10.join(rel, name);
      if (entry.isDirectory()) {
        if (++seen > ADOPT_MAX_ENTRIES)
          return { copied, failed: failed + 1 };
        pending.push(child);
        continue;
      }
      if (!entry.isFile())
        continue;
      if (++seen > ADOPT_MAX_ENTRIES)
        return { copied, failed: failed + 1 };
      const outcome = copyIfMissing(path10.join(from, child), path10.join(to, child));
      if (outcome === "copied")
        copied++;
      else if (outcome === "failed")
        failed++;
    }
  }
  return { copied, failed };
}
function copyIfMissing(source, target) {
  const stage = stagePathFor(target);
  let staged = false;
  try {
    fs8.mkdirSync(path10.dirname(target), { recursive: true });
    staged = true;
    fs8.copyFileSync(source, stage);
    fs8.linkSync(stage, target);
    return "copied";
  } catch (cause) {
    return staged && cause.code === "EEXIST" ? "present" : "failed";
  } finally {
    if (staged)
      fs8.rmSync(stage, { force: true });
  }
}
function projectDataBase() {
  const configuredBase = process.env.PILENS_DATA_DIR?.trim();
  return configuredBase || path10.join(getGlobalPiLensDir(), "projects");
}
var EPHEMERAL_DATA_DIR_NAME = ".ephemeral";
var EPHEMERAL_TOKEN_PATTERN = /^(\d+)-[0-9a-f]{8}$/;
function ephemeralDataToken() {
  return getProcessSingleton("project-data-ephemeral-token", 1, () => ({
    token: `${process.pid}-${randomBytes(4).toString("hex")}`,
    exitHook: false
  }));
}
function ephemeralDataBase(resolvedBase) {
  const state = ephemeralDataToken();
  if (!state.exitHook) {
    state.exitHook = true;
    process.once("exit", removeEphemeralDataDirs);
  }
  return path10.join(resolvedBase, EPHEMERAL_DATA_DIR_NAME, state.token);
}
function removeEphemeralDataDirs() {
  const dir = path10.join(projectDataBase(), EPHEMERAL_DATA_DIR_NAME, ephemeralDataToken().token);
  try {
    fs8.rmSync(dir, { recursive: true, force: true });
  } catch {
  }
}
async function sweepDeadEphemeralDataDirs(options) {
  const parent = path10.join(projectDataBase(), EPHEMERAL_DATA_DIR_NAME);
  let handle;
  try {
    handle = await fs8.promises.opendir(parent);
  } catch {
    return 0;
  }
  let removed = 0;
  try {
    for (let i = 0; i < (options.maxEntries ?? 512); i++) {
      const entry = await handle.read();
      if (entry === null)
        break;
      const pid = entry.isDirectory() ? EPHEMERAL_TOKEN_PATTERN.exec(entry.name)?.[1] : void 0;
      if (pid === void 0 || options.isPidAlive(Number(pid)))
        continue;
      try {
        await fs8.promises.rm(path10.join(parent, entry.name), {
          recursive: true,
          force: true
        });
        removed++;
      } catch {
      }
    }
  } catch {
  } finally {
    await handle.close().catch(() => {
    });
  }
  return removed;
}
function projectDataDirReadableSlug(canonicalRoot) {
  return readableSlugOfSpelling(normalizePathSpelling(canonicalRoot));
}
function readableSlugOfSpelling(normalized) {
  return normalized.replace(/^[a-z]:/i, "").replace(/\/+/g, "-").replace(/[^A-Za-z0-9-]/g, "").replace(/^-+/, "").replace(/-+$/, "");
}
function dataDirCanonicalRoot(cwd, platform = process.platform) {
  const resolved = path10.resolve(cwd);
  const root = platform === "win32" ? resolved : realpathOrResolve(resolved);
  return { root, fallback: !fs8.existsSync(resolved) };
}
function projectDataDirRootHash(canonicalRoot) {
  return createHash("sha256").update(canonicalRoot).digest("hex").slice(0, 8);
}
var PROJECT_DATA_DIR_ROOT_PROBE_MAX_READDIRS = 256;
var LINK_NOT_A_DIR_CODES = /* @__PURE__ */ new Set(["ENOENT", "ENOTDIR", "ELOOP"]);
function realProjectDataDirRootFs() {
  return {
    listDirs(dir) {
      const names = [];
      try {
        for (const entry of fs8.readdirSync(dir, { withFileTypes: true })) {
          if (entry.isDirectory()) {
            names.push(entry.name);
            continue;
          }
          if (!entry.isSymbolicLink())
            continue;
          try {
            if (fs8.statSync(path10.join(dir, entry.name)).isDirectory()) {
              names.push(entry.name);
            }
          } catch (cause) {
            const code = cause.code ?? "";
            if (!LINK_NOT_A_DIR_CODES.has(code))
              throw cause;
          }
        }
      } catch {
        return void 0;
      }
      return names;
    }
  };
}
var SLUG_NAME_RE = /^([A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)-[0-9a-f]{8}$/;
function hasProjectDataDirReading(dir, targets, budget, fsLike) {
  if (budget.left <= 0) {
    budget.exhausted = true;
    return false;
  }
  budget.left--;
  const names = fsLike.listDirs(dir);
  if (names === void 0) {
    budget.exhausted = true;
    return false;
  }
  for (const name of names) {
    const candidate = path10.posix.join(dir, name);
    const slug = readableSlugOfSpelling(candidate).toLowerCase();
    let viable = false;
    for (const target of targets) {
      if (slug === target)
        return true;
      if (slug === "" || target.startsWith(`${slug}-`))
        viable = true;
    }
    if (viable && hasProjectDataDirReading(candidate, targets, budget, fsLike)) {
      return true;
    }
  }
  return false;
}
function createProjectDataDirRootProbe(platform = process.platform, fsLike = realProjectDataDirRootFs()) {
  return {
    statusFor(dirName) {
      if (platform === "win32" || dirName.length === 255)
        return "unrecognized";
      const readable = SLUG_NAME_RE.exec(dirName)?.[1];
      if (readable === void 0 || readable === "default") {
        return "unrecognized";
      }
      const budget = {
        left: PROJECT_DATA_DIR_ROOT_PROBE_MAX_READDIRS,
        exhausted: false
      };
      const targets = [readable.toLowerCase(), dirName.toLowerCase()];
      if (hasProjectDataDirReading("/", targets, budget, fsLike)) {
        return "exists";
      }
      return budget.exhausted ? "unrecognized" : "gone";
    }
  };
}
var pendingDataDirMigrations = [];
var settledDataDirs = /* @__PURE__ */ new Map();
function resetProjectDataDirSessionState() {
  pendingDataDirMigrations.splice(0);
}
function settleProjectDataDir(base, oldSlug, dir, memoKey, identityFallback) {
  const oldDir = path10.join(base, oldSlug);
  const newExists = fs8.existsSync(dir);
  const oldExists = fs8.existsSync(oldDir);
  if (!oldExists) {
    if (identityFallback && pendingDataDirMigrations.length < 32) {
      pendingDataDirMigrations.push({
        to: dir,
        outcome: "identity-fallback"
      });
    }
    settledDataDirs.set(memoKey, dir);
    return dir;
  }
  if (!newExists) {
    try {
      fs8.renameSync(oldDir, dir);
    } catch (error) {
      if (error.code === "ENOENT") {
        if (fs8.existsSync(dir)) {
          settledDataDirs.set(memoKey, dir);
          return dir;
        }
        if (fs8.existsSync(oldDir))
          return oldDir;
        return dir;
      }
      if (pendingDataDirMigrations.length < 32) {
        pendingDataDirMigrations.push({
          to: dir,
          outcome: "rename-failed"
        });
      }
      settledDataDirs.set(memoKey, oldDir);
      return oldDir;
    }
  }
  settledDataDirs.set(memoKey, dir);
  if (pendingDataDirMigrations.length < 32) {
    pendingDataDirMigrations.push({
      to: dir,
      outcome: newExists ? "coexisting" : "renamed"
    });
  }
  return dir;
}
function drainProjectDataDirMigrations() {
  return pendingDataDirMigrations.splice(0);
}
function displayProjectDataPath(cwd, ...segments) {
  const absolute = path10.resolve(getProjectDataDir(cwd), ...segments);
  const absolutePosix = toPosix(absolute);
  const relative3 = toProjectRelativePath(absolute, cwd);
  if (relative3 !== absolutePosix) {
    return relative3;
  }
  return homeRelativePath(absolutePosix);
}
function getGlobalPiLensDir() {
  return machineStateDir();
}
function isPiLensInternalPath(filePath, projectRoot) {
  const absolute = path10.resolve(filePath);
  const home = path10.resolve(os4.homedir());
  const candidates = [
    getGlobalPiLensDir(),
    getProjectDataDir(projectRoot),
    path10.join(home, ".pi"),
    path10.join(home, ".pi-lens")
  ];
  if (candidates.some((dir) => isUnderDir(absolute, dir)))
    return true;
  if (isPiOwnedTempPath(absolute))
    return true;
  return false;
}
var EXCLUDED_DIRS = [
  "node_modules",
  ".git",
  "dist",
  "build",
  ".turbo",
  ".cache",
  "target",
  "out",
  ".parcel-cache",
  ".svelte-kit",
  ".nuxt",
  ".yarn",
  ".pnpm-store",
  ".gradle",
  ".next",
  ".pi-lens",
  ".pi",
  // pi agent directory
  // The SAME agent, rebranded: pi derives its config-dir name as
  // `pkg.piConfig?.configDir || ".pi"` (pi-coding-agent 0.85.1,
  // `dist/bundle/chunks/chunk-JVUZSMYM.js`), so a redistribution spells its
  // `<configDir>/agent/sessions` history `.omp/agent/sessions` instead.
  // #3112: a project-local one was walked entry-by-entry and spent the whole
  // startup-scan entry budget, so a five-file project reported
  // `too-many-entries` and never warmed its caches.
  ".omp",
  ".ruff_cache",
  // Python linter cache
  ".worktrees",
  ".claude",
  ".codex",
  ".rescue",
  ".agents",
  ".gstack",
  ".superpowers",
  ".guardrails",
  ".playwright-cli",
  ".playwright-mcp",
  ".vscode",
  "venv",
  ".venv",
  "coverage",
  "__pycache__",
  ".tox",
  ".pytest_cache",
  "*.dSYM",
  // Vendored upstream source conventions — universally too large to scan
  "vendor",
  // Go modules, PHP Composer, Ruby Bundler
  "third_party",
  // Chromium/Google convention (llama.cpp, sherpa-onnx, gRPC, TF)
  "third-party",
  "vendors"
];
function resolveGitIgnoreRoot(startDir) {
  for (const current of walkUpDirs(startDir)) {
    if (fs8.existsSync(path10.join(current, ".git")))
      return current;
  }
  return realpathOrResolve(startDir);
}
function collapseSlashes(value) {
  let out = "";
  let previousWasSlash = false;
  for (const ch of value) {
    if (ch === "/") {
      if (!previousWasSlash)
        out += ch;
      previousWasSlash = true;
      continue;
    }
    out += ch === "\\" ? "/" : ch;
    previousWasSlash = false;
  }
  return out;
}
function stripLeadingDotSlash(value) {
  return value.startsWith("./") ? value.slice(2) : value;
}
function stripTrailingSlashes(value) {
  let end = value.length;
  while (end > 0 && value[end - 1] === "/")
    end -= 1;
  return value.slice(0, end);
}
function stripLeadingSlashes(value) {
  let start = 0;
  while (start < value.length && value[start] === "/")
    start += 1;
  return value.slice(start);
}
function normalizeIgnorePath(value) {
  return collapseSlashes(stripLeadingDotSlash(value));
}
function stripTrailingSpaces(value) {
  let end = value.length;
  while (end > 0 && value[end - 1] === " " && value[end - 2] !== "\\")
    end -= 1;
  return value.slice(0, end).replace(/\\ /g, " ");
}
function parseGitignoreContent(content, layer) {
  const patterns = [];
  for (const rawLine of content.split(/\r?\n/)) {
    let line = stripTrailingSpaces(rawLine.trimStart());
    if (!line || line.startsWith("#"))
      continue;
    let negated = false;
    if (line.startsWith("!")) {
      negated = true;
      line = line.slice(1);
    }
    line = normalizeIgnorePath(line);
    if (!line)
      continue;
    const directoryOnly = line.endsWith("/");
    if (directoryOnly)
      line = stripTrailingSlashes(line);
    const rooted = line.startsWith("/");
    if (rooted)
      line = stripLeadingSlashes(line);
    if (!line)
      continue;
    patterns.push({
      pattern: line,
      negated,
      directoryOnly,
      rooted,
      hasSlash: line.includes("/"),
      layer
    });
  }
  return patterns;
}
function expandGitignorePattern(pattern) {
  const body = pattern.pattern;
  if (pattern.directoryOnly) {
    if (pattern.rooted || pattern.hasSlash)
      return [body, `${body}/**`];
    return [body, `${body}/**`, `**/${body}`, `**/${body}/**`];
  }
  if (pattern.rooted || pattern.hasSlash)
    return [body];
  return [body, `**/${body}`];
}
function matchesGitignorePattern(pattern, relativePath, isDirectory2, matchExpanded) {
  const candidate = stripLeadingSlashes(normalizeIgnorePath(relativePath));
  if (!candidate)
    return false;
  const candidates = isDirectory2 ? [candidate, `${candidate}/`] : [candidate];
  return expandGitignorePattern(pattern).some((expanded) => {
    if (isDirectory2 && expanded.endsWith("/**")) {
      const prefix = expanded.slice(0, -3);
      if (candidate === prefix || candidate.startsWith(`${prefix}/`))
        return true;
    }
    return candidates.some((value) => matchExpanded(value, expanded));
  });
}
function lastMatchingPattern(patterns, relativePath, isDirectory2, matchExpanded) {
  let winner;
  for (const pattern of patterns) {
    if (matchesGitignorePattern(pattern, relativePath, isDirectory2, matchExpanded))
      winner = pattern;
  }
  return winner;
}
var gitignoreGlobOptions = {
  dot: true,
  nocase: process.platform === "win32"
};
function createExpandedGlobMatcher() {
  const compiledGlobs = /* @__PURE__ */ new Map();
  return (value, expanded) => {
    let compiled = compiledGlobs.get(expanded);
    if (compiled === void 0) {
      compiled = new $(expanded, gitignoreGlobOptions);
      compiledGlobs.set(expanded, compiled);
    }
    return compiled.match(value);
  };
}
function isIgnoredByGitignoreLines(lines, baseDir, filePath, isDirectory2 = false) {
  const relative3 = relativeInside(baseDir, filePath);
  if (relative3 === void 0)
    return false;
  const winner = lastMatchingPattern(parseGitignoreContent(lines.join("\n"), "pilens"), normalizeIgnorePath(relative3), isDirectory2, createExpandedGlobMatcher());
  return winner !== void 0 && !winner.negated;
}
function readGitignorePatterns(rootDir, layer = "gitignore") {
  const gitignorePath = path10.join(rootDir, ".gitignore");
  const { text } = readBoundedFile(gitignorePath);
  return text === void 0 ? [] : parseGitignoreContent(text, layer);
}
function ancestorDirsBetween(rootDir, targetDir) {
  if (!isWithinPathForm(targetDir, rootDir))
    return [];
  const relative3 = path10.relative(rootDir, targetDir);
  const dirs = [rootDir];
  if (!relative3)
    return dirs;
  let current = rootDir;
  for (const segment of relative3.split(path10.sep).filter(Boolean)) {
    current = path10.join(current, segment);
    dirs.push(current);
  }
  return dirs;
}
function buildProjectIgnoreMatcher(resolvedRoot, rootLevels) {
  const consumedIgnoreSources = /* @__PURE__ */ new Map();
  const rememberIgnoreSource = (filePath, signature = fileFreshnessSignature(filePath)) => {
    consumedIgnoreSources.set(filePath, { path: filePath, ...signature });
  };
  rememberIgnoreSource(path10.join(resolvedRoot, ".gitignore"));
  const nestedCache = /* @__PURE__ */ new Map();
  const patternsForDir = (dir) => {
    const cached = nestedCache.get(dir);
    const now = Date.now();
    if (cached !== void 0 && now - cached.checkedAtMs < PROJECT_IGNORE_FRESHNESS_CADENCE_MS) {
      return cached.patterns;
    }
    const gitignoreSig = gitignoreSignature(dir);
    rememberIgnoreSource(path10.join(dir, ".gitignore"), gitignoreSig);
    const pilensInfo = findPiLensConfigInDir(dir);
    const pilensMtime = pilensInfo?.mtimeMs ?? -1;
    const pilensSize = pilensInfo?.size ?? -1;
    if (cached?.gitignoreMtimeMs === gitignoreSig.mtimeMs && cached?.gitignoreSize === gitignoreSig.size && cached?.pilensMtimeMs === pilensMtime && cached?.pilensSize === pilensSize) {
      cached.checkedAtMs = now;
      return cached.patterns;
    }
    const nestedConfig = loadPiLensConfigInDir(dir);
    const nextPatterns = [
      ...readGitignorePatterns(dir),
      ...parseGitignoreContent(nestedConfig.ignore.join("\n"), "pilens")
    ];
    nestedCache.set(dir, {
      checkedAtMs: now,
      gitignoreMtimeMs: gitignoreSig.mtimeMs,
      gitignoreSize: gitignoreSig.size,
      pilensMtimeMs: pilensMtime,
      pilensSize,
      patterns: nextPatterns
    });
    if (cached !== void 0)
      dropVerdictsUnder(dir);
    return nextPatterns;
  };
  const patternMemo = /* @__PURE__ */ new Map();
  function dropVerdictsUnder(subtree) {
    const subtreeForm = path10.resolve(subtree);
    for (const key of patternMemo.keys()) {
      const memoPath = key.slice(2);
      if (isWithinPathForm(memoPath, subtreeForm)) {
        patternMemo.delete(key);
      }
    }
  }
  const dirIdentities = /* @__PURE__ */ new Map();
  const identityOfDir = (dir) => {
    let identity = dirIdentities.get(dir);
    if (identity === void 0) {
      identity = realpathOrResolve(dir);
      dirIdentities.set(dir, identity);
    }
    return identity;
  };
  const hasDotSegment = (spelling) => /(^|[\\/])\.\.?([\\/]|$)/.test(spelling);
  const projectPathKey = (spelling) => {
    const absolute = path10.resolve(spelling);
    if (!hasDotSegment(spelling)) {
      if (isUnderRootText(absolute))
        return absolute;
      return path10.join(identityOfDir(path10.dirname(absolute)), path10.basename(absolute));
    }
    const tail = path10.basename(spelling);
    if (tail === "." || tail === "..")
      return identityOfDir(spelling);
    return path10.join(identityOfDir(path10.dirname(spelling)), tail);
  };
  const isUnderRootText = (absolute) => isWithinPathForm(absolute, resolvedRoot);
  const invalidateSubtree = (subtree) => {
    const absolute = path10.resolve(subtree);
    let local = absolute;
    if (hasDotSegment(subtree))
      local = identityOfDir(subtree);
    else if (!isUnderRootText(absolute))
      local = identityOfDir(absolute);
    dropVerdictsUnder(local);
    nestedCache.delete(local);
  };
  const matchExpanded = createExpandedGlobMatcher();
  function isTrackedAndRescued(resolved) {
    const snapshot = getTrackedFilesSnapshot(resolvedRoot);
    if (!snapshot)
      return false;
    return snapshot.has(normalizeEphemeralMapKey(resolved));
  }
  return {
    rootDir: resolvedRoot,
    patterns: rootLevels.flatMap((level) => level.patterns),
    getConsumedIgnoreSources: () => [...consumedIgnoreSources.values()],
    refreshConsumedIgnoreSource(filePath) {
      if (consumedIgnoreSources.has(filePath))
        rememberIgnoreSource(filePath);
    },
    invalidateSubtree,
    ensureTrackedIndex() {
      return collectTrackedFiles(resolvedRoot).then(() => void 0);
    },
    isIgnored(filePath, isDirectory2 = false) {
      const resolved = projectPathKey(filePath);
      const memoKey = (isDirectory2 ? "D:" : "F:") + resolved;
      let verdict = patternMemo.get(memoKey);
      if (verdict === void 0) {
        if (resolved === resolvedRoot || !isWithinPathForm(resolved, resolvedRoot)) {
          verdict = { ignored: false, layer: void 0 };
        } else {
          let ignored = false;
          let layer;
          const patternDirs = ancestorDirsBetween(resolvedRoot, path10.dirname(resolved));
          for (const dir of patternDirs) {
            const levels = dir === resolvedRoot ? rootLevels : [{ baseDir: dir, patterns: patternsForDir(dir) }];
            for (const level of levels) {
              if (level.patterns.length === 0)
                continue;
              const relative3 = path10.relative(level.baseDir, resolved);
              const winner = lastMatchingPattern(level.patterns, normalizeIgnorePath(relative3), isDirectory2, matchExpanded);
              if (winner) {
                ignored = !winner.negated;
                layer = winner.layer;
              }
            }
          }
          verdict = { ignored, layer };
        }
        patternMemo.set(memoKey, verdict);
      }
      if (!verdict.ignored)
        return false;
      if (!isDirectory2 && verdict.layer !== "pilens" && isTrackedAndRescued(resolved)) {
        return false;
      }
      return true;
    }
  };
}
function createProjectIgnoreMatcher(rootDir, extraPatterns = [], globalPatterns = [], scopes = []) {
  const resolvedRoot = resolveGitIgnoreRoot(rootDir);
  const patterns = [
    ...parseGitignoreContent(globalPatterns.join("\n"), "global"),
    ...readGitignorePatterns(resolvedRoot, "gitignore"),
    ...parseGitignoreContent(extraPatterns.join("\n"), "pilens")
  ];
  return buildProjectIgnoreMatcher(resolvedRoot, [
    { baseDir: resolvedRoot, patterns },
    ...scopes.map((scope) => ({
      baseDir: scope.baseDir,
      patterns: parseGitignoreContent(scope.patterns.join("\n"), "pilens")
    }))
  ]);
}
var projectIgnoreMatcherCache = /* @__PURE__ */ new Map();
var PROJECT_IGNORE_FRESHNESS_CADENCE_MS = FRESHNESS_CADENCE_MS;
function fileFreshnessSignature(filePath) {
  try {
    const stat = fs8.statSync(filePath);
    return { mtimeMs: stat.mtimeMs, size: stat.size };
  } catch {
    return { mtimeMs: -1, size: -1 };
  }
}
function globalConfigSignature() {
  return fileFreshnessSignature(getPiLensGlobalConfigPath());
}
function gitignoreSignature(rootDir) {
  return fileFreshnessSignature(path10.join(rootDir, ".gitignore"));
}
function hasIgnoreSourceDrift(sources) {
  return sources.some((source) => {
    const current = fileFreshnessSignature(source.path);
    return current.mtimeMs !== source.mtimeMs || current.size !== source.size;
  });
}
function lensChainCandidates(rootDir) {
  const candidates = [];
  for (const dir of configSearchDirs(rootDir, void 0, true)) {
    const candidate = path10.join(dir, CANONICAL_PROJECT_CONFIG_FILE);
    if (isResolvedGlobalConfigPath(candidate))
      continue;
    candidates.push({
      path: candidate,
      ...fileFreshnessSignature(candidate)
    });
  }
  return candidates;
}
function ignoreChainDrifted(stamped, rootDir) {
  const fresh = lensChainCandidates(rootDir);
  return fresh.length !== stamped.length || fresh.some((candidate, index) => {
    const was = stamped[index];
    return was === void 0 || candidate.path !== was.path || candidate.mtimeMs !== was.mtimeMs || candidate.size !== was.size;
  });
}
function lensConfigInfo(rootDir) {
  const info = findPiLensProjectConfig(rootDir);
  return info ? { info, path: info.path, mtimeMs: info.mtimeMs, size: info.size } : { info, path: void 0, mtimeMs: -1, size: -1 };
}
function getProjectIgnoreMatcher(rootDir) {
  const resolvedRoot = resolveGitIgnoreRoot(rootDir);
  const gitignoreSig = gitignoreSignature(resolvedRoot);
  const lensConfig = lensConfigInfo(resolvedRoot);
  const globalSig = globalConfigSignature();
  let cached = projectIgnoreMatcherCache.get(resolvedRoot);
  if (cached) {
    const known = new Set(cached.ignoreSources.map((source) => source.path));
    for (const source of cached.matcher.getConsumedIgnoreSources()) {
      if (!known.has(source.path))
        cached.ignoreSources.push(source);
    }
  }
  if (cached && Date.now() - cached.lastIgnoreFreshnessCheckMs >= PROJECT_IGNORE_FRESHNESS_CADENCE_MS) {
    cached.lastIgnoreFreshnessCheckMs = Date.now();
    if (hasIgnoreSourceDrift(cached.configSources)) {
      cached = void 0;
    } else if (ignoreChainDrifted(cached.chainCandidates, resolvedRoot)) {
      cached = void 0;
    } else if (hasIgnoreSourceDrift(cached.ignoreSources)) {
      for (const source of cached.ignoreSources) {
        if (hasIgnoreSourceDrift([source])) {
          const sourceIndex = cached.ignoreSources.findIndex((cachedSource) => cachedSource.path === source.path);
          invalidateProjectIgnoreMatcherForPath(source.path);
          cached.matcher.refreshConsumedIgnoreSource(source.path);
          const refreshedSource = cached.matcher.getConsumedIgnoreSources().find((current) => current.path === source.path);
          if (sourceIndex !== -1 && refreshedSource !== void 0) {
            cached.ignoreSources.splice(sourceIndex, 1, refreshedSource);
          }
        }
      }
    }
  }
  if (cached?.gitignoreMtimeMs === gitignoreSig.mtimeMs && cached?.gitignoreSize === gitignoreSig.size && cached?.lensConfigPath === lensConfig.path && cached?.lensConfigMtimeMs === lensConfig.mtimeMs && cached?.lensConfigSize === lensConfig.size && cached?.globalConfigMtimeMs === globalSig.mtimeMs && cached?.globalConfigSize === globalSig.size) {
    return cached.matcher;
  }
  const { config: projectConfig, chain } = loadPiLensProjectConfigWithChain(resolvedRoot, lensConfig.info);
  const matcher = createProjectIgnoreMatcher(resolvedRoot, [], getGlobalIgnorePatterns(), projectConfig.ignoreScopes.map(({ document, patterns }) => ({
    baseDir: ignoreBaseDir(document, resolvedRoot),
    patterns
  })));
  projectIgnoreMatcherCache.set(resolvedRoot, {
    ignoreSources: [...matcher.getConsumedIgnoreSources()],
    lastIgnoreFreshnessCheckMs: Date.now(),
    gitignoreMtimeMs: gitignoreSig.mtimeMs,
    gitignoreSize: gitignoreSig.size,
    lensConfigPath: lensConfig.path,
    lensConfigMtimeMs: lensConfig.mtimeMs,
    lensConfigSize: lensConfig.size,
    configSources: projectConfig.ignoreScopes.map(({ document }) => ({
      path: document.file,
      ...fileFreshnessSignature(document.file)
    })),
    chainCandidates: chain,
    globalConfigMtimeMs: globalSig.mtimeMs,
    globalConfigSize: globalSig.size,
    matcher
  });
  return matcher;
}
function invalidateProjectIgnoreMatcherForPath(filePath) {
  const resolvedPath = path10.resolve(filePath);
  if (path10.basename(resolvedPath).toLowerCase() !== ".gitignore")
    return;
  for (const [cachedRoot, cached] of projectIgnoreMatcherCache) {
    if (!isUnderDir(resolvedPath, cachedRoot))
      continue;
    if (normalizeFilePath(resolvedPath) === normalizeFilePath(path10.join(cachedRoot, ".gitignore"))) {
      projectIgnoreMatcherCache.delete(cachedRoot);
      continue;
    }
    cached.matcher.invalidateSubtree(path10.dirname(filePath));
  }
}
function isPathIgnoredByProject(filePath, rootDir, isDirectory2 = false) {
  return getProjectIgnoreMatcher(rootDir).isIgnored(filePath, isDirectory2);
}
function isRecordableProjectPath(filePath, projectRoot) {
  if (isPathIgnoredByProject(filePath, projectRoot, false))
    return false;
  if (isExternalOrVendorFile(filePath, projectRoot))
    return false;
  return true;
}
var projectIgnoreGlobsCache = /* @__PURE__ */ new Map();
function getProjectIgnoreGlobs(rootDir) {
  const resolvedRoot = path10.resolve(rootDir);
  const signature = gitignoreSignature(resolvedRoot);
  const cached = projectIgnoreGlobsCache.get(resolvedRoot);
  if (cached && cached.mtimeMs === signature.mtimeMs && cached.size === signature.size) {
    return cached.globs;
  }
  const globs = readGitignorePatterns(resolvedRoot).filter((pattern) => !pattern.negated).flatMap((pattern) => expandGitignorePattern(pattern));
  projectIgnoreGlobsCache.set(resolvedRoot, { ...signature, globs });
  return globs;
}
function globToRegExp(glob) {
  const escaped = glob.replace(/\*+/g, "*").replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".");
  return new RegExp(`^${escaped}$`, "i");
}
var DIR_WILDCARD = /[*?]/;
var EXCLUDED_DIR_NAMES = new Set(EXCLUDED_DIRS.filter((name) => !DIR_WILDCARD.test(name)).map((name) => name.toLowerCase()));
var EXCLUDED_DIR_GLOBS = EXCLUDED_DIRS.flatMap((name) => DIR_WILDCARD.test(name) ? [globToRegExp(name)] : []);
function isExcludedDirName(dirName, extraPatterns = []) {
  const candidate = dirName.trim();
  if (!candidate)
    return false;
  const candidateLower = candidate.toLowerCase();
  if (EXCLUDED_DIR_NAMES.has(candidateLower))
    return true;
  for (const glob of EXCLUDED_DIR_GLOBS) {
    if (glob.test(candidate))
      return true;
  }
  for (const raw of extraPatterns) {
    const pattern = raw.trim();
    if (DIR_WILDCARD.test(pattern) ? globToRegExp(pattern).test(candidate) : pattern.toLowerCase() === candidateLower)
      return true;
  }
  return false;
}
function getExcludedDirGlobs() {
  return EXCLUDED_DIRS.map((dir) => `**/${dir}/**`);
}
function getKnipIgnorePatterns() {
  return [
    ...getExcludedDirGlobs(),
    "**/*.test.ts",
    "**/*.test.tsx",
    "**/*.test.js",
    "**/*.test.jsx",
    "**/*.spec.ts",
    "**/*.spec.tsx",
    "**/*.spec.js",
    "**/*.spec.jsx",
    "**/*.poc.test.ts",
    "**/*.poc.test.tsx",
    "**/__tests__/**",
    "**/tests/**"
  ];
}
function resolveWriteResult(before, after, run, okStatuses = [0]) {
  return {
    changed: after !== void 0 && before !== after,
    success: !run.error && run.status !== null && okStatuses.includes(run.status)
  };
}
function isTestFile(filePath) {
  if (detectFileRole(filePath) === "test")
    return true;
  const normalized = toPosix(filePath);
  return normalized.includes("test-utils") || normalized.startsWith("test-") || normalized.includes(".fixture.") || normalized.includes(".mock.");
}

// dist/clients/instance-registry-lock.js
import * as fs9 from "node:fs";
import { randomInt as randomInt2 } from "node:crypto";
import * as path11 from "node:path";
var OWN_HOLDS_FAMILY = "instance-registry.lock-own-holds";
var OWN_HOLDS_VERSION = 2;
function ownAsyncHolds() {
  return getProcessSingleton(OWN_HOLDS_FAMILY, OWN_HOLDS_VERSION, () => /* @__PURE__ */ new Set());
}
function holdsFresh(target) {
  const key = path11.resolve(target);
  for (const own of ownAsyncHolds()) {
    if (own.target === key && Date.now() - own.attemptedAt < LOCK_STALE_MS && ownsTopGeneration(own.hold))
      return true;
  }
  return false;
}
var LOCK_STALE_MS = 5e3;
var LOCK_WAIT_MS = 500;
var LOCK_MIN_BACKOFF_MS = 5;
var LOCK_MAX_BACKOFF_MS = 25;
function generationDir2(target) {
  return `${target}.locks`;
}
function legacyLockPath(target) {
  return `${target}.lock`;
}
function createLegacyLock(lock) {
  try {
    fs9.writeFileSync(lock, `${process.pid} ${Date.now()}
`, { flag: "wx" });
    return true;
  } catch (error) {
    if (isLockContention(error))
      return false;
    throw error;
  }
}
function takeLegacyLock(lock) {
  if (createLegacyLock(lock))
    return true;
  if (!pidFileIsStale(lock, LOCK_STALE_MS))
    return false;
  try {
    fs9.unlinkSync(lock);
  } catch {
  }
  return createLegacyLock(lock);
}
function releaseLegacyLock(lock) {
  if (pidFileOwner(lock) !== process.pid)
    return;
  try {
    fs9.unlinkSync(lock);
  } catch {
  }
}
function tryAcquire(target) {
  let hold;
  try {
    hold = tryAcquireGeneration(generationDir2(target), LOCK_STALE_MS);
    if (!hold)
      return "busy";
    if (hold.tookOverStale)
      recordStaleTakeover(target, hold);
    if (takeLegacyLock(legacyLockPath(target)))
      return hold;
    recordLegacyHeld(target);
    releaseGeneration(hold);
    return "busy";
  } catch (cause) {
    recordLockFailure(target, cause);
    if (hold)
      releaseGeneration(hold);
    return "failed";
  }
}
function release(target, hold) {
  releaseLegacyLock(legacyLockPath(target));
  releaseGeneration(hold);
}
function recordLockFailure(target, cause) {
  const code = cause?.code ?? "unknown";
  incrementDegradationCount({
    kind: "instance-registry-lock-failed",
    subject: path11.resolve(target),
    reason: `lock acquisition failed for ${path11.basename(target)} (${code}); the registry write was skipped`
  });
}
function recordStaleTakeover(target, hold) {
  incrementDegradationCount({
    kind: "instance-registry-lock-stale-takeover",
    subject: path11.resolve(target),
    reason: `took over lock generation ${hold.generation - 1} from a dead or aged-out holder`
  });
}
function recordLegacyHeld(target) {
  const lock = legacyLockPath(target);
  incrementDegradationCount({
    kind: "instance-registry-lock-legacy-held",
    subject: path11.resolve(lock),
    reason: `backed off: ${path11.basename(lock)} is held by pid ${pidFileOwner(lock) ?? "unknown"}, a writer from before #3476`
  });
}
function recordOwnHold(target) {
  incrementDegradationCount({
    kind: "instance-registry-lock-own-hold",
    subject: path11.resolve(target),
    reason: "did not wait: an async registry op of this process holds the lock"
  });
}
function recordLockTimeout(target) {
  incrementDegradationCount({
    kind: "instance-registry-lock-timeout",
    subject: path11.resolve(target),
    reason: `lock acquisition exhausted for ${path11.basename(target)}`
  });
}
function backoffMs() {
  return randomInt2(LOCK_MIN_BACKOFF_MS, LOCK_MAX_BACKOFF_MS + 1);
}
function backoff() {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, backoffMs());
}
var LOCK_WAIT_THROUGH_LEASE_MS = LOCK_STALE_MS + LOCK_WAIT_MS;
async function withInstanceRegistryLock(target, op, waitMs = LOCK_WAIT_MS) {
  const deadline = Date.now() + waitMs;
  while (Date.now() <= deadline) {
    const attemptedAt = Date.now();
    const hold = tryAcquire(target);
    if (hold === "failed")
      return void 0;
    if (hold === "busy") {
      if (Date.now() <= deadline)
        await new Promise((resolve8) => setTimeout(resolve8, backoffMs()));
      continue;
    }
    const holds = ownAsyncHolds();
    const own = { target: path11.resolve(target), hold, attemptedAt };
    holds.add(own);
    try {
      return await op();
    } finally {
      holds.delete(own);
      release(target, hold);
    }
  }
  recordLockTimeout(target);
  return void 0;
}
function withInstanceRegistryLockSync(target, op, deadlineAt = Date.now() + LOCK_WAIT_MS, processExiting = false) {
  if (!processExiting && ownAsyncHolds().size > 0) {
    recordOwnHold(target);
    return void 0;
  }
  if (processExiting && holdsFresh(target)) {
    recordOwnHold(target);
    return op();
  }
  const deadline = deadlineAt;
  do {
    const hold = tryAcquire(target);
    if (hold === "failed")
      return void 0;
    if (hold === "busy") {
      if (Date.now() <= deadline)
        backoff();
      continue;
    }
    try {
      return op();
    } finally {
      release(target, hold);
    }
  } while (Date.now() <= deadline);
  recordLockTimeout(target);
  return void 0;
}

// dist/clients/instance-registry-tail.js
var REGISTRY_TAIL_FAMILY = "instance-registry.mutation-tail";
var REGISTRY_TAIL_VERSION = 1;
function registryTailState() {
  return getProcessSingleton(REGISTRY_TAIL_FAMILY, REGISTRY_TAIL_VERSION, () => ({
    tail: Promise.resolve()
  }));
}
function queueRegistryMutation(op) {
  const state = registryTailState();
  const run = state.tail.then(op);
  state.tail = run.catch(() => {
  });
  return run;
}

// dist/clients/subagent-mode.js
var cachedClassification;
function classifySubagentSession() {
  if (cachedClassification !== void 0)
    return cachedClassification;
  if (process.env.PI_SUBAGENT_CHILD === "1") {
    cachedClassification = { isSubagent: true, marker: "pi-subagents" };
    return cachedClassification;
  }
  const childAgent = process.env.PI_SUBAGENT_CHILD_AGENT || void 0;
  const parentPid = process.env.PI_SUBAGENT_PARENT_PID || void 0;
  if (childAgent !== void 0 && parentPid !== void 0) {
    cachedClassification = { isSubagent: true, marker: "avtc-pi-subagent" };
    return cachedClassification;
  }
  cachedClassification = { isSubagent: false };
  return cachedClassification;
}
function isSubagentSession() {
  if (process.env.PI_LENS_SUBAGENT_FULL === "1")
    return false;
  return classifySubagentSession().isSubagent;
}
function getSubagentIdentity() {
  const runId = process.env.PI_SUBAGENT_RUN_ID || void 0;
  const agentName = process.env.PI_SUBAGENT_CHILD_AGENT || void 0;
  const parentPidRaw = process.env.PI_SUBAGENT_PARENT_PID || void 0;
  const parsedParentPid = parentPidRaw === void 0 ? void 0 : Number(parentPidRaw);
  const parentPid = parsedParentPid !== void 0 && Number.isSafeInteger(parsedParentPid) && parsedParentPid > 0 ? parsedParentPid : void 0;
  const classification = classifySubagentSession();
  if (runId === void 0 && agentName === void 0 && parentPid === void 0 && !classification.isSubagent) {
    return void 0;
  }
  return { runId, agentName, marker: classification.marker, parentPid };
}
function subagentLightModeNotice() {
  return "subagent session \u2014 skipped background code-quality scans (set PI_LENS_SUBAGENT_FULL=1 to override)";
}

// dist/clients/instance-registry.js
function registryPath() {
  return path12.join(getGlobalPiLensDir(), "instances.json");
}
function processStartForRegistry(childPid) {
  if (exitRemovalState().quitDeadline !== void 0)
    return Promise.resolve(childPid === void 0 ? ownProcessStartIfKnown() : void 0);
  const options = registryProcessTableOptions();
  return childPid === void 0 ? ownProcessStart(options) : readProcessStart(childPid, options);
}
function registryProcessTableOptions() {
  return {
    timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS,
    onTimeout: (child) => terminateScannerChild(child, {
      kind: "orphan-backstop-scanner-escalated",
      timeoutMs: BACKSTOP_SCAN_TIMEOUT_MS
    })
  };
}
function acquireChildStart(entry) {
  if (entry.processStart !== void 0)
    return Promise.resolve({ resolved: true, start: entry.processStart });
  if (exitRemovalState().quitDeadline !== void 0)
    return Promise.resolve({ resolved: true, start: void 0 });
  const options = registryProcessTableOptions();
  return readProcessStart(entry.pid, {
    ...options,
    purpose: "child",
    observedAfter: entry.spawnedAtMs ?? Date.now()
  }).then((start) => ({ resolved: true, start }));
}
function isOwnEntry(entry, selfStart) {
  return entry.pid === process.pid && (entry.processStart === void 0 || entry.processStart === selfStart);
}
var _enabledCache;
function isInstanceRegistryEnabled() {
  if (_enabledCache !== void 0)
    return _enabledCache;
  _enabledCache = process.env.PI_LENS_INSTANCE_REGISTRY !== "0";
  return _enabledCache;
}
function recordCorruptRegistryRead(reasonCode) {
  recordDegradationOnce({
    kind: "instance-registry-corrupt",
    subject: "instances.json",
    reason: `read failed (${reasonCode}); the unreadable part is treated as empty`
  });
}
function isPositiveInt(value) {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}
function isRow(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function admitEntry(raw) {
  if (!isRow(raw) || !isPositiveInt(raw.pid))
    return void 0;
  const listed = raw.lspChildren;
  const lspChildren = (Array.isArray(listed) ? listed : []).flatMap((child) => isRow(child) && isPositiveInt(child.pid) ? [child] : []);
  return { ...raw, lspChildren, lspChildCount: lspChildren.length };
}
function parseRegistryText(text) {
  const parsed = JSON.parse(text);
  const listed = isRow(parsed) ? parsed.instances : void 0;
  if (!Array.isArray(listed)) {
    recordCorruptRegistryRead("invalid shape");
    return { instances: [] };
  }
  const instances = listed.flatMap((raw) => admitEntry(raw) ?? []);
  if (instances.length !== listed.length) {
    recordCorruptRegistryRead("invalid entry");
  }
  return { instances };
}
function readRegistrySync(target = registryPath()) {
  try {
    return parseRegistryText(fs10.readFileSync(target, "utf-8"));
  } catch (err) {
    const code = err?.code;
    if (code !== "ENOENT")
      recordCorruptRegistryRead(code ?? "invalid");
    return { instances: [] };
  }
}
async function readRegistryAsync() {
  try {
    return parseRegistryText(await fs10.promises.readFile(registryPath(), "utf-8"));
  } catch (err) {
    const code = err?.code;
    if (code !== "ENOENT")
      recordCorruptRegistryRead(code ?? "invalid");
    return { instances: [] };
  }
}
async function readInstanceRegistry() {
  const file = await readRegistryAsync();
  return file.instances;
}
async function writeRegistryAsync(file) {
  const dir = getGlobalPiLensDir();
  const target = registryPath();
  try {
    await fs10.promises.mkdir(dir, { recursive: true });
  } catch {
    return;
  }
  await writeFileAtomicAsync(target, JSON.stringify(file));
}
var REGISTRY_WRITE_RETRIES = 3;
async function writeRegistryWithRetry(mutate, isCommitted) {
  await withInstanceRegistryLock(registryPath(), async () => {
    for (let attempt = 0; attempt < REGISTRY_WRITE_RETRIES; attempt++) {
      const next = mutate(await readRegistryAsync());
      if (next === void 0)
        return;
      await writeRegistryAsync(next);
      if (isCommitted(await readRegistryAsync()))
        return;
    }
  });
}
function writeRegistrySync(file, target = registryPath()) {
  try {
    fs10.mkdirSync(path12.dirname(target), { recursive: true });
    writeFileAtomic(target, JSON.stringify(file), { bestEffort: false });
    return true;
  } catch {
    return false;
  }
}
function getInstanceRoots(entry) {
  const listed = Array.isArray(entry.projectRoots) ? entry.projectRoots.filter((root) => typeof root === "string" && root.length > 0) : [];
  if (listed.length > 0)
    return listed;
  return typeof entry.projectRoot === "string" && entry.projectRoot.length > 0 ? [entry.projectRoot] : [];
}
var INSTANCE_ROOT_CAP = 32;
function mergeInstanceRoots(priorRoots, normalizedRoot) {
  const roots = priorRoots.includes(normalizedRoot) ? [...priorRoots] : [...priorRoots, normalizedRoot];
  while (roots.length > INSTANCE_ROOT_CAP)
    roots.splice(1, 1);
  return roots;
}
var HOST_ROOT_HOLDER = "host";
var ROOT_HOLDER_CAP = 2 * INSTANCE_ROOT_CAP;
function readRootHolders(entry) {
  const raw = entry.projectRootHolders;
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { [HOST_ROOT_HOLDER]: getInstanceRoots(entry) };
  }
  const holders = {};
  for (const [holder, listed] of Object.entries(raw)) {
    if (!Array.isArray(listed))
      continue;
    holders[holder] = listed.filter((root) => typeof root === "string" && root.length > 0);
  }
  return holders;
}
function settleRootHolders(roots, holders) {
  const primary = roots[0];
  const settled = {};
  for (const [holder, listed2] of Object.entries(holders)) {
    const kept = roots.filter((root) => listed2.includes(root));
    if (kept.length > 0)
      settled[holder] = kept;
  }
  if (primary !== void 0) {
    settled[HOST_ROOT_HOLDER] = roots.filter((root) => root === primary || holders[HOST_ROOT_HOLDER]?.includes(root) === true);
  }
  const secondaries = Object.keys(settled).filter((holder) => holder !== HOST_ROOT_HOLDER);
  for (const holder of secondaries.slice(0, Math.max(0, secondaries.length - ROOT_HOLDER_CAP))) {
    delete settled[holder];
  }
  const listed = new Set(Object.values(settled).flat());
  return { roots: roots.filter((root) => listed.has(root)), holders: settled };
}
function registerInstance(projectRoot) {
  const generation = registrationGeneration().capture();
  return queueRegistryMutation(() => registerInstanceNow(projectRoot, generation));
}
async function registerInstanceNow(projectRoot, generation) {
  if (!isInstanceRegistryEnabled())
    return;
  const normalizedRoot = normalizeFilePath(projectRoot);
  if (!registrationIsCurrent(generation, normalizedRoot))
    return;
  rememberRegistrationRoot(projectRoot);
  exitRemovalState().quitDeadline = void 0;
  armExitRemoval();
  const pid = process.pid;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const identity = isSubagentSession() ? getSubagentIdentity() : void 0;
  const selfStart = await processStartForRegistry();
  const subagent = identity ? {
    marker: identity.marker,
    agentType: identity.agentName,
    parentPid: identity.parentPid,
    runId: identity.runId
  } : void 0;
  await writeRegistryWithRetry((file) => {
    if (!registrationIsCurrent(generation, normalizedRoot))
      return void 0;
    const others = file.instances.filter((entry) => !isOwnEntry(entry, selfStart));
    const existing = file.instances.find((entry) => isOwnEntry(entry, selfStart));
    const existingRoots = existing ? getInstanceRoots(existing) : [];
    const roots = existing?.rootSource === "lsp-fallback" ? existingRoots.slice(1).reduce((acc, root) => mergeInstanceRoots(acc, root), [normalizedRoot]) : mergeInstanceRoots(existingRoots, normalizedRoot);
    const holders = existing ? readRootHolders(existing) : {};
    const settled = settleRootHolders(roots, {
      ...holders,
      [HOST_ROOT_HOLDER]: [
        ...holders[HOST_ROOT_HOLDER] ?? [],
        normalizedRoot
      ]
    });
    const namespace = ownPidNamespace();
    others.push({
      pid,
      ...selfStart === void 0 ? {} : { processStart: selfStart },
      ...namespace === void 0 ? {} : { pidNamespace: namespace },
      startedAt: existing?.startedAt ?? now,
      projectRoot: settled.roots[0] ?? normalizedRoot,
      projectRoots: settled.roots,
      projectRootHolders: settled.holders,
      lspChildren: existing?.lspChildren ?? [],
      lspChildCount: existing?.lspChildren?.length ?? 0,
      rssBytes: process.memoryUsage().rss,
      heartbeatAt: now,
      ...subagent ? { subagent } : {}
    });
    return { instances: others };
  }, (file) => file.instances.some((entry) => isOwnEntry(entry, selfStart)));
}
async function updateHeartbeat(patch = {}) {
  return queueRegistryMutation(() => updateHeartbeatNow(patch));
}
async function updateHeartbeatNow(patch) {
  if (!isInstanceRegistryEnabled())
    return;
  const pid = process.pid;
  const selfStart = await processStartForRegistry();
  let missing = false;
  await withInstanceRegistryLock(registryPath(), async () => {
    const file = await readRegistryAsync();
    const idx = file.instances.findIndex((entry) => isOwnEntry(entry, selfStart));
    if (idx === -1) {
      missing = true;
      return;
    }
    if (exitRemovalState().quitDeadline !== void 0)
      return;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const current = file.instances[idx];
    const lspChildren = patch.childUsage ? current.lspChildren.map((child) => {
      const usage = patch.childUsage?.[child.pid];
      if (!usage)
        return child;
      return {
        ...child,
        rssBytes: usage.rssBytes ?? child.rssBytes,
        cpuPercent: usage.cpuPercent ?? child.cpuPercent
      };
    }) : current.lspChildren;
    file.instances[idx] = {
      ...current,
      rssBytes: patch.rssBytes ?? process.memoryUsage().rss,
      cpuPercent: patch.cpuPercent ?? current.cpuPercent,
      lspChildren,
      lspChildCount: lspChildren.length,
      heartbeatAt: now
    };
    await writeRegistryAsync(file);
  });
  const intent = registrationIntent();
  if (missing && intent.root !== void 0 && intent.target === registryPath()) {
    incrementDegradationCount({
      kind: "instance-registry-registration-missing",
      subject: String(pid),
      reason: "entry missing at heartbeat; re-registering from the session root"
    });
    void registerInstance(intent.root);
  }
}
var REGISTRATION_INTENT_FAMILY = "instance-registry.registration-intent";
var REGISTRATION_INTENT_VERSION = 1;
function registrationIntent() {
  return getProcessSingleton(REGISTRATION_INTENT_FAMILY, REGISTRATION_INTENT_VERSION, () => ({ root: void 0, target: void 0 }));
}
var REGISTRATION_GENERATION_FAMILY = "instance-registry.registration-generation";
var REGISTRATION_GENERATION_VERSION = 1;
function registrationGeneration() {
  return getProcessSingleton(REGISTRATION_GENERATION_FAMILY, REGISTRATION_GENERATION_VERSION, () => createGenerationSource("instance-registry-registration"));
}
function registrationIsCurrent(generation, normalizedRoot) {
  if (generation.isCurrent())
    return true;
  incrementDegradationCount({
    kind: "instance-registry-registration-superseded",
    subject: normalizedRoot,
    reason: "the session ended before this registration landed; dropped"
  });
  return false;
}
function rememberRegistrationRoot(root) {
  const intent = registrationIntent();
  intent.root = root;
  intent.target = root === void 0 ? void 0 : registryPath();
}
function recordLspChild(entry) {
  return queueChildRow(entry, "synthesize");
}
function queueChildRow(entry, missingHost) {
  if (!isInstanceRegistryEnabled())
    return Promise.resolve();
  const generation = registrationGeneration().capture();
  if (missingHost === "drop") {
    return queueRegistryMutation(async () => {
      if (!registryFileExists()) {
        noteDroppedOwnedRow();
        return;
      }
      const childStart = await acquireChildStart(entry);
      await recordLspChildNow(entry, generation, missingHost, childStart);
    });
  }
  return acquireChildStart(entry).then((childStart) => queueRegistryMutation(() => recordLspChildNow(entry, generation, missingHost, childStart)));
}
provideOwnedChildLedger({
  write: (entry) => queueChildRow(entry, "drop"),
  remove: removeLspChild
});
function registryFileExists() {
  return fs10.existsSync(registryPath());
}
function noteDroppedOwnedRow() {
  recordDegradationOnce({
    kind: "instance-registry-registration-missing",
    subject: `owned-child:${process.pid}`,
    reason: "dropping a spawned command's row: this process has no registry entry"
  });
}
async function recordLspChildNow(entry, generation, missingHost, resolvedChildStart) {
  if (!isInstanceRegistryEnabled())
    return;
  if (missingHost === "drop" && !registryFileExists()) {
    noteDroppedOwnedRow();
    return;
  }
  armExitRemoval();
  const pid = process.pid;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const selfStart = await processStartForRegistry();
  const childStart = resolvedChildStart.start;
  const childEntry = {
    pid: entry.pid,
    serverId: entry.serverId,
    command: entry.command,
    marker: entry.marker,
    spawnedAt: now,
    ...childStart === void 0 ? {} : { processStart: childStart }
  };
  const hostIdentity = getSubagentIdentity();
  await writeRegistryWithRetry((file) => {
    const guessedRoot = normalizeFilePath(entry.sessionIdentity?.projectRoot ?? process.cwd());
    if (!registrationIsCurrent(generation, guessedRoot))
      return void 0;
    const idx = file.instances.findIndex((inst) => isOwnEntry(inst, selfStart));
    if (idx === -1 && missingHost === "drop") {
      noteDroppedOwnedRow();
      return void 0;
    }
    if (idx === -1) {
      recordDegradationOnce({
        kind: "instance-registry-registration-missing",
        subject: String(pid),
        reason: "synthesizing host entry while recording an LSP child"
      });
      const identity = entry.sessionIdentity;
      if (!identity?.projectRoot) {
        recordDegradationOnce({
          kind: "instance-registry-identity-fallback",
          subject: String(pid),
          reason: "session cwd unavailable; using process cwd"
        });
      }
      const projectRoot = normalizeFilePath(identity?.projectRoot ?? process.cwd());
      const namespace = ownPidNamespace();
      file.instances.push({
        pid,
        ...selfStart === void 0 ? {} : { processStart: selfStart },
        ...namespace === void 0 ? {} : { pidNamespace: namespace },
        startedAt: identity?.startedAt ?? now,
        projectRoot,
        rootSource: identity?.rootSource ?? "lsp-fallback",
        projectRoots: [projectRoot],
        lspChildren: [childEntry],
        lspChildCount: 1,
        rssBytes: process.memoryUsage().rss,
        heartbeatAt: now,
        ...hostIdentity ? {
          subagent: {
            marker: hostIdentity.marker,
            agentType: hostIdentity.agentName,
            parentPid: hostIdentity.parentPid,
            runId: hostIdentity.runId
          }
        } : {}
      });
    } else {
      const current = file.instances[idx];
      const filtered = current.lspChildren.filter((child) => child.pid !== entry.pid);
      filtered.push(childEntry);
      file.instances[idx] = {
        ...current,
        lspChildren: filtered,
        lspChildCount: filtered.length
      };
    }
    return file;
  }, (file) => file.instances.some((instance) => isOwnEntry(instance, selfStart) && instance.lspChildren.some((child) => child.pid === entry.pid)));
}
function removeLspChild(pid, expectedMarker) {
  if (exitRemovalState().quitDeadline !== void 0) {
    incrementDegradationCount({
      kind: "instance-registry-child-removal-deferred",
      subject: String(process.pid),
      reason: "quit retains child evidence until whole-host exit removal"
    });
    return Promise.resolve();
  }
  return queueRegistryMutation(() => removeLspChildNow(pid, expectedMarker));
}
async function removeLspChildNow(pid, expectedMarker) {
  if (!isInstanceRegistryEnabled() || !registryFileExists())
    return;
  const selfStart = await processStartForRegistry();
  await withInstanceRegistryLock(registryPath(), async () => {
    const file = await readRegistryAsync();
    const idx = file.instances.findIndex((inst) => isOwnEntry(inst, selfStart));
    if (idx === -1)
      return;
    const current = file.instances[idx];
    const filtered = current.lspChildren.filter((child) => {
      if (child.pid !== pid)
        return true;
      if (expectedMarker && child.marker && child.marker !== expectedMarker) {
        return true;
      }
      return false;
    });
    if (filtered.length === current.lspChildren.length)
      return;
    file.instances[idx] = {
      ...current,
      lspChildren: filtered,
      lspChildCount: filtered.length
    };
    await writeRegistryAsync(file);
  });
}
var EXIT_REMOVAL_FAMILY = "instance-registry.exit-removal";
var EXIT_REMOVAL_VERSION = 2;
function exitRemovalState() {
  return getProcessSingleton(EXIT_REMOVAL_FAMILY, EXIT_REMOVAL_VERSION, () => ({
    target: void 0,
    armed: false,
    quitDeadline: void 0
  }));
}
function armExitRemoval() {
  const state = exitRemovalState();
  state.target = registryPath();
  if (state.armed)
    return;
  state.armed = true;
  process.prependOnceListener("exit", (code) => {
    if (state.target)
      removeOwnEntryAtExit(state.target, code, state.quitDeadline, true);
  });
}
function removeOwnEntryAtExit(target, code, deadlineAt, processExiting = false) {
  if (!endHeldChildren() || code !== 0 || !fs10.existsSync(target))
    return;
  const selfStart = ownProcessStartIfKnown();
  withInstanceRegistryLockSync(target, () => {
    const file = readRegistrySync(target);
    const next = withoutOwnEntry(file, selfStart);
    if (next) {
      if (!writeRegistrySync(next, target))
        recordDegradationOnce({
          kind: "instance-registry-quit-removal-deferred",
          subject: String(process.pid),
          reason: "the registry write that removes the host row failed; retained it",
          metadata: { cause: "write" }
        });
    } else if (file.instances.some((entry) => entry.pid === process.pid)) {
      recordDegradationOnce({
        kind: "instance-registry-quit-removal-deferred",
        subject: String(process.pid),
        reason: "cached identity could not prove row ownership; retained recovery evidence",
        metadata: { cause: "identity" }
      });
    }
    return true;
  }, deadlineAt, processExiting);
}
var EXIT_SETTLE_MS = 2e3;
async function settleRegistryWritesBeforeExit() {
  const deadlineAt = exitRemovalState().quitDeadline;
  const queueRemoval = () => queueRegistryMutation(async () => {
    if (deadlineAt !== void 0 && !holdsChildren())
      removeOwnEntryAtExit(registryPath(), 0, deadlineAt);
  });
  const work = mayHoldChildren() ? settleOwnedChildRows().then(queueRemoval).then(() => true) : Promise.all([settleOwnedChildRows(), queueRemoval()]).then(() => true);
  const settled = deadlineAt === void 0 ? await withDeadline(work, { ms: EXIT_SETTLE_MS, onTimeout: "undefined" }) : await bounded(work, {
    ms: deadlineAt - Date.now(),
    signal: void 0,
    hook: "session_shutdown",
    label: "instance-registry"
  });
  if (settled === true)
    return true;
  recordDegradationOnce({
    kind: "instance-registry-exit-settle-timeout",
    subject: String(process.pid),
    reason: `queued registry writes still pending at the exit deadline; this process's entry may outlive it`
  });
  return false;
}
function withoutOwnEntry(file, selfStart) {
  const remaining = file.instances.filter((entry) => !isOwnEntry(entry, selfStart));
  return remaining.length === file.instances.length ? void 0 : { instances: remaining };
}
function selectLivePeerInstances(entries, root, now = Date.now(), isPidAlive = realIsPidAlive, match = "exact") {
  const normalizedRoot = normalizeFilePath(root);
  return entries.filter((entry) => entry.pid !== process.pid && // #2130: a host serves a SET of roots. Matching only
  // `entry.projectRoot` made every secondary root invisible, so a peer
  // working in the same checkout under its second root read as "no
  // peer" — and the shared-checkout guard then allowed the destructive
  // command it exists to block.
  getInstanceRoots(entry).some((entryRoot) => match === "exact" ? entryRoot === normalizedRoot : (
    // Same directory, or one contains the other, on segment
    // boundaries: `/repo-backup` never matches `/repo`.
    rootsOverlap(entryRoot, normalizedRoot)
  )) && isPidAlive(entry.pid) && Number.isFinite(Date.parse(entry.heartbeatAt)) && now - Date.parse(entry.heartbeatAt) <= STALE_HEARTBEAT_MS).sort((a, b) => Date.parse(a.startedAt) - Date.parse(b.startedAt));
}
function computeResourceFootprint(instances, isPidAlive) {
  const liveInstances = isPidAlive ? instances.filter((instance) => isPidAlive(instance.pid)) : instances;
  const perInstance = liveInstances.map((instance) => {
    const lspChildRssBytes = instance.lspChildren.reduce((sum, child) => sum + (child.rssBytes ?? 0), 0);
    const lspChildCpuPercent = instance.lspChildren.reduce((sum, child) => sum + (child.cpuPercent ?? 0), 0);
    const roots = getInstanceRoots(instance);
    return {
      pid: instance.pid,
      projectRoot: roots[0] ?? instance.projectRoot,
      projectRoots: roots,
      rssBytes: instance.rssBytes ?? 0,
      cpuPercent: instance.cpuPercent ?? 0,
      lspChildCount: instance.lspChildren.length,
      lspChildRssBytes,
      lspChildCpuPercent
    };
  });
  let totalRssBytes = 0;
  let totalCpuPercent = 0;
  let totalLspChildCount = 0;
  for (const inst of perInstance) {
    totalRssBytes += inst.rssBytes + inst.lspChildRssBytes;
    totalCpuPercent += inst.cpuPercent + inst.lspChildCpuPercent;
    totalLspChildCount += inst.lspChildCount;
  }
  return {
    instanceCount: perInstance.length,
    totalRssBytes,
    totalCpuPercent,
    totalLspChildCount,
    perInstance
  };
}
async function getResourceFootprint(isPidAlive = realIsPidAlive) {
  const instances = await readInstanceRegistry();
  const namespace = ownPidNamespace();
  const dead = instances.filter((instance) => !isPidAlive(instance.pid) && instance.lspChildren.length === 0 && isInPidNamespace(instance, namespace)).map((instance) => ({
    pid: instance.pid,
    processStart: instance.processStart,
    pidNamespace: instance.pidNamespace
  }));
  if (dead.length > 0) {
    queueRegistryMutation(() => prunePids(dead)).catch(() => {
    });
  }
  return computeResourceFootprint(instances, isPidAlive);
}
async function pruneDeadInstances(dead) {
  const result = await withInstanceRegistryLock(registryPath(), async () => {
    const file = await readRegistryAsync();
    const key = (identity) => `${identity.pid}:${identity.processStart ?? ""}:${identity.pidNamespace ?? ""}`;
    const targets = new Set(dead.map(key));
    const remaining = file.instances.filter((entry) => !targets.has(key(entry)));
    if (remaining.length === file.instances.length)
      return "no-match";
    await writeRegistryAsync({ instances: remaining });
    return "pruned";
  });
  return result ?? "could-not-acquire";
}
async function prunePids(dead) {
  await pruneDeadInstances(dead);
}

export {
  combineAbortSignals,
  untilAborted,
  withDeadline,
  withBudget,
  deadlineAfter,
  bounded,
  PROJECT_CODE_REFUSED,
  getProjectTrustGeneration,
  setProjectTrustState,
  getProjectTrustState,
  assertInstallAllowed,
  isLspSpawnAllowedByTrust,
  projectTrustDenialReason,
  readAdoptedProjectTrust,
  writeFileAtomic,
  writeFileAtomicAsync,
  isInSpawnTimeoutCooldown,
  resetSpawnTimeoutCooldowns,
  releaseWhenGroupGone,
  createGitIdentityResolver,
  resolveGitCheckout,
  sameCheckoutOtherRoot,
  resolveLinkedWorktreeOwner,
  listNestedLinkedWorktreeRoots,
  resolveGitIdentity,
  NODE_MODULES_BIN_DIRS,
  VENDOR_BIN_DIRS,
  VENV_BIN_DIRS,
  PROJECT_BIN_DIR_WINDOWS_EXT,
  trustedProjectRoot,
  projectLocalBinDirs,
  sessionRepositoryJudge,
  projectSearchJudge,
  withUnadmittedRootSpawns,
  unadmittedSpawnRoot,
  inUnadmittedSpawnRoot,
  isSessionRepositoryPath,
  isUntrustedProjectPath,
  recordProjectCommandRefusal,
  admittedLookupAnswer,
  DEFAULT_MAX_OUTPUT_BYTES,
  truncatedByOutputCap,
  killedForOutputCap,
  createGenerationSource,
  createGenerationMap,
  windowsExe,
  OWNER_TAG_ENV,
  ownerTagForChildren,
  realIsPidAlive,
  isLockContention,
  recordGenerationTakeover,
  recordLegacyLockHeld,
  releaseGeneration,
  heartbeatIntervalMs,
  startGenerationHeartbeat,
  ownsTopGeneration,
  tryAcquireGeneration,
  withGenerationLockSync,
  acquireQuarantinePidFileLock,
  acquireBoundedPidFileLock,
  isSubagentSession,
  getSubagentIdentity,
  subagentLightModeNotice,
  readInstanceRegistry,
  updateHeartbeat,
  recordLspChild,
  removeLspChild,
  settleRegistryWritesBeforeExit,
  selectLivePeerInstances,
  getResourceFootprint,
  isStaleStageFile,
  sweepAtomicWriteStages,
  sweepOrphans,
  sampleProcessTreeCpuPercent,
  registerBackgroundWriteDrain,
  SpawnFailureError,
  hasSpawnFailureKind,
  classifySpawnFailure,
  holdOwnChildPid,
  releaseOwnChildPid,
  isOwnLiveChild,
  getAmbientAbortSignal,
  mergeWindowsEnvironment,
  resetSafeSpawnWindowsCommandCache,
  statIsFile,
  resolveWindowsCommandForEnvironment,
  resolveWindowsCommandAdmitted,
  restrictWindowsProgramSearch,
  trustScopedEnvironment,
  resolveSearchPathCommand,
  safeSpawnAsync,
  isCommandAvailableAsync,
  findCommandAsync,
  collectUntrackedIgnoredIds,
  collectTrackedFiles,
  LSP_QUERY_MAX_FILE_LINES_MAX,
  loadPiLensGlobalConfig,
  getGlobalLspQueryMaxFileLines,
  resolvePiLensFlag,
  ephemeralStagingRoot,
  isEphemeralCheckoutRoot,
  getProjectDataDir,
  claimLegacyDataNotice,
  projectDataBase,
  sweepDeadEphemeralDataDirs,
  createProjectDataDirRootProbe,
  resetProjectDataDirSessionState,
  drainProjectDataDirMigrations,
  displayProjectDataPath,
  getGlobalPiLensDir,
  isPiLensInternalPath,
  EXCLUDED_DIRS,
  isIgnoredByGitignoreLines,
  getProjectIgnoreMatcher,
  isPathIgnoredByProject,
  isRecordableProjectPath,
  getProjectIgnoreGlobs,
  isExcludedDirName,
  getExcludedDirGlobs,
  getKnipIgnorePatterns,
  resolveWriteResult,
  isTestFile
};
