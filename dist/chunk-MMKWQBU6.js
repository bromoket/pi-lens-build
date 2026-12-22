import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  DEFAULT_MAX_AGE_MS
} from "./chunk-LUYQB5BU.js";
import {
  scopeCell,
  scopeOfSession
} from "./chunk-VHFH5AT5.js";
import {
  resolveRunnerPath
} from "./chunk-OQPG5CGS.js";
import {
  hashFileBytes
} from "./chunk-CIA7X2PZ.js";
import {
  commitDurableStore,
  jsonObjectStore,
  readDurableStore
} from "./chunk-X5S5TSVW.js";
import {
  getProjectDataDir
} from "./chunk-4EDBQ37M.js";
import {
  recordDegradationOnce,
  recordOwnJsonFault,
  resolveLensToolName,
  translateGuidanceToolNames
} from "./chunk-SBQZ7ZAA.js";
import {
  freshnessFromMtime,
  statFindingPath
} from "./chunk-2VV2XW2J.js";
import {
  getProcessSingleton,
  logLatency
} from "./chunk-RW372LZX.js";
import {
  normalizeMapKey,
  toProjectRelativePath
} from "./chunk-IVMRJZ6O.js";
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";

// dist/clients/advisory-provenance.js
import * as fs from "node:fs";
import * as path from "node:path";
var MAX_ADVISORY_AFFECTED_FILES = 256;
function advisoryPathKey(filePath, cwd) {
  return normalizeMapKey(path.resolve(cwd, filePath));
}
function advisoryFileHash(filePath) {
  try {
    return hashFileBytes(filePath);
  } catch (error) {
    const code = error.code ?? "unknown";
    return code === "ENOENT" ? "missing" : `unreadable:${code}`;
  }
}
function snapshotOne(filePath, cwd, role) {
  const resolved = path.resolve(cwd, filePath);
  try {
    const stat = fs.statSync(resolved);
    return {
      path: resolved,
      role,
      mtimeMs: stat.mtimeMs,
      size: stat.size,
      sha256: advisoryFileHash(resolved)
    };
  } catch (error) {
    const code = error.code ?? "unknown";
    return {
      path: resolved,
      role,
      mtimeMs: -1,
      size: -1,
      sha256: code === "ENOENT" ? "missing" : `unreadable:${code}`
    };
  }
}
function snapshotAdvisoryProvenance(args) {
  const seen = /* @__PURE__ */ new Set();
  const files = [];
  for (const file of args.files) {
    const key = advisoryPathKey(file.path, args.cwd);
    if (seen.has(key))
      continue;
    seen.add(key);
    files.push(snapshotOne(file.path, args.cwd, file.role));
  }
  return {
    revision: {
      sessionId: args.runtime.telemetrySessionId,
      projectSeq: args.runtime.projectSeq,
      turnIndex: args.runtime.turnIndex,
      generation: args.generation,
      capturedAt: args.capturedAt ?? Date.now()
    },
    files,
    ...args.filelessParts ? { filelessParts: true } : {},
    ...args.truncated ? { truncated: true } : {}
  };
}
function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function isCapturedHash(value) {
  return typeof value === "string" && (/^[a-f0-9]{64}$/.test(value) || value === "missing" || value.startsWith("unreadable:"));
}
function isWellFormed(value) {
  if (!value || typeof value !== "object")
    return false;
  const record = value;
  const revision = record.revision;
  return !!revision && typeof revision.sessionId === "string" && isFiniteNumber(revision.projectSeq) && isFiniteNumber(revision.turnIndex) && isFiniteNumber(revision.generation) && isFiniteNumber(revision.capturedAt) && Array.isArray(record.files) && // #4617: a fileless-only message has no file to capture, so the flag is
  // its subject. Anything else with no file stays malformed (the released
  // writers always captured at least one).
  (record.files.length > 0 || record.filelessParts === true) && record.files.every((file) => !!file && typeof file.path === "string" && (file.role === "source" || file.role === "test" || file.role === "affected" || file.role === "cited") && isFiniteNumber(file.mtimeMs) && isFiniteNumber(file.size) && isCapturedHash(file.sha256));
}
function joinProvenance(first, second) {
  if (!isWellFormed(first) || !isWellFormed(second))
    return void 0;
  return {
    ...first,
    files: [...first.files, ...second.files],
    truncated: first.truncated === true || second.truncated === true
  };
}
function validateAdvisoryProvenance(record, cwd, runtime) {
  if (!isWellFormed(record.provenance)) {
    return {
      status: "unknown",
      reasons: ["malformed-or-legacy-provenance"],
      allFilesDeleted: false,
      changedPathCount: 0
    };
  }
  const provenance = record.provenance;
  const reasons = [];
  let unknown = provenance.truncated === true;
  if (unknown)
    reasons.push("truncated-provenance");
  if (runtime) {
    if (provenance.revision.sessionId !== runtime.telemetrySessionId)
      reasons.push("session-mismatch");
  }
  let subjectFiles = 0;
  let deletedFiles = 0;
  const changedPaths = /* @__PURE__ */ new Set();
  for (const captured of provenance.files) {
    const resolved = path.resolve(cwd, captured.path);
    const reasonsBefore = reasons.length;
    if (captured.role !== "cited")
      subjectFiles += 1;
    let stat;
    try {
      stat = fs.statSync(resolved);
    } catch (error) {
      const code = error.code ?? "unknown";
      if (code === "ENOENT") {
        if (captured.sha256 !== "missing") {
          deletedFiles += 1;
          reasons.push(`missing:${advisoryPathKey(resolved, cwd)}`);
          changedPaths.add(advisoryPathKey(resolved, cwd));
        }
      } else {
        unknown = true;
        reasons.push(`unreadable:${advisoryPathKey(resolved, cwd)}:${code}`);
        changedPaths.add(advisoryPathKey(resolved, cwd));
      }
      continue;
    }
    if (captured.sha256.startsWith("unreadable:")) {
      unknown = true;
      reasons.push(`capture-unreadable:${advisoryPathKey(resolved, cwd)}`);
      changedPaths.add(advisoryPathKey(resolved, cwd));
      continue;
    }
    if (captured.sha256 === "missing") {
      reasons.push(`created:${advisoryPathKey(resolved, cwd)}`);
      changedPaths.add(advisoryPathKey(resolved, cwd));
      continue;
    }
    if (stat.size !== captured.size) {
      reasons.push(`metadata-changed:${advisoryPathKey(resolved, cwd)}`);
    }
    const currentHash = advisoryFileHash(resolved);
    if (currentHash.startsWith("unreadable:")) {
      unknown = true;
      reasons.push(`${currentHash}:${advisoryPathKey(resolved, cwd)}`);
    } else if (currentHash !== captured.sha256) {
      reasons.push(`content-changed:${advisoryPathKey(resolved, cwd)}`);
    }
    if (reasons.length > reasonsBefore)
      changedPaths.add(advisoryPathKey(resolved, cwd));
  }
  const allFilesDeleted = subjectFiles > 0 && provenance.truncated !== true && deletedFiles === provenance.files.length;
  if (unknown)
    return {
      status: "unknown",
      reasons,
      allFilesDeleted,
      changedPathCount: changedPaths.size
    };
  return reasons.length > 0 ? {
    status: "superseded",
    reasons,
    allFilesDeleted,
    changedPathCount: changedPaths.size
  } : { status: "current", reasons: [], allFilesDeleted, changedPathCount: 0 };
}
var MAX_FINDING_PATH_STATS = MAX_ADVISORY_AFFECTED_FILES;
var MAX_LOGGED_DEAD_PATHS = 3;
function freshnessFromFacts(facts, scannedAtMs) {
  if (facts.state === "missing")
    return "missing";
  if (facts.state === "unknown")
    return "unknown";
  if (scannedAtMs === void 0)
    return "live";
  return freshnessFromMtime({
    mtimeMs: facts.mtimeMs,
    referenceMs: scannedAtMs
  }).verdict === "stale" ? "stale" : "live";
}
function parseScannedAtMs(scannedAt) {
  if (scannedAt === void 0 || scannedAt === null || scannedAt === "") {
    return void 0;
  }
  const ms = typeof scannedAt === "number" ? scannedAt : Date.parse(scannedAt);
  return Number.isFinite(ms) ? ms : void 0;
}
function createPathFactsMemo(args) {
  return {
    facts: /* @__PURE__ */ new Map(),
    probe: args.probePath ?? statFindingPath,
    limit: args.maxUniquePaths ?? MAX_FINDING_PATH_STATS,
    starved: /* @__PURE__ */ new Map()
  };
}
function partitionOneSource(args, memo) {
  const storeScannedAtMs = parseScannedAtMs(args.scannedAt);
  const onMissing = args.onMissing ?? "drop";
  const rawVerdicts = /* @__PURE__ */ new Map();
  const live = [];
  const stale = [];
  const dropped = [];
  const deadPaths = [];
  const stalePaths = [];
  const seenPaths = /* @__PURE__ */ new Set();
  let probed = 0;
  for (const finding of args.findings) {
    const cited = args.citedPath(finding);
    if (!cited) {
      live.push(finding);
      continue;
    }
    const scannedAtMs = args.scannedAtOf ? parseScannedAtMs(args.scannedAtOf(finding)) : storeScannedAtMs;
    const verdictKey = args.scannedAtOf ? `${cited}\0${scannedAtMs}` : cited;
    let verdict = rawVerdicts.get(verdictKey);
    if (verdict === void 0) {
      const resolved = resolveRunnerPath(args.cwd, cited);
      let facts = memo.facts.get(resolved);
      if (facts === void 0) {
        if (probed >= memo.limit) {
          memo.starved.set(args.store, (memo.starved.get(args.store) ?? 0) + 1);
          facts = { state: "unknown" };
        } else {
          probed += 1;
          facts = memo.probe(resolved);
          memo.facts.set(resolved, facts);
        }
      }
      verdict = freshnessFromFacts(facts, scannedAtMs);
      if (verdict === "missing" && onMissing === "demote")
        verdict = "stale";
      if (!seenPaths.has(resolved)) {
        seenPaths.add(resolved);
        if (verdict === "missing")
          deadPaths.push(resolved);
        else if (verdict === "stale")
          stalePaths.push(resolved);
      }
      rawVerdicts.set(verdictKey, verdict);
    }
    if (verdict === "missing")
      dropped.push(finding);
    else if (verdict === "stale")
      stale.push(finding);
    else
      live.push(finding);
  }
  return {
    live,
    stale,
    dropped,
    deadPaths,
    stalePaths,
    statCount: memo.facts.size,
    truncated: (memo.starved.get(args.store) ?? 0) > 0
  };
}
function gateFindingsByPathFreshness(args) {
  const memo = createPathFactsMemo(args);
  const names = Object.keys(args.sources).sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
  const gates = {};
  const dropped = {};
  const demoted = {};
  const merged = {
    live: [],
    stale: [],
    dropped: [],
    deadPaths: [],
    stalePaths: [],
    statCount: 0,
    truncated: false
  };
  const scannedAtByStore = {};
  for (const name of names) {
    const source = args.sources[name];
    const partition = partitionOneSource({ ...source, store: name, cwd: args.cwd }, memo);
    gates[name] = { live: partition.live, stale: partition.stale };
    if (partition.dropped.length > 0)
      dropped[name] = partition.dropped.length;
    if (partition.stale.length > 0)
      demoted[name] = partition.stale.length;
    if (source.scannedAtOf !== void 0) {
      scannedAtByStore[name] = "per-finding";
    } else if (source.scannedAt !== void 0) {
      scannedAtByStore[name] = String(source.scannedAt);
    }
    merged.live.push(...partition.live);
    merged.stale.push(...partition.stale);
    merged.dropped.push(...partition.dropped);
    for (const deadPath of partition.deadPaths) {
      if (!merged.deadPaths.includes(deadPath))
        merged.deadPaths.push(deadPath);
    }
    for (const stalePath of partition.stalePaths) {
      if (!merged.stalePaths.includes(stalePath)) {
        merged.stalePaths.push(stalePath);
      }
    }
  }
  merged.statCount = memo.facts.size;
  merged.truncated = memo.starved.size > 0;
  if (args.quiet !== true) {
    emitDeadPathDropRecord(args.cwd, merged, dropped);
    emitStaleLineDemoteRecord(args.cwd, scannedAtByStore, merged, demoted);
    emitStatBudgetRecord(args.cwd, memo);
  }
  return gates;
}
function emitDeadPathDropRecord(cwd, partition, byStore) {
  if (partition.dropped.length === 0)
    return;
  const stores = Object.keys(byStore);
  logLatency({
    type: "phase",
    phase: "finding_dead_path_drop",
    filePath: cwd,
    durationMs: 0,
    metadata: {
      store: stores.join("+"),
      byStore,
      droppedDeadPaths: partition.dropped.length,
      deadPathCount: partition.deadPaths.length,
      deliveredCount: partition.live.length,
      statCount: partition.statCount,
      samplePaths: partition.deadPaths.slice(0, MAX_LOGGED_DEAD_PATHS).map((deadPath) => toProjectRelativePath(deadPath, cwd)),
      ...partition.truncated ? { truncated: true } : {}
    }
  });
}
function emitStaleLineDemoteRecord(cwd, scannedAtByStore, partition, byStore) {
  if (partition.stale.length === 0)
    return;
  const stores = Object.keys(byStore);
  const single = stores.length === 1 ? scannedAtByStore[stores[0]] : void 0;
  logLatency({
    type: "phase",
    phase: "finding_stale_line_demote",
    filePath: cwd,
    durationMs: 0,
    metadata: {
      store: stores.join("+"),
      byStore,
      demotedStalePaths: partition.stale.length,
      stalePathCount: partition.stalePaths.length,
      deliveredCount: partition.live.length,
      statCount: partition.statCount,
      samplePaths: partition.stalePaths.slice(0, MAX_LOGGED_DEAD_PATHS).map((stalePath) => toProjectRelativePath(stalePath, cwd)),
      // One store: the flat `scannedAt` field, unchanged. Several: the
      // per-store map, because the whole point of the fold is that they
      // differ — one flattened timestamp here would be the same authority
      // collapse the gate refuses to make on the findings themselves.
      ...single === void 0 ? {} : { scannedAt: single },
      ...stores.length > 1 ? {
        scannedAtByStore: Object.fromEntries(stores.map((name) => [name, scannedAtByStore[name] ?? ""]))
      } : {},
      ...partition.truncated ? { truncated: true } : {}
    }
  });
}
function emitStatBudgetRecord(cwd, memo) {
  if (memo.starved.size === 0)
    return;
  const stores = [...memo.starved.keys()].sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
  logLatency({
    type: "phase",
    phase: "finding_path_stat_budget_exhausted",
    filePath: cwd,
    durationMs: 0,
    metadata: {
      store: stores.join("+"),
      byStore: Object.fromEntries(stores.map((name) => [name, memo.starved.get(name) ?? 0])),
      maxUniquePaths: memo.limit,
      statCount: memo.facts.size
    }
  });
}
function provenanceStamp(provenance) {
  if (!isWellFormed(provenance))
    return "session unknown / turn unknown / generation unknown";
  return `session ${provenance.revision.sessionId} / turn ${provenance.revision.turnIndex} / generation ${provenance.revision.generation}`;
}

// dist/clients/turn-end-deliveries.js
import * as fs2 from "node:fs";
import * as path2 from "node:path";
var MAX_DELIVERY_SLOTS = 16;
var LOCK_WAIT_MS = 500;
var LOCK_RETRY_MS = 5;
var unwrittenSlots = () => getProcessSingleton("turn-end-unwritten-slots", 1, () => new BoundedFifoMap(MAX_DELIVERY_SLOTS));
function storePath(cwd) {
  return path2.join(getProjectDataDir(cwd), "cache", "turn-end-deliveries.json");
}
var isFields = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isListOf = (value, admits) => value === void 0 || Array.isArray(value) && value.every(admits);
var isText = (value) => typeof value === "string";
function isStaged(part) {
  return isFields(part) && typeof part.at === "number" && isText(part.content) && part.content !== "" && isListOf(part.repeatBodies, isText) && isListOf(part.blockerDeliveries, (item) => isFields(item) && isText(item.filePath) && isText(item.displayPath)) && isListOf(part.skipCauses, isText);
}
var isLast = (part) => isFields(part) && typeof part.at === "number" && isText(part.signature) && isText(part.sessionId);
function storeShape(target) {
  const file = jsonObjectStore(["slots"]);
  return {
    empty: () => ({}),
    validate: (parsed) => {
      const slots = {};
      for (const [address, raw] of Object.entries(file.validate(parsed)?.slots ?? {})) {
        const { staged, last } = isFields(raw) ? raw : {};
        const keep = {
          ...isStaged(staged) ? { staged } : {},
          ...isLast(last) ? { last } : {}
        };
        const damaged = !isFields(raw) || staged !== void 0 && !keep.staged || last !== void 0 && !keep.last;
        if (damaged)
          recordOwnJsonFault(target, "wrong-shape", new TypeError("a delivery slot does not have the expected shape"), `the damaged part of slot ${address} is dropped; every other slot is kept`);
        slots[address] = keep;
      }
      return { slots };
    }
  };
}
var expired = (part, now) => part !== void 0 && now - part.at > DEFAULT_MAX_AGE_MS;
function currentSlots(target, store) {
  const slots = { ...store.slots };
  for (const own of unwrittenSlots().values()) {
    if (own.target !== target)
      continue;
    const stored = slots[own.address];
    if (stored === void 0 || lastWritten(stored) <= own.replaces)
      slots[own.address] = own.slot;
  }
  return slots;
}
function prune(slots, now) {
  const lost = [];
  const live = Object.entries(slots).map(([id, { staged, last }]) => {
    if (staged && expired(staged, now))
      lost.push(expiredMessage(id, staged));
    return {
      id,
      slot: {
        ...staged && !expired(staged, now) ? { staged } : {},
        ...last && !expired(last, now) ? { last } : {}
      }
    };
  }).filter(({ slot }) => slot.staged || slot.last).sort((a, b) => lastWritten(b.slot) - lastWritten(a.slot));
  for (const { id, slot } of live.slice(MAX_DELIVERY_SLOTS))
    if (slot.staged)
      lost.push(cappedMessage(id, slot.staged));
  return {
    kept: Object.fromEntries(live.slice(0, MAX_DELIVERY_SLOTS).map(({ id, slot }) => [id, slot])),
    lost
  };
}
var expiredMessage = (id, staged) => ({
  subject: `expired:${id}:${staged.at}`,
  reason: `no request of this session took its turn-end message within ${DEFAULT_MAX_AGE_MS / 6e4} minutes; it was dropped unread`
});
var cappedMessage = (id, staged) => ({
  subject: `cap:${id}:${staged.at}`,
  reason: `more than ${MAX_DELIVERY_SLOTS} sessions hold a delivery slot in this project; the oldest slot's unread message was dropped`
});
function readDeliverySlot(cwd, address) {
  const target = storePath(cwd);
  const store = readDurableStore(target, storeShape(target));
  const slot = currentSlots(target, store)[address] ?? {};
  const now = Date.now();
  if (expired(slot.staged, now))
    updateDeliverySlot(cwd, address, {});
  return prune({ [address]: slot }, now).kept[address] ?? {};
}
function retireFromSlots(cwd, owner, retire) {
  const target = storePath(cwd);
  const slots = currentSlots(target, readDurableStore(target, storeShape(target)));
  for (const [address, { staged, last }] of Object.entries(slots))
    if (staged && (owner === void 0 || address === owner || last?.sessionId === owner) && retire(staged) !== staged)
      updateDeliverySlot(cwd, address, {
        staged: (waiting) => waiting.at === staged.at ? retire(waiting) : waiting
      });
}
function updateDeliverySlot(cwd, address, change) {
  const target = storePath(cwd);
  const store = readDurableStore(target, storeShape(target));
  const held = currentSlots(target, store)[address] ?? {};
  if (change.staged === void 0 && change.last === void 0 && !("staged" in change && held.staged) && !("last" in change && held.last) && !expired(held.staged, Date.now()))
    return;
  const { staged } = change;
  let lost = [];
  const apply = (slots) => {
    const at = Date.now();
    const live = prune(slots, at);
    const next = { ...live.kept[address] };
    if (typeof staged === "function") {
      const kept2 = next.staged && staged(next.staged);
      next.staged = kept2 && { ...kept2, at: next.staged?.at ?? at };
    } else if ("staged" in change)
      next.staged = staged && { ...staged, at };
    if ("last" in change)
      next.last = change.last && { ...change.last, at };
    const { kept, lost: capped } = prune({ ...live.kept, [address]: next }, at);
    lost = [...live.lost, ...capped];
    return kept;
  };
  try {
    fs2.mkdirSync(path2.dirname(target), { recursive: true });
    const outcome = commitDurableStore({
      path: target,
      shape: storeShape(target),
      merge: (locked) => ({ slots: apply(currentSlots(target, locked)) }),
      serialize: (value) => JSON.stringify(value, null, 2),
      waitMs: LOCK_WAIT_MS,
      retryMs: LOCK_RETRY_MS,
      timeoutMessage: "timed out acquiring the turn-end delivery slot lock"
    });
    if (outcome.kind !== "written") {
      if (outcome.kind === "contention" || outcome.kind === "refused" || outcome.kind === "failed" || outcome.kind === "hook-failed")
        throw outcome.error;
      throw new Error(`delivery slot commit unexpectedly ${outcome.kind}`);
    }
    for (const [key, own] of unwrittenSlots())
      if (own.target === target)
        unwrittenSlots().delete(key);
  } catch (failure) {
    const key = `${target}\0${address}`;
    const holds = typeof staged !== "function" || unwrittenSlots().has(key);
    recordDegradationOnce({
      kind: "turn-end-delivery-slot-lost",
      subject: `write:${address}`,
      reason: `this session's turn-end delivery slot was not written, so ${holds ? "only this process holds the change" : "its next request may be told a resolved blocker"}: ${failure instanceof Error ? failure.message : String(failure)}`
    });
    if (!holds)
      return;
    const slot = apply({ [address]: held })[address] ?? {};
    unwrittenSlots().delete(key);
    const replaces = lastWritten(store.slots?.[address] ?? {});
    if (replaces !== 0 || lastWritten(slot) !== 0) {
      const evicted = unwrittenSlots().set(key, {
        target,
        address,
        replaces,
        slot
      });
      for (const [, gone] of evicted)
        if (gone.slot.staged)
          lost.push(cappedMessage(gone.address, gone.slot.staged));
    }
  }
  for (const { subject, reason } of lost)
    recordDegradationOnce({
      kind: "turn-end-delivery-slot-lost",
      subject,
      reason
    });
}
function lastWritten(slot) {
  return Math.max(slot.staged?.at ?? 0, slot.last?.at ?? 0);
}

// dist/clients/test-run-record.js
import * as path4 from "node:path";

// dist/clients/deferred-test-targets.js
import * as path3 from "node:path";
var TEST_RUNNER_MAX_PERSISTED_TARGETS = 64;
function deferralEntryKey(entry) {
  return `${entry.sessionId ?? ""}\0${normalizeMapKey(path3.resolve(entry.testFile))}`;
}
function mergeDeferredTargets(existing, incoming) {
  const byKey = /* @__PURE__ */ new Map();
  for (const entry of [...existing, ...incoming]) {
    const key = deferralEntryKey(entry);
    const prior = byKey.get(key);
    if (prior && (prior.attempts ?? 0) >= (entry.attempts ?? 0))
      continue;
    byKey.set(key, entry);
  }
  return [...byKey.values()];
}
function boundDeferredTargets(entries, max, isOwn) {
  const foreign = [];
  const own = [];
  for (const entry of entries) {
    if (isOwn(entry))
      own.push(entry);
    else
      foreign.push(entry);
  }
  const ordered = [...foreign, ...own];
  if (ordered.length <= max)
    return ordered;
  return ordered.slice(-max);
}

// dist/clients/test-run-record.js
var RECORD = "test-runner-findings";
function readLive(cacheManager, cwd) {
  return cacheManager.readCache(RECORD, cwd)?.data;
}
function contentGeneration(data) {
  const stamped = data?.provenance?.revision?.generation;
  return typeof stamped === "number" ? stamped : data?.testRunGeneration;
}
function beginTurnDeferrals(args) {
  const isOwn = (entry) => entry.sessionId === args.sessionId;
  return {
    isOwn,
    keyOf: (entry) => normalizeMapKey(path4.resolve(args.cwd, entry.testFile)),
    held: [],
    resolvedKeys: /* @__PURE__ */ new Set(),
    retired: (args.prior?.retiredTargets ?? []).filter(isOwn),
    dbg: args.dbg
  };
}
function withTurnLists(base, live, turn, ownCut) {
  const own = mergeDeferredTargets(turn.held, ownCut);
  const ownKeys = new Set(own.map(turn.keyOf));
  const merged = mergeDeferredTargets(live?.deferredTargets ?? [], own).filter((entry) => {
    if (!turn.isOwn(entry))
      return true;
    const key = turn.keyOf(entry);
    return !turn.resolvedKeys.has(key) || ownKeys.has(key);
  });
  const bound = (entries, label) => {
    const capped = boundDeferredTargets(entries, TEST_RUNNER_MAX_PERSISTED_TARGETS, turn.isOwn);
    if (capped.length !== entries.length) {
      turn.dbg(`turn_end: ${label} test target list held ${entries.length} entries, bounded to the newest ${TEST_RUNNER_MAX_PERSISTED_TARGETS} (oldest foreign-session rows dropped)`);
    }
    return capped;
  };
  return {
    ...base,
    deferredTargets: bound(merged, "deferred"),
    retiredTargets: bound(mergeDeferredTargets(live?.retiredTargets ?? [], turn.retired), "retired")
  };
}
function nextRecord(live, change) {
  switch (change.kind) {
    case "launch":
      return withTurnLists({ ...live ?? { content: "" }, testRunGeneration: change.generation }, live, change.turn, []);
    case "carry":
      return withTurnLists({ ...live ?? { content: "" } }, live, change.turn, []);
    case "hand-over":
      return withTurnLists({ ...live ?? { content: "" } }, live, change.turn, change.cut);
    case "publish":
      return withTurnLists({ ...change.fields }, live, change.turn, change.cut);
    case "publish-clean": {
      const base = live ?? { content: "" };
      return withTurnLists({
        ...base,
        ...change.fields,
        content: change.fields.content ?? base.content ?? ""
      }, live, change.turn, []);
    }
    case "requeue-stale":
      if (!live)
        return void 0;
      return {
        ...live,
        content: `${change.notice}
${live.content}`,
        deferredTargets: boundDeferredTargets(mergeDeferredTargets(live.deferredTargets ?? [], change.rerun), TEST_RUNNER_MAX_PERSISTED_TARGETS, (entry) => entry.sessionId === change.sessionId)
      };
    case "mark-eligible":
      if (!live?.content || contentGeneration(live) !== change.generation)
        return void 0;
      return {
        ...live,
        deliveryEligible: {
          sessionId: change.sessionId,
          generation: change.generation,
          eligibleAt: change.eligibleAt
        }
      };
    case "retire":
      return {
        content: "",
        ...live?.testRunGeneration === void 0 ? {} : { testRunGeneration: live.testRunGeneration },
        ...live?.deferredTargets === void 0 ? {} : { deferredTargets: live.deferredTargets },
        ...live?.retiredTargets === void 0 ? {} : { retiredTargets: live.retiredTargets }
      };
    default: {
      const unhandled = change;
      throw new TypeError(`unknown test-run change ${String(unhandled)}`);
    }
  }
}
function commitTestRunRecord(cacheManager, cwd, change) {
  const next = nextRecord(readLive(cacheManager, cwd), change);
  if (next === void 0)
    return void 0;
  cacheManager.writeCache(RECORD, next, cwd);
  return next;
}

// dist/clients/runtime-context.js
var AUTOMATION_FRAMING = "[pi-lens automated check \u2014 not a user request] ";
var BLOCKER_REPEAT_HEADING = "Still unresolved (already reported on an earlier turn, not new):";
function blockerRepeatContent(blockers, pointerOnly) {
  return pointerOnly ? blockers : `${BLOCKER_REPEAT_HEADING}

${blockers}`;
}
var BLOCKER_CAPPED_MARK = "older blocker still open";
function cappedBlockerLine(displayPath) {
  return `${displayPath}: ${BLOCKER_CAPPED_MARK} (already reported, not new). ${blockerRepeatPointer()}`;
}
function blockerRepeatPointer() {
  const tool = resolveLensToolName("lens_diagnostics", "pi");
  return `Every unresolved \u{1F534} blocker: ${tool} {source: "session", mode: "all", severity: "error"}`;
}
var MAX_LOGGED_REASONS = 8;
function boundedReasons(reasons) {
  if (reasons.length <= MAX_LOGGED_REASONS)
    return reasons;
  return [
    ...reasons.slice(0, MAX_LOGGED_REASONS),
    `+${reasons.length - MAX_LOGGED_REASONS} more`
  ];
}
function logProvenanceDecision(validation, provenance, advisoryKind, cwd) {
  logLatency({
    type: "phase",
    phase: "advisory_provenance_decision",
    filePath: cwd,
    durationMs: 0,
    metadata: {
      decision: validation.status === "current" ? "current" : "historical",
      reasons: boundedReasons(validation.reasons),
      changedPathCount: validation.changedPathCount,
      provenanceStamp: provenanceStamp(provenance),
      advisoryKind
    }
  });
}
function historicalPrefix(provenance) {
  return `Historical finding; workspace changed since capture; re-run to confirm. (${provenanceStamp(provenance)})`;
}
function historicalTestContent(content, provenance) {
  return content.startsWith("[from a prior turn") ? content : `${historicalPrefix(provenance)}

${content}`;
}
function turnEndMessage(content, current, provenance) {
  return {
    role: "user",
    content: current ? `${AUTOMATION_FRAMING}Address \u{1F534} blockers before continuing; \u2139\uFE0F advisories are informational only.

${content}` : `${AUTOMATION_FRAMING}${historicalPrefix(provenance)}

${content}`
  };
}
function addressedElsewhere(data, sessionId, address = sessionId) {
  if (sessionId === void 0)
    return void 0;
  const addressee = data.deliverTo !== void 0 ? data.deliverTo === address ? void 0 : data.deliverTo : data.sessionId !== void 0 && data.sessionId !== sessionId ? data.sessionId : void 0;
  if (addressee === void 0)
    return void 0;
  recordDegradationOnce({
    kind: "turn-end-delivery-addressed-elsewhere",
    subject: addressee,
    reason: "a staged turn-end message is addressed to another session; it waits for that session's next request"
  });
  return addressee;
}
function withRecordNews(slot, persisted) {
  const told = new Set(slot.content.split("\n\n"));
  const news = persisted.content.split("\n\n").filter((paragraph) => !told.has(paragraph));
  const slotSkipCauses = slot.skipCauses ?? [];
  const mergedSkipCauses = [
    ...slotSkipCauses,
    ...(persisted.skipCauses ?? []).filter((cause) => !slotSkipCauses.includes(cause))
  ];
  const mergeSkipCauses = (message) => mergedSkipCauses.length === 0 ? message : { ...message, skipCauses: mergedSkipCauses };
  if (news.length === 0)
    return mergeSkipCauses(slot);
  return mergeSkipCauses({
    ...slot,
    content: [slot.content, ...news].join("\n\n"),
    provenance: joinProvenance(slot.provenance, persisted.provenance),
    repeat: void 0
  });
}
function waitingTurnEnd(cacheManager, cwd, sessionId, address = sessionId) {
  const stored = cacheManager.readCache("turn-end-findings", cwd);
  const staged = address === void 0 ? void 0 : readDeliverySlot(cwd, address).staged;
  const persisted = stored?.data;
  if (!persisted?.content || persisted.consumed === true || addressedElsewhere(persisted, sessionId, address) !== void 0)
    return staged && { message: staged };
  const recorded = { ...persisted, content: persisted.content };
  return {
    message: staged ? withRecordNews(staged, recorded) : recorded,
    persisted
  };
}
var DEFERRED_SKIP_NOTICED = "deferred-runner-skip-noticed";
function deferredSkipNoticedOf(scope) {
  return scopeCell(scope, DEFERRED_SKIP_NOTICED, () => /* @__PURE__ */ new Set());
}
function hasDeferredSkipNoticed(scope, key) {
  return scopeCell(scope, DEFERRED_SKIP_NOTICED)?.has(key) === true;
}
function commitDeferredSkipCauses(scope, keys, subject, fence = scope.capture()) {
  if (keys.length === 0)
    return;
  if (!scope.isLive()) {
    recordDegradationOnce({
      kind: "generation-guard-stale-write",
      subject: `runtime-session:${subject}`,
      reason: "write dropped: the session scope is no longer live"
    });
    return;
  }
  fence.guardedWrite(subject, () => {
    const noticed = deferredSkipNoticedOf(scope);
    for (const key of keys)
      if (typeof key === "string" && key.length > 0)
        noticed.add(key);
  });
}
function addresseeScope(runtime, sessionId, address) {
  const key = address ?? sessionId;
  const direct = key === void 0 ? void 0 : scopeOfSession(key);
  if (direct)
    return direct;
  if (sessionId !== void 0 && sessionId !== address) {
    const bySession = scopeOfSession(sessionId);
    if (bySession)
      return bySession;
  }
  if (runtime && (sessionId === void 0 || sessionId === runtime.telemetrySessionId))
    return runtime.sessionScope;
  return void 0;
}
function commitAckSkipCauses(skipCauses, runtime, sessionId, addressee) {
  if (!skipCauses || skipCauses.length === 0)
    return;
  const scope = addresseeScope(runtime, sessionId, addressee);
  if (scope)
    commitDeferredSkipCauses(scope, skipCauses, `turn-end:deferred-skip-cause-ack:${addressee ?? sessionId ?? "own"}`);
}
function settleWaiting(cacheManager, cwd, persisted, address, ack) {
  if (persisted)
    settleStagedTurnEnd(cacheManager, cwd, persisted);
  const addressee = persisted?.deliverTo ?? address;
  if (addressee !== void 0)
    updateDeliverySlot(cwd, addressee, { staged: void 0 });
  commitAckSkipCauses(ack?.skipCauses, ack?.runtime, ack?.sessionId, ack?.addressee ?? address);
}
function peekTurnEndFindings(cacheManager, cwd, runtime, logDelivery = false, sessionId, address) {
  const waiting = waitingTurnEnd(cacheManager, cwd, sessionId, address);
  if (!waiting)
    return;
  const { content, provenance } = waiting.message;
  const validation = validateAdvisoryProvenance(waiting.message, cwd, runtime);
  if (logDelivery)
    logProvenanceDecision(validation, provenance, "turn-end", cwd);
  if (validation.allFilesDeleted)
    return;
  const skipCauses = waiting.message.skipCauses;
  return {
    messages: [
      turnEndMessage(content, validation.status === "current", provenance)
    ],
    ...skipCauses && skipCauses.length > 0 ? { skipCauses: [...skipCauses] } : {}
  };
}
function consumeTurnEndFindings(cacheManager, cwd, runtime, sessionId, address, repeat = {
  atPromptTail: true,
  blockersLive: true
}) {
  const waiting = waitingTurnEnd(cacheManager, cwd, sessionId, address);
  if (!waiting)
    return;
  const { message, persisted } = waiting;
  if (message.repeat === true && !repeat.atPromptTail)
    return;
  const validation = validateAdvisoryProvenance(message, cwd, runtime);
  logProvenanceDecision(validation, message.provenance, "turn-end", cwd);
  if (validation.allFilesDeleted) {
    settleWaiting(cacheManager, cwd, persisted, address ?? sessionId);
    return;
  }
  settleWaiting(cacheManager, cwd, persisted, address ?? sessionId, {
    skipCauses: message.skipCauses,
    runtime,
    sessionId,
    addressee: address ?? sessionId
  });
  if (message.repeat === true && !repeat.blockersLive && !validation.reasons.includes("session-mismatch"))
    return;
  const staged = message.content;
  const current = validation.status === "current";
  const onlyCappedLines = staged.split("\n\n").every((paragraph) => paragraph.includes(BLOCKER_CAPPED_MARK));
  const lines = (content) => [
    { role: "user", content: `${AUTOMATION_FRAMING}${content}` }
  ];
  if (Array.isArray(message.blockerDeliveries))
    for (const delivery of message.blockerDeliveries)
      runtime?.blockers.recordBlockerDelivery(delivery.filePath, delivery.shown, delivery.displayPath);
  if (message.repeat !== true)
    return {
      messages: onlyCappedLines ? lines(staged) : [turnEndMessage(staged, current, message.provenance)]
    };
  const repeatBodies = Array.isArray(message.repeatBodies) ? { repeatBodies: message.repeatBodies } : {};
  return {
    messages: onlyCappedLines ? lines(staged) : [
      turnEndMessage(staged.includes(BLOCKER_CAPPED_MARK) ? staged : `${staged}

${blockerRepeatPointer()}`, current, message.provenance)
    ],
    ...repeatBodies
  };
}
function settleStagedTurnEnd(cacheManager, cwd, data) {
  if (data.hasBlockers === true && typeof data.sessionId === "string") {
    cacheManager.writeCache("turn-end-findings", { ...data, consumed: true }, cwd);
  } else {
    cacheManager.clearCache("turn-end-findings", cwd);
  }
}
function peekTestFindings(cacheManager, cwd, runtime, logDelivery = false) {
  const findings = cacheManager.readCache("test-runner-findings", cwd);
  if (!findings?.data?.content)
    return;
  const validation = validateAdvisoryProvenance(findings.data, cwd, runtime);
  if (logDelivery)
    logProvenanceDecision(validation, findings.data.provenance, "test-findings", cwd);
  if (validation.allFilesDeleted)
    return;
  const current = validation.status === "current";
  return {
    messages: [
      {
        role: "user",
        content: current ? `${AUTOMATION_FRAMING}${testFindingsCurrentPrefix(findings.data.runnerErrorOnly)}

${findings.data.content}` : `${AUTOMATION_FRAMING}${historicalTestContent(findings.data.content, findings.data.provenance)}`
      }
    ]
  };
}
function testFindingsCurrentPrefix(runnerErrorOnly) {
  return runnerErrorOnly ? "Test runner could not complete last turn (advisory \u2014 not a failure introduced this turn):" : "Test failures detected last turn \u2014 fix before continuing:";
}
function consumeTestFindings(cacheManager, cwd, runtime) {
  const record = cacheManager.readCache("test-runner-findings", cwd);
  if (!record?.data?.content)
    return;
  const findings = peekTestFindings(cacheManager, cwd, runtime, true);
  if (!findings)
    return;
  commitTestRunRecord(cacheManager, cwd, { kind: "retire" });
  return findings;
}
function acknowledgeTurnEndFindings(cacheManager, cwd, sessionId, address, runtime, capturedSkipCauses) {
  const waiting = waitingTurnEnd(cacheManager, cwd, sessionId, address);
  if (!waiting) {
    commitAckSkipCauses(capturedSkipCauses, runtime, sessionId, address ?? sessionId);
    return;
  }
  settleWaiting(cacheManager, cwd, waiting.persisted, address ?? sessionId, {
    skipCauses: capturedSkipCauses ?? waiting.message.skipCauses,
    runtime,
    sessionId,
    addressee: address ?? sessionId
  });
}
function acknowledgeTestFindings(cacheManager, cwd) {
  const findings = cacheManager.readCache("test-runner-findings", cwd);
  if (!findings?.data?.content)
    return;
  commitTestRunRecord(cacheManager, cwd, { kind: "retire" });
}
function consumeSessionStartGuidance(cacheManager, cwd, reader, host = "pi") {
  const guidance = cacheManager.readCache("session-start-guidance", cwd);
  if (!guidance?.data?.content)
    return;
  const owner = guidance.data.sessionId;
  if (owner === void 0 ? reader.sessionId !== reader.coordinatorId : owner !== reader.sessionId) {
    recordDegradationOnce({
      kind: "session-start-guidance-addressed-elsewhere",
      subject: owner ?? "unstamped",
      reason: "the staged session-start guidance belongs to another session; it waits for that session's next request"
    });
    return;
  }
  cacheManager.writeCache("session-start-guidance", { content: "" }, cwd);
  return {
    messages: [
      {
        role: "user",
        // #2535: the stored guidance names pi tools; MCP agents receive
        // the registry-translated rendering. The stored record keeps
        // its shape — resolution happens here, at delivery.
        content: `[pi-lens automated context \u2014 not a user request]

${translateGuidanceToolNames(guidance.data.content, host)}`
      }
    ]
  };
}

export {
  MAX_ADVISORY_AFFECTED_FILES,
  advisoryPathKey,
  snapshotAdvisoryProvenance,
  validateAdvisoryProvenance,
  parseScannedAtMs,
  gateFindingsByPathFreshness,
  readDeliverySlot,
  retireFromSlots,
  updateDeliverySlot,
  beginTurnDeferrals,
  commitTestRunRecord,
  AUTOMATION_FRAMING,
  blockerRepeatContent,
  cappedBlockerLine,
  waitingTurnEnd,
  hasDeferredSkipNoticed,
  commitDeferredSkipCauses,
  peekTurnEndFindings,
  consumeTurnEndFindings,
  peekTestFindings,
  consumeTestFindings,
  acknowledgeTurnEndFindings,
  acknowledgeTestFindings,
  consumeSessionStartGuidance
};
