import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  createAvailabilityProbeFlight,
  probeToolAsync
} from "./chunk-C5PI6DTM.js";
import {
  classifyFinderFailure,
  createAvailabilityLatch,
  isTransientDecision,
  logAvailabilityDecision,
  startHostStallSampler
} from "./chunk-KTMVA634.js";
import {
  NODE_MODULES_BIN_DIRS,
  createGenerationSource,
  getProjectTrustState,
  isUntrustedProjectPath,
  projectLocalBinDirs,
  projectSearchJudge,
  recordProjectCommandRefusal,
  resolveWindowsCommandAdmitted,
  safeSpawnAsync,
  sessionRepositoryJudge,
  trustScopedEnvironment,
  trustedProjectRoot,
  unadmittedSpawnRoot,
  withUnadmittedRootSpawns
} from "./chunk-MSTUA23N.js";
import {
  readProjectJson
} from "./chunk-VSDBQ5L4.js";
import {
  logExtension,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  isAtOrAboveHomeDir,
  isUnderDir,
  realpathOrResolve,
  walkUpDirs
} from "./chunk-5LTTHVGG.js";

// dist/clients/package-manager.js
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { resolve as resolvePath } from "node:path";
var PREFERENCE = [
  "npm",
  "pnpm",
  "yarn",
  "bun"
];
var packageManagerProbeFlights = createAvailabilityProbeFlight();
function onWindows() {
  return process.platform === "win32";
}
function isNodePackageManager(value) {
  return value === "npm" || value === "pnpm" || value === "yarn" || value === "bun";
}
function detectNodePackageManager(targetPath) {
  if (fs.existsSync(path.join(targetPath, "bun.lockb")) || fs.existsSync(path.join(targetPath, "bun.lock"))) {
    return "bun";
  }
  if (fs.existsSync(path.join(targetPath, "pnpm-lock.yaml"))) {
    return "pnpm";
  }
  if (fs.existsSync(path.join(targetPath, "yarn.lock"))) {
    return "yarn";
  }
  if (fs.existsSync(path.join(targetPath, "package-lock.json"))) {
    return "npm";
  }
  return readPackageManagerField(targetPath);
}
function readPackageManagerField(targetPath) {
  const pkg = readProjectJson(path.join(targetPath, "package.json"));
  if (pkg.kind !== "ok")
    return void 0;
  const field = pkg.value?.packageManager;
  if (typeof field !== "string")
    return void 0;
  const name = field.split("@")[0].trim().toLowerCase();
  return isNodePackageManager(name) ? name : void 0;
}
var PROBE_TIMEOUT_MS = 5e3;
var availabilityLatches = /* @__PURE__ */ new Map();
var latchGeneration = 0;
function getLatch(pm, scope) {
  let entry = availabilityLatches.get(pm);
  if (!entry || entry.scope !== scope) {
    latchGeneration += 1;
    entry = {
      scope,
      latch: createAvailabilityLatch(),
      flight: `package-manager:${pm}:${latchGeneration}`
    };
    availabilityLatches.set(pm, entry);
  }
  return entry;
}
function probeScope(env) {
  return JSON.stringify([
    getProjectTrustState(),
    unadmittedSpawnRoot(),
    process.cwd(),
    env
  ]);
}
async function probeAvailability(pm, env, latch) {
  const startedAt = Date.now();
  const sampler = startHostStallSampler();
  let result;
  let hostStallMs;
  if (onWindows()) {
    let resolution;
    try {
      resolution = resolveWindowsCommandAdmitted(pm, void 0, env);
    } finally {
      hostStallMs = sampler.stop();
    }
    if (!resolution.admitted) {
      result = resolution.refusal;
    } else {
      if (!resolution.resolved) {
        const elapsedMs3 = Date.now() - startedAt;
        const retryAfterMs2 = latch.noteUnavailable("missing", "not-found");
        logAvailabilityDecision({
          tool: pm,
          verdict: "unavailable",
          outcome: "missing",
          cause: "not-found",
          elapsedMs: elapsedMs3,
          latched: true,
          hostStallMs,
          ...retryAfterMs2 > 0 && { retryAfterMs: retryAfterMs2 },
          budgetMs: PROBE_TIMEOUT_MS,
          classifiedBy: "probe"
        });
        return false;
      }
      const elapsedMs2 = Date.now() - startedAt;
      latch.noteAvailable();
      logAvailabilityDecision({
        tool: pm,
        verdict: "available",
        outcome: "success",
        cause: "ok",
        elapsedMs: elapsedMs2,
        latched: true,
        hostStallMs,
        budgetMs: PROBE_TIMEOUT_MS,
        classifiedBy: "probe"
      });
      return true;
    }
  } else {
    const finder = "which";
    try {
      result = await probeToolAsync(finder, [pm], {
        timeout: PROBE_TIMEOUT_MS,
        env
      });
    } finally {
      hostStallMs = sampler.stop();
    }
  }
  const elapsedMs = Date.now() - startedAt;
  if (result.status === 0 && !result.error) {
    latch.noteAvailable();
    logAvailabilityDecision({
      tool: pm,
      verdict: "available",
      outcome: "success",
      cause: "ok",
      elapsedMs,
      latched: true,
      hostStallMs,
      budgetMs: PROBE_TIMEOUT_MS,
      classifiedBy: "probe"
    });
    return true;
  }
  const { outcome, cause, evidence, forced } = classifyFinderFailure(result, {
    hostStallMs
  });
  const retryAfterMs = latch.noteUnavailable(outcome, cause);
  logAvailabilityDecision({
    tool: pm,
    verdict: "unavailable",
    outcome,
    cause,
    elapsedMs,
    latched: outcome !== "transient",
    hostStallMs,
    ...retryAfterMs > 0 && { retryAfterMs },
    budgetMs: PROBE_TIMEOUT_MS,
    classifiedBy: forced ? "caller" : "probe",
    evidence
  });
  return false;
}
function isAvailable(pm, onTransient, env = trustScopedEnvironment(process.env)) {
  const { latch, flight } = getLatch(pm, probeScope(env));
  const reportIfTransient = (result) => {
    if (!result && isTransientDecision({ outcome: latch.getOutcome() })) {
      onTransient?.();
    }
    return result;
  };
  const memo = latch.read();
  if (memo !== null)
    return Promise.resolve(reportIfTransient(memo));
  const shared = packageManagerProbeFlights.run(flight, () => probeAvailability(pm, env, latch));
  return shared.promise.then(reportIfTransient);
}
function _resetPackageManagerCache() {
  packageManagerCacheGeneration.bump();
  availabilityLatches.clear();
  packageManagerProbeFlights.clear();
  globalBinDirCache.clear();
  globalBinDirProbeFlights.clear();
}
async function resolveNodePackageManager(cwd = process.cwd()) {
  const declared = detectNodePackageManager(cwd);
  if (declared && await isAvailable(declared)) {
    return declared;
  }
  for (const pm of PREFERENCE) {
    if (await isAvailable(pm))
      return pm;
  }
  return "npm";
}
function pmBinary(pm) {
  if (!onWindows())
    return pm;
  return pm === "bun" ? "bun.exe" : `${pm}.cmd`;
}
function runScriptArgs(script) {
  return ["run", script];
}
function installArgs(pm, pkg, options = {}) {
  const args = [pm === "npm" ? "install" : "add"];
  if (options.ignoreScripts)
    args.push("--ignore-scripts");
  if (options.legacyPeerDeps && pm === "npm")
    args.push("--legacy-peer-deps");
  args.push(pkg);
  return args;
}
function updateArgs(pm, pkg, options = {}) {
  const args = [pm === "yarn" ? "upgrade" : "update"];
  if (options.ignoreScripts)
    args.push("--ignore-scripts");
  args.push(pkg);
  return args;
}
var globalBinDirCache = /* @__PURE__ */ new Map();
var packageManagerCacheGeneration = createGenerationSource("package-manager-global-bin");
var globalBinDirProbeFlights = createAvailabilityProbeFlight();
async function globalBinDirsFor(pm, env) {
  const scoped = getProjectTrustState() !== "trusted";
  const key = `${scoped ? "scoped" : "trusted"}:${pm}`;
  const scope = probeScope(env);
  const cached = globalBinDirCache.get(key);
  if (cached?.scope === scope)
    return cached.dirs;
  const generation = packageManagerCacheGeneration.capture();
  const shared = globalBinDirProbeFlights.run(`${key}:${scope}`, () => probeGlobalBinDirs(pm, key, generation, env));
  return shared.promise;
}
async function probeGlobalBinDirs(pm, key, generation, env) {
  const scope = probeScope(env);
  if (pm === "bun") {
    const base = process.env.BUN_INSTALL || path.join(os.homedir(), ".bun");
    const dirs2 = [path.join(base, "bin")];
    generation.guardedWrite(key, () => {
      globalBinDirCache.set(key, { scope, dirs: dirs2 });
    });
    return dirs2;
  }
  const query = pm === "npm" ? ["config", "get", "prefix"] : pm === "pnpm" ? ["bin", "-g"] : ["global", "bin"];
  const res = await safeSpawnAsync(pmBinary(pm), query, {
    timeout: 5e3,
    cwd: os.homedir(),
    runsProjectCode: false,
    env
  });
  if (res.status !== 0 || res.error)
    return [];
  const out = res.stdout.trim();
  if (!out)
    return [];
  const dirs = pm === "npm" ? [onWindows() ? out : path.join(out, "bin")] : [out];
  generation.guardedWrite(key, () => {
    globalBinDirCache.set(key, { scope, dirs });
  });
  return dirs;
}
async function allAvailableGlobalBinDirs(onTransient, root = process.cwd()) {
  const refusedRoot = refusedRootFor(root);
  if (refusedRoot !== void 0 && unadmittedSpawnRoot() === void 0) {
    return withUnadmittedRootSpawns(refusedRoot, () => allAvailableGlobalBinDirs(onTransient, root));
  }
  const scopedEnv = trustScopedEnvironment(process.env, process.cwd(), refusedRoot === void 0 ? void 0 : projectSearchJudge(refusedRoot));
  const env = Object.fromEntries(Object.keys(process.env).map((key) => [key, scopedEnv[key]]));
  const perManager = await Promise.all(PREFERENCE.map(async (pm) => await isAvailable(pm, onTransient, env) ? await globalBinDirsFor(pm, env) : []));
  const dirs = [];
  const seen = /* @__PURE__ */ new Set();
  for (const found of perManager) {
    for (const dir of found) {
      const normalized = path.resolve(os.homedir(), dir);
      if (seen.has(normalized))
        continue;
      seen.add(normalized);
      dirs.push(normalized);
    }
  }
  return dirs;
}
function refusedRootFor(root) {
  return unadmittedSpawnRoot() ?? (getProjectTrustState() === "trusted" ? void 0 : root);
}
async function findGlobalBinary(command, windowsExt = ".cmd", root = process.cwd()) {
  const candidates = onWindows() ? [`${command}${windowsExt}`, `${command}.exe`, command] : [command];
  const refusedRoot = refusedRootFor(root);
  const inRefusedRoot = refusedRoot === void 0 ? void 0 : projectSearchJudge(refusedRoot);
  try {
    for (const binDir of await allAvailableGlobalBinDirs(void 0, root)) {
      for (const name of candidates) {
        const full = path.join(binDir, name);
        if (!fs.existsSync(full))
          continue;
        if (isUntrustedProjectPath(full) || inRefusedRoot?.(path.dirname(realpathOrResolve(full))) === true) {
          recordProjectCommandRefusal(full);
          continue;
        }
        return full;
      }
    }
  } catch {
  }
  return void 0;
}
function isLocalBinTrustRefusal(value) {
  return typeof value === "object" && value !== null && value.kind === "refused-by-trust";
}
function localBinPath(value) {
  return typeof value === "string" ? value : void 0;
}
function refuseLocalBin(tool, root) {
  const trust = getProjectTrustState();
  const resolvedRoot = resolvePath(root);
  const subject = `project-local-binary:${resolvedRoot}:${tool}`;
  if (recordDegradationOnce({
    kind: "trust-refusal",
    subject,
    reason: `project-local binary refused: pi project trust is ${trust}`
  })) {
    logExtension({
      subsystem: "project-trust",
      level: "warn",
      message: "project-local binary refused: mark the project trusted in pi or upgrade pi",
      metadata: { tool, root: resolvedRoot, trust }
    });
  }
  return { kind: "refused-by-trust", tool, root: resolvedRoot, trust };
}
function isProjectLocalBinPath(resolvedCommand, cwd) {
  for (const binDir of projectLocalBinDirs(cwd)) {
    if (isUnderDir(resolvedCommand, binDir))
      return true;
  }
  return false;
}
function commandSearchReachesProject(cwd) {
  const reaches = projectSearchJudge(cwd);
  const stripped = getProjectTrustState() === "trusted" ? void 0 : sessionRepositoryJudge();
  return (process.env.PATH ?? "").split(path.delimiter).some((entry) => reaches(entry) && !(path.isAbsolute(entry) && stripped?.(entry) === true));
}
function* matchesInDir(dir, tools, binDirs, windowsExt, binDirWindowsExt, isWindows) {
  const extsByDir = binDirs.map((binDir) => isWindows ? [
    ...new Set([binDirWindowsExt?.[binDir], windowsExt].flatMap((ext) => ext ? [ext] : []))
  ] : []);
  const rounds = Math.max(0, ...extsByDir.map((exts) => exts.length));
  for (const tool of tools) {
    const candidates = [];
    for (let round = 0; round < rounds; round++) {
      for (const [i, binDir] of binDirs.entries()) {
        const ext = extsByDir[i]?.[round];
        if (ext !== void 0)
          candidates.push([binDir, tool + ext]);
      }
    }
    for (const binDir of binDirs)
      candidates.push([binDir, tool]);
    for (const [binDir, name] of candidates) {
      const full = path.join(dir, binDir, name);
      if (fs.existsSync(full))
        yield full;
    }
  }
}
function* localBinDirs(startDir, options) {
  const { homeDir = os.homedir(), ceiling, root } = options;
  const home = ceiling ? realpathOrResolve(homeDir) : homeDir;
  let startIsReal;
  for (const dir of walkUpDirs(startDir, { spelling: true })) {
    startIsReal ??= ceiling && realpathOrResolve(dir) === dir;
    if (ceiling && isAtOrAboveHomeDir(startIsReal ? dir : realpathOrResolve(dir), home))
      return;
    if (root !== void 0 && !isUnderDir(dir, root))
      return;
    yield dir;
  }
}
function* localBinMatches(tools, startDir, options) {
  const { windowsExt = ".cmd", homeDir, binDirs = NODE_MODULES_BIN_DIRS, binDirWindowsExt, isWindows = onWindows(), ceiling = true } = options;
  const root = ceiling ? trustedProjectRoot(startDir) : void 0;
  for (const dir of localBinDirs(startDir, {
    ...homeDir !== void 0 && { homeDir },
    ceiling,
    ...root !== void 0 && { root }
  })) {
    yield* matchesInDir(dir, tools, binDirs, windowsExt, binDirWindowsExt, isWindows);
  }
}
function findLocalBinUpwards(tool, startDir, options = {}) {
  const match = localBinMatches([tool], startDir, options).next().value;
  if (match === void 0 || options.ceiling === false)
    return match;
  if (getProjectTrustState() !== "trusted")
    return refuseLocalBin(tool, startDir);
  return match;
}
function findLocalBinsAt(tools, dir, options = {}) {
  const { windowsExt = ".cmd", binDirs = NODE_MODULES_BIN_DIRS, binDirWindowsExt, isWindows = onWindows() } = options;
  const start = path.resolve(dir);
  const root = trustedProjectRoot(start) ?? start;
  for (const candidate of localBinDirs(start, { ceiling: false, root })) {
    const matches = [
      ...matchesInDir(candidate, tools, binDirs, windowsExt, binDirWindowsExt, isWindows)
    ];
    if (matches.length === 0)
      continue;
    return getProjectTrustState() === "trusted" ? matches : [refuseLocalBin(tools.join(","), dir)];
  }
  return [];
}
function findLocalBinAt(tool, dir, options = {}) {
  const match = findLocalBinsAt([tool], dir, options)[0];
  return match;
}
async function findNodeToolBinary(tool, cwd, windowsExt = ".cmd") {
  return localBinPath(findLocalBinUpwards(tool, cwd, { windowsExt })) ?? await findGlobalBinary(tool, windowsExt, cwd);
}

export {
  _resetPackageManagerCache,
  resolveNodePackageManager,
  pmBinary,
  runScriptArgs,
  installArgs,
  updateArgs,
  allAvailableGlobalBinDirs,
  findGlobalBinary,
  isLocalBinTrustRefusal,
  localBinPath,
  isProjectLocalBinPath,
  commandSearchReachesProject,
  findLocalBinUpwards,
  findLocalBinsAt,
  findLocalBinAt,
  findNodeToolBinary
};
