import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  getProjectDataDir,
  realIsPidAlive,
  writeFileAtomic
} from "./chunk-MSTUA23N.js";
import {
  readJsonCache,
  readJsonCacheAsync,
  readOwnJson,
  readProjectJson,
  recordOwnJsonFault
} from "./chunk-VSDBQ5L4.js";
import {
  createSubsystemLogger
} from "./chunk-DS242SNK.js";
import {
  isJstsFactFile
} from "./chunk-SMF6QWNB.js";
import {
  getProcessSingleton
} from "./chunk-7ZI5XSNC.js";
import {
  isUnderDir,
  normalizeMapKey,
  realpathOrResolve,
  relativeInside,
  walkUpDirs
} from "./chunk-5LTTHVGG.js";

// dist/clients/host-version.js
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
var MIN_SUPPORTED_PI_VERSION = "1.8.0";
var HOST_PACKAGE_NAME = ["@earendil-works", "pi-coding-agent"].join("/");
var HOST_FLOOR_FAMILY = "host-version-floor";
var HOST_FLOOR_VERSION = 3;
function parse(reported) {
  if (typeof reported !== "string")
    return null;
  const match = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/.exec(reported.trim());
  if (!match)
    return null;
  return [
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
    match[4] !== void 0
  ];
}
function isBelow(found, floor) {
  return found[0] < floor[0] || found[0] === floor[0] && (found[1] < floor[1] || found[1] === floor[1] && (found[2] < floor[2] || found[2] === floor[2] && found[3] && !floor[3]));
}
function hostVersionRefusal(reported) {
  const found = parse(reported);
  const floor = parse(MIN_SUPPORTED_PI_VERSION);
  if (!found || !floor)
    return void 0;
  if (!isBelow(found, floor))
    return void 0;
  return `pi-lens requires pi ${MIN_SUPPORTED_PI_VERSION} or newer; found pi ${String(reported)}. An older pi drops the findings pi-lens gives the agent at the end of a turn. Upgrade pi.`;
}
function manifestDirsForEntry(entryPath) {
  if (!entryPath)
    return [];
  const dirs = [];
  for (const dir of walkUpDirs(path.dirname(realpathOrResolve(entryPath)))) {
    if (fs.existsSync(path.join(dir, "package.json")))
      dirs.push(dir);
  }
  return dirs;
}
function hostPackageCandidates() {
  const candidates = [];
  const execDir = path.dirname(process.execPath);
  if (fs.existsSync(path.join(execDir, "package.json")))
    candidates.push(execDir);
  candidates.push(...manifestDirsForEntry(process.argv[1]));
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  for (const dir of walkUpDirs(moduleDir)) {
    if (path.basename(dir) !== "node_modules") {
      const candidate = path.join(dir, "node_modules", "@earendil-works", "pi-coding-agent");
      if (fs.existsSync(path.join(candidate, "package.json")))
        candidates.push(candidate);
    }
  }
  return candidates;
}
function readManifestVersion(dir, required) {
  const manifestPath = path.join(dir, "package.json");
  const read = readProjectJson(manifestPath);
  if (read.kind === "missing") {
    return required ? { error: "host package manifest not found" } : void 0;
  }
  if (read.kind !== "ok") {
    return required ? { error: "host package manifest is unreadable" } : void 0;
  }
  const parsed = read.value;
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return required ? { error: "host package manifest is not a JSON object" } : void 0;
  }
  const manifest = parsed;
  if (manifest.name !== HOST_PACKAGE_NAME) {
    return required ? { error: "host package manifest names another package" } : void 0;
  }
  if (typeof manifest.version !== "string" || manifest.version.trim() === "") {
    return { error: "host package manifest carries no version" };
  }
  return { version: manifest.version };
}
function readHostVersion() {
  const override = process.env.PI_PACKAGE_DIR;
  if (override) {
    return readManifestVersion(override, true) ?? {
      error: "host package manifest not found"
    };
  }
  for (const dir of hostPackageCandidates()) {
    const read = readManifestVersion(dir, false);
    if (read !== void 0)
      return read;
  }
  return { error: "host package manifest not found" };
}
function hostVersionFloorState() {
  return getProcessSingleton(HOST_FLOOR_FAMILY, HOST_FLOOR_VERSION, () => ({
    checked: false,
    refusal: void 0,
    unreadable: void 0,
    release: void 0,
    delivered: false
  }));
}
function checkHostVersionFloor() {
  const state = hostVersionFloorState();
  if (!state.checked) {
    state.checked = true;
    const read = readHostVersion();
    if (read.error !== void 0)
      state.unreadable = read.error;
    else if (parse(read.version) === null)
      state.unreadable = "host package manifest version is not a version";
    else {
      state.release = read.version;
      state.refusal = hostVersionRefusal(read.version);
    }
  }
  const notice = {};
  if (state.refusal !== void 0)
    notice.refusal = state.refusal;
  if (state.unreadable !== void 0)
    notice.unreadable = state.unreadable;
  return notice;
}
function isHostAtLeast(minimum) {
  checkHostVersionFloor();
  const found = parse(hostVersionFloorState().release);
  const floor = parse(minimum);
  return found !== null && floor !== null && !isBelow(found, floor);
}
function declareNoPiHost() {
  const state = hostVersionFloorState();
  state.checked = true;
  state.release = void 0;
  state.refusal = void 0;
  state.unreadable = "no pi host runs this process";
}

// dist/clients/cache-manager.js
import * as fs2 from "node:fs";
import * as path2 from "node:path";
var JSCPD_RESCAN_OTHER_EXTENSIONS = /\.(py|go|rs|rb|java|cs|php|cpp|c|h|hpp|swift|kt)$/i;
var DEFAULT_MAX_AGE_MS = 30 * 60 * 1e3;
var DEFAULT_TURN_STATE = {
  files: {},
  turnCycles: 0,
  maxCycles: 3,
  lastUpdated: ""
};
var MCP_TURN_STATE_OWNER_ID = `mcp-${process.pid}`;
var TURN_OWNER_STALE_MS = 30 * 60 * 1e3;
var TURN_SESSION_PARTITION_TTL_MS = 30 * 60 * 1e3;
var MAX_TURN_SESSION_PARTITIONS = 16;
function getLensDir(cwd) {
  return getProjectDataDir(cwd);
}
function getCacheDir(cwd) {
  return path2.join(getLensDir(cwd), "cache");
}
function getTurnStatePath(cwd) {
  return path2.join(getLensDir(cwd), "turn-state.json");
}
var CacheManager = class {
  log;
  constructor(verbose = false) {
    this.log = verbose ? createSubsystemLogger("cache") : () => {
    };
  }
  /**
   * Convert a file path to a stable turn-state key.
   * Uses normalized absolute paths first, then stores cwd-relative keys when possible.
   */
  toTurnStateKey(filePath, cwd) {
    const cwdNorm = normalizeMapKey(path2.resolve(cwd));
    const fileNorm = normalizeMapKey(path2.resolve(cwd, filePath));
    return relativeInside(cwdNorm, fileNorm) || fileNorm;
  }
  /**
   * Get turn-state entry for a file path using normalized lookup.
   */
  /**
   * #2504: is this path inside the PROJECT the worklist belongs to?
   *
   * Routed through `isUnderDir` (which normalises via `normalizeFilePath`) so
   * the answer is separator- and case-form independent, the same key rule
   * every other turn-state map obeys.
   *
   * The root is the PROJECT root, not the caller's `cwd` (#2504 review round
   * 2, F1). The two coincide for every producer whose `cwd` IS the session
   * root, but not for `clients/lsp-mutation.ts`: `tools/lsp-navigation.ts`
   * threads a `cwd`-scoped context for a call issued from a sub-package
   * directory, so a monorepo-wide server's edit on a SIBLING package is
   * inside the project and outside that `cwd`. Judging it against `cwd`
   * dropped exactly the server-initiated edits #2450/#2479 exist to record.
   * This is the same root `isRecordableProjectPath` (clients/file-utils.ts)
   * is given at that call site — one predicate root, taken from
   * `runtime.projectRoot`, not two that can disagree.
   */
  isTurnStatePathWithinRoot(filePath, projectRoot) {
    const root = path2.resolve(projectRoot);
    const abs = path2.resolve(root, filePath);
    if (normalizeMapKey(abs) === normalizeMapKey(root))
      return false;
    return isUnderDir(abs, root);
  }
  getTurnFileState(filePath, cwd) {
    const state = this.readTurnState(cwd);
    const key = this.toTurnStateKey(filePath, cwd);
    return state.files[key];
  }
  // ---- Scanner Cache ----
  /**
   * The ONE staleness rule both scanner reads apply (#3274): the envelope's
   * age in ms when it is inside `maxAgeMs`, or `null` — having logged the
   * stale verdict — when it is not.
   *
   * Extracted rather than copied into {@link readCacheAsync} because the TTL
   * boundary is exactly what the two seams must not disagree about while
   * #3300 migrates callers across: a delivery that read one store through
   * each method would otherwise be able to see it fresh and stale at once.
   */
  freshAgeMs(scanner, meta, maxAgeMs) {
    const age = Date.now() - new Date(meta.timestamp).getTime();
    if (age > maxAgeMs) {
      this.log(`Cache stale: ${scanner} (age: ${Math.round(age / 1e3)}s, max: ${maxAgeMs / 1e3}s)`);
      return null;
    }
    return age;
  }
  /**
   * Read a scanner cache entry WITHOUT blocking the event loop (#3274).
   *
   * `readCache` below is synchronous: two `existsSync` plus two
   * `readFileSync`+`JSON.parse`, all of which complete during ARGUMENT
   * EVALUATION. `bounded()` (`clients/deadline-utils.ts`) takes a promise, so
   * a hook that wrapped the sync read registered a budget that could never be
   * spent — probed on #3274 with an already-aborted signal and `ms: 0`:
   * `bounded()` returned `undefined` and the read had already parsed its JSON.
   * This sibling suspends on `fs.promises`, so the turn_end budget and the
   * hook's `ctx.signal` can actually abandon it.
   *
   * Same outcomes as the sync seam — an envelope, or `null` for missing,
   * stale, corrupt or unreadable — and the same parser
   * (`readJsonCacheAsync`, the async sibling in `clients/json-cache-read.ts`;
   * there is no second parser). ONE deliberate difference, in the verbose log
   * only: a missing store is reported as `Cache miss: <scanner> — <err>` from
   * the read's own ENOENT instead of a preceding `existsSync` pair, because
   * the pair is half the blocking cost this method exists to remove.
   */
  async readCacheAsync(scanner, cwd, maxAgeMs = DEFAULT_MAX_AGE_MS) {
    const cachePath = path2.join(getCacheDir(cwd), `${scanner}.json`);
    const metaPath = path2.join(getCacheDir(cwd), `${scanner}.meta.json`);
    const onReadError = (err) => {
      this.log(`Cache miss: ${scanner} \u2014 ${err}`);
    };
    const meta = await readJsonCacheAsync(metaPath, (parsed) => parsed, onReadError);
    if (meta === void 0)
      return null;
    const age = this.freshAgeMs(scanner, meta, maxAgeMs);
    if (age === null)
      return null;
    const data = await readJsonCacheAsync(cachePath, (parsed) => parsed, onReadError);
    if (data === void 0)
      return null;
    this.log(`Cache hit: ${scanner} (age: ${Math.round(age / 1e3)}s)`);
    return { data, meta };
  }
  /**
   * Read a scanner cache entry. Returns null if not found or stale.
   *
   * Synchronous, and therefore unboundable on a hook path — see
   * {@link readCacheAsync}, and the `sync-hook-read` population in
   * `tests/config/hook-await-bounds.test.ts` that counts the callers still
   * on it. #3300 migrates them and deletes this method in its last slice.
   */
  readCache(scanner, cwd, maxAgeMs = DEFAULT_MAX_AGE_MS) {
    const cachePath = path2.join(getCacheDir(cwd), `${scanner}.json`);
    const metaPath = path2.join(getCacheDir(cwd), `${scanner}.meta.json`);
    if (!fs2.existsSync(cachePath) || !fs2.existsSync(metaPath)) {
      this.log(`Cache miss: ${scanner} (files don't exist)`);
      return null;
    }
    try {
      const onReadError = (err) => {
        this.log(`Cache read error: ${scanner} \u2014 ${err}`);
      };
      const meta = readJsonCache(metaPath, (parsed) => parsed, onReadError);
      if (meta === void 0)
        return null;
      const age = this.freshAgeMs(scanner, meta, maxAgeMs);
      if (age === null)
        return null;
      const data = readJsonCache(cachePath, (parsed) => parsed, onReadError);
      if (data === void 0)
        return null;
      this.log(`Cache hit: ${scanner} (age: ${Math.round(age / 1e3)}s)`);
      return { data, meta };
    } catch (err) {
      this.log(`Cache read error: ${scanner} \u2014 ${err}`);
      return null;
    }
  }
  /**
   * Write a scanner cache entry.
   */
  writeCache(scanner, data, cwd, extraMeta) {
    const cacheDir = getCacheDir(cwd);
    fs2.mkdirSync(cacheDir, { recursive: true });
    const cachePath = path2.join(cacheDir, `${scanner}.json`);
    const metaPath = path2.join(cacheDir, `${scanner}.meta.json`);
    const meta = {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      ...extraMeta
    };
    writeFileAtomic(cachePath, JSON.stringify(data, null, 2), {
      bestEffort: false
    });
    writeFileAtomic(metaPath, JSON.stringify(meta, null, 2), {
      bestEffort: false
    });
    this.log(`Cache written: ${scanner}`);
  }
  /** Inspect a cache without changing the behavior of readCache consumers. */
  inspectCache(scanner, cwd, maxAgeMs = DEFAULT_MAX_AGE_MS) {
    return this.inspectCacheDetail(scanner, cwd, maxAgeMs).inspection;
  }
  /**
   * {@link inspectCache} with the data file's own fault (#5997), for a caller
   * that may replace a record nothing can read. Both files read through
   * `readOwnJson`, so an unreadable file (EACCES) is `unreadable`, apart from
   * one that does not parse (`malformed`), and each fault leaves one
   * `own-store-unreadable` row per file per session, ending in `consequence`.
   * The data file is read whatever the meta says, so its fault is known for a
   * stale or meta-damaged entry too.
   */
  inspectCacheDetail(scanner, cwd, maxAgeMs = DEFAULT_MAX_AGE_MS, consequence = "the entry is read as absent") {
    const dataPath = path2.join(getCacheDir(cwd), `${scanner}.json`);
    const metaPath = path2.join(getCacheDir(cwd), `${scanner}.meta.json`);
    const answer = (inspection, dataFault2) => ({
      inspection,
      ...dataFault2 ? { dataFault: dataFault2 } : {}
    });
    for (const cachePathname of [dataPath, metaPath]) {
      try {
        fs2.statSync(cachePathname);
      } catch (err) {
        if (err.code === "ENOENT")
          return answer("missing");
        return answer("unreadable", cachePathname === dataPath ? "unreadable" : void 0);
      }
    }
    const meta = readOwnJson(metaPath, (parsed) => typeof parsed?.timestamp === "string" ? parsed : void 0, consequence);
    const data = readOwnJson(dataPath, (parsed) => parsed, consequence);
    let dataFault;
    if (data.kind === "missing") {
      recordOwnJsonFault(dataPath, "unparseable", new Error("no content"), consequence);
      dataFault = "unparseable";
    } else if (data.kind !== "ok") {
      dataFault = data.kind;
    }
    if (meta.kind === "unreadable")
      return answer("unreadable", dataFault);
    if (meta.kind !== "ok")
      return answer("malformed", dataFault);
    const timestamp = new Date(meta.value.timestamp).getTime();
    if (!Number.isFinite(timestamp))
      return answer("malformed", dataFault);
    const age = Date.now() - timestamp;
    if (age < 0)
      return answer("malformed", dataFault);
    if (age > maxAgeMs)
      return answer("stale", dataFault);
    if (data.kind === "unreadable")
      return answer("unreadable", dataFault);
    return answer(data.kind === "ok" ? "fresh" : "malformed", dataFault);
  }
  /**
   * Check if a cache entry is fresh (exists and not expired).
   */
  isCacheFresh(scanner, cwd, maxAgeMs = DEFAULT_MAX_AGE_MS) {
    const metaPath = path2.join(getCacheDir(cwd), `${scanner}.meta.json`);
    if (!fs2.existsSync(metaPath))
      return false;
    try {
      const meta = readJsonCache(metaPath, (parsed) => parsed);
      if (meta === void 0)
        return false;
      const age = Date.now() - new Date(meta.timestamp).getTime();
      return age <= maxAgeMs;
    } catch {
      return false;
    }
  }
  /**
   * Clear a specific cache entry.
   */
  clearCache(scanner, cwd) {
    const cachePath = path2.join(getCacheDir(cwd), `${scanner}.json`);
    const metaPath = path2.join(getCacheDir(cwd), `${scanner}.meta.json`);
    for (const p of [cachePath, metaPath]) {
      try {
        fs2.unlinkSync(p);
      } catch (err) {
        if (err.code !== "ENOENT") {
          this.log(`Failed to delete ${p}: ${err}`);
        }
      }
    }
  }
  // ---- Turn State ----
  /**
   * Read turn state. Returns default if not found.
   */
  readTurnState(cwd, sessionId) {
    return this.resolveTurnStatePartition(cwd, sessionId).state;
  }
  /**
   * Reserve a secondary's durable partition at turn start. The legacy
   * envelope may still be ownerless before the first write, so the write
   * itself cannot infer that this session is concurrent from persisted state.
   */
  ensureSecondaryTurnStatePartition(cwd, sessionId) {
    const envelope = this.readTurnStateEnvelope(cwd);
    if (envelope.sessions?.[sessionId])
      return;
    const secondary = {
      ...DEFAULT_TURN_STATE,
      files: {},
      lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
      sessionId,
      owner: {
        kind: "pi",
        id: sessionId,
        pid: process.pid,
        lastSeen: (/* @__PURE__ */ new Date()).toISOString()
      }
    };
    this.writeTurnState({
      ...envelope,
      sessions: { ...envelope.sessions, [sessionId]: secondary }
    }, cwd);
  }
  /**
   * #4751: the primary's half of the turn_start role mirror above. The
   * envelope's owner is the identity `resolveTurnStatePartition` reads the
   * role from, so it must name the live primary. A departing primary keeps
   * its worklist for successor replay, which left its id there: its
   * in-process successor (pi's newSession, fork, clone, a resume of another
   * session) was read as a secondary, wrote a partition no turn end of its
   * own reads, and its turn end found no files. The claim admits two forms
   * and refuses every other: a pi owner of THIS process with another id (an
   * in-process predecessor, whose files the successor's turn end replays),
   * and an envelope with no owner and no files. A predecessor past the
   * #2504 stale bound (`isTurnStateOwnerStale`) is still claimed, or the
   * successor's write would be stranded again, but its files are evicted
   * here, as the turn end would evict them: they are not this turn's work.
   * Files under another process's owner, or under no owner, stay for the
   * liveness rule and the #2504 eviction at turn end.
   *
   * #5987 r2: a predecessor that wrote beside another process's envelope
   * left its files in its own partition (`departTurnStatePartition`). The
   * successor takes them: into the envelope when it claims it, else into its
   * own partition (arm `partition`), never into a foreign envelope.
   */
  claimPrimaryTurnState(cwd, sessionId) {
    const envelope = this.readTurnStateEnvelope(cwd);
    const adopted = this.takeDepartedPartitions(envelope, sessionId);
    const owner = envelope.owner;
    const filesKept = Object.keys(envelope.files ?? {}).length;
    const predecessor = owner?.kind === "pi" && owner.pid === process.pid && owner.id !== sessionId;
    const arm = predecessor ? this.isTurnStateOwnerStale(owner) ? "evicted" : "predecessor" : owner === void 0 && filesKept === 0 ? "empty" : void 0;
    if (arm === void 0) {
      if (adopted === void 0)
        return void 0;
      const own2 = adopted.sessions[sessionId];
      this.writeTurnStatePartition(cwd, { ...envelope, sessions: adopted.sessions }, sessionId, {
        ...DEFAULT_TURN_STATE,
        ...own2,
        files: this.mergeTurnFiles(adopted.files, own2?.files),
        lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
        sessionId,
        owner: {
          kind: "pi",
          id: sessionId,
          pid: process.pid,
          lastSeen: (/* @__PURE__ */ new Date()).toISOString()
        }
      });
      return {
        from: adopted.from,
        arm: "partition",
        filesKept: Object.keys(adopted.files).length
      };
    }
    const kept = arm === "evicted" ? { ...envelope, ...DEFAULT_TURN_STATE, files: {} } : envelope;
    const { [sessionId]: own, ...others } = adopted?.sessions ?? envelope.sessions ?? {};
    const base = {
      ...kept,
      files: this.mergeTurnFiles(this.mergeTurnFiles(adopted?.files, own?.files), kept.files),
      ...envelope.sessions === void 0 ? {} : { sessions: others }
    };
    this.writeTurnState({
      ...base,
      sessionId,
      owner: {
        kind: "pi",
        id: sessionId,
        pid: process.pid,
        lastSeen: (/* @__PURE__ */ new Date()).toISOString()
      }
    }, cwd);
    const partitionFiles = adopted === void 0 ? {} : { partitionFilesKept: Object.keys(adopted.files).length };
    return arm === "evicted" ? {
      from: owner?.id,
      arm,
      filesKept: 0,
      filesDropped: filesKept,
      ...partitionFiles
    } : { from: owner?.id, arm, filesKept, ...partitionFiles };
  }
  /**
   * #5987 r2: the pending files of this process's departed primaries
   * (`departTurnStatePartition`), for the successor `sessionId`, and the
   * partitions left once theirs are taken. One past the #2504 stale bound is
   * dropped, as the envelope's `evicted` arm drops a stale predecessor's
   * files. Undefined when there is none.
   */
  takeDepartedPartitions(envelope, sessionId) {
    let from;
    let files = {};
    const sessions = {};
    for (const [id, partition] of Object.entries(envelope.sessions ?? {})) {
      const departed = id !== sessionId && partition.departed === true && partition.owner?.kind === "pi" && partition.owner.pid === process.pid;
      if (!departed) {
        sessions[id] = partition;
        continue;
      }
      from ??= id;
      if (!this.isTurnStateOwnerStale(partition.owner))
        files = this.mergeTurnFiles(files, partition.files);
    }
    return from === void 0 ? void 0 : { from, files, sessions };
  }
  /**
   * #5994 r4 (T-CB5ya): two worklists as one. A path both hold keeps every
   * range and the import flag of either side, as `addModifiedRange` merges
   * a second edit of one path.
   */
  mergeTurnFiles(left, right) {
    const merged = { ...left };
    for (const [file, entry] of Object.entries(right ?? {})) {
      const prior = merged[file];
      merged[file] = prior === void 0 ? entry : {
        ...entry,
        modifiedRanges: this.mergeRanges([
          ...prior.modifiedRanges,
          ...entry.modifiedRanges
        ]),
        importsChanged: prior.importsChanged || entry.importsChanged
      };
    }
    return merged;
  }
  /**
   * #5987 r2: a primary leaving with its own partition (another live process
   * held the envelope) marks it for its in-process successor; an empty one
   * is removed. A no-op when it has none: its envelope is kept for successor
   * replay as before (#4751).
   */
  departTurnStatePartition(cwd, sessionId) {
    const envelope = this.readTurnStateEnvelope(cwd);
    const partition = envelope.sessions?.[sessionId];
    if (partition === void 0)
      return;
    const { [sessionId]: _left, ...others } = envelope.sessions ?? {};
    this.writeTurnState({
      ...envelope,
      sessions: Object.keys(partition.files).length === 0 ? others : { ...others, [sessionId]: { ...partition, departed: true } }
    }, cwd);
  }
  /** Resolve the persisted primary/secondary turn-state partition. */
  resolveTurnStatePartition(cwd, sessionId) {
    const envelope = this.readTurnStateEnvelope(cwd);
    const persistedSecondary = sessionId === void 0 ? void 0 : envelope.sessions?.[sessionId];
    const primary = sessionId === void 0 || envelope.owner === void 0 && persistedSecondary === void 0 || envelope.owner?.kind === "pi" && envelope.owner.id === sessionId;
    const isSecondary = !primary && (persistedSecondary !== void 0 || envelope.owner?.kind === "pi" && envelope.owner.pid === process.pid);
    const state = primary ? envelope : persistedSecondary ?? {
      ...DEFAULT_TURN_STATE,
      files: {},
      lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
    };
    return {
      envelope,
      state,
      isSecondary,
      persist: (next) => {
        if (isSecondary && sessionId !== void 0) {
          this.writeTurnStatePartition(cwd, envelope, sessionId, next);
        } else
          this.writeTurnState(next, cwd);
      },
      remove: () => {
        if (!isSecondary || sessionId === void 0)
          return;
        const { [sessionId]: _retired, ...remaining } = envelope.sessions ?? {};
        this.writeTurnState({ ...envelope, sessions: remaining }, cwd);
      }
    };
  }
  writeTurnStatePartition(cwd, envelope, sessionId, partition) {
    const { departed: _departed, ...live } = partition;
    this.writeTurnState({
      ...envelope,
      // #5987 r2: the partition's stamp is its last write, as the
      // envelope's is, so the TTL and the cap age it from that.
      sessions: {
        ...envelope.sessions,
        [sessionId]: { ...live, lastUpdated: (/* @__PURE__ */ new Date()).toISOString() }
      }
    }, cwd);
  }
  /**
   * #5987: a turn end's worklist selection, from ONE read of the file. The
   * worklist is the envelope while `owner` holds it, and its own
   * `sessions[<id>]` partition otherwise: once it has one, or while another
   * live owner holds a non-empty envelope (`partition` names it then). Its
   * turn end reads and clears only that worklist. One read, so a clear by
   * another process between reads cannot hand this turn end the holder's
   * files (#5994 C3).
   */
  selectTurnStateWorklist(cwd, owner) {
    const envelope = this.readTurnStateEnvelope(cwd);
    const access = this.turnStateAccessOf(envelope, owner);
    const own = envelope.sessions?.[owner.id];
    if (own === void 0 && access !== "foreign-live")
      return { envelope, access, worklist: envelope };
    if (envelope.owner?.kind === "pi" && envelope.owner.id === owner.id)
      return { envelope, access, partition: owner.id, worklist: envelope };
    return {
      envelope,
      access,
      partition: owner.id,
      worklist: own ?? {
        ...DEFAULT_TURN_STATE,
        files: {},
        lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
      }
    };
  }
  readTurnStateEnvelope(cwd) {
    const statePath = getTurnStatePath(cwd);
    if (!fs2.existsSync(statePath)) {
      return {
        ...DEFAULT_TURN_STATE,
        files: {},
        lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
      };
    }
    const state = readJsonCache(statePath, (parsed) => parsed);
    const envelope = state ?? {
      ...DEFAULT_TURN_STATE,
      files: {},
      lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (!envelope.sessions)
      return envelope;
    const now = Date.now();
    const liveEntries = Object.entries(envelope.sessions).filter(([, partition]) => {
      const updated = Date.parse(partition.lastUpdated ?? "");
      const aged = !Number.isFinite(updated) || now - updated > TURN_SESSION_PARTITION_TTL_MS;
      const ended = partition.owner === void 0 || !realIsPidAlive(partition.owner.pid);
      return !(aged && ended);
    });
    liveEntries.sort(([, left], [, right]) => (Date.parse(right.lastUpdated) || 0) - (Date.parse(left.lastUpdated) || 0));
    const sessions = Object.fromEntries(liveEntries.slice(0, MAX_TURN_SESSION_PARTITIONS));
    if (Object.keys(sessions).length !== Object.keys(envelope.sessions).length) {
      const pruned = { ...envelope, sessions };
      writeFileAtomic(statePath, JSON.stringify(pruned, null, 2));
      return pruned;
    }
    return envelope;
  }
  /**
   * Write turn state.
   */
  writeTurnState(state, cwd) {
    const lensDir = getLensDir(cwd);
    fs2.mkdirSync(lensDir, { recursive: true });
    const statePath = getTurnStatePath(cwd);
    state.lastUpdated = (/* @__PURE__ */ new Date()).toISOString();
    writeFileAtomic(statePath, JSON.stringify(state, null, 2));
  }
  /** Return whether a writer may read/write this workspace worklist. */
  getTurnStateAccess(cwd, owner) {
    return this.turnStateAccessOf(this.readTurnState(cwd), owner);
  }
  turnStateAccessOf(state, owner) {
    const hasFiles = Object.keys(state.files ?? {}).length > 0;
    if (!state.owner) {
      if (!state.sessionId || state.sessionId === owner.id) {
        if (hasFiles && this.turnStatePredatesSession(state, owner)) {
          return "available";
        }
        return "owned";
      }
      return "available";
    }
    if (state.owner.kind === owner.kind && state.owner.id === owner.id) {
      return "owned";
    }
    if (!hasFiles)
      return "owned";
    return this.isTurnStateOwnerStale(state.owner) ? "available" : "foreign-live";
  }
  /**
   * #2504: true when this worklist was last written before the asking
   * session began. `lastUpdated` is restamped by `writeTurnState` on EVERY
   * write (add/clear/cycle), so a live session's own worklist is always
   * newer than its start; only a carried-over file can be older. An
   * unparseable stamp is treated as stale — a worklist we cannot date is
   * exactly the legacy shape this gate exists to evict.
   */
  turnStatePredatesSession(state, owner) {
    const startedAt = owner.sessionStartedAt;
    if (startedAt === void 0 || !Number.isFinite(startedAt))
      return false;
    const lastUpdated = Date.parse(state.lastUpdated ?? "");
    if (!Number.isFinite(lastUpdated))
      return true;
    return lastUpdated < startedAt;
  }
  isTurnStateOwnerStale(owner) {
    if (owner.pid > 0 && owner.pid !== process.pid) {
      return !realIsPidAlive(owner.pid);
    }
    const lastSeen = Date.parse(owner.lastSeen);
    return !Number.isFinite(lastSeen) || Date.now() - lastSeen > TURN_OWNER_STALE_MS;
  }
  /**
   * Add or update a file's modified ranges in turn state.
   * Merges overlapping ranges. `sessionId:null` deliberately preserves the
   * current owner; callers must provide an explicit owner id to claim a stale
   * worklist.
   */
  addModifiedRange(filePath, range, importsChanged, cwd, sessionId, ownerKind = "pi", projectRoot, analysisRootMode) {
    if (analysisRootMode !== void 0 && analysisRootMode !== "session" && analysisRootMode !== "linked-worktree")
      return this.readTurnState(cwd);
    const containmentRoot = projectRoot ?? cwd;
    if (!this.isTurnStatePathWithinRoot(filePath, containmentRoot)) {
      this.log(`turn-state: rejected out-of-project path ${filePath} (project root ${containmentRoot})`);
      return this.readTurnState(cwd);
    }
    const partition = this.resolveTurnStatePartition(cwd, sessionId !== null ? sessionId : void 0);
    let useSessionPartition = partition.isSecondary && ownerKind === "pi" && sessionId != null;
    let state = useSessionPartition ? partition.state : partition.envelope;
    if (sessionId) {
      const owner = {
        kind: ownerKind,
        id: sessionId,
        pid: process.pid,
        lastSeen: (/* @__PURE__ */ new Date()).toISOString()
      };
      if (!useSessionPartition) {
        const own = partition.envelope.sessions?.[sessionId];
        const access = this.turnStateAccessOf(partition.envelope, owner);
        const holds = partition.envelope.owner?.kind === "pi" && partition.envelope.owner.id === sessionId;
        if (own !== void 0 && !holds || access === "foreign-live") {
          useSessionPartition = true;
          state = own ?? {
            ...DEFAULT_TURN_STATE,
            files: {},
            lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
          };
        } else if (access === "available") {
          state = { ...partition.envelope, ...DEFAULT_TURN_STATE, files: {} };
        }
      }
      state.sessionId = sessionId;
      state.owner = owner;
    }
    const normalizedPath = this.toTurnStateKey(filePath, cwd);
    const existing = state.files[normalizedPath];
    if (existing) {
      existing.modifiedRanges = this.mergeRanges([
        ...existing.modifiedRanges,
        range
      ]);
      existing.importsChanged = existing.importsChanged || importsChanged;
      existing.lastEdit = (/* @__PURE__ */ new Date()).toISOString();
    } else {
      state.files[normalizedPath] = {
        modifiedRanges: [range],
        importsChanged,
        lastEdit: (/* @__PURE__ */ new Date()).toISOString()
      };
    }
    if (useSessionPartition && sessionId)
      this.writeTurnStatePartition(cwd, partition.envelope, sessionId, state);
    else
      this.writeTurnState(state, cwd);
    return state;
  }
  /**
   * Clear turn state (after turn_end processes it).
   */
  clearTurnState(cwd, owner, sessionId) {
    const partition = this.resolveTurnStatePartition(cwd, sessionId);
    if (sessionId !== void 0 && partition.isSecondary) {
      if (partition.envelope.sessions?.[sessionId])
        partition.remove();
      return true;
    }
    const currentState = partition.envelope;
    const isCurrentOwner = this.getTurnStateAccess(cwd, owner) !== "foreign-live";
    if (!isCurrentOwner && process.pid !== currentState.owner?.pid)
      return false;
    const state = {
      ...DEFAULT_TURN_STATE,
      files: {},
      // fresh object — DEFAULT_TURN_STATE.files can be polluted by addModifiedRange
      lastUpdated: (/* @__PURE__ */ new Date()).toISOString(),
      sessionId: owner.id,
      owner: {
        kind: owner.kind,
        id: owner.id,
        pid: process.pid,
        lastSeen: (/* @__PURE__ */ new Date()).toISOString(),
        sessionStartedAt: owner.sessionStartedAt
      },
      // #5987: the envelope owner's clear leaves every other session's
      // partition for that session's own turn end.
      ...currentState.sessions ? { sessions: currentState.sessions } : {}
    };
    this.writeTurnState(state, cwd);
    return true;
  }
  /**
   * Increment turn cycle counter.
   */
  incrementTurnCycle(cwd, owner, sessionId) {
    const partition = this.resolveTurnStatePartition(cwd, sessionId);
    const state = partition.state;
    if (sessionId !== void 0 && state.owner?.id !== sessionId)
      return state;
    const isCurrentOwner = this.getTurnStateAccess(cwd, owner) !== "foreign-live";
    if (!isCurrentOwner && process.pid !== state.owner?.pid)
      return state;
    state.turnCycles++;
    partition.persist(state);
    return state;
  }
  /**
   * Check if max cycles exceeded.
   */
  isMaxCyclesExceeded(cwd, sessionId) {
    const state = this.readTurnState(cwd, sessionId);
    return state.turnCycles >= state.maxCycles;
  }
  /**
   * Get files that need jscpd re-scan (any edit).
   * Only returns source code files jscpd can meaningfully analyse.
   */
  getFilesForJscpd(cwd, sessionId) {
    const state = this.readTurnState(cwd, sessionId);
    return Object.keys(state.files).filter((f) => isJstsFactFile(f) || JSCPD_RESCAN_OTHER_EXTENSIONS.test(f));
  }
  /**
   * Get files that need madge re-scan (imports changed).
   */
  getFilesForMadge(cwd, sessionId) {
    const state = this.readTurnState(cwd, sessionId);
    return Object.entries(state.files).filter(([, f]) => f.importsChanged).map(([p]) => p);
  }
  // ---- Utilities ----
  /**
   * Merge overlapping or adjacent ranges.
   */
  mergeRanges(ranges) {
    if (ranges.length === 0)
      return [];
    const sorted = [...ranges].sort((a, b) => a.start - b.start);
    const merged = [sorted[0]];
    for (const current of sorted.slice(1)) {
      const last = merged[merged.length - 1];
      if (current.start <= last.end + 1) {
        last.end = Math.max(last.end, current.end);
      } else {
        merged.push({ ...current });
      }
    }
    return merged;
  }
  /**
   * Check if a line falls within any modified range.
   */
  isLineInModifiedRange(line, ranges) {
    return ranges.some((r) => r.start <= line && line <= r.end);
  }
};

export {
  checkHostVersionFloor,
  isHostAtLeast,
  declareNoPiHost,
  DEFAULT_MAX_AGE_MS,
  MCP_TURN_STATE_OWNER_ID,
  CacheManager
};
