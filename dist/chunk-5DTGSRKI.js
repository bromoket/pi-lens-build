import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  ensureDiskChangeSubscribers
} from "./chunk-O34QUPD3.js";
import {
  listWidgetCheckedFiles,
  markWidgetFileDependencyGone,
  reexportsFrom
} from "./chunk-TLMQZ5O4.js";
import {
  DISK_CHANGE_MAX_RECORDED_PATHS,
  publishDiskChange
} from "./chunk-AQDSV4LS.js";
import {
  extractDeletedPathsFromCommand,
  judgeDependencyScope
} from "./chunk-533LMQGJ.js";
import "./chunk-UTNL4XWZ.js";
import "./chunk-WDFOTZ7B.js";
import {
  peekOwnedLspService
} from "./chunk-2OAMWEST.js";
import {
  extractForwardImports
} from "./chunk-QHWMX7BE.js";
import {
  fileAnswerNames,
  globalScopeRoleByName,
  implicitScopeOf,
  importSourceNameParts,
  importWouldResolveTo,
  inOneGoPackage,
  isGoSourceFile,
  isGoTestFile
} from "./chunk-WDAQFOW2.js";
import "./chunk-PRO6XXO7.js";
import {
  resolveTreeSitterLanguage
} from "./chunk-V6AC6ZVK.js";
import "./chunk-Z54ZSOBZ.js";
import "./chunk-6HWVI6MI.js";
import "./chunk-QMNRDEZ6.js";
import "./chunk-XU2EBPJG.js";
import "./chunk-U6PHM4SA.js";
import "./chunk-JIFVH6PY.js";
import "./chunk-CFL5URUR.js";
import "./chunk-TYFWRZAQ.js";
import "./chunk-NLHX62DY.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-763B2DX2.js";
import "./chunk-6PGIMRP4.js";
import "./chunk-65BRPELH.js";
import {
  hashContentBytes
} from "./chunk-CIA7X2PZ.js";
import "./chunk-XZQX7QPD.js";
import "./chunk-UHGHNSHL.js";
import "./chunk-QRCYDMSV.js";
import "./chunk-HHLXN4WZ.js";
import "./chunk-LCIOH5BN.js";
import "./chunk-AXU5BIFE.js";
import "./chunk-ZRRCSX3I.js";
import "./chunk-ITFBP6SC.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-C5PI6DTM.js";
import "./chunk-A5XQFQVI.js";
import "./chunk-TDCTDGP6.js";
import "./chunk-KTMVA634.js";
import "./chunk-P2VFB4XL.js";
import "./chunk-QYPZQBYD.js";
import "./chunk-WHH2H52H.js";
import "./chunk-MSTUA23N.js";
import "./chunk-SQ6P77JE.js";
import "./chunk-VSDBQ5L4.js";
import {
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  detectFileKind,
  isReadableSourceFile
} from "./chunk-SMF6QWNB.js";
import "./chunk-R7SIJES5.js";
import {
  logLatency
} from "./chunk-7ZI5XSNC.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import {
  isWithinForm,
  normalizeEphemeralMapKey,
  normalizeMapKey,
  relativeInside
} from "./chunk-5LTTHVGG.js";
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";
import "./chunk-NXL4FFQQ.js";

// dist/clients/agent-delete.js
import * as nodeFs from "node:fs";
import * as path2 from "node:path";

// dist/clients/confirmed-delete.js
function judgeConfirmedDelete(filePath, gates) {
  if (gates.isExternalOrVendorFile(filePath))
    return "out-of-scope";
  if (gates.isPathIgnoredByProject(filePath))
    return "ignored";
  if (!gates.hasKnownPath(filePath))
    return "untracked";
  if (gates.existsSync(filePath))
    return "on-disk";
  return "confirmed";
}

// dist/clients/gone-importers.js
import * as path from "node:path";
var MAX_REEXPORT_WALK = 32;
var GONE_IMPORTERS_BUDGET_MS = 300;
var FOLDER_ENTRY_STEMS = /* @__PURE__ */ new Set(["index", "__init__", "mod", "lib"]);
function namesOfGoneFile(file) {
  const [stem = "", folder] = fileAnswerNames(file);
  const byFolder = FOLDER_ENTRY_STEMS.has(stem) || /\.(?:go|java)$/i.test(file);
  return byFolder && folder ? [stem, folder] : [stem];
}
function goneSetOf(gone) {
  const files = /* @__PURE__ */ new Set();
  const names = /* @__PURE__ */ new Set();
  for (const { filePath, files: known } of gone) {
    names.add(path.basename(filePath).split(".")[0] ?? "");
    for (const file of known) {
      files.add(file);
      for (const name of namesOfGoneFile(file))
        names.add(name);
    }
  }
  names.delete("");
  const keys = gone.map(({ filePath }) => normalizeMapKey(filePath));
  return {
    label: keys[0] ?? "",
    keys,
    names: [...names],
    files: [...files],
    kinds: new Set([...files].map((file) => detectFileKind(file))),
    feedsGlobalScope: [...files].some((file) => globalScopeRoleByName(file) === "feeds")
  };
}
function goPeerGone(key, gone) {
  return isGoSourceFile(key) && gone.files.some((file) => (!isGoTestFile(file) || isGoTestFile(key)) && inOneGoPackage(key, normalizeMapKey(file)));
}
function goneImportOf(root, file, unresolved, gone) {
  const language = resolveTreeSitterLanguage(file);
  if (language === void 0)
    return void 0;
  for (const source of unresolved) {
    const path3 = importWouldResolveTo(root, file, language, source, gone.files);
    if (path3 !== void 0)
      return path3;
  }
  return void 0;
}
async function judgeImporter(root, importer, gone, importsOf, past, reexports) {
  const queue = [importer];
  const seen = new Set(queue.map(normalizeMapKey));
  const doubt = gone.files.length > 0 && !gone.kinds.has(detectFileKind(importer)) ? "out" : "unknown";
  let answer = "out";
  for (let at = 0; at < queue.length; at += 1) {
    if (at >= MAX_REEXPORT_WALK || past())
      return "unknown";
    const file = queue[at];
    const key = normalizeMapKey(file);
    const imports = await importsOf(file);
    const imported = goneImportOf(root, file, imports.unresolved, gone);
    if (imported !== void 0)
      return file === importer ? { imports: imported } : "unknown";
    const verdict = judgeDependencyScope({
      self: key,
      // A gone path resolves to nothing, so only a Go package can still
      // be imported by a file beside the gone one.
      importsPath: () => imports.targets.some((target) => goPeerGone(normalizeMapKey(target), gone)),
      unresolvedNames: new Set(imports.unresolved.flatMap(importSourceNameParts)),
      implicit: implicitScopeOf(key) && (() => implicitlyGone(key, gone)),
      complete: imports.complete
    }, gone.label, () => gone.names);
    if (verdict === "in")
      return "unknown";
    if (verdict === "unknown")
      answer = doubt;
    for (const target of imports.targets) {
      const targetKey = normalizeMapKey(target);
      if (seen.has(targetKey))
        continue;
      if (!reexportsFrom(target, reexports) && path.basename(target) !== "__init__.py")
        continue;
      seen.add(targetKey);
      queue.push(target);
    }
  }
  return answer;
}
function implicitlyGone(key, gone) {
  return isGoSourceFile(key) ? goPeerGone(key, gone) : gone.feedsGlobalScope;
}
async function markImportersOfGone(root, gone, blockers) {
  const set = goneSetOf(gone);
  const rootKey = normalizeMapKey(root);
  const deadline = performance.now() + GONE_IMPORTERS_BUDGET_MS;
  const past = () => performance.now() > deadline;
  const imports = /* @__PURE__ */ new Map();
  const importsOf = (file) => {
    let found = imports.get(file);
    if (!found) {
      found = extractForwardImports(root, file);
      imports.set(file, found);
    }
    return found;
  };
  const reexports = /* @__PURE__ */ new Map();
  const candidate = (file) => {
    const key = normalizeMapKey(file);
    return isWithinForm(key, rootKey) && !set.keys.some((goneKey) => isWithinForm(key, goneKey));
  };
  const byLsp = (blockers?.getInlineBlockersSnapshot() ?? []).filter((blocked) => blocked.sources !== void 0 && blocked.sources.length > 0 && blocked.sources.every((source) => source === "lsp") && candidate(blocked.filePath));
  const lspBlocked = new Set(byLsp.map(({ filePath }) => normalizeMapKey(filePath)));
  const files = /* @__PURE__ */ new Map();
  for (const filePath of [
    ...byLsp.map((blocked) => blocked.filePath),
    ...listWidgetCheckedFiles().filter(candidate)
  ])
    files.set(normalizeMapKey(filePath), filePath);
  let marked = 0;
  for (const [key, filePath] of files) {
    const verdict = await judgeImporter(root, filePath, set, importsOf, past, reexports);
    if (verdict === "out")
      continue;
    const imported = verdict === "unknown" ? void 0 : verdict.imports;
    const blocker = imported !== void 0 && lspBlocked.has(key) && blockers?.markImportGone(filePath, imported);
    const row = markWidgetFileDependencyGone(filePath, imported !== void 0);
    if (blocker || row)
      marked += 1;
  }
  if (past())
    recordDegradationOnce({
      kind: "gone-importers-incomplete",
      subject: rootKey,
      reason: `the importers of a deleted path were not all read within ${GONE_IMPORTERS_BUDGET_MS} ms; each one not read shows as not checked, and a blocker in one stays`
    });
  return { marked, judged: files.size };
}

// dist/clients/agent-delete.js
function knownFilesUnder(gone, root, readGuard) {
  const targets = gone.map((filePath) => ({
    filePath,
    // Folded as `keyOf` folds: on Windows it lowercases every known file.
    key: normalizeEphemeralMapKey(normalizeMapKey(filePath)),
    files: /* @__PURE__ */ new Map()
  }));
  const folders = /* @__PURE__ */ new Map();
  const keyOf = (file) => {
    const dir = path2.dirname(file);
    let folder = folders.get(dir);
    if (folder === void 0) {
      folder = normalizeMapKey(dir);
      folders.set(dir, folder);
    }
    return normalizeEphemeralMapKey(path2.join(folder, path2.basename(file)));
  };
  const service = peekOwnedLspService();
  for (const known of [
    ...service?.getOpenDocumentPaths(root) ?? [],
    ...readGuard?.getTrackedPaths?.() ?? [],
    ...service?.getStampedPaths?.() ?? []
  ]) {
    const key = keyOf(known);
    for (const target of targets)
      if (isWithinForm(key, target.key) && !target.files.has(key))
        target.files.set(key, known);
  }
  return targets.map(({ filePath, key, files }) => {
    if (files.size === 0 && isReadableSourceFile(filePath))
      files.set(key, filePath);
    return { filePath, files: [...files.values()] };
  });
}
function movedToAmong(arrived, gone) {
  return ({ filePath, recordedHash, recordedSize }) => {
    if (recordedHash === void 0)
      return [];
    const key = normalizeMapKey(filePath);
    const inside = gone.map((dir) => relativeInside(normalizeMapKey(dir), key)).find((relative) => relative !== void 0) ?? "";
    const places = /* @__PURE__ */ new Set();
    for (const place of arrived)
      for (const candidate of [place, path2.join(place, inside)])
        try {
          const stat = nodeFs.statSync(candidate);
          if (stat.isFile() && stat.size === recordedSize && hashContentBytes(nodeFs.readFileSync(candidate)) === recordedHash)
            places.add(candidate);
        } catch {
        }
    return [...places];
  };
}
async function publishAgentDeletes(args) {
  if (args.gone.length === 0)
    return;
  const started = Date.now();
  try {
    ensureDiskChangeSubscribers();
    if (args.arrived?.length)
      args.runtime?.blockers?.carryMovedBlockers(movedToAmong(args.arrived, args.gone));
    const paths = knownFilesUnder(args.gone, args.root, args.readGuard);
    const forget = (file) => {
      if (!nodeFs.existsSync(file))
        args.readGuard?.forgetPath(file);
    };
    for (const { filePath, files } of paths) {
      for (const file of files)
        forget(file);
      if (!files.includes(filePath))
        forget(filePath);
    }
    for (let from = 0; from < paths.length; from += DISK_CHANGE_MAX_RECORDED_PATHS) {
      const chunk = paths.slice(from, from + DISK_CHANGE_MAX_RECORDED_PATHS);
      await publishDiskChange({
        root: args.root,
        origin: "agent-delete",
        sources: [args.source],
        kind: "observed",
        paths: chunk.map(({ filePath }) => filePath),
        ...args.lsp === false ? {} : {
          pathChanges: chunk.flatMap(({ files }) => files.map((filePath) => ({
            filePath,
            type: "deleted"
          })))
        }
      }, args.runtime);
    }
    const { marked, judged } = await markImportersOfGone(args.root, paths, args.runtime?.blockers);
    logLatency({
      type: "phase",
      phase: "agent_delete_published",
      filePath: args.root,
      durationMs: Date.now() - started,
      result: `${args.source}:${paths.length}`,
      metadata: {
        gone: paths.length,
        files: paths.reduce((sum, { files }) => sum + files.length, 0),
        importersMarked: marked,
        filesJudged: judged
      }
    });
  } catch (cause) {
    recordDegradationOnce({
      kind: "agent-delete-publish-failed",
      subject: args.source,
      reason: `a delete did not reach every store, so a file that imported it may keep its old answer: ${cause instanceof Error ? cause.message : String(cause)}`
    });
  }
}
var operandsBefore = new BoundedFifoMap(64);
function noteDeleteOperands(callId, command, cwd) {
  if (callId === void 0)
    return;
  const present = extractDeletedPathsFromCommand(command, cwd).filter((operand) => {
    try {
      return nodeFs.lstatSync(operand).isDirectory() || isReadableSourceFile(operand);
    } catch {
      return false;
    }
  });
  if (present.length > 0)
    operandsBefore.set(callId, present);
}
function takeDeletedOperands(callId, command, cwd, gates, readGuard) {
  const before = new Set(callId === void 0 ? [] : operandsBefore.get(callId) ?? []);
  if (callId !== void 0)
    operandsBefore.delete(callId);
  return extractDeletedPathsFromCommand(command, cwd).filter((operand) => judgeConfirmedDelete(operand, {
    ...gates,
    hasKnownPath: (p) => before.has(p) || readGuard?.hasKnownPath(p) === true,
    existsSync: (p) => nodeFs.existsSync(p)
  }) === "confirmed");
}
export {
  noteDeleteOperands,
  publishAgentDeletes,
  takeDeletedOperands
};
