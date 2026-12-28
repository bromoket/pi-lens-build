import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  readProjectJson
} from "./chunk-532IIGQB.js";
import {
  findGoverningTsconfigDir,
  getDirectoryMarkers,
  registerWorkspaceTopologyReset
} from "./chunk-TJKH47KH.js";
import {
  BoundedLruCache
} from "./chunk-J3JEGRZN.js";

// dist/clients/review-graph/tsconfig-paths.js
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
var cache = new BoundedLruCache(64);
var referencesCache = new BoundedLruCache(64);
var packageImportOptionsCache = new BoundedLruCache(64);
registerWorkspaceTopologyReset(() => {
  cache.clear();
  referencesCache.clear();
  packageImportOptionsCache.clear();
});
function stripTrailingCommas(content) {
  let output = "";
  let inString = false;
  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    if (inString) {
      output += char;
      if (char === "\\") {
        output += content[i + 1] ?? "";
        i++;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }
    if (char === '"') {
      inString = true;
      output += char;
      continue;
    }
    if (char === ",") {
      let lookahead = i + 1;
      while (lookahead < content.length && /\s/.test(content[lookahead] ?? "")) {
        lookahead++;
      }
      const next = content[lookahead];
      if (next === "}" || next === "]")
        continue;
    }
    output += char;
  }
  return output;
}
function parseJsonc(content) {
  let output = "";
  let inString = false;
  let escaped = false;
  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    const next = content[i + 1];
    if (inString) {
      output += char;
      if (escaped)
        escaped = false;
      else if (char === "\\")
        escaped = true;
      else if (char === '"')
        inString = false;
      continue;
    }
    if (char === '"') {
      inString = true;
      output += char;
    } else if (char === "/" && next === "/") {
      while (i < content.length && content[i] !== "\n")
        i++;
      output += "\n";
    } else if (char === "/" && next === "*") {
      i += 2;
      while (i < content.length && !(content[i] === "*" && content[i + 1] === "/"))
        i++;
      i++;
    } else {
      output += char;
    }
  }
  return JSON.parse(stripTrailingCommas(output));
}
function configSignature(configPath) {
  try {
    const stat = fs.statSync(configPath);
    return `${stat.mtimeMs}:${stat.size}`;
  } catch {
    return "missing";
  }
}
function configDependencyPaths(configPath) {
  const paths = /* @__PURE__ */ new Set();
  const visit = (currentPath) => {
    const normalized = path.resolve(currentPath);
    if (paths.has(normalized))
      return;
    paths.add(normalized);
    const read = readProjectJson(normalized, parseJsonc);
    if (read.kind !== "ok")
      return;
    const json = read.value;
    if (typeof json.extends === "string") {
      const parent = resolveExtends(normalized, json.extends);
      if (parent)
        visit(parent);
    }
    for (const reference of json.references ?? []) {
      if (typeof reference?.path !== "string")
        continue;
      const referenced = resolveReferenceConfig(normalized, reference.path);
      if (referenced)
        visit(referenced);
    }
  };
  visit(configPath);
  return [...paths].sort((a, b) => a.localeCompare(b));
}
function dependencySignature(configPath) {
  return configDependencyPaths(configPath).map((dependency) => `${dependency}:${configSignature(dependency)}`).join("|");
}
function resolveExtends(configPath, value) {
  if (!value.startsWith("."))
    return void 0;
  const resolved = path.resolve(path.dirname(configPath), value);
  return resolved.toLowerCase().endsWith(".json") ? resolved : `${resolved}.json`;
}
function readConfig(configPath, seen) {
  const normalized = path.resolve(configPath);
  if (seen.has(normalized))
    return void 0;
  seen.add(normalized);
  const read = readProjectJson(normalized, parseJsonc);
  if (read.kind !== "ok")
    return void 0;
  const json = read.value;
  let inherited;
  if (typeof json.extends === "string") {
    const parentPath = resolveExtends(normalized, json.extends);
    if (parentPath)
      inherited = readConfig(parentPath, seen);
  }
  const options = json.compilerOptions;
  const baseUrl = typeof options?.baseUrl === "string" ? path.resolve(path.dirname(normalized), options.baseUrl) : inherited?.baseUrl ?? path.dirname(normalized);
  const paths = options?.paths && typeof options.paths === "object" ? Object.fromEntries(Object.entries(options.paths).map(([pattern, targets]) => [
    pattern,
    Array.isArray(targets) ? targets.map((target) => path.resolve(baseUrl, target)) : targets
  ])) : inherited?.paths;
  const rootDir = typeof options?.rootDir === "string" ? path.resolve(path.dirname(normalized), options.rootDir) : inherited?.rootDir;
  const outDir = typeof options?.outDir === "string" ? path.resolve(path.dirname(normalized), options.outDir) : inherited?.outDir;
  const customConditions = Array.isArray(options?.customConditions) ? options.customConditions : inherited?.customConditions;
  const include = Array.isArray(json.include) ? json.include.filter((value) => typeof value === "string") : inherited?.include;
  const references = Array.isArray(json.references) ? json.references.map((reference) => reference?.path).filter((value) => typeof value === "string" && value.startsWith(".")) : [];
  return {
    baseUrl,
    paths,
    rootDir,
    outDir,
    customConditions,
    include,
    references
  };
}
function resolveReferenceConfig(configPath, value) {
  const target = path.resolve(path.dirname(configPath), value);
  try {
    if (fs.statSync(target).isDirectory()) {
      return getDirectoryMarkers(target).tsconfigPath;
    }
    if (fs.statSync(target).isFile())
      return target;
  } catch {
    return void 0;
  }
  return void 0;
}
function includeRoot(configDir, pattern) {
  const wildcard = pattern.search(/[*?]/);
  const prefix = wildcard === -1 ? pattern : pattern.slice(0, wildcard);
  const trimmed = prefix.replace(/[\\/]+$/, "");
  if (!trimmed)
    return void 0;
  const resolved = path.resolve(configDir, trimmed);
  return path.extname(resolved) ? path.dirname(resolved) : resolved;
}
function firstSourceEntry(configPath, parsed) {
  const configDir = path.dirname(configPath);
  const roots = [
    ...parsed.rootDir ? [parsed.rootDir] : [],
    ...(parsed.include ?? []).map((pattern) => includeRoot(configDir, pattern)).filter((value) => value !== void 0)
  ];
  const candidates = [
    ...roots.flatMap((root) => [
      path.join(root, "index.ts"),
      path.join(root, "index.tsx")
    ]),
    path.join(configDir, "src", "index.ts"),
    path.join(configDir, "src", "index.tsx"),
    path.join(configDir, "index.ts"),
    path.join(configDir, "index.tsx")
  ];
  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isFile())
        return candidate;
    } catch {
    }
  }
  return void 0;
}
function collectReferencedProjects(configPath, result, visited) {
  const normalized = path.resolve(configPath);
  if (visited.has(normalized))
    return;
  visited.add(normalized);
  const parsed = readConfig(normalized, /* @__PURE__ */ new Set());
  if (!parsed)
    return;
  for (const reference of parsed.references) {
    const referencedConfig = resolveReferenceConfig(normalized, reference);
    if (!referencedConfig)
      continue;
    const referenced = readConfig(referencedConfig, /* @__PURE__ */ new Set());
    if (referenced) {
      const packageJsonPath = getDirectoryMarkers(path.dirname(referencedConfig)).packageJsonPath;
      const entry = firstSourceEntry(referencedConfig, referenced);
      if (packageJsonPath && entry) {
        const pkg = readProjectJson(packageJsonPath);
        const name = pkg.kind === "ok" ? pkg.value?.name : void 0;
        if (typeof name === "string" && !result.has(name)) {
          result.set(name, entry);
        }
      }
    }
    collectReferencedProjects(referencedConfig, result, visited);
  }
}
function parseTsconfigPaths(cwd, homeDir = os.homedir()) {
  const normalizedCwd = path.resolve(cwd);
  const configDir = findGoverningTsconfigDir(normalizedCwd, homeDir);
  const configPath = configDir ? path.join(configDir, "tsconfig.json") : "";
  const signature = configPath ? dependencySignature(configPath) : "missing";
  const key = `${normalizedCwd}|${configPath}|${signature}`;
  const cached = cache.get(key);
  if (cached)
    return cached;
  if (!configDir) {
    cache.set(key, []);
    return [];
  }
  const parsed = readConfig(path.join(configDir, "tsconfig.json"), /* @__PURE__ */ new Set());
  const matchers = Object.entries(parsed?.paths ?? {}).filter((entry) => Array.isArray(entry[1]) && entry[1].every((target) => typeof target === "string")).map(([pattern, targets]) => {
    const star = pattern.indexOf("*");
    return {
      pattern,
      prefix: star === -1 ? pattern : pattern.slice(0, star),
      suffix: star === -1 ? "" : pattern.slice(star + 1),
      targets
    };
  }).sort((a, b) => b.prefix.length - a.prefix.length);
  cache.set(key, matchers);
  return matchers;
}
function aliasedImportTargets(specifier, importerDir) {
  for (const matcher of parseTsconfigPaths(importerDir)) {
    if (!specifier.startsWith(matcher.prefix) || !specifier.endsWith(matcher.suffix))
      continue;
    const wildcard = specifier.slice(matcher.prefix.length, specifier.length - matcher.suffix.length);
    if (!matcher.pattern.includes("*") && wildcard)
      continue;
    return matcher.targets.map((target) => target.replaceAll("*", wildcard));
  }
  return [];
}
function referencedProjectImportTarget(specifier, importerDir) {
  const normalizedImporterDir = path.resolve(importerDir);
  const governingDir = findGoverningTsconfigDir(normalizedImporterDir);
  const governingPath = governingDir ? path.join(governingDir, "tsconfig.json") : "";
  const key = `${normalizedImporterDir}|${governingPath}|${governingPath ? dependencySignature(governingPath) : "missing"}`;
  let projects = referencesCache.get(key);
  if (!projects) {
    projects = /* @__PURE__ */ new Map();
    const configDir = governingDir;
    if (configDir) {
      collectReferencedProjects(path.join(configDir, "tsconfig.json"), projects, /* @__PURE__ */ new Set());
    }
    referencesCache.set(key, projects);
  }
  return projects.get(specifier);
}
function tsconfigPackageImportOptions(importerDir, homeDir = os.homedir()) {
  const normalizedDir = path.resolve(importerDir);
  const configDir = findGoverningTsconfigDir(normalizedDir, homeDir);
  const configPath = configDir ? path.join(configDir, "tsconfig.json") : "";
  const signature = configPath ? dependencySignature(configPath) : "missing";
  const key = `${normalizedDir}|${configPath}|${signature}`;
  const cached = packageImportOptionsCache.get(key);
  if (cached)
    return cached;
  const options = configDir ? (() => {
    const parsed = readConfig(configPath, /* @__PURE__ */ new Set());
    return {
      customConditions: parsed?.customConditions ?? [],
      ...parsed?.rootDir ? { rootDir: parsed.rootDir } : {},
      ...parsed?.outDir ? { outDir: parsed.outDir } : {}
    };
  })() : { customConditions: [] };
  packageImportOptionsCache.set(key, options);
  return options;
}

export {
  parseJsonc,
  aliasedImportTargets,
  referencedProjectImportTarget,
  tsconfigPackageImportOptions
};
