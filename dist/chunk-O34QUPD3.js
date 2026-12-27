import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  DISK_CHANGE_ORIGINS,
  subscribeDiskChange
} from "./chunk-AQDSV4LS.js";
import {
  noteWorkspaceDependenciesChanged,
  noteWorkspaceFilesChangedOnDisk
} from "./chunk-WDFOTZ7B.js";
import {
  peekOwnedLspService
} from "./chunk-2OAMWEST.js";
import {
  hashContentBytes
} from "./chunk-CIA7X2PZ.js";
import {
  HOOK_WALL_BUDGET_MS
} from "./chunk-SQ6P77JE.js";
import {
  recordDegradationOnce
} from "./chunk-DS242SNK.js";

// dist/clients/disk-change-subscribers.js
import * as nodeFs from "node:fs";
var WATCHED_FILE_TYPE = {
  created: 1,
  changed: 2,
  deleted: 3
};
function diagnosticsCacheSubscriber(change) {
  if (change.sources.includes("install") || change.paths === "unknown")
    noteWorkspaceDependenciesChanged(change.at);
  if (change.paths === "unknown")
    return;
  if (change.paths.length === 0)
    return;
  if (change.origin === "agent-delete") {
    noteWorkspaceFilesChangedOnDisk(change.root, [change.root], change.at);
    return;
  }
  noteWorkspaceFilesChangedOnDisk(change.root, change.paths, change.at, change.origin === "drift-heartbeat" ? "holders" : void 0);
}
var BASH_WRITE_SOURCE = "bash-write";
var BASH_RECOVERY_DRIFT_SOURCE = "recovered-drift";
var SAME_HEAD_DISCARD_SOURCE = "same-head-discard";
var HELD_PRIMARY_CAP = 64;
var HEAD_MOVE_RESYNC_MAX_PASSES = 16;
var NO_HELD_DOCUMENTS = {
  held: 0,
  targets: [],
  primary: 0,
  unheld: 0,
  failed: false,
  drained: true
};
var UNCHECKED_HELD_DOCUMENTS = {
  held: -1,
  targets: [],
  primary: 0,
  unheld: 0,
  failed: true,
  drained: false
};
async function sendToHeldPrimaries(root, candidates, drainMs) {
  const service = peekOwnedLspService();
  if (!service || candidates.length === 0)
    return { targets: [], primary: 0, failed: false, drained: true };
  const held = new Set(service.getOpenDocumentPaths(root));
  const targets = (await Promise.all(candidates.map(async (filePath) => {
    if (!held.has(filePath))
      return void 0;
    const sent = service.getTrackedContent(filePath, root)?.hash;
    try {
      const disk = await nodeFs.promises.readFile(filePath, "utf8");
      return sent === hashContentBytes(Buffer.from(disk, "utf8")) ? void 0 : filePath;
    } catch {
      return filePath;
    }
  }))).filter((filePath) => filePath !== void 0);
  if (targets.length === 0)
    return { targets, primary: 0, failed: false, drained: true };
  try {
    const { sent, drained } = await service.resyncHeldPrimaries(targets.slice(0, HELD_PRIMARY_CAP), drainMs);
    return { targets, primary: sent, failed: false, drained };
  } catch {
    return { targets, primary: 0, failed: true, drained: false };
  }
}
function notifyUnheldPaths(service, change, held) {
  if (change.paths === "unknown")
    return 0;
  const unheld = change.paths.flatMap((filePath) => held.has(filePath) ? [] : [filePath]);
  if (unheld.length === 0)
    return 0;
  try {
    const events = unheld.map((filePath) => ({
      filePath,
      type: WATCHED_FILE_TYPE[nodeFs.statSync(filePath, { throwIfNoEntry: false }) === void 0 ? "deleted" : "changed"]
    }));
    service.notifyOutOfBandFileChanges(events);
    service.announceCreatedFiles(unheld);
    return events.length;
  } catch (cause) {
    recordDegradationOnce({
      kind: "disk-change-unheld-notify-failed",
      subject: change.root,
      reason: `the watched-files events for ${unheld.length} unheld path(s) were not delivered, so a closed module changed on disk may keep its old bytes in a live server: ${cause instanceof Error ? cause.message : String(cause)}`
    });
    return 0;
  }
}
async function resyncHeldDocuments(change, options) {
  const service = peekOwnedLspService();
  if (!service)
    return NO_HELD_DOCUMENTS;
  const held = new Set(service.getOpenDocumentPaths(change.root));
  const candidates = change.paths === "unknown" ? [...held] : change.paths.filter((filePath) => held.has(filePath));
  const unheld = notifyUnheldPaths(service, change, held);
  const { targets, primary, failed, drained } = await sendToHeldPrimaries(change.root, candidates, options.drainMs);
  const answer = {
    held: candidates.length,
    targets,
    primary,
    unheld,
    failed,
    drained
  };
  if (!options.drift || targets.length === 0 || failed)
    return answer;
  answer.drift = service.resyncGitChangedFiles(targets, {
    saved: true,
    ...options.maxPasses === void 0 ? {} : { maxPasses: options.maxPasses }
  });
  return answer;
}
function driftRecoveredFiles(change) {
  const service = peekOwnedLspService();
  if (!service)
    return NO_HELD_DOCUMENTS;
  const population = change.paths === "unknown" ? service.getOpenDocumentPaths(change.root) : change.paths;
  if (population.length === 0)
    return NO_HELD_DOCUMENTS;
  return {
    ...NO_HELD_DOCUMENTS,
    // #4535 F2: recovered bytes push as saves, as above.
    drift: service.resyncGitChangedFiles(population, { saved: true })
  };
}
async function outOfBandLsp(change) {
  const service = peekOwnedLspService();
  if (!service)
    return { restarted: 0 };
  let restarted = 0;
  if (change.sources.includes("install"))
    restarted = await service.restartPrimaryClientsUnder(change.root) ?? 0;
  const events = change.pathChanges ?? [];
  if (events.length === 0)
    return { restarted };
  service.notifyOutOfBandFileChanges(events.map((event) => ({
    filePath: event.filePath,
    type: WATCHED_FILE_TYPE[event.type]
  })));
  return { restarted };
}
async function deletedLsp(change) {
  peekOwnedLspService()?.sendDeletedFiles((change.pathChanges ?? []).map(({ filePath }) => filePath));
}
async function lspSubscriber(change) {
  switch (change.origin) {
    case "out-of-band":
      return outOfBandLsp(change);
    case "head-move":
      return resyncHeldDocuments(change, {
        drift: true,
        maxPasses: HEAD_MOVE_RESYNC_MAX_PASSES,
        drainMs: HOOK_WALL_BUDGET_MS.tool_result_read_only
      });
    case "bash-recovery":
      return change.sources.includes(BASH_RECOVERY_DRIFT_SOURCE) ? driftRecoveredFiles(change) : resyncHeldDocuments(change, {
        drift: false,
        drainMs: HOOK_WALL_BUDGET_MS.tool_result_edit
      });
    case "settled-sweep":
      return resyncHeldDocuments(change, {
        drift: true,
        drainMs: HOOK_WALL_BUDGET_MS.agent_settled
      });
    case "drift-heartbeat":
      return void 0;
    case "agent-delete":
      return deletedLsp(change);
  }
  const unreachable = change.origin;
  return unreachable;
}
var DIAGNOSTICS_CACHE_CONSUMER = "diagnostics-cache";
var LSP_CONSUMER = "lsp";
var LSP_ORIGINS = DISK_CHANGE_ORIGINS.flatMap((origin) => origin === "drift-heartbeat" ? [] : [origin]);
function readHeldDocumentsAnswer(results, root, failedSubscribers) {
  const answer = results.get(LSP_CONSUMER);
  if (answer !== void 0)
    return answer;
  if (failedSubscribers.has(LSP_CONSUMER))
    return UNCHECKED_HELD_DOCUMENTS;
  if (results.has(LSP_CONSUMER))
    return NO_HELD_DOCUMENTS;
  recordDegradationOnce({
    kind: "disk-change-lsp-consumer-missing",
    subject: root,
    reason: "a disk change was published but no LSP subscriber answered it, so no held document was checked for stale bytes"
  });
  return NO_HELD_DOCUMENTS;
}
var registered = false;
function ensureDiskChangeSubscribers() {
  if (registered)
    return;
  registered = true;
  subscribeDiskChange(DIAGNOSTICS_CACHE_CONSUMER, diagnosticsCacheSubscriber, DISK_CHANGE_ORIGINS);
  subscribeDiskChange(LSP_CONSUMER, lspSubscriber, LSP_ORIGINS);
}

export {
  BASH_WRITE_SOURCE,
  BASH_RECOVERY_DRIFT_SOURCE,
  SAME_HEAD_DISCARD_SOURCE,
  DIAGNOSTICS_CACHE_CONSUMER,
  LSP_CONSUMER,
  readHeldDocumentsAnswer,
  ensureDiskChangeSubscribers
};
