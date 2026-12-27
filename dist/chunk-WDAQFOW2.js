import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  buildModuleGraph
} from "./chunk-PRO6XXO7.js";
import {
  loadAstGrepNapiSync
} from "./chunk-QMNRDEZ6.js";
import {
  aliasedImportTargets,
  referencedProjectImportTarget,
  tsconfigPackageImportOptions
} from "./chunk-A5XQFQVI.js";
import {
  LSP_QUERY_MAX_FILE_LINES_MAX,
  getGlobalLspQueryMaxFileLines,
  loadPiLensGlobalConfig
} from "./chunk-MSTUA23N.js";
import {
  isDeclarationFile,
  readBoundedFile,
  readProjectJson
} from "./chunk-VSDBQ5L4.js";
import {
  incrementDegradationCount,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  isFileKind
} from "./chunk-SMF6QWNB.js";
import {
  MAX_TIMER_DELAY_MS,
  positiveIntEnv,
  toPositiveFinite
} from "./chunk-IUOGRQO4.js";
import {
  isUnderDir,
  normalizeMapKey,
  walkUpDirs
} from "./chunk-5LTTHVGG.js";
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";

// dist/clients/runtime-config.js
var _runnerTimeoutFloorCache;
function getRunnerTimeoutFloorMs() {
  if (_runnerTimeoutFloorCache !== void 0)
    return _runnerTimeoutFloorCache;
  const config = loadPiLensGlobalConfig();
  const configFloor = toPositiveFinite(config?.dispatch?.runnerTimeoutFloorMs);
  const envFloor = positiveIntEnv("PI_LENS_RUNNER_TIMEOUT_FLOOR_MS", 0, MAX_TIMER_DELAY_MS, "max");
  _runnerTimeoutFloorCache = Math.min(Math.max(configFloor, envFloor, 0), MAX_TIMER_DELAY_MS);
  return _runnerTimeoutFloorCache;
}
var RUNTIME_CONFIG = {
  pipeline: {
    lspMaxFileBytes: 2 * 1024 * 1024,
    lspMaxFileLines: 5e3,
    // #5306: hard cap (ms) on the per-server diagnostics wait of the explicit
    // single-file `lens_diagnostics source=lsp` query when it passes an explicit
    // `waitMs` (`LSPTouchFileOptions.explicitQuery`). 30 s covers clangd on a
    // 20,000-line file (~11 s measured, investigation #5306) with margin, and
    // keeps one tool call from parking a turn for an arbitrary caller-chosen time.
    lspExplicitQueryMaxWaitMs: 3e4,
    cascadeMaxFiles: 5,
    cascadeMaxDiagnosticsPerFile: 20,
    // Hard cap on how long the pipeline will wait for an LSP client to spawn.
    // Keeps tool_result from blocking the TUI during cold LSP start (e.g.
    // pyright workspace indexing). The LSP server continues spawning in the
    // background; subsequent edits get full diagnostics once it is ready.
    lspSpawnBudgetMs: 5e3
  },
  dispatch: {
    runnerTimeoutMs: 3e4
  },
  crashNotice: {
    alwaysShowFirstN: 2,
    showEveryNth: 5
  },
  reviewGraph: {
    // Deprecated (#776): no longer read by `review-graph/builder.ts`, which
    // now derives its fallback from `project-scale.ts`'s `maxProjectFiles`
    // knob (reproducing this same 1,000 default at the default base). Left
    // in place only in case an external caller still reads the constant.
    maxFiles: 1e3,
    maxFileBytes: 1 * 1024 * 1024
  },
  turnEnd: {
    maxLines: 20,
    maxChars: 1e3
  }
};

// dist/clients/lsp/content-scan.js
function walkLfLines(content) {
  let lfNewlineCount = 0;
  let lastStart = 0;
  for (let i = content.indexOf("\n"); i !== -1; i = content.indexOf("\n", i + 1)) {
    lfNewlineCount++;
    lastStart = i + 1;
  }
  return { lfNewlineCount, lastStart };
}
var lastNewlineWalk;
function countLfNewlines(content) {
  const lfNewlineCount = walkLfLines(content).lfNewlineCount;
  lastNewlineWalk = { content, lfNewlineCount };
  return lfNewlineCount;
}
function reusedNewlineCount(content) {
  return lastNewlineWalk?.content === content ? lastNewlineWalk.lfNewlineCount : void 0;
}
function lastLfLineStart(content) {
  const lastNewline = content.lastIndexOf("\n");
  return lastNewline === -1 ? 0 : lastNewline + 1;
}
function scanDocumentContent(content) {
  const reused = reusedNewlineCount(content);
  if (content.indexOf("\r") === -1) {
    if (reused !== void 0) {
      return {
        lfNewlineCount: reused,
        lastLine: { index: reused, start: lastLfLineStart(content) }
      };
    }
    const { lfNewlineCount: lfNewlineCount2, lastStart } = walkLfLines(content);
    return {
      lfNewlineCount: lfNewlineCount2,
      lastLine: { index: lfNewlineCount2, start: lastStart }
    };
  }
  const lfNewlineCount = reused ?? walkLfLines(content).lfNewlineCount;
  let index = 0;
  let start = 0;
  for (let i = 0; i < content.length; i++) {
    const code = content.charCodeAt(i);
    if (code !== 10 && code !== 13)
      continue;
    if (code === 13 && content.charCodeAt(i + 1) === 10)
      i++;
    index++;
    start = i + 1;
  }
  return { lfNewlineCount, lastLine: { index, start } };
}
function lineTextAt(content, line) {
  if (!Number.isInteger(line) || line < 0)
    return "";
  let start = 0;
  for (let current = 0; current < line; current++) {
    const next = content.indexOf("\n", start);
    if (next === -1)
      return "";
    start = next + 1;
  }
  const end = content.indexOf("\n", start);
  return end === -1 ? content.slice(start) : content.slice(start, end);
}
function lspLineTextAt(content, line) {
  if (!Number.isInteger(line) || line < 0)
    return "";
  let start = 0;
  let current = 0;
  for (let i = 0; i < content.length; i++) {
    const code = content.charCodeAt(i);
    if (code !== 10 && code !== 13)
      continue;
    if (current === line)
      return content.slice(start, i);
    if (code === 13 && content.charCodeAt(i + 1) === 10)
      i++;
    start = i + 1;
    current++;
  }
  return current === line ? content.slice(start) : "";
}

// dist/clients/lsp/content-limits.js
var LSP_MAX_FILE_BYTES = RUNTIME_CONFIG.pipeline.lspMaxFileBytes;
var LSP_MAX_FILE_LINES = RUNTIME_CONFIG.pipeline.lspMaxFileLines;
function exceedsLspSyncLimits(content, maxLines = LSP_MAX_FILE_LINES) {
  const sizeBytes = Buffer.byteLength(content, "utf-8");
  if (sizeBytes > LSP_MAX_FILE_BYTES) {
    return {
      tooLarge: true,
      reason: `${sizeBytes} bytes > ${LSP_MAX_FILE_BYTES} limit`,
      bound: "bytes"
    };
  }
  const lineCount = countLfNewlines(content) + 1;
  if (lineCount > maxLines) {
    return {
      tooLarge: true,
      reason: `${lineCount} lines > ${maxLines} limit`,
      bound: "lines"
    };
  }
  return { tooLarge: false, reason: "" };
}
function exceedsExplicitQueryLimits(content) {
  const shared = exceedsLspSyncLimits(content);
  if (shared.bound !== "lines")
    return shared;
  const maxLines = getGlobalLspQueryMaxFileLines() ?? LSP_MAX_FILE_LINES;
  const verdict = exceedsLspSyncLimits(content, maxLines);
  if (!verdict.tooLarge || maxLines >= LSP_QUERY_MAX_FILE_LINES_MAX) {
    return verdict;
  }
  return {
    ...verdict,
    reason: `${verdict.reason}; this single-file query can raise its line limit with lsp.queryMaxFileLines in the user-level pi-lens config (up to ${LSP_QUERY_MAX_FILE_LINES_MAX})`
  };
}

// dist/clients/lsp/implicit-scope.js
import * as fs from "node:fs";
import * as path from "node:path";
function isGoSourceFile(filePath) {
  return path.extname(filePath).toLowerCase() === ".go";
}
function seesJsTsGlobalScope(filePath) {
  return isFileKind(filePath, "jsts");
}
function inOneGoPackage(a, b) {
  return isGoSourceFile(a) && isGoSourceFile(b) && path.posix.dirname(a) === path.posix.dirname(b);
}
function recordUnknownRole(filePath, cause, err) {
  incrementDegradationCount({
    kind: "lsp-implicit-scope-unknown",
    subject: cause,
    reason: `${cause}: ${filePath}${err === void 0 ? "" : ` (${err instanceof Error ? err.message : String(err)})`} \u2014 unresolved, so the diagnostics cache refuses its entry and the blocker sweep and the cascade see no role for it`,
    metadata: {
      file: filePath,
      cause,
      ...err === void 0 ? {} : { err: err instanceof Error ? err.message : String(err) }
    }
  });
}
function goPackageFiles(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (err) {
    recordUnknownRole(dir, "unreadable-go-dir", err);
    return void 0;
  }
  return entries.flatMap((entry) => entry.isFile() && isGoSourceFile(entry.name) ? [path.join(dir, entry.name)] : []);
}
function implicitScopeOf(filePath, feeds = feedsJsTsGlobalScope) {
  if (isGoSourceFile(filePath)) {
    return (other) => other !== filePath && inOneGoPackage(filePath, other);
  }
  if (seesJsTsGlobalScope(filePath)) {
    return (other) => other !== filePath && feeds(other);
  }
  return void 0;
}
function goPackageChangedAt(dir) {
  try {
    let changedAt = fs.statSync(dir).mtimeMs;
    for (const peer of goPackageFiles(dir) ?? []) {
      changedAt = Math.max(changedAt, fs.statSync(peer).mtimeMs);
    }
    return changedAt;
  } catch (err) {
    recordUnknownRole(dir, "unreadable-mtime", err);
    return void 0;
  }
}
var GO_HEADER_BYTES = 8 * 1024;
var KNOWN_GOOS = new Set("aix android darwin dragonfly freebsd hurd illumos ios js linux netbsd openbsd plan9 solaris wasip1 windows zos".split(" "));
var KNOWN_GOARCH = new Set("386 amd64 arm arm64 loong64 mips mips64 mips64le mipsle ppc64 ppc64le riscv64 s390x wasm".split(" "));
var GOOS_BY_PLATFORM = {
  win32: "windows",
  sunos: "solaris"
};
var GOARCH_BY_ARCH = { x64: "amd64", ia32: "386" };
var UNIX_GOOS = new Set("aix android darwin dragonfly freebsd hurd illumos ios linux netbsd openbsd solaris".split(" "));
function hostSatisfiesGoTag(tag) {
  const goos = process.env.GOOS || GOOS_BY_PLATFORM[process.platform] || process.platform;
  const goarch = process.env.GOARCH || GOARCH_BY_ARCH[process.arch] || process.arch;
  return tag === goos || tag === goarch || tag === "unix" && UNIX_GOOS.has(goos);
}
function goBuildExcludesHost(filePath, header) {
  const parts = path.basename(filePath, ".go").replace(/_test$/, "").split("_");
  const last = parts.at(-1) ?? "";
  const prev = parts.length > 2 ? parts.at(-2) ?? "" : "";
  if (parts.length > 1 && KNOWN_GOARCH.has(last)) {
    if (!hostSatisfiesGoTag(last))
      return true;
    if (KNOWN_GOOS.has(prev) && !hostSatisfiesGoTag(prev))
      return true;
  } else if (parts.length > 1 && KNOWN_GOOS.has(last) && !hostSatisfiesGoTag(last)) {
    return true;
  }
  const line = /^\/\/go:build[ \t](.*)$/m.exec(header);
  if (!line)
    return /^\/\/[ \t]*\+build[ \t]/m.test(header);
  const term = /^\s*(!?)([\w.]+)\s*$/.exec(line[1]);
  const tag = term?.[2] ?? "";
  if (!(KNOWN_GOOS.has(tag) || KNOWN_GOARCH.has(tag) || tag === "unix"))
    return true;
  return hostSatisfiesGoTag(tag) === (term?.[1] === "!");
}
function goHeaderOf(filePath) {
  let fd;
  try {
    fd = fs.openSync(filePath, "r");
    const buffer = Buffer.alloc(GO_HEADER_BYTES);
    const read = fs.readSync(fd, buffer, 0, GO_HEADER_BYTES, 0);
    return buffer.toString("utf8", 0, read);
  } catch (err) {
    recordUnknownRole(filePath, "unreadable-go-peer", err);
    return void 0;
  } finally {
    if (fd !== void 0)
      fs.closeSync(fd);
  }
}
function goPackageClauseOf(header) {
  const code = header.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, "");
  return /^\s*package\s+([\p{L}_][\p{L}\p{N}_]*)/mu.exec(code)?.[1];
}
function goPackagePeersOf(filePath) {
  const inScope = isGoSourceFile(filePath) ? implicitScopeOf(filePath) : void 0;
  const ownHeader = inScope && goHeaderOf(filePath);
  const clause = ownHeader ? goPackageClauseOf(ownHeader) : void 0;
  if (!inScope || !clause)
    return void 0;
  const testFile = isGoTestFile(filePath);
  return (peer) => {
    if (!inScope(peer) || isGoTestFile(peer) && !testFile)
      return false;
    const header = goHeaderOf(peer);
    return header !== void 0 && goPackageClauseOf(header) === clause && !goBuildExcludesHost(peer, header);
  };
}
function isGoTestFile(filePath) {
  return filePath.toLowerCase().endsWith("_test.go");
}
function probeFor(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case ".ts":
    case ".tsx":
      return "ts-script-or-ambient";
    // ES and CommonJS module extensions: never a script, but a TS one can
    // still hold `declare global`.
    case ".mts":
    case ".cts":
      return "ambient";
    case ".js":
    case ".jsx":
      return "js-script";
    default:
      return void 0;
  }
}
function globalScopeRoleByName(filePath) {
  if (isDeclarationFile(filePath))
    return "feeds";
  return probeFor(filePath) ? void 0 : "none";
}
var MODULE_LINE = /^[ \t]*(?:import|export)\b/m;
var AMBIENT_DECLARATION = /\bdeclare\s+(?:global|module)\b/;
function globalScopeRoleByText(content) {
  return MODULE_LINE.test(content) && !AMBIENT_DECLARATION.test(content) ? "none" : void 0;
}
function classifyJsTsGlobalScope(filePath) {
  const byName = globalScopeRoleByName(filePath);
  if (byName)
    return byName;
  const probe = probeFor(filePath);
  let content;
  try {
    content = fs.readFileSync(filePath, "utf8");
  } catch (err) {
    recordUnknownRole(filePath, "unreadable-file", err);
    return "unknown";
  }
  if (exceedsLspSyncLimits(content).tooLarge)
    return "unknown";
  const napi = loadAstGrepNapiSync();
  if (!napi) {
    recordDegradationOnce({
      kind: "ast-grep-napi-unavailable",
      subject: "implicit-scope",
      reason: "native addon failed to load; every created JS/TS file counts as feeding the global scope in the diagnostics cache, and its role is unknown to the blocker sweep and the cascade"
    });
    return "unknown";
  }
  const lang = probe === "js-script" ? napi.Lang.JavaScript : path.extname(filePath).toLowerCase() === ".tsx" ? napi.Lang.Tsx : napi.Lang.TypeScript;
  let root;
  try {
    root = napi.parse(lang, content).root();
  } catch (err) {
    recordUnknownRole(filePath, "parse-failed", err);
    return "unknown";
  }
  let isModule = false;
  for (const child of root.children()) {
    const kind = child.kind();
    if (kind === "import_statement" || kind === "export_statement") {
      isModule = true;
    } else if (kind === "ambient_declaration" && child.children().some((part) => part.kind() === "global" || part.kind() === "module")) {
      return "feeds";
    }
  }
  if (probe === "ambient" || isModule)
    return "none";
  if (probe === "js-script") {
    return ["require($$$ARGS)", "module.exports", "exports.$NAME"].some((pattern) => root.find(pattern) !== null) ? "none" : "feeds";
  }
  return "feeds";
}
function feedsJsTsGlobalScope(filePath) {
  return classifyJsTsGlobalScope(filePath) !== "none";
}

// dist/clients/path-birth.js
import * as fs2 from "node:fs";
var replacedPathBirths = new BoundedFifoMap(1024);
var inodeKey = (stat) => `${stat.dev}:${stat.ino}:${stat.birthtimeMs}`;
var appearedPaths = new BoundedFifoMap(1024);
function notePathAppeared(filePath, atMs = Date.now()) {
  appearedPaths.set(normalizeMapKey(filePath), atMs);
}
var birthIsCtimeAlias;
function birthTimeIsCtimeAlias() {
  if (birthIsCtimeAlias !== void 0)
    return birthIsCtimeAlias;
  birthIsCtimeAlias = false;
  if (process.platform === "linux") {
    try {
      const proc = fs2.statSync("/proc");
      birthIsCtimeAlias = proc.birthtimeMs !== 0 && proc.birthtimeMs === proc.ctimeMs;
    } catch {
    }
  }
  return birthIsCtimeAlias;
}
function pathBirthtimeMs(stat, filePath) {
  const appeared = filePath === void 0 ? void 0 : appearedPaths.get(normalizeMapKey(filePath));
  const inode = inodeBirthtimeMs(stat);
  if (appeared === void 0)
    return inode;
  return inode === void 0 ? appeared : Math.max(inode, appeared);
}
function inodeBirthtimeMs(stat) {
  if (!(stat.birthtimeMs > 0)) {
    recordDegradationOnce({
      kind: "lsp-file-birth-unknown",
      subject: "no-birth-time",
      reason: "the filesystem reports no birth time; a file created while a language server runs is announced as Changed (#4320)"
    });
    return void 0;
  }
  if (birthTimeIsCtimeAlias()) {
    recordDegradationOnce({
      kind: "lsp-file-birth-unknown",
      subject: "ctime-alias",
      reason: "Node reports ctime as the birth time (no statx); a file created while a language server runs is announced as Changed (#4320)"
    });
    return void 0;
  }
  return replacedPathBirths.get(inodeKey(stat)) ?? stat.birthtimeMs;
}

// dist/clients/review-graph/import-resolvers.js
import * as fs3 from "node:fs";
import * as path2 from "node:path";
function isWithin(cwd, p) {
  return isUnderDir(path2.resolve(p), path2.resolve(cwd));
}
var assumed;
function isFile(p) {
  if (assumed?.names.has(path2.basename(p).toLowerCase()) && assumed.keys.has(normalizeMapKey(p)))
    return true;
  try {
    return fs3.statSync(p).isFile();
  } catch {
    return false;
  }
}
function isDir(p) {
  try {
    return fs3.statSync(p).isDirectory();
  } catch {
    return false;
  }
}
function firstExistingFile(cwd, candidates) {
  for (const c of candidates) {
    if (isFile(c) && isWithin(cwd, c))
      return [normalizeMapKey(c)];
  }
  return [];
}
function sourceFilesIn(cwd, dir, ext) {
  if (!isDir(dir) || !isWithin(cwd, dir))
    return [];
  try {
    return fs3.readdirSync(dir).filter((n) => n.endsWith(ext)).map((n) => normalizeMapKey(path2.join(dir, n))).sort();
  } catch {
    return [];
  }
}
function resolveRelative(cwd, filePath, source, exts) {
  const base = path2.resolve(path2.dirname(filePath), source);
  return firstExistingFile(cwd, [base, ...exts.map((e) => base + e)]);
}
function resolveDart(cwd, filePath, source) {
  if (source.startsWith("package:") || source.startsWith("dart:"))
    return [];
  return resolveRelative(cwd, filePath, source, [".dart"]);
}
var JS_TS_EXT_RE = /\.(mjs|cjs|mts|cts|jsx?|tsx?)$/i;
function jsTsExtensionCandidates(base, strippedBase, ext) {
  const candidates = [];
  if (ext === ".mjs")
    candidates.push(`${strippedBase}.mts`);
  if (ext === ".cjs")
    candidates.push(`${strippedBase}.cts`);
  if (ext === ".mts")
    candidates.push(`${strippedBase}.mts`);
  if (ext === ".cts")
    candidates.push(`${strippedBase}.cts`);
  candidates.push(`${strippedBase}.ts`, `${strippedBase}.tsx`, `${strippedBase}.mts`, `${strippedBase}.cts`);
  candidates.push(base, `${strippedBase}.js`, `${strippedBase}.jsx`, `${strippedBase}.mjs`, `${strippedBase}.cjs`);
  for (const index of [
    "index.ts",
    "index.tsx",
    "index.mts",
    "index.cts",
    "index.js",
    "index.jsx",
    "index.mjs",
    "index.cjs"
  ]) {
    candidates.push(path2.join(base, index));
  }
  return [...new Set(candidates)];
}
function jsTsCandidatePaths(filePath, source) {
  const base = path2.resolve(path2.dirname(filePath), source);
  const strippedSource = source.replace(JS_TS_EXT_RE, "");
  const strippedBase = strippedSource === source ? base : path2.resolve(path2.dirname(filePath), strippedSource);
  const ext = path2.extname(source).toLowerCase();
  return jsTsExtensionCandidates(base, strippedBase, ext);
}
function findWorkspaceModuleForSpecifier(modules, source) {
  let best;
  for (const mod of modules) {
    let subpath;
    if (source === mod.name)
      subpath = "";
    else if (source.startsWith(`${mod.name}/`))
      subpath = source.slice(mod.name.length + 1);
    if (subpath === void 0)
      continue;
    if (!best || mod.name.length > best.mod.name.length)
      best = { mod, subpath };
  }
  return best;
}
function pickExportsMain(exportsField) {
  if (typeof exportsField === "string")
    return exportsField;
  if (!exportsField || typeof exportsField !== "object")
    return void 0;
  const obj = exportsField;
  const dot = obj["."] ?? obj;
  if (typeof dot === "string")
    return dot;
  if (dot && typeof dot === "object") {
    for (const key of ["import", "require", "default"]) {
      const v = dot[key];
      if (typeof v === "string")
        return v;
    }
  }
  return void 0;
}
function workspaceEntryCandidates(pkgRoot) {
  let main;
  const read = readProjectJson(path2.join(pkgRoot, "package.json"));
  if (read.kind === "ok" && read.value) {
    const pkg = read.value;
    main = pickExportsMain(pkg.exports) ?? pkg.module ?? pkg.main;
  }
  const candidates = [];
  if (main) {
    const mainPath = path2.resolve(pkgRoot, main);
    const ext = path2.extname(mainPath).toLowerCase();
    const stripped = mainPath.replace(JS_TS_EXT_RE, "");
    candidates.push(...jsTsExtensionCandidates(mainPath, stripped, ext));
  }
  for (const base of [pkgRoot, path2.join(pkgRoot, "src")]) {
    candidates.push(path2.join(base, "index.ts"), path2.join(base, "index.tsx"), path2.join(base, "index.mts"), path2.join(base, "index.cts"), path2.join(base, "index.js"), path2.join(base, "index.jsx"), path2.join(base, "index.mjs"), path2.join(base, "index.cjs"));
  }
  return [...new Set(candidates)];
}
function workspaceSubpathCandidates(pkgRoot, subpath) {
  const base = path2.join(pkgRoot, subpath);
  const strippedSubpath = subpath.replace(JS_TS_EXT_RE, "");
  const strippedBase = strippedSubpath === subpath ? base : path2.join(pkgRoot, strippedSubpath);
  const ext = path2.extname(subpath).toLowerCase();
  return jsTsExtensionCandidates(base, strippedBase, ext);
}
function resolveAliasedImport(cwd, specifier, importerDir) {
  for (const target of aliasedImportTargets(specifier, importerDir)) {
    const ext = path2.extname(target).toLowerCase();
    const stripped = target.replace(JS_TS_EXT_RE, "");
    const found = firstExistingFile(cwd, jsTsExtensionCandidates(target, stripped, ext));
    if (found.length)
      return found;
  }
  return [];
}
function resolveProjectReferenceImport(cwd, specifier, importerDir) {
  const target = referencedProjectImportTarget(specifier, importerDir);
  return target ? firstExistingFile(cwd, [target]) : [];
}
var PACKAGE_IMPORT_CONDITIONS = /* @__PURE__ */ new Set([
  "node",
  "import",
  "require",
  "types",
  "default"
]);
var PACKAGE_IMPORT_MAX_ALIAS_HOPS = 32;
var PACKAGE_IMPORT_MAX_SPECIFIER_LENGTH = 4096;
var PACKAGE_IMPORT_MAX_TARGET_DEPTH = 64;
function findPackageImportsScope(cwd, importerDir) {
  for (const dir of walkUpDirs(importerDir)) {
    if (!isWithin(cwd, dir))
      break;
    const manifestPath = path2.join(dir, "package.json");
    if (!isFile(manifestPath))
      continue;
    const read = readProjectJson(manifestPath);
    if (read.kind !== "ok" || !read.value)
      return void 0;
    const imports = read.value.imports;
    if (!imports || typeof imports !== "object")
      return void 0;
    return {
      packageRoot: dir,
      imports
    };
  }
  return void 0;
}
function validPackageImportTarget(target) {
  return target.split(/[\\/]/).every((segment) => segment !== "" && segment !== "." && segment !== ".." && segment.toLowerCase() !== "node_modules");
}
function validBarePackageTarget(target) {
  return target.split(/[\\/]/).every((segment) => segment !== "" && segment !== "." && segment !== "..");
}
function matchPackageImportsKey(imports, specifier) {
  if (Object.prototype.hasOwnProperty.call(imports, specifier)) {
    return { key: specifier, patternMatch: null };
  }
  let best;
  for (const key of Object.keys(imports)) {
    const star = key.indexOf("*");
    if (star === -1)
      continue;
    const prefix = key.slice(0, star);
    const suffix = key.slice(star + 1);
    if (!specifier.startsWith(prefix) || !specifier.endsWith(suffix) || specifier.length < key.length) {
      continue;
    }
    if (!best || prefix.length > best.prefix.length || prefix.length === best.prefix.length && key.length > best.key.length) {
      best = {
        key,
        prefix,
        patternMatch: specifier.slice(prefix.length, specifier.length - suffix.length)
      };
    }
  }
  return best ? { key: best.key, patternMatch: best.patternMatch } : void 0;
}
function mapOutDirTargetToRootDir(targetPath, resolution) {
  const { outDir, rootDir } = resolution;
  if (!outDir || !rootDir || !isUnderDir(targetPath, outDir))
    return targetPath;
  return path2.resolve(rootDir, path2.relative(outDir, targetPath));
}
function resolvePackageImportsTarget(target, patternMatch, resolution, state, depth) {
  if (depth > PACKAGE_IMPORT_MAX_TARGET_DEPTH)
    return false;
  if (target === null)
    return false;
  if (typeof target === "string") {
    if (target.startsWith("./")) {
      const substituted = patternMatch === null ? target : target.replaceAll("*", patternMatch);
      if (!validPackageImportTarget(substituted.slice(2)))
        return false;
      const literal = path2.resolve(resolution.packageRoot, substituted);
      for (const file of [
        mapOutDirTargetToRootDir(literal, resolution),
        literal
      ]) {
        const ext = path2.extname(file).toLowerCase();
        const found = firstExistingFile(resolution.cwd, jsTsExtensionCandidates(file, file.replace(JS_TS_EXT_RE, ""), ext));
        if (found.length)
          return found;
      }
      return void 0;
    }
    if (target.startsWith("#")) {
      const specifier = patternMatch === null ? target : target.replaceAll("*", patternMatch);
      const aliased = resolveAliasedImport(resolution.cwd, specifier, resolution.importerDir);
      if (aliased.length)
        return aliased;
      const referenced = resolveProjectReferenceImport(resolution.cwd, specifier, resolution.importerDir);
      if (referenced.length)
        return referenced;
      return resolvePackageImportsSpecifier(resolution, specifier, state, depth + 1);
    }
    const bare = patternMatch === null ? target : target.replaceAll("*", patternMatch);
    if (!validBarePackageTarget(bare))
      return false;
    const hit = resolveWorkspacePackageImport(resolution.cwd, bare);
    return hit.length ? hit : void 0;
  }
  if (Array.isArray(target)) {
    for (const item of target) {
      if (item === null)
        continue;
      const resolved = resolvePackageImportsTarget(item, patternMatch, resolution, state, depth + 1);
      if (resolved === void 0 || resolved === false)
        continue;
      return resolved;
    }
    return false;
  }
  if (target && typeof target === "object") {
    for (const [condition, value] of Object.entries(target)) {
      if (condition !== "default" && !resolution.conditions.has(condition)) {
        continue;
      }
      const resolved = resolvePackageImportsTarget(value, patternMatch, resolution, state, depth + 1);
      if (resolved !== void 0)
        return resolved;
    }
    return void 0;
  }
  return false;
}
function resolvePackageImportsSpecifier(resolution, specifier, state, depth) {
  if (specifier.length <= 1 || specifier.length > PACKAGE_IMPORT_MAX_SPECIFIER_LENGTH || state.aliasHops >= PACKAGE_IMPORT_MAX_ALIAS_HOPS) {
    return false;
  }
  const match = matchPackageImportsKey(resolution.imports, specifier);
  if (!match)
    return false;
  state.aliasHops += 1;
  return resolvePackageImportsTarget(resolution.imports[match.key], match.patternMatch, resolution, state, depth);
}
function resolvePackageImports(cwd, source, importerDir) {
  if (!source.startsWith("#"))
    return [];
  const scope = findPackageImportsScope(cwd, importerDir);
  if (!scope)
    return [];
  const options = tsconfigPackageImportOptions(importerDir);
  const conditions = new Set(PACKAGE_IMPORT_CONDITIONS);
  for (const condition of options.customConditions)
    conditions.add(condition);
  const resolution = {
    cwd,
    importerDir,
    packageRoot: scope.packageRoot,
    imports: scope.imports,
    conditions,
    ...options.rootDir ? { rootDir: options.rootDir } : {},
    ...options.outDir ? { outDir: options.outDir } : {}
  };
  const target = resolvePackageImportsSpecifier(resolution, source, { aliasHops: 0 }, 0);
  return Array.isArray(target) ? target : [];
}
function resolveWorkspacePackageImport(cwd, source) {
  if (source.startsWith("."))
    return [];
  const graph = buildModuleGraph(cwd);
  if (!graph)
    return [];
  const match = findWorkspaceModuleForSpecifier(graph.modules.values(), source);
  if (!match)
    return [];
  const candidates = match.subpath ? workspaceSubpathCandidates(match.mod.root, match.subpath) : workspaceEntryCandidates(match.mod.root);
  return firstExistingFile(cwd, candidates);
}
function resolveJsTs(cwd, filePath, source) {
  const importerDir = path2.dirname(filePath);
  if (!source.startsWith(".")) {
    const aliased = resolveAliasedImport(cwd, source, importerDir);
    if (aliased.length)
      return aliased;
    const referenced = resolveProjectReferenceImport(cwd, source, importerDir);
    if (referenced.length)
      return referenced;
    return source.startsWith("#") ? resolvePackageImports(cwd, source, importerDir) : resolveWorkspacePackageImport(cwd, source);
  }
  return firstExistingFile(cwd, jsTsCandidatePaths(filePath, source));
}
function resolveCxx(cwd, filePath, source) {
  if (source.startsWith("<"))
    return [];
  const dir = path2.dirname(path2.resolve(filePath));
  return firstExistingFile(cwd, [
    path2.resolve(dir, source),
    path2.resolve(cwd, source),
    path2.resolve(cwd, "include", source),
    path2.resolve(cwd, "src", source)
  ]);
}
function pythonRoots(cwd, fileDir) {
  let p = fileDir;
  const root = path2.resolve(cwd);
  for (const dir of walkUpDirs(fileDir, { spelling: true })) {
    p = dir;
    if (!(isFile(path2.join(dir, "__init__.py")) && isWithin(cwd, dir)))
      break;
  }
  const roots = /* @__PURE__ */ new Set([p, root, path2.join(root, "src")]);
  return [...roots].filter((r) => isDir(r));
}
function resolvePython(cwd, filePath, source) {
  const fileDir = path2.dirname(path2.resolve(filePath));
  if (source.startsWith(".")) {
    const m = source.match(/^(\.+)(.*)$/);
    if (!m)
      return [];
    const dots = m[1].length;
    let baseDir = fileDir;
    for (let i = 1; i < dots; i++)
      baseDir = path2.dirname(baseDir);
    const rest = m[2] ? m[2].split(".") : [];
    const target = path2.join(baseDir, ...rest);
    return firstExistingFile(cwd, [
      `${target}.py`,
      path2.join(target, "__init__.py")
    ]);
  }
  const parts = source.split(".");
  for (const root of pythonRoots(cwd, fileDir)) {
    const target = path2.join(root, ...parts);
    const found = firstExistingFile(cwd, [
      `${target}.py`,
      path2.join(target, "__init__.py")
    ]);
    if (found.length)
      return found;
  }
  return [];
}
function findGoModule(cwd, filePath) {
  const start = path2.dirname(path2.resolve(filePath));
  const root = path2.resolve(cwd);
  for (const dir of walkUpDirs(start, { spelling: true })) {
    if (dir !== start && !isWithin(cwd, dir))
      break;
    const m = readBoundedFile(path2.join(dir, "go.mod")).text?.match(/^[^\S\n\r\u2028\u2029]*module\s+(\S+)/m);
    if (m)
      return { moduleDir: dir, modulePath: m[1] };
    if (dir === root)
      break;
  }
  return null;
}
function resolveGo(cwd, filePath, source) {
  const mod = findGoModule(cwd, filePath);
  if (!mod)
    return [];
  if (source !== mod.modulePath && !source.startsWith(`${mod.modulePath}/`)) {
    return [];
  }
  const rel = source === mod.modulePath ? "" : source.slice(mod.modulePath.length + 1);
  return sourceFilesIn(cwd, path2.join(mod.moduleDir, rel), ".go");
}
function javaSourceRoots(cwd, filePath) {
  const root = path2.resolve(cwd);
  const roots = /* @__PURE__ */ new Set();
  for (const c of ["src/main/java", "src/test/java", "src", ""]) {
    roots.add(path2.join(root, c));
  }
  const start = path2.dirname(path2.resolve(filePath));
  for (const dir of walkUpDirs(start, { spelling: true })) {
    if (dir !== start && !isWithin(cwd, dir))
      break;
    roots.add(dir);
    if (dir === root)
      break;
  }
  return [...roots].filter((r) => isDir(r));
}
function resolveJava(cwd, filePath, source) {
  const parts = source.split(".");
  for (const root of javaSourceRoots(cwd, filePath)) {
    const asFile = firstExistingFile(cwd, [
      `${path2.join(root, ...parts)}.java`
    ]);
    if (asFile.length)
      return asFile;
    const asPkg = sourceFilesIn(cwd, path2.join(root, ...parts), ".java");
    if (asPkg.length)
      return asPkg;
    if (parts.length > 1) {
      const dropLast = firstExistingFile(cwd, [
        `${path2.join(root, ...parts.slice(0, -1))}.java`
      ]);
      if (dropLast.length)
        return dropLast;
    }
  }
  return [];
}
function importSourceNameParts(source) {
  return source.match(/[\w$-]+/g) ?? [];
}
function fileAnswerNames(file) {
  return [
    path2.basename(file).split(".")[0] ?? "",
    path2.basename(path2.dirname(file))
  ].flatMap((name) => name.length > 0 ? [name] : []);
}
function importWouldResolveTo(cwd, filePath, languageId, source, gone) {
  assumed = {
    names: new Set(gone.map((file) => path2.basename(file).toLowerCase())),
    keys: new Set(gone.map(normalizeMapKey))
  };
  try {
    const [target] = resolveImportToFiles(cwd, filePath, languageId, source);
    if (target === void 0)
      return void 0;
    return gone.find((file) => normalizeMapKey(file) === target);
  } finally {
    assumed = void 0;
  }
}
function resolveImportToFiles(cwd, filePath, languageId, source) {
  switch (languageId) {
    case "typescript":
    case "tsx":
    case "javascript":
    case "jsts":
      return resolveJsTs(cwd, filePath, source);
    case "c":
    case "cpp":
      return resolveCxx(cwd, filePath, source);
    case "ruby":
      return resolveRelative(cwd, filePath, source, [".rb"]);
    case "zig":
      return resolveRelative(cwd, filePath, source, [".zig"]);
    case "bash":
      return resolveRelative(cwd, filePath, source, [".sh", ".bash"]);
    case "dart":
      return resolveDart(cwd, filePath, source);
    case "python":
      return resolvePython(cwd, filePath, source);
    case "go":
      return resolveGo(cwd, filePath, source);
    case "java":
      return resolveJava(cwd, filePath, source);
    default:
      return [];
  }
}

export {
  getRunnerTimeoutFloorMs,
  RUNTIME_CONFIG,
  scanDocumentContent,
  lineTextAt,
  lspLineTextAt,
  exceedsLspSyncLimits,
  exceedsExplicitQueryLimits,
  isGoSourceFile,
  inOneGoPackage,
  goPackageFiles,
  implicitScopeOf,
  goPackageChangedAt,
  goPackagePeersOf,
  isGoTestFile,
  globalScopeRoleByName,
  globalScopeRoleByText,
  classifyJsTsGlobalScope,
  feedsJsTsGlobalScope,
  notePathAppeared,
  pathBirthtimeMs,
  jsTsCandidatePaths,
  resolveAliasedImport,
  resolveProjectReferenceImport,
  resolvePackageImports,
  resolveWorkspacePackageImport,
  importSourceNameParts,
  fileAnswerNames,
  importWouldResolveTo,
  resolveImportToFiles
};
