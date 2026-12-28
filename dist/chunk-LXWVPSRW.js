import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  GLOBAL_NON_FLAG_CONFIG_SECTIONS,
  LENS_FLAGS,
  PROJECT_NON_FLAG_CONFIG_SECTIONS,
  assignFlagConfigSection,
  findNestedProjectMutationValue,
  findPiLensConfigInDir,
  findPiLensProjectConfig,
  flagConfigSectionKeys,
  flagValueFromConfig,
  getLensFlagSpec,
  ignoreBaseDir,
  ignoredRecordCollector,
  isTestRolePath,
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
  safeSpawnAsync,
  truncatedByOutputCap,
  warnIgnoredConfigOnce,
  writeFileAtomic
} from "./chunk-532IIGQB.js";
import {
  recordDegradationOnce
} from "./chunk-2K3MBIZS.js";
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
} from "./chunk-TJKH47KH.js";
import {
  getProcessSingleton,
  machineStateDir
} from "./chunk-NNAUY4RR.js";
import {
  STAGE_TMP_PATTERN,
  stagePathFor
} from "./chunk-LJDODBBZ.js";
import {
  $,
  homeRelativePath,
  isExternalOrVendorFile,
  isRealGitMarker,
  isUnderDir,
  isWithinPathForm,
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeMapKey,
  normalizePathSpelling,
  pathsEqual,
  realpathOrResolve,
  relativeInside,
  toDisplayPath,
  toPosix,
  toProjectRelativePath,
  walkUpDirs
} from "./chunk-VKQI3QBW.js";
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";

// dist/clients/git-tracked-ignore.js
import { isAbsolute as isAbsolute2, join as join3 } from "node:path";

// dist/clients/file-utils.js
import * as fs from "node:fs";
import { createHash, randomBytes } from "node:crypto";
import * as os2 from "node:os";
import * as path2 from "node:path";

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
import * as os from "node:os";
import * as path from "node:path";
var NOT_EPHEMERAL = { checkout: false };
var classified = new BoundedFifoMap(1024);
function classifyTmpDir(dir) {
  const tmpSpelling = os.tmpdir();
  const key = `${normalizeEphemeralMapKey(tmpSpelling)}\0${normalizeEphemeralMapKey(path.resolve(dir))}`;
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
      if (isRealGitMarker(path.join(current, ".git"))) {
        result = { checkout: true };
        break;
      }
    }
    if (!result.checkout) {
      const segments = path.relative(tmpRoot, real).split(path.sep);
      const index = segments.findIndex((segment) => /^pi-agent(?:-|$)/i.test(segment));
      if (index >= 0) {
        result = {
          checkout: false,
          stagingRoot: path.join(tmpRoot, ...segments.slice(0, index + 1))
        };
      }
    }
  }
  classified.set(key, result);
  return result;
}
function ephemeralStagingRoot(filePath) {
  return classifyTmpDir(path.dirname(path.resolve(filePath))).stagingRoot;
}
function isPiOwnedTempPath(filePath) {
  const tmpRoot = realpathOrResolve(os.tmpdir());
  const real = realpathOrResolve(filePath);
  if (!isUnderDir(real, tmpRoot))
    return false;
  const relative3 = path.relative(tmpRoot, real);
  if (relative3.length === 0 || path.isAbsolute(relative3))
    return false;
  const segments = relative3.split(path.sep);
  return segments.length === 1 || /^pi-/i.test(segments[0] ?? "");
}
function isEphemeralCheckoutRoot(dir) {
  return classifyTmpDir(dir).checkout;
}

// dist/clients/file-utils.js
function getProjectDataDir(cwd) {
  const resolvedBase = projectDataBase();
  const memoKey = `${resolvedBase}\0${path2.resolve(cwd)}`;
  const cached = settledDataDirs.get(memoKey);
  if (cached !== void 0)
    return cached;
  const canonical = dataDirCanonicalRoot(cwd);
  const readable = projectDataDirReadableSlug(canonical.root);
  const hash = projectDataDirRootHash(canonical.root);
  const slug = `${(readable || "default").slice(0, 246)}-${hash}`;
  const base = isEphemeralCheckoutRoot(cwd) ? ephemeralDataBase(resolvedBase) : resolvedBase;
  const dir = path2.join(base, slug);
  if (base !== resolvedBase && pendingDataDirMigrations.length < 32) {
    pendingDataDirMigrations.push({ to: dir, outcome: "ephemeral" });
  }
  const settled = settleProjectDataDir(base, readable || "default", dir, memoKey, canonical.fallback);
  if (settled === dir) {
    adoptSpelledDataDirs(path2.resolve(cwd), base, dir, readable || "default");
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
  const old = path2.join(path2.resolve(cwd), ".pi-lens");
  const oldKey = normalizeMapKey(old);
  const machine = [getGlobalPiLensDir(), path2.join(os2.homedir(), ".pi-lens")];
  if (machine.some((dir) => normalizeMapKey(dir) === oldKey))
    return false;
  if (!OLD_DATA_NAMES.some((name) => fs.existsSync(path2.join(old, name)))) {
    return false;
  }
  const marker = path2.join(getProjectDataDir(cwd), OLD_DATA_NOTICE_MARKER);
  if (fs.existsSync(marker))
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
  const from = path2.join(base, source);
  if (from === dir || !isDirectory(from))
    return { copied: 0, failed: 0 };
  const marker = path2.join(dir, `${ADOPTED_MARKER_PREFIX}${source}`);
  if (fs.existsSync(marker))
    return { copied: 0, failed: 0 };
  const { copied, failed } = copyMissingFiles(from, dir);
  return { copied, failed: failed + (markAdopted(marker) ? 0 : 1) };
}
function markAdopted(marker) {
  try {
    fs.mkdirSync(path2.dirname(marker), { recursive: true });
    writeFileAtomic(marker, "", { bestEffort: false });
    return true;
  } catch {
    return false;
  }
}
function isDirectory(dir) {
  try {
    return fs.statSync(dir).isDirectory();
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
      entries = fs.readdirSync(path2.join(from, rel), { withFileTypes: true });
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
      const child = path2.join(rel, name);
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
      const outcome = copyIfMissing(path2.join(from, child), path2.join(to, child));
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
    fs.mkdirSync(path2.dirname(target), { recursive: true });
    staged = true;
    fs.copyFileSync(source, stage);
    fs.linkSync(stage, target);
    return "copied";
  } catch (cause) {
    return staged && cause.code === "EEXIST" ? "present" : "failed";
  } finally {
    if (staged)
      fs.rmSync(stage, { force: true });
  }
}
function projectDataBase() {
  const configuredBase = process.env.PILENS_DATA_DIR?.trim();
  return configuredBase || path2.join(getGlobalPiLensDir(), "projects");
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
  return path2.join(resolvedBase, EPHEMERAL_DATA_DIR_NAME, state.token);
}
function removeEphemeralDataDirs() {
  const dir = path2.join(projectDataBase(), EPHEMERAL_DATA_DIR_NAME, ephemeralDataToken().token);
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch {
  }
}
async function sweepDeadEphemeralDataDirs(options) {
  const parent = path2.join(projectDataBase(), EPHEMERAL_DATA_DIR_NAME);
  let handle;
  try {
    handle = await fs.promises.opendir(parent);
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
        await fs.promises.rm(path2.join(parent, entry.name), {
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
  const resolved = path2.resolve(cwd);
  const root = platform === "win32" ? resolved : realpathOrResolve(resolved);
  return { root, fallback: !fs.existsSync(resolved) };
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
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          if (entry.isDirectory()) {
            names.push(entry.name);
            continue;
          }
          if (!entry.isSymbolicLink())
            continue;
          try {
            if (fs.statSync(path2.join(dir, entry.name)).isDirectory()) {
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
    const candidate = path2.posix.join(dir, name);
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
  const oldDir = path2.join(base, oldSlug);
  const newExists = fs.existsSync(dir);
  const oldExists = fs.existsSync(oldDir);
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
      fs.renameSync(oldDir, dir);
    } catch (error) {
      if (error.code === "ENOENT") {
        if (fs.existsSync(dir)) {
          settledDataDirs.set(memoKey, dir);
          return dir;
        }
        if (fs.existsSync(oldDir))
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
  const absolute = path2.resolve(getProjectDataDir(cwd), ...segments);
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
  const absolute = path2.resolve(filePath);
  const home = path2.resolve(os2.homedir());
  const candidates = [
    getGlobalPiLensDir(),
    getProjectDataDir(projectRoot),
    path2.join(home, ".pi"),
    path2.join(home, ".pi-lens")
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
    if (fs.existsSync(path2.join(current, ".git")))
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
  const gitignorePath = path2.join(rootDir, ".gitignore");
  const { text } = readBoundedFile(gitignorePath);
  return text === void 0 ? [] : parseGitignoreContent(text, layer);
}
function ancestorDirsBetween(rootDir, targetDir) {
  if (!isWithinPathForm(targetDir, rootDir))
    return [];
  const relative3 = path2.relative(rootDir, targetDir);
  const dirs = [rootDir];
  if (!relative3)
    return dirs;
  let current = rootDir;
  for (const segment of relative3.split(path2.sep).filter(Boolean)) {
    current = path2.join(current, segment);
    dirs.push(current);
  }
  return dirs;
}
function buildProjectIgnoreMatcher(resolvedRoot, rootLevels) {
  const consumedIgnoreSources = /* @__PURE__ */ new Map();
  const rememberIgnoreSource = (filePath, signature = fileFreshnessSignature(filePath)) => {
    consumedIgnoreSources.set(filePath, { path: filePath, ...signature });
  };
  rememberIgnoreSource(path2.join(resolvedRoot, ".gitignore"));
  const nestedCache = /* @__PURE__ */ new Map();
  const patternsForDir = (dir) => {
    const cached = nestedCache.get(dir);
    const now = Date.now();
    if (cached !== void 0 && now - cached.checkedAtMs < PROJECT_IGNORE_FRESHNESS_CADENCE_MS) {
      return cached.patterns;
    }
    const gitignoreSig = gitignoreSignature(dir);
    rememberIgnoreSource(path2.join(dir, ".gitignore"), gitignoreSig);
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
    const subtreeForm = path2.resolve(subtree);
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
    const absolute = path2.resolve(spelling);
    if (!hasDotSegment(spelling)) {
      if (isUnderRootText(absolute))
        return absolute;
      return path2.join(identityOfDir(path2.dirname(absolute)), path2.basename(absolute));
    }
    const tail = path2.basename(spelling);
    if (tail === "." || tail === "..")
      return identityOfDir(spelling);
    return path2.join(identityOfDir(path2.dirname(spelling)), tail);
  };
  const isUnderRootText = (absolute) => isWithinPathForm(absolute, resolvedRoot);
  const invalidateSubtree = (subtree) => {
    const absolute = path2.resolve(subtree);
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
          const patternDirs = ancestorDirsBetween(resolvedRoot, path2.dirname(resolved));
          for (const dir of patternDirs) {
            const levels = dir === resolvedRoot ? rootLevels : [{ baseDir: dir, patterns: patternsForDir(dir) }];
            for (const level of levels) {
              if (level.patterns.length === 0)
                continue;
              const relative3 = path2.relative(level.baseDir, resolved);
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
    const stat = fs.statSync(filePath);
    return { mtimeMs: stat.mtimeMs, size: stat.size };
  } catch {
    return { mtimeMs: -1, size: -1 };
  }
}
function globalConfigSignature() {
  return fileFreshnessSignature(getPiLensGlobalConfigPath());
}
function gitignoreSignature(rootDir) {
  return fileFreshnessSignature(path2.join(rootDir, ".gitignore"));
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
    const candidate = path2.join(dir, CANONICAL_PROJECT_CONFIG_FILE);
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
  const resolvedPath = path2.resolve(filePath);
  if (path2.basename(resolvedPath).toLowerCase() !== ".gitignore")
    return;
  for (const [cachedRoot, cached] of projectIgnoreMatcherCache) {
    if (!isUnderDir(resolvedPath, cachedRoot))
      continue;
    if (normalizeFilePath(resolvedPath) === normalizeFilePath(path2.join(cachedRoot, ".gitignore"))) {
      projectIgnoreMatcherCache.delete(cachedRoot);
      continue;
    }
    cached.matcher.invalidateSubtree(path2.dirname(filePath));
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
  const resolvedRoot = path2.resolve(rootDir);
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
  if (isTestRolePath(filePath))
    return true;
  const normalized = toPosix(filePath);
  return normalized.includes("test-utils") || normalized.startsWith("test-") || normalized.includes(".fixture.") || normalized.includes(".mock.");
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
  return parseGitFileIds(stdout, (rel) => normalizeMapKey(join3(cwd, rel)));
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
  const prefix = isAbsolute2(base) ? join3(base, "./") : "";
  return parseGitFileIds(stdout, (rel) => {
    const simple = prefix && !/(^|\/)[./]|\\/.test(rel);
    return normalizeEphemeralMapKey(simple ? prefix + rel : join3(base, rel));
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

export {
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
