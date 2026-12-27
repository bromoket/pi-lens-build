import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  releaseManagedToolRefreshSlot,
  reserveManagedToolRefreshSlot
} from "./chunk-UXVNL3D7.js";
import {
  stripAnsi
} from "./chunk-6HWVI6MI.js";
import {
  OPENGREP_REGISTRY_PACK_URL,
  cachedOpengrepPackPath
} from "./chunk-CFL5URUR.js";
import {
  hashContentBytes
} from "./chunk-CIA7X2PZ.js";
import {
  acquireManagedInstallGate,
  assertManagedToolsDirInsidePinnedHome,
  downloadInstallerFile,
  findManagedToolBinary,
  getManagedToolsDir,
  getRefreshableManagedTools,
  installedFileStamp,
  invalidateManagedToolResolution,
  isManagedToolPresent,
  logSessionStart,
  npmToolNeedsPostinstall,
  refreshManagedTool,
  resolveManagedNpmBinPath,
  verifyToolBinary
} from "./chunk-LCIOH5BN.js";
import "./chunk-AXU5BIFE.js";
import {
  pmBinary,
  resolveNodePackageManager,
  updateArgs
} from "./chunk-ZRRCSX3I.js";
import "./chunk-ITFBP6SC.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-C5PI6DTM.js";
import "./chunk-A5XQFQVI.js";
import "./chunk-TDCTDGP6.js";
import "./chunk-KTMVA634.js";
import "./chunk-P2VFB4XL.js";
import {
  commitDurableStoreAsync
} from "./chunk-QYPZQBYD.js";
import "./chunk-WHH2H52H.js";
import {
  bounded,
  safeSpawnAsync
} from "./chunk-MSTUA23N.js";
import {
  HOOK_WALL_BUDGET_MS
} from "./chunk-SQ6P77JE.js";
import "./chunk-VSDBQ5L4.js";
import {
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import "./chunk-SMF6QWNB.js";
import "./chunk-R7SIJES5.js";
import "./chunk-7ZI5XSNC.js";
import {
  MAX_TIMER_DELAY_MS,
  isTestMode,
  nonNegativeIntEnv,
  positiveIntEnv,
  testNpmScriptOverride,
  testOnlyEnv
} from "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-5LTTHVGG.js";
import "./chunk-J3JEGRZN.js";
import "./chunk-NXL4FFQQ.js";

// dist/clients/installer/managed-tool-refresh.js
import * as crypto from "node:crypto";
import * as fs from "node:fs/promises";
import * as path from "node:path";
var STATE_FILENAME = ".refresh-state.json";
var STATE_VERSION = 1;
var DEFAULT_INTERVAL_MS = 7 * 24 * 60 * 60 * 1e3;
var DEFAULT_RETRY_INTERVAL_MS = 24 * 60 * 60 * 1e3;
var DEFAULT_MAX_PER_SESSION = 1;
var DEFAULT_TIMEOUT_MS = 12e4;
function refreshIntervalMs() {
  return nonNegativeIntEnv("PI_LENS_TOOL_REFRESH_INTERVAL_MS", DEFAULT_INTERVAL_MS);
}
function retryIntervalMs() {
  return nonNegativeIntEnv("PI_LENS_TOOL_REFRESH_RETRY_MS", DEFAULT_RETRY_INTERVAL_MS);
}
function maxPerSession() {
  return nonNegativeIntEnv("PI_LENS_TOOL_REFRESH_MAX_PER_SESSION", DEFAULT_MAX_PER_SESSION);
}
function refreshTimeoutMs() {
  return positiveIntEnv("PI_LENS_INSTALL_TIMEOUT_MS", DEFAULT_TIMEOUT_MS, MAX_TIMER_DELAY_MS);
}
function emptyState() {
  return { version: STATE_VERSION, tools: {} };
}
function getManagedToolRefreshStatePath() {
  return path.join(getManagedToolsDir(), STATE_FILENAME);
}
function parseEntry(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return void 0;
  }
  const candidate = value;
  if (typeof candidate.checkedAt !== "number")
    return void 0;
  if (!Number.isFinite(candidate.checkedAt))
    return void 0;
  const rejected = candidate.rejected;
  return {
    checkedAt: candidate.checkedAt,
    ...typeof candidate.version === "string" && {
      version: candidate.version
    },
    ...typeof candidate.resolutionId === "string" && {
      resolutionId: candidate.resolutionId
    },
    ...typeof candidate.etag === "string" && { etag: candidate.etag },
    ...typeof candidate.file === "string" && { file: candidate.file },
    ...candidate.failed === true && { failed: true },
    ...typeof rejected?.id === "string" && typeof rejected.at === "number" && {
      rejected: { id: rejected.id, at: rejected.at }
    }
  };
}
function parseState(contents) {
  const parsed = JSON.parse(contents);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("refresh-state root is not an object");
  }
  const rawTools = parsed.tools;
  if (!rawTools || typeof rawTools !== "object" || Array.isArray(rawTools)) {
    throw new Error("refresh-state.tools is not an object");
  }
  const tools = {};
  for (const [toolId, value] of Object.entries(rawTools)) {
    const entry = parseEntry(value);
    if (entry)
      tools[toolId] = entry;
  }
  return { version: STATE_VERSION, tools };
}
async function readManagedToolRefreshState() {
  let contents;
  try {
    contents = await fs.readFile(getManagedToolRefreshStatePath(), "utf-8");
  } catch (err) {
    const code = err.code;
    if (code === "ENOENT")
      return { status: "empty", state: emptyState() };
    return { status: "unreadable", reason: code ?? "read error" };
  }
  try {
    return { status: "ok", state: parseState(contents) };
  } catch (err) {
    return { status: "unreadable", reason: err.message };
  }
}
async function writeRefreshStamp(toolId, entry, options = {}) {
  try {
    await fs.mkdir(getManagedToolsDir(), { recursive: true });
    assertManagedToolsDirInsidePinnedHome(toolId);
    const outcome = await commitDurableStoreAsync({
      path: getManagedToolRefreshStatePath(),
      deserialize: (contents) => {
        if (contents === void 0)
          return emptyState();
        try {
          return parseState(contents);
        } catch {
          return emptyState();
        }
      },
      merge: (disk) => {
        const current = disk.tools[toolId];
        if (options.retainNewerSuccess === true && entry.failed === true && current !== void 0 && current.failed !== true && current.checkedAt >= entry.checkedAt) {
          return disk;
        }
        if (entry.failed === true && current?.rejected !== void 0)
          entry.rejected ??= current.rejected;
        disk.tools[toolId] = options.onlyRejected === true && current !== void 0 ? { ...current, rejected: entry.rejected } : entry;
        return disk;
      },
      serialize: (disk) => JSON.stringify(disk, null, 2),
      waitMs: 2e3,
      retryMs: 25,
      staleMs: 6e4,
      timeoutMessage: "Timed out waiting for managed-tool refresh-state lock",
      onContention: "skip-log",
      logContention: () => {
        logSessionStart(`managed-tool-refresh ${toolId}: stamp deferred because another process owns the lock`);
      }
    });
    if (outcome.kind === "written") {
      const committed = outcome.value;
      if (!options.onlyRejected && committed.tools[toolId] !== entry) {
        logSessionStart(`managed-tool-refresh ${toolId}: kept a newer successful stamp (checkedAt ${committed.tools[toolId]?.checkedAt ?? "unknown"}) \u2014 this failure does not replace it`);
      }
      return;
    }
    if (outcome.kind === "contention" && outcome.deferred)
      return;
    if (outcome.kind === "contention" || outcome.kind === "refused" || outcome.kind === "failed" || outcome.kind === "hook-failed")
      throw outcome.error;
    throw new Error(`managed-tool-refresh stamp commit unexpectedly ${outcome.kind}`);
  } catch (err) {
    recordDegradationOnce({
      kind: "managed-tool-refresh",
      subject: toolId,
      reason: `stamp write failed: ${err.message}`
    });
    logSessionStart(`managed-tool-refresh ${toolId}: stamp write failed (${err.message})`);
  }
}
async function stampRejectedStart(toolId, id, now = Date.now()) {
  await writeRefreshStamp(toolId, { checkedAt: now, failed: true, rejected: { id, at: now } }, { onlyRejected: true });
}
async function rejectedStartRetryAt(toolId, id, now = Date.now()) {
  const read = await readManagedToolRefreshState();
  if (read.status === "unreadable")
    return void 0;
  const rejected = read.state.tools[toolId]?.rejected;
  if (rejected?.id !== id)
    return void 0;
  const until = rejected.at + retryIntervalMs();
  return now < until ? until : void 0;
}
async function stampManagedToolInstall(toolId, resolutionId, now = Date.now()) {
  const file = resolutionId === void 0 ? void 0 : await installedFileStamp(toolId);
  await writeRefreshStamp(toolId, {
    checkedAt: now,
    ...resolutionId !== void 0 && { resolutionId },
    ...file !== void 0 && { file }
  });
}
async function stampManagedToolInstalled(toolId, packageName, now = Date.now()) {
  const version = await readInstalledVersion(packageName);
  await writeRefreshStamp(toolId, {
    checkedAt: now,
    ...version !== void 0 && { version }
  });
}
async function installedRefreshCandidates() {
  const candidates = [];
  for (const tool of getRefreshableManagedTools()) {
    if (!await isManagedToolPresent(tool.toolId))
      continue;
    candidates.push({
      toolId: tool.toolId,
      strategy: tool.strategy,
      checkArgs: tool.checkArgs,
      verificationTimeoutMs: tool.verificationTimeoutMs ?? 1e4,
      ...tool.packageName !== void 0 && { packageName: tool.packageName },
      ...tool.binaryName !== void 0 && { binaryName: tool.binaryName },
      ...tool.packageEntryOf !== void 0 && {
        packageEntryOf: tool.packageEntryOf
      }
    });
  }
  const byPackage = /* @__PURE__ */ new Map();
  const distinct = [];
  for (const candidate of candidates) {
    if (candidate.strategy !== "npm" || !candidate.packageName) {
      distinct.push(candidate);
      continue;
    }
    const existing = byPackage.get(candidate.packageName);
    if (existing) {
      existing.coveredToolIds?.push(candidate.toolId);
      continue;
    }
    const representative = { ...candidate, coveredToolIds: [candidate.toolId] };
    byPackage.set(candidate.packageName, representative);
    distinct.push(representative);
  }
  return distinct;
}
function selectStaleTools(candidates, state, now) {
  const interval = refreshIntervalMs();
  const retry = retryIntervalMs();
  const due = candidates.filter((candidate) => {
    return (candidate.coveredToolIds ?? [candidate.toolId]).some((toolId) => {
      const entry = state.tools[toolId];
      if (!entry)
        return true;
      const cooldown = entry.failed ? retry : interval;
      return now - entry.checkedAt >= cooldown;
    });
  });
  return due.sort((a, b) => {
    const aAt = Math.min(...(a.coveredToolIds ?? [a.toolId]).map((toolId) => state.tools[toolId]?.checkedAt ?? 0));
    const bAt = Math.min(...(b.coveredToolIds ?? [b.toolId]).map((toolId) => state.tools[toolId]?.checkedAt ?? 0));
    return aAt !== bAt ? aAt - bAt : a.toolId.localeCompare(b.toolId);
  });
}
async function readInstalledVersion(packageName) {
  try {
    const raw = await fs.readFile(path.join(getManagedToolsDir(), "node_modules", packageName, "package.json"), "utf-8");
    const parsed = JSON.parse(raw);
    const version = parsed?.version;
    return typeof version === "string" ? version : void 0;
  } catch {
    return void 0;
  }
}
async function refreshOne(candidate, entry, now) {
  return candidate.strategy === "npm" ? refreshNpmOne(candidate, now) : refreshNonNpmOne(candidate, entry, now);
}
async function refreshNonNpmOne(candidate, entry, now) {
  const previousVersion = entry?.version;
  const startedAt = Date.now();
  const attempt = await refreshManagedTool(candidate.toolId, {
    ...entry?.file !== void 0 && { file: entry.file },
    ...entry?.resolutionId !== void 0 && {
      resolutionId: entry.resolutionId
    },
    ...entry?.etag !== void 0 && { etag: entry.etag },
    ...previousVersion !== void 0 && { version: previousVersion }
  });
  const elapsedMs = Date.now() - startedAt;
  if (!attempt.ok) {
    if (attempt.declined) {
      logSessionStart(`managed-tool-refresh ${candidate.toolId}: ${candidate.strategy} refresh declined after ${elapsedMs}ms (${attempt.reason ?? "unknown"}) \u2014 no stamp written, retried next session`);
      return {
        toolId: candidate.toolId,
        strategy: candidate.strategy,
        ...candidate.packageName !== void 0 && {
          packageName: candidate.packageName
        },
        previousVersion,
        currentVersion: previousVersion,
        changed: false,
        verified: false,
        ok: false,
        attempted: false
      };
    }
    invalidateManagedToolResolution(candidate.toolId);
    recordDegradationOnce({
      kind: "managed-tool-refresh",
      subject: candidate.toolId,
      reason: `${candidate.strategy} refresh failed: ${attempt.reason ?? "unknown"}`
    });
    const kept = attempt.replaced ? void 0 : previousVersion;
    logSessionStart(`managed-tool-refresh ${candidate.toolId}: ${candidate.strategy} refresh failed after ${elapsedMs}ms \u2014 ${attempt.replaced ? "the previous copy was replaced" : `keeping ${previousVersion ?? "installed"}`} (${attempt.reason ?? "unknown"})`);
    await writeRefreshStamp(candidate.toolId, {
      checkedAt: now,
      failed: true,
      ...kept !== void 0 && { version: kept },
      ...entry?.resolutionId !== void 0 && {
        resolutionId: entry.resolutionId
      },
      // The installed file was not touched, so its stamp still holds: a
      // network failure must not cost a reinstall.
      ...entry?.file !== void 0 && { file: entry.file }
      // Deliberately NOT carrying `entry.etag` forward: a stamp that replays
      // the validator of a run whose download failed would get a 304 next
      // time and skip the install that never happened.
    }, { retainNewerSuccess: true });
    return {
      toolId: candidate.toolId,
      strategy: candidate.strategy,
      ...candidate.packageName !== void 0 && {
        packageName: candidate.packageName
      },
      previousVersion,
      currentVersion: kept,
      changed: false,
      // A failed refresh published nothing (#6509); the one exception, an
      // in-place pip/gem upgrade, reports no version above.
      verified: false,
      ok: false,
      attempted: true
    };
  }
  const currentVersion = attempt.version;
  const changed = !attempt.unchanged;
  const file = attempt.resolutionId === void 0 ? void 0 : await installedFileStamp(candidate.toolId);
  await writeRefreshStamp(candidate.toolId, {
    checkedAt: now,
    ...currentVersion !== void 0 && { version: currentVersion },
    ...attempt.resolutionId !== void 0 && {
      resolutionId: attempt.resolutionId
    },
    ...attempt.etag !== void 0 && { etag: attempt.etag },
    ...file !== void 0 && { file }
  });
  logSessionStart(changed ? `managed-tool-refresh ${candidate.toolId}: ${previousVersion ?? "unknown"} \u2192 ${currentVersion ?? "unknown"} via ${candidate.strategy} (${elapsedMs}ms)` : `managed-tool-refresh ${candidate.toolId}: unchanged at ${currentVersion ?? previousVersion ?? "unknown"} via ${candidate.strategy} (${elapsedMs}ms)`);
  return {
    toolId: candidate.toolId,
    strategy: candidate.strategy,
    ...candidate.packageName !== void 0 && {
      packageName: candidate.packageName
    },
    previousVersion,
    currentVersion,
    changed,
    // `refreshManagedTool` already verifies the artifact it just wrote
    // (`verifyRefreshedArtifact` for github/archive/maven, the `--version`
    // probe for pip/gem) — `ok: true` here already means "and it runs".
    verified: true,
    ok: true,
    attempted: true
  };
}
async function refreshNpmOne(candidate, now) {
  const packageName = candidate.packageName;
  const gateStartedAt = Date.now();
  const gate = await acquireManagedInstallGate(`managed tool refresh: ${candidate.toolId}`);
  if (!gate.ok) {
    logSessionStart(`managed-tool-refresh ${candidate.toolId}: npm refresh declined after ${Date.now() - gateStartedAt}ms (${gate.reason ?? "unknown"}) \u2014 no stamp written, retried next session`);
    return {
      toolId: candidate.toolId,
      strategy: "npm",
      packageName,
      changed: false,
      verified: false,
      ok: false,
      attempted: false
    };
  }
  try {
    return await performNpmRefresh(candidate, packageName, now);
  } finally {
    await gate.release?.();
  }
}
async function performNpmRefresh(candidate, packageName, now) {
  const toolsDir = getManagedToolsDir();
  const previousVersion = await readInstalledVersion(packageName);
  const pm = await resolveNodePackageManager(toolsDir);
  const testNpmScript = testNpmScriptOverride();
  const command = testNpmScript ? process.execPath : pmBinary(pm);
  const args = [
    ...testNpmScript ? [testNpmScript] : [],
    ...updateArgs(pm, packageName, {
      ignoreScripts: !npmToolNeedsPostinstall(packageName)
    })
  ];
  const startedAt = Date.now();
  const spawned = await safeSpawnAsync(command, args, {
    cwd: toolsDir,
    timeout: refreshTimeoutMs(),
    ignoreAmbientSignal: true,
    lifetimeCoupled: true
  });
  const elapsedMs = Date.now() - startedAt;
  if (spawned.status !== 0 || spawned.error) {
    const reason = (spawned.error?.message ?? spawned.stderr ?? "").slice(0, 200);
    const coveredIds = candidate.coveredToolIds?.join(",") ?? candidate.toolId;
    const onDisk = await readInstalledVersion(packageName);
    invalidateManagedToolResolution(candidate.toolId);
    recordDegradationOnce({
      kind: "managed-tool-refresh",
      subject: candidate.toolId,
      reason: `package ${packageName}, covered ids ${coveredIds}; ${pm} update failed: ${reason || "non-zero exit"}`
    });
    logSessionStart(`managed-tool-refresh ${candidate.toolId}: ${pm} update failed after ${elapsedMs}ms \u2014 package ${packageName}, covered ids ${coveredIds}; on disk now ${onDisk ?? "unreadable"} (was ${previousVersion ?? "unknown"}); resolution cache cleared for re-probe (${reason || "non-zero exit"})`);
    await writeRefreshStamp(candidate.toolId, {
      checkedAt: now,
      failed: true,
      ...onDisk !== void 0 && { version: onDisk }
    }, { retainNewerSuccess: true });
    return {
      toolId: candidate.toolId,
      strategy: "npm",
      packageName,
      previousVersion,
      currentVersion: onDisk,
      changed: onDisk !== void 0 && onDisk !== previousVersion,
      verified: false,
      ok: false,
      attempted: true
    };
  }
  const currentVersion = await readInstalledVersion(packageName);
  const changed = currentVersion !== void 0 && currentVersion !== previousVersion;
  invalidateManagedToolResolution(candidate.toolId);
  const binaryName = candidate.binaryName;
  const binPath = resolveManagedNpmBinPath(binaryName);
  const verified = await verifyToolBinary(
    binPath,
    void 0,
    void 0,
    candidate.verificationTimeoutMs,
    candidate.checkArgs,
    // #2722: the same verification the install used. Without this the daily
    // refresh would demand a `--version` verdict from a server that can never
    // give one — a ~4 MB doomed spawn that stamps the refresh failed forever.
    candidate.packageEntryOf
  );
  if (!verified) {
    const coveredIds = candidate.coveredToolIds?.join(",") ?? candidate.toolId;
    recordDegradationOnce({
      kind: "managed-tool-refresh",
      subject: candidate.toolId,
      reason: `package ${packageName}, covered ids ${coveredIds}; binary failed verification after ${pm} update (${previousVersion ?? "unknown"} \u2192 ${currentVersion ?? "unknown"})`
    });
    logSessionStart(`managed-tool-refresh ${candidate.toolId}: ${pm} update ran but ${binPath} failed verification; the tool is now broken \u2014 package ${packageName}, covered ids ${coveredIds}; resolution cache cleared for re-probe (${elapsedMs}ms)`);
    await writeRefreshStamp(candidate.toolId, { checkedAt: now, failed: true }, { retainNewerSuccess: true });
    return {
      toolId: candidate.toolId,
      strategy: "npm",
      packageName: candidate.packageName,
      previousVersion,
      currentVersion,
      changed,
      verified: false,
      broken: true,
      ok: false,
      attempted: true
    };
  }
  await writeRefreshStamp(candidate.toolId, {
    checkedAt: now,
    ...currentVersion !== void 0 && { version: currentVersion }
  });
  logSessionStart(changed ? `managed-tool-refresh ${candidate.toolId}: ${previousVersion ?? "unknown"} \u2192 ${currentVersion} via ${pm} update, verified; package ${packageName}, covered ids ${candidate.coveredToolIds?.join(",") ?? candidate.toolId} (${elapsedMs}ms)` : `managed-tool-refresh ${candidate.toolId}: unchanged at ${currentVersion ?? previousVersion ?? "unknown"}; package ${packageName}, covered ids ${candidate.coveredToolIds?.join(",") ?? candidate.toolId} (${elapsedMs}ms)`);
  return {
    toolId: candidate.toolId,
    strategy: "npm",
    packageName,
    previousVersion,
    currentVersion,
    changed,
    verified: true,
    ok: true,
    attempted: true
  };
}
var refreshInFlight = null;
var noopTap = () => {
};
function runManagedToolRefresh(now = Date.now(), options = {}) {
  const joined = refreshInFlight;
  if (joined) {
    logSessionStart("managed-tool-refresh: joining the refresh already in flight");
    return joined;
  }
  const run = executeManagedToolRefresh(now, noopTap).then(async (outcome) => {
    if (options.rulePack !== false && outcome.skipped !== "tools-dir-escape")
      await refreshOpengrepRulePack(now);
    return outcome;
  }).finally(() => {
    refreshInFlight = null;
  });
  refreshInFlight = run;
  return run;
}
function runManagedToolRefreshForExploration(now, tap) {
  return executeManagedToolRefresh(now, tap);
}
async function executeManagedToolRefresh(now, tap = noopTap) {
  if (process.env.PI_LENS_DISABLE_TOOL_REFRESH === "1") {
    return { skipped: "disabled", refreshed: [] };
  }
  try {
    assertManagedToolsDirInsidePinnedHome("refresh");
  } catch (error) {
    logSessionStart("tool-refresh: nothing downloaded: " + String(error));
    return { skipped: "tools-dir-escape", refreshed: [] };
  }
  if (!reserveManagedToolRefreshSlot(maxPerSession())) {
    return { skipped: "session-budget", refreshed: [] };
  }
  let held = 1;
  const releaseReservation = () => {
    while (held > 0) {
      releaseManagedToolRefreshSlot();
      held -= 1;
    }
  };
  try {
    const candidates = await installedRefreshCandidates();
    await tap();
    if (candidates.length === 0) {
      releaseReservation();
      return { skipped: "no-candidates", refreshed: [] };
    }
    const read = await readManagedToolRefreshState();
    await tap();
    if (read.status === "unreadable") {
      releaseReservation();
      recordDegradationOnce({
        kind: "managed-tool-refresh",
        subject: "refresh-state",
        reason: `refresh state unreadable (${read.reason}); skipping refresh this session`
      });
      logSessionStart(`managed-tool-refresh: state unreadable (${read.reason}) \u2014 no tool refreshed this session`);
      return { skipped: "state-unreadable", refreshed: [] };
    }
    const stale = selectStaleTools(candidates, read.state, now);
    if (stale.length === 0) {
      releaseReservation();
      return { skipped: "nothing-due", refreshed: [] };
    }
    const stalePackages = /* @__PURE__ */ new Set();
    const distinctStale = stale.filter((candidate) => {
      if (candidate.strategy !== "npm" || !candidate.packageName)
        return true;
      if (stalePackages.has(candidate.packageName))
        return false;
      stalePackages.add(candidate.packageName);
      return true;
    });
    const want = Math.min(maxPerSession(), distinctStale.length);
    while (held < want && reserveManagedToolRefreshSlot(maxPerSession())) {
      held += 1;
    }
    let allowance = held;
    const refreshed = [];
    for (const candidate of distinctStale) {
      if (allowance <= 0)
        break;
      allowance -= 1;
      held -= 1;
      try {
        const result = await refreshOne(candidate, read.state.tools[candidate.toolId], now);
        refreshed.push(result);
        if (result.attempted && candidate.coveredToolIds) {
          for (const toolId of candidate.coveredToolIds) {
            if (toolId === candidate.toolId)
              continue;
            await bounded(writeRefreshStamp(toolId, {
              checkedAt: now,
              ...!result.broken && result.currentVersion !== void 0 && {
                version: result.currentVersion
              },
              ...result.ok ? {} : { failed: true }
            }, { retainNewerSuccess: true }), {
              ms: HOOK_WALL_BUDGET_MS.session_start,
              // The unref'd timer runs after session_start returns, so no
              // live turn signal belongs to this background refresh.
              signal: void 0,
              hook: "session_start",
              label: "writeRefreshStamp:covered-tool"
            });
          }
        }
        await tap();
      } catch (err) {
        recordDegradationOnce({
          kind: "managed-tool-refresh",
          subject: candidate.toolId,
          reason: `refresh threw: ${err.message}`
        });
      }
    }
    return { refreshed };
  } finally {
    releaseReservation();
  }
}
var OPENGREP_PACK_STAMP_ID = "opengrep-rules";
var PACK_FETCH_TIMEOUT_MS = 6e4;
var PACK_VALIDATE_TIMEOUT_MS = 18e4;
var PACK_MAX_BYTES = 16 * 1024 * 1024;
var PACK_MIN_RULES = 100;
function opengrepPackUrl() {
  if (isTestMode())
    return testOnlyEnv("PI_LENS_TEST_OPENGREP_PACK_URL");
  return OPENGREP_REGISTRY_PACK_URL;
}
async function downloadOpengrepPack(url, destination) {
  const result = await downloadInstallerFile(
    url,
    destination,
    5,
    // `identity` is load-bearing: semgrep.dev/c/auto answers a client that
    // accepts gzip with the rule set as JSON, and one that does not with YAML
    // (measured 2026-10-23). The CLI loads either from a `.yaml` file; the
    // language server loads the JSON as zero rules and publishes empty
    // diagnostics, which would turn a cached pack into a silent clean scan.
    { "Accept-Encoding": "identity" },
    PACK_MAX_BYTES,
    // Idle bound (no bytes for 60 s) and elapsed bound (60 s in all, redirect
    // hops included): a server that trickles a byte per window never trips the
    // idle one, and a refresh stuck in the single-flight slot blocks every
    // later refresh in the process.
    PACK_FETCH_TIMEOUT_MS,
    AbortSignal.timeout(PACK_FETCH_TIMEOUT_MS)
  );
  if (result.prefix.toString("utf-8").trimStart().startsWith("{"))
    throw new Error("registry answered JSON, not the YAML rule file");
  return { bytes: result.bytes, sha256: result.sha256 };
}
async function validateOpengrepPack(binary, candidate) {
  const spawned = await safeSpawnAsync(binary, ["scan", "--validate", "--config", candidate, "--disable-version-check"], {
    cwd: path.dirname(candidate),
    timeout: PACK_VALIDATE_TIMEOUT_MS,
    ignoreAmbientSignal: true,
    lifetimeCoupled: true
  });
  if (spawned.status !== 0) {
    const detail = spawned.stderr.trim() || spawned.failure || `exit ${spawned.status}`;
    return `opengrep --validate failed: ${detail}`.slice(0, 240);
  }
  const count = parseOpengrepRuleCount(stripAnsi(`${spawned.stdout}
${spawned.stderr}`));
  const rules = count ?? 0;
  if (rules < PACK_MIN_RULES) {
    return `opengrep --validate reported ${count === void 0 ? "no" : rules} rules (floor ${PACK_MIN_RULES})`;
  }
  return void 0;
}
function parseOpengrepRuleCount(output) {
  const count = /(?<!\d)(\d+) rule\(s\)/.exec(output);
  return count ? Number(count[1]) : void 0;
}
var PACK_CANDIDATE_MAX_AGE_MS = 60 * 60 * 1e3;
async function sweepStaleCandidates(finalPath) {
  const dir = path.dirname(finalPath);
  const prefix = `${path.basename(finalPath)}.candidate-`;
  try {
    for (const name of await fs.readdir(dir)) {
      if (!name.startsWith(prefix))
        continue;
      const file = path.join(dir, name);
      const { mtimeMs } = await fs.stat(file);
      if (Date.now() - mtimeMs > PACK_CANDIDATE_MAX_AGE_MS)
        await fs.rm(file, { force: true });
    }
  } catch (err) {
    logSessionStart(`managed-tool-refresh ${OPENGREP_PACK_STAMP_ID}: could not sweep stale candidates (${err.message})`);
  }
}
async function refreshOpengrepRulePack(now = Date.now()) {
  try {
    if (process.env.PI_LENS_DISABLE_TOOL_REFRESH === "1")
      return "skipped";
    const url = opengrepPackUrl();
    if (!url)
      return "skipped";
    const binary = await findManagedToolBinary("opengrep");
    if (!binary)
      return "skipped";
    const read = await readManagedToolRefreshState();
    if (read.status === "unreadable") {
      recordDegradationOnce({
        kind: "managed-tool-refresh",
        subject: "refresh-state",
        reason: `refresh state unreadable (${read.reason}); skipping refresh this session`
      });
      return "skipped";
    }
    const entry = read.state.tools[OPENGREP_PACK_STAMP_ID];
    if (entry && now - entry.checkedAt < (entry.failed ? retryIntervalMs() : refreshIntervalMs())) {
      return "skipped";
    }
    const declined = async (phase) => {
      logSessionStart(`managed-tool-refresh ${OPENGREP_PACK_STAMP_ID}: declined (${phase}) \u2014 no stamp written, retried next session`);
      return "declined";
    };
    const pre = await acquireManagedInstallGate(`managed tool refresh: ${OPENGREP_PACK_STAMP_ID}`);
    if (!pre.ok)
      return declined(pre.reason ?? "unknown");
    await pre.release?.();
    const finalPath = cachedOpengrepPackPath();
    const candidate = `${finalPath}.candidate-${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
    const startedAt = Date.now();
    try {
      await fs.mkdir(path.dirname(finalPath), { recursive: true });
      await sweepStaleCandidates(finalPath);
      const { bytes, sha256: digest } = await downloadOpengrepPack(url, candidate);
      let current;
      try {
        current = await fs.readFile(finalPath);
      } catch (err) {
        if (err.code !== "ENOENT")
          throw err;
      }
      if (current && hashContentBytes(current) === digest) {
        await writeRefreshStamp(OPENGREP_PACK_STAMP_ID, {
          checkedAt: now,
          version: digest.slice(0, 12)
        });
        logSessionStart(`managed-tool-refresh ${OPENGREP_PACK_STAMP_ID}: unchanged at ${digest.slice(0, 12)} (${Date.now() - startedAt}ms)`);
        return "unchanged";
      }
      const rejected = await validateOpengrepPack(binary, candidate);
      if (rejected)
        throw new Error(rejected);
      const swap = await acquireManagedInstallGate(`managed tool refresh: ${OPENGREP_PACK_STAMP_ID} (swap)`);
      if (!swap.ok)
        return await declined(swap.reason ?? "unknown");
      try {
        const after = await readManagedToolRefreshState();
        const latest = after.status === "ok" ? after.state.tools[OPENGREP_PACK_STAMP_ID] : void 0;
        if (latest && !latest.failed && latest.checkedAt !== entry?.checkedAt) {
          logSessionStart(`managed-tool-refresh ${OPENGREP_PACK_STAMP_ID}: another process refreshed first \u2014 keeping its pack`);
          return "skipped";
        }
        await fs.rename(candidate, finalPath);
        await writeRefreshStamp(OPENGREP_PACK_STAMP_ID, {
          checkedAt: now,
          version: digest.slice(0, 12)
        });
      } finally {
        await swap.release?.();
      }
      logSessionStart(`managed-tool-refresh ${OPENGREP_PACK_STAMP_ID}: cached pack now ${digest.slice(0, 12)} (${bytes} bytes, ${Date.now() - startedAt}ms)`);
      return "refreshed";
    } catch (err) {
      const reason = err.message;
      recordDegradationOnce({
        kind: "managed-tool-refresh",
        subject: OPENGREP_PACK_STAMP_ID,
        reason: `rule pack refresh failed: ${reason}`
      });
      logSessionStart(`managed-tool-refresh ${OPENGREP_PACK_STAMP_ID}: refresh failed after ${Date.now() - startedAt}ms \u2014 keeping the current pack (${reason})`);
      await writeRefreshStamp(
        OPENGREP_PACK_STAMP_ID,
        {
          checkedAt: now,
          failed: true,
          ...entry?.version !== void 0 && { version: entry.version }
        },
        // A winner that stamped while this attempt was validating keeps its
        // `{checkedAt, version}` and its weekly cadence (shape 21).
        { retainNewerSuccess: true }
      );
      return "failed";
    } finally {
      try {
        await fs.rm(candidate, { force: true });
      } catch (err) {
        logSessionStart(`managed-tool-refresh ${OPENGREP_PACK_STAMP_ID}: could not remove ${candidate} (${err.message})`);
      }
    }
  } catch (err) {
    recordDegradationOnce({
      kind: "managed-tool-refresh",
      subject: OPENGREP_PACK_STAMP_ID,
      reason: `rule pack refresh threw: ${err.message}`
    });
    return "failed";
  }
}
export {
  getManagedToolRefreshStatePath,
  maxPerSession,
  parseOpengrepRuleCount,
  readManagedToolRefreshState,
  refreshIntervalMs,
  refreshOpengrepRulePack,
  refreshTimeoutMs,
  rejectedStartRetryAt,
  retryIntervalMs,
  runManagedToolRefresh,
  runManagedToolRefreshForExploration,
  selectStaleTools,
  stampManagedToolInstall,
  stampManagedToolInstalled,
  stampRejectedStart
};
