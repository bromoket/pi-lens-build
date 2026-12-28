import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  getSourceFiles
} from "./chunk-D6JZ2FEJ.js";
import {
  LANGUAGE_POLICY
} from "./chunk-2TPMGH3W.js";
import {
  readDirEntriesSafe,
  shouldRecurseIntoDir
} from "./chunk-6ASI53AQ.js";
import {
  rootMarkersForFile
} from "./chunk-Z3CXADAH.js";
import {
  getProjectIgnoreMatcher
} from "./chunk-LXWVPSRW.js";
import {
  CODE_KINDS,
  DOTNET_CSHARP_ROOT_MARKERS,
  DOTNET_FSHARP_ROOT_MARKERS,
  KIND_EXTENSIONS,
  LEAN_ROOT_MARKERS,
  TERRAGRUNT_FILENAMES,
  detectFileKind
} from "./chunk-MODSN5ZX.js";
import {
  findNearestDirWithAnyBasename,
  registerWorkspaceTopologyReset
} from "./chunk-TJKH47KH.js";
import {
  direntsHaveMarkerGlobMatch,
  isUnderDir,
  normalizeMapKey,
  realpathOrResolve
} from "./chunk-VKQI3QBW.js";
import {
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

// dist/clients/language-profile.js
import * as fs from "node:fs";
import * as path from "node:path";
var SUPPORTED_FILE_KINDS = Object.keys(KIND_EXTENSIONS);
var PROJECT_MARKERS_BY_KIND = {
  jsts: ["package.json", "tsconfig.json", "jsconfig.json"],
  python: ["pyproject.toml", "requirements.txt", "setup.py", "setup.cfg"],
  go: ["go.mod"],
  rust: ["Cargo.toml"],
  cxx: [
    "compile_commands.json",
    "compile_flags.txt",
    ".clangd",
    "CMakeLists.txt",
    "Makefile",
    "makefile",
    "meson.build",
    "build.ninja"
  ],
  ruby: ["Gemfile", "Rakefile"],
  yaml: [".yamllint", "yamllint.yaml", "yamllint.yml", "pyproject.toml"],
  sql: [".sqlfluff", "pyproject.toml"],
  php: ["composer.json", "composer.lock"],
  prisma: ["schema.prisma", "prisma/schema.prisma"],
  // #2870: `build.gradle.kts` is the Kotlin-DSL spelling of `build.gradle`
  // and marks a Java module just as well — its absence here (and in the
  // `language:java` root rule, clients/tool-cwd.ts) left a `.java` file in a
  // Kotlin-DSL Gradle module resolving to the workspace root, where a
  // polyglot repo's go.mod then claimed it. `kotlin` already lists both
  // spellings; java listed only the Groovy one.
  java: ["pom.xml", "build.gradle", "build.gradle.kts", ".classpath"],
  kotlin: ["build.gradle.kts", "build.gradle", "pom.xml"],
  lean: LEAN_ROOT_MARKERS,
  swift: ["Package.swift"],
  dart: ["pubspec.yaml"],
  elixir: ["mix.exs"],
  cue: ["cue.mod"],
  gleam: ["gleam.toml"],
  terraform: [".terraform.lock.hcl"],
  terragrunt: TERRAGRUNT_FILENAMES,
  nix: ["flake.nix"],
  toml: ["pyproject.toml", "Cargo.toml", "taplo.toml"],
  csharp: DOTNET_CSHARP_ROOT_MARKERS,
  fsharp: DOTNET_FSHARP_ROOT_MARKERS
};
function hasProjectMarker(projectRoot, marker) {
  if (!marker.includes("*"))
    return fs.existsSync(path.join(projectRoot, marker));
  try {
    return direntsHaveMarkerGlobMatch(fs.readdirSync(projectRoot, { withFileTypes: true }), marker);
  } catch {
    return false;
  }
}
var languageProfileCache = new BoundedLruCache(32);
registerWorkspaceTopologyReset(() => languageProfileCache.clear());
function detectProjectLanguageProfile(projectRoot, sourceFiles) {
  if (sourceFiles === void 0) {
    const cached = languageProfileCache.get(normalizeMapKey(projectRoot));
    if (cached)
      return cached;
  }
  const result = computeProjectLanguageProfile(projectRoot, sourceFiles);
  if (sourceFiles === void 0) {
    languageProfileCache.set(normalizeMapKey(projectRoot), result);
  }
  return result;
}
function computeProjectLanguageProfile(projectRoot, sourceFiles) {
  const present = Object.fromEntries(SUPPORTED_FILE_KINDS.map((kind) => [kind, false]));
  const counts = {};
  const configured = {};
  for (const [kind, markers] of Object.entries(PROJECT_MARKERS_BY_KIND)) {
    if (!markers)
      continue;
    for (const marker of markers) {
      if (hasProjectMarker(projectRoot, marker)) {
        present[kind] = true;
        configured[kind] = true;
        break;
      }
    }
  }
  let files = sourceFiles;
  if (!files) {
    try {
      files = getSourceFiles(projectRoot, true);
    } catch {
      files = [];
    }
  }
  for (const file of files) {
    const kind = detectFileKind(file);
    if (!kind)
      continue;
    present[kind] = true;
    counts[kind] = (counts[kind] ?? 0) + 1;
  }
  const detectedKinds = SUPPORTED_FILE_KINDS.filter((kind) => present[kind]);
  return {
    present,
    configured,
    counts,
    detectedKinds
  };
}
function getDefaultStartupTools(profile) {
  const tools = /* @__PURE__ */ new Set();
  for (const kind of Object.keys(LANGUAGE_POLICY)) {
    if (!profile.present[kind])
      continue;
    const defaults = LANGUAGE_POLICY[kind].startup?.defaults ?? [];
    for (const tool of defaults) {
      if (LANGUAGE_POLICY[kind].startup?.heavyScansRequireConfig && !profile.configured[kind]) {
        continue;
      }
      tools.add(tool);
    }
  }
  return [...tools];
}
function resolveLanguageRootForFile(filePath, workspaceRoot) {
  const absoluteFilePath = path.resolve(filePath);
  const startDir = path.dirname(realpathOrResolve(absoluteFilePath));
  const kind = detectFileKind(absoluteFilePath);
  if (!kind)
    return path.resolve(workspaceRoot);
  const markers = rootMarkersForFile(absoluteFilePath);
  if (!markers || markers.length === 0) {
    return path.resolve(workspaceRoot);
  }
  const found = findNearestDirWithAnyBasename(startDir, markers);
  if (!found)
    return path.resolve(workspaceRoot);
  const workspace = path.resolve(workspaceRoot);
  return isUnderDir(found, workspace) ? found : workspace;
}
var WARMUP_SOURCE_EXTS = new Set(SUPPORTED_FILE_KINDS.flatMap((kind) => KIND_EXTENSIONS[kind]));
var WARMUP_CODE_EXTS = new Set(SUPPORTED_FILE_KINDS.filter((kind) => CODE_KINDS.has(kind)).flatMap((kind) => KIND_EXTENSIONS[kind]));
var MAX_WARMUP_SOURCE_FILES = 2500;
var MATCHED_FILES_CEILING_FACTOR = 10;
async function collectSourceFilesForWarmup(rootDir, maxFiles = MAX_WARMUP_SOURCE_FILES, yieldEvery = 100) {
  const root = path.resolve(rootDir);
  const ignoreMatcher = getProjectIgnoreMatcher(root);
  await ignoreMatcher.ensureTrackedIndex();
  const stack = [root];
  const codeOut = [];
  const nonCodeOut = [];
  let matchedSeen = 0;
  let processedSinceYield = 0;
  walk: while (stack.length > 0) {
    const current = stack.pop();
    if (!current)
      continue;
    const entries = readDirEntriesSafe(current);
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        if (!shouldRecurseIntoDir(entry, fullPath, {
          ignoreMatcher,
          followSymlinks: true
        })) {
          continue;
        }
        stack.push(fullPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (!WARMUP_SOURCE_EXTS.has(ext))
          continue;
        if (ignoreMatcher.isIgnored(fullPath, false))
          continue;
        matchedSeen += 1;
        const bucket = WARMUP_CODE_EXTS.has(ext) ? codeOut : nonCodeOut;
        if (bucket.length < maxFiles)
          bucket.push(fullPath);
        if (codeOut.length >= maxFiles || matchedSeen >= MATCHED_FILES_CEILING_FACTOR * maxFiles) {
          break walk;
        }
      }
      if (++processedSinceYield % yieldEvery === 0) {
        await new Promise((resolve2) => setImmediate(resolve2));
      }
    }
  }
  return [...codeOut, ...nonCodeOut];
}
async function detectProjectLanguageProfileAsync(projectRoot) {
  const cached = languageProfileCache.get(normalizeMapKey(projectRoot));
  if (cached)
    return cached;
  const files = await collectSourceFilesForWarmup(projectRoot);
  const result = detectProjectLanguageProfile(projectRoot, files);
  languageProfileCache.set(normalizeMapKey(projectRoot), result);
  return result;
}

export {
  SUPPORTED_FILE_KINDS,
  detectProjectLanguageProfile,
  getDefaultStartupTools,
  resolveLanguageRootForFile,
  WARMUP_SOURCE_EXTS,
  collectSourceFilesForWarmup,
  detectProjectLanguageProfileAsync
};
