import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  incrementDegradationCount,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  getProcessSingleton,
  logLatency
} from "./chunk-7ZI5XSNC.js";
import {
  normalizeMapKey
} from "./chunk-5LTTHVGG.js";

// dist/clients/disk-changes.js
var DISK_CHANGE_ORIGINS = [
  "out-of-band",
  "bash-recovery",
  "head-move",
  "settled-sweep",
  "drift-heartbeat",
  "agent-delete"
];
var DISK_CHANGE_MAX_RECORDED_PATHS = 64;
var REGISTRY_FAMILY = "disk-changes.subscribers";
var REGISTRY_VERSION = 1;
function subscribers() {
  return getProcessSingleton(REGISTRY_FAMILY, REGISTRY_VERSION, () => /* @__PURE__ */ new Map());
}
function subscribeDiskChange(id, handler, origins = DISK_CHANGE_ORIGINS) {
  subscribers().set(id, { id, handler, origins });
  return () => {
    if (subscribers().get(id)?.handler === handler)
      subscribers().delete(id);
  };
}
function publishFailure(cause) {
  return cause instanceof Error ? cause.message : String(cause);
}
async function publishDiskChange(input, runtime, onAppendError) {
  const at = input.at ?? Date.now();
  const root = normalizeMapKey(input.root);
  const { recorded, truncated } = input.paths === "unknown" ? { recorded: [], truncated: false } : recordedPopulation(input.paths);
  const { seq, fileSeqs } = allocateSequence(recorded, input, runtime, appendFailureHandler(root, onAppendError));
  if (truncated) {
    recordDegradationOnce({
      kind: "disk-change-paths-truncated",
      subject: root,
      reason: `one publish carried more than ${DISK_CHANGE_MAX_RECORDED_PATHS} paths; the first ${DISK_CHANGE_MAX_RECORDED_PATHS} are named and the rest are reported as unenumerable${seq === 0 ? " (this publish allocated no sequence: it ran with no runtime)" : ""}`
    });
  }
  const unknown = input.paths === "unknown" || truncated;
  const change = {
    seq,
    fileSeqs,
    root,
    origin: input.origin,
    sources: input.sources ?? [input.origin],
    kind: input.kind ?? "inferred",
    paths: unknown ? "unknown" : recorded,
    ...input.pathChanges ? { pathChanges: input.pathChanges } : {},
    ...input.after ? { after: input.after } : {},
    at,
    sessionScopeId: runtime?.sessionGeneration ?? 0
  };
  const started = Date.now();
  const { results, failed } = await fanOut(change);
  logLatency({
    type: "phase",
    phase: "disk_change_published",
    filePath: root,
    durationMs: Date.now() - started,
    result: `${input.origin}:${recorded.length}`,
    metadata: {
      origin: input.origin,
      sources: change.sources.join(","),
      kind: change.kind,
      recorded: recorded.length,
      unknown: unknown ? 1 : 0,
      truncated: truncated ? 1 : 0,
      seq,
      subscribers: [...subscribers().keys()].join(",").slice(0, 200)
    }
  });
  return { change, results, failedSubscribers: failed };
}
async function publishDiskChangeChunked(input, runtime, onAppendError, onChunk) {
  if (input.paths === "unknown")
    return [await publishDiskChange(input, runtime, onAppendError)];
  const chunkSize = DISK_CHANGE_MAX_RECORDED_PATHS;
  const chunks = Math.max(1, Math.ceil(input.paths.length / chunkSize));
  const published = [];
  for (let index = 0; index < chunks; index += 1) {
    const one = await publishDiskChange({
      ...input,
      paths: input.paths.slice(index * chunkSize, (index + 1) * chunkSize)
    }, runtime, onAppendError);
    published.push(one);
    await onChunk?.(one, { index, total: chunks });
  }
  return published;
}
function recordedPopulation(paths) {
  const named = /* @__PURE__ */ new Set();
  const raw = [];
  let truncated = false;
  for (const filePath of paths) {
    if (named.has(filePath))
      continue;
    if (raw.length === DISK_CHANGE_MAX_RECORDED_PATHS) {
      truncated = true;
      break;
    }
    named.add(filePath);
    raw.push(filePath);
  }
  const seen = /* @__PURE__ */ new Set();
  const recorded = [];
  for (const filePath of raw) {
    const key = normalizeMapKey(filePath);
    if (seen.has(key))
      continue;
    seen.add(key);
    recorded.push(key);
  }
  return { recorded, truncated };
}
function appendFailureHandler(root, onAppendError) {
  return (err) => {
    incrementDegradationCount({
      kind: "disk-change-append-failed",
      subject: root,
      reason: `the change log did not record this publish: ${publishFailure(err)}`
    });
    onAppendError?.(err);
  };
}
function allocateSequence(recorded, input, runtime, onAppendError) {
  if (recorded.length === 0)
    return { seq: 0, fileSeqs: /* @__PURE__ */ new Map() };
  const allocated = runtime?.recordProjectMutations?.({
    paths: recorded,
    source: "external",
    cwd: input.root,
    onAppendError
  });
  return {
    seq: allocated?.projectSeq ?? 0,
    fileSeqs: allocated?.fileSeqs ?? /* @__PURE__ */ new Map()
  };
}
async function fanOut(change) {
  const results = /* @__PURE__ */ new Map();
  const failed = /* @__PURE__ */ new Set();
  const registered = Array.from(subscribers().values());
  for (const subscriber of registered) {
    if (subscriber.origins && !subscriber.origins.includes(change.origin))
      continue;
    try {
      results.set(subscriber.id, await subscriber.handler(change));
    } catch (cause) {
      failed.add(subscriber.id);
      recordDegradationOnce({
        kind: "disk-change-subscriber-failed",
        subject: `${subscriber.id}:${change.root}`,
        reason: `subscriber threw: ${publishFailure(cause)}`
      });
    }
  }
  return { results, failed };
}

export {
  DISK_CHANGE_ORIGINS,
  DISK_CHANGE_MAX_RECORDED_PATHS,
  subscribeDiskChange,
  publishDiskChange,
  publishDiskChangeChunked
};
