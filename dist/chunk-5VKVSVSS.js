import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  acquireBoundedPidFileLock,
  acquireQuarantinePidFileLock,
  writeFileAtomic,
  writeFileAtomicAsync
} from "./chunk-UNUAVBPM.js";
import {
  faultDetail,
  readOwnJson,
  recordOwnJsonFault
} from "./chunk-OMBBGZSX.js";

// dist/clients/durable-store.js
import fsp from "node:fs/promises";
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
function recordDurableStoreFault(storePath, fault, cause) {
  recordOwnJsonFault(storePath, fault, cause, STORE_FAULT_CONSEQUENCE);
}
function loadStoreSync(storePath, shape) {
  const read = readOwnJson(storePath, shape.validate, STORE_FAULT_CONSEQUENCE);
  if (read.kind === "ok")
    return read.value;
  if (read.kind === "missing")
    return shape.empty();
  throw new DurableStoreUnreadableError(storePath, read.kind, read.cause);
}
function readDurableStore(storePath, shape, onFault) {
  try {
    return loadStoreSync(storePath, shape);
  } catch (err) {
    if (err instanceof DurableStoreUnreadableError) {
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
  const release = options.onContention === "skip-log" ? acquireBoundedPidFileLock(`${options.path}.lock`, {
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
  if (!release)
    return void 0;
  let committed;
  try {
    const current = loadStoreSync(options.path, options.shape);
    committed = options.merge(current);
    writeFileAtomic(options.path, options.serialize(committed), {
      bestEffort: false
    });
    options.afterWriteLocked?.(committed);
  } finally {
    release();
  }
  return committed;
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
  const release = options.onContention === "skip-log" ? await acquireQuarantinePidFileLock(`${options.path}.lock`, {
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
  if (!release)
    return void 0;
  try {
    const current = options.deserialize(await readLockedAsync(options.path));
    const committed = options.merge(current);
    await writeFileAtomicAsync(options.path, options.serialize(committed), {
      bestEffort: false
    });
    await options.afterWriteLocked?.(committed);
    return committed;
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
