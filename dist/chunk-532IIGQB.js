import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  DEGRADATION_ENTRIES_PER_KIND,
  HOOK_WALL_BUDGET_MS,
  LEDGER_FIELD_MAX,
  incrementDegradationCount,
  logExtension,
  recordDegradation,
  recordDegradationOnce,
  stampContentBytes
} from "./chunk-2K3MBIZS.js";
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
} from "./chunk-TJKH47KH.js";
import {
  getProcessSingleton,
  logLatency,
  machineStateDir,
  redactSecrets
} from "./chunk-NNAUY4RR.js";
import {
  isSpawnUsageSamplingEnabled,
  isToolInstallDisabled,
  timerDelay,
  toPositiveFinite
} from "./chunk-IUOGRQO4.js";
import {
  stagePathFor,
  sweepOwnStagingFiles
} from "./chunk-LJDODBBZ.js";
import {
  basenameForShape,
  homeRelativePath,
  isAtOrAboveHomeDir,
  isFullyQualifiedWin32,
  isUnderDir,
  isWindowsPath,
  isWithinForm,
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeLoggedPath,
  normalizePathSpelling,
  pathsEqual,
  realpathOrResolve,
  rootsOverlap,
  toPosix,
  toProjectRelativePath,
  walkUpDirs
} from "./chunk-VKQI3QBW.js";
import {
  BoundedFifoMap,
  BoundedLruCache,
  BoundedSet
} from "./chunk-J3JEGRZN.js";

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
    if (onTimeout === "undefined")
      return Promise.resolve(void 0);
    const timedOutMs = Math.max(0, ms);
    return Promise.reject(options.timeoutError?.(timedOutMs) ?? new Error(`Timeout after ${timedOutMs}ms`));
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
        reject(options.timeoutError?.(ms) ?? new Error(`Timeout after ${ms}ms`));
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

// dist/clients/string-utils.js
function compareOrdinal(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function splitIdentifierWords(identifier) {
  const words = [];
  for (const chunk of identifier.split(/[^A-Za-z0-9]+/)) {
    const spaced = chunk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[A-Z](?=[A-Z][a-z])/g, "$& ").replace(/([A-Za-z])([0-9])/g, "$1 $2").replace(/([0-9])([A-Za-z])/g, "$1 $2");
    for (const word of spaced.split(/\s+/))
      if (word)
        words.push(word);
  }
  return words;
}

// dist/clients/bounded-file-read.js
import * as fs2 from "node:fs";
import { promises as fsPromises } from "node:fs";
var PROJECT_FILE_MAX_BYTES = 8 * 1024 * 1024;
var TSBUILDINFO_MAX_BYTES = 64 * 1024 * 1024;
var FileReadRefusedError = class extends Error {
  refusal;
  constructor(refusal, message) {
    super(message);
    this.name = "FileReadRefusedError";
    this.refusal = refusal;
  }
};
var OPEN_FLAGS = fs2.constants.O_RDONLY | (fs2.constants.O_NONBLOCK ?? 0);
var BoundedBytes = class {
  maxBytes;
  buffer;
  total = 0;
  constructor(stat, maxBytes) {
    if (!stat.isFile()) {
      throw new FileReadRefusedError("not-regular", "not a regular file");
    }
    this.maxBytes = maxBytes;
    this.refuseOver(stat.size);
    this.buffer = Buffer.allocUnsafe(stat.size + 1);
  }
  /** Count one read. False at the end of the file. */
  take(bytesRead) {
    if (bytesRead === 0)
      return false;
    this.total += bytesRead;
    this.refuseOver(this.total);
    if (this.total === this.buffer.length) {
      const larger = Buffer.allocUnsafe(Math.min(Math.max(this.total * 2, 4096), this.maxBytes + 1));
      this.buffer.copy(larger, 0, 0, this.total);
      this.buffer = larger;
    }
    return true;
  }
  refuseOver(size) {
    if (size <= this.maxBytes)
      return;
    throw new FileReadRefusedError("too-large", `file exceeds maximum size of ${this.maxBytes} bytes (${size} bytes)`);
  }
};
function okRead(bytes) {
  const content = bytes.buffer.subarray(0, bytes.total);
  return {
    kind: "ok",
    bytes: content,
    get text() {
      return content.toString("utf8");
    }
  };
}
function failedRead(file, error, options) {
  const code = error?.code;
  if (code === "ENOENT" || code === "ENOTDIR") {
    return { kind: "missing", error };
  }
  const kind = error instanceof FileReadRefusedError ? error.refusal : "unreadable";
  if (!options.ownRecord) {
    recordDegradationOnce({
      kind: "project-file-unreadable",
      subject: file,
      reason: `${error instanceof Error ? error.message : String(error)}; the file was not read, so nothing in it applies`,
      metadata: { fault: kind }
    });
  }
  return { kind, error };
}
function readBoundedFile(file, options = {}) {
  try {
    const fd = fs2.openSync(file, OPEN_FLAGS);
    try {
      const bytes = new BoundedBytes(fs2.fstatSync(fd), options.maxBytes ?? PROJECT_FILE_MAX_BYTES);
      while (bytes.take(fs2.readSync(fd, bytes.buffer, bytes.total, bytes.buffer.length - bytes.total, null)))
        ;
      return okRead(bytes);
    } finally {
      fs2.closeSync(fd);
    }
  } catch (error) {
    return failedRead(file, error, options);
  }
}
async function readBoundedFileAsync(file, options = {}) {
  try {
    const handle = await fsPromises.open(file, OPEN_FLAGS);
    try {
      const bytes = new BoundedBytes(await handle.stat(), options.maxBytes ?? PROJECT_FILE_MAX_BYTES);
      let more = true;
      while (more) {
        const { bytesRead } = await handle.read(bytes.buffer, bytes.total, bytes.buffer.length - bytes.total, null);
        more = bytes.take(bytesRead);
      }
      return okRead(bytes);
    } finally {
      await handle.close();
    }
  } catch (error) {
    return failedRead(file, error, options);
  }
}
function readRegularFileHead(filePath, bytes) {
  let fd;
  try {
    fd = fs2.openSync(filePath, OPEN_FLAGS);
  } catch {
    return null;
  }
  try {
    if (!fs2.fstatSync(fd).isFile())
      return null;
    const head = Buffer.alloc(bytes);
    const bytesRead = fs2.readSync(fd, head, 0, bytes, 0);
    return {
      text: head.subarray(0, bytesRead).toString("utf8"),
      filled: bytesRead === bytes
    };
  } catch {
    return null;
  } finally {
    fs2.closeSync(fd);
  }
}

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

// dist/clients/review-graph/git-identity.js
import * as fs3 from "node:fs";
import * as path from "node:path";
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
    const raw = fs3.readFileSync(path.join(gitDir, "commondir"), "utf-8").trim();
    if (!raw)
      return gitDir;
    return path.isAbsolute(raw) ? raw : path.resolve(gitDir, raw);
  } catch {
    return gitDir;
  }
}
function resolveGitDir(cwd) {
  for (const dir of walkUpDirs(cwd, { spelling: true })) {
    const gitPath = path.join(dir, ".git");
    let stat;
    try {
      stat = fs3.statSync(gitPath);
    } catch {
      continue;
    }
    if (stat.isDirectory()) {
      if (!fs3.statSync(path.join(gitPath, "HEAD"), { throwIfNoEntry: false }))
        continue;
      return {
        gitDir: gitPath,
        commonDir: readCommonDir(gitPath),
        worktreeRoot: dir
      };
    }
    if (stat.isFile()) {
      try {
        const contents = fs3.readFileSync(gitPath, "utf-8").trim();
        const match = contents.match(/^gitdir:\s*(.+)$/);
        if (!match)
          return null;
        const linkedGitDir = path.isAbsolute(match[1]) ? match[1] : path.resolve(dir, match[1]);
        if (!fs3.statSync(linkedGitDir).isDirectory())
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
    names = fs3.readdirSync(join2(commonDir, "worktrees"));
  } catch {
    return roots;
  }
  for (const name of names) {
    try {
      const entryDir = join2(commonDir, "worktrees", name);
      const gitFile = fs3.readFileSync(join2(entryDir, "gitdir"), "utf-8").trim();
      if (gitFile) {
        const root = realpathOrResolve(dirname(resolve2(entryDir, gitFile)));
        if (fs3.existsSync(join2(root, ".git")))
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
    const loose = fs3.readFileSync(path.join(commonDir, ref), "utf-8").trim();
    if (loose)
      return loose;
  } catch {
  }
  try {
    const packed = fs3.readFileSync(path.join(commonDir, "packed-refs"), "utf-8");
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
    const headRaw = fs3.readFileSync(path.join(resolved.gitDir, "HEAD"), "utf-8").trim();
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

// dist/clients/held-children.js
var FAMILY2 = "held-children.ledger";
var VERSION2 = 2;
function cell() {
  return getProcessSingleton(FAMILY2, VERSION2, () => ({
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
  get(path15) {
    return this.store.get(this.normalize(path15))?.value;
  }
  has(path15) {
    return this.store.has(this.normalize(path15));
  }
  set(path15, value) {
    this.store.set(this.normalize(path15), { displayPath: path15, value });
    return this;
  }
  delete(path15) {
    if (this.store.delete(this.normalize(path15)))
      return true;
    for (const [key, entry] of this.store) {
      if (entry.displayPath !== path15)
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

// dist/clients/session-repository.js
import { AsyncLocalStorage as AsyncLocalStorage2 } from "node:async_hooks";
import * as fs4 from "node:fs";
import * as os from "node:os";
import * as path2 from "node:path";
var NODE_MODULES_BIN_DIRS = [
  path2.join("node_modules", ".bin")
];
var VENDOR_BIN_DIRS = [path2.join("vendor", "bin")];
var VENV_BIN_DIRS = [
  path2.join(".venv", "bin"),
  path2.join("venv", "bin"),
  path2.join(".venv", "Scripts"),
  path2.join("venv", "Scripts")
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
      yield path2.join(ancestor, binDir);
  }
}
function sessionRepositoryJudge() {
  const home = realpathOrResolve(os.homedir());
  const session = sessionRoot(home);
  if (session === void 0)
    return () => false;
  const sessionForm = pathForm(session);
  const dataDirForm = pathForm(realpathOrResolve(machineStateDir()));
  const binDirForms = [...projectLocalBinDirs(session, home)].filter((dir) => fs4.existsSync(dir)).map((dir) => pathForm(realpathOrResolve(dir)));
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
  return fs4.existsSync(path2.join(dir, ".git"));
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
    if (!path2.isAbsolute(entry))
      return true;
    const spelled = normalizePathSpelling(entry);
    if (spellings.some((dir) => isWithinForm(spelled, dir)))
      return true;
    if (process.platform === "win32")
      return false;
    identities ??= [
      root,
      ...binDirs.flatMap((dir) => fs4.existsSync(dir) ? [dir] : [])
    ].map(normalizeFilePath);
    const real = normalizeFilePath(entry);
    return identities.some((dir) => isWithinForm(real, dir));
  };
}
var unadmittedRootSpawns;
function withUnadmittedRootSpawns(root, run) {
  unadmittedRootSpawns ??= new AsyncLocalStorage2();
  return unadmittedRootSpawns.run(root, run);
}
function unadmittedSpawnRoot() {
  return unadmittedRootSpawns?.getStore();
}
function inUnadmittedSpawnRoot(resolved) {
  const root = unadmittedRootSpawns?.getStore();
  return root !== void 0 && projectSearchJudge(root)(path2.dirname(realpathOrResolve(resolved)));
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
  const normalize2 = options.normalizeKey ?? ((key) => key);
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
      return read(normalize2(key));
    },
    bump(key) {
      invalidations += 1;
      return issue(normalize2(key));
    },
    capture(key) {
      const normalized = normalize2(key);
      const stamp2 = read(normalized) || issue(normalized);
      const capturedInvalidations = invalidations;
      return makeHandle(`${name}[${normalized}]`, stamp2, () => {
        if (invalidations === capturedInvalidations)
          return stamp2;
        return read(normalize2(key));
      }, name);
    },
    forget(key) {
      invalidations += 1;
      stamps.delete(normalize2(key));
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
import fs5 from "node:fs";
import os2 from "node:os";
import path3 from "node:path";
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
  return path3.win32.join(process.env.SystemRoot ?? path3.win32.join("C:", "Windows"), "System32", name);
}
function posixPsPath() {
  try {
    if (fs5.existsSync("/bin/ps"))
      return "/bin/ps";
    if (fs5.existsSync("/usr/bin/ps"))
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
    const ticks = parseLinuxStatStart(fs5.readFileSync(`/proc/${assertPid(pid)}/stat`, "utf8"));
    const boot = fs5.readFileSync("/proc/sys/kernel/random/boot_id", "utf8").trim();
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
    text = fs5.readFileSync("/proc/self/timens_offsets", "utf8");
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
    return fs5.readlinkSync(`/proc/${assertPid(pid)}/ns/pid`);
  } catch {
    return void 0;
  }
}
function readLinuxEnvironmentVariable(pid, name) {
  let environ;
  try {
    environ = fs5.readFileSync(`/proc/${assertPid(pid)}/environ`, "utf8");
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
    for (const name of fs5.readdirSync("/proc")) {
      if (!/^\d+$/.test(name))
        continue;
      let stat;
      try {
        stat = fs5.readFileSync(`/proc/${name}/stat`, "utf8");
      } catch (error) {
        const code = (
          /** @type {NodeJS.ErrnoException} */
          error.code
        );
        if (code === "ENOENT" || code === "ESRCH")
          continue;
        throw error;
      }
      const [state2, , pgrp] = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
      if (Number(pgrp) === group && state2 !== "Z")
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
function totalWaiters(state2) {
  return state2.pending.length + (state2.flight?.waiters.length ?? 0);
}
function attachWaiterToFlight(flight, waiter) {
  flight.waiters.push(waiter);
}
function acquireSnapshot(request, options, purpose) {
  const state2 = schedulerState();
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
  if (ttlOnly && state2.snapshot) {
    const snapshot = state2.snapshot;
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
      state2.snapshot = null;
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
    const flight = state2.flight;
    const waiterHasBudget = Number.isFinite(waiter.timeoutMs) && waiter.timeoutMs > 0;
    const waiterDeadline = now + waiter.timeoutMs;
    const compatible = flight !== null && flight.begunAt >= waiter.observedAfter && waiter.excludeSelfPid === flight.excludeSelfPid && covers(flight.fields, flight.filter, fields, filter) && (!waiterHasBudget || waiterDeadline <= flight.deadline);
    if (totalWaiters(state2) >= MAX_SNAPSHOT_WAITERS) {
      recordCap("waiters", `process snapshot waiter bound (${MAX_SNAPSHOT_WAITERS}) reached; request unavailable`);
      settleWaiter(waiter, unavailableResult(snapshotGeneration.current()));
      return;
    }
    const signal = options.signal;
    const abort = () => settleWaiter(waiter, unavailableResult(snapshotGeneration.current()));
    waiter.detach = () => {
      const pendingIndex = state2.pending.indexOf(waiter);
      if (pendingIndex >= 0)
        state2.pending.splice(pendingIndex, 1);
      const flightWaiters = state2.flight?.waiters;
      const flightIndex = flightWaiters?.indexOf(waiter) ?? -1;
      if (flightIndex >= 0)
        flightWaiters?.splice(flightIndex, 1);
      signal?.removeEventListener("abort", abort);
      if (pendingIndex >= 0 && state2.pending.length === 0) {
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
        const active = state2.flight;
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
    state2.pending.push(waiter);
    if (!state2.microtaskQueued && state2.flight === null) {
      state2.microtaskQueued = true;
      queueMicrotask(() => {
        state2.microtaskQueued = false;
        flushPending(state2);
      });
    }
  });
}
function flushPending(state2) {
  if (state2.flight || state2.pending.length === 0)
    return;
  const first = state2.pending[0];
  if (!first)
    return;
  const windows = process.platform === "win32";
  const shapeFields = windows ? WINDOWS_FULL_FIELDS : first.fields;
  const shapeFilter = windows ? void 0 : first.filter;
  const shapeExcludeSelfPid = first.excludeSelfPid;
  const batch = [];
  const remaining = [];
  for (const waiter of state2.pending) {
    if (waiter.done)
      continue;
    if (waiter.excludeSelfPid === shapeExcludeSelfPid && covers(shapeFields, shapeFilter, waiter.fields, waiter.filter))
      batch.push(waiter);
    else
      remaining.push(waiter);
  }
  state2.pending = remaining;
  if (batch.length === 0) {
    if (remaining.length > 0)
      queueMicrotask(() => flushPending(state2));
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
  state2.flight = flight;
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
      state2.snapshot = snapshot;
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
    if (state2.flight === flight)
      state2.flight = null;
    if (state2.pending.length > 0)
      queueMicrotask(() => flushPending(state2));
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
  const gone = [];
  const own = ownPidNamespace();
  for (const pid of pids) {
    const read = readLinuxEnvironmentVariable(pid, OWNER_TAG_ENV);
    if (read.status === "gone") {
      gone.push(pid);
      continue;
    }
    if (read.status === "unreadable") {
      unreadable.push(pid);
      continue;
    }
    const namespace = readLinuxPidNamespace(pid);
    if (namespace === void 0) {
      if (readLinuxEnvironmentVariable(pid, OWNER_TAG_ENV).status === "gone")
        gone.push(pid);
      else
        unreadable.push(pid);
      continue;
    }
    if (namespace !== own)
      continue;
    const tag = parseOwnerTag(read.value);
    if (tag)
      tags.set(pid, tag);
  }
  return { tags, unreadable, gone };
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
  const walk2 = readLinuxGroupMembers(pgid);
  if (!walk2.ok) {
    recordDegradationOnce({
      kind: "process-group-walk-failed",
      subject: "linux-proc",
      reason: `the /proc walk for process group ${pgid} failed (${walk2.code}); the group is held and not signalled`
    });
    return "unconfirmed";
  }
  const { members } = walk2;
  if (members.length === 0)
    return "empty";
  if (owner === void 0)
    return "unconfirmed";
  const { tags, unreadable, gone } = readLinuxOwnerTags(members);
  const live = members.filter((pid) => !gone.includes(pid));
  if (live.length === 0)
    return "empty";
  return judgeGroupOwner({ members: live, tags, unreadable }, owner);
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
  const state2 = schedulerState();
  if (state2.ownStartValue !== void 0)
    return Promise.resolve(state2.ownStartValue);
  if (state2.ownStart)
    return state2.ownStart;
  const promise = readProcessStart(process.pid, {
    ...options,
    purpose: "identity",
    observedAfter: 0
  }).then((start) => {
    if (start === void 0)
      state2.ownStart = null;
    else {
      state2.ownStartValue = start;
      state2.ownStart = promise;
    }
    return start;
  });
  state2.ownStart = promise;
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
import * as fs6 from "node:fs";
import * as path4 from "node:path";
var GENERATION = /^lock\.(\d+)(\.released)?$/;
function pidFileOwner(file) {
  try {
    const pid = Number(fs6.readFileSync(file, "utf8").trim().split(/\s+/)[0]);
    return Number.isInteger(pid) && pid > 0 ? pid : void 0;
  } catch {
    return void 0;
  }
}
function pidFileIsStale(file, staleMs) {
  try {
    const stat = fs6.statSync(file);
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
  return path4.join(dir, `lock.${generation}`);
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
      fs6.unlinkSync(path4.join(dir, name));
    } catch {
    }
  }
}
function recordGenerationTakeover(hold) {
  incrementDegradationCount({
    kind: "generation-lock-stale-takeover",
    subject: path4.resolve(hold.dir),
    reason: `took over lock generation ${hold.generation - 1} from a dead or aged-out holder`
  });
}
function recordLegacyLockHeld(legacyPath) {
  incrementDegradationCount({
    kind: "generation-lock-legacy-held",
    subject: path4.resolve(legacyPath),
    reason: `backed off: ${path4.basename(legacyPath)} is held by another writer (one from before #3476, or a holder past the generation lease)`
  });
}
function releaseGeneration(hold) {
  const marker = path4.join(hold.dir, releasedName(hold.generation));
  try {
    fs6.writeFileSync(marker, "", { flag: "wx" });
  } catch (error) {
    if (isPlainFile(marker))
      return;
    incrementDegradationCount({
      kind: "generation-lock-release-unmarked",
      subject: path4.resolve(hold.dir),
      reason: `could not create the release marker of lock generation ${hold.generation} (${error.code ?? "unknown"})`
    });
  }
}
function isPlainFile(file) {
  try {
    return fs6.lstatSync(file).isFile();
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
      fs6.utimesSync(file, now, now);
    } catch {
    }
  }, intervalMs);
  timer.unref();
  return { stop: () => clearInterval(timer) };
}
function ownsTopGeneration(hold) {
  try {
    const entries = fs6.readdirSync(hold.dir);
    if (entries.includes(releasedName(hold.generation)))
      return false;
    return topGeneration(entries) === hold.generation;
  } catch {
    return false;
  }
}
function tryAcquireGeneration(dir, staleMs) {
  fs6.mkdirSync(dir, { recursive: true });
  const listed = fs6.readdirSync(dir);
  const top = topGeneration(listed);
  const free = top === 0 || listed.includes(releasedName(top));
  if (!free && !pidFileIsStale(generationPath(dir, top), staleMs)) {
    return void 0;
  }
  const hold = { dir, generation: top + 1, tookOverStale: !free };
  try {
    fs6.writeFileSync(generationPath(dir, hold.generation), `${process.pid} ${Date.now()}
`, { flag: "wx" });
  } catch (error) {
    if (isLockContention(error))
      return void 0;
    throw error;
  }
  let entries;
  try {
    entries = fs6.readdirSync(dir);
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
    const top = topGeneration(fs6.readdirSync(dir));
    return `lock.${top} ${fs6.readFileSync(generationPath(dir, top), "utf8").trim()}`;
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
import * as fs9 from "node:fs";
import * as path8 from "node:path";

// dist/clients/instance-registry-lock.js
import * as fs7 from "node:fs";
import { randomInt as randomInt2 } from "node:crypto";
import * as path5 from "node:path";
var OWN_HOLDS_FAMILY = "instance-registry.lock-own-holds";
var OWN_HOLDS_VERSION = 2;
function ownAsyncHolds() {
  return getProcessSingleton(OWN_HOLDS_FAMILY, OWN_HOLDS_VERSION, () => /* @__PURE__ */ new Set());
}
function holdsFresh(target) {
  const key = path5.resolve(target);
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
function generationDir(target) {
  return `${target}.locks`;
}
function legacyLockPath(target) {
  return `${target}.lock`;
}
function createLegacyLock(lock) {
  try {
    fs7.writeFileSync(lock, `${process.pid} ${Date.now()}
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
    fs7.unlinkSync(lock);
  } catch {
  }
  return createLegacyLock(lock);
}
function releaseLegacyLock(lock) {
  if (pidFileOwner(lock) !== process.pid)
    return;
  try {
    fs7.unlinkSync(lock);
  } catch {
  }
}
function tryAcquire(target) {
  let hold;
  try {
    hold = tryAcquireGeneration(generationDir(target), LOCK_STALE_MS);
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
    subject: path5.resolve(target),
    reason: `lock acquisition failed for ${path5.basename(target)} (${code}); the registry write was skipped`
  });
}
function recordStaleTakeover(target, hold) {
  incrementDegradationCount({
    kind: "instance-registry-lock-stale-takeover",
    subject: path5.resolve(target),
    reason: `took over lock generation ${hold.generation - 1} from a dead or aged-out holder`
  });
}
function recordLegacyHeld(target) {
  const lock = legacyLockPath(target);
  incrementDegradationCount({
    kind: "instance-registry-lock-legacy-held",
    subject: path5.resolve(lock),
    reason: `backed off: ${path5.basename(lock)} is held by pid ${pidFileOwner(lock) ?? "unknown"}, a writer from before #3476`
  });
}
function recordOwnHold(target) {
  incrementDegradationCount({
    kind: "instance-registry-lock-own-hold",
    subject: path5.resolve(target),
    reason: "did not wait: an async registry op of this process holds the lock"
  });
}
function recordLockTimeout(target) {
  incrementDegradationCount({
    kind: "instance-registry-lock-timeout",
    subject: path5.resolve(target),
    reason: `lock acquisition exhausted for ${path5.basename(target)}`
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
    const own = { target: path5.resolve(target), hold, attemptedAt };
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

// dist/clients/instance-reaper.js
import { spawn as nodeSpawn2 } from "node:child_process";
import * as path7 from "node:path";

// dist/clients/bounded-pid-file-lock.js
import { randomUUID } from "node:crypto";
import * as fs8 from "node:fs";
import fsp from "node:fs/promises";
import path6 from "node:path";
var waitArray = new Int32Array(new SharedArrayBuffer(4));
var UNREADABLE_LOCK_STALE_MS = 5e3;
function generationDir2(lockPath) {
  return `${lockPath}s`;
}
function boundedLockIsStale(lockPath) {
  const [pidText] = fs8.readFileSync(lockPath, "utf8").split(":", 1);
  const pid = Number.parseInt(pidText ?? "", 10);
  if (Number.isSafeInteger(pid) && pid > 0)
    return !realIsPidAlive(pid);
  return Date.now() - fs8.statSync(lockPath).mtimeMs > UNREADABLE_LOCK_STALE_MS;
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
  const hold = tryAcquireGeneration(generationDir2(lockPath), staleMs);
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
    fs8.writeFileSync(lockPath, token, { encoding: "utf8", flag: "wx" });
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
    fs8.unlinkSync(lockPath);
  } catch {
    return false;
  }
  return createLegacyBoundedLock(lockPath, token);
}
function releaseLegacyBoundedLock(lockPath, token) {
  try {
    if (fs8.readFileSync(lockPath, "utf8") === token)
      fs8.unlinkSync(lockPath);
  } catch {
  }
}
function tryAcquireBoundedLock(lockPath, token) {
  const hold = tryAcquireGeneration(generationDir2(lockPath), UNREADABLE_LOCK_STALE_MS);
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
    const content = fs8.readFileSync(lockPath, "utf8");
    return content ? `legacy ${content}` : void 0;
  } catch {
    return void 0;
  }
}
function acquireBoundedPidFileLock(lockPath, options) {
  const token = `${process.pid}:${Date.now()}:${randomUUID()}`;
  const deadline = Date.now() + options.waitMs;
  const dir = generationDir2(lockPath);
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
    const basename7 = path7.basename(expected.command ?? "").toLowerCase();
    if (!basename7)
      return false;
    return cmdline.toLowerCase().includes(basename7);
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

// dist/clients/instance-registry-tail.js
var REGISTRY_TAIL_FAMILY = "instance-registry.mutation-tail";
var REGISTRY_TAIL_VERSION = 1;
function registryTailState() {
  return getProcessSingleton(REGISTRY_TAIL_FAMILY, REGISTRY_TAIL_VERSION, () => ({
    tail: Promise.resolve()
  }));
}
function queueRegistryMutation(op) {
  const state2 = registryTailState();
  const run = state2.tail.then(op);
  state2.tail = run.catch(() => {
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
  return path8.join(machineStateDir(), "instances.json");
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
    return parseRegistryText(fs9.readFileSync(target, "utf-8"));
  } catch (err) {
    const code = err?.code;
    if (code !== "ENOENT")
      recordCorruptRegistryRead(code ?? "invalid");
    return { instances: [] };
  }
}
async function readRegistryAsync() {
  try {
    return parseRegistryText(await fs9.promises.readFile(registryPath(), "utf-8"));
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
  const dir = machineStateDir();
  const target = registryPath();
  try {
    await fs9.promises.mkdir(dir, { recursive: true });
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
    fs9.mkdirSync(path8.dirname(target), { recursive: true });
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
  return fs9.existsSync(registryPath());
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
  const state2 = exitRemovalState();
  state2.target = registryPath();
  if (state2.armed)
    return;
  state2.armed = true;
  process.prependOnceListener("exit", (code) => {
    if (state2.target)
      removeOwnEntryAtExit(state2.target, code, state2.quitDeadline, true);
  });
}
function removeOwnEntryAtExit(target, code, deadlineAt, processExiting = false) {
  if (!endHeldChildren() || code !== 0 || !fs9.existsSync(target))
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

// dist/clients/spawn-timeout-cooldown.js
import path9 from "node:path";
function state() {
  return getProcessSingleton("spawn-timeout-cooldown", 2, () => ({ timedOutByCommand: /* @__PURE__ */ new Map(), retries: /* @__PURE__ */ new Map() }));
}
function cooldowns() {
  return state().timedOutByCommand;
}
function wrapperKindOf(command) {
  const ext = path9.extname(command);
  return ext ? ext.slice(1) : "bare";
}
function cooldownKey(command) {
  return path9.basename(command).replace(/\.[^.]+$/, "").toLowerCase();
}
function noteSpawnTimeout(input) {
  const key = cooldownKey(input.subject ?? input.command);
  cooldowns().set(key, {
    tool: input.tool,
    command: input.command,
    phase: input.phase,
    atMs: Date.now(),
    ...input.by && { by: input.by }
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
  const armed = cooldowns().get(cooldownKey(command));
  if (!armed)
    return false;
  const retryOf = spawnCooldownScope.getStore()?.retryOf;
  return !retryOf || armed.by !== retryOf;
}
function retryKey(sessionId, runnerId) {
  return `${sessionId}\0${runnerId}`;
}
function isCurrentRetry(retry) {
  return state().retries.get(retryKey(retry.sessionId, retry.runnerId)) === retry;
}
function reserveSpawnTimeoutRetry(sessionId, runnerId, target) {
  const key = retryKey(sessionId, runnerId);
  if (state().retries.has(key))
    return void 0;
  const retry = { sessionId, runnerId, target };
  state().retries.set(key, retry);
  return retry;
}
function retargetSpawnTimeoutRetry(sessionId, runnerId, target) {
  const retry = state().retries.get(retryKey(sessionId, runnerId));
  if (retry?.target)
    retry.target = target(retry.target);
}
function startSpawnTimeoutRetry(retry) {
  return isCurrentRetry(retry) ? retry.target : void 0;
}
function settleSpawnTimeoutRetry(retry, recovered, by) {
  if (!isCurrentRetry(retry))
    return;
  retry.target = void 0;
  if (!recovered)
    return;
  const key = cooldownKey(retry.runnerId);
  const armed = cooldowns().get(key);
  if (by !== void 0 && armed?.by === by)
    cooldowns().delete(key);
}
function resetSpawnTimeoutCooldowns() {
  cooldowns().clear();
  state().retries.clear();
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
import { spawn, spawnSync } from "node:child_process";
import * as fs10 from "node:fs";
import * as path10 from "node:path";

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
    return !(await fs10.promises.stat(cwd)).isDirectory();
  } catch {
    return true;
  }
}
function cwdIsUnresolvableSync(cwd) {
  if (cwd === void 0)
    return false;
  try {
    return !fs10.statSync(cwd).isDirectory();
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
        if (fs10.existsSync(base + ext))
          return true;
      } catch {
      }
    }
    return false;
  };
  if (path10.isAbsolute(command))
    return existsWithExt(command);
  if (command.includes("/") || command.includes("\\"))
    return "ambiguous";
  for (const dir of (process.env.PATH ?? "").split(path10.delimiter)) {
    if (dir && existsWithExt(path10.join(dir, command)))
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
function classifySpawnFailureSync(error, options) {
  const cause = toError(error);
  const needsCwdProbe = errorCode(cause) === "ENOENT";
  const cwdUnresolvable = needsCwdProbe && cwdIsUnresolvableSync(options.cwd);
  return classifyWithCwdFlag(cause, options, cwdUnresolvable);
}
function lifetimeState() {
  return getProcessSingleton("safe-spawn-lifetime", 1, () => ({ pids: /* @__PURE__ */ new Set(), installed: false }));
}
var PROC_PPID_READABLE = (() => {
  if (process.platform !== "linux")
    return false;
  try {
    return /^PPid:\s*\d+$/m.test(fs10.readFileSync("/proc/self/status", "utf8"));
  } catch {
    return false;
  }
})();
var VERIFIED_OWN_PID_CAP = 512;
var verifiedOwnPids = new BoundedFifoMap(VERIFIED_OWN_PID_CAP);
var HELD_OWN_PID_SWEEP_AT = 256;
function heldChildren() {
  const state2 = lifetimeState();
  state2.held ??= new BoundedFifoMap(HELD_OWN_PID_SWEEP_AT);
  return state2.held;
}
function groupReleases() {
  const state2 = lifetimeState();
  state2.onGroupGone ??= /* @__PURE__ */ new WeakMap();
  return state2.onGroupGone;
}
function evictedGroups() {
  const state2 = lifetimeState();
  state2.evicted ??= /* @__PURE__ */ new Set();
  return state2.evicted;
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
    status = fs10.readFileSync(`/proc/${pid}/status`, "utf8");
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
    return path10.win32.normalize(value);
  return path10.win32.normalize(path10.win32.resolve(`${drive}:\\`, value));
}
function getValidatedPerDriveCwd(env, drive) {
  const value = getWindowsEnvironmentValue(env, `=${drive}:`);
  if (value === void 0 || !isDriveAbsolute(value, drive))
    return void 0;
  return path10.win32.normalize(value);
}
function resolveEffectiveWindowsCwd(cwd, env) {
  if (cwd === void 0) {
    return path10.win32.normalize(process.cwd());
  }
  const requestedDrive = driveLetter(cwd);
  if (requestedDrive !== void 0 && !isDriveAbsoluteAnyDrive(cwd)) {
    const base = getValidatedPerDriveCwd(env, requestedDrive);
    return base === void 0 ? void 0 : path10.win32.normalize(path10.win32.resolve(base, cwd));
  }
  if (isFullyQualifiedWindowsPath(cwd))
    return path10.win32.normalize(cwd);
  if (isRootedWindowsPath(cwd)) {
    return resolveRootedWindowsPath(cwd, process.cwd());
  }
  return path10.win32.normalize(path10.win32.resolve(process.cwd(), cwd));
}
function resolveDriveRelativeWindowsPath(value, effectiveCwd, env) {
  const drive = driveLetter(value);
  if (drive === void 0)
    return void 0;
  const cwdDrive = effectiveCwd === void 0 ? void 0 : driveLetter(effectiveCwd);
  const base = cwdDrive?.toUpperCase() === drive ? effectiveCwd : getValidatedPerDriveCwd(env, drive);
  if (base === void 0)
    return void 0;
  return path10.win32.normalize(path10.win32.resolve(base, value));
}
function resolveWindowsPathEntry(entry, effectiveCwd, env) {
  if (driveLetter(entry) !== void 0 && !isDriveAbsoluteAnyDrive(entry)) {
    return resolveDriveRelativeWindowsPath(entry, effectiveCwd, env);
  }
  if (isFullyQualifiedWindowsPath(entry))
    return path10.win32.normalize(entry);
  if (isRootedWindowsPath(entry)) {
    return effectiveCwd === void 0 ? void 0 : resolveRootedWindowsPath(entry, effectiveCwd);
  }
  if (effectiveCwd === void 0)
    return void 0;
  return path10.win32.normalize(path10.win32.resolve(effectiveCwd, entry));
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
    return fs10.statSync(candidate).isFile();
  } catch {
    return false;
  }
}
function resolveWindowsCommandUncached(command, effectiveCwd, env) {
  const pathExts = getPathExts(env);
  const existingExt = path10.win32.extname(command).toLowerCase();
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
      base = path10.win32.normalize(command);
    } else if (hasDrivePrefix) {
      base = resolveDriveRelativeWindowsPath(command, effectiveCwd, env);
    } else if (isRootedWindowsPath(command)) {
      base = effectiveCwd === void 0 ? void 0 : resolveRootedWindowsPath(command, effectiveCwd);
    } else if (effectiveCwd !== void 0) {
      base = path10.win32.normalize(path10.win32.resolve(effectiveCwd, command));
    }
    return base === void 0 ? null : tryBase(base);
  }
  const pathValue = getWindowsEnvironmentValue(env, "PATH") ?? "";
  const pathDirs = pathValue.split(path10.win32.delimiter);
  for (const dir of pathDirs) {
    if (!dir)
      continue;
    const resolvedDir = resolveWindowsPathEntry(dir, effectiveCwd, env);
    if (resolvedDir === void 0)
      continue;
    const found = tryBase(path10.win32.join(resolvedDir, command));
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
  return path10.isAbsolute(entry) ? entry : `${cwd}${path10.sep}${entry}`;
}
function trustScopedSearchPath(pathValue, cwd = process.cwd(), env = process.env, rootEntry) {
  if (pathValue === void 0)
    return void 0;
  const trust = getProjectTrustState();
  if (trust === "trusted" && rootEntry === void 0)
    return pathValue;
  const owned = trust === "trusted" ? () => false : sessionRepositoryJudge();
  const kept = [];
  for (const entry of pathValue.split(path10.delimiter)) {
    const dir = searchPathEntryDir(entry, cwd, env);
    const bySession = dir !== void 0 && owned(dir);
    const byRoot = !bySession && rootEntry?.(entry) === true;
    if (!bySession && !byRoot) {
      kept.push(entry);
      continue;
    }
    const real = realpathOrResolve(dir ?? path10.resolve(cwd, entry));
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
  return kept.length > 0 ? kept.join(path10.delimiter) : void 0;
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
  for (const entry of pathValue.split(path10.delimiter)) {
    const dir = posixSearchPathEntryDir(entry, cwd);
    const candidate = `${dir}${path10.sep}${command}`;
    try {
      if (!fs10.statSync(candidate).isFile())
        continue;
      fs10.accessSync(candidate, fs10.constants.X_OK);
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
    const named = path10.resolve(options?.cwd ?? process.cwd(), command);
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
  if (cooldown && result.failure === "timeout" && ownBudget && timeout > 0 && cooldown.onTimeout?.() !== false) {
    noteSpawnTimeout({
      tool: cooldown.tool,
      command,
      subject: cooldown.subject,
      phase: cooldown.phase,
      by: cooldown,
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
function safeSpawn(command, args, options) {
  const admission = admitSpawn(command, args, options, getSpawnEnvironment(command, options?.env, options?.stripNpmConfig));
  if (!admission.admitted)
    return trustRefusalResult(command, admission);
  const childArgs = admission.args ?? args;
  const owner = process.platform === "win32" ? void 0 : ownOwnerTag();
  const ownerTag = owner === void 0 ? void 0 : formatOwnerTag(owner);
  const spawnEnv = withOwnerTag(admission.env, ownerTag);
  if (process.platform === "win32") {
    const spawnCwd = resolveEffectiveWindowsCwd(options?.cwd, spawnEnv) ?? options?.cwd;
    const resolved = resolveWindowsCommand(command, options?.cwd, spawnEnv);
    if (!resolved) {
      const error = synthesizeEnoentError(command);
      return {
        stdout: "",
        stderr: "",
        status: null,
        error,
        failure: "spawn",
        spawnFailure: classifySpawnFailureSync(error, {
          command,
          cwd: options?.cwd
        })
      };
    }
    let spawnCmd;
    let spawnArgs;
    let windowsVerbatimArguments = false;
    if (resolved.ext === ".cmd" || resolved.ext === ".bat") {
      const unsafeValue = findCmdUnsafeValue(resolved.resolvedPath, childArgs);
      if (unsafeValue !== void 0) {
        const error = new Error(`Refusing to spawn "${resolved.resolvedPath}" via cmd.exe: ${JSON.stringify(unsafeValue)} contains a character (", %, !, or CR/LF) that cannot be safely escaped on a cmd.exe /c command line (CWE-78, #817). Rename/quote the value or invoke the tool without going through cmd.exe.`);
        return {
          stdout: "",
          stderr: "",
          status: null,
          error,
          failure: "spawn",
          spawnFailure: classifySpawnFailureSync(error, {
            command,
            cwd: options?.cwd
          })
        };
      }
      spawnCmd = windowsExe("cmd.exe");
      spawnArgs = [
        "/d",
        "/s",
        "/c",
        buildWindowsShellCommand(resolved.resolvedPath, childArgs)
      ];
      windowsVerbatimArguments = true;
    } else {
      ensureUtf8ConsoleCodePageOnce();
      spawnCmd = resolved.resolvedPath;
      spawnArgs = childArgs;
    }
    const result2 = spawnSync(spawnCmd, spawnArgs, {
      ...options,
      cwd: spawnCwd,
      env: spawnEnv,
      encoding: "utf-8",
      shell: false,
      windowsHide: true,
      windowsVerbatimArguments
    });
    const spawnFailure2 = result2.error ? classifySpawnFailureSync(result2.error, { command, cwd: options?.cwd }) : void 0;
    return {
      stdout: result2.stdout?.toString() || "",
      stderr: result2.stderr?.toString() || "",
      status: result2.status,
      error: result2.error,
      ...spawnFailure2 ? { failure: "spawn", spawnFailure: spawnFailure2 } : {}
    };
  }
  const result = spawnSync(command, childArgs, {
    ...options,
    // Explicit override, not just the spread above: `options.env` alone
    // would otherwise reach the child as a full replacement (no
    // process.env merge, no PATH) instead of the merged environment the
    // resolver/Windows branch above both use (#1201) — the module's
    // "resolver and child receive the same merged environment" invariant
    // must hold on every platform, not just Windows.
    env: spawnEnv,
    encoding: "utf-8",
    shell: false,
    windowsHide: true
  });
  noteUntaggedChild(result.pid, ownerTag);
  const spawnFailure = result.error ? classifySpawnFailureSync(result.error, { command, cwd: options?.cwd }) : void 0;
  return {
    stdout: result.stdout?.toString() || "",
    stderr: result.stderr?.toString() || "",
    status: result.status,
    error: result.error,
    ...spawnFailure ? { failure: "spawn", spawnFailure } : {}
  };
}

// dist/clients/generated-artifacts.js
import * as fs12 from "node:fs";
import * as path12 from "node:path";

// dist/clients/git-check-attr.js
import * as fs11 from "node:fs";
import * as path11 from "node:path";
function checkAttrZArgs(attribute) {
  return ["check-attr", "-z", "--stdin", attribute];
}
function parseCheckAttrZ(stdout) {
  const fields = stdout.split("\0");
  const rows = [];
  for (let at = 0; at + 2 < fields.length; at += 3) {
    const path15 = fields[at];
    const attribute = fields[at + 1];
    const value = fields[at + 2];
    if (path15 === void 0 || attribute === void 0 || value === void 0)
      break;
    rows.push({ path: path15, attribute, value });
  }
  return rows;
}
var GIT_ATTRIBUTE_TIMEOUT_MS = 5e3;
var GIT_ATTRIBUTE_PATHS_PER_CALL = 4096;
var GIT_ATTRIBUTE_MIN_MAX_BUFFER = 1024 * 1024;
var GIT_ATTRIBUTE_OUTPUT_BYTES_PER_PATH = 512;
var GIT_ATTRIBUTE_FILE_MAX_BYTES = 1024 * 1024;
var GIT_ATTRIBUTE_TEXT_CACHE_FILES = 512;
var GIT_ATTRIBUTE_ANSWER_CACHE_PATHS = 8192;
var GIT_ATTRIBUTE_RETRY_CACHE_REPOS = 64;
var GIT_ATTRIBUTE_RETRY_BASE_MS = 1e3;
var GIT_ATTRIBUTE_RETRY_MAX_MS = 3e4;
var GIT_ATTRIBUTE_NAME = "linguist-generated";
function createGitAttributeWalkMemo() {
  return { folders: /* @__PURE__ */ new Map(), prefilter: /* @__PURE__ */ new Map() };
}
var gitAttributeFiles = new BoundedLruCache(GIT_ATTRIBUTE_TEXT_CACHE_FILES);
var gitAttributeAnswers = new BoundedLruCache(GIT_ATTRIBUTE_ANSWER_CACHE_PATHS);
var gitAttributeRetries = new BoundedLruCache(GIT_ATTRIBUTE_RETRY_CACHE_REPOS);
var gitAttributeNoRepoRecorded = new BoundedSet(4);
function recordGitAttributeUnavailable(reason) {
  recordDegradationOnce({
    kind: "git-attributes-unavailable",
    subject: "git check-attr",
    reason
  });
}
function recordNoRepositoryForAttributes(reason) {
  if (gitAttributeNoRepoRecorded.has(reason))
    return;
  gitAttributeNoRepoRecorded.add(reason);
  logLatency({
    type: "phase",
    phase: "git_attributes_unavailable",
    filePath: "",
    durationMs: 0,
    metadata: { reason }
  });
}
function statSnapshot(filePath) {
  try {
    const st = fs11.statSync(filePath);
    return {
      key: `${st.dev}:${st.ino}:${st.size}:${st.mtimeMs}:${st.ctimeMs}`,
      mtimeMs: st.mtimeMs
    };
  } catch (error) {
    const code = error.code ?? "unknown";
    return { key: `err:${code}` };
  }
}
function readGitAttributeFile(filePath) {
  const stat = statSnapshot(filePath);
  const statKey = stat.key;
  const cached = gitAttributeFiles.get(filePath);
  if (cached && cached.key === statKey)
    return cached;
  if (statKey.startsWith("err:")) {
    const missing = statKey === "err:ENOENT" || statKey === "err:ENOTDIR";
    const fileState2 = {
      key: statKey,
      stamp: statKey,
      text: void 0,
      unreadable: !missing
    };
    gitAttributeFiles.set(filePath, fileState2);
    return fileState2;
  }
  const read = readBoundedFile(filePath, {
    maxBytes: GIT_ATTRIBUTE_FILE_MAX_BYTES,
    ownRecord: true
  });
  if (read.kind !== "ok") {
    const fileState2 = {
      key: statKey,
      stamp: statKey,
      text: void 0,
      unreadable: read.kind !== "missing"
    };
    gitAttributeFiles.set(filePath, fileState2);
    return fileState2;
  }
  const contentStamp = stampContentBytes(read.bytes, stat.mtimeMs ?? 0);
  const fileState = {
    key: statKey,
    stamp: `${statKey}:${contentStamp.size}:${contentStamp.sha256 ?? ""}`,
    contentStamp,
    text: read.text,
    unreadable: false
  };
  gitAttributeFiles.set(filePath, fileState);
  return fileState;
}
function gitPathFromAbsolute(top, absFile) {
  if (!isUnderDir(absFile, top) || absFile === top)
    return void 0;
  return path11.relative(top, absFile).split(path11.sep).join("/");
}
function applicableAttributePathsForDir(top, commonDir, dir) {
  if (dir !== top && !isUnderDir(dir, top))
    return void 0;
  const paths = [path11.join(top, ".gitattributes")];
  if (dir !== top) {
    let current = top;
    for (const segment of path11.relative(top, dir).split(path11.sep)) {
      if (!segment)
        continue;
      current = path11.join(current, segment);
      paths.push(path11.join(current, ".gitattributes"));
    }
  }
  paths.push(path11.join(commonDir, "info", "attributes"));
  return paths;
}
function gitCheckoutForAttributesDir(dir) {
  const checkout = resolveGitCheckout(dir);
  if (checkout === null || !fs11.existsSync(path11.join(checkout.commonDir, "config")))
    return null;
  return { top: checkout.root, commonDir: checkout.commonDir };
}
function gitDirectoryMarkerIsFile(dir) {
  try {
    return fs11.lstatSync(path11.join(dir, ".git")).isFile();
  } catch {
    return false;
  }
}
function directoryAttributeReads(dir) {
  const reads = [readGitAttributeFile(path11.join(dir, ".gitattributes"))];
  reads.push(readGitAttributeFile(path11.join(dir, ".git", "info", "attributes")));
  if (gitDirectoryMarkerIsFile(dir)) {
    const checkout = gitCheckoutForAttributesDir(dir);
    if (checkout)
      reads.push(readGitAttributeFile(path11.join(checkout.commonDir, "info", "attributes")));
  }
  return reads;
}
function folderMayAskAttribute(dir, memo) {
  const cached = memo?.prefilter.get(dir);
  if (cached !== void 0)
    return cached;
  let may = directoryAttributeReads(dir).some((state2) => state2.unreadable || state2.text?.includes(GIT_ATTRIBUTE_NAME) === true);
  if (!may) {
    const parent = path11.dirname(dir);
    if (parent !== dir)
      may = folderMayAskAttribute(parent, memo);
  }
  memo?.prefilter.set(dir, may);
  return may;
}
function folderAttributeContext(rawDir, memo) {
  const cached = memo?.folders.get(rawDir);
  if (cached)
    return cached;
  const resolvedDir = realpathOrResolve(rawDir);
  const prefilter = folderMayAskAttribute(resolvedDir, memo);
  let context = {
    resolvedDir,
    prefilter,
    checkout: null,
    mayNameAttribute: false,
    stamps: ""
  };
  if (prefilter) {
    const checkout = gitCheckoutForAttributesDir(resolvedDir);
    if (checkout !== null) {
      const attributePaths = applicableAttributePathsForDir(checkout.top, checkout.commonDir, resolvedDir);
      const reads = (attributePaths ?? []).map((attributePath) => ({
        path: attributePath,
        fileState: readGitAttributeFile(attributePath)
      }));
      const mayNameAttribute = reads.some(({ fileState }) => fileState.unreadable || fileState.text?.includes(GIT_ATTRIBUTE_NAME) === true);
      const stamps = reads.map(({ path: file, fileState }) => `${file}:${fileState.stamp}`).join("|");
      context = {
        resolvedDir,
        prefilter,
        checkout,
        mayNameAttribute,
        stamps
      };
    }
  }
  memo?.folders.set(rawDir, context);
  return context;
}
function retryPauseActive(top) {
  const retry = gitAttributeRetries.get(top);
  return retry !== void 0 && Date.now() < retry.retryAt;
}
function noteGitAttributeFailure(top) {
  const prior = gitAttributeRetries.get(top);
  const failures = (prior?.failures ?? 0) + 1;
  const delay = Math.min(GIT_ATTRIBUTE_RETRY_BASE_MS * 2 ** Math.min(failures - 1, 5), GIT_ATTRIBUTE_RETRY_MAX_MS);
  gitAttributeRetries.set(top, {
    failures,
    retryAt: Date.now() + delay
  });
}
function runGitAttributeRead(args, cwd, input, maxBuffer) {
  const result = safeSpawn("git", [...args], {
    cwd,
    timeout: GIT_ATTRIBUTE_TIMEOUT_MS,
    resourceLabel: "generated-attributes",
    env: { GIT_TERMINAL_PROMPT: "0", LC_ALL: "C" },
    ...input === void 0 ? {} : { input },
    ...maxBuffer === void 0 ? {} : { maxBuffer }
  });
  if (!result) {
    recordGitAttributeUnavailable("git check-attr returned no process result");
    return void 0;
  }
  const outcome = classifyRunOutcome({ result, output: result.stdout });
  if (outcome.kind === "ran")
    return result.stdout;
  const detail = outcome.firstOutputLine || outcome.signal || `exit ${String(outcome.status)}`;
  recordGitAttributeUnavailable(`git check-attr failed (${detail})`);
  return void 0;
}
function probeGitAttribute(filePath, memo, folderPath) {
  if (isWindowsPath(filePath) && process.platform !== "win32" || !path11.isAbsolute(filePath) && !fs11.existsSync(filePath)) {
    return { kind: "resolved" };
  }
  const resolvedPath = path11.isAbsolute(filePath) ? filePath : path11.resolve(filePath);
  const context = folderAttributeContext(folderPath ?? path11.dirname(resolvedPath), memo);
  if (!context.prefilter)
    return { kind: "resolved" };
  if (context.checkout === null) {
    recordNoRepositoryForAttributes("no git repository contains the path");
    return { kind: "resolved" };
  }
  if (!context.mayNameAttribute)
    return { kind: "resolved" };
  const absFile = path11.join(context.resolvedDir, path11.basename(resolvedPath));
  const queryPath = gitPathFromAbsolute(context.checkout.top, absFile);
  if (queryPath === void 0)
    return { kind: "resolved" };
  return {
    kind: "pending",
    token: {
      kind: "pending-git-attribute",
      filePath,
      top: context.checkout.top,
      queryPath,
      answerKey: `${context.checkout.top}\0${queryPath}\0${context.stamps}`
    }
  };
}
function resolvePendingGitAttributes(tokens) {
  const answers = /* @__PURE__ */ new Map();
  const groups = /* @__PURE__ */ new Map();
  for (const token of tokens) {
    const cached = gitAttributeAnswers.get(token.answerKey);
    if (cached !== void 0) {
      answers.set(token.answerKey, cached);
      continue;
    }
    let repo = groups.get(token.top);
    if (!repo) {
      repo = /* @__PURE__ */ new Map();
      groups.set(token.top, repo);
    }
    const bucket = repo.get(token.queryPath);
    if (bucket)
      bucket.push(token);
    else
      repo.set(token.queryPath, [token]);
  }
  for (const [top, byPath] of groups) {
    if (retryPauseActive(top))
      continue;
    const paths = [...byPath.keys()];
    const attrArgs = checkAttrZArgs(GIT_ATTRIBUTE_NAME);
    let failed = false;
    for (let at = 0; at < paths.length; at += GIT_ATTRIBUTE_PATHS_PER_CALL) {
      const batch = paths.slice(at, at + GIT_ATTRIBUTE_PATHS_PER_CALL);
      const joined = batch.join("\0");
      const maxBuffer = Math.max(GIT_ATTRIBUTE_MIN_MAX_BUFFER, Buffer.byteLength(joined, "utf8") + GIT_ATTRIBUTE_OUTPUT_BYTES_PER_PATH * batch.length);
      const output = runGitAttributeRead(attrArgs, top, `${joined}\0`, maxBuffer);
      if (output === void 0) {
        noteGitAttributeFailure(top);
        failed = true;
        break;
      }
      const values = /* @__PURE__ */ new Map();
      for (const row of parseCheckAttrZ(output)) {
        if (row.attribute === GIT_ATTRIBUTE_NAME)
          values.set(row.path, row.value);
      }
      if (batch.some((queryPath) => !values.has(queryPath))) {
        recordGitAttributeUnavailable("git check-attr returned no row for a queried path");
        noteGitAttributeFailure(top);
        failed = true;
        break;
      }
      for (const queryPath of batch) {
        const value = values.get(queryPath);
        if (value === void 0)
          continue;
        for (const token of byPath.get(queryPath) ?? []) {
          answers.set(token.answerKey, value);
          gitAttributeAnswers.set(token.answerKey, value);
        }
      }
    }
    if (!failed)
      gitAttributeRetries.delete(top);
  }
  return answers;
}
function attributeForPendingProbe(probe, answers) {
  return answers === void 0 ? gitAttributeAnswers.get(probe.answerKey) : answers.get(probe.answerKey);
}

// dist/clients/generated-artifacts.js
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
  "aube-lock.yaml",
  "yarn.lock",
  "bun.lock",
  "bun.lockb",
  "deno.lock",
  "cargo.lock",
  "composer.lock",
  "gemfile.lock",
  "poetry.lock",
  "pdm.lock",
  "uv.lock",
  "pipfile.lock",
  "mix.lock",
  "pubspec.lock",
  "package.resolved",
  "podfile.lock",
  "cartfile.resolved",
  "gradle.lockfile",
  "renv.lock",
  "conda-lock.yml",
  "stack.yaml.lock",
  "flake.lock",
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
  return path12.normalize(filePath).split(/[\\/]+/).filter(Boolean);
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
function probeGeneratedOrArtifactDetailed(filePath, options = {}, memo, folderPath) {
  if (hasStrongGeneratedArtifactPath(filePath)) {
    return {
      classification: { verdict: "generated", evidence: "strong" }
    };
  }
  if (options.includeDeclarations && isDeclarationFile(filePath)) {
    return {
      classification: { verdict: "generated", evidence: "strong" }
    };
  }
  const probe = probeGitAttribute(filePath, memo, folderPath);
  if (probe.kind === "pending")
    return { pending: probe.token };
  return {
    classification: classifyWithAttribute(filePath, options, probe.value)
  };
}
function sourceGeneratedOptions(options) {
  return {
    readContentHeader: options?.inspectGeneratedHeaders !== false,
    includeDeclarations: options?.includeDeclarationFiles !== true
  };
}
function probeSourceGeneratedArtifact(filePath, options, memo, folderPath) {
  if (options?.includeGenerated === true) {
    return {
      classification: options.includeDeclarationFiles !== true && isDeclarationFile(filePath) ? { verdict: "generated", evidence: "strong" } : { verdict: "clean" }
    };
  }
  return probeGeneratedOrArtifactDetailed(filePath, sourceGeneratedOptions(options), memo, folderPath);
}
var SourceAttributeBatch = class {
  memo = createGitAttributeWalkMemo();
  entries = [];
  attributeGeneratedFiles = [];
  attributeOverflow = false;
  get pendingCount() {
    return this.entries.length;
  }
  push(filePath, probe, options) {
    this.entries.push({ kind: "pending", filePath, probe, options });
  }
  pushResolved(filePath) {
    this.entries.push({ kind: "resolved", filePath });
  }
  recordAttributeGenerated(filePath, maxFiles) {
    if (this.attributeGeneratedFiles.length < maxFiles)
      this.attributeGeneratedFiles.push(filePath);
    else
      this.attributeOverflow = true;
  }
  /** Resolve buffered probes in order, then report each classification to the host. */
  flush(host2) {
    if (this.entries.length === 0)
      return 0;
    const entries = this.entries.splice(0);
    const answers = resolvePendingAttributes(entries.flatMap((entry) => entry.kind === "pending" ? [entry.probe] : []));
    let added = 0;
    for (const entry of entries) {
      if (entry.kind === "resolved") {
        host2.pushKept(entry.filePath);
        added += 1;
        continue;
      }
      const classification = classificationForAttributeProbe(entry.probe, sourceGeneratedOptions(entry.options), answers);
      if (classification.verdict === "generated") {
        host2.counters.generatedOrArtifactSkips += 1;
        if (classification.evidence === "name-only")
          host2.counters.generatedNameOnlySkips += 1;
        if (classification.evidence === "attribute")
          this.recordAttributeGenerated(entry.filePath, host2.maxFiles);
        continue;
      }
      if (classification.verdict === "override")
        host2.counters.generatedNameOverrides += 1;
      if (host2.includeFile?.(entry.filePath) === false)
        continue;
      host2.pushKept(entry.filePath);
      added += 1;
    }
    return added;
  }
  attributeResult(keptCount, maxFiles) {
    const remaining = Math.max(0, maxFiles - keptCount);
    const truncated = this.attributeOverflow || this.attributeGeneratedFiles.length > remaining;
    return {
      attributeGeneratedFiles: this.attributeGeneratedFiles.slice(0, remaining),
      attributeGeneratedFilesTruncated: truncated
    };
  }
};
function classifyWithAttribute(filePath, options, attribute) {
  if (attribute === "set" || attribute === "true") {
    return { verdict: "generated", evidence: "attribute" };
  }
  const attributeDeniesGeneration = attribute === "unset" || attribute === "false";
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
  if (attributeDeniesGeneration) {
    return weakNameMatch ? { verdict: "override" } : { verdict: "clean" };
  }
  return weakNameMatch ? { verdict: "generated", evidence: "name-only" } : { verdict: "clean" };
}
function resolvePendingAttributes(tokens) {
  return resolvePendingGitAttributes(tokens);
}
function classificationForAttributeProbe(probe, options = {}, answers) {
  return classifyWithAttribute(probe.filePath, options, attributeForPendingProbe(probe, answers));
}
function readFileHeader(filePath, maxBytes = DEFAULT_HEADER_BYTES) {
  let fd;
  try {
    fd = fs12.openSync(filePath, "r");
    const buffer = Buffer.alloc(Math.max(0, maxBytes));
    const bytesRead = fs12.readSync(fd, buffer, 0, buffer.length, 0);
    return buffer.toString("utf8", 0, bytesRead);
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0) {
      try {
        fs12.closeSync(fd);
      } catch {
      }
    }
  }
}
function analyzeFileHeader(filePath, maxBytes) {
  let key;
  try {
    const st = fs12.statSync(filePath);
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
function classifyGeneratedOrArtifactDetailed(filePath, options = {}, memo) {
  const probe = probeGeneratedOrArtifactDetailed(filePath, options, memo);
  if ("classification" in probe)
    return probe.classification;
  const answers = resolvePendingAttributes([probe.pending]);
  return classificationForAttributeProbe(probe.pending, options, answers);
}
function classifyGeneratedOrArtifact(filePath, options = {}, memo) {
  return classifyGeneratedOrArtifactDetailed(filePath, options, memo).verdict;
}
function isGeneratedOrArtifact(filePath, options = {}, memo) {
  return classifyGeneratedOrArtifact(filePath, options, memo) === "generated";
}

// dist/clients/file-role.js
import { dirname as dirname5, win32 as win322 } from "node:path";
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
function fileRoleShape(filePath) {
  const windowsShaped = isWindowsPath(filePath);
  const rawBase = basenameForShape(filePath);
  return {
    rawBase,
    base: rawBase.toLowerCase(),
    dir: toPosix(windowsShaped ? win322.dirname(filePath) : dirname5(filePath)).toLowerCase()
  };
}
function shapeIsTest(shape) {
  return testFileNameMatches(shape.rawBase, shape.base) || /(^|[\\/])__tests__([\\/]|$)/.test(shape.dir) || shape.dir.includes("/test/") || shape.dir.includes("/tests/") || shape.dir.includes("/spec/") || shape.dir.includes("/specs/") || /[/_-]tests?\/?$/.test(shape.dir) || /[/_-]specs?\/?$/.test(shape.dir);
}
function isTestRolePath(filePath) {
  return shapeIsTest(fileRoleShape(filePath));
}
function testGateRole(filePath) {
  return shapeIsTest(fileRoleShape(filePath)) ? "test" : "source";
}
function nonGeneratedRole(shape, content) {
  const { base, dir } = shape;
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
function detectFileRole(filePath, content, memo) {
  const shape = fileRoleShape(filePath);
  if (shapeIsTest(shape))
    return "test";
  if (isGeneratedOrArtifact(filePath, { content, includeDeclarations: false }, memo)) {
    return "generated";
  }
  return nonGeneratedRole(shape, content);
}
function detectFileRolesBatch(filePaths) {
  const memo = createGitAttributeWalkMemo();
  const options = { includeDeclarations: false };
  const pending = [];
  const entries = filePaths.map((filePath) => {
    const shape = fileRoleShape(filePath);
    if (shapeIsTest(shape)) {
      return { kind: "role", role: "test" };
    }
    const probe = probeGeneratedOrArtifactDetailed(filePath, options, memo);
    if ("classification" in probe) {
      return {
        kind: "role",
        role: probe.classification.verdict === "generated" ? "generated" : nonGeneratedRole(shape)
      };
    }
    pending.push(probe.pending);
    return { kind: "pending", probe: probe.pending, shape };
  });
  const answers = pending.length > 0 ? resolvePendingAttributes(pending) : /* @__PURE__ */ new Map();
  return entries.map((entry) => {
    if (entry.kind === "role")
      return entry.role;
    const classification = classificationForAttributeProbe(entry.probe, options, answers);
    return classification.verdict === "generated" ? "generated" : nonGeneratedRole(entry.shape);
  });
}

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
var DEPRECATION_NOUN_BY_CODE = new Map([
  ...DEPRECATED_CONFIG_SURFACES.map((row) => [
    row.code,
    row.kind === "file" ? "location" : "key"
  ]),
  // #5905: a retired key is accepted like a deprecated one, and the file
  // around it is valid. Only its reason says that nothing reads it.
  ["PILENS_CFG_0011", "key"]
]);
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
  const bounded2 = printable.length > MAX_RECORD_KEY_LENGTH ? `${printable.slice(0, MAX_RECORD_KEY_LENGTH)}...` : printable;
  return redactSecrets(bounded2);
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
  const path15 = resolveFlagConfigPath(config, configKey);
  if (!path15)
    return void 0;
  const leaf = path15.segments[path15.segments.length - 1];
  const value = path15.source[leaf];
  return typeof value === "boolean" ? value : void 0;
}
function flagValueFromConfig(spec, configValue) {
  return spec.negated ? !configValue : configValue;
}
function assignFlagConfigSection(raw, out, configKey, warnInvalid) {
  const path15 = resolveFlagConfigPath(raw, configKey, warnInvalid);
  if (!path15)
    return;
  let target = out;
  for (const segment of path15.segments.slice(0, -1)) {
    target[segment] ??= {};
    target = target[segment];
  }
  const leaf = path15.segments[path15.segments.length - 1];
  if (leaf in path15.source && typeof path15.source[leaf] !== "boolean") {
    warnInvalid(`${configKey} must be a boolean`, "PILENS_CFG_0005");
    target[leaf] = void 0;
    return;
  }
  target[leaf] = path15.source[leaf];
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
function resolveLensToolName(name, host2 = "pi") {
  const entry = TOOL_REGISTRY.find((tool) => tool.name === name || tool.piName === name || tool.mcpName === name);
  if (!entry)
    return name;
  if (host2 === "mcp")
    return entry.mcpName;
  return entry.piName;
}
function translateGuidanceToolNames(content, host2) {
  if (host2 === "pi")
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
import * as fs13 from "node:fs";
import { promises as fsPromises2 } from "node:fs";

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
function parseBoundedRead(read, file, parse) {
  if (read.kind === "ok")
    return parseProjectJsonBytes(read.bytes, file, parse);
  if (read.kind === "missing")
    return { kind: "missing" };
  return { kind: "error", error: read.error };
}
function readProjectJson(file, parse) {
  return parseBoundedRead(readBoundedFile(file), file, parse);
}
async function readProjectJsonAsync(file, parse) {
  return parseBoundedRead(await readBoundedFileAsync(file), file, parse);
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
  return errorClassName(cause);
}
function readOwnJson(file, validate2, consequence) {
  const read = readOwnJsonUnrecorded(file, validate2);
  if (read.kind !== "ok" && read.kind !== "missing") {
    recordOwnJsonFault(file, read.kind, read.cause, consequence);
  }
  return read;
}
function readOwnJsonUnrecorded(file, validate2) {
  return classifyOwnJson(readOwnJsonFile(file), validate2);
}
function readOwnJsonFile(file) {
  let bytes;
  try {
    bytes = fs13.readFileSync(file);
  } catch (error) {
    const code = error?.code;
    return {
      read: code === "ENOENT" || code === "ENOTDIR" ? { kind: "missing" } : { kind: "error", error }
    };
  }
  return parseProjectJsonBytesWithText(bytes, file, (text) => JSON.parse(text));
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
    const parsed = JSON.parse(decodeJsonText(fs13.readFileSync(file), file));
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
    const raw = decodeJsonText(await fsPromises2.readFile(file), file);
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
import { createHash } from "node:crypto";
import * as os3 from "node:os";
import * as path13 from "node:path";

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
  const groups = /* @__PURE__ */ new Map();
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
      const group = groups.get(identity);
      if (group) {
        group.push(memberContribution);
        continue;
      }
      order.push(identity);
      groups.set(identity, [memberContribution]);
    }
  }
  const out = [];
  const pushMerged = (group) => {
    const merged = mergeNode(group, items, `${key}/${out.length}`, context, depth + 1);
    if (merged !== void 0)
      out.push(merged);
  };
  for (const identity of order)
    pushMerged(groups.get(identity) ?? []);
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
function pointerOf(path15) {
  return path15.length === 0 ? "" : `/${path15.join("/")}`;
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
  const read = readBoundedFile(file, {
    maxBytes: MAX_CONFIG_BYTES,
    ownRecord: true
  });
  if (read.kind === "ok")
    return read.bytes;
  const { error } = read;
  if (error instanceof Error && "code" in error && error.code === "ENOENT") {
    return { status: "missing" };
  }
  return { status: "error", error };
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
  const pathApi = isWindowsPath(root) || isWindowsPath(document.file) ? path13.win32 : path13.posix;
  let dir = document.file;
  for (const _segment of document.location.relativePath.split("/")) {
    dir = pathApi.dirname(dir);
  }
  if (pathsEqual(dir, root))
    return root;
  if (isUnderDir(dir, root)) {
    return (isWindowsPath(root) || isWindowsPath(document.file) ? path13.win32 : path13).resolve(root, toProjectRelativePath(dir, root));
  }
  const above = pathApi.resolve(root, pathApi.relative(normalizeFilePath(root), dir));
  return pathsEqual(above, dir) ? above : root;
}
function canonicalGlobalFile(options) {
  if (options.globalConfigPath !== void 0)
    return options.globalConfigPath;
  return options.globalDir === void 0 ? void 0 : path13.join(options.globalDir, CANONICAL_GLOBAL_CONFIG_FILE);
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
    sha256: createHash("sha256").update(raw).digest("hex"),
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
    const file = path13.join(dir, location.relativePath);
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
      const file = location.relativePath === CANONICAL_GLOBAL_CONFIG_FILE ? globalConfigPath : globalDir === void 0 ? void 0 : path13.join(globalDir, location.relativePath);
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
    const dirs = configSearchDirs(options.cwd, options.homeDir ?? os3.homedir(), options.stopAtGitRoot === true).reverse();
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
  const hash = createHash("sha256");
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
        ...deprecationRecords(documents, options.homeDir ?? os3.homedir(), canonicalGlobalFile(options))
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
function resolveOnePiLensConfigDocument(document, homeDir = os3.homedir()) {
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
  const base = path13.basename(file);
  return PROJECT_CONFIG_LOCATIONS.find((candidate) => path13.posix.basename(candidate.relativePath) === base) ?? PROJECT_CONFIG_LOCATIONS[PROJECT_CONFIG_LOCATIONS.length - 1];
}
var WINDOW_BY_SURFACE = new Map(DEPRECATED_CONFIG_SURFACES.map((row) => [row.surface, row]));
function windowSuffix(surface) {
  const row = surface === void 0 ? void 0 : WINDOW_BY_SURFACE.get(surface);
  return row ? ` (deprecated since ${row.deprecatedSince}; read for the last time before ${row.removeNotBefore})` : "";
}
function canonicalDestination(document, homeDir, globalFile) {
  if (document.tier === "global") {
    return homeRelativePath(globalFile ?? path13.join(path13.dirname(document.file), CANONICAL_GLOBAL_CONFIG_FILE), homeDir);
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
import * as fs14 from "node:fs";
import * as os4 from "node:os";
import * as path14 from "node:path";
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
      config: loadLayeredProjectConfig(entry, path14.resolve(startDir), report),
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
function findNestedProjectMutationValue(spec, editedFilePath, projectRoot, homeDir = os4.homedir()) {
  const root = realpathOrResolve(projectRoot);
  const start = path14.dirname(realpathOrResolve(editedFilePath));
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
  if (path14.basename(info.path) !== CANONICAL_PROJECT_CONFIG_FILE && holdsCanonicalProjectConfig(dir)) {
    return EMPTY_PROJECT_CONFIG;
  }
  return loadCachedConfigFile(info);
}
function discoveryEntryFor(startDir) {
  const cacheKey = path14.resolve(startDir);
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
    return fs14.statSync(filePath);
  } catch {
    return void 0;
  }
}
function safeDirMtimeMs(dir) {
  try {
    return fs14.statSync(dir).mtimeMs;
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
    const canonicalCandidate = path14.join(dir, CANONICAL_PROJECT_CONFIG_FILE);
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
        const candidate = path14.join(dir, name);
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
      const file = path14.join(dir, location.relativePath);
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
  const home = os4.homedir();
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
    const outerIndex = dirMtimes.findIndex((entry) => entry.dir === path14.dirname(outermost.path));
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
  const globalConfigLabel = homeRelativePath(getPiLensGlobalConfigPath(), os4.homedir());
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
  spawnAbortScope,
  spawnCooldownScope,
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
  compareOrdinal,
  escapeRegExp,
  splitIdentifierWords,
  readBoundedFile,
  readBoundedFileAsync,
  readRegularFileHead,
  DEFAULT_MAX_OUTPUT_BYTES,
  truncatedByOutputCap,
  killedForOutputCap,
  firstOutputLine,
  processCutShort,
  spawnTimedOut,
  classifyRunOutcome,
  spawnFailedWithNoOutput,
  createGitIdentityResolver,
  resolveGitCheckout,
  sameCheckoutOtherRoot,
  resolveLinkedWorktreeOwner,
  listNestedLinkedWorktreeRoots,
  resolveGitIdentity,
  releaseWhenGroupGone,
  PathKeyedMap,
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
  isInSpawnTimeoutCooldown,
  reserveSpawnTimeoutRetry,
  retargetSpawnTimeoutRetry,
  startSpawnTimeoutRetry,
  settleSpawnTimeoutRetry,
  resetSpawnTimeoutCooldowns,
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
  createGitAttributeWalkMemo,
  isGeneratedArtifactDirectoryName,
  isDeclarationFile,
  probeSourceGeneratedArtifact,
  SourceAttributeBatch,
  classifyGeneratedOrArtifactDetailed,
  isTestFileName,
  isTestRolePath,
  testGateRole,
  detectFileRole,
  detectFileRolesBatch,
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
  ProjectJsonEncodingError,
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
