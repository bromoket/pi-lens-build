import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  getGlobalPiLensDir
} from "./chunk-4EDBQ37M.js";
import {
  getTurnId
} from "./chunk-RW372LZX.js";
import {
  realpathOrResolve,
  walkUpDirs
} from "./chunk-IVMRJZ6O.js";
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";

// dist/clients/package-root.js
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
var packageRootCache = /* @__PURE__ */ new Map();
function getPackageRoot(importMetaUrl) {
  const cached = packageRootCache.get(importMetaUrl);
  if (cached)
    return cached;
  let root = "";
  for (const dir of walkUpDirs(path.dirname(realpathOrResolve(fileURLToPath(importMetaUrl))))) {
    root = dir;
    if (fs.existsSync(path.join(dir, "package.json")))
      break;
  }
  packageRootCache.set(importMetaUrl, root);
  return root;
}
function resolvePackagePath(importMetaUrl, ...segments) {
  return path.join(getPackageRoot(importMetaUrl), ...segments);
}

// dist/clients/custom-rule-locations.js
import * as path2 from "node:path";
function getUserRuleRoot() {
  return path2.join(getGlobalPiLensDir(), "rules");
}
var RULE_CORPUS_CYCLE_ENTRIES = 16;
var ruleCorpusCycleFingerprints = new BoundedFifoMap(RULE_CORPUS_CYCLE_ENTRIES);
var cycleSlot;
function ruleCorpusFingerprintForCycle(family, root, compute, force = false) {
  const cycle = getTurnId();
  if (!force && cycleSlot !== void 0 && cycleSlot.cycle === cycle && cycleSlot.family === family && cycleSlot.root === root) {
    return cycleSlot.fingerprint;
  }
  const key = `${cycle}\0${family}\0${root}`;
  let fingerprint = force ? void 0 : ruleCorpusCycleFingerprints.get(key);
  if (fingerprint === void 0) {
    fingerprint = compute(root);
    ruleCorpusCycleFingerprints.set(key, fingerprint);
  }
  cycleSlot = { cycle, family, root, fingerprint };
  return fingerprint;
}

export {
  getPackageRoot,
  resolvePackagePath,
  getUserRuleRoot,
  ruleCorpusFingerprintForCycle
};
