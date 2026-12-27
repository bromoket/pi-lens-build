import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  acquireBoundedPidFileLock,
  acquireQuarantinePidFileLock,
  writeFileAtomic,
  writeFileAtomicAsync
} from "./chunk-MSTUA23N.js";
import {
  faultDetail,
  parseOwnJsonText,
  readOwnJsonUnrecorded,
  recordOwnJsonFault
} from "./chunk-VSDBQ5L4.js";

// dist/clients/durable-store.js
import * as fs from "node:fs";
import fsp from "node:fs/promises";
var DURABLE_STORE_SKIP = /* @__PURE__ */ Symbol("pi-lens.durable-store.skip-write");
var DURABLE_STORE_DELETE = /* @__PURE__ */ Symbol("pi-lens.durable-store.delete");
var DurableStoreUnreadableError = class extends Error {
  storePath;
  fault;
  constructor(storePath, fault, cause) {
    const what = fault === "unreadable" ? "unreadable" : "not valid store content";
    super(`${storePath} is ${what} (${faultDetail(cause)}). It was left unchanged, and what it holds is not applied while it stays this way. Repair it (fix the JSON or its permissions) or move it aside to start a fresh store.`, { cause });
    this.name = "DurableStoreUnreadableError";
    this.storePath = storePath;
    this.fault = fault;
  }
};
var STORE_FAULT_CONSEQUENCE = "what this store holds is not applied, and a commit refuses to overwrite it";
function recordDurableStoreFault(storePath, fault, cause, outcome = "refused") {
  recordOwnJsonFault(storePath, fault, cause, STORE_FAULT_CONSEQUENCE, outcome);
}
var RECOVERED_REPAIRED_CONSEQUENCE = "recovered and replaced with a valid store during this commit";
var RECOVERY_NOT_PUBLISHED_CONSEQUENCE = "recovery was considered, but this commit published no repair and left the damaged file unchanged";
function lookupFaultConsequence(shape, fault) {
  return shape.recoverFaults?.includes(fault) ? "what this store holds is not applied; a later commit may replace this certified fault" : STORE_FAULT_CONSEQUENCE;
}
function recordRecoveryOutcome(storePath, recovered, outcome) {
  recordOwnJsonFault(storePath, recovered.fault, recovered.cause, outcome === "repaired" ? RECOVERED_REPAIRED_CONSEQUENCE : RECOVERY_NOT_PUBLISHED_CONSEQUENCE, outcome);
}
function loadStoreSync(storePath, shape) {
  const read = readOwnJsonUnrecorded(storePath, shape.validate);
  if (read.kind === "ok")
    return { value: read.value, sourceText: read.sourceText };
  if (read.kind === "missing")
    return { value: shape.empty() };
  throw new DurableStoreUnreadableError(storePath, read.kind, read.cause);
}
function readDurableStore(storePath, shape, onFault) {
  try {
    return loadStoreSync(storePath, shape).value;
  } catch (err) {
    if (err instanceof DurableStoreUnreadableError) {
      recordOwnJsonFault(storePath, err.fault, err.cause, lookupFaultConsequence(shape, err.fault), "refused");
      onFault?.(err);
      return shape.empty();
    }
    throw err;
  }
}
function jsonObjectStore(recordFields) {
  return {
    validate: (parsed) => {
      if (!isPlainObject(parsed)) {
        throw new TypeError("store root is not an object");
      }
      for (const field of recordFields) {
        if (parsed[field] !== void 0 && !isPlainObject(parsed[field])) {
          throw new TypeError(`store field ${field} is not an object`);
        }
      }
      return parsed;
    },
    empty: () => ({})
  };
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function commitDurableStore(options) {
  let release;
  try {
    release = options.onContention === "skip-log" ? acquireBoundedPidFileLock(`${options.path}.lock`, {
      waitMs: options.waitMs,
      retryMs: options.retryMs,
      timeoutMessage: options.timeoutMessage,
      onContention: "skip-log",
      logContention: options.logContention
    }) : acquireBoundedPidFileLock(`${options.path}.lock`, {
      waitMs: options.waitMs,
      retryMs: options.retryMs,
      timeoutMessage: options.timeoutMessage,
      onContention: "throw"
    });
  } catch (error) {
    if (error instanceof Error && error.message === options.timeoutMessage)
      return { kind: "contention", deferred: false, error };
    return { kind: "failed", phase: "lock", error, dataPublished: false };
  }
  if (!release)
    return { kind: "contention", deferred: true, error: void 0 };
  try {
    let current;
    let lockedText;
    let recovered;
    try {
      try {
        const loaded = loadStoreSync(options.path, options.shape);
        current = loaded.value;
        lockedText = loaded.sourceText;
      } catch (err) {
        if (err instanceof DurableStoreUnreadableError && options.shape.recoverFaults?.includes(err.fault)) {
          recovered = { fault: err.fault, cause: err.cause };
          current = options.shape.empty();
        } else if (err instanceof DurableStoreUnreadableError) {
          recordOwnJsonFault(options.path, err.fault, err.cause, lookupFaultConsequence(options.shape, err.fault), "refused");
          return { kind: "refused", error: err };
        } else
          throw err;
      }
    } catch (error) {
      if (recovered)
        recordRecoveryOutcome(options.path, recovered, "repair-not-published");
      return { kind: "failed", phase: "read", error, dataPublished: false };
    }
    let merged;
    try {
      merged = options.merge(current);
    } catch (error) {
      if (recovered)
        recordRecoveryOutcome(options.path, recovered, "repair-not-published");
      return { kind: "failed", phase: "merge", error, dataPublished: false };
    }
    if (merged === DURABLE_STORE_SKIP) {
      if (recovered)
        recordRecoveryOutcome(options.path, recovered, "repair-not-published");
      return {
        kind: "skipped",
        current: lockedText === void 0 ? options.shape.empty() : parseOwnJsonText(lockedText, options.shape.validate)
      };
    }
    if (merged === DURABLE_STORE_DELETE) {
      try {
        fs.rmSync(options.path, { force: true });
      } catch (error) {
        if (recovered)
          recordRecoveryOutcome(options.path, recovered, "repair-not-published");
        return { kind: "failed", phase: "delete", error, dataPublished: false };
      }
      if (recovered)
        recordRecoveryOutcome(options.path, recovered, "repaired");
      return { kind: "deleted" };
    }
    let serialized;
    try {
      serialized = options.serialize(merged);
    } catch (error) {
      if (recovered)
        recordRecoveryOutcome(options.path, recovered, "repair-not-published");
      return {
        kind: "failed",
        phase: "serialize",
        error,
        dataPublished: false
      };
    }
    try {
      writeFileAtomic(options.path, serialized, { bestEffort: false });
    } catch (error) {
      if (recovered)
        recordRecoveryOutcome(options.path, recovered, "repair-not-published");
      return { kind: "failed", phase: "write", error, dataPublished: false };
    }
    if (recovered)
      recordRecoveryOutcome(options.path, recovered, "repaired");
    try {
      options.afterWriteLocked?.(merged);
    } catch (error) {
      return {
        kind: "hook-failed",
        error,
        value: merged,
        dataPublished: true
      };
    }
    return { kind: "written", value: merged };
  } finally {
    release();
  }
}
async function readLockedAsync(path) {
  try {
    return await fsp.readFile(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT")
      return void 0;
    throw error;
  }
}
async function commitDurableStoreAsync(options) {
  let release;
  try {
    release = options.onContention === "skip-log" ? await acquireQuarantinePidFileLock(`${options.path}.lock`, {
      waitMs: options.waitMs,
      retryMs: options.retryMs,
      staleMs: options.staleMs,
      timeoutMessage: options.timeoutMessage,
      onContention: "skip-log",
      logContention: options.logContention
    }) : await acquireQuarantinePidFileLock(`${options.path}.lock`, {
      waitMs: options.waitMs,
      retryMs: options.retryMs,
      staleMs: options.staleMs,
      timeoutMessage: options.timeoutMessage,
      onContention: "throw"
    });
  } catch (error) {
    if (error instanceof Error && error.message === options.timeoutMessage)
      return { kind: "contention", deferred: false, error };
    return { kind: "failed", phase: "lock", error, dataPublished: false };
  }
  if (!release)
    return { kind: "contention", deferred: true, error: void 0 };
  try {
    let current;
    let lockedText;
    try {
      lockedText = await readLockedAsync(options.path);
      current = options.deserialize(lockedText);
    } catch (error) {
      return { kind: "refused", error };
    }
    let merged;
    try {
      merged = options.merge(current);
    } catch (error) {
      return { kind: "failed", phase: "merge", error, dataPublished: false };
    }
    if (merged === DURABLE_STORE_SKIP)
      return { kind: "skipped", current: options.deserialize(lockedText) };
    if (merged === DURABLE_STORE_DELETE) {
      try {
        await fsp.rm(options.path, { force: true });
      } catch (error) {
        return { kind: "failed", phase: "delete", error, dataPublished: false };
      }
      return { kind: "deleted" };
    }
    let serialized;
    try {
      serialized = options.serialize(merged);
    } catch (error) {
      return {
        kind: "failed",
        phase: "serialize",
        error,
        dataPublished: false
      };
    }
    try {
      await writeFileAtomicAsync(options.path, serialized, {
        bestEffort: false
      });
    } catch (error) {
      return { kind: "failed", phase: "write", error, dataPublished: false };
    }
    try {
      await options.afterWriteLocked?.(merged);
    } catch (error) {
      return {
        kind: "hook-failed",
        error,
        value: merged,
        dataPublished: true
      };
    }
    return { kind: "written", value: merged };
  } finally {
    await release();
  }
}

export {
  DurableStoreUnreadableError,
  recordDurableStoreFault,
  readDurableStore,
  jsonObjectStore,
  commitDurableStore,
  commitDurableStoreAsync
};
