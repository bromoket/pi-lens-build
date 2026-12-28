import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  isPiLensInternalPath
} from "./chunk-LXWVPSRW.js";
import {
  resolveGitCheckout,
  resolveLinkedWorktreeOwner,
  sameCheckoutOtherRoot
} from "./chunk-532IIGQB.js";
import {
  PROJECT_CONFIG_LOCATIONS,
  getDirectoryMarkers
} from "./chunk-TJKH47KH.js";
import {
  isAtOrAboveHomeDir,
  isUnderDir,
  isVendorPath,
  pathsEqual,
  realpathOrResolve,
  walkUpDirs
} from "./chunk-VKQI3QBW.js";

// dist/clients/analysis-root.js
import * as fs from "node:fs";
import * as os from "node:os";
import * as nodePath from "node:path";
var PROJECT_MARKERS = [
  ".git",
  "package.json",
  "pyproject.toml",
  "Cargo.toml",
  "go.mod",
  "pom.xml",
  "build.gradle",
  "Gemfile",
  "mix.exs",
  "composer.json"
];
function hasProjectMarker(dir) {
  return PROJECT_MARKERS.some((marker) => {
    try {
      const stat = fs.statSync(nodePath.join(dir, marker));
      return stat.isFile() || marker === ".git";
    } catch {
      return false;
    }
  });
}
function nearestProjectRoot(filePath) {
  for (const dir of walkUpDirs(nodePath.dirname(filePath))) {
    if (hasProjectMarker(dir))
      return dir;
  }
  return void 0;
}
function resolveAnalysisRootPath(filePath, sessionRoot, homeDirOverride) {
  const resolved = realpathOrResolve(filePath);
  const session = realpathOrResolve(sessionRoot);
  const tmp = realpathOrResolve(os.tmpdir());
  const data = process.env.PI_LENS_HOME ? realpathOrResolve(process.env.PI_LENS_HOME) : void 0;
  if (isVendorPath(resolved))
    return void 0;
  if (resolved === tmp || resolved === session || isUnderDir(session, resolved) || !isUnderDir(resolved, session) && (isPiLensInternalPath(resolved, session) || data !== void 0 && (resolved === data || isUnderDir(resolved, data))))
    return void 0;
  if (isUnderDir(resolved, session))
    return session;
  const checkout = resolveGitCheckout(session);
  const linked = checkout && resolveLinkedWorktreeOwner(checkout, resolved);
  if (linked && !isVendorPath(resolved))
    return linked.root;
  const candidate = nearestProjectRoot(resolved);
  if (!candidate || candidate === nodePath.parse(candidate).root)
    return void 0;
  const home = realpathOrResolve(homeDirOverride ?? os.homedir());
  if (isAtOrAboveHomeDir(candidate, home))
    return void 0;
  if (candidate === tmp || isUnderDir(session, candidate))
    return void 0;
  if (isVendorPath(candidate))
    return void 0;
  return candidate;
}
function classifyAnalysisRoot(filePath, sessionRoot, homeDirOverride) {
  const resolved = realpathOrResolve(filePath);
  if (isVendorPath(resolved))
    return { mode: "none", root: void 0 };
  const checkout = resolveGitCheckout(sessionRoot);
  const owner = checkout ? resolveLinkedWorktreeOwner(checkout, resolved) : null;
  if (owner)
    return { mode: "linked-worktree", root: owner.root };
  const root = resolveAnalysisRootPath(filePath, sessionRoot, homeDirOverride);
  if (!root)
    return { mode: "none", root: void 0 };
  if (pathsEqual(root, sessionRoot))
    return { mode: "session", root };
  return { mode: "adopted", root };
}
function resolveAnalysisRoot(filePath, sessionRoot, homeDirOverride) {
  return classifyAnalysisRoot(filePath, sessionRoot, homeDirOverride).mode;
}
function analysisRootWriteCandidates(filePath) {
  const resolved = realpathOrResolve(filePath);
  if (isVendorPath(resolved))
    return () => false;
  let owner;
  return (sessionRoot) => {
    if (isUnderDir(resolved, realpathOrResolve(sessionRoot)))
      return true;
    const checkout = resolveGitCheckout(sessionRoot);
    if (checkout === null)
      return false;
    if (owner === void 0) {
      owner = resolveGitCheckout(nodePath.dirname(resolved));
    }
    return owner !== null && sameCheckoutOtherRoot(checkout, owner);
  };
}
function canWriteAnalysisRoot(mode) {
  return mode === "session" || mode === "linked-worktree";
}
function resolveSessionConfigRoot(filePath, sessionRoot, homeDirOverride) {
  const { mode, root } = classifyAnalysisRoot(filePath, sessionRoot, homeDirOverride);
  if (root === void 0 || mode === "adopted" || mode === "none")
    return { register: void 0, mode };
  return {
    register: configRootOnFileSpelling(filePath, root) ?? root,
    mode
  };
}
function configRootOnFileSpelling(filePath, root) {
  let entry;
  for (const dir of walkUpDirs(nodePath.dirname(nodePath.resolve(filePath)), {
    spelling: true
  })) {
    if (!isUnderDir(dir, root))
      return entry;
    if (holdsProjectConfig(dir))
      return dir;
    entry = dir;
  }
  return entry;
}
function holdsProjectConfig(dir) {
  return PROJECT_CONFIG_LOCATIONS.some((location) => {
    let at = dir;
    for (const segment of location.relativePath.split("/")) {
      if (!getDirectoryMarkers(at).entryNames.has(segment))
        return false;
      at = nodePath.join(at, segment);
    }
    return true;
  });
}

export {
  resolveAnalysisRootPath,
  classifyAnalysisRoot,
  resolveAnalysisRoot,
  analysisRootWriteCandidates,
  canWriteAnalysisRoot,
  resolveSessionConfigRoot
};
