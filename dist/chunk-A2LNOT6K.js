import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  createGenerationSource
} from "./chunk-BIK3TNA2.js";
import {
  incrementDegradationCount
} from "./chunk-TJNJ5ABG.js";
import {
  getProcessSingleton,
  logLatency,
  nextModuleEvaluationOrdinal
} from "./chunk-AW2PPE2O.js";

// dist/clients/eval-timestamp.js
import { performance } from "node:perf_hooks";
var PI_LENS_EVAL_STARTED_MS = performance.now();

// dist/clients/startup-timing.js
var PI_LENS_LOADED_FROM = import.meta.url.endsWith(".js") ? "dist" : "source";
var PI_LENS_EVALUATION_ORDINAL = nextModuleEvaluationOrdinal();
var PI_LENS_HOST_BOOT_MS = Math.round(PI_LENS_EVAL_STARTED_MS);

// dist/clients/session-lifecycle.js
var SESSION_LIFECYCLE_FAMILY = "session-lifecycle.primary-registration";
var SESSION_LIFECYCLE_VERSION = 1;
function state() {
  return getProcessSingleton(SESSION_LIFECYCLE_FAMILY, SESSION_LIFECYCLE_VERSION, () => ({
    activeCtx: void 0,
    activeSessionId: void 0,
    activeRoot: void 0,
    secondarySessionCount: 0
  }));
}
var SUCCESSOR_HANDOFF_TTL_MS = 24 * 60 * 60 * 1e3;
function getActiveSessionId() {
  return state().activeSessionId;
}
function probeCtxActive(ctx) {
  try {
    const candidate = ctx;
    if (candidate === null || candidate === void 0 || typeof candidate.isIdle !== "function") {
      return void 0;
    }
    candidate.isIdle();
    return true;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("stale after session replacement")) {
      return false;
    }
    return void 0;
  }
}

// dist/clients/session-scope.js
var REGISTRY_FAMILY = "session-scope.registry";
var REGISTRY_VERSION = 1;
function carriedCounter(cell, field) {
  const value = cell?.[field];
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : 0;
}
function registry() {
  let seed = { nextTicket: 0, orderTurn: 0 };
  return getProcessSingleton(REGISTRY_FAMILY, REGISTRY_VERSION, () => seed, (previous) => {
    seed = {
      nextTicket: carriedCounter(previous, "nextTicket"),
      orderTurn: carriedCounter(previous, "orderTurn")
    };
  });
}
var CAPTURED_SCOPE = /* @__PURE__ */ Symbol.for("pi-lens.session-scope.captured.v1");
var Scope = class {
  scopeId;
  role;
  parentScopeId;
  coordinatorId;
  retiredReason;
  /** The scope's store cells, by key (#3612); see {@link scopeCell}. */
  cells = /* @__PURE__ */ new Map();
  /** The lookup keys {@link bindSessionId} bound to this scope. */
  boundKeys = /* @__PURE__ */ new Set();
  // The stale-write record keeps its `runtime-session:<subject>` subject.
  life = createGenerationSource("runtime-session");
  branch = createGenerationSource("session-branch");
  constructor(args) {
    this.scopeId = drawTicket();
    this.role = args.role;
    this.parentScopeId = args.parentScopeId;
    this.coordinatorId = args.coordinatorId;
  }
  branchEpoch() {
    return this.branch.current();
  }
  isLive() {
    return this.retiredReason === void 0;
  }
  retiredBy() {
    return this.retiredReason;
  }
  /** The first reason wins. */
  retire(reason) {
    if (this.retiredReason !== void 0)
      return;
    this.retiredReason = reason ?? "shutdown";
    this.life.bump();
    unbindScope(this);
    forgetLiveScope(this);
  }
  moveBranch() {
    this.branch.bump();
  }
  capture() {
    const life = this.life.capture();
    const branch = this.branch.capture();
    return {
      generation: this.scopeId,
      scopeId: this.scopeId,
      branchEpoch: branch.generation,
      isCurrent: (level = "session") => life.isCurrent() && (level === "session" || branch.isCurrent()),
      guardedWrite: (subject, write) => life.guardedWrite(subject, write),
      [CAPTURED_SCOPE]: { scope: this, branch }
    };
  }
};
function drawTicket() {
  const state2 = registry();
  state2.nextTicket += 1;
  return state2.nextTicket;
}
function beginScope(args) {
  return new Scope(args);
}
function retireScope(scope, reason) {
  const wasLive = scope.isLive();
  scope.retire(reason);
  if (wasLive && reason === "superseded")
    logScopeTransition(scope, { transition: "end", reason });
}
function moveBranch(scope) {
  scope.moveBranch();
}
function nextOrderTurn() {
  const state2 = registry();
  state2.orderTurn += 1;
  return state2.orderTurn;
}
function logScopeTransition(scope, args) {
  logLatency({
    type: "phase",
    phase: "session_scope_transition",
    filePath: args.cwd ?? "<pi-lens>",
    durationMs: 0,
    metadata: {
      transition: args.transition,
      reason: args.reason,
      scopeId: scope.scopeId,
      parentScopeId: scope.parentScopeId,
      role: scope.role,
      branchEpoch: scope.branchEpoch(),
      sessionId: args.sessionId,
      evaluationOrdinal: PI_LENS_EVALUATION_ORDINAL,
      coordinatorId: scope.coordinatorId,
      handoffSource: args.handoffSource,
      ...args.detail
    }
  });
}
function recordDroppedRead(handle, site, writeBranchEpoch) {
  const captured = handle[CAPTURED_SCOPE];
  if (!captured?.branch.isCurrent())
    return;
  if (writeBranchEpoch !== handle.branchEpoch)
    return;
  const reason = captured.scope.retiredBy();
  incrementDegradationCount({
    kind: "session-scope-read-dropped",
    subject: `${reason}:${site}`,
    reason: `a ${site} read-guard write of scope ${captured.scope.scopeId} was dropped after the scope retired (${reason}); its entry is still on its conversation's branch`
  });
}
var SESSION_INDEX_FAMILY = "session-scope.session-index";
var SESSION_INDEX_VERSION = 1;
function sessionIndex() {
  return getProcessSingleton(SESSION_INDEX_FAMILY, SESSION_INDEX_VERSION, () => ({ byKey: /* @__PURE__ */ new Map() }));
}
function unbindScope(scope) {
  const own = scope;
  const { byKey } = sessionIndex();
  for (const key of own.boundKeys)
    if (byKey.get(key) === own)
      byKey.delete(key);
  own.boundKeys.clear();
}
function scopeOfSession(key) {
  return sessionIndex().byKey.get(key);
}
var LIVE_SCOPES_FAMILY = "session-scope.live-registry";
var LIVE_SCOPES_VERSION = 1;
function liveScopeRegistry() {
  return getProcessSingleton(LIVE_SCOPES_FAMILY, LIVE_SCOPES_VERSION, () => ({ refs: /* @__PURE__ */ new Set() }));
}
function pruneLiveScopes(registry2, drop) {
  for (const ref of registry2.refs) {
    const scope = ref.deref();
    if (!scope || scope === drop || !scope.isLive())
      registry2.refs.delete(ref);
  }
}
function forgetLiveScope(scope) {
  pruneLiveScopes(liveScopeRegistry(), scope);
}
function scopeOfLineage(handle) {
  return handle[CAPTURED_SCOPE]?.scope;
}
function sessionCell(key, cellKey, init) {
  const scope = scopeOfSession(key);
  if (scope)
    return scopeCell(scope, cellKey, init);
  if (init)
    incrementDegradationCount({
      kind: "session-scope-lookup-missed",
      subject: cellKey,
      reason: `a ${cellKey} write named a session with no live scope, so it was dropped instead of held with no owner to retire it`
    });
  return void 0;
}
var sessionStores = /* @__PURE__ */ new Map();
function defineSessionStore(spec) {
  if (sessionStores.has(spec.name))
    throw new Error(`session store ${spec.name} is declared twice`);
  sessionStores.set(spec.name, spec);
  return spec;
}
function scopeCell(scope, key, init, replace = false) {
  const cells = scope.cells;
  if (init && (replace || !cells.has(key)))
    cells.set(key, init());
  return cells.get(key);
}

export {
  getActiveSessionId,
  probeCtxActive,
  beginScope,
  retireScope,
  moveBranch,
  nextOrderTurn,
  logScopeTransition,
  recordDroppedRead,
  scopeOfSession,
  scopeOfLineage,
  sessionCell,
  defineSessionStore,
  scopeCell
};
