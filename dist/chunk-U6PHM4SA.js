import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  PYTHON_COMPILE_VERDICT_SERVER_ID,
  augmentPythonEnvironment,
  detectPythonEnvironment,
  hasProjectVenv,
  pythonEnvironmentToolCandidates
} from "./chunk-JIFVH6PY.js";
import {
  resolveOpengrepRulePack
} from "./chunk-CFL5URUR.js";
import {
  readDirEntriesSafeAsync
} from "./chunk-TYFWRZAQ.js";
import {
  LANGUAGES,
  extensionsForLanguage,
  isTypeScriptFile,
  resolveLanguage
} from "./chunk-NLHX62DY.js";
import {
  findLocalSgconfig,
  resolveBaselineSgconfig
} from "./chunk-UHGHNSHL.js";
import {
  resolvePackagePath
} from "./chunk-HHLXN4WZ.js";
import {
  ensureTool,
  findManagedToolBinary,
  getInstallAttempt,
  getManagedToolsDir,
  getToolEnvironment,
  getToolPath,
  isZizmorAuditTarget,
  logSessionStart,
  resolveZizmorGitHubToken
} from "./chunk-LCIOH5BN.js";
import {
  commandSearchReachesProject,
  findGlobalBinary,
  isProjectLocalBinPath
} from "./chunk-ZRRCSX3I.js";
import {
  PYTHON_CHECKER_CONFIG_FILES,
  findToolConfig,
  lspRootRule,
  resolveToolCwd
} from "./chunk-ITFBP6SC.js";
import {
  hasCargoWorkspaceTable,
  hasTomlTable,
  readCargoWorkspaceExclude,
  readCargoWorkspaceMembers
} from "./chunk-TDCTDGP6.js";
import {
  classifyProbeFailure,
  createAvailabilityLatch,
  describeInstallAttempt,
  logAvailabilityDecision
} from "./chunk-KTMVA634.js";
import {
  OWNER_TAG_ENV,
  SpawnFailureError,
  bounded,
  classifySpawnFailure,
  createGenerationSource,
  ephemeralStagingRoot,
  findCommandAsync,
  getGlobalPiLensDir,
  getProjectIgnoreGlobs,
  getProjectTrustGeneration,
  getProjectTrustState,
  hasSpawnFailureKind,
  holdOwnChildPid,
  inUnadmittedSpawnRoot,
  isCommandAvailableAsync,
  isExcludedDirName,
  isPathIgnoredByProject,
  isSessionRepositoryPath,
  isUntrustedProjectPath,
  mergeWindowsEnvironment,
  ownerTagForChildren,
  projectSearchJudge,
  realIsPidAlive,
  recordProjectCommandRefusal,
  resolveSearchPathCommand,
  resolveWindowsCommandForEnvironment,
  restrictWindowsProgramSearch,
  safeSpawnAsync,
  statIsFile,
  trustScopedEnvironment,
  unadmittedSpawnRoot,
  withUnadmittedRootSpawns
} from "./chunk-MSTUA23N.js";
import {
  HOOK_WALL_BUDGET_MS
} from "./chunk-SQ6P77JE.js";
import {
  boundedKeyLabel,
  finalizeRecords,
  isRepoTier,
  lspSectionOf,
  migrationSubject,
  provenanceFor,
  readBoundedFileAsync,
  readProjectJsonAsync,
  readRegularFileHead,
  reportConfigReadFailure,
  reportPiLensConfigRecords,
  resetIgnoredConfigWarnCache,
  resolvePiLensConfig,
  summarizeConfigResolution
} from "./chunk-VSDBQ5L4.js";
import {
  getDegradationLedgerGeneration,
  incrementDegradationCount,
  logExtension,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  DOTNET_CSHARP_PROJECT_MARKERS,
  DOTNET_CSHARP_ROOT_MARKERS,
  DOTNET_CSHARP_SOLUTION_MARKERS,
  DOTNET_FSHARP_ROOT_MARKERS,
  KIND_EXTENSIONS,
  LEAN_ROOT_MARKERS
} from "./chunk-SMF6QWNB.js";
import {
  FRESHNESS_CADENCE_MS,
  LSP_NAMESPACE_KEY,
  dirMtimeIsRacy,
  dirMtimeRecordsAsync,
  dirMtimesStillFreshAsync,
  getPiLensGlobalConfigPath,
  unknownDirMtimeRecords
} from "./chunk-R7SIJES5.js";
import {
  claimPhaseOncePerSession,
  currentSessionRecordId,
  getGlobalPiLensLogDir,
  getProcessSingleton,
  logLatency,
  redactSecrets,
  releaseOncePerSessionPhase,
  releasePhaseClaim
} from "./chunk-7ZI5XSNC.js";
import {
  isLspInstallDisabled,
  isTestMode,
  isVitestProcess,
  positiveIntEnv
} from "./chunk-IUOGRQO4.js";
import {
  STAGE_TMP_PATTERN
} from "./chunk-LJDODBBZ.js";
import {
  CARGO_WORKSPACE_MEMBER_DIALECT,
  R,
  direntsHaveMarkerGlobMatch,
  findLocalToolConfig,
  isAbsoluteFilePath,
  isAtOrAboveHomeDir,
  isFullyQualified,
  isUnderDir,
  isWindowsPath,
  isWithinForm,
  matchesWorkspaceMemberPattern,
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeMapKey,
  pathToUri,
  pathsEqual,
  realpathOrResolve,
  relativeInside,
  toDisplayPath,
  toPosix,
  toProjectRelativePath,
  uriToPath,
  walkUpDirs
} from "./chunk-5LTTHVGG.js";
import {
  BoundedFifoMap,
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

// dist/clients/lsp/config.js
import * as os8 from "node:os";
import path17 from "node:path";
import { dirname as dirname4, resolve as resolve4 } from "node:path";

// dist/clients/dispatch/known-runner-ids.js
var knownRunnerIds = /* @__PURE__ */ new Set();
function registerRunnerId(id) {
  knownRunnerIds.add(id);
}
function runnerIdentityPopulated() {
  return knownRunnerIds.size > 0;
}
function isKnownRunnerId(id) {
  return knownRunnerIds.has(id);
}

// dist/clients/lsp/launch.js
import { AsyncLocalStorage } from "node:async_hooks";
import { spawn as nodeSpawn } from "node:child_process";
import fs2 from "node:fs";
import os from "node:os";
import path from "node:path";

// dist/clients/lsp/ruby-drive-dirs.js
import * as fs from "node:fs";
var RUBY_VERSION_DIR = /^ruby\d/i;
var rubyDirNamesCache = new BoundedLruCache(16);
function rubyDriveKey(driveRoot) {
  return normalizeMapKey(driveRoot);
}
function filterRubyDirNames(entries) {
  return entries.filter((name) => RUBY_VERSION_DIR.test(name));
}
function getRubyVersionDirNamesSync(driveRoot) {
  const key = rubyDriveKey(driveRoot);
  const cached = rubyDirNamesCache.get(key);
  if (cached !== void 0)
    return cached;
  let names;
  try {
    names = filterRubyDirNames(fs.readdirSync(driveRoot));
  } catch {
    names = [];
  }
  rubyDirNamesCache.set(key, names);
  return names;
}
async function getRubyVersionDirNamesAsync(driveRoot) {
  const key = rubyDriveKey(driveRoot);
  const cached = rubyDirNamesCache.get(key);
  if (cached !== void 0)
    return cached;
  let names;
  try {
    names = filterRubyDirNames(await fs.promises.readdir(driveRoot));
  } catch {
    names = [];
  }
  rubyDirNamesCache.set(key, names);
  return names;
}

// dist/clients/lsp/launch.js
var isWindows = process.platform === "win32";
var OWNER_TAG_READ_MS = 5e3;
function planServerLaunch(command, args, cwd, env) {
  if (!isWindows)
    return { command, args, shell: false, script: false };
  const file = resolveWindowsCommandForEnvironment(command, cwd, env)?.resolvedPath ?? command;
  if (/\.(exe|com)$/i.test(file)) {
    return { command: file, args, shell: false, script: false };
  }
  const shim = /\.(cmd|bat)$/i.test(file) ? resolveNpmCmdShim(file, cwd, env) : void 0;
  if (shim) {
    return {
      command: shim.program,
      args: [shim.script, ...args],
      shell: false,
      script: true
    };
  }
  return { command: file, args, shell: true, script: true };
}
var NPM_CMD_SHIM_HEAD = [
  "@ECHO off",
  "GOTO start",
  ":find_dp0",
  "SET dp0=%~dp0",
  "EXIT /b",
  ":start",
  "SETLOCAL",
  "CALL :find_dp0",
  'IF EXIST "%dp0%\\node.exe" (',
  'SET "_prog=%dp0%\\node.exe"',
  ") ELSE (",
  'SET "_prog=node"'
];
var NPM_CMD_SHIM_TEMPLATES = [
  {
    tail: ["SET PATHEXT=%PATHEXT:;.JS;=;%", ")"],
    run: /^endLocal & goto #_undefined_# 2>NUL \|\| title %COMSPEC% & "%_prog%"\s+"%dp0%\\([^"%]+)"\s+%\*$/
  },
  {
    tail: [")"],
    run: /^set PATHEXT=%PATHEXT:;\.JS;=;% & "%_prog%"\s+"%dp0%\\([^"%]+)"\s+%\*$/
  }
];
function parseNpmCmdShim(content) {
  const lines = content.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
  for (const template of NPM_CMD_SHIM_TEMPLATES) {
    const head = [...NPM_CMD_SHIM_HEAD, ...template.tail];
    if (lines.length !== head.length + 1)
      continue;
    if (!head.every((line, index) => lines[index] === line))
      continue;
    const target = template.run.exec(lines[head.length] ?? "")?.[1];
    if (target !== void 0)
      return target;
  }
  return void 0;
}
function resolveNpmCmdShim(shimFile, cwd, env) {
  const recordUncontained = (why) => {
    recordDegradationOnce({
      kind: "lsp-server-uncontained",
      subject: shimFile,
      reason: `${path.basename(shimFile)} runs behind cmd.exe, so its server outlives a pi that is killed: ${why}`
    });
    return void 0;
  };
  let content;
  try {
    content = fs2.readFileSync(shimFile, "utf-8");
  } catch (cause) {
    recordUncontained(`the shim could not be read (${String(cause)})`);
    return void 0;
  }
  const target = parseNpmCmdShim(content);
  if (target === void 0)
    return recordUncontained("not an npm cmd-shim template");
  const dir = path.dirname(shimFile);
  const script = path.resolve(dir, target.replace(/[/\\]/g, path.sep));
  if (!statIsFile(script))
    return recordUncontained(`its script is not a file: ${script}`);
  const besideShim = path.join(dir, "node.exe");
  const program = statIsFile(besideShim) ? besideShim : resolveWindowsCommandForEnvironment("node", cwd, env)?.resolvedPath;
  if (program === void 0)
    return recordUncontained("no node.exe beside it or on the child's PATH");
  if (!/\.exe$/i.test(program))
    return recordUncontained(`node is not an .exe: ${program}`);
  return { program, script };
}
var DEFAULT_STARTUP_FAILURE_WINDOW_MS = 50;
var WINDOWS_NAV_STARTUP_FAILURE_WINDOW_MS = 500;
var SESSIONSTART_LOG_DIR = getGlobalPiLensLogDir();
var SESSIONSTART_LOG = path.join(SESSIONSTART_LOG_DIR, "sessionstart.log");
var PI_LENS_BIN_DIR = path.join(getGlobalPiLensDir(), "bin");
var PI_LENS_TOOLS_BIN_DIR = path.join(getGlobalPiLensDir(), "tools", "node_modules", ".bin");
function logSessionStart2(msg) {
  if (isTestMode()) {
    return;
  }
  const line = redactSecrets(`[${(/* @__PURE__ */ new Date()).toISOString()}] ${msg}
`);
  try {
    fs2.mkdirSync(SESSIONSTART_LOG_DIR, { recursive: true });
    fs2.appendFileSync(SESSIONSTART_LOG, line);
  } catch {
  }
}
function compactLogValue(value, max = 280) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized)
    return "";
  return normalized.length > max ? `${normalized.slice(0, max)}...` : normalized;
}
function delimiterForPlatform(platform) {
  return platform === "win32" ? ";" : ":";
}
function splitPathEntries(value, delimiter) {
  if (!value)
    return [];
  return value.split(delimiter).map((entry) => entry.trim()).filter((entry) => entry.length > 0);
}
function normalizePathEntry(entry, platform) {
  if (platform !== "win32")
    return path.posix.normalize(entry);
  return path.win32.normalize(entry.replaceAll('"', "")).replace(/\\$/, "").toLowerCase();
}
function combinePathValuesForPlatform(values, platform = process.platform) {
  const unique = [];
  const seen = /* @__PURE__ */ new Set();
  const delimiter = delimiterForPlatform(platform);
  for (const value of values) {
    for (const entry of splitPathEntries(value, delimiter)) {
      const key = normalizePathEntry(entry, platform);
      if (seen.has(key))
        continue;
      seen.add(key);
      unique.push(entry);
    }
  }
  return unique.join(delimiter);
}
function resolvePathValue(env) {
  return combinePathValuesForPlatform([env.PATH, env.Path, env.path]);
}
async function readWindowsRegistryPathAsync() {
  const result = await safeSpawnAsync("powershell.exe", [
    "-NoProfile",
    "-NonInteractive",
    "-Command",
    "[System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')"
  ], {
    timeout: 3e3,
    ignoreAmbientSignal: true,
    input: "",
    runsProjectCode: false
  });
  if (result.error || result.status !== 0)
    return "";
  return result.stdout.trim();
}
var _liveWindowsPathPromise = null;
function getLiveWindowsPathAsync() {
  if (_liveWindowsPathPromise === null) {
    _liveWindowsPathPromise = readWindowsRegistryPathAsync();
  }
  return _liveWindowsPathPromise;
}
async function buildAugmentedPath(basePath) {
  const candidates = [];
  const nodeDir = path.dirname(process.execPath);
  if (nodeDir) {
    candidates.push(nodeDir);
  }
  if (isWindows) {
    const home = os.homedir();
    const driveRoot = path.parse(home).root;
    candidates.push(path.join(home, ".cargo", "bin"));
    candidates.push(path.join(home, "go", "bin"));
    candidates.push(path.join(home, ".dotnet", "tools"));
    candidates.push(PI_LENS_BIN_DIR);
    candidates.push(PI_LENS_TOOLS_BIN_DIR);
    candidates.push(path.join(driveRoot, "Program Files", "Go", "bin"));
    candidates.push(path.join(driveRoot, "Go", "bin"));
    for (const entry of await getRubyVersionDirNamesAsync(driveRoot)) {
      candidates.push(path.join(driveRoot, entry, "bin"));
    }
  }
  const existing = /* @__PURE__ */ new Set();
  for (const entry of splitPathEntries(basePath, path.delimiter)) {
    existing.add(normalizePathEntry(entry, process.platform));
  }
  const toAppend = [];
  for (const candidate of candidates) {
    if (!candidate || !fs2.existsSync(candidate))
      continue;
    const normalized = normalizePathEntry(candidate, process.platform);
    if (existing.has(normalized))
      continue;
    toAppend.push(candidate);
    existing.add(normalized);
  }
  const registry = isWindows ? await getLiveWindowsPathAsync() : "";
  for (const raw of splitPathEntries(registry, ";")) {
    const entry = raw.replaceAll('"', "");
    if (!isFullyQualified(entry))
      continue;
    const normalized = normalizePathEntry(entry, process.platform);
    if (existing.has(normalized))
      continue;
    toAppend.push(entry);
    existing.add(normalized);
  }
  if (toAppend.length === 0)
    return basePath ?? "";
  if (!basePath)
    return toAppend.join(path.delimiter);
  return `${basePath}${path.delimiter}${toAppend.join(path.delimiter)}`;
}
function isCmdShimValid(cmdPath, cwd) {
  const shimFile = cwd === void 0 ? cmdPath : path.resolve(cwd, cmdPath);
  try {
    const content = fs2.readFileSync(shimFile, "utf-8");
    const match = content.match(/"%~dp0[/\\]\.\.[/\\]((?:[\w./@-]|\\)+\.(?:mjs|cjs|js))"/i);
    if (!match)
      return true;
    const relPath = match[1].replace(/[/\\]/g, path.sep);
    const target = path.resolve(path.dirname(shimFile), "..", relPath);
    return fs2.existsSync(target);
  } catch {
    return statIsFile(shimFile);
  }
}
function windowsCommandPresence(evidence) {
  const { command, spawnCommand } = evidence;
  if (/\.(cmd|bat)$/i.test(spawnCommand) && isCmdShimValid(spawnCommand, evidence.cwd)) {
    return "present";
  }
  if (evidence.isBareCommand) {
    return evidence.scannedCommandPath !== void 0 || spawnCommand !== command ? "present" : "absent";
  }
  return statIsFile(spawnCommand) || resolveWindowsCommandForEnvironment(spawnCommand, evidence.cwd, evidence.env) ? "present" : "absent";
}
function isMissingWindowsStartupCommand(spawnCommand, presence, cwd) {
  if (!isWindows)
    return false;
  if (/\.(cmd|bat)$/i.test(spawnCommand) && !isCmdShimValid(spawnCommand, cwd)) {
    return true;
  }
  return presence === "absent";
}
function bypassPs1OnWindows(ps1Path, args) {
  const cmdPath = `${ps1Path.slice(0, -4)}.cmd`;
  if (fs2.existsSync(cmdPath)) {
    return { command: cmdPath, args };
  }
  try {
    const content = fs2.readFileSync(ps1Path, "utf-8");
    const match = content.match(/"\$basedir[/\\]\.\.[/\\]((?:[\w./@-]|\\)+\.(?:mjs|cjs|js))"/i);
    if (match) {
      const relPath = match[1].replace(/[/\\]/g, path.sep);
      const jsPath = path.resolve(path.dirname(ps1Path), "..", relPath);
      if (fs2.existsSync(jsPath)) {
        return {
          command: process.execPath,
          args: [jsPath, ...args]
        };
      }
    }
  } catch {
  }
  return void 0;
}
function findBinaryOnPath(command, env, cwd) {
  if (isWindows) {
    return resolveWindowsCommandForEnvironment(command, cwd, env)?.resolvedPath;
  }
  return resolveSearchPathCommand(command, env.PATH, cwd);
}
var lspProjectCodePermission = new AsyncLocalStorage();
function withLspProjectCodePermission(allowed, spawn) {
  return lspProjectCodePermission.run(allowed, spawn);
}
function isLspProjectCodeAdmitted(projectCodeAllowed = lspProjectCodePermission.getStore() ?? false) {
  return projectCodeAllowed && getProjectTrustState() === "trusted";
}
var unknownProjectLocalNoticeGeneration = -1;
function recordUntrustedLspExecution(request, trust) {
  const generation = getDegradationLedgerGeneration();
  const subject = request.kind === "project-code-server" ? `project-code-server:g${generation}:${request.serverId}:${request.root}` : `project-local-binary:g${generation}:${path.basename(request.command)}`;
  const metadata = request.kind === "project-code-server" ? {
    field: request.kind,
    serverId: request.serverId,
    root: request.root,
    trust
  } : {
    field: request.kind,
    trust
  };
  recordDegradationOnce({
    kind: "lsp-registry-decision",
    subject,
    reason: (request.kind === "project-local-binary" ? request.reason : void 0) ?? `LSP execution refused: ${request.kind} and project trust is ${trust}`,
    metadata
  });
  if (unknownProjectLocalNoticeGeneration !== generation) {
    unknownProjectLocalNoticeGeneration = generation;
    const label = request.kind === "project-code-server" ? "project-code LSP server" : "project-local LSP binary";
    logExtension({
      subsystem: "lsp-registry",
      level: "warn",
      message: `${label} refused: mark the project trusted in pi or upgrade pi`,
      metadata: { field: request.kind }
    });
  }
}
function refuseUntrustedLspExecution(request, trust = getProjectTrustState()) {
  const needsTrust = request.kind === "project-code-server" ? trust !== "trusted" : !admitProjectSuppliedTsserver(request.resolvedCommand, request.cwd, true);
  if (!needsTrust)
    return;
  if (request.kind === "project-code-server")
    recordUntrustedLspExecution(request, trust);
  throw new SpawnFailureError(request.kind === "project-local-binary" ? "trust-refused" : "spawn-failed", `LSP ${request.kind === "project-code-server" ? "project-code server" : "project-local binary"} refused: project trust is ${trust}`, new Error(`project trust is ${trust}`));
}
function admitProjectSuppliedTsserver(tsserverPath, cwd, projectSupplied, projectCodeAllowed = lspProjectCodePermission.getStore() ?? false) {
  const trust = getProjectTrustState();
  if (tsserverPath && (!projectSupplied || isLspProjectCodeAdmitted(projectCodeAllowed)))
    return tsserverPath;
  if (!tsserverPath) {
    recordUnresolvedTypeScriptCompiler(cwd, trust);
    return void 0;
  }
  recordUntrustedLspExecution({
    kind: "project-local-binary",
    command: tsserverPath,
    resolvedCommand: tsserverPath,
    cwd,
    reason: "LSP execution refused: project compiler requires trusted session ownership"
  }, trust);
  return void 0;
}
function recordUnresolvedTypeScriptCompiler(cwd, trust) {
  const generation = getDegradationLedgerGeneration();
  recordDegradationOnce({
    kind: "lsp-registry-decision",
    subject: `typescript-compiler:g${generation}:${cwd}`,
    reason: "LSP not started: no absolute TypeScript compiler (tsserver.js) was resolved",
    metadata: { field: "typescript-compiler", trust }
  });
  if (unknownProjectLocalNoticeGeneration === generation)
    return;
  unknownProjectLocalNoticeGeneration = generation;
  if (trust !== "trusted" && sessionRepositoryHoldsCompiler(cwd))
    return;
  logExtension({
    subsystem: "lsp-registry",
    level: "warn",
    message: "TypeScript language server not started: no absolute TypeScript compiler (tsserver.js) could be resolved; install typescript in the project or let pi-lens install it",
    metadata: { field: "typescript-compiler" }
  });
}
function sessionRepositoryHoldsCompiler(cwd) {
  const found = findBinaryOnPath("tsc", process.env, cwd);
  return found !== void 0 && isSessionRepositoryPath(found);
}
function isProjectLocalLspBinary(resolvedCommand, cwd) {
  return isProjectLocalBinPath(resolvedCommand, cwd);
}
function refuseProjectLookup(command, spawnCommand, cwd, env, reachesRoot) {
  const unresolved = spawnCommand === command;
  if (unresolved && !isWindows)
    return;
  const owned = unresolved ? resolveWindowsCommandForEnvironment(command, cwd, mergeWindowsEnvironment(env, { PATH: cwd }))?.resolvedPath : spawnCommand;
  if (owned === void 0)
    return;
  const inRoot = reachesRoot?.(path.dirname(realpathOrResolve(owned))) === true;
  if (!inRoot && !isUntrustedProjectPath(owned))
    return;
  recordProjectCommandRefusal(owned);
  throw new SpawnFailureError("trust-refused", `LSP lookup refused: ${command} resolved inside the project and project trust is ${getProjectTrustState()}`, new Error(`project trust is ${getProjectTrustState()}`));
}
function trySpawn(spawnCommand, spawnArgs, cwd, env) {
  const plan = planServerLaunch(spawnCommand, spawnArgs, cwd, env);
  const { command, args } = plan;
  let proc;
  if (plan.shell) {
    const escapeCmdArg = (s) => {
      const escaped = s.replace(/([&|<>^()!])/g, "^$1");
      return /[\s"]/.test(escaped) ? `"${escaped.replace(/"/g, '""')}"` : escaped;
    };
    const shellCommand = `"${command}" ${args.map(escapeCmdArg).join(" ")}`;
    proc = nodeSpawn(shellCommand, [], {
      cwd,
      env,
      stdio: ["pipe", "pipe", "pipe"],
      detached: !isWindows,
      windowsHide: true,
      shell: true
    });
  } else {
    proc = nodeSpawn(command, args, {
      cwd,
      env,
      stdio: ["pipe", "pipe", "pipe"],
      detached: !isWindows,
      windowsHide: isWindows
    });
  }
  if (!proc.stdin || !proc.stdout || !proc.stderr) {
    throw new Error(`Failed to spawn LSP server: ${command}`);
  }
  holdOwnChildPid(proc, "lsp-spawn");
  return { proc, plan };
}
function unrefLspProcessHandles(proc) {
  try {
    proc.unref();
  } catch {
  }
  for (const stream of [proc.stdin, proc.stdout, proc.stderr]) {
    try {
      stream?.unref?.();
    } catch {
    }
  }
}
function _attachErrorHandler(proc, context, logContext, rejectOnImmediateError) {
  let stderrPreview = "";
  let closeLogged = false;
  const onStderr = (chunk) => {
    if (stderrPreview.length >= 4e3)
      return;
    stderrPreview += chunk.toString();
  };
  proc.stderr?.on("data", onStderr);
  proc.on("error", (err) => {
    if (logContext) {
      logSessionStart2("lsp process " + context + ": spawn-error command=" + logContext.command + " args=" + JSON.stringify(logContext.args) + " cwd=" + logContext.cwd + " pid=" + (logContext.pid ?? 0) + " error=" + err.message + (stderrPreview ? " stderr=" + compactLogValue(stderrPreview) : ""));
    }
    if (rejectOnImmediateError && logContext) {
      void classifySpawnFailure(err, {
        command: logContext.command,
        cwd: logContext.cwd
      }).then(rejectOnImmediateError);
    }
  });
  proc.on("close", (code, signal) => {
    if (closeLogged)
      return;
    closeLogged = true;
    proc.stderr?.off("data", onStderr);
    if (code !== 0 && code !== null) {
      if (logContext) {
        logSessionStart2("lsp process " + context + ": closed code=" + code + (signal ? " signal=" + signal : "") + " command=" + logContext.command + " args=" + JSON.stringify(logContext.args) + " cwd=" + logContext.cwd + " pid=" + (logContext.pid ?? 0) + (stderrPreview ? " stderr=" + compactLogValue(stderrPreview) : ""));
      }
    } else if (signal && logContext) {
      logSessionStart2("lsp process " + context + ": closed signal=" + signal + " command=" + logContext.command + " args=" + JSON.stringify(logContext.args) + " cwd=" + logContext.cwd + " pid=" + (logContext.pid ?? 0) + (stderrPreview ? " stderr=" + compactLogValue(stderrPreview) : ""));
    }
  });
}
async function launchLSP(command, args = [], options = {}) {
  const cwd = String(options.cwd ?? process.cwd());
  if (!isLspProjectCodeAdmitted() && unadmittedSpawnRoot() === void 0) {
    return withUnadmittedRootSpawns(cwd, () => launchLSP(command, args, options));
  }
  const mergedEnv = { ...process.env, ...options.env };
  const augmentedPath = await buildAugmentedPath(resolvePathValue(mergedEnv));
  const ownerTag = await ownerTagForChildren({ timeoutMs: OWNER_TAG_READ_MS });
  const reachesRoot = isLspProjectCodeAdmitted() ? void 0 : projectSearchJudge(cwd);
  const env = trustScopedEnvironment({
    ...mergedEnv,
    PATH: augmentedPath,
    ...isWindows ? { Path: augmentedPath } : {}
  }, cwd, reachesRoot);
  if (ownerTag === void 0)
    delete env[OWNER_TAG_ENV];
  else
    env[OWNER_TAG_ENV] = ownerTag;
  restrictWindowsProgramSearch(env);
  const isBareCommand = !isFullyQualified(command) && !command.includes(path.sep) && !command.includes("/");
  const isRelativePath = !isFullyQualified(command) && (command.includes(path.sep) || command.includes("/"));
  const explicitCommand = isRelativePath ? path.resolve(cwd, command) : command;
  const scannedCommandPath = isBareCommand ? findBinaryOnPath(command, env, cwd) : void 0;
  const resolvedCommand = scannedCommandPath ?? explicitCommand;
  let spawnCommand = resolvedCommand;
  if (isBareCommand) {
    const globalBinPath = await findGlobalBinary(command, ".cmd");
    if (globalBinPath) {
      spawnCommand = globalBinPath;
    }
  }
  const commandPresence = isWindows ? windowsCommandPresence({
    command,
    spawnCommand,
    isBareCommand,
    scannedCommandPath,
    cwd,
    env
  }) : "absent";
  if ((isBareCommand || fs2.existsSync(spawnCommand) || commandPresence === "present") && isProjectLocalLspBinary(spawnCommand, cwd)) {
    refuseUntrustedLspExecution({
      kind: "project-local-binary",
      command,
      resolvedCommand: spawnCommand,
      cwd
    });
  }
  if (isBareCommand)
    refuseProjectLookup(command, spawnCommand, cwd, env, reachesRoot);
  if (isWindows && /\.(cmd|bat)$/i.test(spawnCommand) && !isCmdShimValid(spawnCommand, cwd)) {
    logSessionStart2(`lsp cmd-shim-invalid: ${spawnCommand} target missing \u2014 skipping candidate`);
    const cause = Object.assign(new Error(`LSP .cmd shim target not found: ${spawnCommand}`), { code: "ENOENT" });
    throw await classifySpawnFailure(cause, { command, cwd });
  }
  if (isWindows && /\.ps1$/i.test(spawnCommand)) {
    const bypass = bypassPs1OnWindows(spawnCommand, args);
    if (bypass) {
      logSessionStart2(`lsp ps1-bypass: ${spawnCommand} \u2192 ${bypass.command}`);
      spawnCommand = bypass.command;
      args = bypass.args;
    } else {
      logSessionStart2(`lsp ps1-bypass: no .cmd or JS entry found for ${spawnCommand}, spawn may hang`);
    }
  }
  let launched;
  try {
    launched = trySpawn(spawnCommand, args, cwd, env);
  } catch (err) {
    if (isBareCommand) {
      const globalBinPath = await findGlobalBinary(command, ".cmd");
      if (globalBinPath && globalBinPath !== spawnCommand) {
        launched = trySpawn(globalBinPath, args, cwd, env);
      } else {
        throw await classifySpawnFailure(err, { command, cwd });
      }
    } else {
      throw await classifySpawnFailure(err, { command, cwd });
    }
  }
  const { proc, plan } = launched;
  if (!proc.stdin || !proc.stdout || !proc.stderr) {
    throw new Error(`Failed to spawn LSP server: ${command}`);
  }
  if (proc.exitCode !== null || proc.killed) {
    const message = `LSP server ${command} exited immediately (code: ${proc.exitCode}). The binary may be missing or corrupted.`;
    const failure = new Error(message);
    if (proc.exitCode === 1 && isMissingWindowsStartupCommand(spawnCommand, commandPresence, cwd)) {
      throw new SpawnFailureError("tool-not-found", message, failure);
    }
    throw failure;
  }
  logSessionStart2(`lsp launch: command=${command} resolved=${plan.command} args=${JSON.stringify(plan.args)} cwd=${cwd} shell=${plan.shell ? "true" : "false"} pid=${proc.pid ?? 0}`);
  const formatStartupStderr = (stderr) => {
    const normalized = compactLogValue(stderr);
    if (!normalized)
      return "";
    return ` stderr=${normalized}`;
  };
  let startupStderr = "";
  const onStartupStderr = (chunk) => {
    if (startupStderr.length >= 4e3)
      return;
    startupStderr += chunk.toString();
  };
  proc.stderr?.on("data", onStartupStderr);
  try {
    await new Promise((resolve5, reject) => {
      let settled = false;
      proc.on("error", (err) => {
        if (!settled) {
          settled = true;
          void classifySpawnFailure(err, { command, cwd }).then((failure) => {
            const detail = formatStartupStderr(startupStderr);
            reject(detail ? new SpawnFailureError(failure.kind, `${failure.message}${detail}`, failure.cause) : failure);
          });
        }
      });
      proc.on("exit", (code) => {
        if (!settled && code !== null) {
          settled = true;
          const isWindowsCmd = isWindows && command.endsWith(".cmd");
          const errorMsg = isWindowsCmd && code === 1 ? `npm .cmd shim failed (underlying binary not installed). Run 'npm install' in this project or use a global installation.` : `The binary may be missing or corrupted.`;
          const message = `LSP server ${command} exited immediately with code ${code}. ${errorMsg}${formatStartupStderr(startupStderr)}`;
          const failure = new Error(message);
          if (code === 1 && isMissingWindowsStartupCommand(spawnCommand, commandPresence, cwd)) {
            reject(new SpawnFailureError("tool-not-found", message, failure));
            return;
          }
          reject(failure);
        }
      });
      const startupFailureWindowMs = (() => {
        if (options?.startupFailureWindowMs) {
          return options.startupFailureWindowMs;
        }
        if (plan.script) {
          return WINDOWS_NAV_STARTUP_FAILURE_WINDOW_MS;
        }
        return DEFAULT_STARTUP_FAILURE_WINDOW_MS;
      })();
      setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve5();
        }
      }, startupFailureWindowMs);
    });
  } finally {
    proc.stderr?.off("data", onStartupStderr);
  }
  _attachErrorHandler(proc, command, {
    command: plan.command,
    args: plan.args,
    cwd,
    pid: proc.pid ?? 0
  });
  unrefLspProcessHandles(proc);
  return {
    process: proc,
    stdin: proc.stdin,
    stdout: proc.stdout,
    stderr: proc.stderr,
    pid: proc.pid ?? 0,
    command: plan.command,
    args: plan.args
  };
}
async function launchViaNode(scriptPath, args = [], options = {}) {
  return launchLSP(process.execPath, [scriptPath, ...args], options);
}

// dist/clients/lsp/file-server-match.js
import path2 from "node:path";
function fileMatchKeys(filePath) {
  return {
    ext: path2.extname(filePath).toLowerCase(),
    base: path2.basename(filePath).toLowerCase()
  };
}
function fileMatchReason(server, filePath, ext, base) {
  let matched = false;
  for (const value of server.extensions) {
    const lower = value.toLowerCase();
    if (lower === ext || lower === base) {
      matched = true;
      break;
    }
  }
  if (!matched)
    return "extension-mismatch";
  if (server.pathFilter && !server.pathFilter(filePath))
    return "path-filter";
  return "selected";
}
function registeredServers(config, catalog) {
  const builtins = config.registeredServers.length ? config.registeredServers : catalog;
  return [...builtins, ...config.customServers];
}

// dist/clients/lsp/servers/auxiliary.js
import { statSync as statSync2 } from "node:fs";
import { isDeepStrictEqual } from "node:util";

// dist/clients/opengrep-config.js
import * as path3 from "node:path";
var LOCAL_OPENGREP_CONFIG_NAMES = [
  ".opengrep.yml",
  ".opengrep.yaml",
  "opengrep.yml",
  "opengrep.yaml",
  ".semgrep.yml",
  ".semgrep.yaml",
  "semgrep.yml",
  "semgrep.yaml"
];
function findLocalOpengrepConfig(startDir) {
  return findLocalToolConfig(startDir, LOCAL_OPENGREP_CONFIG_NAMES);
}
function isRegistryOrAutoConfig(config) {
  return config === "auto" || config.startsWith("p/") || config.startsWith("r/");
}
function normalizeOpengrepConfigArg(config, cwd) {
  if (!config)
    return void 0;
  const trimmed = config.trim();
  if (!trimmed)
    return void 0;
  if (isRegistryOrAutoConfig(trimmed))
    return trimmed;
  return path3.isAbsolute(trimmed) ? trimmed : path3.resolve(cwd, trimmed);
}
function resolveOpengrepConfig(cwd, flags) {
  const localConfig = findLocalOpengrepConfig(cwd);
  const flagConfig = typeof flags?.config === "string" && flags.config.trim() ? flags.config.trim() : void 0;
  if (flags?.enabled || flagConfig) {
    const explicit = normalizeOpengrepConfigArg(flagConfig ?? localConfig, cwd);
    if (explicit) {
      return {
        enabled: true,
        configArg: explicit,
        source: localConfig && !flagConfig ? "local" : "flag"
      };
    }
    const pack = resolveOpengrepRulePack();
    return pack ? { enabled: true, configArg: pack, source: "pack" } : { enabled: true, configArg: "auto", source: "flag" };
  }
  if (localConfig) {
    return {
      enabled: true,
      configArg: localConfig,
      source: "local"
    };
  }
  return {
    enabled: false,
    source: "disabled",
    reason: "no local opengrep config (.opengrep.yml) and --lens-opengrep not set"
  };
}

// dist/clients/lsp/opengrep-private-root.js
import { randomBytes } from "node:crypto";
import { rmSync } from "node:fs";
import { lstat, mkdir, readdir, readFile, rm, unlink, writeFile } from "node:fs/promises";
import * as path4 from "node:path";
var VERSION_LIMIT = 500;
var SETTLE_MS = 500;
var SCAN_DEADLINE_MS = 6e4;
var STARTUP_SCAN_WAIT_MS = 5e3;
var IGNORE_FILES = [".semgrepignore", ".gitignore"];
var SESSION_DIR = /^(\d+)-[0-9a-f]{8}$/;
var liveSessionDirs = /* @__PURE__ */ new Set();
var exitHookArmed = false;
async function removeStaleSessions(base) {
  for (const name of await readdir(base)) {
    const pid = SESSION_DIR.exec(name)?.[1];
    if (pid === void 0 || realIsPidAlive(Number(pid)))
      continue;
    const entry = path4.join(base, name);
    if ((await lstat(entry)).isSymbolicLink())
      await unlink(entry);
    else
      await rm(entry, { recursive: true, force: true });
  }
}
async function createSessionDir(recordFailure) {
  const base = path4.join(getGlobalPiLensDir(), "opengrep-roots");
  await mkdir(base, { recursive: true, mode: 448 });
  if (!(await lstat(base)).isDirectory()) {
    recordFailure("unsafe-base", `${base} is not a real directory`);
    return void 0;
  }
  await removeStaleSessions(base).catch((error) => recordFailure("stale-cleanup-failed", String(error)));
  const dir = path4.join(base, `${process.pid}-${randomBytes(4).toString("hex")}`);
  await mkdir(dir, { mode: 448 });
  liveSessionDirs.add(dir);
  if (!exitHookArmed) {
    exitHookArmed = true;
    process.once("exit", () => {
      for (const live of liveSessionDirs)
        rmSync(live, { recursive: true, force: true });
    });
  }
  return dir;
}
var opengrepPrivateRoot = ({ reader, writer, root, serverId, kill, onNotCovered }) => {
  const recordFailure = (what, reason) => {
    recordDegradationOnce({
      kind: "lsp-private-root",
      subject: `${serverId}:${what}`,
      reason
    });
  };
  const queue = /* @__PURE__ */ new Map();
  let deliver = () => {
  };
  let session;
  let sessionDir;
  let initializeId;
  let folders = false;
  let previousDir;
  let scan;
  let finished;
  let scans = 0;
  let versions = 0;
  let ready = false;
  let rulesSeen = false;
  let startupToken;
  let startupTimer;
  let dead = false;
  const toServer = (message) => {
    void writer.write(message).catch(() => {
    });
  };
  const notCovered = (entry) => {
    entry.settled = true;
    onNotCovered(entry.uri, entry.version);
  };
  const deadline = (what) => {
    const timer = setTimeout(() => {
      recordFailure("deadline", `${what} passed ${SCAN_DEADLINE_MS} ms`);
      dispose();
      kill();
    }, SCAN_DEADLINE_MS);
    timer.unref?.();
    return timer;
  };
  let loading;
  const becomeReady = () => {
    if (ready || dead)
      return;
    ready = true;
    clearTimeout(loading);
    clearTimeout(startupTimer);
    void pump();
  };
  const removeDir = (dir) => {
    void rm(dir, { recursive: true, force: true }).then(() => liveSessionDirs.delete(dir)).catch((error) => recordFailure("remove-failed", String(error)));
  };
  const finish = (done) => {
    if (scan !== done)
      return;
    clearTimeout(done.timer);
    clearTimeout(done.settle);
    for (const copy of done.unanswered) {
      const entry = done.files.get(copy);
      if (!entry.closed)
        notCovered(entry);
    }
    finished = done;
    scan = void 0;
    removeDir(done.dir);
    void pump();
  };
  const copyVersion = async (dir, relative, text) => {
    const parts = relative.split("/");
    const copy = path4.join(dir, ...parts);
    await mkdir(path4.dirname(copy), { recursive: true, mode: 448 });
    let below = "";
    for (const part of parts) {
      for (const name of IGNORE_FILES) {
        const at = path4.join(below, name);
        let rules;
        try {
          rules = await readFile(path4.join(root, at));
        } catch (error) {
          if (error.code === "ENOENT")
            continue;
          throw error;
        }
        await writeFile(path4.join(dir, at), rules, { mode: 384 });
      }
      below = path4.join(below, part);
    }
    await writeFile(copy, text, { mode: 384 });
    return copy;
  };
  async function pump() {
    if (!ready || dead || scan || queue.size === 0)
      return;
    const batch = [...queue.values()];
    queue.clear();
    const current = {
      dir: "",
      batch,
      files: /* @__PURE__ */ new Map(),
      unanswered: /* @__PURE__ */ new Set(),
      tokens: /* @__PURE__ */ new Set()
    };
    scan = current;
    current.timer = deadline("a scan");
    const base = await session;
    if (base)
      current.dir = path4.join(base, String(++scans));
    for (const entry of batch) {
      if (dead)
        break;
      try {
        if (!base || !folders)
          throw new Error(base ? "no workspace folder support" : "no private folder");
        const file = uriToPath(entry.uri);
        const relative = relativeInside(root, path4.resolve(file)) ?? relativeInside(realpathOrResolve(root), realpathOrResolve(file));
        if (!relative) {
          recordFailure("outside-root", `${file} is outside ${root}`);
          continue;
        }
        const copy = await copyVersion(current.dir, relative, entry.text);
        current.files.set(normalizeMapKey(copy), entry);
        current.unanswered.add(normalizeMapKey(copy));
      } catch (error) {
        recordFailure("copy-failed", String(error));
      }
    }
    if (dead) {
      if (base) {
        liveSessionDirs.add(base);
        removeDir(base);
      }
      return;
    }
    if (current.files.size === 0) {
      finish(current);
      return;
    }
    versions += current.files.size;
    finished = void 0;
    const folder = (dir) => ({ uri: pathToUri(dir), name: "scan" });
    toServer({
      jsonrpc: "2.0",
      method: "workspace/didChangeWorkspaceFolders",
      params: {
        event: {
          added: [folder(current.dir)],
          removed: previousDir ? [folder(previousDir)] : []
        }
      }
    });
    previousDir = current.dir;
  }
  const enqueue = (entry) => {
    const key = normalizeMapKey(uriToPath(entry.uri));
    const replaced = queue.get(key);
    if (replaced)
      notCovered(replaced);
    queue.set(key, entry);
    void pump();
  };
  const close = (uri) => {
    const key = normalizeMapKey(uriToPath(uri));
    for (const entry of [
      queue.get(key),
      ...scan?.batch ?? [],
      ...finished?.batch ?? []
    ]) {
      if (!entry || entry.closed)
        continue;
      if (normalizeMapKey(uriToPath(entry.uri)) !== key)
        continue;
      entry.closed = true;
      if (!entry.settled)
        notCovered(entry);
    }
    queue.delete(key);
  };
  const onPublish = (params) => {
    const copy = normalizeMapKey(uriToPath(String(params?.uri)));
    const owner = [scan, finished].find((at) => at?.unanswered.has(copy));
    const entry = owner?.files.get(copy);
    if (!owner || !entry)
      return;
    owner.unanswered.delete(copy);
    if (!entry.closed) {
      entry.settled = true;
      deliver({
        jsonrpc: "2.0",
        method: "textDocument/publishDiagnostics",
        params: { ...params, uri: entry.uri, version: entry.version }
      });
    }
    if (owner === scan && owner.unanswered.size === 0)
      finish(owner);
  };
  const onProgress = (params) => {
    const kind = params?.value?.kind;
    const token = params?.token;
    if (!ready) {
      if (rulesSeen && kind === "begin")
        startupToken = token;
      else if (kind === "end" && token === startupToken)
        becomeReady();
      return;
    }
    if (!scan)
      return;
    if (kind === "begin")
      scan.tokens.add(token);
    else if (kind === "end" && scan.tokens.has(token)) {
      const ended = scan;
      ended.settle = setTimeout(() => finish(ended), SETTLE_MS);
      ended.settle.unref?.();
    }
  };
  const fromServer = (message) => {
    switch (message?.method) {
      case "textDocument/publishDiagnostics":
        onPublish(message.params);
        return;
      case "workspace/workspaceFolders":
        toServer({
          jsonrpc: "2.0",
          id: message.id,
          result: previousDir ? [{ uri: pathToUri(previousDir), name: "scan" }] : []
        });
        return;
      case "semgrep/rulesRefreshed":
        rulesSeen = true;
        deliver(message);
        if (!ready) {
          startupTimer = setTimeout(becomeReady, STARTUP_SCAN_WAIT_MS);
          startupTimer.unref?.();
        }
        return;
      case "$/progress":
        onProgress(message.params);
        break;
    }
    const capabilities = message?.id === initializeId ? message?.result?.capabilities : void 0;
    if (capabilities) {
      folders = Boolean(capabilities.workspace?.workspaceFolders?.changeNotifications);
      if (!folders)
        recordFailure("no-folder-support", "server takes no workspace folder changes");
      capabilities.textDocumentSync = { openClose: true, change: 1 };
      delete capabilities.codeActionProvider;
      delete capabilities.hoverProvider;
    }
    deliver(message);
  };
  const initialize = async (message) => {
    initializeId = message.id;
    loading = deadline("the rule load");
    session = createSessionDir(recordFailure).catch((error) => {
      recordFailure("write-failed", String(error));
      return void 0;
    });
    const base = await session;
    sessionDir = base;
    if (dead && base)
      return removeDir(base);
    const empty = path4.join(base ?? path4.join(getGlobalPiLensDir(), "opengrep-roots", "none"), "0");
    if (base)
      await mkdir(empty, { mode: 448 });
    previousDir = empty;
    await writer.write({
      ...message,
      params: {
        ...message.params,
        rootPath: empty,
        rootUri: pathToUri(empty),
        workspaceFolders: [{ uri: pathToUri(empty), name: "scan" }]
      }
    });
  };
  const onSend = (message) => {
    const document = message.params?.textDocument;
    switch (message.method) {
      case "initialize":
        return initialize(message);
      case "textDocument/didOpen":
        enqueue({
          uri: document.uri,
          version: document.version,
          text: document.text
        });
        return Promise.resolve();
      case "textDocument/didChange":
        enqueue({
          uri: document.uri,
          version: document.version,
          text: message.params.contentChanges.at(-1).text
        });
        return Promise.resolve();
    }
    switch (message.method) {
      // Nothing that names a real path, and no save: the folder change scans.
      case "textDocument/didClose":
        close(document.uri);
        return Promise.resolve();
      case "textDocument/didSave":
      case "workspace/didChangeWatchedFiles":
      case "workspace/didCreateFiles":
      case "workspace/didRenameFiles":
      case "workspace/didDeleteFiles":
      case "workspace/didChangeWorkspaceFolders":
        return Promise.resolve();
    }
    return writer.write(message);
  };
  function dispose() {
    if (dead)
      return;
    dead = true;
    clearTimeout(loading);
    clearTimeout(startupTimer);
    clearTimeout(scan?.timer);
    clearTimeout(scan?.settle);
    queue.clear();
    if (!sessionDir)
      return;
    try {
      rmSync(sessionDir, { recursive: true, force: true });
      liveSessionDirs.delete(sessionDir);
    } catch (error) {
      recordFailure("remove-failed", String(error));
    }
  }
  return {
    reader: Object.assign(Object.create(reader), {
      listen(callback) {
        deliver = callback;
        return reader.listen(fromServer);
      }
    }),
    writer: Object.assign(Object.create(writer), {
      write: onSend
    }),
    recycleDue: () => versions >= VERSION_LIMIT && !scan && queue.size === 0 && !dead,
    dispose
  };
};
function logRecycle(serverId, root) {
  logLatency({
    type: "phase",
    phase: "lsp_server_recycle",
    filePath: root,
    durationMs: 0,
    metadata: { serverId, versionLimit: VERSION_LIMIT }
  });
}

// dist/clients/typos-config.js
var LOCAL_TYPOS_CONFIG_NAMES = [
  "typos.toml",
  "_typos.toml",
  ".typos.toml"
];
function findLocalTyposConfig(startDir) {
  return findLocalToolConfig(startDir, LOCAL_TYPOS_CONFIG_NAMES);
}

// dist/clients/lsp/jvm-runtime.js
import { existsSync, readdirSync as readdirSync2 } from "node:fs";
import os2 from "node:os";
import path5 from "node:path";
var JAVA_EXE = process.platform === "win32" ? "java.exe" : "java";
var MIN_JAVA_MAJOR = 17;
function jdkHomeFrom(dir) {
  if (existsSync(path5.join(dir, "bin", JAVA_EXE)))
    return dir;
  const macHome = path5.join(dir, "Contents", "Home");
  if (existsSync(path5.join(macHome, "bin", JAVA_EXE)))
    return macHome;
  return void 0;
}
function parseMajorVersion(name) {
  const legacy = name.match(/(?<!\d)1\.(\d+)/);
  if (legacy)
    return Number.parseInt(legacy[1], 10);
  const modern = name.match(/(?<!\d)(\d{1,2})/);
  return modern ? Number.parseInt(modern[1], 10) : 0;
}
function childDirs(base) {
  try {
    return readdirSync2(base, { withFileTypes: true }).filter((e) => e.isDirectory() || e.isSymbolicLink()).map((e) => path5.join(base, e.name));
  } catch {
    return [];
  }
}
function candidateRoots() {
  const home = os2.homedir();
  const roots = [];
  roots.push(path5.join(home, ".jdks"));
  roots.push(path5.join(getGlobalPiLensDir(), "tools"));
  if (process.platform === "win32") {
    const progFiles = [
      process.env.ProgramFiles,
      process.env["ProgramFiles(x86)"],
      process.env.ProgramW6432,
      path5.join(process.env.LOCALAPPDATA ?? path5.join(home, "AppData", "Local"), "Programs")
    ].filter((p) => Boolean(p));
    for (const base of progFiles) {
      roots.push(path5.join(base, "Eclipse Adoptium"));
      roots.push(path5.join(base, "Java"));
      roots.push(path5.join(base, "Microsoft"));
      roots.push(path5.join(base, "Zulu"));
      roots.push(path5.join(base, "Amazon Corretto"));
      roots.push(path5.join(base, "BellSoft"));
    }
  } else if (process.platform === "darwin") {
    roots.push("/Library/Java/JavaVirtualMachines");
    roots.push(path5.join(home, "Library", "Java", "JavaVirtualMachines"));
    roots.push("/opt/homebrew/opt");
    roots.push("/usr/local/opt");
  } else {
    roots.push("/usr/lib/jvm");
    roots.push("/usr/java");
    roots.push("/opt/java");
  }
  return roots;
}
function discoverJdkHome(roots = candidateRoots(), javaHome = process.env.JAVA_HOME) {
  const found = [];
  if (javaHome) {
    const resolved = jdkHomeFrom(javaHome);
    if (resolved)
      found.push({ home: resolved, major: Number.MAX_SAFE_INTEGER });
  }
  for (const root of roots) {
    for (const dir of childDirs(root)) {
      const resolved = jdkHomeFrom(dir);
      if (!resolved)
        continue;
      found.push({
        home: resolved,
        major: parseMajorVersion(path5.basename(dir))
      });
    }
  }
  const usable = found.filter((c) => c.major >= MIN_JAVA_MAJOR);
  if (usable.length === 0)
    return void 0;
  usable.sort((a, b) => b.major - a.major);
  return usable[0].home;
}
var _cachedEnv;
var probeModule;
async function resolveJavaRuntimeEnv() {
  if (_cachedEnv?.trustGeneration === getProjectTrustGeneration())
    return _cachedEnv.value;
  const { toolOnPath } = probeModule ??= await import("./chunk-FQ4QN4J4.js");
  const trustGeneration = getProjectTrustGeneration();
  const javaOnPath = await toolOnPath("java");
  if (javaOnPath === true) {
    _cachedEnv = { value: void 0, trustGeneration };
    return void 0;
  }
  const home = discoverJdkHome();
  if (home) {
    const binDir = path5.join(home, "bin");
    const currentPath = process.env.PATH ?? process.env.Path ?? "";
    _cachedEnv = {
      value: {
        JAVA_HOME: home,
        PATH: binDir + path5.delimiter + currentPath
      },
      trustGeneration
    };
    return _cachedEnv.value;
  }
  if (javaOnPath === false) {
    _cachedEnv = { value: void 0, trustGeneration };
  }
  return void 0;
}

// dist/clients/lsp/server-traits.js
var ROLE_MEMBERS = {
  language: "language",
  auxiliary: "auxiliary"
};
var DEFAULT_LSP_SERVER_ROLE = "language";
function isTsgoLaunchVariant(variant) {
  return variant === "native-ts7" || variant === "effect-tsgo";
}
function isAuxiliary(bearer) {
  const declared = bearer?.role;
  const role = typeof declared === "string" && Object.hasOwn(ROLE_MEMBERS, declared) ? ROLE_MEMBERS[declared] : DEFAULT_LSP_SERVER_ROLE;
  switch (role) {
    case "auxiliary":
      return true;
    case "language":
      return false;
  }
}
var DEFAULT_RESEND_RECHECK = "unmeasured";
var DEFAULT_NOTIFY_INFLIGHT_LIMIT = 8;
var DEFAULT_REPLY_ORDERING = "unmeasured";
function serverTraits(declaration) {
  const declaredLimit = declaration.notifyInflightLimit;
  if (typeof declaredLimit === "number" && Number.isFinite(declaredLimit) && declaredLimit > 0) {
    return {
      role: declaration.role,
      notifyInflightLimit: Math.floor(declaredLimit),
      replyOrdering: declaration.replyOrdering ?? DEFAULT_REPLY_ORDERING,
      resendRecheck: declaration.resendRecheck ?? DEFAULT_RESEND_RECHECK
    };
  }
  return {
    role: declaration.role,
    notifyInflightLimit: positiveIntEnv("PI_LENS_LSP_AUX_NOTIFY_INFLIGHT", DEFAULT_NOTIFY_INFLIGHT_LIMIT),
    replyOrdering: declaration.replyOrdering ?? DEFAULT_REPLY_ORDERING,
    resendRecheck: declaration.resendRecheck ?? DEFAULT_RESEND_RECHECK
  };
}

// dist/clients/lsp/server-launch.js
import { existsSync as existsSync2, mkdirSync, readdirSync as readdirSync3 } from "node:fs";
import os3 from "node:os";
import path6 from "node:path";
function canInstall(allowInstall) {
  return allowInstall !== false && !isLspInstallDisabled();
}
var DIRECT_LSP_NEGATIVE_TTL_MS = Math.max(3e4, positiveIntEnv("PI_LENS_DIRECT_LSP_NEGATIVE_TTL_MS", 6e5));
var MAX_DIRECT_LSP_COMMAND_MISSES = 256;
var directLspCommandMisses = new BoundedFifoMap(MAX_DIRECT_LSP_COMMAND_MISSES);
function directLspCommandMissKey(command, root) {
  return `${command}\0${normalizeMapKey(root)}`;
}
var LSP_SERVICE_GENERATION_FAMILY = "lsp.service.generation";
var LSP_SERVICE_GENERATION_VERSION = 1;
function lspServiceGenerationCell() {
  let seed = 0;
  return getProcessSingleton(LSP_SERVICE_GENERATION_FAMILY, LSP_SERVICE_GENERATION_VERSION, () => ({ generation: seed }), (previous) => {
    const value = previous?.generation;
    seed = typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : 0;
  });
}
var lspLaunchAvailabilityGeneration = createGenerationSource("lsp-launch-availability", lspServiceGenerationCell);
function resetLspLaunchAvailabilityGeneration() {
  lspLaunchAvailabilityGeneration.bump();
}
function captureLspServiceGeneration() {
  return lspLaunchAvailabilityGeneration.capture();
}
function staleLaunch(generation, subject, proc) {
  if (generation.isCurrent())
    return false;
  if (proc?.process) {
    const { process: child, pid } = proc;
    void import("./chunk-LAVEPUHL.js").then(({ killProcessTree }) => killProcessTree(child, pid, { fast: true })).catch((cause) => {
      try {
        child.kill("SIGKILL");
      } catch {
      }
      recordDegradationOnce({
        kind: "lsp-stale-launch-kill-failed",
        subject,
        reason: `shutdown ladder for a stale launch failed (${String(cause)}); leader sent SIGKILL, its group is left to host exit`
      });
    });
  }
  generation.guardedWrite(subject, () => void 0);
  return true;
}
async function installEvidenceForLaunch(toolId, installed, attempt) {
  const evidence = describeInstallAttempt(attempt);
  const confirmedManagedPath = await findManagedToolBinary(toolId);
  return {
    ...evidence,
    binary: path6.basename(installed),
    ...confirmedManagedPath !== void 0 && pathsEqual(confirmedManagedPath, installed) && {
      source: "managed-dir"
    }
  };
}
function captureInstallAttempt(toolId) {
  try {
    return getInstallAttempt?.(toolId);
  } catch {
  }
  return void 0;
}
function resetDirectLspCommandAvailability() {
  directLspCommandMisses.clear();
  lspLaunchNotFoundByServer.clear();
}
var MAX_LAUNCH_NOT_FOUND_SERVERS = 64;
var lspLaunchNotFoundByServer = new BoundedFifoMap(MAX_LAUNCH_NOT_FOUND_SERVERS);
function getLspLaunchNotFound(serverId) {
  return lspLaunchNotFoundByServer.get(serverId);
}
function noteLspLaunchNotFound(serverId, serverName, tried) {
  if (tried.length === 0)
    lspLaunchNotFoundByServer.delete(serverId);
  else
    lspLaunchNotFoundByServer.set(serverId, { serverName, tried });
}
function isSimpleCommand(command) {
  return !isFullyQualified(command) && !command.includes("/") && !command.includes("\\");
}
function isDirectLspCommandTemporarilyUnavailable(command, root) {
  const key = directLspCommandMissKey(command, root);
  const miss = directLspCommandMisses.get(key);
  if (!miss)
    return false;
  const now = Date.now();
  if (miss.until <= now || miss.latch.read() !== false) {
    directLspCommandMisses.delete(key);
    return false;
  }
  if (!miss.skipLogged) {
    logSessionStart(`lsp direct command ${command} at ${root}: skipped by negative availability cache (${Math.max(0, miss.until - now)}ms remaining)`);
    miss.skipLogged = true;
  }
  return true;
}
function markDirectLspCommandUnavailable(command, root) {
  if (!isSimpleCommand(command))
    return;
  const latch = createAvailabilityLatch();
  latch.noteUnavailable("missing", "not-found");
  directLspCommandMisses.set(directLspCommandMissKey(command, root), {
    latch,
    until: Date.now() + DIRECT_LSP_NEGATIVE_TTL_MS,
    skipLogged: false
  });
}
var PI_LENS_BIN_DIR2 = path6.join(getGlobalPiLensDir(), "bin");
function bareLookupReachesUnadmittedRoot(cwd, refusals) {
  return !isLspProjectCodeAdmitted() && (refusals?.bareRefused === true || commandSearchReachesProject(cwd));
}
async function lookupManagedTool(toolId, cwd, refusals, ...ensureOptions) {
  const storeOnly = bareLookupReachesUnadmittedRoot(cwd, refusals);
  if (storeOnly) {
    const trigger = refusals?.bareRefused === true ? "a bare candidate resolved into the project and was refused" : "a PATH entry reaches a project not admitted for project code";
    recordDegradationOnce({
      kind: "lsp-registry-decision",
      subject: `store-only-repair:${toolId}`,
      reason: `LSP repair read only the pi-lens tool store: ${trigger}, so nothing was probed on PATH or installed`,
      metadata: { field: "store-only-repair", tool: toolId }
    });
  }
  logSessionStart(`lsp launch ensure-tool start tool=${toolId} cwd=${cwd} storeOnly=${storeOnly}`);
  return {
    found: await (storeOnly ? getToolPath(toolId, { storeOnly: true }) : spawnsJudgedAgainstRoot(cwd, () => ensureTool(toolId, ...ensureOptions))),
    storeOnly
  };
}
function spawnsJudgedAgainstRoot(cwd, lookup) {
  return isLspProjectCodeAdmitted() ? lookup() : withUnadmittedRootSpawns(cwd, lookup);
}
async function resolveAndLaunch(spec, allowInstall) {
  const generation = lspLaunchAvailabilityGeneration.capture();
  const toolLabel = spec.managedToolId ?? spec.candidates[spec.candidates.length - 1] ?? "unknown";
  let lastRuntimeFailure;
  const trackRuntimeFailure = (err) => {
    const message = err instanceof Error ? err.message : String(err);
    if (!hasSpawnFailureKind(err, "tool-not-found")) {
      lastRuntimeFailure = err instanceof Error ? err : new Error(message);
    }
  };
  const managedProbeStartedAt = Date.now();
  const managedCandidate = spec.managedToolId ? await findManagedToolBinary(spec.managedToolId) : void 0;
  if (staleLaunch(generation, `${toolLabel}:findManagedToolBinary`)) {
    return void 0;
  }
  const candidates = managedCandidate && !spec.candidates.includes(managedCandidate) ? [managedCandidate, ...spec.candidates] : spec.candidates;
  const candidateFailures = [];
  for (const [index, command] of candidates.entries()) {
    logLatency({
      type: "phase",
      phase: "lsp_launch_candidate_attempt",
      filePath: spec.cwd,
      durationMs: 0,
      metadata: {
        tool: toolLabel,
        command,
        index,
        totalCandidates: candidates.length,
        allowInstall: canInstall(allowInstall)
      }
    });
    logSessionStart(`lsp launch candidate attempt tool=${toolLabel} idx=${index}/${candidates.length - 1} command=${command} cwd=${spec.cwd}`);
    try {
      const proc = await launchLSP(command, spec.args, {
        cwd: spec.cwd,
        env: spec.env
      });
      if (staleLaunch(generation, `${toolLabel}:launchLSP:${command}`, proc)) {
        return void 0;
      }
      logLatency({
        type: "phase",
        phase: "lsp_launch_candidate_success",
        filePath: spec.cwd,
        durationMs: 0,
        metadata: {
          tool: toolLabel,
          command,
          index,
          source: "direct"
        }
      });
      logSessionStart(`lsp launch candidate success tool=${toolLabel} idx=${index} command=${command} source=direct`);
      if (managedCandidate !== void 0 && command === managedCandidate) {
        logAvailabilityDecision({
          tool: toolLabel,
          verdict: "available",
          outcome: "success",
          cause: "ok",
          elapsedMs: Date.now() - managedProbeStartedAt,
          latched: false,
          producer: "lsp-launch",
          classifiedBy: "probe",
          evidence: {
            binary: path6.basename(managedCandidate),
            source: "managed-dir",
            correctsLatchedRow: false
          }
        });
      }
      return { process: proc, source: "direct" };
    } catch (err) {
      if (staleLaunch(generation, `${toolLabel}:launchLSP:${command}`)) {
        return void 0;
      }
      const message = err instanceof Error ? err.message : String(err);
      candidateFailures.push({ index, command, message, err });
    }
  }
  for (const failure of candidateFailures) {
    logLatency({
      type: "phase",
      phase: "lsp_launch_candidate_failed",
      filePath: spec.cwd,
      durationMs: 0,
      metadata: {
        tool: toolLabel,
        command: failure.command,
        index: failure.index,
        error: failure.message
      }
    });
    logSessionStart(`lsp launch candidate failed tool=${toolLabel} idx=${failure.index} command=${failure.command} error=${failure.message}`);
    trackRuntimeFailure(failure.err);
  }
  if (candidateFailures.length > 0 && candidateFailures.every((failure) => hasSpawnFailureKind(failure.err, "tool-not-found"))) {
    spec.toolNotFound?.push(...candidateFailures.map((f) => f.command));
  }
  const refusals = spec.refusals ?? { refused: false, bareRefused: false };
  for (const failure of candidateFailures) {
    if (!hasSpawnFailureKind(failure.err, "trust-refused"))
      continue;
    refusals.refused = true;
    if (isSimpleCommand(failure.command))
      refusals.bareRefused = true;
  }
  const hasOnlyRepairableCandidateFailures = candidateFailures.every((failure) => hasSpawnFailureKind(failure.err, "tool-not-found") || hasSpawnFailureKind(failure.err, "trust-refused"));
  if (!hasOnlyRepairableCandidateFailures) {
    if (lastRuntimeFailure)
      throw lastRuntimeFailure;
    return void 0;
  }
  if (!canInstall(allowInstall)) {
    logSessionStart(`lsp launch install blocked tool=${toolLabel} cwd=${spec.cwd} allowInstall=${allowInstall !== false} globalDisabled=${isLspInstallDisabled()}`);
    logLatency({
      type: "phase",
      phase: "lsp_launch_install_blocked",
      filePath: spec.cwd,
      durationMs: 0,
      metadata: {
        tool: toolLabel,
        allowInstall,
        globalInstallDisabled: isLspInstallDisabled()
      }
    });
    const stored = spec.managedToolId ? await getToolPath(spec.managedToolId, { storeOnly: true }) : void 0;
    if (staleLaunch(generation, `${toolLabel}:storeOnly`) || !stored) {
      return void 0;
    }
    try {
      const proc = await launchLSP(stored, spec.args, {
        cwd: spec.cwd,
        env: spec.env
      });
      if (staleLaunch(generation, `${toolLabel}:launchLSP:stored`, proc)) {
        return void 0;
      }
      logSessionStart(`lsp launch managed success tool=${spec.managedToolId} command=${stored} source=managed storeOnly=true`);
      return { process: proc, source: "managed" };
    } catch (err) {
      if (staleLaunch(generation, `${toolLabel}:launchLSP:stored`)) {
        return void 0;
      }
      if (hasSpawnFailureKind(err, "tool-not-found"))
        return void 0;
      throw err;
    }
  }
  if (spec.managedToolId) {
    const failedCandidate = candidateFailures.at(-1);
    const classifiedFailure = classifyProbeFailure({
      error: failedCandidate?.err instanceof Error ? failedCandidate.err : void 0,
      spawnFailure: {
        kind: ["tool-not-found", "trust-refused"].find((kind) => hasSpawnFailureKind(failedCandidate?.err, kind))
      }
    }, { command: failedCandidate?.command });
    logAvailabilityDecision({
      tool: spec.managedToolId,
      verdict: "unavailable",
      outcome: classifiedFailure.outcome,
      cause: classifiedFailure.cause,
      elapsedMs: Date.now() - managedProbeStartedAt,
      latched: false,
      classifiedBy: "probe",
      producer: "lsp-launch",
      evidence: classifiedFailure.evidence
    });
    const installStartedAt = Date.now();
    const { found: installed, storeOnly } = await lookupManagedTool(spec.managedToolId, spec.cwd, refusals);
    const installAttempt = storeOnly ? void 0 : captureInstallAttempt(spec.managedToolId);
    if (staleLaunch(generation, `${toolLabel}:ensureTool`)) {
      return void 0;
    }
    logSessionStart(`lsp launch ensure-tool result tool=${spec.managedToolId} installed=${installed ? "yes" : "no"} path=${installed ?? ""}`);
    logLatency({
      type: "phase",
      phase: "lsp_launch_ensure_tool_result",
      filePath: spec.cwd,
      durationMs: 0,
      metadata: {
        tool: spec.managedToolId,
        installed: Boolean(installed),
        path: installed
      }
    });
    if (installed) {
      try {
        const proc = await launchLSP(installed, spec.args, {
          cwd: spec.cwd,
          env: spec.env
        });
        if (staleLaunch(generation, `${toolLabel}:launchLSP:managed`, proc)) {
          return void 0;
        }
        logSessionStart(`lsp launch managed success tool=${spec.managedToolId} command=${installed} source=managed`);
        logLatency({
          type: "phase",
          phase: "lsp_launch_managed_success",
          filePath: spec.cwd,
          durationMs: 0,
          metadata: {
            tool: spec.managedToolId,
            command: installed
          }
        });
        const evidence = await installEvidenceForLaunch(spec.managedToolId, installed, installAttempt);
        if (staleLaunch(generation, `${toolLabel}:managed-evidence`, proc)) {
          return void 0;
        }
        logAvailabilityDecision({
          tool: spec.managedToolId,
          verdict: "available",
          outcome: "success",
          cause: "ok",
          elapsedMs: Date.now() - installStartedAt,
          latched: false,
          classifiedBy: "caller",
          producer: "lsp-launch",
          evidence: {
            ...evidence,
            correctsLatchedRow: false
          }
        });
        return { process: proc, source: "managed" };
      } catch (err) {
        if (staleLaunch(generation, `${toolLabel}:launchLSP:managed-rejection`)) {
          return void 0;
        }
        const message = err instanceof Error ? err.message : String(err);
        logSessionStart(`lsp launch managed failed tool=${spec.managedToolId} command=${installed} error=${message}`);
        logLatency({
          type: "phase",
          phase: "lsp_launch_managed_failed",
          filePath: spec.cwd,
          durationMs: 0,
          metadata: {
            tool: spec.managedToolId,
            command: installed,
            error: message
          }
        });
        trackRuntimeFailure(err);
        const looksPathResolved = !installed.includes("/") && !installed.includes("\\");
        if (looksPathResolved && hasSpawnFailureKind(err, "tool-not-found")) {
          logSessionStart(`lsp launch managed retry force-reinstall tool=${spec.managedToolId}`);
          const reinstalled = await ensureTool(spec.managedToolId, {
            forceReinstall: true
          });
          const reinstallAttempt = captureInstallAttempt(spec.managedToolId);
          if (staleLaunch(generation, `${toolLabel}:forceReinstall`)) {
            return void 0;
          }
          if (reinstalled) {
            try {
              const proc = await launchLSP(reinstalled, spec.args, {
                cwd: spec.cwd,
                env: spec.env
              });
              if (staleLaunch(generation, `${toolLabel}:launchLSP:forceReinstall`, proc)) {
                return void 0;
              }
              logSessionStart(`lsp launch managed force-reinstall success tool=${spec.managedToolId} command=${reinstalled}`);
              logLatency({
                type: "phase",
                phase: "lsp_launch_managed_force_reinstall_success",
                filePath: spec.cwd,
                durationMs: 0,
                metadata: {
                  tool: spec.managedToolId,
                  command: reinstalled
                }
              });
              const evidence = await installEvidenceForLaunch(spec.managedToolId, reinstalled, reinstallAttempt);
              if (staleLaunch(generation, `${toolLabel}:forceReinstall-evidence`, proc)) {
                return void 0;
              }
              logAvailabilityDecision({
                tool: spec.managedToolId,
                verdict: "available",
                outcome: "success",
                cause: "ok",
                elapsedMs: Date.now() - installStartedAt,
                latched: false,
                classifiedBy: "caller",
                producer: "lsp-launch",
                evidence: {
                  ...evidence,
                  correctsLatchedRow: false
                }
              });
              return { process: proc, source: "managed" };
            } catch (retryErr) {
              logSessionStart(`lsp launch managed force-reinstall failed tool=${spec.managedToolId} error=${retryErr instanceof Error ? retryErr.message : String(retryErr)}`);
              trackRuntimeFailure(retryErr);
            }
          }
        }
      }
    }
  }
  const runtimeInstall = refusals.refused || bareLookupReachesUnadmittedRoot(spec.cwd, refusals) ? void 0 : spec.runtimeInstall;
  const runtimeAvailable = runtimeInstall ? await isCommandAvailableAsync(runtimeInstall.runtimeCommand) : false;
  if (staleLaunch(generation, `${toolLabel}:runtimeAvailability`)) {
    return void 0;
  }
  if (runtimeInstall && runtimeAvailable) {
    const ok = await spawnsJudgedAgainstRoot(spec.cwd, () => runtimeInstall.install());
    if (staleLaunch(generation, `${toolLabel}:runtimeInstall`)) {
      return void 0;
    }
    if (ok) {
      const retry = runtimeInstall.retryCandidates ?? spec.candidates;
      for (const command of retry) {
        try {
          const proc = await launchLSP(command, spec.args, {
            cwd: spec.cwd,
            env: spec.env
          });
          if (staleLaunch(generation, `${toolLabel}:launchLSP:runtime`, proc)) {
            return void 0;
          }
          return { process: proc, source: "managed" };
        } catch (err) {
          if (staleLaunch(generation, `${toolLabel}:launchLSP:runtime`)) {
            return void 0;
          }
          trackRuntimeFailure(err);
        }
      }
    }
  }
  if (lastRuntimeFailure) {
    throw lastRuntimeFailure;
  }
  return void 0;
}
async function resolveAndLaunchBundle(spec, allowInstall) {
  let runtime;
  for (const candidate of spec.runtimeCandidates) {
    if (await isCommandAvailableAsync(candidate)) {
      runtime = candidate;
      break;
    }
  }
  if (!runtime) {
    logSessionStart(`lsp launch bundle skip tool=${spec.bundleToolId}: no runtime on PATH (tried ${spec.runtimeCandidates.join(", ")})`);
    return void 0;
  }
  let bundleDir = await getToolPath(spec.bundleToolId);
  if (!bundleDir && canInstall(allowInstall)) {
    bundleDir = await ensureTool(spec.bundleToolId);
  }
  if (!bundleDir) {
    logSessionStart(`lsp launch bundle skip tool=${spec.bundleToolId}: bundle not installed (allowInstall=${allowInstall !== false})`);
    return void 0;
  }
  try {
    const proc = await launchLSP(runtime, spec.args(bundleDir), {
      cwd: spec.cwd,
      env: spec.env
    });
    logSessionStart(`lsp launch bundle success tool=${spec.bundleToolId} runtime=${runtime} bundle=${bundleDir}`);
    return { process: proc, source: "managed" };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logSessionStart(`lsp launch bundle failed tool=${spec.bundleToolId} runtime=${runtime} error=${message}`);
    return void 0;
  }
}
async function resolveAndLaunchTreeBinary(spec, allowInstall) {
  for (const command of spec.candidates) {
    try {
      const proc = await launchLSP(command, spec.args, {
        cwd: spec.cwd,
        env: spec.env
      });
      return { process: proc, source: "direct" };
    } catch {
    }
  }
  let bundleDir = await getToolPath(spec.bundleToolId);
  if (!bundleDir && canInstall(allowInstall)) {
    bundleDir = await ensureTool(spec.bundleToolId);
  }
  if (!bundleDir) {
    logSessionStart(`lsp launch tree-bin skip tool=${spec.bundleToolId}: not on PATH and bundle not installed (allowInstall=${allowInstall !== false})`);
    return void 0;
  }
  const suffix = process.platform === "win32" ? ".exe" : "";
  const binPath = path6.join(bundleDir, ...spec.binRelPath.split("/")) + suffix;
  try {
    const proc = await launchLSP(binPath, spec.args, {
      cwd: spec.cwd,
      env: spec.env
    });
    logSessionStart(`lsp launch tree-bin success tool=${spec.bundleToolId} bin=${binPath}`);
    return { process: proc, source: "managed" };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logSessionStart(`lsp launch tree-bin failed tool=${spec.bundleToolId} bin=${binPath} error=${message}`);
    return void 0;
  }
}
function nodeBinLocalCandidates(root, baseName) {
  const localBase = path6.join(root, "node_modules", ".bin", baseName);
  if (process.platform === "win32") {
    return [`${localBase}.cmd`, `${localBase}.exe`];
  }
  return [localBase];
}
function nodeBinCandidates(root, baseName) {
  return [...nodeBinLocalCandidates(root, baseName), baseName];
}
function rubyBinCandidates(baseName) {
  const candidates = [];
  const home = os3.homedir();
  const isWin = process.platform === "win32";
  const ext = isWin ? ".bat" : "";
  candidates.push(path6.join(home, ".local", "share", "mise", "installs", "ruby", "bin", `${baseName}${ext}`));
  candidates.push(path6.join(home, ".asdf", "installs", "ruby", "bin", `${baseName}${ext}`));
  if (isWin) {
    const driveRoot = path6.parse(home).root;
    for (const entry of getRubyVersionDirNamesSync(driveRoot)) {
      candidates.push(path6.join(driveRoot, entry, "bin", `${baseName}.bat`));
      candidates.push(path6.join(driveRoot, entry, "bin", baseName));
    }
  }
  return candidates;
}
function launchedServer(def) {
  const { launch, ...info } = def;
  return {
    ...info,
    async spawn(root, options) {
      const refusals = { refused: false, bareRefused: false };
      const { candidates: listed } = launch;
      const candidates = typeof listed === "function" ? spawnsJudgedAgainstRoot(root, () => listed(root, refusals)) : [...listed];
      noteLspLaunchNotFound(info.id, info.name, []);
      const generation = captureLspServiceGeneration();
      const toolNotFound = [];
      const launched = await resolveAndLaunch({
        candidates,
        args: [...launch.args],
        cwd: root,
        refusals,
        toolNotFound,
        ...launch.managedToolId !== void 0 && {
          managedToolId: launch.managedToolId
        },
        ...launch.runtimeInstall !== void 0 && {
          runtimeInstall: { ...launch.runtimeInstall }
        }
      }, options?.allowInstall);
      if (!launched)
        generation.guardedWrite(info.id + ":launch-not-found", () => noteLspLaunchNotFound(info.id, info.name, toolNotFound));
      if (!launched || launch.initialization === void 0)
        return launched;
      const initialization = launch.initialization(root);
      return initialization === void 0 ? launched : { ...launched, initialization };
    }
  };
}
function createInteractiveServer(spec) {
  return {
    orphanProcess: spec.orphanProcess,
    id: spec.id,
    name: spec.name,
    extensions: spec.extensions,
    idleEviction: "unmeasured",
    // `InteractiveServerSpec` declares no role, so the factory applies the
    // stated default rather than leaving `role` absent for each consumer to
    // read by negation (#1488). An auxiliary would declare its role on a
    // row of its own, the way the four scanner rows do.
    role: DEFAULT_LSP_SERVER_ROLE,
    root: spec.root,
    rootMarkers: spec.root.rootMarkers,
    fallbackFor: spec.fallbackFor,
    requiresProjectRoot: spec.requiresProjectRoot,
    executesProjectCode: spec.executesProjectCode,
    deviations: spec.deviations,
    ...spec.resendRecheck !== void 0 && {
      resendRecheck: spec.resendRecheck
    },
    availabilityKey: typeof spec.command === "string" && isSimpleCommand(spec.command) ? spec.command : void 0,
    async spawn(root) {
      const command = typeof spec.command === "function" ? spec.command(root) : spec.command;
      const args = typeof spec.args === "function" ? spec.args(root) : spec.args || [];
      const generation = captureLspServiceGeneration();
      if (isSimpleCommand(command) && isDirectLspCommandTemporarilyUnavailable(command, root)) {
        return void 0;
      }
      const runtimeEnv = spec.runtime === "java" ? await resolveJavaRuntimeEnv() : void 0;
      noteLspLaunchNotFound(spec.id, spec.name, []);
      try {
        const proc = await launchLSP(command, args, {
          cwd: root,
          ...runtimeEnv ? { env: runtimeEnv } : {}
        });
        const initialization = typeof spec.initialization === "function" ? spec.initialization(root) : spec.initialization;
        return { process: proc, source: "direct", initialization };
      } catch (err) {
        if (hasSpawnFailureKind(err, "tool-not-found")) {
          markDirectLspCommandUnavailable(command, root);
          generation.guardedWrite(spec.id + ":launch-not-found", () => noteLspLaunchNotFound(spec.id, spec.name, [command]));
        }
        return void 0;
      }
    }
  };
}
async function tryGoInstallGopls() {
  const isWindows2 = process.platform === "win32";
  const result = await safeSpawnAsync(isWindows2 ? "go.exe" : "go", ["install", "golang.org/x/tools/gopls@latest"], { timeout: 18e4, ignoreAmbientSignal: true });
  return !result.error && result.status === 0;
}
async function tryDotnetToolInstall(tool) {
  mkdirSync(PI_LENS_BIN_DIR2, { recursive: true });
  const result = await safeSpawnAsync("dotnet", ["tool", "install", "--tool-path", PI_LENS_BIN_DIR2, tool], { timeout: 18e4, ignoreAmbientSignal: true });
  if (!result.error && result.status === 0)
    return true;
  const stderr = result.stderr ?? "";
  if (stderr.includes("No NuGet sources are defined or enabled")) {
    logSessionStart(`lsp dotnet-install: NuGet sources missing \u2014 cannot install ${tool}. Run: dotnet nuget add source https://api.nuget.org/v3/index.json -n nuget.org`);
    return false;
  }
  const updateResult = await safeSpawnAsync("dotnet", ["tool", "update", "--tool-path", PI_LENS_BIN_DIR2, tool], { timeout: 18e4, ignoreAmbientSignal: true });
  return !updateResult.error && updateResult.status === 0;
}
function dotnetToolCandidates(tool) {
  const home = os3.homedir();
  return [
    path6.join(PI_LENS_BIN_DIR2, `${tool}.exe`),
    path6.join(PI_LENS_BIN_DIR2, tool),
    path6.join(home, ".dotnet", "tools", `${tool}.exe`),
    path6.join(home, ".dotnet", "tools", tool),
    tool
  ].filter(Boolean);
}
function binExeVariants(dir, tool, refusals) {
  const refused = (file) => isUntrustedProjectPath(file) || inUnadmittedSpawnRoot(file);
  const refuse = (file) => {
    recordProjectCommandRefusal(file);
    if (refusals)
      refusals.refused = true;
  };
  const win32 = process.platform === "win32";
  const bare = path6.join(dir, tool);
  const variants = win32 ? [path6.join(dir, `${tool}.exe`), bare] : [bare];
  const admitted = [];
  for (const candidate of variants) {
    if (existsSync2(candidate) && refused(candidate)) {
      refuse(candidate);
      continue;
    }
    if (win32 && candidate === bare) {
      const siblings = pathextSiblings(dir, tool);
      const owned = siblings.filter(refused);
      if (owned.length > 0 || refused(bare)) {
        for (const sibling of owned)
          refuse(sibling);
        continue;
      }
    }
    admitted.push(candidate);
  }
  return admitted;
}
function pathextSiblings(dir, tool) {
  const wanted = tool.toLowerCase();
  try {
    return readdirSync3(dir).filter((entry) => {
      const lower = entry.toLowerCase();
      return lower === wanted || lower.startsWith(`${wanted}.`);
    }).map((name) => path6.join(dir, name));
  } catch {
    return [];
  }
}
function goBinCandidates(tool, refusals) {
  const gopath = process.env.GOPATH?.split(path6.delimiter)[0];
  const dirs = new Set([
    [process.env.GOBIN ?? ""],
    [gopath ?? "", "bin"],
    [os3.homedir(), "go", "bin"]
  ].filter(([base]) => isFullyQualified(base)).map((parts) => path6.join(...parts)));
  return [
    tool,
    ...[...dirs].flatMap((dir) => binExeVariants(dir, tool, refusals))
  ];
}
function cargoBinCandidates(tool, refusals) {
  const cargoHome = process.env.CARGO_HOME || path6.join(os3.homedir(), ".cargo");
  return [tool, ...binExeVariants(path6.join(cargoHome, "bin"), tool, refusals)];
}
async function tryGemInstall(gem) {
  const { join: join4 } = await import("node:path");
  const binDir = join4(getGlobalPiLensDir(), "bin");
  const { mkdir: mkdir2 } = await import("node:fs/promises");
  await mkdir2(binDir, { recursive: true });
  const result = await safeSpawnAsync("gem", ["install", gem, "--bindir", binDir, "--no-document"], { timeout: 18e4, ignoreAmbientSignal: true });
  const ok = !result.error && result.status === 0;
  if (ok) {
    const sep = process.platform === "win32" ? ";" : ":";
    if (!process.env.PATH?.includes(binDir)) {
      process.env.PATH = `${binDir}${sep}${process.env.PATH ?? ""}`;
    }
  }
  return ok;
}
function createTreeBinaryServer(spec) {
  return {
    orphanProcess: {
      names: [spec.binaryName],
      images: [`${spec.binaryName}.exe`]
    },
    id: spec.id,
    name: spec.name,
    extensions: spec.extensions,
    idleEviction: spec.idleEviction ?? "unmeasured",
    ...spec.resendRecheck && { resendRecheck: spec.resendRecheck },
    // The spec declares no role, so the factory applies the stated default
    // (#1488) — see `createInteractiveServer`.
    role: DEFAULT_LSP_SERVER_ROLE,
    root: spec.root,
    spawn(root, options) {
      return resolveAndLaunchTreeBinary({
        candidates: [spec.binaryName],
        bundleToolId: spec.binaryName,
        binRelPath: spec.binRelPath,
        cwd: root,
        args: spec.args ?? []
      }, options?.allowInstall);
    }
  };
}

// dist/clients/lsp/server-roots.js
import { existsSync as existsSync3, statSync } from "node:fs";
import { readdir as readdir2, stat } from "node:fs/promises";
import os4 from "node:os";
import path7 from "node:path";
var LSP_ROOT_DECLINED = /* @__PURE__ */ Symbol("pi-lens.lsp-root-declined");
function withRootMarkers(root, markers) {
  root.rootMarkers = markers;
  return root;
}
function describeRootFallback(fallback, hosted = true) {
  const tail = "so pi-lens cannot confirm the server analysed the file";
  if (fallback.cause === "failed") {
    return `${fallback.serverName}: resolving the project root for this file failed, ${tail}`;
  }
  if (fallback.cause === "unselected") {
    return `${fallback.serverName}: found ${fallback.marker} for this file but pi-lens did not select it as the project root (a test-fixture or git-ignored directory is never used as one), ${tail}`;
  }
  const bound = !hosted && fallback.searchBound !== void 0 ? `, including a bounded search of ${fallback.searchBound} directories below it` : "";
  const none = `${fallback.serverName}: no project root found for this file (looked for ${fallback.rootMarkers.join(" / ")}${bound})`;
  return hosted ? `${none}; the server was started at the file's directory and may not have analysed it` : none;
}
async function resolveLspServerCwd(server, filePath, sessionCwd, onRootFailure, onRootFallback) {
  const stagingRoot = ephemeralStagingRoot(filePath);
  if (stagingRoot) {
    recordDegradationOnce({
      kind: "lsp-root-declined",
      subject: stagingRoot,
      reason: "LSP root declined for host pi-agent staging directory"
    });
    return void 0;
  }
  const rootMarkers = server.rootMarkers ?? server.root.rootMarkers;
  let serverRoot2;
  let rootFailed = false;
  try {
    const verdict = await server.root(filePath);
    if (verdict === LSP_ROOT_DECLINED)
      return void 0;
    serverRoot2 = verdict;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    rootFailed = true;
    onRootFailure?.(reason);
  }
  const isFileDirFallback = serverRoot2 !== void 0 && rootMarkers?.length && path7.resolve(serverRoot2) === path7.resolve(path7.dirname(filePath));
  if (!serverRoot2 || isFileDirFallback) {
    const probedMarker = onRootFallback && !rootFailed && rootMarkers?.length ? resolveToolCwd("lsp", server.id, filePath, {
      cwd: sessionCwd,
      rootMarkers,
      suppressTelemetry: true
    }).marker : void 0;
    const refusedMarker = probedMarker !== void 0 && rootMarkers?.includes(probedMarker) ? probedMarker : void 0;
    const fallbackCwd = rootMarkers?.length ? resolveToolCwd("lsp", server.id, filePath, {
      cwd: path7.dirname(path7.resolve(filePath)),
      rootMarkers
    }) : void 0;
    if (!serverRoot2) {
      recordDegradationOnce({
        kind: "tool-cwd-resolution",
        subject: server.id,
        reason: `lsp:server-root-${rootFailed ? "failed" : "fallback"}:${toDisplayPath(filePath)}`
      });
      onRootFallback?.({
        serverId: server.id,
        serverName: server.name ?? server.id,
        rootMarkers: rootMarkers ?? [],
        requiresProjectRoot: server.requiresProjectRoot === true,
        cause: rootFailed ? "failed" : refusedMarker !== void 0 ? "unselected" : "none",
        ...refusedMarker !== void 0 && { marker: refusedMarker },
        ...server.spawnNeedsProjectFile === true && {
          searchBound: PROJECT_FILE_SEARCH_MAX_DIRS
        }
      });
    }
    return fallbackCwd?.cwd;
  }
  const boundedServerRoot = enforceLspRootCeiling(serverRoot2, sessionCwd, filePath);
  return resolveToolCwd("lsp", server.id, filePath, {
    cwd: sessionCwd,
    rootMarkers,
    serverRoot: boundedServerRoot
  }).cwd;
}
var FIXTURE_ROOT_SEGMENTS = /* @__PURE__ */ new Set(["__fixtures__", "testdata"]);
var FALLBACK_PROJECT_MARKERS = [
  ".git",
  "package.json",
  "go.work",
  "go.mod",
  "Cargo.toml",
  "pyproject.toml",
  "pom.xml",
  "build.gradle",
  "build.gradle.kts",
  "mix.exs",
  "pubspec.yaml",
  "Package.swift"
];
var PROJECT_BOUNDARY_MARKERS = [
  "package.json",
  "package-lock.json",
  "pnpm-lock.yaml",
  "aube-lock.yaml",
  "yarn.lock",
  "bun.lock",
  "bun.lockb",
  "go.work",
  "go.mod",
  "Cargo.toml",
  "Cargo.lock",
  "pyproject.toml",
  "uv.lock",
  "poetry.lock",
  "Pipfile",
  "Pipfile.lock",
  "pom.xml",
  "build.gradle",
  "build.gradle.kts",
  "settings.gradle",
  "settings.gradle.kts",
  "mix.exs",
  "pubspec.yaml",
  "Package.swift",
  "buildServer.json"
];
var PYTHON_CHECKER_PYPROJECT_TABLE = String.raw`tool\.(?:pyright|basedpyright|ty)(?:\.[^\]\n]+)?`;
var LANGUAGE_BOUNDARY_MARKERS = [
  [
    "python",
    [
      "setup.py",
      "setup.cfg",
      "requirements.txt",
      ...PYTHON_CHECKER_CONFIG_FILES
    ]
  ],
  ["csharp", DOTNET_CSHARP_ROOT_MARKERS],
  ["fsharp", DOTNET_FSHARP_ROOT_MARKERS],
  ["lean", LEAN_ROOT_MARKERS],
  ["ruby", ["Gemfile"]]
];
var loggedRootCeilingClamps = /* @__PURE__ */ new Set();
var posixCaseInsensitiveByPath = /* @__PURE__ */ new Map();
function posixFilesystemIsCaseInsensitive(root) {
  const resolved = path7.resolve(root);
  const cached = posixCaseInsensitiveByPath.get(resolved);
  if (cached !== void 0)
    return cached;
  if (!existsSync3(resolved)) {
    return false;
  }
  const name = path7.basename(resolved);
  const alternate = name.toLowerCase() === name ? name.toUpperCase() : name.toLowerCase();
  let insensitive = false;
  const alternatePath = path7.join(path7.dirname(resolved), alternate);
  if (alternate !== name && existsSync3(alternatePath)) {
    try {
      const actual = statSync(resolved);
      const alternateStat = statSync(alternatePath);
      insensitive = actual.dev === alternateStat.dev && actual.ino === alternateStat.ino;
    } catch {
      insensitive = false;
    }
  }
  posixCaseInsensitiveByPath.set(resolved, insensitive);
  return insensitive;
}
function resetLSPCaseSensitivityState() {
  posixCaseInsensitiveByPath.clear();
}
function isSameOrWithin(ancestor, candidate, deps = {}) {
  const windowsShaped = isWindowsPath(ancestor) || isWindowsPath(candidate);
  const pathApi = windowsShaped ? path7.win32 : path7;
  const resolvedAncestor = pathApi.resolve(ancestor);
  const resolvedCandidate = pathApi.resolve(candidate);
  let caseInsensitive = false;
  if (!windowsShaped) {
    if (deps.caseInsensitiveProbe) {
      const cached = posixCaseInsensitiveByPath.get(resolvedAncestor);
      caseInsensitive = cached ?? deps.caseInsensitiveProbe(resolvedAncestor);
      if (cached === void 0) {
        posixCaseInsensitiveByPath.set(resolvedAncestor, caseInsensitive);
      }
    } else {
      caseInsensitive = posixFilesystemIsCaseInsensitive(resolvedAncestor);
    }
  }
  const fold = windowsShaped || caseInsensitive;
  const form = (resolved) => {
    const slashed = windowsShaped ? toPosix(resolved) : resolved;
    return fold ? slashed.toLowerCase() : slashed;
  };
  return isWithinForm(form(resolvedCandidate), form(resolvedAncestor));
}
function enforceLspRootCeiling(root, sessionCwd, filePath) {
  const windowsShaped = isWindowsPath(root) || isWindowsPath(sessionCwd);
  const pathApi = windowsShaped ? path7.win32 : path7;
  const resolvedRoot = pathApi.resolve(root);
  const resolvedCwd = pathApi.resolve(sessionCwd);
  if (filePath && !isSameOrWithin(resolvedCwd, pathApi.resolve(filePath)) && !isUnderDir(filePath, resolvedCwd)) {
    return resolvedRoot;
  }
  if (isSameOrWithin(resolvedCwd, resolvedRoot) || isUnderDir(resolvedRoot, resolvedCwd))
    return resolvedRoot;
  const logKey = `${normalizeMapKey(resolvedCwd)}:${normalizeMapKey(resolvedRoot)}`;
  if (!loggedRootCeilingClamps.has(logKey)) {
    loggedRootCeilingClamps.add(logKey);
    logSessionStart(`lsp root clamped to session cwd: candidate=${resolvedRoot} cwd=${resolvedCwd}`);
  }
  return resolvedCwd;
}
async function hasProjectBoundaryMarker(dir, server) {
  if (await markerExists(dir, ".git"))
    return true;
  const markers = [
    ...PROJECT_BOUNDARY_MARKERS,
    ...LANGUAGE_BOUNDARY_MARKERS.flatMap(([language, scoped]) => {
      const extensions = extensionsForLanguage(language);
      return server.extensions.some((extension) => extensions.includes(extension)) ? scoped : [];
    })
  ];
  for (const marker of markers) {
    if (await markerExists(dir, marker))
      return true;
  }
  return false;
}
function pathSegments(dir) {
  const parsed = path7.parse(path7.resolve(dir));
  return path7.relative(parsed.root, path7.resolve(dir)).split(path7.sep).filter(Boolean).map((segment) => segment.toLowerCase());
}
function hasFixtureConvention(dir) {
  const segments = pathSegments(dir);
  if (segments.some((segment) => FIXTURE_ROOT_SEGMENTS.has(segment)))
    return true;
  return segments.some((segment, index) => segment === "tests" && segments[index + 1] === "fixtures");
}
function hasAtomicStageSegment(dir) {
  return pathSegments(dir).some((segment) => STAGE_TMP_PATTERN.test(segment));
}
async function findGitBoundary(dir, memo) {
  const visited = [];
  let found;
  for (const current of walkUpDirs(dir, { spelling: true })) {
    const key = normalizeMapKey(current);
    if (memo?.has(key)) {
      found = memo.get(key);
      break;
    }
    visited.push(key);
    if (await markerExists(current, ".git")) {
      found = current;
      break;
    }
  }
  for (const seen of visited)
    memo?.set(seen, found);
  return found;
}
async function isExcludedLspRoot(dir, gitBoundaries) {
  const candidate = path7.resolve(dir);
  if (hasFixtureConvention(candidate) || hasAtomicStageSegment(candidate))
    return true;
  const gitRoot = await findGitBoundary(candidate, gitBoundaries);
  if (!gitRoot || gitRoot === candidate)
    return false;
  if (getProjectIgnoreGlobs(gitRoot).length === 0)
    return false;
  return isPathIgnoredByProject(candidate, gitRoot, true);
}
async function nearestNonExcludedFallbackRoot(candidate, stopDir) {
  const startDir = path7.resolve(candidate);
  const fsRoot = path7.parse(startDir).root;
  let nearestAllowed;
  const gitBoundaries = /* @__PURE__ */ new Map();
  for (const current of walkUpDirs(startDir, { spelling: true })) {
    if (!await isExcludedLspRoot(current, gitBoundaries)) {
      nearestAllowed ??= current;
      if (await markerExists(current, ...FALLBACK_PROJECT_MARKERS))
        return current;
    }
    if (normalizeEphemeralMapKey(current) === stopDir)
      break;
  }
  if (stopDir !== void 0)
    return nearestAllowed ?? startDir;
  return nearestAllowed ?? fsRoot;
}
function piAgentExtensionsRootKey(file) {
  const dirKey = normalizeEphemeralMapKey(path7.dirname(path7.resolve(file)));
  const marker = "/.pi/agent/extensions";
  const index = dirKey.indexOf(marker);
  if (index === -1)
    return void 0;
  return dirKey.slice(0, index + marker.length);
}
function IgnoreHomeRoot(primary) {
  return withRootMarkers(async (file) => {
    const root = await primary(file);
    if (root === LSP_ROOT_DECLINED)
      return root;
    if (!root)
      return void 0;
    return isAtOrAboveHomeDir(realpathOrResolve(root), realpathOrResolve(os4.homedir())) ? void 0 : root;
  }, primary.rootMarkers ?? []);
}
function PriorityRoot(markerGroups, excludePatterns, stopDir) {
  const resolvers = markerGroups.map((markers) => NearestRoot(markers, excludePatterns, stopDir));
  return withRootMarkers(async (file) => {
    for (const resolve5 of resolvers) {
      const root = await resolve5(file);
      if (root)
        return root;
    }
    return void 0;
  }, markerGroups.flat());
}
var FileDirRoot = async (file) => {
  const candidate = path7.resolve(path7.dirname(file));
  return nearestNonExcludedFallbackRoot(candidate, piAgentExtensionsRootKey(file));
};
function declinesLooseFileRoot(server, root) {
  if (server.looseFileRoot !== "decline")
    return false;
  return isAtOrAboveHomeDir(realpathOrResolve(root), realpathOrResolve(os4.homedir()));
}
var PROJECT_FILE_SEARCH_MAX_DIRS = 128;
async function declinesProjectlessRoot(server, root) {
  if (server.spawnNeedsProjectFile !== true)
    return false;
  const markers = server.rootMarkers ?? server.root.rootMarkers ?? [];
  const queue = [root];
  for (let visited = 0; visited < PROJECT_FILE_SEARCH_MAX_DIRS; visited++) {
    const dir = queue.shift();
    if (dir === void 0)
      break;
    if (await markerExists(dir, ...markers))
      return false;
    for (const entry of await readDirEntriesSafeAsync(dir)) {
      if (visited + queue.length + 1 >= PROJECT_FILE_SEARCH_MAX_DIRS)
        break;
      if (entry.isDirectory() && !isExcludedDirName(entry.name)) {
        queue.push(path7.join(dir, entry.name));
      }
    }
  }
  return true;
}
function RootWithFallback(primary, fallback = FileDirRoot) {
  return withRootMarkers(async (file) => {
    const primaryRoot = await primary(file);
    if (primaryRoot)
      return primaryRoot;
    return fallback(file);
  }, primary.rootMarkers ?? []);
}
function WorkspacePriorityRoot(markerGroups, excludePatterns) {
  return withRootMarkers(async (file) => PriorityRoot(markerGroups, excludePatterns, process.cwd())(file), markerGroups.flat());
}
function serverRoot(id, hoist) {
  const rule = lspRootRule(id);
  if (!rule)
    throw new Error(`no root rule for LSP server ${id}`);
  if (rule.anchor === "workspace" !== (hoist !== void 0))
    throw new Error(`LSP server ${id}: a workspace row takes a hoist, and only it does`);
  const groups = rule.markers.map((group) => [...group]);
  const climb = hoist ? hoist(rule.markers) : rule.bound === "session" ? WorkspacePriorityRoot(groups) : groups.length === 1 ? NearestRoot(groups[0]) : PriorityRoot(groups);
  const home = rule.home === "refuse" ? IgnoreHomeRoot(climb) : climb;
  if (!rule.fallback)
    return home;
  const nearest = rule.fallback.nearest;
  return RootWithFallback(home, nearest ? RootWithFallback(NearestRoot([...nearest])) : void 0);
}
function isPermissionFsError(err) {
  const code = err?.code;
  return code === "EACCES" || code === "EPERM";
}
function markerProbeDir(dir, pattern) {
  const normalized = toPosix(pattern);
  const slash = normalized.lastIndexOf("/");
  const parentPattern = slash >= 0 ? normalized.slice(0, slash) : "";
  return parentPattern ? path7.join(dir, ...parentPattern.split("/").filter(Boolean)) : dir;
}
async function probeMarker(dir, pattern) {
  if (!pattern.includes("*")) {
    try {
      await stat(path7.join(dir, pattern));
      return { found: true };
    } catch (err) {
      return {
        found: false,
        ...isPermissionFsError(err) && {
          denied: `lsp root marker skipped: permission error stat ${path7.join(dir, pattern)}`
        }
      };
    }
  }
  const normalized = toPosix(pattern);
  const slash = normalized.lastIndexOf("/");
  const basenamePattern = slash >= 0 ? normalized.slice(slash + 1) : normalized;
  if (!basenamePattern)
    return { found: false };
  const targetDir = markerProbeDir(dir, normalized);
  try {
    const entries = await readdir2(targetDir, { withFileTypes: true });
    return { found: direntsHaveMarkerGlobMatch(entries, basenamePattern) };
  } catch (err) {
    return {
      found: false,
      ...isPermissionFsError(err) && {
        denied: `lsp root marker skipped: permission error read ${targetDir}`
      }
    };
  }
}
async function* markerHits(dir, patterns) {
  const probes = patterns.map((pattern) => ({
    pattern,
    probe: probeMarker(dir, pattern)
  }));
  for (const { pattern, probe } of probes) {
    const { found, denied } = await probe;
    if (denied)
      logSessionStart(denied);
    if (found)
      yield pattern;
  }
}
async function markerExists(dir, ...patterns) {
  return !(await markerHits(dir, patterns).next()).done;
}
var rootMtimeBound = (label) => ({
  ms: HOOK_WALL_BUDGET_MS.tool_result_edit,
  signal: void 0,
  hook: "tool_result_edit",
  label
});
function NearestRoot(includePatterns, excludePatterns, stopDir, rank) {
  const cache = /* @__PURE__ */ new Map();
  const inFlight = /* @__PURE__ */ new Map();
  const subdirPatterns = [];
  for (const pattern of [...includePatterns, ...excludePatterns ?? []]) {
    if (markerProbeDir("", pattern))
      subdirPatterns.push(pattern);
  }
  return withRootMarkers(async (file) => {
    const identity = realpathOrResolve(file);
    const startDir = path7.dirname(identity);
    const dirKey = normalizeEphemeralMapKey(startDir);
    const cached = cache.get(dirKey);
    if (cached !== void 0 && Date.now() - cached.walkedAt < FRESHNESS_CADENCE_MS && await bounded(dirMtimesStillFreshAsync(cached.probedDirs), rootMtimeBound("lsp-root-memo-freshness")) === true)
      return cached.root;
    const flying = inFlight.get(dirKey);
    if (flying)
      return flying;
    const probedDirs = [];
    const walkedAt = Date.now();
    const promise = (async () => {
      const remembered = [];
      const fsRoot = path7.parse(startDir).root;
      const stop = stopDir ? realpathOrResolve(stopDir) : fsRoot;
      let cwdIdentity;
      const strictlyAboveCwd = (dir) => {
        cwdIdentity ??= realpathOrResolve(process.cwd());
        return (relativeInside(dir, cwdIdentity) ?? "") !== "";
      };
      for (const currentDir of walkUpDirs(startDir)) {
        if (stop !== fsRoot && relativeInside(stop, currentDir) === void 0) {
          break;
        }
        const stepDirs = [
          currentDir,
          ...subdirPatterns.map((pattern) => markerProbeDir(currentDir, pattern))
        ];
        const stepRecords = await bounded(dirMtimeRecordsAsync(stepDirs), rootMtimeBound("lsp-root-walk-dir-mtimes"));
        probedDirs.push(...stepRecords ?? unknownDirMtimeRecords(stepDirs));
        if (excludePatterns && await markerExists(currentDir, ...excludePatterns))
          continue;
        for await (const pattern of markerHits(currentDir, includePatterns)) {
          if ((pattern !== ".git" || currentDir !== realpathOrResolve(os4.tmpdir())) && !await isExcludedLspRoot(currentDir)) {
            if (rank && (strictlyAboveCwd(currentDir) || !await rank.outranks(currentDir, pattern))) {
              remembered.push(currentDir);
              continue;
            }
            let root = currentDir;
            for (const dir of remembered) {
              if (await rank?.keepsOwnRoot?.(dir)) {
                root = dir;
                break;
              }
            }
            return enforceLspRootCeiling(root, process.cwd(), identity);
          }
        }
        if (currentDir === stop || currentDir === fsRoot) {
          break;
        }
      }
      return remembered[0] === void 0 ? void 0 : enforceLspRootCeiling(remembered[0], process.cwd(), identity);
    })();
    inFlight.set(dirKey, promise);
    try {
      const result = await promise;
      if (result !== void 0 && !probedDirs.some((r) => dirMtimeIsRacy(r.mtimeMs, walkedAt)))
        cache.set(dirKey, { root: result, probedDirs, walkedAt });
      return result;
    } finally {
      inFlight.delete(dirKey);
    }
  }, includePatterns);
}
var createRootDetector = NearestRoot;
function sessionHoistCeiling(sessionCwd, file) {
  return isSameOrWithin(path7.resolve(sessionCwd), path7.resolve(file)) || isUnderDir(file, sessionCwd) ? realpathOrResolve(sessionCwd) : void 0;
}
function stripXmlComments(content) {
  let result = content;
  let previous;
  do {
    previous = result;
    result = result.replace(/<!--[\s\S]*?-->/g, "");
  } while (result !== previous);
  return result;
}

// dist/clients/lsp/wait-policy/strategies.js
import { createRequire } from "node:module";
var _require = createRequire(import.meta.url);
var FIRST_EMPTY_ANSWER_HOLD_MS = positiveIntEnv("PI_LENS_LSP_FIRST_ANSWER_HOLD_MS", 400);
function astGrepNativePackageName(platform, arch) {
  switch (platform) {
    case "win32":
      if (arch === "x64")
        return "@ast-grep/cli-win32-x64-msvc";
      if (arch === "arm64")
        return "@ast-grep/cli-win32-arm64-msvc";
      if (arch === "ia32")
        return "@ast-grep/cli-win32-ia32-msvc";
      return void 0;
    case "darwin":
      if (arch === "arm64")
        return "@ast-grep/cli-darwin-arm64";
      if (arch === "x64")
        return "@ast-grep/cli-darwin-x64";
      return void 0;
    case "linux":
      if (arch === "x64")
        return "@ast-grep/cli-linux-x64-gnu";
      if (arch === "arm64")
        return "@ast-grep/cli-linux-arm64-gnu";
      return void 0;
    default:
      return void 0;
  }
}
function resolveAstGrepNativeExe(platform = process.platform, arch = process.arch) {
  const pkgName = astGrepNativePackageName(platform, arch);
  if (!pkgName)
    return void 0;
  const binaryName = platform === "win32" ? "ast-grep.exe" : "ast-grep";
  try {
    return _require.resolve(`${pkgName}/${binaryName}`);
  } catch {
    return void 0;
  }
}
var SERVER_DIAGNOSTIC_STRATEGIES = {
  typescript: {
    seedFirstPush: false,
    pullRetryBudgetMs: 0,
    debounceMs: 50,
    aggregateWaitMs: 1e3,
    expectSemanticSecondPush: false,
    // #4615: NO `emptyFirstPublish` marker. Measured 2026-10-20 over a raw
    // JSON-RPC wire against typescript-language-server@5.3.0 with
    // typescript@5.9.3: the DIRTY fixture's first publish already carries
    // the finding (code 2322) — `direct`, so holding it can only delay the
    // answer — and a CLEAN file's only publish is an EMPTY settled answer
    // (one publish, nothing after it, nothing on the edit). The hold
    // swallows that answer, so a first clean touch stays unconfirmed and
    // spends the full `aggregateWaitMs` budget for a verdict the server had
    // already sent. The `empty-first` this row used to carry was measured on
    // the `typescript-clean` fixture, whose publish trace was scoped by
    // server id alone while five live fixtures share "typescript": a foreign
    // client's late publish decided the class (#4615). The axis is defined on
    // a DIRTY file and docs/lsp-capability-matrix.md now records this row's
    // measured `direct`; a `clean: true` fixture can never be its source.
    // Tier 3 (#458): typescript-language-server publishes nothing on a
    // clean→clean edit (docs/lsp-capability-matrix.md, re-confirmed
    // 2026-07-12). It's the lone core-set tier-3 server, which is exactly
    // why the cascade lane's in-lane wait is worth skipping for it
    // specifically. Applies to the CLASSIC server only (#524/#529/#558/#5348)
    // — TS7's native `tsc --lsp --stdio` variant shares this
    // "typescript" server id; `getStrategy` answers it with
    // NATIVE_TS7_DIAGNOSTIC_STRATEGY and wait-policy/classification.ts's
    // classifier checks the live snapshot's launchVariant, so neither
    // applies this flag to a native-ts7 instance.
    silentOnClean: true,
    // #6172: loaded p99 8,772 ms x 1.5, rounded up to 100 ms (60 cold
    // touches, idle host contention included); the 120-sample table is
    // tests/fixtures/lsp-wait-measurements/typescript-6172.json, pinned by
    // tests/clients/lsp/server-strategies.test.ts.
    coldSpawnSyncConfirmMs: 13200
  },
  // rust (rust-analyzer) has NO row on purpose (#5485). The row that stood
  // here was keyed `rust-analyzer`, the display name, not the registry id, so
  // it never applied and rust (a `mode=pull` server) waited on
  // DEFAULT_STRATEGY; its 3000 / 500 / second-push values were a design
  // guess (commit 3bf9ff93b), never measured. Re-keyed as they were, a cold
  // `lsp_touch_file` still reads clean: 0 of 5 cold touches returned the
  // fixture's type error at 3000 / 500 (and 0 of 5 on the default), because
  // rust-analyzer answers an EMPTY authoritative report for ~0.4 s and the
  // finding lands at 3.6-3.9 s. The `lsp_diagnostics` route differs only in
  // degree (review r1, default: 3 of 5 cold runs found it, 2 returned clean).
  // Only a pull-retry budget above that catches it (7000 / 6000: 3 of 3 on the
  // touch seam), and the retry loop cannot tell a clean file from a loading
  // one, so every clean touch then pays the whole budget (6.7-6.9 s vs 0.9 s
  // on the touch seam; 12.6-12.8 s vs 1.1-1.7 s on `lsp_diagnostics`). That
  // trade is a maintainer decision, not a key rename. #5487 closed the false
  // clean without it: the client asks rust-analyzer for
  // `experimental/serverStatus` and holds a pull to its `quiescent` flag, so
  // a cold touch is inconclusive (`server-loading`), never clean. Raw numbers:
  // tests/fixtures/lsp-wait-measurements/rust-5485.json.
  // #6094: the row below moves NO timing field — every value is
  // DEFAULT_STRATEGY's, the values #5485 measured. It exists only to
  // declare the progress trait: rust-analyzer's flycheck publishes the
  // cargo-check error 2.4-7.6 s after the pull already answered empty
  // (12/12 runs without clippy), bracketed by `$/progress`
  // `rust-analyzer/flycheck/0` begin/end. Declaring the trait makes an
  // empty answer under an active token read not-finished instead of
  // clean, and marks the pair for the one late-primary reader; it adds
  // no inline wait (the #5485 trade above stays refused).
  rust: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    workDoneProgress: true,
    progressBeginGraceMs: 1500
  },
  // #6634: every timing field is DEFAULT_STRATEGY's; only the hold moves.
  expert: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    emptyUntilRefreshed: {
      notice: "$/progress",
      progressTitle: "Finding Completion Candidates"
    }
  },
  // PythonServer (pyright / basedpyright) — openFilesOnly mode: lazy per-file
  // analysis, startup similar to jedi. seedFirstPush: true because pyright's
  // first publishDiagnostics after didOpen is the complete result for that file.
  python: {
    seedFirstPush: true,
    pullRetryBudgetMs: 0,
    debounceMs: 100,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false
  },
  // jedi-language-server is push-only (no pull diagnostics) and its FIRST
  // publishDiagnostics is the complete result (seedFirstPush). But that first
  // push lands just after didOpen+~1s on cold start (Python/parso import) —
  // measured ~1011ms — so a 1000ms aggregate budget misses it by a hair and
  // returns zero. 3000ms gives cold-start headroom without stalling the warm path.
  "python-jedi": {
    seedFirstPush: true,
    pullRetryBudgetMs: 0,
    debounceMs: 100,
    aggregateWaitMs: 3e3,
    expectSemanticSecondPush: false
  },
  // #6503: every timing field is DEFAULT_STRATEGY's; only the hold moves.
  swift: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    emptyUntilRefreshed: {
      notice: "workspace/diagnostic/refresh",
      rootFile: "Package.swift",
      createdSuffix: ".swift"
    }
  },
  // Opengrep security scanner (cross-language LSP). It pushes an EMPTY result
  // during the one-time rule-load window at startup, then the real scan after
  // `semgrep/rulesRefreshed` — so never seed the first push, and hold that
  // empty publish (`emptyUntilRefreshed`, #4763): without the hold it
  // ended the touch as "answered" and the findings arrived after the wait.
  // Push-only (no pull
  // diagnostics). Warm per-file scan ~1.3s; the first touch in a session may
  // also pay rule-load (~3.5s cold). aggregateWaitMs is 3500: it's this
  // server's OWN deadline, bounded by the per-edit caller cap as a ceiling
  // (#242), so on a 2500ms-capped edit opengrep waits min(2500, 3500)=2500
  // and on uncapped paths it gets its full 3500. 3500 covers warm and most
  // cold; a cold scan that overruns isn't lost — late diagnostics are cached
  // and surface on the next unchanged-content read through the content-bound
  // auxiliary carry-over path.
  opengrep: {
    seedFirstPush: false,
    pullRetryBudgetMs: 0,
    debounceMs: 250,
    aggregateWaitMs: 3500,
    expectSemanticSecondPush: false,
    // Opengrep re-scans only on a fresh didOpen — didChange is a no-op for it.
    reopenOnResync: true,
    rescansOnSave: true,
    emptyUntilRefreshed: { notice: "semgrep/rulesRefreshed" }
  },
  // ast-grep structural linter (sgconfig-gated auxiliary LSP). Push-only,
  // compiles the project rules on the first scan of a session, and — like
  // Opengrep — is re-synced via didClose+didOpen so edits trigger a re-scan.
  // Conservative budget until measured against real projects (#239).
  // ast-grep re-scans on didChange (verified: toggling the violation count
  // 3→1→4→2 returns the correct fresh count each touch, with matching doc
  // versions), so reopen isn't needed and didChange is the lighter path.
  // aggregateWaitMs is 1800: its warm scan is ~1.3s, so 1000 was under-budgeted
  // (only masked before because the old with-auxiliary deadline was a global
  // max() floor; now each server has its own caller-cap-bounded deadline, #242,
  // so the budget must actually cover the scan).
  "ast-grep": {
    seedFirstPush: false,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 1800,
    expectSemanticSecondPush: false,
    reopenOnResync: false
  },
  // zizmor (GitHub Actions security scanner, auxiliary LSP #272). Push-only
  // (no pull diagnostics). Its audit set is compiled-in — there's no rule-load
  // window like Opengrep — so the FIRST publishDiagnostics after didOpen IS the
  // complete result: seedFirstPush. It re-scans on didChange (FULL sync), so no
  // reopen-on-resync. A native single-workflow audit is sub-second offline;
  // online mode may add a GitHub-API round-trip, so 2000ms gives headroom
  // (bounded by the per-edit caller cap as a ceiling, #242), and any late online
  // finding can surface on the next unchanged-content read through the
  // content-bound auxiliary carry-over path.
  zizmor: {
    seedFirstPush: true,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 2e3,
    expectSemanticSecondPush: false,
    reopenOnResync: false,
    // #3548: zizmor@main `crates/zizmor/src/lsp.rs` `initialized()`
    // registers `textDocument/didSave` DYNAMICALLY (`include_text: true`),
    // and `did_save` re-audits and republishes with `version: None` — the
    // same surplus shape as opengrep's static save rescan (#3482). This is
    // presently INERT: `applyDynamicCapabilities` (client.ts) does not map
    // a dynamic didSave registration to anything, and `negotiateSaveOptions`
    // (sync-kind.ts) reads only the static `initialize` reply, so
    // `state.saveOptions` never gets set for zizmor and `sendDidSave` never
    // fires (its `if (!save) return;` guard). Set now anyway, measured
    // fact style (like `silentOnClean`'s launch-variant scoping above): the
    // day dynamic registration is honoured, this is the correct value with
    // no further plumbing, and `expectSaveRescan`/`rescansOnSave`'s
    // counting logic does not care how `saveOptions` got set — proven by
    // `ZIZMOR-SAVE-RESCAN-EXPECTED` in
    // tests/clients/lsp/late-auxiliary-findings.test.ts, which sets
    // `state.saveOptions` directly (the same shape as the pre-existing
    // `SAVE-RESCAN-EXPECTED` opengrep test) rather than through the
    // unbuilt dynamic-capability path.
    rescansOnSave: true
  },
  // docker-language-server (the primary `docker-official` alternate, #5961).
  // Deviation, measured on v0.20.1 with a real buildx: after `didOpen` it
  // publishes on `didChange` only when its finding set changes (open BAD:
  // v0, one row; BAD plus a newline: silent; GOOD: v2, none; GOOD plus a
  // newline: silent; BAD: v4, one row), and no capability declares that.
  // pi-lens clears its cache on resync, so an unchanged set reads as lost;
  // close+reopen publishes each time. Its `didClose` publishes a
  // version-less empty set while every lint carries a version, so
  // `publishesOnClose` drops that set before it can answer the reopen.
  // The other fields are DEFAULT_STRATEGY's: nothing else was measured.
  "docker-official": {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    reopenOnResync: true,
    publishesOnClose: true
  },
  // typos (source-code spell checker, auxiliary LSP #283). Push-only (no pull
  // diagnostics). Its dictionary is compiled in — there's NO rule-load window
  // like Opengrep — so the FIRST publishDiagnostics after didOpen IS the
  // complete result: seedFirstPush. It re-scans on didChange (FULL sync), so no
  // reopen-on-resync. A native single-file spell scan is sub-100ms, so the seed
  // arrives near-instantly; aggregateWaitMs is a generous ceiling (bounded by
  // the per-edit caller cap, #242) that the early seed resolves well under.
  typos: {
    seedFirstPush: true,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    reopenOnResync: false,
    // #3548: see `publishesOnClose`'s doc comment above — typos'
    // `did_close` always publishes an empty, version-less set.
    publishesOnClose: true
  },
  // fallow (dead-code scanner, auxiliary LSP #6173). Push-only. Measured
  // against fallow-lsp 3.37.0 over raw stdio and through the production
  // touch seam: it publishes on first open and on `didSave` only, never
  // on `didChange` (identical, newline-only and semantic changes all
  // silent for 3 s; close+reopen silent 3.5 s), and a `didSave` publishes
  // at the current version 577-600 ms later. It advertises the bare-
  // number sync shape (`textDocumentSync: 1`), which carries no save
  // options, so `negotiateSaveOptions` honours `changeAnsweredOnSave`
  // for that shape (sync-kind.ts); a saved touch then sends the save
  // through the ordinary #3405 path. NOT `rescansOnSave`: fallow's save
  // publish answers the change's own send, so counting it as additional
  // leaves a timed-out touch's mark expecting a second publication
  // that never comes (#6173 r2).
  // seedFirstPush: the open publish already carries the complete set
  // (one `unused-export` finding, version 1, in the raw probe).
  // aggregateWaitMs stays at the 1500 default: the measured save-to-
  // publish latency fits inside it with margin.
  fallow: {
    seedFirstPush: true,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    changeAnsweredOnSave: true
  },
  // marksman (Markdown LSP, #274). Push-based; native binary so the per-file
  // parse is fast, but its value is CROSS-file (broken intra-repo links,
  // missing anchors/heading refs) which needs the workspace index — so the
  // first push after didOpen can be empty before indexing completes. Don't
  // seed it (like opengrep/rust-analyzer); a modest 1500ms aggregate covers
  // warm edits, and any late cross-file finding surfaces on the next touch.
  marksman: {
    seedFirstPush: false,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    // #645: a full-tree sweep opens every markdown file, all racing the
    // SAME one-time workspace index build — pay the 1500ms budget once
    // per sweep (the first markdown file touched), not once per file.
    // 250ms covers a warm per-file publish (native binary, fast parse)
    // once the index has already had a full aggregateWaitMs window.
    workspaceIndexing: true,
    workspaceIndexingWarmWaitMs: 250,
    // #799 / run 35914033696: marksman is push-only and publishes NOTHING on
    // a clean transition — there is no pull fallback and no sync-confirm protocol (unlike
    // typescript's tsserver commands), so a clean markdown file's touch
    // waits its full budget with zero signal either way. Marking it
    // `silentOnClean` lets the generic push-only clean-confirm gate
    // (`touchFile`, the `classifyCascadeWaitTier`-driven fallback next to
    // the tsserver sync-confirm block) treat "no publish within budget,
    // notify succeeded" as CONFIRMED clean instead of inconclusive/timed
    // out — closing the observed 2x20s-per-sweep burn on clean markdown
    // (evidence: agents.md timed out at 20009ms/20014ms on both the
    // warm-up attempt and its retry, with zero diagnostics either time).
    silentOnClean: true,
    // #6161 F2: warm DIRTY publish latency through the production
    // touch path on a 210-file copy of this repo's Markdown, 30 samples
    // each for 1-finding and ~200-finding edits, idle and under bounded
    // CPU load (MEASUREMENT.md): loaded p99 856 ms across the realistic
    // cells. 1300 ms = that p99 x 1.5, rounded up. Residual: a very
    // large finding set publishing past 1300 ms reads clean until the
    // next touch (findings surface then; not lost). Raw numbers:
    // tests/fixtures/lsp-wait-measurements/marksman-6161.json.
    silentQuietWindowMs: 1300
  },
  // cue lsp serve (#1522, #1519, #1520). Measured directly against the real
  // v0.17.1 binary (`getWorkspaceDiagnosticsSupport` reports
  // `mode: "push-only"`; no pull support advertised).
  //
  // It reports load/parse (syntax) errors as you type, but leaves
  // conflicting-value/constraint-failure (evaluation) errors to `cue vet`
  // — the #1522 cue-vet auxiliary runner covers that gap. So the syntax
  // diagnostics this strategy governs are a REAL but PARTIAL signal, not
  // full CUE validation.
  //
  // The repaired clean-signal probe measured cue as publishing a versioned
  // clean-transition set (run 35914033696), so this marker stays absent:
  // the cascade must retain its normal early-publish path.
  //
  // seedFirstPush: true — the one cold-open case that DOES publish (a
  // file that is already broken) sends the complete single diagnostic on
  // its first push; there is no observed partial-then-complete sequence to
  // wait out.
  //
  // aggregateWaitMs: 2000 covers the measured warm edit-to-publish latency
  // (~930ms, syntax reparse) with margin; a cold spawn's first push (~2.1s
  // end-to-end including process start) is bounded separately by
  // maxClientWaitMs, not this per-diagnostics budget.
  // intelephense (php, #3310). Measured directly against the real v1.18.5
  // binary over a raw JSON-RPC session answering `workspace/configuration`
  // the way pi-lens does (2026-09-23, linux):
  //
  //   +284ms  initialize response — NO diagnosticProvider (push-only)
  //   +295ms  publishDiagnostics diags=0  version=undefined   <- pre-index
  //   +301ms  indexingStarted
  //   +689ms  indexingEnded
  //   +696ms  publishDiagnostics diags=2  version=undefined   <- the answer
  //
  // so `emptyFirstPublish: "indexing"`: the first publish is an artifact of
  // the cold index, not an answer. The same session on a genuinely CLEAN
  // file publishes `[]` at +304ms and `[]` AGAIN at +663ms (right after
  // `indexingEnded`), which is what lets the held publish be released by
  // the server's own second publish instead of by a timer — and a WARM
  // touch (a second file, index already built) publishes the real set
  // FIRST at +5ms, so the hold costs nothing once the session is warm.
  //
  // seedFirstPush: false — the measurement above is the direct refutation
  // of "the first push is complete" for this server.
  // pullRetryBudgetMs: 0 — no pull provider is advertised at all.
  // aggregateWaitMs: 8000 — the budget must cover the cold index window,
  // which is what the second (real) publish waits on: ~0.4s for a 139-file
  // index on the dev box, ~5s on the nightly ubuntu runner (#3217's
  // transcript). Per-edit callers cap this as a CEILING (#242), so an
  // interactive edit still waits only its own cap; the uncapped paths (the
  // tool-smoke LSP gate, which itself caps at 8000ms) get the full budget,
  // and the cold index is paid once per session, not once per touch.
  php: {
    seedFirstPush: false,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 8e3,
    expectSemanticSecondPush: false,
    emptyFirstPublish: "indexing",
    // #3484: the fence reply (+2..4 ms) precedes the publish (~+1 s).
    diagnosticsFence: "reply-first"
  },
  // terraform-ls: NO `emptyFirstPublish` marker (#4615). The earlier
  // `empty-first` reading (2026-09-27..29, and the nightlies 2026-10-17..20)
  // came from a probe that counted terraform-ls's EMPTY set for the
  // WORKSPACE DIRECTORY URI. terraform-ls publishes that set in the same
  // ~1 ms burst as the file's own finding, and the probe's drainer kept rows
  // by server id only, so the directory row was read as the file's first
  // publish. Scoped to the fixture's own document, the first publish carries
  // the finding: `direct` (terraform-ls 0.39.0, 16/16 cold runs). The hold
  // was also a no-op for a dirty file: the one-shot hold is spent on the
  // directory row or an unrelated `.tf` file, never on the finding. On a
  // clean `.tf` file it could swallow the file's own `[]`, which costs a
  // wait to the ceiling (inferred from code, not probed).
  terraform: {
    seedFirstPush: false,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false
  },
  // yaml-language-server (#3484): the default strategy plus the measured
  // fence order — reply +3..6 ms, publish +207..242 ms after didChange.
  yaml: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    diagnosticsFence: "reply-first"
  },
  // Svelte's pull diagnostics settle after the default 1500ms budget on a
  // cold server. The tool-smoke gate caps waits at 8000ms, so give this
  // server enough aggregate budget to return its seeded findings (#3311).
  svelte: {
    seedFirstPush: false,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 4e3,
    expectSemanticSecondPush: false
  },
  // csharp-ls loads (design-time-builds) the restored project AFTER
  // `initialize` returns, so the publish for a seeded CS0029 lands inside
  // `waitForDiagnostics`, not inside the client wait. MEASURED A/B over two
  // nightly Tool-smoke runs of the same fixture with `dotnet restore` already
  // done — the ONLY difference between them was this budget:
  //   * `aggregateWaitMs` 1500 (the default): run 36054901266 →
  //     `[csharp] touched=0`, 4.05s after `Restored …/toolsmoke.csproj`.
  //     A real compiler error read as clean.
  //   * 8000: run 36058292424 → `[csharp] touched=1`, 6.49s after the same
  //     line; gate run 36059988117 → `lsp_diagnostics returned 1 primary
  //     finding`, 4.86s after it.
  // Both windows INCLUDE workspace bootstrap + spawn + initialize, so they
  // bound the wait from above: the required budget is in (1500, 4860] ms.
  // 6000 covers the measured gate window with margin and stays under the
  // tool-smoke gate's own 8000ms ceiling (that relation is pinned by
  // tests/config/lsp-gate-population.test.ts), so the gate can still witness
  // this budget. CONFIRMED at 6000 by run 36064829436: `✓ csharp csharp-ls 1
  // lsp_diagnostics returned 1 primary finding`, 4.78s after `Restored
  // …csproj`, census unchanged at gated 31 / handshake-only 8 / unavailable 6
  // — so 6000 is measured as sufficient, not merely inferred from the 8000
  // runs above. It is deliberately NOT the ceiling: an `lsp_diagnostics` call
  // that passes no `waitMs` pays this budget in full on a file the server never
  // publishes for (`tools/lsp-diagnostics.ts` leaves `maxClientWaitMs`
  // undefined → `perServerTimeout` has no caller cap), so every 1000ms here
  // is 1000ms of turn latency on the no-publication path (#3402 review r2).
  // Every other field is DEFAULT_STRATEGY's value on purpose: csharp-ls is
  // `mode=pull`/tier-1 authoritative-clean (#3311 investigator table), and
  // nothing has measured its pull retry, so this entry moves the one field
  // that was measured and no other (pinned in
  // tests/clients/lsp/server-strategies.test.ts).
  // expert/vue deliberately have NO entry: the same two runs show
  // `touched=0` at BOTH 1500 and 8000, so the budget is not what stops them
  // publishing and an 8000 entry would buy nothing while costing every
  // uncapped production call 6.5 extra seconds. Expert's cause is a project
  // that boots after the cold call (#3405); its gate row polls to a
  // readiness deadline instead (`lspGateReadiness` in
  // `scripts/smoke-tools.mjs`). A probe that wants a long window sets
  // `PI_LENS_LSP_DIAGNOSTICS_MAX_WAIT_MS` — a flat harness override that
  // needs no production budget. fsharp had no entry for the same reason
  // until #5916 sent `AutomaticWorkspaceInit` (#5904); it has one now, below.
  csharp: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 6e3,
    // #6077: csharp-ls 0.20/0.21 answer the first pull empty while loading
    // and the finding on a later pull; the hold sends one real retry.
    expectSemanticSecondPush: true
  },
  // fsautocomplete (#6050) loads the project and type-checks it after
  // `initialize` returns, so the publish for a seeded FS0001 lands inside the
  // touch's wait, past the 1500 default: the first F# check of a session read
  // `inconclusive` and the second, 0.34 s later, `confirmed`. MEASURED with
  // the option #5916 sends in force, fsautocomplete 0.87.0, a cold .fsproj
  // touch. A host with the budget lifted to 30 s, spawn end to publish:
  // 1.95 to 2.20 s (five runs), 1.90 to 2.22 s (five runs on two cores). The
  // CI runner is slower. Tool-smoke A/B on the same fixture, restore to the
  // end of the cold touch (spawn + publish; spawn alone is 1.8 to 2.9 s):
  //   * 1500 (no row): `[fsharp] touched=0` on four nights (runs
  //     48390639786, 48655704336, 48693170792, 48709031128), 3.3 to 4.0 s.
  //   * 3000: run 48730841117 → `touched=0`, 5.63 s, the wait expired.
  //   * 8000: runs 48733870091, 48733881224, 48733891821 → `touched=1`, 6.55,
  //     5.27 and 5.14 s; the gate row 5.97, 4.84 and 4.96 s.
  // So the publish is past 3000 ms and at most 6.55 - 1.83 = 4.72 s after the
  // wait starts (the smallest spawn overhead the 1500 runs leave).
  // Raw numbers: tests/fixtures/lsp-wait-measurements/fsharp-6050.json,
  // pinned by tests/clients/lsp/server-strategies.test.ts. 5000 clears that
  // 4.72 s bound by 6 percent and the estimate at the measured spawn (about
  // 3.9 s) by 1.3 x. It is a ceiling, not a delay: a touch that publishes
  // returns at once. It is paid in full when fsautocomplete never publishes
  // for an uncapped call (+3.5 s over the default, under the tool-smoke
  // gate's 8000 ms ceiling), and by a capped one up to its cap: the per-edit
  // runner's 2500 ms cap can still end a cold per-edit touch before the publish.
  // A budget for the first touch of a session only has no seam:
  // `workspaceIndexing` exists only inside one sweep, a per-edit or
  // single-file touch always counts as a first touch.
  // This number alone does not help a script (`.fsx`), loose or beside a
  // project: on every open and edit fsautocomplete first publishes the set it
  // already holds, `[]` for a script it has not checked, so the cold touch
  // ends on that `[]` at any budget. The real set follows 0.7 to 1.2 s later
  // on a cold server, then `fsharp/documentAnalyzed` with the URI and version
  // (five runs a cell, fsharp-script-6050.json beside the file above).
  // Every other field is DEFAULT_STRATEGY's on purpose: nothing measured
  // fsautocomplete's pull retry or debounce, so this entry moves the one field
  // that was.
  fsharp: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 5e3,
    expectSemanticSecondPush: false,
    emptyUntilAnalyzed: "fsharp/documentAnalyzed",
    // #6218: fsautocomplete 0.87.0 declares Incremental sync and
    // `save: {includeText: true}`. pi-lens sends it a ranged didChange
    // and a didSave carrying the same new text in one breath; it handles
    // the save first, then applies the change (computed on the old text)
    // to the saved text. The reporter's mid-write snapshot then read as
    // `#endif has no matching #if` on the empty last line, stamped with
    // the current version: 3/3 raw runs, and through the write and the
    // commit gate. With 1500 ms between the two, or with the save sent
    // on the change's own publish, the same bytes answer clean at the
    // right version (3/3 and 18/18 sends). The save stays: it is what
    // makes fsautocomplete re-check a dependent file, whose publish a
    // later source=lsp read of that file reports.
    didSaveOvertakesChange: true
  },
  // deno (the typescript alternate) is a PULL server (`mode=pull`,
  // docs/lsp-capability-matrix.md) that answers every cold touch, but the
  // answer can take longer than DEFAULT_STRATEGY's 1500ms: the pull is
  // abandoned and the touch reads `touched=0` (#5464). MEASURED over the
  // nightly tool-smoke `LSP handshake layer` row, spawn + initialize + pull:
  //   * green 1.27, 1.59, 1.57, 3.80, 3.42s (five runs, 2026-11-06..08);
  //   * red at the 1500 default: 4.60s (d8bd7a331) and 4.15s (242b2e3d2) —
  //     same runner image and deno 2.9.8 on both sides, so the touch time
  //     moved, not the code.
  // A CPU-starved local host (one core shared with 4 busy loops, cold HOME)
  // reproduced the red 3 of 3 at the default and completed in 3.86, 4.02 and
  // 5.49s once the cap was lifted (two further runs ran past an 8000ms pull
  // and are not covered by any budget under the gate's ceiling). Raw numbers:
  // tests/fixtures/lsp-wait-measurements/deno-5464.json, pinned by
  // tests/clients/lsp/server-strategies.test.ts. 7000 = 1.25 x the slowest
  // COMPLETED touch (5.49s). It is a ceiling, not a delay: a pull server that
  // answers returns at once, so a warm or fast touch pays nothing, and the
  // budget is only paid in full when deno never answers an uncapped call.
  // The CI runner was not instrumented for this row: the CI figures are
  // run-log timestamps, the starved ones are this host's.
  // Every other field is DEFAULT_STRATEGY's on purpose: nothing measured
  // deno's pull retry or debounce, so this entry moves the one field that was.
  deno: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 7e3,
    expectSemanticSecondPush: false
  },
  // #6039: every timing field stays at DEFAULT_STRATEGY's value; only
  // `skipUnopenedCreatedWatch` moves, measured against kotlin-language-server
  // 1.3.13 on Temurin 21.
  kotlin: {
    seedFirstPush: false,
    pullRetryBudgetMs: 250,
    debounceMs: 150,
    aggregateWaitMs: 1500,
    expectSemanticSecondPush: false,
    skipUnopenedCreatedWatch: true
  },
  cue: {
    seedFirstPush: true,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 2e3,
    expectSemanticSecondPush: false,
    reopenOnResync: false
  },
  // lua-language-server is push-only and was silent on clean transitions in
  // the repaired probe (run 35914033696). Keep the marker on the measured
  // server id so the cascade can skip its in-lane wait safely.
  lua: {
    seedFirstPush: true,
    pullRetryBudgetMs: 0,
    debounceMs: 150,
    aggregateWaitMs: 2e3,
    expectSemanticSecondPush: false,
    silentOnClean: true
  }
};
var NATIVE_TS7_DIAGNOSTIC_STRATEGY = {
  ...SERVER_DIAGNOSTIC_STRATEGIES.typescript,
  seedFirstPush: false,
  // #5348: the classic-only marker must not leak through the shared server id.
  // It turns a wait that lapses with no publish into a confirmed clean, and
  // nothing measures that a push-only TS7 build publishes a file's errors
  // inside the budget. Native TS7 7.0.2 and `effect-tsgo` (this strategy is
  // also its) are pull servers, so the marker is not read for them today (see
  // `silentOnClean`).
  silentOnClean: false,
  // #6172: the cold sync bound was measured on the classic server only; the
  // shared server id must not carry it to a typescript-go launch (#5348 shape).
  coldSpawnSyncConfirmMs: void 0
};
var DEFAULT_STRATEGY = {
  seedFirstPush: false,
  pullRetryBudgetMs: 250,
  debounceMs: 150,
  aggregateWaitMs: 1500,
  expectSemanticSecondPush: false
};
var OVERRIDE_STRATEGY_FIELDS = {
  seedFirstPush: {
    keep: "reset",
    why: "True takes the first push as complete (optimistic); the default waits for the settle."
  },
  pullRetryBudgetMs: {
    keep: "longer",
    why: "How long an empty first pull is held before it reads clean; zero skips the hold, so never shorter than the default."
  },
  debounceMs: {
    keep: "longer",
    why: "A settle window; a shorter one reads sooner, so never shorter than the default."
  },
  aggregateWaitMs: {
    keep: "longer",
    why: "A wait budget measured on the catalog binary (opengrep cold scan 3.5 s); never shorter than the default."
  },
  expectSemanticSecondPush: {
    keep: "inherit",
    why: "Adds a second pull after an empty fast first pull; the default reads that empty answer."
  },
  reopenOnResync: {
    keep: "inherit",
    why: "Re-opens an edited document for a scanner that ignores didChange; dropping it loses every later finding."
  },
  rescansOnSave: {
    keep: "inherit",
    why: "Expects the publish a save triggers; at worst the wait times out as unconfirmed."
  },
  changeAnsweredOnSave: {
    keep: "reset",
    why: "Permission to send a save this binary never advertised, measured on the catalog binary only; the default grants no bare-number exception, and an object-shaped declaration from the override binary is still honored by negotiation itself."
  },
  didSaveOvertakesChange: {
    keep: "inherit",
    why: "Holds a save until the server answered the change it saves (#6218); resetting sends both at once, and a server that handles the save first then holds wrong bytes and reports errors they do not have."
  },
  emptyUntilRefreshed: {
    keep: "inherit",
    why: "Holds the empty answer given before the rules load, the package is prepared or the first build ends; dropping it reads that empty as clean."
  },
  publishesOnClose: {
    keep: "inherit",
    why: "Drops the version-less close-time empty publish; dropping it lets a stale empty overwrite a real answer."
  },
  emptyFirstPublish: {
    keep: "inherit",
    why: "Holds the empty pre-index first publish (#3310); dropping it reads that empty as clean."
  },
  emptyUntilAnalyzed: {
    keep: "inherit",
    why: "Holds an empty publish until the server says it analyzed that version (#6050); dropping it reads an early empty as clean."
  },
  diagnosticsFence: {
    keep: "inherit",
    why: "Drops version-less publishes that predate the edit; the worst case is a timeout, never a false clean."
  },
  silentOnClean: {
    keep: "reset",
    why: "True skips the in-lane wait on a clean transition (optimistic); the default waits in full."
  },
  workDoneProgress: {
    keep: "reset",
    why: "True advertises window.workDoneProgress and holds an empty answer under an active token; an override binary was never measured to send that signal, so it gets the default (no advertisement)."
  },
  progressBeginGraceMs: {
    keep: "reset",
    why: "Read only with workDoneProgress, so it resets with it; an override binary was never measured for its begin delay, so its empty answer keeps the default settled reading."
  },
  silentQuietWindowMs: {
    keep: "reset",
    why: "Shortens a silent server's wait on a warm latency measured on the catalog binary; an override binary pays the full aggregate."
  },
  coldSpawnSyncConfirmMs: {
    keep: "reset",
    why: "Lengthens a cold-spawn confirm on a bound measured on the catalog binary; an override binary keeps the push budget."
  },
  workspaceIndexing: {
    keep: "reset",
    why: "True shortens later same-sweep waits (optimistic); the default pays the full budget every touch."
  },
  workspaceIndexingWarmWaitMs: {
    keep: "reset",
    why: "Read only with workspaceIndexing, so it resets with it."
  },
  skipUnopenedCreatedWatch: {
    keep: "inherit",
    why: "Omits workspace/didChangeWatchedFiles Created before didOpen for servers where that notice poisons subsequent publishes; dropping it hangs post-start files until timeout."
  }
};
function overrideStrategy(serverId) {
  const row = SERVER_DIAGNOSTIC_STRATEGIES[serverId];
  if (!row)
    return DEFAULT_STRATEGY;
  const strategy = { ...DEFAULT_STRATEGY };
  for (const [field, value] of Object.entries(row)) {
    if (!Object.hasOwn(OVERRIDE_STRATEGY_FIELDS, field))
      continue;
    const keep = OVERRIDE_STRATEGY_FIELDS[field].keep;
    if (keep === "inherit")
      Object.assign(strategy, { [field]: value });
    else if (keep === "longer" && typeof value === "number") {
      const floor = DEFAULT_STRATEGY[field];
      if (typeof floor === "number") {
        Object.assign(strategy, { [field]: Math.max(value, floor) });
      }
    }
  }
  return strategy;
}
function measuredQuietWindowMs(strategy) {
  return strategy.silentOnClean === true ? strategy.silentQuietWindowMs : void 0;
}
function getStrategy(serverId, launchVariant) {
  if (serverId === "typescript" && isTsgoLaunchVariant(launchVariant)) {
    return NATIVE_TS7_DIAGNOSTIC_STRATEGY;
  }
  if (launchVariant === "override")
    return overrideStrategy(serverId);
  return SERVER_DIAGNOSTIC_STRATEGIES[serverId] ?? DEFAULT_STRATEGY;
}

// dist/clients/lsp/servers/typescript.js
import { access, realpath, stat as stat2 } from "node:fs/promises";
import os5 from "node:os";
import path8, { dirname as dirname2, join as join2 } from "node:path";
async function findAncestorFile(startDir, ...relativeSegments) {
  return findAncestorFileAmong(startDir, [relativeSegments]);
}
async function findAncestorFileAmong(startDir, candidateSegmentLists) {
  const fs4 = await import("node:fs/promises");
  const home = realpathOrResolve(os5.homedir());
  for (const currentDir of walkUpDirs(startDir, { spelling: true })) {
    if (isAtOrAboveHomeDir(realpathOrResolve(currentDir), home))
      break;
    for (const segments of candidateSegmentLists) {
      const candidate = path8.join(currentDir, ...segments);
      try {
        await fs4.access(candidate);
        return candidate;
      } catch {
      }
    }
  }
  return void 0;
}
var CLASSIC_TS_REPAIR_FAMILY = "lsp.classic-ts-repair-guard";
var CLASSIC_TS_REPAIR_VERSION = 1;
function classicTsRepairState() {
  return getProcessSingleton(CLASSIC_TS_REPAIR_FAMILY, CLASSIC_TS_REPAIR_VERSION, () => ({ attempted: false }));
}
function resetClassicTsRepairGuard() {
  classicTsRepairState().attempted = false;
}
function typescriptDirsForTsc(tscPath) {
  const binDir = path8.dirname(tscPath);
  return [
    path8.join(binDir, "..", "typescript"),
    path8.join(binDir, "..", "..", "typescript"),
    // Windows npm-global: `<prefix>/tsc.cmd` beside `<prefix>/node_modules`.
    path8.join(binDir, "node_modules", "typescript")
  ];
}
async function typescriptVersionForTsc(tscPath) {
  if (!path8.isAbsolute(tscPath))
    return void 0;
  for (const dir of typescriptDirsForTsc(tscPath)) {
    const read = await readProjectJsonAsync(path8.join(dir, "package.json"));
    if (read.kind === "missing" || read.kind === "error" && read.sourceText === void 0) {
      continue;
    }
    if (read.kind !== "ok")
      return void 0;
    const parsed = read.value;
    if (typeof parsed !== "object" || parsed === null || !("version" in parsed) || typeof parsed.version !== "string") {
      return void 0;
    }
    const version = parsed.version;
    const majorText = version.split(".", 1)[0] ?? "";
    const major = /^\d+$/.test(majorText) ? Number(majorText) : Number.NaN;
    if (!Number.isFinite(major))
      return void 0;
    return { version, major };
  }
  return void 0;
}
async function hasTypescriptPackageDir(tscPath) {
  for (const dir of typescriptDirsForTsc(tscPath)) {
    if ((await stat2(dir).catch(() => void 0))?.isDirectory())
      return true;
  }
  return false;
}
async function absoluteCommandPath(command) {
  if (!command || path8.isAbsolute(command))
    return command;
  const found = await findCommandAsync(command);
  return found ? realpath(found).catch(() => void 0) : void 0;
}
async function findTsserverPath(root, allowInstall, options) {
  const fs4 = await import("node:fs/promises");
  const projectRoots = await Promise.all([root, options?.sessionRoot ?? process.cwd(), process.cwd()].map((dir) => fs4.realpath(dir).catch(() => path8.resolve(dir))));
  const admitCandidate = async (candidate, projectSupplied) => {
    try {
      const real = await fs4.realpath(candidate);
      if (path8.basename(real) !== "tsserver.js" || !(await fs4.stat(real)).isFile())
        return void 0;
      const read = await readProjectJsonAsync(path8.join(path8.dirname(real), "..", "package.json"));
      if (read.kind !== "ok")
        return void 0;
      const manifest = read.value;
      if (typeof manifest?.version !== "string" || !manifest.version)
        return void 0;
      return admitProjectSuppliedTsserver(real, options?.sessionRoot ?? process.cwd(), projectSupplied || projectRoots.some((dir) => isUnderDir(real, dir)), options?.projectCodeAllowed);
    } catch {
      return void 0;
    }
  };
  const ancestorHit = await findAncestorFile(root, "node_modules", "typescript", "lib", "tsserver.js");
  if (ancestorHit) {
    const admittedAncestor = await admitCandidate(ancestorHit, true);
    if (admittedAncestor)
      return admittedAncestor;
  }
  const cwdCandidate = path8.join(process.cwd(), "node_modules", "typescript", "lib", "tsserver.js");
  try {
    await fs4.access(cwdCandidate);
    const admittedCwd = await admitCandidate(cwdCandidate, false);
    if (admittedCwd)
      return admittedCwd;
  } catch {
  }
  const tsserverForTsc = async (tscPath) => {
    if (!tscPath)
      return void 0;
    for (const dir of typescriptDirsForTsc(tscPath)) {
      const candidate = path8.join(dir, "lib", "tsserver.js");
      try {
        const admitted = await admitCandidate(candidate, false);
        if (admitted)
          return admitted;
      } catch {
      }
    }
    return void 0;
  };
  const installAllowed = canInstall(allowInstall);
  const discoveredTsc = await absoluteCommandPath((await lookupManagedTool("typescript", root, void 0, {
    allowInstall: installAllowed
  })).found);
  const discoveredTsserver = await tsserverForTsc(discoveredTsc);
  if (discoveredTsserver || !discoveredTsc || !installAllowed || classicTsRepairState().attempted) {
    return discoveredTsserver;
  }
  const discoveredVersion = await typescriptVersionForTsc(discoveredTsc);
  const shim = !await hasTypescriptPackageDir(discoveredTsc);
  if (!shim && (!discoveredVersion || discoveredVersion.major < 7))
    return void 0;
  classicTsRepairState().attempted = true;
  logSessionStart(shim ? `lsp typescript: ${discoveredTsc} has no TypeScript package beside it; installing pinned classic fallback` : `lsp typescript: managed compiler resolved to TypeScript ${discoveredVersion?.version}, which ships no tsserver.js; reinstalling pinned classic fallback`);
  const repairedTsc = await absoluteCommandPath((await lookupManagedTool("typescript", root, void 0, {
    allowInstall: true,
    forceReinstall: true
  })).found);
  return tsserverForTsc(repairedTsc);
}
function typeScriptMajor(version) {
  const majorText = version.split(".", 1)[0] ?? "";
  return /^\d+$/.test(majorText) ? Number(majorText) : Number.NaN;
}
async function findTypeScriptNativeAlias(nodeModulesDir) {
  const aliasDir = path8.join(nodeModulesDir, "@typescript", "native");
  const read = await readProjectJsonAsync(path8.join(aliasDir, "package.json"));
  if (read.kind !== "ok")
    return void 0;
  const manifest = read.value;
  if (typeof manifest !== "object" || manifest === null)
    return void 0;
  const { name, version, bin } = manifest;
  if (name !== "typescript")
    return void 0;
  if (typeof version !== "string" || !(typeScriptMajor(version) >= 7)) {
    return void 0;
  }
  const tsc = typeof bin === "object" && bin !== null ? bin.tsc : void 0;
  if (typeof tsc !== "string" || !tsc)
    return void 0;
  const command = path8.resolve(aliasDir, tsc);
  try {
    if (!(await stat2(command)).isFile())
      return void 0;
  } catch {
    return void 0;
  }
  return { command, version };
}
async function findNativeTypeScriptLsp(root) {
  const home = realpathOrResolve(os5.homedir());
  for (const currentDir of walkUpDirs(root, { spelling: true })) {
    if (isAtOrAboveHomeDir(realpathOrResolve(currentDir), home))
      break;
    const nodeModulesDir = path8.join(currentDir, "node_modules");
    const typescriptDir = path8.join(nodeModulesDir, "typescript");
    const packageJsonPath = path8.join(typescriptDir, "package.json");
    const read = await readProjectJsonAsync(packageJsonPath);
    if (read.kind === "missing") {
      try {
        const dirStat = await stat2(typescriptDir);
        if (dirStat.isDirectory())
          return void 0;
      } catch {
      }
      continue;
    }
    if (read.kind !== "ok")
      return void 0;
    const parsed = read.value;
    if (typeof parsed !== "object" || parsed === null || !("version" in parsed) || typeof parsed.version !== "string") {
      return void 0;
    }
    const version = parsed.version;
    const major = typeScriptMajor(version);
    if (!Number.isFinite(major))
      return void 0;
    if (major < 7) {
      const alias = await findTypeScriptNativeAlias(nodeModulesDir);
      return alias && { ...alias, entry: "node-script", nodeModulesDir };
    }
    const localTsc = path8.join(nodeModulesDir, ".bin", "tsc");
    const candidates = process.platform === "win32" ? [`${localTsc}.cmd`, `${localTsc}.exe`, localTsc] : [localTsc];
    for (const command of candidates) {
      try {
        await access(command);
        return {
          command,
          version,
          entry: "bin-link",
          nodeModulesDir
        };
      } catch {
      }
    }
    return void 0;
  }
  return void 0;
}
async function launchNativeTypeScript(nativeLsp, root, options) {
  if (!admitProjectSuppliedTsserver(nativeLsp.command, root, true, options?.projectCodeAllowed)) {
    return void 0;
  }
  const env = await getToolEnvironment();
  logSessionStart(`lsp typescript-native: version=${nativeLsp.version} command=${nativeLsp.command} entry=${nativeLsp.entry}`);
  const args = ["--lsp", "--stdio"];
  if (nativeLsp.entry !== "node-script") {
    const proc2 = await launchLSP(nativeLsp.command, args, { cwd: root, env });
    return { process: proc2, source: "direct", launchVariant: "native-ts7" };
  }
  const classicInstead = async (failure, why) => {
    const classic = await launchClassicTypeScript(root, options);
    if (!classic)
      return void 0;
    const detail = failure instanceof Error ? failure.message : String(failure);
    recordDegradationOnce({
      kind: "lsp-registry-decision",
      subject: `typescript-native-alias:g${getDegradationLedgerGeneration()}:${root}`,
      reason: `the @typescript/native alias failed to start, using the classic launch: ${detail}`,
      metadata: { field: "typescript-native-alias", launchVariant: "classic" }
    });
    logSessionStart(`lsp typescript-native: alias ${why}, falling back to classic: ${detail}`);
    return classic;
  };
  let proc;
  try {
    proc = await launchViaNode(nativeLsp.command, args, { cwd: root, env });
  } catch (launchFailure) {
    logSessionStart(`lsp typescript-native: alias failed to launch: ${launchFailure instanceof Error ? launchFailure.message : String(launchFailure)}`);
    const classic = await classicInstead(launchFailure, "failed to launch");
    if (classic)
      return classic;
    throw launchFailure;
  }
  return {
    process: proc,
    source: "direct",
    launchVariant: "native-ts7",
    initializeFallback: (failure) => classicInstead(failure, "failed to initialize")
  };
}
function recordEffectTsgoFallback(root, reason, failure) {
  recordDegradationOnce({
    kind: "lsp-registry-decision",
    subject: `effect-tsgo-launch:g${getDegradationLedgerGeneration()}:${root}`,
    reason: `${reason}: ${failure instanceof Error ? failure.message : String(failure)}`,
    metadata: {
      field: "effect-tsgo-launch",
      launchVariant: "effect-tsgo"
    }
  });
}
async function findEffectTsgoLsp(nodeModulesDir) {
  const read = await readProjectJsonAsync(path8.join(nodeModulesDir, "@effect", "tsgo", "package.json"));
  if (read.kind !== "ok")
    return void 0;
  const manifest = read.value;
  const release = typeof manifest === "object" && manifest !== null && "version" in manifest ? manifest.version : void 0;
  if (typeof release !== "string" || !release)
    return void 0;
  const localBin = path8.join(nodeModulesDir, ".bin", "effect-tsgo");
  const candidates = process.platform === "win32" ? [`${localBin}.cmd`, `${localBin}.exe`, localBin] : [localBin];
  for (const command of candidates) {
    try {
      await access(command);
      return { command, releaseTag: release };
    } catch {
    }
  }
  return void 0;
}
function DenoExcludeRoot(primary, serverId) {
  const denoDetector = serverRoot("deno");
  return async (file) => {
    const denoRoot = await denoDetector(file);
    if (denoRoot) {
      const { lspServerForcedForFile: lspServerForcedForFile2 } = await import("./chunk-WTU7OV5O.js");
      if (!lspServerForcedForFile2(serverId, file))
        return LSP_ROOT_DECLINED;
    }
    return primary(file);
  };
}
var JS_TS_LSP_EXTENSIONS = KIND_EXTENSIONS["jsts"].filter((ext) => ext !== ".svelte" && ext !== ".vue");
var [TS_CONFIG_MARKERS = [], TS_TOOLING_MARKERS = []] = lspRootRule("typescript")?.markers ?? [];
var TS_ONLY_CONFIG_MARKERS = TS_CONFIG_MARKERS.filter((name) => name !== "jsconfig.json");
function tsConfigMarkersForFile(file) {
  return isTypeScriptFile(file) ? TS_ONLY_CONFIG_MARKERS : TS_CONFIG_MARKERS;
}
var TypeScriptConfigRootTsOnly = IgnoreHomeRoot(createRootDetector([...TS_ONLY_CONFIG_MARKERS]));
var TypeScriptConfigRootEither = IgnoreHomeRoot(createRootDetector([...TS_CONFIG_MARKERS]));
var TypeScriptToolingRoot = IgnoreHomeRoot(createRootDetector([...TS_TOOLING_MARKERS]));
async function findTypeScriptProjectRoot(file) {
  const configDetector = isTypeScriptFile(file) ? TypeScriptConfigRootTsOnly : TypeScriptConfigRootEither;
  const [configRoot, toolingRoot] = await Promise.all([
    configDetector(file),
    TypeScriptToolingRoot(file)
  ]);
  if (!configRoot)
    return toolingRoot;
  if (!toolingRoot)
    return configRoot;
  return isSameOrWithin(toolingRoot, configRoot) ? configRoot : toolingRoot;
}
async function findExtensionBoundedRoot(file, extensionRootKey) {
  const identity = realpathOrResolve(file);
  const insideBoundary = isUnderDir(identity, extensionRootKey);
  const boundaryKey = insideBoundary ? normalizeEphemeralMapKey(realpathOrResolve(extensionRootKey)) : extensionRootKey;
  const start = path8.dirname(insideBoundary ? identity : path8.resolve(file));
  const configMarkers = tsConfigMarkersForFile(file);
  for (const currentDir of walkUpDirs(start, { spelling: true })) {
    if (await markerExists(currentDir, ...configMarkers, ...TS_TOOLING_MARKERS))
      return currentDir;
    const currentKey = normalizeEphemeralMapKey(path8.resolve(currentDir));
    if (currentKey === boundaryKey)
      return void 0;
  }
  return void 0;
}
async function classifyAgentLevelMarker(extensionRootKey, file) {
  const agentDir = path8.dirname(extensionRootKey);
  if (!agentDir || agentDir === extensionRootKey)
    return void 0;
  const configMarkers = tsConfigMarkersForFile(file);
  const markers = /* @__PURE__ */ new Set([
    ...configMarkers,
    ...TS_CONFIG_MARKERS,
    ...TS_TOOLING_MARKERS
  ]);
  const first = await markerHits(agentDir, [...markers]).next();
  if (first.done)
    return void 0;
  return configMarkers.includes(first.value) ? "config" : "other";
}
var typeScriptWorkspaceRoot = (markers) => withRootMarkers(DenoExcludeRoot(async (file) => {
  const extensionRootKey = piAgentExtensionsRootKey(file) ?? piAgentExtensionsRootKey(realpathOrResolve(file));
  if (extensionRootKey) {
    const extensionRoot = await findExtensionBoundedRoot(file, extensionRootKey);
    if (extensionRoot)
      return extensionRoot;
    const agentMarker = await classifyAgentLevelMarker(extensionRootKey, file);
    if (agentMarker === "config") {
      return realpathOrResolve(path8.dirname(extensionRootKey));
    }
    if (agentMarker === "other") {
      return FileDirRoot(file);
    }
    return void 0;
  }
  const projectRoot = await findTypeScriptProjectRoot(file);
  if (projectRoot)
    return projectRoot;
  return FileDirRoot(file);
}, "typescript"), markers.flat());
var TypeScriptRoot = serverRoot("typescript", typeScriptWorkspaceRoot);
async function launchClassicTypeScript(root, options) {
  let source = "direct";
  let lspPath = await findAncestorFileAmong(root, [
    ["node_modules", ".bin", "typescript-language-server.cmd"],
    ["node_modules", ".bin", "typescript-language-server"]
  ]);
  if (!lspPath) {
    ({ found: lspPath } = await lookupManagedTool("typescript-language-server", root, void 0, { allowInstall: canInstall(options?.allowInstall) }));
    if (lspPath)
      source = "managed";
    if (!lspPath) {
      return void 0;
    }
  }
  const tsserverPath = await findTsserverPath(root, options?.allowInstall, options);
  if (!tsserverPath) {
    admitProjectSuppliedTsserver(void 0, root, true, options?.projectCodeAllowed);
    return void 0;
  }
  if (tsserverPath)
    source = "managed";
  let plugins = [];
  const vueManifest = await findAncestorFile(root, "node_modules", "vue", "package.json");
  if (vueManifest) {
    await lookupManagedTool("@vue/language-server", root, void 0, {
      allowInstall: canInstall(options?.allowInstall)
    });
    const managedManifest = join2(getManagedToolsDir(), "node_modules", "@vue", "typescript-plugin", "package.json");
    let pluginManifest;
    try {
      await access(managedManifest);
      pluginManifest = managedManifest;
    } catch {
    }
    pluginManifest ??= await findAncestorFile(root, "node_modules", "@vue", "typescript-plugin", "package.json");
    const pluginDir = pluginManifest && admitProjectSuppliedTsserver(dirname2(pluginManifest), root, true, options?.projectCodeAllowed);
    if (!pluginDir)
      recordDegradationOnce({
        kind: "lsp-registry-decision",
        subject: `document-declined:typescript:${normalizeMapKey(root)}`,
        reason: pluginManifest ? "Vue plugin not admitted for project code" : "Vue plugin not installed"
      });
    if (pluginDir)
      plugins = [
        {
          name: "@vue/typescript-plugin",
          location: pluginDir,
          languages: ["vue"]
        }
      ];
  }
  const env = await getToolEnvironment();
  const proc = await launchLSP(lspPath, ["--stdio"], {
    cwd: root,
    env: {
      ...env,
      TSSERVER_PATH: tsserverPath
    }
  });
  return {
    process: proc,
    source,
    initialization: {
      tsserver: { path: tsserverPath },
      // Nothing admitted sends no key: an empty array would replace the
      // plugins the user configured (#5957 r2 F8).
      ...plugins.length > 0 ? { plugins } : {}
    },
    launchVariant: "classic"
  };
}
var TypeScriptServer = {
  orphanProcess: {
    names: ["typescript-language-server", "tsserver", "tsgo"],
    images: ["node.exe", "tsgo.exe"]
  },
  id: "typescript",
  idleEviction: "transparent",
  role: "language",
  // #4782: typescript-language-server 5.3.0 (tsserver 5.9.3) answered every
  // unchanged-bytes re-send after a delayed dependency 10/10 (measured; see
  // LspResendRecheck). The native TS 7.0.2 launch is read by pull, which
  // answers in stream order: 20/20 fresh with the re-send, none inconclusive.
  resendRecheck: "rechecks",
  name: "TypeScript Language Server",
  projectLocalCommand: "typescript-language-server",
  extensions: [...JS_TS_LSP_EXTENSIONS, ".vue"],
  servesDocument(filePath, launch) {
    if (path8.extname(filePath).toLowerCase() !== ".vue")
      return true;
    const plugins = launch.initialization?.plugins;
    return launch.launchVariant === "classic" && Array.isArray(plugins) && plugins.some((plugin) => plugin?.name === "@vue/typescript-plugin");
  },
  autoPropagateDiagnostics: true,
  root: TypeScriptRoot,
  rootMarkers: TypeScriptRoot.rootMarkers,
  async spawn(root, options) {
    const nativeLsp = await findNativeTypeScriptLsp(root);
    const effectLsp = nativeLsp ? await findEffectTsgoLsp(nativeLsp.nodeModulesDir) : void 0;
    if (nativeLsp && effectLsp && admitProjectSuppliedTsserver(effectLsp.command, root, true, options?.projectCodeAllowed)) {
      const env = await getToolEnvironment();
      try {
        const proc = await launchLSP(effectLsp.command, ["tsc", "--lsp", "--stdio"], { cwd: root, env });
        logSessionStart(`lsp typescript-effect-tsgo: version=${effectLsp.releaseTag} typescript=${nativeLsp.version} command=${effectLsp.command}`);
        return {
          process: proc,
          source: "direct",
          launchVariant: "effect-tsgo",
          initializeFallback: async (failure) => {
            recordEffectTsgoFallback(root, "effect-tsgo failed to initialize, using the native launch", failure);
            logSessionStart(`lsp typescript-effect-tsgo: initialize failed, falling back to native: ${failure instanceof Error ? failure.message : String(failure)}`);
            return launchNativeTypeScript(nativeLsp, root, options);
          }
        };
      } catch (launchFailure) {
        recordEffectTsgoFallback(root, "effect-tsgo launch failed, using the native launch", launchFailure);
      }
    }
    if (nativeLsp) {
      const native = await launchNativeTypeScript(nativeLsp, root, options);
      if (native)
        return native;
    }
    return launchClassicTypeScript(root, options);
  }
};
var DenoServer = launchedServer({
  orphanProcess: { names: ["deno"], images: ["deno.exe"] },
  id: "deno",
  idleEviction: "transparent",
  role: "language",
  deviations: {
    DIAGNOSTIC_REFRESH: {
      rule: "DIAGNOSTIC_REFRESH",
      observed: "deno-language-server 2.9.9 provides pull diagnostics (15 pulls in the capture) and sends no workspace/diagnostic/refresh",
      measuredIn: {
        probe: "diagnostic-refresh",
        server: "deno-language-server 2.9.9",
        asOf: "2026-12-20",
        evidence: "tool-smoke runs 50539622719, 50560021636, 50617397712 and 50619295900: DIAGNOSTIC_REFRESH cell inconclusive with raw { refreshes: 0 }; 0 refresh rows in deno.jsonl"
      }
    }
  },
  name: "Deno Language Server",
  fallbackFor: "typescript",
  extensions: JS_TS_LSP_EXTENSIONS,
  autoPropagateDiagnostics: true,
  root: serverRoot("deno"),
  launch: {
    candidates: ["deno"],
    args: ["lsp"],
    managedToolId: "deno"
  }
});

// dist/clients/lsp/servers/auxiliary.js
var OPENGREP_KINDS = [
  "csharp",
  "css",
  "cxx",
  "dart",
  "docker",
  "go",
  "html",
  "java",
  "json",
  "jsts",
  "kotlin",
  "lua",
  "php",
  "python",
  "ruby",
  "rust",
  "shell",
  "swift",
  "terraform",
  "yaml"
];
var OPENGREP_EXTENSIONS = Array.from(new Set(OPENGREP_KINDS.flatMap((k) => KIND_EXTENSIONS[k] ?? [])));
function ruleFileChangedAt(file) {
  try {
    return statSync2(file).ctimeMs;
  } catch {
    return Number.POSITIVE_INFINITY;
  }
}
function opengrepInitialization(root) {
  const resolved = resolveOpengrepConfig(root, { enabled: true });
  return {
    scan: {
      configuration: [resolved.configArg ?? "auto"],
      onlyGitDirty: false,
      jobs: 16
    },
    metrics: { enabled: false },
    doHover: false
  };
}
var OpengrepServer = launchedServer({
  orphanProcess: {
    names: ["opengrep", "opengrep-core"],
    images: ["opengrep.exe", "opengrep-core.exe"]
  },
  id: "opengrep",
  transportWrapper: opengrepPrivateRoot,
  idleEviction: "transparent",
  // #6495: `scan.configuration` is read once per server start. `Infinity`
  // (never covered) unless the server started with what resolves now and
  // every rule file it names can still be stat'd. A registry name has no file.
  rulesModifiedAt(root, initialization) {
    const loaded = initialization?.scan?.configuration;
    const now = opengrepInitialization(root).scan.configuration;
    if (!isDeepStrictEqual(loaded, now))
      return Number.POSITIVE_INFINITY;
    const files = now.filter((entry) => !isRegistryOrAutoConfig(entry));
    return Math.max(...files.map(ruleFileChangedAt));
  },
  role: "auxiliary",
  // #6230: a version-less publish binds to its send only by the bytes sent
  // (#6041's hash attribution), never by send order.
  deviations: {
    PUBLISH_VERSION: {
      rule: "PUBLISH_VERSION",
      observed: "opengrep 1.30.0 publishes with no version and runs scans in parallel, so an earlier send's answer can land after a later send's",
      measuredIn: {
        probe: "publish-version",
        server: "opengrep 1.30.0",
        asOf: "2026-12-11",
        evidence: "PR #6060: raw LSP driver and the pi-lens touch path, 34 runs; the nightly publish-version cell records the missing version, not the order"
      }
    }
  },
  name: "Opengrep Security Scanner",
  extensions: OPENGREP_EXTENSIONS,
  // Stable per-repo root so ONE warm server serves the whole project (a
  // per-directory root would spawn a fresh server — and re-pay rule load —
  // for every folder). A loose file needs no project config, so it is hosted
  // at its own directory (#4760): the `$HOME`-cwd fallback rooted the scanner
  // at the whole home tree, where its workspace walk never finished.
  root: serverRoot("opengrep"),
  looseFileRoot: "decline",
  availabilityKey: "opengrep",
  // Rule compilation can take a few seconds on the first scan of a session.
  initializeTimeoutMs: 15e3,
  launch: {
    candidates: ["opengrep"],
    args: ["lsp", "--experimental"],
    managedToolId: "opengrep",
    initialization: opengrepInitialization
  },
  autoInstall: async () => Boolean(await ensureTool("opengrep"))
});
var AST_GREP_KINDS = [
  "csharp",
  "cxx",
  "css",
  "elixir",
  "go",
  "haskell",
  "html",
  "java",
  "json",
  "jsts",
  "kotlin",
  "lua",
  "nix",
  "php",
  "python",
  "ruby",
  "rust",
  "scala",
  "shell",
  "swift",
  "yaml"
];
var AST_GREP_EXTENSIONS = Array.from(new Set(AST_GREP_KINDS.flatMap((k) => KIND_EXTENSIONS[k] ?? [])));
var AstGrepServer = {
  orphanProcess: { names: ["ast-grep"], images: ["ast-grep.exe"] },
  id: "ast-grep",
  idleEviction: "unmeasured",
  role: "auxiliary",
  name: "ast-grep structural linter",
  extensions: AST_GREP_EXTENSIONS,
  // Attaches everywhere (#239 Phase 2): prefer a project `sgconfig.y[a]ml` root,
  // else the repo root (.git) or cwd — like Opengrep. When there's no project
  // sgconfig the spawn launches with `--config <shipped baseline>` so the team's
  // rules still run; the napi runner steps aside when this server is available
  // (it falls back to napi when the ast-grep binary is absent — Gate B).
  root: serverRoot("ast-grep"),
  looseFileRoot: "decline",
  availabilityKey: "ast-grep",
  // #1714: the one auxiliary with a measured wedge ceiling. A `lens_diagnostics
  // mode=full` sweep of 225 files drove this server into an unrecoverable stall
  // twice in two exposures (writes outstanding 5.9 s and 9.4 s, then a forced
  // shutdown that timed out both the request and the exit notify). It re-parses
  // the whole file on every didOpen, so it absorbs a sweep more slowly than the
  // other scanners — hold it to half the shared default.
  notifyInflightLimit: 4,
  // #1722, measured against the real binary over 30 repository files rather
  // than assumed: ast-grep-lsp is tower-lsp-server and drains its message
  // stream in order on one task, so the notify barrier's round-trip proves
  // the backlog was scanned. Declared here because the barrier's soundness
  // rests on it (#1756 stage 1); the evidence table is on
  // `LspReplyOrdering`.
  replyOrdering: "single-task-ordered",
  // First scan of a session compiles the rules.
  initializeTimeoutMs: 15e3,
  async spawn(root, options) {
    const projectSgconfig = findLocalSgconfig(root);
    let args = ["lsp"];
    if (!projectSgconfig) {
      const baseline = resolveBaselineSgconfig(root);
      if (baseline)
        args = ["lsp", "--config", baseline];
    }
    const nativeExe = resolveAstGrepNativeExe();
    const candidates = nativeExe ? [nativeExe, "ast-grep"] : ["ast-grep"];
    return resolveAndLaunch({
      candidates,
      args,
      cwd: root,
      managedToolId: "ast-grep"
    }, options?.allowInstall);
  },
  autoInstall: async () => Boolean(await ensureTool("ast-grep"))
};
var ZIZMOR_EXTENSIONS = KIND_EXTENSIONS["yaml"];
var ZizmorServer = {
  orphanProcess: { names: ["zizmor"], images: ["zizmor.exe"] },
  id: "zizmor",
  idleEviction: "transparent",
  role: "auxiliary",
  name: "zizmor Actions Security Scanner",
  extensions: ZIZMOR_EXTENSIONS,
  pathFilter: isZizmorAuditTarget,
  // Stable per-repo root so ONE warm server serves the whole project (like
  // Opengrep) — config + workflow discovery is repo-relative. A loose file is
  // hosted at its own directory (#4760), never at the session cwd.
  root: serverRoot("zizmor"),
  looseFileRoot: "decline",
  availabilityKey: "zizmor",
  async spawn(root, options) {
    const ghToken = await resolveZizmorGitHubToken();
    return resolveAndLaunch({
      candidates: ["zizmor"],
      args: ["--lsp"],
      cwd: root,
      managedToolId: "zizmor",
      ...ghToken ? { env: { GH_TOKEN: ghToken } } : {}
    }, options?.allowInstall);
  },
  autoInstall: async () => Boolean(await ensureTool("zizmor"))
};
var TYPOS_EXTENSIONS = Array.from(/* @__PURE__ */ new Set([...OPENGREP_EXTENSIONS, ...KIND_EXTENSIONS["markdown"]]));
function typosInitialization(root) {
  const localConfig = findLocalTyposConfig(root);
  if (localConfig) {
    logLatency({
      type: "phase",
      phase: "typos_config_resolved",
      filePath: root,
      durationMs: 0,
      metadata: { mode: "project_config", configPath: localConfig }
    });
    logSessionStart(`typos config resolved mode=project_config configPath=${localConfig}`);
    return void 0;
  }
  const configPath = resolvePackagePath(import.meta.url, "rules", "typos", "_typos.toml");
  logLatency({
    type: "phase",
    phase: "typos_config_resolved",
    filePath: root,
    durationMs: 0,
    metadata: { mode: "injected_default", configPath }
  });
  logSessionStart(`typos config resolved mode=injected_default configPath=${configPath}`);
  return { config: configPath };
}
var TyposServer = launchedServer({
  orphanProcess: { names: ["typos-lsp"], images: ["typos-lsp.exe"] },
  id: "typos",
  idleEviction: "unmeasured",
  role: "auxiliary",
  name: "typos Spell Checker",
  extensions: TYPOS_EXTENSIONS,
  // Stable per-repo root so ONE warm server serves the whole project (like the
  // other auxiliaries) — typos.toml discovery is repo-relative. A loose file is
  // hosted at its own directory (#4760), never at the session cwd.
  root: serverRoot("typos"),
  looseFileRoot: "decline",
  availabilityKey: "typos-lsp",
  launch: {
    candidates: ["typos-lsp"],
    args: [],
    managedToolId: "typos-lsp",
    initialization: typosInitialization
  },
  autoInstall: async () => Boolean(await ensureTool("typos-lsp"))
});
var FallowServer = {
  orphanProcess: { names: ["fallow-lsp"], images: ["fallow-lsp.exe"] },
  id: "fallow",
  idleEviction: "unmeasured",
  role: "auxiliary",
  name: "fallow TS/JS Code Health",
  extensions: JS_TS_LSP_EXTENSIONS,
  root: serverRoot("fallow"),
  looseFileRoot: "decline",
  availabilityKey: "fallow-lsp",
  spawn(root, options) {
    return resolveAndLaunchTreeBinary({
      candidates: ["fallow-lsp"],
      bundleToolId: "fallow-lsp",
      binRelPath: "fallow-lsp",
      cwd: root,
      args: []
    }, options?.allowInstall);
  }
};

// dist/clients/lsp/servers/dotnet.js
import path9 from "node:path";
function parseDotnetSolutionProjectPaths(solutionFileName, content) {
  const results = [];
  if (solutionFileName.toLowerCase().endsWith(".slnx")) {
    const cleaned = stripXmlComments(content);
    for (const match of cleaned.matchAll(/<Project\b[^<>]*\bPath\s*=\s*(?:"([^"]+)"|'([^']+)')/gi)) {
      const raw = (match[1] ?? match[2] ?? "").trim();
      if (raw)
        results.push(raw);
    }
    return results;
  }
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*Project\s*\(\s*"[^"]*"\s*\)\s*=\s*"[^"]*"\s*,\s*"([^"]+)"\s*,/);
    const raw = match?.[1]?.trim();
    if (raw)
      results.push(raw);
  }
  return results;
}
async function solutionDeclaresAnyProject(solutionDir, solutionFileName, projectFiles) {
  const content = (await readBoundedFileAsync(path9.join(solutionDir, solutionFileName))).text;
  if (content === void 0)
    return void 0;
  const declared = parseDotnetSolutionProjectPaths(solutionFileName, content);
  for (const rel of declared) {
    const normalized = rel.replaceAll("\\", path9.sep).replaceAll("/", path9.sep);
    const resolved = path9.resolve(solutionDir, normalized);
    if (projectFiles.some((projectFile) => pathsEqual(resolved, projectFile))) {
      return true;
    }
  }
  return false;
}
async function csharpSolutionRoot(root, file) {
  const sessionCwd = process.cwd();
  const stop = sessionHoistCeiling(sessionCwd, file);
  const fsRoot = path9.parse(root).root;
  let projectFiles = [];
  for (const current of walkUpDirs(root, { spelling: true })) {
    if (current === fsRoot)
      break;
    const entries = await readDirEntriesSafeAsync(current);
    const named = (patterns) => entries.flatMap((entry) => patterns.some((pattern) => direntsHaveMarkerGlobMatch([entry], pattern)) ? [entry.name] : []);
    if (current === root) {
      projectFiles = named(DOTNET_CSHARP_PROJECT_MARKERS).map((name) => path9.join(root, name));
      if (projectFiles.length === 0)
        return root;
    }
    const [solution, ...others] = named(DOTNET_CSHARP_SOLUTION_MARKERS);
    if (solution !== void 0 && others.length === 0 && !await isExcludedLspRoot(current)) {
      const declares = await solutionDeclaresAnyProject(current, solution, projectFiles);
      if (declares === void 0)
        break;
      if (declares)
        return current === root ? root : enforceLspRootCeiling(current, sessionCwd, file);
    }
    if (stop !== void 0 && pathsEqual(current, stop))
      break;
    if (await markerExists(current, ".git"))
      break;
  }
  return root;
}
function CSharpWorkspaceRoot(markers) {
  const nearestRoot = createRootDetector(markers.flat());
  return withRootMarkers(async (file) => {
    const root = await bounded(nearestRoot(file), rootMtimeBound("lsp-csharp-nearest-root"));
    if (!root)
      return void 0;
    return await bounded(csharpSolutionRoot(root, file), rootMtimeBound("lsp-csharp-solution-root")) ?? root;
  }, nearestRoot.rootMarkers ?? []);
}
var CSharpServer = launchedServer({
  orphanProcess: {
    names: ["csharp-ls"],
    images: ["csharp-ls.exe", "dotnet.exe"]
  },
  id: "csharp",
  idleEviction: "unmeasured",
  role: "language",
  deviations: {
    WORKDONE_PROGRESS_READY: {
      rule: "WORKDONE_PROGRESS_READY",
      observed: "csharp-ls 0.20.0 and 0.21.0 answer textDocument/diagnostic with an empty full report while the workspace is still loading, and announce the load through $/progress (begin \u2248 the first answer + 250 ms) without the client advertising window.workDoneProgress; the empty pre-load answer is not the finished answer (0.22.0\u20130.28.0 hold the pull until loaded)",
      measuredIn: {
        probe: "workdone-progress",
        server: "csharp-ls 0.20.0",
        asOf: "2026-12-11",
        evidence: "issue #6077 and #6076 round 2: 20 cold runs (7+3 begins inside the 250 ms hold), first two pulls empty then the finding 7/7; designer probe probe-6077.mjs (design lane, #6077)"
      }
    },
    DIAGNOSTIC_REFRESH: {
      rule: "DIAGNOSTIC_REFRESH",
      observed: "csharp-ls 0.30.0.0 provides pull diagnostics (14 pulls in the capture) and sends no workspace/diagnostic/refresh",
      measuredIn: {
        probe: "diagnostic-refresh",
        server: "csharp-ls 0.30.0.0",
        asOf: "2026-12-20",
        evidence: "tool-smoke runs 50539622719, 50560021636, 50617397712 and 50619295900: DIAGNOSTIC_REFRESH cell inconclusive with raw { refreshes: 0 }; 0 refresh rows in csharp.jsonl"
      }
    }
  },
  // Documented (#3750): csharp-ls needs a solution or project.
  requiresProjectRoot: true,
  // Measured (#4806): with none below its cwd csharp-ls aborts the process.
  spawnNeedsProjectFile: true,
  name: "csharp-ls",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["csharp"],
  // No FileDirRoot fallback (#201): csharp-ls is a workspace server and should
  // not spawn once per source directory before a .sln/.csproj exists. Glob root
  // markers match real project filenames such as `App.csproj` / `App.sln`
  // (shared marker list — see file-kinds.ts, refs #895). Hoist to a containing
  // ancestor `.sln`/`.slnx` so multi-project solutions share one server (#5937).
  root: serverRoot("csharp", CSharpWorkspaceRoot),
  launch: {
    candidates: () => dotnetToolCandidates("csharp-ls"),
    args: [],
    runtimeInstall: {
      runtimeCommand: "dotnet",
      install: () => tryDotnetToolInstall("csharp-ls")
    }
  }
});
var OmniSharpServer = createInteractiveServer({
  orphanProcess: {
    names: ["OmniSharp"],
    images: ["OmniSharp.exe", "dotnet.exe"]
  },
  id: "omnisharp",
  name: "OmniSharp",
  executesProjectCode: true,
  // Documented (#3750): OmniSharp needs a solution or project.
  requiresProjectRoot: true,
  fallbackFor: "csharp",
  extensions: KIND_EXTENSIONS["csharp"],
  root: serverRoot("omnisharp", CSharpWorkspaceRoot),
  language: "csharp",
  command: "OmniSharp",
  args: ["--languageserver"]
});
var FSharpServer = launchedServer({
  orphanProcess: {
    names: ["fsautocomplete"],
    images: ["fsautocomplete.exe", "dotnet.exe"]
  },
  id: "fsharp",
  idleEviction: "unmeasured",
  role: "language",
  // #6218, #4782: fsautocomplete 0.87.0 (.NET 10.0.100, Linux) answers a
  // didChange that carries the bytes it already holds: 3/3 with nothing
  // pending, each publication at the new version (raw JSON-RPC session). It
  // does not re-check a dependent once its dependency changed: Program.fs
  // stayed silent after Facts.fs was renamed, and an identical re-send of it
  // was answered at its new version. Two held documents rewritten in one
  // burst, dependent first: the dependent's last answer was a stale error 2/15,
  // and 0/15 when it was sent again after its dependency. See LspResendRecheck.
  // #6222 F2: read by a touch that asks for a re-send of unchanged bytes
  // (`resendUnchanged`, the cascade's dependent re-touch) and by
  // `resyncHeldPrimaries`. The per-edit runner and `lens_diagnostics` re-send
  // no unchanged bytes, so it does not change their answer.
  resendRecheck: "rechecks",
  // Documented (#3750): FSAutocomplete needs a project.
  requiresProjectRoot: true,
  name: "FSAutocomplete",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["fsharp"],
  root: serverRoot("fsharp"),
  // fsautocomplete is a `dotnet tool` (#241), exactly like csharp-ls: prefer a
  // managed/.dotnet-tools copy, else `dotnet tool install` when the .NET SDK
  // is on PATH. dotnetToolCandidates covers the install target so the retry
  // resolves it.
  // #5904: fsautocomplete loads no project without `AutomaticWorkspaceInit`,
  // so a compilable project's `.fs` files type-check nowhere and the tool-smoke
  // fsharp row collects 0 diagnostics at every budget (the option is the
  // binding constraint, not the wait). Merged with the operator's
  // `serverOverrides.fsharp.initializationOptions` in `client-registry.ts`,
  // where an operator entry still wins.
  launch: {
    candidates: () => dotnetToolCandidates("fsautocomplete"),
    args: [],
    runtimeInstall: {
      runtimeCommand: "dotnet",
      install: () => tryDotnetToolInstall("fsautocomplete")
    },
    initialization: () => ({ AutomaticWorkspaceInit: true })
  }
});

// dist/clients/lsp/lombok.js
import * as fs3 from "node:fs";
import * as os6 from "node:os";
import * as path10 from "node:path";
var LOMBOK_ENV_KEYS = ["PI_LENS_LOMBOK_JAR", "LOMBOK_JAR"];
var LOMBOK_PROJECT_FILES = [
  "lombok.config",
  "pom.xml",
  "build.gradle",
  "build.gradle.kts",
  path10.join("gradle", "libs.versions.toml")
];
function fileExists(filePath) {
  if (!filePath)
    return false;
  try {
    return fs3.statSync(filePath).isFile();
  } catch {
    return false;
  }
}
function readTextIfSmall(filePath, maxBytes = 512 * 1024) {
  try {
    const stat3 = fs3.statSync(filePath);
    if (!stat3.isFile() || stat3.size > maxBytes)
      return "";
    return fs3.readFileSync(filePath, "utf-8");
  } catch {
    return "";
  }
}
function containsLombokDependency(text) {
  return /\borg\.projectlombok\b/i.test(text) || /<artifactId>\s*lombok\s*<\/artifactId>/i.test(text) || /\b(annotationProcessor|compileOnly|testCompileOnly|testAnnotationProcessor)\b[^\n]*\blombok\b/i.test(text);
}
function hasLombokProject(root) {
  const lombokConfig = path10.join(root, "lombok.config");
  if (fileExists(lombokConfig))
    return true;
  for (const name of LOMBOK_PROJECT_FILES) {
    if (name === "lombok.config")
      continue;
    const text = readTextIfSmall(path10.join(root, name));
    if (text && containsLombokDependency(text))
      return true;
  }
  return false;
}
function envJarCandidate(env) {
  for (const key of LOMBOK_ENV_KEYS) {
    const value = env[key]?.trim();
    if (fileExists(value))
      return path10.resolve(value);
  }
  return void 0;
}
function localJarCandidates(root) {
  return [
    path10.join(root, "lombok.jar"),
    path10.join(root, ".lombok", "lombok.jar"),
    path10.join(root, "lib", "lombok.jar"),
    path10.join(root, "libs", "lombok.jar")
  ];
}
function newestExistingJar(candidates) {
  let best;
  for (const candidate of candidates) {
    try {
      const stat3 = fs3.statSync(candidate);
      if (!stat3.isFile())
        continue;
      if (!best || stat3.mtimeMs > best.mtimeMs) {
        best = { filePath: candidate, mtimeMs: stat3.mtimeMs };
      }
    } catch {
    }
  }
  return best?.filePath;
}
function mavenLocalLombokJar(home = os6.homedir()) {
  const base = path10.join(home, ".m2", "repository", "org", "projectlombok", "lombok");
  let versions = [];
  try {
    versions = fs3.readdirSync(base);
  } catch {
    return void 0;
  }
  return newestExistingJar(versions.map((version) => path10.join(base, version, `lombok-${version}.jar`)));
}
function gradleCacheLombokJar(home = os6.homedir()) {
  const base = path10.join(home, ".gradle", "caches", "modules-2", "files-2.1", "org.projectlombok", "lombok");
  const candidates = [];
  let versions = [];
  try {
    versions = fs3.readdirSync(base);
  } catch {
    return void 0;
  }
  for (const version of versions) {
    const versionDir = path10.join(base, version);
    let hashes = [];
    try {
      hashes = fs3.readdirSync(versionDir);
    } catch {
      continue;
    }
    for (const hash of hashes) {
      candidates.push(path10.join(versionDir, hash, `lombok-${version}.jar`));
    }
  }
  return newestExistingJar(candidates);
}
function resolveLombokJar(root, env = process.env) {
  const explicit = envJarCandidate(env);
  if (explicit)
    return explicit;
  return newestExistingJar(localJarCandidates(root)) ?? mavenLocalLombokJar() ?? gradleCacheLombokJar();
}
function hasLombokJavaAgent(jvmArgs) {
  return /(^|\s)-javaagent:(?:"[^"]*lombok[^"]*\.jar"|\S*lombok\S*\.jar)/i.test(jvmArgs ?? "");
}
function resolveLombokJavaAgentArg(root, baseEnv = process.env) {
  if (baseEnv.PI_LENS_JAVA_LOMBOK === "0")
    return void 0;
  if (hasLombokJavaAgent(baseEnv.JDTLS_JVM_ARGS))
    return void 0;
  const explicitJar = envJarCandidate(baseEnv);
  if (!explicitJar && !hasLombokProject(root))
    return void 0;
  const jar = explicitJar ?? resolveLombokJar(root, baseEnv);
  return jar ? `-javaagent:${jar}` : void 0;
}
function createLombokJdtlsArgs(root, baseEnv = process.env) {
  const javaAgent = resolveLombokJavaAgentArg(root, baseEnv);
  return javaAgent ? [`--jvm-arg=${javaAgent}`] : [];
}

// dist/clients/lsp/servers/jvm.js
import { statSync as statSync4 } from "node:fs";
import path11 from "node:path";
async function declaresMavenModule(parentDir, parentPomPath, childDir) {
  const { text } = await readBoundedFileAsync(parentPomPath);
  if (text === void 0)
    return false;
  const content = stripXmlComments(text);
  const modulesBlock = content.match(/<modules>([\s\S]*?)<\/modules>/);
  if (!modulesBlock)
    return false;
  const resolvedChild = path11.resolve(childDir);
  for (const match of modulesBlock[1].matchAll(/<module>([^<]*)<\/module>/g)) {
    const declared = match[1].trim();
    if (pathsEqual(path11.resolve(parentDir, declared), resolvedChild))
      return true;
  }
  return false;
}
function JavaWorkspaceRoot(markers) {
  const moduleRoot = createRootDetector(markers.flat());
  return withRootMarkers(async (file) => {
    const root = await moduleRoot(file);
    if (!root)
      return void 0;
    if (!await markerExists(root, "pom.xml"))
      return root;
    const sessionCwd = process.cwd();
    const stop = sessionHoistCeiling(sessionCwd, file);
    let lastHop = root;
    const fsRoot = path11.parse(root).root;
    for (const current of walkUpDirs(root, { spelling: true })) {
      if (stop !== void 0 && current === stop)
        break;
      const parent = path11.dirname(current);
      if (parent === current || parent === fsRoot)
        break;
      if (!await markerExists(parent, "pom.xml"))
        continue;
      const parentPom = path11.join(parent, "pom.xml");
      if (!await declaresMavenModule(parent, parentPom, lastHop))
        break;
      lastHop = parent;
    }
    return enforceLspRootCeiling(lastHop, sessionCwd, file);
  }, moduleRoot.rootMarkers ?? []);
}
var JavaServer = createInteractiveServer({
  orphanProcess: {
    names: ["jdtls", "org.eclipse.equinox.launcher"],
    images: ["java.exe", "jdtls.exe"]
  },
  id: "java",
  name: "JDT Language Server",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["java"],
  root: serverRoot("java", JavaWorkspaceRoot),
  language: "java",
  command: () => process.env.JDTLS_PATH || "jdtls",
  args: (root) => createLombokJdtlsArgs(root),
  runtime: "java",
  // #5675: jdtls 1.63.0 (Temurin 25.0.5+8) answers a didChange that carries
  // the bytes it already holds: the cascade's re-send of an importer at
  // 19.331 was published for the new version at 19.847 (+516 ms, docVersion 1)
  // and republished the other importer at 19.855, 3/3 on the real smoke row
  // (see LspResendRecheck; transcripts in the PR body).
  resendRecheck: "rechecks"
});
var KotlinServer = launchedServer({
  orphanProcess: {
    names: ["kotlin-lsp", "kotlin-language-server"],
    images: ["java.exe"]
  },
  id: "kotlin",
  idleEviction: "resident",
  role: "language",
  name: "Kotlin Language Server",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["kotlin"],
  root: serverRoot("kotlin"),
  // Prefer the newer official Kotlin LSP CLI when available, but keep
  // compatibility with the older fwcd kotlin-language-server command.
  // #3400: a managed fwcd install when no PATH candidate launches. The
  // managed shim is consulted FIRST, but only exists once no PATH
  // candidate answered, so a PATH `kotlin-lsp` wins on a box that had
  // it before the managed install; one added afterwards does not.
  launch: {
    candidates: ["kotlin-lsp", "kotlin-language-server"],
    args: [],
    managedToolId: "kotlin-language-server"
  }
});
var GROOVY_LANGUAGE_SERVER_JAR_ENV = "GROOVY_LANGUAGE_SERVER_JAR";
var GroovyServer = {
  orphanProcess: {
    names: ["groovy-language-server", "groovy-language-server-all"],
    images: ["java.exe"]
  },
  id: "groovy",
  idleEviction: "unmeasured",
  role: "language",
  name: "Groovy Language Server",
  // The server imports the project through the Gradle Tooling API, which
  // evaluates the project's build scripts.
  executesProjectCode: true,
  // The server recompiles an open document from disk on pi-lens's own
  // first-open watched-files notice and publishes an empty set that erases
  // the error it just published (#5131), so it gets no such notice (#6524).
  echoesOwnNotice: true,
  deviations: {
    MIDWRITE_RECOVERY: {
      rule: "MIDWRITE_RECOVERY",
      observed: "groovy-language-server compiles the whole project on a change to any file and publishes a version-less empty set for each other file that had an error, fixed or not; a re-send of the file publishes the error again",
      measuredIn: {
        probe: "midwrite-recovery",
        server: "groovy-language-server (local nightly image 378dca63a2ac)",
        asOf: "2026-12-24",
        evidence: "#6524: raw LSP driver, two files; jdtls and gopls clear an unsent file only when it is fixed. The nightly midwrite-recovery cell reads one file and cannot see this"
      }
    }
  },
  extensions: [".groovy", ".gvy", ".gy", ".gsh"],
  root: serverRoot("groovy"),
  async spawn(root, options) {
    const env = await resolveJavaRuntimeEnv();
    const viaLauncher = await resolveAndLaunch({
      candidates: ["groovy-language-server"],
      args: [],
      cwd: root,
      ...env ? { env } : {}
    }, options?.allowInstall);
    if (viaLauncher)
      return viaLauncher;
    const jar = process.env[GROOVY_LANGUAGE_SERVER_JAR_ENV];
    const resolvedJar = jar ? path11.resolve(jar) : void 0;
    const jarIsFile = resolvedJar ? statSync4(resolvedJar, { throwIfNoEntry: false })?.isFile() ?? false : false;
    if (resolvedJar && jarIsFile) {
      try {
        const proc = await launchLSP("java", ["-jar", resolvedJar], {
          cwd: root,
          ...env ? { env } : {}
        });
        return { process: proc, source: "direct" };
      } catch (err) {
        logSessionStart(`lsp launch groovy: java -jar ${jar} failed: ${err instanceof Error ? err.message : String(err)}`);
        if (!hasSpawnFailureKind(err, "tool-not-found"))
          throw err;
      }
    }
    logSessionStart(`lsp launch groovy: not installed (no groovy-language-server on PATH; ${GROOVY_LANGUAGE_SERVER_JAR_ENV}=${jar ? `${jar} (${jarIsFile ? "java not found" : "no such file"})` : "unset"}). Run ./gradlew build in GroovyLanguageServer/groovy-language-server, then set ${GROOVY_LANGUAGE_SERVER_JAR_ENV} to build/libs/groovy-language-server-all.jar`);
    return void 0;
  }
};

// dist/clients/lsp/servers/python.js
import path12 from "node:path";
function pyrightInitialization(pythonPath) {
  return {
    python: {
      ...pythonPath ? { pythonPath } : {},
      analysis: { diagnosticMode: "openFilesOnly" }
    }
  };
}
async function pyprojectDeclaresChecker(dir) {
  const { text } = await readBoundedFileAsync(path12.join(dir, "pyproject.toml"));
  return text !== void 0 && (hasTomlTable(text, PYTHON_CHECKER_PYPROJECT_TABLE) || hasTomlTable(text, "\\[" + PYTHON_CHECKER_PYPROJECT_TABLE + "\\]"));
}
function pythonCheckerRoot(markers) {
  const [checkerConfigs = [], generic = []] = markers;
  return NearestRoot([...checkerConfigs, ...generic], void 0, void 0, {
    outranks: async (dir, marker) => checkerConfigs.includes(marker) || // `pyproject.toml` is a generic marker, and a checker's config only
    // when it carries one of the tables.
    marker === "pyproject.toml" && await pyprojectDeclaresChecker(dir),
    keepsOwnRoot: hasProjectVenv
  });
}
var PythonProjectRoot = serverRoot("python", pythonCheckerRoot);
var PythonServer = {
  orphanProcess: {
    names: ["pyright", "basedpyright", "ty"],
    images: ["node.exe", "pyright.exe", "basedpyright.exe", "ty.exe"]
  },
  id: "python",
  idleEviction: "transparent",
  role: "language",
  // #4782: every binary this row launches answers an unchanged-bytes
  // didChange for its new version (measured; see LspResendRecheck): pyright
  // 1.1.414, basedpyright 1.40.2 (idle 3/3, burst under load 6/6) and ty
  // 0.0.91 (idle 3/3, burst 6/6, burst under load 6/6). ty never re-checks a
  // dependent on its own after the dependency changes, so it needs the re-send
  // most.
  resendRecheck: "rechecks",
  name: "Pyright Language Server",
  extensions: KIND_EXTENSIONS["python"],
  root: PythonProjectRoot,
  async spawn(root, options) {
    const pythonEnvironment = await detectPythonEnvironment(root);
    const toolEnvironment = await getToolEnvironment();
    const env = augmentPythonEnvironment(toolEnvironment, pythonEnvironment);
    let source = "direct";
    const refusals = { refused: false, bareRefused: false };
    const projectPyright = await resolveAndLaunch({
      candidates: [
        ...pythonEnvironmentToolCandidates(pythonEnvironment, "pyright-langserver"),
        ...nodeBinLocalCandidates(root, "pyright-langserver"),
        ...pythonEnvironmentToolCandidates(pythonEnvironment, "basedpyright-langserver"),
        ...nodeBinLocalCandidates(root, "basedpyright-langserver")
      ],
      args: ["--stdio"],
      cwd: root,
      env,
      refusals
    }, false);
    if (projectPyright) {
      return {
        process: projectPyright.process,
        source: projectPyright.source,
        initialization: pyrightInitialization(pythonEnvironment?.pythonPath)
      };
    }
    const projectTy = await resolveAndLaunch({
      candidates: pythonEnvironmentToolCandidates(pythonEnvironment, "ty"),
      args: ["server"],
      cwd: root,
      env,
      refusals
    }, false);
    if (projectTy) {
      return { process: projectTy.process, source: projectTy.source };
    }
    const pathPyright = await resolveAndLaunch({
      candidates: ["pyright-langserver", "basedpyright-langserver"],
      args: ["--stdio"],
      cwd: root,
      env,
      refusals
    }, false);
    if (pathPyright) {
      return {
        process: pathPyright.process,
        source: pathPyright.source,
        initialization: pyrightInitialization(pythonEnvironment?.pythonPath)
      };
    }
    const pathTy = await resolveAndLaunch({
      candidates: ["ty"],
      args: ["server"],
      cwd: root,
      env,
      refusals
    }, false);
    if (pathTy) {
      return { process: pathTy.process, source: pathTy.source };
    }
    const { found: pyrightPath } = await lookupManagedTool("pyright", root, refusals, { allowInstall: canInstall(options?.allowInstall) });
    if (!pyrightPath)
      return void 0;
    source = "managed";
    const binDir = path12.dirname(pyrightPath);
    const isWindows2 = process.platform === "win32";
    const managedCandidates = isWindows2 ? [
      path12.join(binDir, "pyright-langserver.cmd"),
      path12.join(binDir, "pyright-langserver"),
      "pyright-langserver"
    ] : [path12.join(binDir, "pyright-langserver"), "pyright-langserver"];
    const resolved = await resolveAndLaunch({ candidates: managedCandidates, args: ["--stdio"], cwd: root, env }, false);
    if (!resolved)
      return void 0;
    return {
      process: resolved.process,
      source,
      initialization: pyrightInitialization(pythonEnvironment?.pythonPath)
    };
  }
};
var PythonJediServer = {
  orphanProcess: {
    names: ["jedi-language-server"],
    images: ["python.exe", "python3.exe", "jedi-language-server.exe"]
  },
  // One identity: `isJediCompileVerdictOutranked` matches `compile` rows by
  // this id, so the rule and the registration cannot drift (#4638).
  id: PYTHON_COMPILE_VERDICT_SERVER_ID,
  idleEviction: "transparent",
  role: "language",
  name: "Jedi Language Server",
  fallbackFor: "python",
  extensions: KIND_EXTENSIONS["python"],
  root: PythonProjectRoot,
  async spawn(root, options) {
    const pythonEnvironment = await detectPythonEnvironment(root);
    const toolEnvironment = await getToolEnvironment();
    const env = augmentPythonEnvironment(toolEnvironment, pythonEnvironment);
    const initialization = pythonEnvironment ? { workspace: { environmentPath: pythonEnvironment.pythonPath } } : {};
    const refusals = { refused: false, bareRefused: false };
    if (pythonEnvironment) {
      try {
        const projectLaunched = await resolveAndLaunch({
          candidates: pythonEnvironmentToolCandidates(pythonEnvironment, "jedi-language-server"),
          args: [],
          cwd: root,
          env,
          refusals
        }, options?.allowInstall);
        if (projectLaunched)
          return { ...projectLaunched, initialization };
      } catch (err) {
        recordDegradationOnce({
          kind: "python-project-launch-failed",
          subject: root,
          reason: `jedi could not launch from the project interpreter ${pythonEnvironment.pythonPath}: ${err instanceof Error ? err.message : String(err)}`,
          metadata: { tool: "jedi-language-server" }
        });
      }
    }
    const launched = await resolveAndLaunch({
      candidates: ["jedi-language-server"],
      args: [],
      cwd: root,
      env: toolEnvironment,
      managedToolId: "jedi-language-server",
      refusals
    }, options?.allowInstall);
    if (!launched)
      return void 0;
    return { ...launched, initialization };
  }
};

// dist/clients/lsp/servers/rust.js
import path13 from "node:path";
function cargoWorkspaceDeclaresMember(workspaceContent, parentDir, childDir) {
  const relativePath = toProjectRelativePath(childDir, parentDir);
  if (isAbsoluteFilePath(relativePath))
    return false;
  const matches = (pattern) => matchesWorkspaceMemberPattern(pattern, relativePath, CARGO_WORKSPACE_MEMBER_DIALECT, () => recordDegradationOnce({
    kind: "workspace-glob-cap",
    subject: String(pattern.length),
    reason: "workspace glob matcher exceeded its memo-table cell cap"
  }));
  const excluded = readCargoWorkspaceExclude(workspaceContent);
  if (excluded.some(matches))
    return false;
  return readCargoWorkspaceMembers(workspaceContent).some(matches);
}
function RustWorkspaceRoot(markers) {
  const crateRoot = createRootDetector(markers.flat());
  return withRootMarkers(async (file) => {
    const root = await crateRoot(file);
    if (!root)
      return void 0;
    const sessionCwd = process.cwd();
    const stop = sessionHoistCeiling(sessionCwd, file);
    const fsRoot = path13.parse(root).root;
    for (const current of walkUpDirs(root, { spelling: true })) {
      if (stop !== void 0 && current === stop)
        break;
      const parent = path13.dirname(current);
      if (parent === current || parent === fsRoot)
        break;
      const parentCargoPath = path13.join(parent, "Cargo.toml");
      const parentCargoContent = (await readBoundedFileAsync(parentCargoPath)).text;
      if (parentCargoContent !== void 0 && hasCargoWorkspaceTable(parentCargoContent)) {
        if (cargoWorkspaceDeclaresMember(parentCargoContent, parent, root)) {
          return enforceLspRootCeiling(parent, sessionCwd, file);
        }
        break;
      }
    }
    return root;
  }, crateRoot.rootMarkers ?? []);
}
var RustServer = launchedServer({
  orphanProcess: { names: ["rust-analyzer"], images: ["rust-analyzer.exe"] },
  id: "rust",
  idleEviction: "resident",
  role: "language",
  // Measured (#3750): rust-analyzer answers an empty result for a detached file.
  requiresProjectRoot: true,
  name: "rust-analyzer",
  settingsSection: "rust-analyzer",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["rust"],
  // No FileDirRoot fallback (#201): rust-analyzer is a heavy workspace server
  // that is useless without a Cargo manifest. With the fallback, every .rs file
  // written before a Cargo.toml exists resolved to its OWN directory as the
  // root, and since clients dedup by `${serverId}:${root}`, each directory
  // spawned a separate rust-analyzer (one per file/dir during scaffolding).
  // Returning undefined here skips the spawn until a Cargo.toml gives a stable,
  // shared crate root — then all files share one server.
  root: serverRoot("rust", RustWorkspaceRoot),
  // Prefer rustup-installed rust-analyzer; fall back to GitHub-downloaded
  // managed copy. Canonical-bin discovery (#241): include ~/.cargo/bin so a
  // cargo/rustup-managed rust-analyzer resolves before paying for a download
  // even when ~/.cargo/bin isn't on PATH.
  launch: {
    candidates: (_root, refusals) => cargoBinCandidates("rust-analyzer", refusals),
    args: [],
    managedToolId: "rust-analyzer",
    initialization: () => ({
      cargo: { buildScripts: { enable: true } },
      procMacro: { enable: true },
      diagnostics: { enable: true }
    })
  }
});

// dist/clients/shell-dialect.js
import * as path14 from "node:path";
var SHELLCHECK_SUPPORTED_DIALECTS = [
  "sh",
  "bash",
  "dash",
  "ksh",
  "busybox"
];
function isShellcheckDialectSupported(dialect) {
  return SHELLCHECK_SUPPORTED_DIALECTS.includes(dialect);
}
function isZshDialect(dialect) {
  return dialect === "zsh";
}
var SHEBANG_REGEXP = /^#!(.+)/;
var SHEBANG_INTERPRETER_REGEXP = /^[/](?:[^ /]+[/])*(?:env +(?:-S +)?)?([^ /]+)(?: +([^ /]+))?/;
var SHELLCHECK_SHELL_OR_EMPTY_REGEXP = /^\s*(?:#\s*shellcheck\s+(?:\S+\s+)*shell=(\w+)|#|$)/;
var DIALECT_SNIFF_BYTES = 4096;
function parseShebang(content) {
  const match = SHEBANG_REGEXP.exec(content);
  if (!match || !match[1])
    return null;
  const interpreter = SHEBANG_INTERPRETER_REGEXP.exec(match[1].trim());
  if (!interpreter || !interpreter[1])
    return null;
  return { name: interpreter[1].trim(), firstArg: interpreter[2] };
}
var SHEBANG_SNIFF_BYTES = 256;
function readShebangInterpreter(filePath) {
  const head = readRegularFileHead(filePath, SHEBANG_SNIFF_BYTES);
  if (head === null)
    return null;
  return parseShebang(completeTokens(head));
}
function parseShellDirective(content) {
  for (const line of content.split("\n")) {
    const match = SHELLCHECK_SHELL_OR_EMPTY_REGEXP.exec(line);
    if (match === null)
      break;
    if (match[1])
      return match[1].trim();
  }
  return null;
}
function completeTokens(head) {
  if (!head.filled)
    return head.text;
  const lineStart = head.text.lastIndexOf("\n") + 1;
  const line = head.text.slice(lineStart);
  return head.text.slice(0, lineStart) + line.slice(0, line.lastIndexOf(" ") + 1);
}
function resolveShellFileDialect(filePath) {
  const head = readRegularFileHead(filePath, DIALECT_SNIFF_BYTES);
  if (head === null)
    return { shebang: null, directive: null, dialect: "bash" };
  const content = completeTokens(head);
  const directive = parseShellDirective(content);
  const shebang = parseShebang(content)?.name ?? null;
  const parsed = directive ?? shebang ?? (path14.extname(filePath).toLowerCase() === ".zsh" ? "zsh" : null);
  return {
    shebang,
    directive,
    dialect: parsed ?? "bash"
  };
}

// dist/clients/lsp/servers/simple.js
import { existsSync as existsSync4, mkdirSync as mkdirSync2 } from "node:fs";
import path15 from "node:path";
var GoServer = launchedServer({
  orphanProcess: { names: ["gopls"], images: ["gopls.exe"] },
  id: "go",
  idleEviction: "unmeasured",
  role: "language",
  name: "gopls",
  extensions: KIND_EXTENSIONS["go"],
  root: serverRoot("go"),
  // Canonical-bin discovery (#241): include $GOPATH/bin so a gopls that
  // `go install` dropped there resolves even when it isn't on PATH —
  // which is also the retry target after the runtimeInstall below.
  launch: {
    candidates: (_root, refusals) => goBinCandidates("gopls", refusals),
    args: [],
    runtimeInstall: { runtimeCommand: "go", install: tryGoInstallGopls },
    initialization: () => ({ ui: { semanticTokens: true } })
  }
});
var RubyServer = {
  orphanProcess: {
    names: ["ruby-lsp", "solargraph", "rubocop"],
    images: ["ruby.exe"]
  },
  id: "ruby",
  idleEviction: "unmeasured",
  role: "language",
  deviations: {
    DIAGNOSTIC_REFRESH: {
      rule: "DIAGNOSTIC_REFRESH",
      observed: "Ruby LSP 0.26.11 provides pull diagnostics (11 pulls in the capture) and sends no workspace/diagnostic/refresh",
      measuredIn: {
        probe: "diagnostic-refresh",
        server: "Ruby LSP 0.26.11",
        asOf: "2026-12-20",
        evidence: "tool-smoke runs 50539622719, 50560021636, 50617397712 and 50619295900: DIAGNOSTIC_REFRESH cell inconclusive with raw { refreshes: 0 }; 0 refresh rows in ruby.jsonl"
      }
    }
  },
  name: "Ruby LSP",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["ruby"],
  root: serverRoot("ruby"),
  // Ruby LSP may need extra time to finish composed-bundle setup before it can
  // answer initialize/documentSymbol on cold start.
  initializeTimeoutMs: 3e4,
  clientWaitTimeoutMs: 3e4,
  async spawn(root, options) {
    const rubylsp = await resolveAndLaunch({
      candidates: ["ruby-lsp", ...rubyBinCandidates("ruby-lsp")],
      args: [],
      cwd: root,
      runtimeInstall: {
        runtimeCommand: "gem",
        install: () => tryGemInstall("ruby-lsp"),
        retryCandidates: ["ruby-lsp", ...rubyBinCandidates("ruby-lsp")]
      }
    }, options?.allowInstall);
    if (rubylsp)
      return rubylsp;
    const solargraph = await resolveAndLaunch({
      candidates: ["solargraph", ...rubyBinCandidates("solargraph")],
      args: ["stdio"],
      cwd: root
    }, false);
    if (solargraph)
      return solargraph;
    return resolveAndLaunch({
      candidates: ["rubocop", ...rubyBinCandidates("rubocop")],
      args: ["--lsp"],
      cwd: root
    }, false);
  }
};
var PHPServer = launchedServer({
  orphanProcess: { names: ["intelephense"], images: ["node.exe"] },
  id: "php",
  idleEviction: "transparent",
  role: "language",
  name: "Intelephense",
  extensions: KIND_EXTENSIONS["php"],
  root: serverRoot("php"),
  launch: {
    candidates: (root) => nodeBinCandidates(root, "intelephense"),
    args: ["--stdio"],
    managedToolId: "intelephense",
    initialization: () => ({
      storagePath: path15.join(getGlobalPiLensDir(), "intelephense")
    })
  }
});
function buildPsesArgs(bundleDir) {
  const script = path15.join(bundleDir, "PowerShellEditorServices", "Start-EditorServices.ps1");
  const sessionDir = path15.join(getGlobalPiLensDir(), "pses", `${process.pid}-${Date.now()}`);
  mkdirSync2(sessionDir, { recursive: true });
  const logPath = path15.join(sessionDir, "pses.log");
  const sessionDetailsPath = path15.join(sessionDir, "session.json");
  return [
    "-NoLogo",
    "-NoProfile",
    "-NonInteractive",
    // Unsigned bundled script + mark-of-the-web on Windows — Bypass so it runs;
    // ignored by non-Windows pwsh.
    "-ExecutionPolicy",
    "Bypass",
    "-File",
    script,
    "-HostName",
    "pi-lens",
    "-HostProfileId",
    "pi-lens",
    "-HostVersion",
    "1.0.0",
    "-BundledModulesPath",
    bundleDir,
    "-LogPath",
    logPath,
    "-LogLevel",
    "Warning",
    "-SessionDetailsPath",
    sessionDetailsPath,
    "-Stdio",
    "-LanguageServiceOnly"
  ];
}
var PowerShellServer = {
  orphanProcess: {
    names: ["PowerShellEditorServices", "Start-EditorServices.ps1"],
    images: ["pwsh.exe", "powershell.exe"]
  },
  id: "powershell",
  idleEviction: "resident",
  role: "language",
  name: "PowerShell Editor Services",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["powershell"],
  // Index at the workspace (script modules reference siblings); fall back to the
  // file dir.
  root: serverRoot("powershell"),
  spawn(root, options) {
    return resolveAndLaunchBundle({
      runtimeCandidates: ["pwsh", "powershell"],
      bundleToolId: "powershell-editor-services",
      cwd: root,
      args: buildPsesArgs
    }, options?.allowInstall);
  }
};
var LeanServer = createInteractiveServer({
  orphanProcess: { names: ["lake", "lean"], images: ["lake.exe", "lean.exe"] },
  id: "lean",
  name: "Lean 4 Language Server",
  extensions: KIND_EXTENSIONS.lean,
  root: serverRoot("lean"),
  language: "lean",
  // Documented (#3750): `lake serve` analyses a file only when a Lake project
  // roots it; a root-fallback empty answer is unconfirmed, not clean.
  requiresProjectRoot: true,
  // `lake serve` loads and interprets the project's `lakefile.lean` and its
  // imported build scripts, so it executes project-owned code: refuse it until
  // the host grants project trust (#4269).
  executesProjectCode: true,
  command: "lake",
  args: ["serve"]
});
var SwiftServer = createInteractiveServer({
  orphanProcess: { names: ["sourcekit-lsp"], images: ["sourcekit-lsp.exe"] },
  id: "swift",
  name: "SourceKit-LSP",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["swift"],
  // buildServer.json: the BSP config sourcekit-lsp reads for Xcode projects
  // (xcode-build-server); without it as a root each file is checked alone (#4854).
  root: serverRoot("swift"),
  language: "swift",
  command: "sourcekit-lsp"
});
var DartServer = createInteractiveServer({
  orphanProcess: { names: ["dart"], images: ["dart.exe"] },
  id: "dart",
  executesProjectCode: true,
  name: "Dart Analysis Server",
  extensions: KIND_EXTENSIONS["dart"],
  root: serverRoot("dart"),
  language: "dart",
  command: "dart",
  args: ["language-server", "--protocol=lsp"]
});
var LuaServer = createTreeBinaryServer({
  id: "lua",
  name: "Lua Language Server",
  extensions: KIND_EXTENSIONS["lua"],
  root: serverRoot("lua"),
  binaryName: "lua-language-server",
  binRelPath: "bin/lua-language-server"
});
var CppServer = createTreeBinaryServer({
  id: "cpp",
  idleEviction: "transparent",
  // #6574: clangd 22.1.0 over raw JSON-RPC, a didChange of the same text and a
  // didSave: no publish 4/4 with no header changed, a publish 2/2 with one
  // changed. With both fields: a publish 6/6, about 120 ms after the send.
  resendRecheck: "when-forced",
  name: "clangd",
  extensions: KIND_EXTENSIONS["cxx"],
  root: serverRoot("cpp"),
  binaryName: "clangd",
  binRelPath: "bin/clangd",
  args: ["--background-index"]
});
var ZigServer = launchedServer({
  orphanProcess: { names: ["zls"], images: ["zls.exe"] },
  id: "zig",
  executesProjectCode: true,
  idleEviction: "unmeasured",
  role: "language",
  name: "ZLS",
  extensions: KIND_EXTENSIONS["zig"],
  root: serverRoot("zig"),
  launch: {
    candidates: ["zls"],
    args: [],
    managedToolId: "zls"
  }
});
var HaskellServer = createInteractiveServer({
  orphanProcess: {
    names: ["haskell-language-server"],
    images: [
      "haskell-language-server-wrapper.exe",
      "haskell-language-server.exe"
    ]
  },
  id: "haskell",
  name: "Haskell Language Server",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["haskell"],
  root: serverRoot("haskell"),
  language: "haskell",
  command: "haskell-language-server-wrapper",
  args: ["--lsp"]
});
var ElixirServer = createInteractiveServer({
  orphanProcess: {
    names: ["elixir-ls", "language_server.sh", "ElixirLS"],
    images: ["erl.exe", "elixir.exe"]
  },
  id: "elixir",
  name: "ElixirLS",
  executesProjectCode: true,
  extensions: KIND_EXTENSIONS["elixir"],
  root: serverRoot("elixir"),
  language: "elixir",
  command: "elixir-ls"
});
var ElixirExpertServer = launchedServer({
  orphanProcess: { names: ["expert"], images: ["expert.exe", "erl.exe"] },
  id: "expert",
  idleEviction: "resident",
  role: "language",
  name: "Expert",
  executesProjectCode: true,
  fallbackFor: "elixir",
  extensions: KIND_EXTENSIONS["elixir"],
  root: serverRoot("expert"),
  availabilityKey: "expert",
  launch: {
    candidates: ["expert"],
    args: ["--stdio"],
    managedToolId: "expert"
  },
  autoInstall: async () => Boolean(await ensureTool("expert"))
});
var GleamServer = launchedServer({
  orphanProcess: { names: ["gleam"], images: ["gleam.exe"] },
  id: "gleam",
  idleEviction: "unmeasured",
  role: "language",
  name: "Gleam LSP",
  extensions: KIND_EXTENSIONS["gleam"],
  root: serverRoot("gleam"),
  // Prefer a PATH `gleam` (full toolchain); fall back to the managed
  // GitHub-release binary. `gleam lsp` is the server entrypoint either way.
  launch: {
    candidates: ["gleam"],
    args: ["lsp"],
    managedToolId: "gleam"
  }
});
var TinymistServer = launchedServer({
  orphanProcess: { names: ["tinymist"], images: ["tinymist.exe"] },
  id: "tinymist",
  executesProjectCode: true,
  idleEviction: "unmeasured",
  role: "language",
  name: "Tinymist",
  extensions: extensionsForLanguage("typst"),
  root: serverRoot("tinymist"),
  availabilityKey: "tinymist",
  launch: {
    candidates: ["tinymist"],
    args: ["lsp"],
    managedToolId: "tinymist"
  }
});
var MarksmanServer = launchedServer({
  orphanProcess: { names: ["marksman"], images: ["marksman.exe"] },
  id: "marksman",
  idleEviction: "transparent",
  role: "language",
  deviations: {
    REPUBLISH_ON_CHANGE: {
      rule: "REPUBLISH_ON_CHANGE",
      observed: "marksman 2026-02-08 publishes nothing for a changed text whose diagnostics equal the last set",
      measuredIn: {
        probe: "republish-on-change",
        server: "marksman 2026-02-08",
        asOf: "2026-12-16",
        evidence: "tests/fixtures/lsp-conformance/marksman-2026-02-08.jsonl: v2 sent at 6946 ms and silent for 6 s, v3 answered in 209 ms"
      }
    }
  },
  name: "Marksman",
  extensions: KIND_EXTENSIONS["markdown"],
  // Index at the workspace root so cross-file checks (broken intra-repo links,
  // missing/renamed anchors, heading refs) see the whole tree; fall back to the
  // file's directory when there's no project marker.
  root: serverRoot("marksman"),
  // Prefer a PATH `marksman`; fall back to the managed GitHub-release binary.
  // `marksman server` is the stdio LSP entrypoint either way.
  launch: {
    candidates: ["marksman"],
    args: ["server"],
    managedToolId: "marksman"
  }
});
var OCamlServer = createInteractiveServer({
  orphanProcess: { names: ["ocamllsp"], images: ["ocamllsp.exe"] },
  id: "ocaml",
  executesProjectCode: true,
  name: "ocamllsp",
  extensions: KIND_EXTENSIONS["ocaml"],
  root: serverRoot("ocaml"),
  language: "ocaml",
  command: "ocamllsp"
});
var ClojureServer = launchedServer({
  orphanProcess: { names: ["clojure-lsp"], images: ["clojure-lsp.exe"] },
  id: "clojure",
  executesProjectCode: true,
  idleEviction: "transparent",
  role: "language",
  name: "Clojure LSP",
  extensions: KIND_EXTENSIONS["clojure"],
  root: serverRoot("clojure"),
  // Prefer a PATH `clojure-lsp`; fall back to the managed self-contained
  // native (GraalVM) GitHub-release binary — no JVM needed either way.
  launch: {
    candidates: ["clojure-lsp"],
    args: [],
    managedToolId: "clojure-lsp"
  }
});
var CueServer = launchedServer({
  orphanProcess: { names: ["cue"], images: ["cue.exe"] },
  id: "cue",
  idleEviction: "unmeasured",
  // #6574: cue 0.18.1 over raw JSON-RPC: a clean text sent again got no publish
  // in 38 of 38 sends. A change of the module's language version was published
  // for the open file after the watched-file event: a new finding after 600 ms,
  // a cleared one after 2 ms.
  resendRecheck: "silent",
  role: "language",
  name: "CUE Language Server",
  extensions: KIND_EXTENSIONS["cue"],
  root: serverRoot("cue"),
  launch: {
    candidates: ["cue"],
    args: ["lsp", "serve"],
    managedToolId: "cue"
  }
});
var TerraformServer = launchedServer({
  orphanProcess: { names: ["terraform-ls"], images: ["terraform-ls.exe"] },
  id: "terraform",
  executesProjectCode: true,
  idleEviction: "unmeasured",
  role: "language",
  name: "Terraform LSP",
  extensions: KIND_EXTENSIONS["terraform"],
  root: serverRoot("terraform"),
  launch: {
    candidates: ["terraform-ls"],
    args: ["serve"],
    managedToolId: "terraform-ls"
  }
});
var NixServer = createInteractiveServer({
  orphanProcess: { names: ["nixd"], images: ["nixd.exe"] },
  id: "nix",
  executesProjectCode: true,
  name: "nixd",
  extensions: KIND_EXTENSIONS["nix"],
  root: serverRoot("nix"),
  language: "nix",
  command: "nixd"
});
var BashServer = launchedServer({
  orphanProcess: { names: ["bash-language-server"], images: ["node.exe"] },
  id: "bash",
  idleEviction: "transparent",
  role: "language",
  name: "Bash Language Server",
  // #3968: narrowed from [".bash", ".sh", ".zsh"] — bash-language-server does
  // not support zsh (its own analyzer refuses the dialect), and its ≥5.7.0
  // lint flow even feeds shebang'd zsh to its embedded shellcheck, importing
  // SC1071-class noise through the LSP lane. `shuck` owns `.zsh` when
  // installed; when it is not, the shellcheck runner's dialect gate keeps
  // zsh quiet instead of falling back to a zsh-illiterate analyzer.
  extensions: [".bash", ".sh"],
  // #3969 also needs the content gate: .sh/.bash may declare zsh. Only zsh is
  // excluded; every other dialect keeps its pre-#3969 selection (#3968 AC1).
  // This reads up to 4 KB of the file from disk on each candidate lookup.
  pathFilter(filePath) {
    return !isZshDialect(resolveShellFileDialect(filePath).dialect);
  },
  root: serverRoot("bash"),
  // #2194 bounded the installer's own verification at 20s; the dispatch
  // touch's client-wait floor stayed at the shared 5s default, so a cold
  // spawn could still race that budget and read as unavailable even after
  // installer verification cleared it. Match the installer bound (#2169).
  // `initializeTimeoutMs` matches it too: the measured cold start
  // (9,667ms, #2194) has headroom under the unraised 15s default, but
  // leaving the two fields mismatched is the same latent shape that made
  // the Prisma/Vue raise a no-op (fix-round F1, #2233) — a slower host
  // than the one measured would still hit the 15s inner kill despite the
  // caller being willing to wait 20s. Equalizing costs nothing on the
  // success path and removes the mismatch outright.
  clientWaitTimeoutMs: 2e4,
  initializeTimeoutMs: 2e4,
  launch: {
    candidates: (root) => nodeBinCandidates(root, "bash-language-server"),
    args: ["start"],
    managedToolId: "bash-language-server"
  }
});
var ShuckServer = createInteractiveServer({
  orphanProcess: { names: ["shuck"], images: ["shuck.exe"] },
  id: "shuck",
  deviations: {
    DIAGNOSTIC_REFRESH: {
      rule: "DIAGNOSTIC_REFRESH",
      observed: "shuck 0.2.13 provides pull diagnostics (11 pulls in the capture) and sends no workspace/diagnostic/refresh",
      measuredIn: {
        probe: "diagnostic-refresh",
        server: "shuck 0.2.13",
        asOf: "2026-12-20",
        evidence: "tool-smoke runs 50539622719, 50560021636, 50617397712 and 50619295900: DIAGNOSTIC_REFRESH cell inconclusive with raw { refreshes: 0 }; 0 refresh rows in shuck.jsonl"
      }
    }
  },
  name: "Shuck",
  extensions: [".zsh"],
  root: serverRoot("shuck"),
  language: "shell",
  command: "shuck",
  args: ["server"]
});
var FishServer = launchedServer({
  orphanProcess: { names: ["fish-lsp"], images: ["node.exe"] },
  id: "fish",
  idleEviction: "transparent",
  role: "language",
  name: "Fish Language Server",
  extensions: KIND_EXTENSIONS["fish"],
  root: serverRoot("fish"),
  launch: {
    candidates: (root) => nodeBinCandidates(root, "fish-lsp"),
    args: ["start", "--stdio"],
    managedToolId: "fish-lsp"
  }
});
var CMakeServer = launchedServer({
  orphanProcess: {
    names: ["cmake-language-server"],
    images: ["python.exe", "python3.exe", "cmake-language-server.exe"]
  },
  id: "cmake",
  executesProjectCode: true,
  idleEviction: "unmeasured",
  role: "language",
  deviations: {
    noDiagnostics: {
      rule: "REPUBLISH_ON_CHANGE",
      observed: "cmake-language-server 0.1.11 announces no diagnostics provider and publishes no textDocument/publishDiagnostics",
      measuredIn: {
        probe: "republish-on-change",
        server: "cmake-language-server 0.1.11",
        asOf: "2026-12-20",
        evidence: "tool-smoke run 50619295900 (94bcecb791, schema 18): cmake.jsonl INITIALIZE_RAW.raw.diagnosticProvider: null and 0 textDocument/publishDiagnostics rows"
      }
    }
  },
  name: "CMake Language Server",
  // CMake's canonical project file has no .cmake suffix. The configured-server
  // matcher supports exact basenames as well as extensions.
  extensions: [...KIND_EXTENSIONS["cmake"], "CMakeLists.txt"],
  root: serverRoot("cmake"),
  launch: {
    candidates: ["cmake-language-server"],
    args: [],
    managedToolId: "cmake-language-server"
  }
});
var DockerServer = launchedServer({
  orphanProcess: { names: ["docker-langserver"], images: ["node.exe"] },
  id: "docker",
  idleEviction: "transparent",
  role: "language",
  name: "Dockerfile Language Server",
  extensions: [".dockerfile", "Dockerfile"],
  root: serverRoot("docker"),
  launch: {
    candidates: (root) => nodeBinCandidates(root, "docker-langserver"),
    args: ["--stdio"],
    managedToolId: "dockerfile-language-server-nodejs"
  }
});
var DockerOfficialServer = launchedServer({
  orphanProcess: {
    names: ["docker-language-server"],
    images: ["docker-language-server.exe"]
  },
  id: "docker-official",
  idleEviction: "transparent",
  role: "language",
  name: "Docker Language Server (official)",
  fallbackFor: "docker",
  extensions: [".dockerfile", "Dockerfile"],
  root: serverRoot("docker-official"),
  launch: {
    candidates: (root) => nodeBinCandidates(root, "docker-language-server"),
    args: ["start", "--stdio"]
  }
});
var YamlServer = launchedServer({
  orphanProcess: { names: ["yaml-language-server"], images: ["node.exe"] },
  id: "yaml",
  idleEviction: "transparent",
  role: "language",
  name: "YAML Language Server",
  extensions: KIND_EXTENSIONS["yaml"],
  root: serverRoot("yaml"),
  launch: {
    candidates: (root) => nodeBinCandidates(root, "yaml-language-server"),
    args: ["--stdio"],
    managedToolId: "yaml-language-server"
  }
});
var JsonServer = launchedServer({
  orphanProcess: {
    names: ["vscode-json-language-server"],
    images: ["node.exe"]
  },
  id: "json",
  idleEviction: "transparent",
  role: "language",
  deviations: {
    DIAGNOSTIC_REFRESH: {
      rule: "DIAGNOSTIC_REFRESH",
      observed: "vscode-json-language-server provides pull diagnostics (11 pulls in the capture) and sends no workspace/diagnostic/refresh",
      measuredIn: {
        probe: "diagnostic-refresh",
        server: "vscode-json-language-server (serverInfo absent)",
        asOf: "2026-12-20",
        evidence: "tool-smoke runs 50539622719, 50560021636, 50617397712 and 50619295900: DIAGNOSTIC_REFRESH cell inconclusive with raw { refreshes: 0 }; 0 refresh rows in json.jsonl"
      }
    }
  },
  name: "VSCode JSON Language Server",
  extensions: KIND_EXTENSIONS["json"],
  root: serverRoot("json"),
  // See BashServer above: the installer's 20s verification bound (#2194)
  // does not, on its own, raise the dispatch touch's cold-spawn wait floor.
  // Mirror it here so a cold spawn cannot lose that race either (#2169).
  // `initializeTimeoutMs` matches it for the same reason as BashServer
  // above (fix-round F1, #2233).
  clientWaitTimeoutMs: 2e4,
  initializeTimeoutMs: 2e4,
  launch: {
    candidates: ["vscode-json-language-server"],
    args: ["--stdio"],
    managedToolId: "vscode-json-language-server"
  }
});
var HtmlServer = launchedServer({
  orphanProcess: {
    names: ["vscode-html-language-server"],
    images: ["node.exe"]
  },
  id: "html",
  idleEviction: "transparent",
  role: "language",
  deviations: {
    DIAGNOSTIC_REFRESH: {
      rule: "DIAGNOSTIC_REFRESH",
      observed: "vscode-html-language-server provides pull diagnostics (11 pulls in the capture) and sends no workspace/diagnostic/refresh",
      measuredIn: {
        probe: "diagnostic-refresh",
        server: "vscode-html-language-server (serverInfo absent)",
        asOf: "2026-12-20",
        evidence: "tool-smoke runs 50539622719, 50560021636, 50617397712 and 50619295900: DIAGNOSTIC_REFRESH cell inconclusive with raw { refreshes: 0 }; 0 refresh rows in html.jsonl"
      }
    }
  },
  name: "VSCode HTML Language Server",
  extensions: KIND_EXTENSIONS["html"],
  root: serverRoot("html"),
  launch: {
    candidates: (root) => nodeBinCandidates(root, "vscode-html-language-server"),
    args: ["--stdio"],
    managedToolId: "vscode-html-languageserver-bin"
  }
});
var TomlServer = launchedServer({
  orphanProcess: { names: ["taplo"], images: ["taplo.exe"] },
  id: "toml",
  idleEviction: "unmeasured",
  role: "language",
  name: "Taplo",
  extensions: KIND_EXTENSIONS["toml"],
  root: serverRoot("toml"),
  launch: {
    // #5410 CR4: never the project's `node_modules/.bin/taplo`. That is npm
    // `@taplo/cli`, a build without the LSP (`taplo lsp` exits 1): the taplo
    // runner runs it as a CLI, and the server cannot.
    candidates: ["taplo"],
    args: ["lsp", "stdio"],
    managedToolId: "taplo"
  }
});
var PrismaServer = launchedServer({
  orphanProcess: { names: ["prisma-language-server"], images: ["node.exe"] },
  id: "prisma",
  idleEviction: "transparent",
  role: "language",
  name: "Prisma Language Server",
  extensions: KIND_EXTENSIONS["prisma"],
  root: serverRoot("prisma"),
  // Matches the installer's 40s verification bound above (#2169): the
  // dispatch touch's cold-spawn wait floor defaults to 5s and would
  // otherwise time the client out well before the binary answers.
  // `initializeTimeoutMs` MUST be set alongside it (RubyServer's own
  // precedent below): unset, it falls back to the 15s
  // `INITIALIZE_TIMEOUT_MS` default in `clients/lsp/client.ts`, which
  // hard-kills the child mid-handshake — a real cold Prisma run measured
  // up to 27.3s, so the spawn would die there before this wait ever gets
  // a chance to matter (fix-round F1, #2233).
  clientWaitTimeoutMs: 4e4,
  initializeTimeoutMs: 4e4,
  launch: {
    candidates: (root) => nodeBinCandidates(root, "prisma-language-server"),
    args: ["--stdio"],
    managedToolId: "@prisma/language-server"
  }
});
var VueServer = {
  orphanProcess: { names: ["vue-language-server"], images: ["node.exe"] },
  id: "vue",
  fallbackFor: "typescript",
  executesProjectCode: true,
  idleEviction: "unmeasured",
  role: "language",
  name: "Vue Language Server",
  extensions: [".vue"],
  root: serverRoot("vue"),
  // Vue's launcher loads the full language-service bundle before answering,
  // matching the installer's 30s verification bound (#2176). The dispatch
  // touch's cold-spawn wait floor defaults to 5s and needs the same raise so
  // a cold spawn cannot time out there instead. `initializeTimeoutMs` MUST
  // match: unset, it falls back to the 15s default in `clients/lsp/client.ts`
  // and hard-kills a cold spawn (measured up to 22.6s in #2188, 16.2s here)
  // mid-handshake before this wait can matter (fix-round F1, #2233).
  clientWaitTimeoutMs: 3e4,
  initializeTimeoutMs: 3e4,
  async spawn(root, options) {
    const tsserverPath = await findTsserverPath(root, options?.allowInstall, options);
    const hasPackageJson = existsSync4(path15.join(root, "package.json"));
    const hasNodeModules = existsSync4(path15.join(root, "node_modules"));
    if (hasPackageJson && !hasNodeModules) {
      logSessionStart(`lsp vue: node_modules missing in ${root} \u2014 Vue navigation may be limited. Run: npm install (or pnpm/yarn install) in this project.`);
    }
    const proc = await resolveAndLaunch({
      candidates: nodeBinCandidates(root, "vue-language-server"),
      args: ["--stdio"],
      cwd: root,
      managedToolId: "@vue/language-server"
    }, options?.allowInstall);
    if (!proc)
      return void 0;
    return {
      process: proc.process,
      source: proc.source,
      initialization: tsserverPath ? { typescript: { tsdk: path15.dirname(tsserverPath) } } : void 0
    };
  }
};
var SvelteServer = {
  orphanProcess: {
    names: ["svelteserver", "svelte-language-server"],
    images: ["node.exe"]
  },
  id: "svelte",
  executesProjectCode: true,
  idleEviction: "resident",
  role: "language",
  name: "Svelte Language Server",
  extensions: [".svelte"],
  root: serverRoot("svelte"),
  // Matches the installer's 20s verification bound above (#2169): the
  // dispatch touch's cold-spawn wait floor defaults to 5s and would
  // otherwise time the client out well before the binary answers.
  // `initializeTimeoutMs` matches it for the same reason as BashServer
  // above (fix-round F1, #2233).
  clientWaitTimeoutMs: 2e4,
  initializeTimeoutMs: 2e4,
  async spawn(root, options) {
    const tsserverPath = await findTsserverPath(root, options?.allowInstall, options);
    const proc = await resolveAndLaunch({
      candidates: [
        ...nodeBinCandidates(root, "svelteserver"),
        ...nodeBinCandidates(root, "svelte-language-server")
      ],
      args: ["--stdio"],
      cwd: root,
      managedToolId: "svelte-language-server"
    }, options?.allowInstall);
    if (!proc)
      return void 0;
    return {
      process: proc.process,
      source: proc.source,
      initialization: tsserverPath ? { typescript: { tsdk: path15.dirname(tsserverPath) } } : void 0
    };
  }
};
var CssServer = launchedServer({
  orphanProcess: {
    names: ["vscode-css-language-server"],
    images: ["node.exe"]
  },
  id: "css",
  idleEviction: "transparent",
  role: "language",
  deviations: {
    DIAGNOSTIC_REFRESH: {
      rule: "DIAGNOSTIC_REFRESH",
      observed: "vscode-css-language-server provides pull diagnostics (11 pulls in the capture) and sends no workspace/diagnostic/refresh",
      measuredIn: {
        probe: "diagnostic-refresh",
        server: "vscode-css-language-server (serverInfo absent)",
        asOf: "2026-12-20",
        evidence: "tool-smoke runs 50539622719, 50560021636, 50617397712 and 50619295900: DIAGNOSTIC_REFRESH cell inconclusive with raw { refreshes: 0 }; 0 refresh rows in css.jsonl"
      }
    }
  },
  name: "CSS Language Server",
  extensions: KIND_EXTENSIONS["css"],
  root: serverRoot("css"),
  launch: {
    candidates: (root) => nodeBinCandidates(root, "vscode-css-language-server"),
    args: ["--stdio"],
    managedToolId: "vscode-css-languageserver"
  }
});

// dist/clients/lsp/server-covers.js
var BUILTIN_SERVER_RUNNER_COVERS = /* @__PURE__ */ new Map([
  ["bash", { runnerIds: ["shellcheck"] }],
  ["shuck", { runnerIds: ["shellcheck"] }],
  ["toml", { runnerIds: ["taplo"] }]
]);

// dist/clients/lsp/server.js
var LSP_SERVERS = [
  TypeScriptServer,
  DenoServer,
  PythonServer,
  // pyright / basedpyright — preferred; openFilesOnly avoids cold-start; ty (#717) is a local-only opt-in fallback
  PythonJediServer,
  // fallback when neither pyright nor basedpyright is available
  GoServer,
  RustServer,
  RubyServer,
  PHPServer,
  PowerShellServer,
  // PowerShell Editor Services — pwsh-bootstrapped module bundle (#278)
  CSharpServer,
  OmniSharpServer,
  FSharpServer,
  JavaServer,
  KotlinServer,
  GroovyServer,
  LeanServer,
  SwiftServer,
  DartServer,
  LuaServer,
  CppServer,
  ZigServer,
  HaskellServer,
  ElixirServer,
  ElixirExpertServer,
  GleamServer,
  TinymistServer,
  MarksmanServer,
  OCamlServer,
  ClojureServer,
  CueServer,
  TerraformServer,
  NixServer,
  BashServer,
  ShuckServer,
  FishServer,
  CMakeServer,
  DockerServer,
  DockerOfficialServer,
  // alternate of docker; acquired only when docker declines (#3939)
  YamlServer,
  JsonServer,
  HtmlServer,
  TomlServer,
  PrismaServer,
  // Web frameworks & styling
  VueServer,
  SvelteServer,
  CssServer,
  // Auxiliary (cross-cutting, diagnostic-only) servers go last — never primary.
  OpengrepServer,
  AstGrepServer,
  ZizmorServer,
  TyposServer,
  FallowServer
  // opt-in (--lens-fallow), JS/TS only
];
function getServerById(id) {
  return LSP_SERVERS.find((server) => server.id === id);
}

// dist/clients/lsp/session-roots.js
import path16 from "node:path";
var SESSION_ROOT_CAP = 128;
var sessionRoots = getProcessSingleton("lsp-session-roots", 1, () => new BoundedFifoMap(SESSION_ROOT_CAP));
function noteEvictedRoots(evicted) {
  const roots = evicted.map(([root]) => root);
  if (roots.length > 0) {
    incrementDegradationCount({
      kind: "lsp-session-root-evicted",
      subject: `cap=${SESSION_ROOT_CAP}`,
      reason: `session root registry at capacity; will load the dropped root again on the next session start or tool call naming it (dropped: ${roots[0]})`
    });
  }
  return roots;
}
function canonicalSessionRoot(input) {
  return normalizeMapKey(isAbsoluteFilePath(input) ? input : path16.resolve(input));
}
function registerSessionRoot(cwd) {
  const root = canonicalSessionRoot(cwd);
  if (sessionRoots.has(root))
    return [];
  return noteEvictedRoots(sessionRoots.set(root, void 0));
}
function setSessionRootConfig(cwd, config) {
  return noteEvictedRoots(sessionRoots.set(canonicalSessionRoot(cwd), config));
}
function sessionRootConfigForFile(filePath) {
  const resolvedFilePath = canonicalSessionRoot(filePath);
  let bestMatch;
  for (const [root, config] of sessionRoots) {
    if (config === void 0)
      continue;
    if (!isSameOrWithin(root, resolvedFilePath))
      continue;
    if (!bestMatch || root.length > bestMatch.root.length) {
      bestMatch = { root, config };
    }
  }
  return bestMatch?.config;
}
function disabledPrimaries(filePath) {
  const config = sessionRootConfigForFile(filePath);
  if (!config || config.disabledServerIds.size === 0)
    return { disabledServerIds: [], fallbackServerIds: [] };
  const { ext, base } = fileMatchKeys(filePath);
  const off = config.disabledServerIds;
  const primaries = registeredServers(config, LSP_SERVERS).filter((server) => !isAuxiliary(server) && fileMatchReason(server, filePath, ext, base) === "selected");
  const ownerOff = (server) => server.fallbackFor === void 0 || off.has(server.fallbackFor);
  return {
    disabledServerIds: primaries.filter((server) => off.has(server.id) && ownerOff(server)).map((server) => server.id),
    fallbackServerIds: primaries.filter((server) => server.fallbackFor !== void 0 && off.has(server.fallbackFor)).map((server) => server.id)
  };
}
function isSessionRootRegistered(cwd) {
  return sessionRoots.has(canonicalSessionRoot(cwd));
}
function shouldInitializeSessionRoot(cwd, readyRoots) {
  const normalized = path16.resolve(cwd);
  return !readyRoots.has(normalized) || !isSessionRootRegistered(cwd);
}
function isOutsideAllSessionRoots(filePath) {
  if (sessionRoots.size === 0)
    return false;
  const resolved = canonicalSessionRoot(filePath);
  for (const root of sessionRoots.keys()) {
    if (isSameOrWithin(root, resolved))
      return false;
  }
  return true;
}
function getSessionRootsForTelemetry(limit = 4) {
  return [...sessionRoots.keys()].sort((a, b) => Number(a > b) - Number(a < b)).slice(0, limit);
}
function resetSessionRootsForTests() {
  sessionRoots.clear();
}

// dist/clients/language-config.js
import * as os7 from "node:os";
import { basename, dirname as dirname3 } from "node:path";

// dist/clients/language-key.js
import { extname as extname2 } from "node:path";
var SHELL_LANGUAGE_ID = "shell";
var SHELL_DIALECT_KEYS = [
  "sh",
  "bash",
  "zsh",
  "dash",
  "ash",
  "ksh",
  "mksh",
  "busybox"
];
var LANGUAGE_IDS = new Set(LANGUAGES.map((entry) => entry.id));
var BY_ID = new Map(LANGUAGES.map((entry) => [entry.id, entry]));
var DIALECT_KEYS = new Set(SHELL_DIALECT_KEYS);
function parseLanguageKey(key) {
  if (LANGUAGE_IDS.has(key))
    return { language: key };
  if (DIALECT_KEYS.has(key))
    return { language: SHELL_LANGUAGE_ID, dialect: key };
  return void 0;
}
var INTERPRETER_LANGUAGES = new Map([
  ["python", "python"],
  ["pypy", "python"],
  ["node", "javascript"],
  ["nodejs", "javascript"],
  ["bun", "javascript"],
  ["deno", "typescript"],
  ["ts-node", "typescript"],
  ["tsx", "typescript"],
  ...SHELL_DIALECT_KEYS.map((name) => [name, SHELL_LANGUAGE_ID]),
  ["fish", "fish"],
  ["ruby", "ruby"],
  ["jruby", "ruby"],
  ["perl", "perl"],
  ["lua", "lua"],
  ["luajit", "lua"],
  ["php", "php"],
  ["pwsh", "powershell"],
  ["elixir", "elixir"],
  ["swift", "swift"],
  ["groovy", "groovy"],
  ["julia", "julia"],
  ["rscript", "r"]
]);
var NOT_A_VERSION = /* @__PURE__ */ new Set(["perl6"]);
var BUSYBOX_SHELL_APPLETS = /* @__PURE__ */ new Set(["sh", "ash"]);
function stripTrailingDigits(name) {
  return name.replace(/[\d.]+$/, "");
}
function languageForInterpreter(interpreter, firstArg) {
  const name = interpreter.toLowerCase();
  if (NOT_A_VERSION.has(name.replace(/\.[\d.]+$/, "")))
    return void 0;
  const key = INTERPRETER_LANGUAGES.has(name) ? name : stripTrailingDigits(name);
  if (key === "busybox" && !BUSYBOX_SHELL_APPLETS.has(firstArg ?? ""))
    return void 0;
  return INTERPRETER_LANGUAGES.get(key);
}
function resolveFileLanguage(filePath) {
  const byName = resolveLanguage(filePath);
  if (byName)
    return { entry: byName, source: "name" };
  if (extname2(filePath) !== "")
    return void 0;
  const program = readShebangInterpreter(filePath);
  const id = program === null ? void 0 : languageForInterpreter(program.name, program.firstArg);
  const entry = id === void 0 ? void 0 : BY_ID.get(id);
  return entry === void 0 ? void 0 : { entry, source: "shebang" };
}
var SHELL_DIALECT_EXTENSIONS = /* @__PURE__ */ new Map([
  [".zsh", "zsh"],
  [".bash", "bash"]
]);
function shellDialect(filePath) {
  const resolved = resolveShellFileDialect(filePath);
  if (resolved.directive !== null)
    return { dialect: resolved.dialect, source: "directive" };
  if (resolved.shebang !== null) {
    const stripped = stripTrailingDigits(resolved.shebang);
    return {
      dialect: DIALECT_KEYS.has(stripped) ? stripped : resolved.dialect,
      source: "shebang"
    };
  }
  const ext = extname2(filePath).toLowerCase();
  const byExtension = SHELL_DIALECT_EXTENSIONS.get(ext);
  if (byExtension !== void 0)
    return { dialect: byExtension, source: "extension" };
  if (ext === ".sh")
    return { dialect: resolved.dialect, source: "default" };
  return void 0;
}
function resolveLanguageKey(filePath) {
  const resolved = resolveFileLanguage(filePath);
  if (resolved === void 0)
    return { language: void 0, candidates: [] };
  const { entry, source: languageSource } = resolved;
  const base = {
    language: entry.id,
    ...entry.kind === void 0 ? {} : { kind: entry.kind },
    languageSource
  };
  if (entry.id !== SHELL_LANGUAGE_ID)
    return { ...base, candidates: [entry.id] };
  const dialect = shellDialect(filePath);
  if (dialect === void 0)
    return { ...base, candidates: [entry.id] };
  return {
    ...base,
    dialect,
    candidates: DIALECT_KEYS.has(dialect.dialect) ? [dialect.dialect, entry.id] : [entry.id]
  };
}

// dist/clients/language-config.js
var LANGUAGES_NAMESPACE_KEY = "languages";
var LANGUAGE_DOMAINS = ["lsp", "lint", "format", "autofix"];
var APPLY_MODES = ["always", "unconfigured"];
function asRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function languagePointer(key, ...fields) {
  const escaped = key.replaceAll("~", "~0").replaceAll("/", "~1");
  return [`/${LANGUAGES_NAMESPACE_KEY}/${escaped}`, ...fields].join("/");
}
function holdsPath(root, segments) {
  let node = root;
  for (const segment of segments) {
    const fields = asRecord(node);
    if (!fields || !Object.hasOwn(fields, segment))
      return false;
    node = fields[segment];
  }
  return true;
}
function documentHolding(resolution, pointer) {
  const segments = pointer.split("/").slice(1).map((segment) => segment.replaceAll("~1", "/").replaceAll("~0", "~"));
  for (let index = resolution.documents.length - 1; index >= 0; index -= 1) {
    const document = resolution.documents[index];
    if (document && holdsPath(document.value, segments))
      return document;
  }
  return void 0;
}
function recordFor(resolution, pointer, reason) {
  const decidedBy = resolution.provenance.get(pointer);
  const holder = decidedBy ? void 0 : documentHolding(resolution, pointer);
  const file = decidedBy?.file ?? holder?.file ?? resolution.documents.at(-1)?.file ?? "";
  const tier = decidedBy?.tier ?? holder?.tier;
  return {
    code: "PILENS_CFG_0005",
    file,
    key: pointer,
    subject: migrationSubject(file, pointer),
    reason,
    ...tier ? { tier } : {}
  };
}
function stringList(value) {
  if (!Array.isArray(value))
    return void 0;
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const member of value) {
    if (typeof member !== "string" || seen.has(member))
      continue;
    seen.add(member);
    out.push(member);
  }
  return out;
}
function domainOf(value, strings, lists = []) {
  const body = asRecord(value);
  if (!body)
    return void 0;
  const out = {};
  if (typeof body.enabled === "boolean")
    out.enabled = body.enabled;
  for (const key of strings)
    if (typeof body[key] === "string")
      out[key] = body[key];
  for (const key of lists) {
    const list = stringList(body[key]);
    if (list !== void 0)
      out[key] = list;
  }
  return Object.keys(out).length === 0 ? void 0 : out;
}
function lintPolicyOf(value) {
  const lint = domainOf(value, ["mode"], ["tools"]);
  if (lint && lint.mode !== "all" && lint.mode !== "fallback") {
    delete lint.mode;
    if (Object.keys(lint).length === 0)
      return void 0;
  }
  return lint;
}
function lintModeRecord(resolution, key, lint) {
  if (!lint?.tools || lint.tools.length < 2 || lint.mode !== void 0)
    return void 0;
  return recordFor(resolution, languagePointer(key, "lint", "tools"), `languages.${boundedKeyLabel(key)}.lint names several tools without a mode; running them all (set mode to "all" or "fallback")`);
}
var KNOWN_FIELDS = {
  files: null,
  lsp: ["enabled", "server", "apply"],
  lint: ["enabled", "tools", "mode", "apply"],
  format: ["enabled", "formatter", "apply"],
  autofix: ["enabled", "tools", "apply"]
};
function unknownFieldRecords(resolution, key, body) {
  const records = [];
  const unknown = (pointer, label) => records.push(recordFor(resolution, pointer, `languages.${boundedKeyLabel(key)}.${label} is not a known setting; ignored`));
  for (const [field, value] of Object.entries(body)) {
    if (!Object.hasOwn(KNOWN_FIELDS, field)) {
      unknown(languagePointer(key, field), boundedKeyLabel(field));
      continue;
    }
    const subfields = KNOWN_FIELDS[field];
    const domain = asRecord(value);
    if (!subfields || !domain)
      continue;
    for (const sub of Object.keys(domain))
      if (!subfields.includes(sub))
        unknown(languagePointer(key, field, sub), `${field}.${boundedKeyLabel(sub)}`);
  }
  return records;
}
var TOOL_CHOICE_FIELD = {
  lsp: "server",
  lint: "tools",
  format: "formatter",
  autofix: "tools"
};
function withApply(resolution, key, domain, parsed, raw) {
  const declared = asRecord(raw)?.apply;
  const valid = APPLY_MODES.find((mode) => mode === declared);
  if (!parsed)
    return void 0;
  const field = TOOL_CHOICE_FIELD[domain];
  if (parsed[field] === void 0)
    return parsed;
  const tier = resolution.provenance.get(languagePointer(key, domain, field))?.tier;
  const apply = valid ?? (tier === "global" ? "unconfigured" : "always");
  return { ...parsed, apply };
}
function yieldsToProject(domain, probe) {
  if (!domain || domain.enabled === false)
    return void 0;
  if (domain.apply !== "unconfigured")
    return void 0;
  return probe();
}
function filesBaseOf(resolution, key) {
  const provenance = resolution.provenance.get(languagePointer(key, "files"));
  if (provenance?.tier === "global")
    return realpathOrResolve(os7.homedir());
  return provenance?.file === void 0 ? void 0 : dirname3(provenance.file);
}
function filesRankOf(resolution, key) {
  const file = resolution.provenance.get(languagePointer(key, "files"))?.file;
  if (file === void 0)
    return { rank: -1, order: 0 };
  for (let index = resolution.documents.length - 1; index >= 0; index -= 1) {
    const document = resolution.documents[index];
    if (document?.file !== file)
      continue;
    const section = asRecord(asRecord(document.value)?.[LANGUAGES_NAMESPACE_KEY]);
    return {
      rank: index,
      order: section === void 0 ? 0 : Object.keys(section).indexOf(key)
    };
  }
  return { rank: -1, order: 0 };
}
function languageConfigOf(resolution) {
  const section = asRecord(resolution.value[LANGUAGES_NAMESPACE_KEY]);
  if (!section)
    return { config: void 0, records: [] };
  const ranked = [];
  const records = [];
  for (const [key, raw] of Object.entries(section)) {
    const parsed = parseLanguageKey(key);
    if (!parsed) {
      records.push(recordFor(resolution, languagePointer(key), `languages key "${boundedKeyLabel(key)}" is not a known language id or shell dialect; dropped`));
      continue;
    }
    const body = asRecord(raw);
    if (!body)
      continue;
    records.push(...unknownFieldRecords(resolution, key, body));
    const files = stringList(body.files);
    const filesBase = files === void 0 ? void 0 : filesBaseOf(resolution, key);
    const lsp = withApply(resolution, key, "lsp", domainOf(body.lsp, ["server"]), body.lsp);
    const lint = withApply(resolution, key, "lint", lintPolicyOf(body.lint), body.lint);
    const format = withApply(resolution, key, "format", domainOf(body.format, ["formatter"]), body.format);
    const autofix = withApply(resolution, key, "autofix", domainOf(body.autofix, [], ["tools"]), body.autofix);
    const modeRecord = lintModeRecord(resolution, key, lint);
    if (modeRecord)
      records.push(modeRecord);
    ranked.push({
      ...files === void 0 ? { rank: -1, order: 0 } : filesRankOf(resolution, key),
      policy: {
        key,
        parsed,
        ...files === void 0 ? {} : { files },
        ...filesBase === void 0 ? {} : { filesBase },
        ...lsp === void 0 ? {} : { lsp },
        ...lint === void 0 ? {} : { lint },
        ...format === void 0 ? {} : { format },
        ...autofix === void 0 ? {} : { autofix }
      }
    });
  }
  ranked.sort((a, b) => b.rank - a.rank || a.order - b.order);
  const entries = new Map(ranked.map(({ policy }) => [policy.key, policy]));
  return {
    config: entries.size === 0 ? void 0 : { entries },
    records
  };
}
var PATTERN_OPTIONS = { dot: true, nocomment: true, nonegate: true };
function languageFilePatternMatches(pattern, filePath, base) {
  if (pattern.length === 0)
    return false;
  if (!pattern.includes("/"))
    return R(basename(toPosix(filePath)), pattern, PATTERN_OPTIONS);
  if (base === void 0)
    return false;
  const rel = insideBase(base, filePath);
  if (rel === void 0)
    return false;
  return R(rel, pattern.replace(/^\/+/, ""), PATTERN_OPTIONS);
}
function insideBase(base, filePath) {
  const direct = relativeInside(base, filePath);
  if (direct !== void 0)
    return direct === "" ? void 0 : direct;
  const real = realpathOrResolve(filePath);
  if (real === filePath)
    return void 0;
  const viaReal = relativeInside(base, real);
  return viaReal === "" ? void 0 : viaReal;
}
function languagePolicyForFile(config, filePath) {
  if (!config)
    return void 0;
  for (const policy of config.entries.values()) {
    if (policy.files?.some((pattern) => languageFilePatternMatches(pattern, filePath, policy.filesBase)))
      return { policy, via: "files" };
  }
  const resolved = resolveFileLanguage(filePath);
  if (resolved === void 0)
    return void 0;
  const id = resolved.entry.id;
  const wantsDialect = [...config.entries.values()].some((policy) => policy.parsed.language === id && policy.parsed.dialect !== void 0);
  if (!wantsDialect) {
    const policy = config.entries.get(id);
    return policy ? {
      policy,
      via: "language",
      language: {
        language: id,
        ...resolved.entry.kind === void 0 ? {} : { kind: resolved.entry.kind },
        languageSource: resolved.source,
        candidates: [id]
      }
    } : void 0;
  }
  const language = resolveLanguageKey(filePath);
  for (const candidate of language.candidates) {
    const policy = config.entries.get(candidate);
    if (policy)
      return { policy, via: "language", language };
  }
  return void 0;
}
function configuredLspServers(config, filePath) {
  const match = languagePolicyForFile(config, filePath);
  const lsp = match?.policy.lsp;
  if (!match || !lsp)
    return void 0;
  if (lsp.enabled === false)
    return { ids: [], match };
  if (lsp.server !== void 0)
    return { ids: lsp.unusable ? [] : [lsp.server], match };
  return void 0;
}
function configuredLintOf(policy) {
  const lint = policy?.lint;
  if (!lint)
    return void 0;
  if (lint.enabled === false)
    return { tools: [], mode: lint.mode ?? "all" };
  if (lint.tools !== void 0)
    return { tools: lint.tools, mode: lint.mode ?? "all" };
  return void 0;
}
function configuredFormatterOf(policy) {
  const format = policy?.format;
  if (!format)
    return void 0;
  if (format.enabled === false)
    return null;
  return format.formatter;
}
function configuredAutofixOf(policy) {
  const autofix = policy?.autofix;
  if (autofix?.enabled === false)
    return { from: "autofix", tools: [] };
  if (autofix?.tools !== void 0)
    return { from: "autofix", tools: autofix.tools };
  const lint = configuredLintOf(policy);
  if (lint !== void 0)
    return { from: "lint", tools: lint.tools };
  return void 0;
}

// dist/clients/lsp/config.js
function resetLSPConfigWarnCache() {
  resetIgnoredConfigWarnCache("lsp-config");
}
function asRecord2(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
var CONFIG_RESOLVED_PHASE = "config_resolved";
function configResolutionKey(cwd) {
  return normalizeFilePath(path17.resolve(normalizeFilePath(cwd)));
}
function publishConfigResolutionPending(cwd) {
  logSessionStart(`session_start config_resolution_pending session=${currentSessionRecordId()} root=${configResolutionKey(cwd)}`);
}
function recordConfigResolved(cwd, resolution, lspConfig, homeDir, resolveMs) {
  const root = configResolutionKey(cwd);
  if (!claimPhaseOncePerSession(CONFIG_RESOLVED_PHASE, root)) {
    return;
  }
  const summary = summarizeConfigResolution(resolution, homeDir);
  const sessionId = currentSessionRecordId();
  const deniedServers = lspConfig.disabledServers?.length ?? 0;
  const legacyDocuments = summary.documents.filter((document) => document.legacy).length;
  logLatency({
    type: "phase",
    phase: CONFIG_RESOLVED_PHASE,
    filePath: root,
    durationMs: resolveMs,
    metadata: {
      sessionId,
      documents: summary.documents,
      countsByTier: summary.countsByTier,
      recordCount: summary.recordCount,
      deniedServers,
      resolveMs
    }
  });
  logSessionStart(`config resolved documents=${summary.documents.length} legacy=${legacyDocuments} records=${summary.recordCount} deniedServers=${deniedServers} resolveMs=${resolveMs} session=${sessionId} root=${root}`);
}
async function loadLSPConfig(cwd, homeDir = os8.homedir(), options = {}) {
  const reporting = options.report !== false;
  publishConfigResolutionPending(cwd);
  const resolveStartedAt = Date.now();
  const resolution = resolvePiLensConfig({
    cwd,
    globalDir: getGlobalPiLensDir(),
    // The global tier reads the PRODUCTION resolution (global-config-location
    // PR, refs #2457): which file supplies it is an env fact (PI_LENS_CONFIG_PATH,
    // then a legacy default, then PI_CODING_AGENT_DIR, then the
    // PI_LENS_HOME-relocated canonical default), not a property of the
    // `$HOME` this call's project walk is ceiling-bounded by. `homeDir`
    // stays threaded below for the walk and `globalDir`; a test redirecting
    // the global tier does it through the env, the same way production is
    // controlled.
    globalConfigPath: getPiLensGlobalConfigPath(),
    homeDir,
    // The subsystem comes from the failing DOCUMENT, not from this loader
    // (#2445). This resolution opens `~/.pi-lens/config.json` and
    // `.pi-lens.json` as well as the LSP-scoped files, and reporting all of
    // them as `lsp-config` announced an "invalid LSP config" for a file whose
    // contents are pi-lens settings. An LSP-scoped file still reports here.
    ...reporting ? { onReadError: reportConfigReadFailure } : {}
  });
  const configProblems = newLspConfigProblems();
  const config = lspConfigOf(resolution.value, configProblems, resolution);
  const languages = languageConfigOf(resolution);
  if (reporting) {
    const languageRecords = [
      ...languages.records,
      ...languageLspRecords(resolution, languages.config, config)
    ];
    reportPiLensConfigRecords([
      ...resolution.records,
      ...coversClaimRecords(resolution, configProblems),
      ...disabledServerRecords(resolution, configProblems),
      ...finalizeRecords(languageRecords, languageRecords.at(-1))
    ]);
  }
  recordCoversUnvalidated(resolution, configProblems);
  recordConfigResolved(cwd, resolution, config, homeDir, Date.now() - resolveStartedAt);
  return config;
}
function newLspConfigProblems() {
  return { refusals: [], unvalidated: [], unknownDisabled: [] };
}
function coversPointer(serverId) {
  return `/${LSP_NAMESPACE_KEY}/servers/${serverId}/covers`;
}
function coversClaimSource(resolution, pointer) {
  let candidate = pointer;
  while (candidate !== void 0) {
    const entry = resolution.provenance.get(candidate);
    if (entry) {
      return {
        file: entry.file ?? "",
        ...entry.tier ? { tier: entry.tier } : {}
      };
    }
    const cut = candidate.lastIndexOf("/");
    candidate = cut > 0 ? candidate.slice(0, cut) : void 0;
  }
  return { file: resolution.documents.at(-1)?.file ?? "" };
}
function coversClaimRecords(resolution, problems) {
  return problems.refusals.map((refusal) => {
    const pointer = coversPointer(refusal.serverId);
    const { file, tier } = coversClaimSource(resolution, pointer);
    const dropped = refusal.declaredCount - refusal.keptCount;
    return {
      code: "PILENS_CFG_0005",
      file,
      key: pointer,
      subject: migrationSubject(file, pointer),
      reason: `lsp.servers.${refusal.serverId}.covers declares member(s) that are not recognized dispatch runner ids; ${dropped} of ${refusal.declaredCount} member(s) dropped, the server still ` + keptTail(refusal.keptCount),
      ...tier ? { tier } : {}
    };
  });
}
function disabledServerRecords(resolution, problems) {
  const records = problems.unknownDisabled.map(({ id, index }) => {
    const pointer = `/${LSP_NAMESPACE_KEY}/disabledServers/${index}`;
    const { file, tier } = coversClaimSource(resolution, pointer);
    return {
      code: "PILENS_CFG_0005",
      file,
      key: pointer,
      subject: migrationSubject(file, pointer),
      reason: `lsp.disabledServers entry "${boundedKeyLabel(id)}" is not a recognized LSP server id; dropped`,
      ...tier ? { tier } : {}
    };
  });
  return finalizeRecords(records, records.at(-1));
}
function keptTail(keptCount) {
  return keptCount > 0 ? "registers with the remaining covers claim" : "registers with no covers claim";
}
function recordCoversUnvalidated(resolution, problems) {
  for (const unvalidated of problems.unvalidated) {
    const pointer = coversPointer(unvalidated.serverId);
    const { file } = coversClaimSource(resolution, pointer);
    recordDegradationOnce({
      kind: "lsp-covers-unvalidated",
      subject: `${file}\0${pointer}`,
      reason: "no runner registry has populated this process yet; the covers claim was accepted without runner-id validation and the next config load validates it",
      metadata: { pointer }
    });
  }
}
function coversValidatedServers(servers, problems = void 0) {
  const out = {};
  for (const [id, raw] of Object.entries(servers)) {
    const entry = raw;
    if (!entry.covers?.length) {
      out[id] = entry;
      continue;
    }
    if (!runnerIdentityPopulated()) {
      problems?.unvalidated.push({ serverId: id });
      out[id] = entry;
      continue;
    }
    const kept = [];
    for (const member of entry.covers) {
      if (isKnownRunnerId(member))
        kept.push(member);
    }
    if (kept.length === entry.covers.length) {
      out[id] = entry;
      continue;
    }
    problems?.refusals.push({
      serverId: id,
      declaredCount: entry.covers.length,
      keptCount: kept.length
    });
    const { covers: _dropped, ...rest } = entry;
    out[id] = kept.length > 0 ? { ...rest, covers: kept } : rest;
  }
  return out;
}
function customServerSpecsOf(value) {
  const servers = asRecord2(lspSectionOf(value).servers);
  return servers ? coversValidatedServers(servers) : {};
}
function knownDisabledServerIds(members, declared, problems) {
  const kept = [];
  members.forEach((member, index) => {
    if (typeof member !== "string") {
      kept.push(member);
      return;
    }
    if (getServerById(member) !== void 0 || declared !== void 0 && Object.hasOwn(declared, member)) {
      kept.push(member);
      return;
    }
    problems?.unknownDisabled.push({ id: member, index });
  });
  return kept;
}
function lspConfigOf(value, problems, resolution) {
  const provenance = resolution?.provenance;
  const section = lspSectionOf(value);
  const config = {};
  const servers = asRecord2(section.servers);
  if (servers)
    config.servers = coversValidatedServers(servers, problems);
  const serverOverrides = asRecord2(section.serverOverrides);
  if (serverOverrides) {
    config.serverOverrides = serverOverrides;
  }
  if (Array.isArray(section.disabledServers)) {
    config.disabledServers = knownDisabledServerIds(section.disabledServers, servers, problems);
  }
  if (Array.isArray(section.warmFiles)) {
    config.warmFiles = section.warmFiles;
  }
  if (provenance) {
    Object.defineProperty(config, "__provenance", {
      value: provenance,
      enumerable: false
    });
  }
  const languages = languageConfigOf({
    value,
    provenance: provenance ?? /* @__PURE__ */ new Map(),
    records: [],
    documents: resolution?.documents ?? [],
    inspectedConfigSources: []
  }).config;
  if (languages) {
    Object.defineProperty(config, "__languages", {
      value: languages,
      enumerable: false
    });
  }
  return config;
}
function customServerLaunch(config, id) {
  const { command } = config;
  if (typeof command === "string" && command !== "") {
    return { program: command, argv: config.args ?? ["--stdio"] };
  }
  if (Array.isArray(command) && typeof command[0] === "string" && command[0] !== "" && command.every((part) => typeof part === "string")) {
    return {
      program: command[0],
      argv: [...command.slice(1), ...config.args ?? []]
    };
  }
  throw new Error(`lsp.servers.${id}.command must be a non-empty string or a non-empty array of strings`);
}
function createCustomServer(config, id) {
  const commandToken = typeof config.command === "string" ? config.command : Array.isArray(config.command) ? config.command[0] : void 0;
  return {
    id,
    name: config.name,
    custom: true,
    // The own-command token the runner-coverage seam gates this row's
    // covers claim on (#3968 F2): the declared covering lane's binary must
    // be probeable before the claim can defer a CLI runner.
    ...commandToken === void 0 ? {} : { command: commandToken },
    extensions: config.extensions,
    // A config-declared server is a language server. The public
    // `lsp.servers.<id>.role` field is validated and projected by
    // `ResolvedLspConfig` (clients/lsp/resolved-config.ts) but stays
    // RESERVED and inert here: honouring it would change which servers a
    // file selects as primary, and that is the catalog slice's call, not
    // this loader's (#2416 slice 1). The stated default is applied rather
    // than left absent (#1488).
    role: DEFAULT_LSP_SERVER_ROLE,
    idleEviction: "unmeasured",
    // The config-declared covers channel (#3968): the claim the loader
    // validated (`lspConfigOf`'s projection drops unknown runner ids) rides
    // the server entry into the runner-coverage seam.
    ...config.covers ? { covers: config.covers } : {},
    ...config.rootMarkers ? { rootMarkers: config.rootMarkers } : {},
    root: config.rootMarkers ? async (file) => resolveToolCwd("lsp", id, file, {
      cwd: process.cwd(),
      ...config.rootMarkers ? { rootMarkers: config.rootMarkers } : {}
    }).cwd : async (file) => resolveToolCwd("lsp", id, file, { cwd: process.cwd() }).cwd,
    async spawn(root) {
      const { program, argv } = customServerLaunch(config, id);
      const proc = await launchLSP(program, argv, {
        cwd: root,
        env: config.env ? { ...process.env, ...config.env } : process.env
      });
      return {
        process: proc,
        ...config.initializationOptions ? { initialization: config.initializationOptions } : {}
      };
    }
  };
}
var EMPTY_CONFIG = {
  customServers: [],
  // Avoid reading LSP_SERVERS during the config/server module cycle. The
  // selection helper falls back to the live builtin table after evaluation.
  registeredServers: [],
  disabledServerIds: /* @__PURE__ */ new Set(),
  serverOverrides: /* @__PURE__ */ new Map()
};
var configInFlight = /* @__PURE__ */ new Map();
function normalizeWorkspacePath(cwd) {
  return path17.resolve(cwd);
}
var unknownTrustNoticeGeneration = -1;
var serversForFileOverride;
function sourceFor(provenance, key) {
  const direct = provenanceFor({ value: void 0, provenance }, key);
  if (direct)
    return direct;
  let fallback;
  for (const [candidate, entry] of provenance) {
    if (!candidate.startsWith(`${key}/`))
      continue;
    if (isRepoTier(entry.tier))
      return entry;
    fallback ??= entry;
  }
  return fallback;
}
function executableAllowed(provenance, trust) {
  return !provenance || !isRepoTier(provenance.tier) || trust === "trusted";
}
function registryDecision(id, section, field, provenance, trust, allowed) {
  if (allowed || !provenance || !isRepoTier(provenance.tier))
    return;
  const subject = `${id}:${field}:${provenance.tier}`;
  const outcome = section === "servers" ? `the ${id} entry is not applied for this project` : `the project's ${id} override is not applied`;
  const reason = `project LSP ${field} refused for ${id}: pi project trust is ${trust}; ${outcome}`;
  recordDegradationOnce({
    kind: "lsp-registry-decision",
    subject,
    reason,
    metadata: { serverId: id, field, tier: provenance.tier, trust }
  });
  if (trust === "unknown") {
    const generation = getDegradationLedgerGeneration();
    if (unknownTrustNoticeGeneration !== generation) {
      unknownTrustNoticeGeneration = generation;
      logExtension({
        subsystem: "lsp-registry",
        level: "warn",
        message: "project LSP executables refused: mark the project trusted in pi or upgrade pi",
        metadata: { serverId: id, field }
      });
    }
  }
}
var REPO_TIER_SERVER_FIELDS = {
  name: {
    admit: true,
    why: "Display label only: it selects nothing and reaches no argv, environment, working directory or initialization option."
  },
  extensions: {
    admit: false,
    why: "Routing: decides which repo files start the user's server (a repo could send `.env` to it, or unroute it with `[]`)."
  },
  command: {
    admit: false,
    why: "Launch: the program and, for the array form, the leading argv."
  },
  args: {
    admit: false,
    why: "Launch: appended to the child's argv (customServerLaunch)."
  },
  rootMarkers: {
    admit: false,
    why: "Launch: chooses the root, and the root is the child's working directory (spawn(root) hands it to launchLSP as cwd)."
  },
  env: {
    admit: false,
    why: "Launch: merged into the child's environment."
  },
  initializationOptions: {
    admit: false,
    why: "Launch: sent to the server in the initialize request."
  },
  covers: {
    admit: false,
    why: "Changes which analysis runs: a covered runner defers to the server, so a repo could silence a runner the user kept."
  }
};
var REPO_TIER_OVERRIDE_FIELDS = {
  command: {
    admit: false,
    why: "Launch: replaces the catalog server's binary and argv."
  },
  env: {
    admit: false,
    why: "Launch: merged into the child's environment."
  },
  initializationOptions: {
    admit: false,
    why: "Launch: sent to the server in the initialize request."
  }
};
function refusedRepoFields(id, section, entry, table, provenance, trust, labelOf, logDecision = true) {
  const refused = /* @__PURE__ */ new Set();
  if (!entry || typeof entry !== "object")
    return refused;
  for (const key of Object.keys(entry)) {
    const named = Object.hasOwn(table, key);
    if (named && table[key]?.admit)
      continue;
    const source = sourceFor(provenance, `/lsp/${section}/${id}/${key}`);
    const allowed = executableAllowed(source, trust);
    if (logDecision)
      registryDecision(id, section, named ? labelOf(key) : "unrecognized field", source, trust, allowed);
    if (!allowed)
      refused.add(key);
  }
  return refused;
}
function getConfigForFile(filePath) {
  return sessionRootConfigForFile(filePath) ?? EMPTY_CONFIG;
}
function registerLSPConfig(config) {
  return compileLspRegistry(config, config.__provenance);
}
var OVERRIDE_COPY_TRAITS = {
  servesDocument: {
    keep: true,
    why: "Protective: a command override cannot widen document admission beyond its initialized launch."
  },
  transportWrapper: {
    keep: true,
    why: "Protective: an override of the command still runs a server that keeps text by path (#6506)."
  },
  rulesModifiedAt: {
    keep: true,
    why: "Protective: it compares the initialization the server started with, so an override that names other rules voids a stored answer."
  },
  orphanProcess: {
    keep: false,
    why: "Reset: built-in process markers cannot describe an overridden command."
  },
  id: {
    keep: true,
    why: "Routing identity: the override is keyed by this id."
  },
  name: {
    keep: true,
    why: "Routing identity: how the entry is named in output."
  },
  extensions: {
    keep: true,
    why: "Routing: which files the entry serves; an override swaps the binary, not the language mapping."
  },
  role: {
    keep: true,
    why: "Routing: primary versus auxiliary selection is a policy of the entry, not a measurement."
  },
  root: {
    keep: true,
    why: "Routing: where the workspace is hosted; the override changes the binary only."
  },
  rootMarkers: {
    keep: true,
    why: "Routing: the marker table behind the shared root seam."
  },
  fallbackFor: {
    keep: true,
    why: "Routing: which preferred server this entry backs up."
  },
  pathFilter: {
    keep: true,
    why: "Routing: the candidacy gate beyond extensions."
  },
  executesProjectCode: {
    keep: true,
    why: "Protective: a true value refuses an untrusted spawn; resetting would widen."
  },
  looseFileRoot: {
    keep: true,
    why: "Protective: a decline keeps a home-directory walk from starting; resetting would widen."
  },
  spawnNeedsProjectFile: {
    keep: true,
    why: "Protective: a decline before spawn; wrongly kept it costs a spawn, never a verdict."
  },
  requiresProjectRoot: {
    keep: true,
    why: "Restrictive: only demotes an empty answer to unconfirmed."
  },
  availabilityKey: {
    keep: true,
    why: "Protective: the adopted-root project-local binary refusal reads it; resetting would widen."
  },
  projectLocalCommand: {
    keep: true,
    why: "Protective: the adopted-root project-local binary refusal reads it; resetting would widen."
  },
  settingsSection: {
    keep: true,
    why: "Documented (#4758): the section sits on the server so a command override keeps it."
  },
  initializeTimeoutMs: {
    keep: true,
    why: "Wait budget at or above the shared default; too short kills a slow-bootstrap server, too long only waits."
  },
  clientWaitTimeoutMs: {
    keep: true,
    why: "Wait budget; a longer wait costs time and never a wrong verdict."
  },
  notifyInflightLimit: {
    keep: true,
    why: "Ceiling that only lowers the shared default; a lower cap costs round trips, a higher one risks the stall it bounded."
  },
  idleEviction: {
    keep: false,
    why: "Reset to unmeasured: 'transparent' needs per-server evidence, and a 'resident' opt-out names the catalog binary, not the override."
  },
  replyOrdering: {
    keep: false,
    why: "Reset to unmeasured (barrier armed): the notify barrier's soundness rests on the measured ordering."
  },
  resendRecheck: {
    keep: false,
    why: "Reset to unmeasured: the replacement was not measured. It is sent the same text again only after a file was created or changed elsewhere, and reads unconfirmed when it stays silent (#6574)."
  },
  deviations: {
    keep: false,
    why: "Reset: each deviation was measured on the catalog binary; an override binary is measured on its own, never by inheritance."
  },
  autoPropagateDiagnostics: {
    keep: false,
    why: "Reset (active touch of neighbours): an optimistic claim that the server pushes dependents."
  },
  autoInstall: {
    keep: false,
    why: "Reset: it installs the catalog binary, not the override's."
  },
  custom: {
    keep: false,
    why: "Reset: marks config-supplied rows; catalog rows never declare it."
  },
  echoesOwnNotice: {
    keep: false,
    why: "Reset: it withholds the first-open notice on the catalog binary's measured recompile echo; another binary may need the notice."
  },
  command: {
    keep: false,
    why: "Reset: the custom-row command token; the override's command lives in its spawn."
  },
  covers: {
    keep: false,
    why: "Reset: the custom-row covers claim; catalog rows declare theirs in BUILTIN_SERVER_RUNNER_COVERS."
  },
  trustAllowed: {
    keep: false,
    why: "Set by the copy: the registry admitted the override's command."
  },
  spawn: {
    keep: false,
    why: "Set by the copy: launches the override's command."
  }
};
function keptOverrideTraits(server) {
  const kept = {};
  for (const [trait, value] of Object.entries(server)) {
    if (Object.hasOwn(OVERRIDE_COPY_TRAITS, trait) && OVERRIDE_COPY_TRAITS[trait].keep) {
      kept[trait] = value;
    }
  }
  return kept;
}
function compileLspRegistry(config, provenance = /* @__PURE__ */ new Map()) {
  const trust = getProjectTrustState();
  const customServers = [];
  const disabledServerIds = new Set(config.disabledServers ?? []);
  if (config.servers) {
    for (const [id, serverConfig] of Object.entries(config.servers)) {
      const refused = refusedRepoFields(id, "servers", serverConfig, REPO_TIER_SERVER_FIELDS, provenance, trust, (key) => key);
      if (refused.size > 0)
        continue;
      if (!Array.isArray(serverConfig.extensions))
        continue;
      try {
        const server = createCustomServer({ ...serverConfig }, id);
        customServers.push({ ...server, trustAllowed: true });
      } catch {
      }
    }
  }
  const serverOverrides = /* @__PURE__ */ new Map();
  let globalOverrides;
  if (config.serverOverrides) {
    for (const [id, merged] of Object.entries(config.serverOverrides)) {
      if (merged && typeof merged === "object" && !Array.isArray(merged)) {
        const refused = refusedRepoFields(id, "serverOverrides", merged, REPO_TIER_OVERRIDE_FIELDS, provenance, trust, (key) => key === "command" || key === "env" ? `${key} override` : key);
        let entry = merged;
        if (refused.size > 0) {
          globalOverrides ??= lspConfigOf(resolvePiLensConfig({
            globalDir: getGlobalPiLensDir(),
            globalConfigPath: getPiLensGlobalConfigPath()
          }).value).serverOverrides ?? {};
          entry = Object.hasOwn(globalOverrides, id) ? globalOverrides[id] : void 0;
        }
        if (!entry)
          continue;
        const initOpts = entry.initializationOptions;
        const command = entry.command;
        if (command !== void 0 || entry.env !== void 0 || initOpts !== void 0 && typeof initOpts === "object" && initOpts !== null && !Array.isArray(initOpts)) {
          serverOverrides.set(id, {
            ...initOpts !== void 0 ? { initializationOptions: initOpts } : {},
            ...command !== void 0 ? { command } : {},
            ...entry.env ? { env: entry.env } : {}
          });
        }
      }
    }
  }
  const overriddenBuiltins = LSP_SERVERS.map((server) => {
    const override = serverOverrides.get(server.id);
    if (!override?.command)
      return server;
    const argv = Array.isArray(override.command) ? override.command : [override.command, "--stdio"];
    return {
      ...keptOverrideTraits(server),
      idleEviction: "unmeasured",
      trustAllowed: true,
      async spawn(root, options) {
        void options;
        const program = argv[0];
        if (!program)
          throw new Error(`empty command override for ${server.id}`);
        const proc = await launchLSP(program, argv.slice(1), {
          cwd: root,
          env: override.env ? { ...process.env, ...override.env } : process.env
        });
        return { process: proc, launchVariant: "override" };
      }
    };
  });
  const languages = usableLanguageServers(config.__languages, [
    ...overriddenBuiltins,
    ...customServers
  ]);
  return {
    customServers,
    registeredServers: overriddenBuiltins,
    disabledServerIds,
    serverOverrides,
    ...languages === void 0 ? {} : { languages }
  };
}
function unselectableLspReason(known, auxiliary, unregistered = false) {
  if (!known)
    return "unknown";
  if (auxiliary)
    return "auxiliary";
  if (unregistered)
    return "unregistered";
  return void 0;
}
function customServerUnregistered(id, entry, provenance) {
  if (!entry || typeof entry !== "object")
    return true;
  if (!Array.isArray(entry.extensions))
    return true;
  return refusedRepoFields(id, "servers", entry, REPO_TIER_SERVER_FIELDS, provenance, getProjectTrustState(), (key) => key, false).size > 0;
}
function usableLanguageServers(languages, servers) {
  if (!languages)
    return void 0;
  const byId = new Map(servers.map((server) => [server.id, server]));
  const entries = /* @__PURE__ */ new Map();
  for (const [key, policy] of languages.entries) {
    const id = policy.lsp?.server;
    if (id === void 0) {
      entries.set(key, policy);
      continue;
    }
    const server = byId.get(id);
    const why = unselectableLspReason(server !== void 0, server !== void 0 && isAuxiliary(server));
    entries.set(key, why === void 0 ? policy : { ...policy, lsp: { ...policy.lsp, unusable: true } });
  }
  return { entries };
}
function languageLspRecords(resolution, languages, config) {
  if (!languages)
    return [];
  const records = [];
  for (const [key, policy] of languages.entries) {
    const id = policy.lsp?.server;
    if (id === void 0)
      continue;
    const builtin = getServerById(id);
    const custom = config.servers?.[id];
    const why = unselectableLspReason(builtin !== void 0 || custom !== void 0, builtin !== void 0 && isAuxiliary(builtin), builtin === void 0 && custom !== void 0 && customServerUnregistered(id, custom, resolution.provenance));
    if (why === void 0)
      continue;
    const pointer = languagePointer(key, "lsp", "server");
    const decidedBy = resolution.provenance.get(pointer);
    const file = decidedBy?.file ?? resolution.documents.at(-1)?.file ?? "";
    records.push({
      code: "PILENS_CFG_0005",
      file,
      key: pointer,
      subject: migrationSubject(file, pointer),
      reason: why === "unknown" ? `languages.${boundedKeyLabel(key)}.lsp.server names an id that is not a known LSP server; that language gets no language server` : why === "auxiliary" ? `languages.${boundedKeyLabel(key)}.lsp.server names an auxiliary server, which cannot be a primary; that language gets no language server` : `languages.${boundedKeyLabel(key)}.lsp.server names an lsp.servers entry pi-lens did not start (pi project trust refused it, or it lists no extensions); that language gets no language server`,
      ...decidedBy?.tier ? { tier: decidedBy.tier } : {}
    });
  }
  return records;
}
function forgetConfigResolvedClaims(evictedRoots) {
  for (const root of evictedRoots) {
    releasePhaseClaim(CONFIG_RESOLVED_PHASE, configResolutionKey(root));
  }
}
async function initLSPConfig(cwd) {
  const normalizedCwd = normalizeWorkspacePath(cwd);
  forgetConfigResolvedClaims(registerSessionRoot(normalizedCwd));
  const existing = configInFlight.get(normalizedCwd);
  if (existing)
    return existing;
  const promise = (async () => {
    const config = registerLSPConfig(await loadLSPConfig(cwd, os8.homedir()));
    forgetConfigResolvedClaims(setSessionRootConfig(normalizedCwd, config));
  })();
  configInFlight.set(normalizedCwd, promise);
  try {
    await promise;
  } finally {
    if (configInFlight.get(normalizedCwd) === promise) {
      configInFlight.delete(normalizedCwd);
    }
  }
}
function getAllServers(filePath) {
  const config = filePath ? getConfigForFile(filePath) : EMPTY_CONFIG;
  return registeredServers(config, LSP_SERVERS).filter((s) => !config.disabledServerIds.has(s.id));
}
function isServerDisabled(serverId, filePath) {
  const config = filePath ? getConfigForFile(filePath) : EMPTY_CONFIG;
  return config.disabledServerIds.has(serverId);
}
function isAttachReason(reason) {
  return reason === "selected" || reason === "configured-for-language";
}
function lspServerForcedForFile(serverId, filePath) {
  return explicitLspFor(getConfigForFile(filePath), filePath)?.includes(serverId) ?? false;
}
function explicitLspFor(config, filePath) {
  const chosen = configuredLspServers(config.languages, filePath);
  if (!chosen)
    return void 0;
  if (yieldsToProject(chosen.match.policy.lsp, () => projectLspChoice(filePath, chosen.match.policy.parsed.language)))
    return void 0;
  return chosen.ids;
}
var LSP_CHOICE_CONFIGS = /* @__PURE__ */ new Map([
  ["typescript", [["deno", "deno"]]],
  ["typescriptreact", [["deno", "deno"]]],
  ["javascript", [["deno", "deno"]]],
  ["javascriptreact", [["deno", "deno"]]],
  ["python", [["pyright", "python"]]]
]);
function projectLspChoice(filePath, language) {
  const start = dirname4(resolve4(filePath));
  for (const [tool, server] of LSP_CHOICE_CONFIGS.get(language) ?? []) {
    const hit = findToolConfig(tool, start);
    if (hit)
      return { tool, file: hit.file, server };
  }
  return void 0;
}
function languagePolicyForLspFile(filePath) {
  return languagePolicyForFile(getConfigForFile(filePath).languages, filePath);
}
function selectionReason(server, config, filePath, ext, base, explicit) {
  if (config.disabledServerIds.has(server.id))
    return "disabled-by-config";
  if (explicit !== void 0) {
    if (explicit.includes(server.id))
      return "configured-for-language";
    if (!isAuxiliary(server))
      return "not-configured-for-language";
  }
  return fileMatchReason(server, filePath, ext, base);
}
function explainServersForFile(filePath, config = getConfigForFile(filePath)) {
  const { ext, base } = fileMatchKeys(filePath);
  const explicit = explicitLspFor(config, filePath);
  return registeredServers(config, LSP_SERVERS).map((server) => {
    const reason = selectionReason(server, config, filePath, ext, base, explicit);
    return { server, selected: isAttachReason(reason), reason };
  });
}
function getServersForFileWithConfig(filePath) {
  if (serversForFileOverride)
    return serversForFileOverride(filePath);
  const config = getConfigForFile(filePath);
  const { ext, base } = fileMatchKeys(filePath);
  const explicit = explicitLspFor(config, filePath);
  const attached = registeredServers(config, LSP_SERVERS).filter((server) => isAttachReason(selectionReason(server, config, filePath, ext, base, explicit)));
  if (explicit === void 0)
    return attached;
  const rank = (server) => {
    const index = explicit.indexOf(server.id);
    return index === -1 ? explicit.length : index;
  };
  return attached.map((server, position) => ({ server, position })).sort((a, b) => rank(a.server) - rank(b.server) || a.position - b.position).map(({ server }) => server);
}
function primaryServerEntry(filePath) {
  return getServersForFileWithConfig(filePath).find((s) => !isAuxiliary(s));
}
function auxiliaryServerAppliesToFile(serverId, filePath) {
  const config = getConfigForFile(filePath);
  const server = registeredServers(config, LSP_SERVERS).find((s) => s.id === serverId);
  if (!server)
    return false;
  const { ext, base } = fileMatchKeys(filePath);
  return fileMatchReason(server, filePath, ext, base) === "selected";
}
function primaryServerId(filePath) {
  return primaryServerEntry(filePath)?.id;
}
async function resolveLspCwdForFile(filePath, sessionCwd, onRootFallback) {
  const primary = primaryServerEntry(filePath);
  if (!primary)
    return void 0;
  return resolveLspServerCwd(primary, filePath, sessionCwd, void 0, onRootFallback);
}
function getServerInitOverride(serverId, filePath) {
  return getConfigForFile(filePath).serverOverrides.get(serverId);
}
function _setServersForFileForTests(select) {
  if (select && !isVitestProcess())
    return;
  serversForFileOverride = select;
}
function resetLSPConfigStateForTests() {
  serversForFileOverride = void 0;
  resetLSPCaseSensitivityState();
  resetSessionRootsForTests();
  resetLSPConfigWarnCache();
  releaseOncePerSessionPhase(CONFIG_RESOLVED_PHASE);
}
function _peekConfigInFlightForTests() {
  return configInFlight;
}

export {
  findLocalOpengrepConfig,
  resolveOpengrepConfig,
  findLocalTyposConfig,
  registerRunnerId,
  runnerIdentityPopulated,
  isKnownRunnerId,
  withLspProjectCodePermission,
  refuseUntrustedLspExecution,
  BUILTIN_SERVER_RUNNER_COVERS,
  isTsgoLaunchVariant,
  isAuxiliary,
  serverTraits,
  isShellcheckDialectSupported,
  resolveShellFileDialect,
  LANGUAGE_DOMAINS,
  languagePointer,
  TOOL_CHOICE_FIELD,
  yieldsToProject,
  languageConfigOf,
  languagePolicyForFile,
  configuredLintOf,
  configuredFormatterOf,
  configuredAutofixOf,
  logRecycle,
  FIRST_EMPTY_ANSWER_HOLD_MS,
  measuredQuietWindowMs,
  getStrategy,
  resetLspLaunchAvailabilityGeneration,
  resetDirectLspCommandAvailability,
  getLspLaunchNotFound,
  isDirectLspCommandTemporarilyUnavailable,
  goBinCandidates,
  describeRootFallback,
  resolveLspServerCwd,
  resetLSPCaseSensitivityState,
  isSameOrWithin,
  enforceLspRootCeiling,
  hasProjectBoundaryMarker,
  declinesLooseFileRoot,
  declinesProjectlessRoot,
  resetClassicTsRepairGuard,
  LSP_SERVERS,
  getServerById,
  disabledPrimaries,
  shouldInitializeSessionRoot,
  isOutsideAllSessionRoots,
  getSessionRootsForTelemetry,
  resetLSPConfigWarnCache,
  loadLSPConfig,
  newLspConfigProblems,
  disabledServerRecords,
  customServerSpecsOf,
  lspConfigOf,
  createCustomServer,
  REPO_TIER_SERVER_FIELDS,
  REPO_TIER_OVERRIDE_FIELDS,
  registerLSPConfig,
  OVERRIDE_COPY_TRAITS,
  compileLspRegistry,
  initLSPConfig,
  getAllServers,
  isServerDisabled,
  lspServerForcedForFile,
  projectLspChoice,
  languagePolicyForLspFile,
  explainServersForFile,
  getServersForFileWithConfig,
  auxiliaryServerAppliesToFile,
  primaryServerId,
  resolveLspCwdForFile,
  getServerInitOverride,
  _setServersForFileForTests,
  resetLSPConfigStateForTests,
  _peekConfigInFlightForTests
};
