import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  scannerReportParentDir
} from "./chunk-QRCYDMSV.js";
import {
  getUserRuleRoot,
  resolvePackagePath,
  ruleCorpusFingerprintForCycle
} from "./chunk-PCII4YFG.js";
import {
  load
} from "./chunk-WHH2H52H.js";
import {
  recordDegradationOnce
} from "./chunk-2K3MBIZS.js";
import {
  findLocalToolConfig,
  realpathOrResolve
} from "./chunk-VKQI3QBW.js";

// dist/clients/sgconfig.js
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
var SGCONFIG_NAMES = ["sgconfig.yml", "sgconfig.yaml"];
function findLocalSgconfig(startDir) {
  return findLocalToolConfig(startDir, SGCONFIG_NAMES);
}
function getBundledSgconfig() {
  return resolvePackagePath(import.meta.url, "rules", "ast-grep-rules", ".sgconfig.yml");
}
function bundledRuleCandidates() {
  const packageRoot = resolvePackagePath(import.meta.url);
  return [
    {
      dir: path.join(packageRoot, "rules", "ast-grep-rules", "rules"),
      origin: "bundled",
      tier: "primary"
    },
    {
      dir: path.join(packageRoot, "rules", "ast-grep-rules", "coderabbit", "rules"),
      origin: "bundled",
      tier: "secondary"
    }
  ];
}
function resolveRuleSourceCandidates(candidates) {
  const seen = /* @__PURE__ */ new Set();
  const resolved = [];
  for (const source of candidates) {
    const key = realpathOrResolve(source.dir);
    if (seen.has(key))
      continue;
    seen.add(key);
    resolved.push({ ...source, exists: fs.existsSync(source.dir) });
  }
  return resolved;
}
function getAstGrepRuleSources(projectRoot = process.cwd()) {
  const root = path.resolve(projectRoot || process.cwd());
  const packageRoot = resolvePackagePath(import.meta.url);
  const candidates = [];
  if (realpathOrResolve(root) !== realpathOrResolve(packageRoot)) {
    candidates.push({
      dir: path.join(root, "rules", "ast-grep-rules", "rules"),
      origin: "project",
      tier: "primary"
    }, {
      dir: path.join(root, "rules", "ast-grep-rules", "coderabbit", "rules"),
      origin: "project",
      tier: "secondary"
    });
  }
  const userRoot = getUserRuleRoot();
  if (realpathOrResolve(userRoot) !== realpathOrResolve(root)) {
    candidates.push({
      dir: path.join(userRoot, "ast-grep-rules", "rules"),
      origin: "user",
      tier: "primary"
    }, {
      dir: path.join(userRoot, "ast-grep-rules", "coderabbit", "rules"),
      origin: "user",
      tier: "secondary"
    });
  }
  candidates.push(...bundledRuleCandidates());
  return resolveRuleSourceCandidates(candidates);
}
function getBundledAstGrepRuleSources() {
  return resolveRuleSourceCandidates(bundledRuleCandidates());
}
function findYamlFiles(dir, onReadError) {
  const files = [];
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    if (!onReadError)
      throw error;
    onReadError(error);
    return files;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...findYamlFiles(full, onReadError));
    } else if (entry.isFile() && /\.ya?ml$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}
function parseRuleId(raw) {
  const scalar = raw.match(/^id:\s*(.*?)\s*$/m)?.[1];
  if (!scalar)
    return void 0;
  const withoutComment = scalar.replace(/\s+#.*$/, "").trim();
  const unquoted = withoutComment.startsWith('"') && withoutComment.endsWith('"') || withoutComment.startsWith("'") && withoutComment.endsWith("'") ? withoutComment.slice(1, -1) : withoutComment;
  if (/^[A-Za-z0-9_.:-]+$/.test(unquoted))
    return unquoted;
  try {
    const parsed = load(raw);
    if (!parsed || typeof parsed !== "object" || !("id" in parsed)) {
      return void 0;
    }
    const id = parsed.id;
    return typeof id === "string" ? id : void 0;
  } catch {
    return void 0;
  }
}
function parseRuleDocuments(content) {
  return content.split(/^---\s*$/m).filter((document) => document.trim()).map((raw) => ({ raw, id: parseRuleId(raw) }));
}
var bundledSnapshots = /* @__PURE__ */ new Map();
function snapshotRuleSource(source) {
  const cacheKey = realpathOrResolve(source.dir);
  if (source.origin === "bundled") {
    const cached = bundledSnapshots.get(cacheKey);
    if (cached)
      return cached;
  }
  const hash = createHash("sha256");
  const files = [];
  for (const file of findYamlFiles(source.dir, () => {
  })) {
    const relativePath = path.relative(source.dir, file);
    hash.update(relativePath);
    hash.update("\0");
    let content;
    try {
      content = fs.readFileSync(file, "utf8");
    } catch {
      hash.update("missing");
      hash.update("\0");
      continue;
    }
    hash.update(content);
    hash.update("\0");
    const documents = parseRuleDocuments(content);
    if (source.origin === "user" && documents.some((document) => !document.id)) {
      recordDegradationOnce({
        kind: "ast-grep-rule-invalid",
        subject: file,
        reason: "user ast-grep rule has no valid rule id"
      });
    }
    files.push({ file, relativePath, documents });
  }
  const snapshot = { ...source, files, digest: hash.digest("hex") };
  if (source.origin === "bundled")
    bundledSnapshots.set(cacheKey, snapshot);
  return snapshot;
}
function sourceFingerprint(sources) {
  const hash = createHash("sha256");
  for (const source of sources) {
    hash.update(source.origin);
    hash.update("\0");
    hash.update(source.tier);
    hash.update("\0");
    hash.update(realpathOrResolve(source.dir));
    hash.update("\0");
    hash.update(source.digest);
    hash.update("\0");
  }
  return hash.digest("hex");
}
function getAstGrepRuleFingerprint(projectRoot = process.cwd(), options = {}) {
  const root = path.resolve(projectRoot || process.cwd());
  return ruleCorpusFingerprintForCycle("ast-grep", root, (fingerprintRoot) => sourceFingerprint(getAstGrepRuleSources(fingerprintRoot).filter((source) => source.exists).map(snapshotRuleSource)), options.force);
}
function materializeMergedRuleDir(sources, mergedDir) {
  fs.rmSync(mergedDir, { recursive: true, force: true });
  fs.mkdirSync(mergedDir, { recursive: true });
  const claimedByEarlierSource = /* @__PURE__ */ new Set();
  for (const [sourceIndex, source] of sources.entries()) {
    const claimedThisSource = /* @__PURE__ */ new Set();
    for (const [fileIndex, file] of source.files.entries()) {
      const survivingDocuments = file.documents.filter((document) => {
        if (!document.id)
          return true;
        if (claimedByEarlierSource.has(document.id))
          return false;
        claimedThisSource.add(document.id);
        return true;
      });
      if (survivingDocuments.length === 0)
        continue;
      const destination = path.join(mergedDir, `source${sourceIndex}-${String(fileIndex).padStart(5, "0")}.yml`);
      if (survivingDocuments.length === file.documents.length) {
        fs.copyFileSync(file.file, destination);
      } else {
        fs.writeFileSync(destination, `${survivingDocuments.map((document) => document.raw.trim()).join("\n---\n")}
`);
      }
    }
    for (const id of claimedThisSource)
      claimedByEarlierSource.add(id);
  }
}
var cachedBaselines = /* @__PURE__ */ new Map();
function rootArtifactKey(root) {
  return createHash("sha256").update(root).digest("hex").slice(0, 12);
}
function resolveBaselineSgconfig(projectRoot = process.cwd()) {
  const root = realpathOrResolve(path.resolve(projectRoot || process.cwd()));
  const fingerprint = getAstGrepRuleFingerprint(root, { force: true });
  const cached = cachedBaselines.get(root);
  if (cached?.fingerprint === fingerprint && fs.existsSync(cached.path) && fs.existsSync(cached.mergedDir)) {
    return cached.path;
  }
  const sources = getAstGrepRuleSources(root).filter((source) => source.exists).map(snapshotRuleSource);
  if (sources.length === 0)
    return void 0;
  const dir = path.join(scannerReportParentDir(), "pi-lens-ast-grep");
  fs.mkdirSync(dir, { recursive: true });
  const artifactKey = rootArtifactKey(root);
  const file = path.join(dir, `baseline-${process.pid}-${artifactKey}.sgconfig.yml`);
  const mergedDir = path.join(dir, `baseline-${process.pid}-${artifactKey}.rules`);
  const protectedArtifacts = /* @__PURE__ */ new Set([file, mergedDir]);
  for (const baseline of cachedBaselines.values()) {
    protectedArtifacts.add(baseline.path);
    protectedArtifacts.add(baseline.mergedDir);
  }
  cleanupStaleBaselines(dir, protectedArtifacts);
  materializeMergedRuleDir(sources, mergedDir);
  const ruleDirForYaml = mergedDir.split(path.sep).join("/");
  fs.writeFileSync(file, `ruleDirs:
  - ${JSON.stringify(ruleDirForYaml)}
`);
  cachedBaselines.set(root, { fingerprint, path: file, mergedDir });
  enforceBaselineEntryCap(dir, /* @__PURE__ */ new Set([file, mergedDir]));
  return file;
}
var SG_BASELINE_RETAINED_ENTRIES = 24;
function enforceBaselineEntryCap(dir, keep) {
  let names;
  try {
    names = fs.readdirSync(dir);
  } catch {
    return;
  }
  const candidates = [];
  for (const name of names) {
    const isConfig = /^baseline(?:-\d+(?:-[a-f0-9]+)?)?\.sgconfig\.yml$/.test(name);
    const isMergedDir = /^baseline-\d+(?:-[a-f0-9]+)?\.rules$/.test(name);
    if (!isConfig && !isMergedDir)
      continue;
    const full = path.join(dir, name);
    if (keep.has(full))
      continue;
    try {
      candidates.push({
        full,
        mtimeMs: fs.statSync(full).mtimeMs,
        recursive: isMergedDir
      });
    } catch {
    }
  }
  const over = candidates.length + keep.size - SG_BASELINE_RETAINED_ENTRIES;
  if (over <= 0)
    return;
  candidates.sort((a, b) => a.mtimeMs - b.mtimeMs);
  let evicted = 0;
  for (const candidate of candidates.slice(0, over)) {
    try {
      fs.rmSync(candidate.full, {
        recursive: candidate.recursive,
        force: true
      });
      evicted += 1;
      for (const [root, baseline] of cachedBaselines) {
        if (baseline.path === candidate.full || baseline.mergedDir === candidate.full) {
          cachedBaselines.delete(root);
        }
      }
    } catch {
    }
  }
  if (evicted > 0) {
    recordDegradationOnce({
      kind: "sgconfig-baseline-cap-evict",
      subject: dir,
      reason: `evicted ${evicted} oldest baseline entries over the ${SG_BASELINE_RETAINED_ENTRIES}-entry cap`
    });
  }
}
function cleanupStaleBaselines(dir, keep) {
  try {
    const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1e3;
    for (const name of fs.readdirSync(dir)) {
      const isConfig = /^baseline(?:-\d+(?:-[a-f0-9]+)?)?\.sgconfig\.yml$/.test(name);
      const isMergedDir = /^baseline-\d+(?:-[a-f0-9]+)?\.rules$/.test(name);
      if (!isConfig && !isMergedDir)
        continue;
      const full = path.join(dir, name);
      if (keep.has(full))
        continue;
      try {
        const stat = fs.statSync(full);
        if (stat.mtimeMs < cutoff) {
          fs.rmSync(full, { recursive: stat.isDirectory(), force: true });
        }
      } catch {
      }
    }
  } catch {
  }
}

export {
  findLocalSgconfig,
  getBundledSgconfig,
  getAstGrepRuleSources,
  getBundledAstGrepRuleSources,
  findYamlFiles,
  getAstGrepRuleFingerprint,
  resolveBaselineSgconfig
};
