import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  PROJECT_ROOT_MARKERS
} from "./chunk-G3PMMTF3.js";
import {
  parseJsonc
} from "./chunk-A5XQFQVI.js";
import {
  hasTomlTable,
  normalizeToml
} from "./chunk-TDCTDGP6.js";
import {
  load
} from "./chunk-WHH2H52H.js";
import {
  createGenerationMap,
  createGenerationSource
} from "./chunk-MSTUA23N.js";
import {
  ProjectJsonEncodingError,
  readJsonCache,
  readProjectJson
} from "./chunk-VSDBQ5L4.js";
import {
  getDegradationLedgerGeneration,
  logExtension,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import {
  DOTNET_CSHARP_ROOT_MARKERS,
  DOTNET_FSHARP_ROOT_MARKERS,
  LEAN_ROOT_MARKERS,
  TERRAGRUNT_FILENAMES,
  detectFileKind
} from "./chunk-SMF6QWNB.js";
import {
  findNearestMarkerRoot,
  isAtOrAboveHomeDir,
  isRealGitMarker,
  isUnderDir,
  isWindowsPath,
  nameMatchesMarkerGlob,
  normalizeEphemeralMapKey,
  pathsEqual,
  realpathOrResolve,
  toPosix,
  walkUpDirs
} from "./chunk-5LTTHVGG.js";

// dist/clients/tool-config-presence.js
import * as fs2 from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

// dist/clients/dispatch/runners/utils.js
import * as fs from "node:fs";
function readFileContent(filePath) {
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return void 0;
  }
}

// dist/clients/tool-config-presence.js
var MARKDOWNLINT_CONFIG_FAMILIES = [
  [
    ".markdownlint-cli2.jsonc",
    ".markdownlint-cli2.yaml",
    ".markdownlint-cli2.cjs",
    ".markdownlint-cli2.mjs",
    ".markdownlint-cli2.yml"
  ],
  [
    ".markdownlint.jsonc",
    ".markdownlint.json",
    ".markdownlint.yaml",
    ".markdownlint.yml",
    ".markdownlint.cjs",
    ".markdownlint.mjs"
  ]
];
var TOOL_CONFIG_SPECS = {
  // #5840: the markers that choose a language server, not merely mark a
  // project. `deno.json` already makes the TypeScript server step aside for
  // deno (`DenoExcludeRoot`); pyright reads `pyrightconfig.json` and
  // `[tool.pyright]`. A `languages.<id>.lsp` entry with
  // `apply: "unconfigured"` steps aside when the project has one.
  deno: { files: ["deno.json", "deno.jsonc"] },
  pyright: {
    files: ["pyrightconfig.json"],
    tomlTables: [{ file: "pyproject.toml", table: String.raw`tool\.pyright` }]
  },
  detekt: {
    files: [
      "detekt.yml",
      ".detekt.yml",
      path.join("config", "detekt", "detekt.yml"),
      path.join("detekt", "detekt.yml")
    ]
  },
  // tflint ships built-in rules and runs without config, so `.tflint.hcl` is
  // the project electing it, not a prerequisite. It resolves config from its
  // own working directory and never walks parents, so the runner hands the
  // found file over with `--config`.
  tflint: { files: [".tflint.hcl"] },
  black: {
    tomlTables: [{ file: "pyproject.toml", table: String.raw`tool\.black` }],
    dependency: { names: ["black"], files: ["requirements.txt", "Pipfile"] }
  },
  // Ruff ignores a `pyproject.toml` without `[tool.ruff]` (measured, see
  // `python-environment.ts`), so the table is the evidence.
  ruff: {
    files: ["ruff.toml", ".ruff.toml"],
    tomlTables: [{ file: "pyproject.toml", table: String.raw`tool\.ruff` }]
  },
  sqlfluff: {
    files: [".sqlfluff"],
    tomlTables: [{ file: "pyproject.toml", table: String.raw`tool\.sqlfluff` }],
    iniSections: [
      { file: "setup.cfg", section: "sqlfluff" },
      { file: "tox.ini", section: "sqlfluff" }
    ],
    dependency: {
      names: ["sqlfluff"],
      files: ["requirements.txt", "Pipfile", "pyproject.toml"]
    }
  },
  yamllint: {
    files: [".yamllint", ".yamllint.yml", ".yamllint.yaml"],
    tomlTables: [{ file: "pyproject.toml", table: String.raw`tool\.yamllint` }],
    iniSections: [
      { file: "setup.cfg", section: "yamllint" },
      { file: "tox.ini", section: "yamllint" }
    ],
    dependency: {
      names: ["yamllint"],
      files: ["requirements.txt", "Pipfile", "pyproject.toml"]
    }
  },
  mypy: {
    files: ["mypy.ini", ".mypy.ini"],
    tomlTables: [{ file: "pyproject.toml", table: String.raw`tool\.mypy` }],
    iniSections: [{ file: "setup.cfg", section: "mypy" }]
  },
  // The Mix project descriptor, the evidence credo and `mix compile` need.
  mix: { files: ["mix.exs"], exactDir: true },
  // shfmt's only config source, and the formatters' indentation opt-out.
  editorconfig: { files: [".editorconfig"] },
  // Flat configs resolve like ESLint itself: every ancestor, past an
  // intermediate package.json (#3017, shape 39); the legacy forms keep the
  // per-package boundary.
  eslint: {
    files: [
      "eslint.config.js",
      "eslint.config.mjs",
      "eslint.config.cjs",
      "eslint.config.ts",
      "eslint.config.mts",
      "eslint.config.cts"
    ],
    withinNearestPackage: {
      files: [
        ".eslintrc",
        ".eslintrc.js",
        ".eslintrc.cjs",
        ".eslintrc.json",
        ".eslintrc.yaml",
        ".eslintrc.yml"
      ],
      jsonFields: [{ file: "package.json", field: "eslintConfig" }]
    }
  },
  // `biome.jsonc` is probed first, so it wins where both names sit in one
  // directory. No caller reads the biome match's file; presence is the answer.
  biome: { files: ["biome.jsonc", "biome.json"] },
  stylelint: {
    files: [
      ".stylelintrc",
      ".stylelintrc.json",
      ".stylelintrc.jsonc",
      ".stylelintrc.yaml",
      ".stylelintrc.yml",
      ".stylelintrc.js",
      ".stylelintrc.cjs",
      "stylelint.config.js",
      "stylelint.config.cjs",
      "stylelint.config.mjs"
    ],
    jsonFields: [{ file: "package.json", field: "stylelint" }]
  },
  markdownlint: {
    files: [...MARKDOWNLINT_CONFIG_FAMILIES.flat(), ".markdownlintrc"]
  },
  "golangci-lint": {
    files: [
      ".golangci.yml",
      ".golangci.yaml",
      ".golangci.toml",
      ".golangci.json"
    ]
  },
  phpstan: {
    files: ["phpstan.neon", "phpstan.neon.dist", "phpstan.dist.neon"]
  },
  // Vite+ (oxfmt / oxlint through `vp`): its own file, the package as a
  // dependency, or a Vite config importing it.
  vitePlus: {
    files: ["vite-plus.json"],
    dependency: {
      names: ["vite-plus", "@voidzero-dev/vite-plus-core"],
      files: ["package.json"]
    },
    sourceImports: {
      files: [
        "vite.config.ts",
        "vite.config.mts",
        "vite.config.cts",
        "vite.config.js",
        "vite.config.mjs",
        "vite.config.cjs"
      ],
      // The core package is Vite+ too: master matched it by substring.
      modules: ["vite-plus", "@voidzero-dev/vite-plus-core"]
    }
  },
  // SpotBugs and javac ask whether a Maven/Gradle descriptor is in scope.
  javaBuild: {
    files: [
      "pom.xml",
      "build.gradle",
      "build.gradle.kts",
      "settings.gradle",
      "settings.gradle.kts"
    ]
  },
  vale: { files: [".vale.ini"] },
  shellcheck: { files: [".shellcheckrc"] },
  prettier: {
    files: [
      ".prettierrc",
      ".prettierrc.json",
      ".prettierrc.yml",
      ".prettierrc.yaml",
      ".prettierrc.js",
      ".prettierrc.cjs",
      ".prettierrc.mjs",
      "prettier.config.js",
      "prettier.config.cjs",
      "prettier.config.mjs",
      "prettier.config.ts"
    ],
    // The key being there is the election, even as `false` or `null`.
    jsonFields: [{ file: "package.json", field: "prettier", anyValue: true }]
  },
  rubocop: {
    files: [".rubocop.yml", ".rubocop.yaml"],
    dependency: { names: ["rubocop"], files: ["Gemfile"] }
  },
  // `standard` is the gem standardrb ships as.
  standardrb: { dependency: { names: ["standard"], files: ["Gemfile"] } },
  // The published package is `oxfmt`; the scoped name does not exist on npm,
  // and stays for forward-compat.
  oxfmt: {
    files: ["oxfmt.toml", ".oxfmtrc.json"],
    dependency: {
      names: ["oxfmt", "@oxc-project/oxfmt"],
      files: ["package.json"]
    },
    also: ["vitePlus"]
  },
  // Per https://oxc.rs/docs/guide/usage/linter/config.html, oxlint
  // auto-discovers these names (`oxlint.json` is the legacy one). Nearest
  // config by location, so a package.json never bounds the walk (#3017).
  oxlint: {
    files: [
      ".oxlintrc.json",
      ".oxlintrc.jsonc",
      "oxlint.json",
      "oxlint.config.ts",
      "oxlint.config.mts"
    ],
    also: ["vitePlus"]
  },
  "clang-format": { files: [".clang-format", "_clang-format"] },
  "php-cs-fixer": { files: [".php-cs-fixer.php", ".php-cs-fixer.dist.php"] },
  stylua: { files: ["stylua.toml", ".stylua.toml"] },
  ocamlformat: { files: [".ocamlformat"] },
  // google-java-format has no config file of its own: `.editorconfig` is the
  // common Java project signal, `.google-java-format` the explicit marker.
  "google-java-format": { files: [".google-java-format", ".editorconfig"] },
  cljfmt: { files: [".cljfmt.edn", "cljfmt.edn", ".cljfmt"] },
  "cmake-format": {
    files: [
      ".cmake-format",
      ".cmake-format.yaml",
      ".cmake-format.yml",
      ".cmake-format.json",
      ".cmake-format.py",
      "cmake-format.yaml",
      "cmake-format.yml"
    ]
  },
  // The settings file `Invoke-Formatter -Settings` takes (#1572); the runner
  // hands the found file over, so the hit's `file` is the path.
  psscriptanalyzer: {
    files: ["PSScriptAnalyzerSettings.psd1", "ScriptAnalyzerSettings.psd1"]
  },
  csharpier: {
    files: [
      ".csharpierrc",
      ".csharpierrc.json",
      ".csharpierrc.yaml",
      ".csharpierrc.yml"
    ]
  },
  // Ormolu has no general settings file; `.ormolu` carries fixity declarations.
  ormolu: { files: [".ormolu"] },
  taplo: { files: ["taplo.toml", ".taplo.toml"] },
  // `terraform fmt` is unconfigurable; `.terraform.lock.hcl` (written only by
  // `terraform init`) marks a directory the user set up as a Terraform root.
  terraform: { files: [".terraform.lock.hcl"] },
  swiftformat: { files: [".swiftformat"] },
  // Fantomas reads `.editorconfig` (`fsharp_*` keys) and `.fantomasignore`.
  fantomas: { files: [".fantomasignore", ".editorconfig"] },
  // `.formatter.exs` is what `mix format` reads project config from.
  mixFormat: { files: [".formatter.exs"] },
  // ktfmt has no native config file; these are pi-lens opt-in markers. The
  // other ktfmt evidence (a Spotless block, a Gradle mention) is a value read
  // in `tool-policy.ts`, which climbs `toolConfigDirs`.
  ktfmt: { files: [".ktfmt", ".ktfmt.kts"] }
};
function normalizeDistributionName(name) {
  return name.toLowerCase().replace(/[-_.]+/g, "-");
}
var REQUIREMENT_NAME = /^\s*([A-Za-z0-9](?:[A-Za-z0-9._-]*[A-Za-z0-9])?)\s*(?:\[[^\]]*\])?\s*(?:$|[<>=!~;@(,\s])/;
function requirementName(requirement) {
  const match = REQUIREMENT_NAME.exec(requirement);
  return match ? normalizeDistributionName(match[1] ?? "") : void 0;
}
function requirementsNames(content) {
  const names = [];
  for (const raw of content.replace(/^﻿/, "").split(/\r?\n/)) {
    const line = raw.replace(/(^|\s)#.*$/, "").trim();
    if (line === "" || line.startsWith("-"))
      continue;
    const name = requirementName(line);
    if (name)
      names.push(name);
  }
  return names;
}
var TOML_TABLE_HEADING = /^[ \t]*\[([^[\]]+)\][ \t]*$/;
var TOML_KEY_LINE = /^[ \t]*("[^"]+"|'[^']+'|[A-Za-z0-9_.-]+)[ \t]*=[ \t]*(.*)$/;
function bracketDelta(text) {
  let depth = 0;
  let quote;
  for (const ch of text) {
    if (quote) {
      if (ch === quote)
        quote = void 0;
    } else if (ch === '"' || ch === "'")
      quote = ch;
    else if (ch === "[")
      depth += 1;
    else if (ch === "]")
      depth -= 1;
  }
  return depth;
}
function tomlEntries(content) {
  const entries = [];
  const lines = normalizeToml(content).split("\n");
  let table = "";
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (/^[ \t]*\[\[/.test(line)) {
      table = "";
      continue;
    }
    const heading = TOML_TABLE_HEADING.exec(line);
    if (heading) {
      table = (heading[1] ?? "").replace(/["'\s]/g, "");
      continue;
    }
    const keyLine = TOML_KEY_LINE.exec(line);
    if (!keyLine)
      continue;
    let value = keyLine[2] ?? "";
    let depth = bracketDelta(value);
    while (depth > 0 && i + 1 < lines.length) {
      i += 1;
      value += `
${lines[i] ?? ""}`;
      depth += bracketDelta(lines[i] ?? "");
    }
    entries.push({
      table,
      key: (keyLine[1] ?? "").replace(/^["']|["']$/g, ""),
      value
    });
  }
  return entries;
}
function quotedStrings(value) {
  return [...value.matchAll(/"((?:[^"\\]|\\.)*)"|'([^']*)'/g)].map((m) => m[1] ?? m[2] ?? "");
}
var POETRY_DEPENDENCY_TABLE = /^tool\.poetry(?:\.group\.[^.]+)?\.(?:dev-)?dependencies$/;
function pyprojectDependencyNames(content) {
  const names = [];
  for (const { table, key, value } of tomlEntries(content)) {
    if (POETRY_DEPENDENCY_TABLE.test(table)) {
      names.push(normalizeDistributionName(key));
    } else if (table === "project" && key === "dependencies" || table === "tool.uv" && key === "dev-dependencies" || table === "project.optional-dependencies" || table === "dependency-groups") {
      for (const text of quotedStrings(value)) {
        const name = requirementName(text);
        if (name)
          names.push(name);
      }
    }
  }
  return names;
}
function gemfileNames(content) {
  return content.split(/\r?\n/).flatMap((line) => {
    const match = /^\s*gem\s*\(?\s*["']([^"']+)["']/.exec(line);
    return match?.[1] ? [match[1]] : [];
  });
}
function pipfileNames(content) {
  return tomlEntries(content).flatMap(({ table, key }) => table === "packages" || table === "dev-packages" ? [normalizeDistributionName(key)] : []);
}
function readPackageJson(file) {
  return readJsonCache(file, (parsed) => typeof parsed === "object" && parsed !== null ? parsed : void 0);
}
function packageJsonNames(file) {
  const pkg = readPackageJson(file);
  if (!pkg)
    return [];
  return ["dependencies", "devDependencies"].flatMap((group) => {
    const table = pkg[group];
    return typeof table === "object" && table !== null ? Object.entries(table).flatMap(([name, spec]) => spec ? [name] : []) : [];
  });
}
function blankJsComments(source) {
  let out = "";
  let quote;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i] ?? "";
    const next = source[i + 1];
    if (quote) {
      out += ch;
      if (ch === "\\")
        out += source[++i] ?? "";
      else if (ch === quote)
        quote = void 0;
    } else if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      out += ch;
    } else if (ch === "/" && next === "/") {
      while (i < source.length && source[i] !== "\n")
        i++;
      out += "\n";
    } else if (ch === "/" && next === "*") {
      const end = source.indexOf("*/", i + 2);
      i = end === -1 ? source.length : end + 1;
      out += " ";
    } else
      out += ch;
  }
  return out;
}
function importsModule(source, modules) {
  const alternation = modules.map((module) => module.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&")).join("|");
  return new RegExp(String.raw`(?:\bfrom|\bimport|\brequire)\s*\(?\s*["'](?:${alternation})(?:/[^"']*)?["']`).test(blankJsComments(source));
}
function dependencyNames(file, candidate) {
  if (file === "package.json")
    return packageJsonNames(candidate);
  const content = readFileContent(candidate);
  if (content === void 0)
    return [];
  switch (file) {
    case "requirements.txt":
      return requirementsNames(content);
    case "Pipfile":
      return pipfileNames(content);
    case "pyproject.toml":
      return pyprojectDependencyNames(content);
    case "Gemfile":
      return gemfileNames(content);
  }
}
function hasIniSection(content, section) {
  return new RegExp(`^[ \\t]*\\[${section}\\][ \\t]*(?:[#;].*)?$`, "m").test(content);
}
function findInDir(spec, dir) {
  for (const name of spec.files ?? []) {
    const candidate = path.join(dir, name);
    if (fs2.existsSync(candidate)) {
      return { file: candidate, dir, source: "file" };
    }
  }
  for (const { file, table } of spec.tomlTables ?? []) {
    const candidate = path.join(dir, file);
    const content = readFileContent(candidate);
    if (content !== void 0 && hasTomlTable(content, table)) {
      return { file: candidate, dir, source: "toml-table" };
    }
  }
  for (const { file, section } of spec.iniSections ?? []) {
    const candidate = path.join(dir, file);
    const content = readFileContent(candidate);
    if (content !== void 0 && hasIniSection(content, section)) {
      return { file: candidate, dir, source: "ini-section" };
    }
  }
  for (const { file, field, anyValue } of spec.jsonFields ?? []) {
    const candidate = path.join(dir, file);
    const pkg = readPackageJson(candidate);
    if (anyValue ? pkg && Object.hasOwn(pkg, field) : pkg?.[field]) {
      return { file: candidate, dir, source: "json-field" };
    }
  }
  if (spec.dependency) {
    for (const file of spec.dependency.files) {
      const wanted = spec.dependency.names;
      const candidate = path.join(dir, file);
      if (dependencyNames(file, candidate).some((name) => wanted.includes(name))) {
        return { file: candidate, dir, source: "dependency" };
      }
    }
  }
  for (const file of spec.sourceImports?.files ?? []) {
    const candidate = path.join(dir, file);
    const content = readFileContent(candidate);
    if (content !== void 0 && importsModule(content, spec.sourceImports?.modules ?? [])) {
      return { file: candidate, dir, source: "import" };
    }
  }
  return void 0;
}
function findToolConfig(tool, startDir, options = {}) {
  const spec = TOOL_CONFIG_SPECS[tool];
  const own = climbForSpec(spec, startDir, options);
  if (own)
    return own;
  for (const other of spec.also ?? []) {
    const hit = findToolConfig(other, startDir, options);
    if (hit)
      return hit;
  }
  return void 0;
}
function* toolConfigDirs(startDir, options = {}) {
  const home = realpathOrResolve(options.homeDir ?? os.homedir());
  const ceiling = options.ceiling === void 0 ? void 0 : realpathOrResolve(options.ceiling);
  for (const dir of walkUpDirs(startDir)) {
    yield dir;
    if (pathsEqual(dir, home))
      return;
    if (ceiling !== void 0 && pathsEqual(dir, ceiling))
      return;
  }
}
var MARKDOWNLINT_RULES_PARSERS = /* @__PURE__ */ new Map([
  [".json", "json"],
  [".jsonc", "json"],
  [".yaml", "yaml"],
  [".yml", "yaml"],
  [".cjs", "executable"],
  [".mjs", "executable"]
]);
function readMarkdownlintRulesConfig(configPath, parse2) {
  const unparseable = "the markdownlint rules config cannot be parsed";
  let stage = "read";
  let parsed;
  try {
    if (fs2.statSync(configPath).size > 1024 * 1024) {
      return {
        ok: false,
        reason: "the markdownlint rules config exceeds the 1 MiB admission cap"
      };
    }
    if (parse2 === "executable")
      return { ok: true, parsed: void 0 };
    if (parse2 === "json") {
      const read = readProjectJson(configPath, (text) => parseJsonc(text));
      if (read.kind === "missing") {
        throw new Error("the file was removed after the size check");
      }
      if (read.kind !== "ok") {
        stage = read.kind === "error" && read.sourceText === void 0 ? "read" : "parse";
        throw read.error;
      }
      parsed = read.value;
    } else {
      const content = fs2.readFileSync(configPath, "utf8");
      stage = "parse";
      parsed = load(content);
    }
  } catch (err) {
    const reason = err instanceof ProjectJsonEncodingError ? `the markdownlint rules config is ${err.encoding}, not UTF-8; re-save it as UTF-8` : stage === "parse" ? unparseable : `failed to read markdownlint-cli2 config: ${err instanceof Error ? err.message : String(err)}`;
    recordDegradationOnce({
      kind: "autofix-agreement-unavailable",
      subject: "node:markdownlint",
      reason
    });
    return { ok: false, reason };
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    recordDegradationOnce({
      kind: "autofix-agreement-unavailable",
      subject: "node:markdownlint",
      reason: unparseable
    });
    return { ok: false, reason: unparseable };
  }
  return { ok: true, parsed };
}
function isPlainCli2Target(target) {
  return /^[\p{L}\p{M}\p{N}_./ @-]+$/u.test(toPosix(target));
}
function markdownlintTargetScope(cwd, target) {
  const unchanged = { flags: [], excludes: [] };
  if (!isPlainCli2Target(target))
    return unchanged;
  const name = MARKDOWNLINT_CONFIG_FAMILIES[0].find((file) => fs2.existsSync(path.join(cwd, file)));
  const parse2 = name && MARKDOWNLINT_RULES_PARSERS.get(path.extname(name).toLowerCase());
  if (!name || !parse2 || name === ".markdownlint-cli2.yml")
    return unchanged;
  const read = readMarkdownlintRulesConfig(path.join(cwd, name), parse2);
  const globs = read.ok && read.parsed && "globs" in read.parsed && read.parsed.globs;
  if (!Array.isArray(globs) || !globs.every((glob) => typeof glob === "string")) {
    return unchanged;
  }
  const isExclude = (glob) => glob.startsWith("!");
  const excludes = globs.filter(isExclude);
  const positives = globs.length - excludes.length;
  if (positives === 0 || globs.slice(0, positives).some(isExclude) || excludes.some((glob) => toPosix(glob) !== glob)) {
    return unchanged;
  }
  return { flags: ["--no-globs"], excludes };
}
function markdownlintConfigBase(startDir) {
  return findNearestMarkerRoot(startDir, PROJECT_ROOT_MARKERS) ?? realpathOrResolve(startDir);
}
function findMarkdownlintConfigFiles(startDir) {
  const base = markdownlintConfigBase(startDir);
  const recordUnusable = (reason) => {
    recordDegradationOnce({
      kind: "autofix-agreement-unavailable",
      subject: "node:markdownlint",
      reason
    });
    return { unusable: reason };
  };
  if (isAtOrAboveHomeDir(base)) {
    const unusable = recordUnusable("the markdownlint project base is at or above the home directory");
    return unusable;
  }
  const files = [];
  for (const family of MARKDOWNLINT_CONFIG_FAMILIES) {
    for (const name of family) {
      const candidate = path.join(base, name);
      let stat;
      try {
        if (!fs2.lstatSync(candidate, { throwIfNoEntry: false }))
          continue;
        stat = fs2.statSync(candidate, { throwIfNoEntry: false });
      } catch (err) {
        const unusable = recordUnusable(`failed to stat markdownlint-cli2 config: ${err instanceof Error ? err.message : String(err)}`);
        return unusable;
      }
      if (!stat?.isFile()) {
        return recordUnusable(`the markdownlint config ${name} is not a regular file`);
      }
      files.push(candidate);
      break;
    }
  }
  return files.length > 0 ? { files } : void 0;
}
function climbForSpec(spec, startDir, options) {
  if (spec.exactDir)
    return findInDir(spec, realpathOrResolve(startDir));
  let pastPackage = false;
  for (const dir of toolConfigDirs(startDir, options)) {
    const hit = findInDir(spec, dir) ?? (spec.withinNearestPackage && !pastPackage ? findInDir(spec.withinNearestPackage, dir) : void 0);
    if (hit)
      return hit;
    if (fs2.existsSync(path.join(dir, "package.json")))
      pastPackage = true;
  }
  return void 0;
}
function hasToolConfig(tool, startDir, options = {}) {
  return findToolConfig(tool, startDir, options) !== void 0;
}

// dist/clients/tool-cwd.js
import * as os2 from "node:os";
import { existsSync as existsSync2, readdirSync } from "node:fs";
import * as path2 from "node:path";
import { basename as basename2 } from "node:path";
var marker = (markers, extra = {}) => ({ markers, anchor: "marker", ...extra });
var lsp = (markers, extra = {}) => ({ markers, anchor: "marker", fallback: {}, ...extra });
var JS_PACKAGE_MARKERS = [
  "package.json",
  "package-lock.json",
  "bun.lockb",
  "bun.lock",
  "pnpm-lock.yaml",
  "aube-lock.yaml",
  "yarn.lock"
];
var JAVA_MODULE_MARKERS = [
  "pom.xml",
  "build.gradle",
  "build.gradle.kts",
  ".classpath"
];
var COMPOSE_MARKERS = [
  "docker-compose.yml",
  "docker-compose.yaml",
  "compose.yml",
  "compose.yaml"
];
var PYTHON_CHECKER_CONFIG_FILES = [
  "pyrightconfig.json",
  "ty.toml"
];
var PYTHON_SERVER = {
  markers: [
    PYTHON_CHECKER_CONFIG_FILES,
    [
      ".git",
      "pyproject.toml",
      "setup.py",
      "setup.cfg",
      "requirements.txt",
      "Pipfile",
      "poetry.lock"
    ]
  ],
  anchor: "workspace",
  workspace: "python-checker",
  fallback: {}
};
var CSHARP_SERVER = {
  markers: [DOTNET_CSHARP_ROOT_MARKERS],
  anchor: "workspace",
  workspace: "dotnet-solution"
};
var COMPOSE_SERVER = lsp([COMPOSE_MARKERS, [".git"]]);
var GIT_ONLY_SERVER = lsp([[".git"]]);
var JS_PACKAGE_SERVER = lsp([JS_PACKAGE_MARKERS], { home: "refuse" });
var ROOT_RULES = {
  "language:jsts": marker([
    [
      "biome.json",
      "biome.jsonc",
      "package.json",
      "tsconfig.json",
      "jsconfig.json",
      "pnpm-workspace.yaml"
    ]
  ]),
  "language:python": marker([
    ["pyproject.toml", "requirements.txt", "setup.py", "setup.cfg", "Pipfile"]
  ]),
  "language:go": marker([["go.work", "go.mod", "go.sum"]]),
  "language:rust": marker([["Cargo.toml"]]),
  "language:cxx": marker([
    [
      "compile_commands.json",
      "compile_flags.txt",
      ".clangd",
      "CMakeLists.txt",
      "Makefile",
      "makefile",
      "meson.build",
      "build.ninja",
      ".git"
    ]
  ]),
  "language:ruby": marker([["Gemfile", "Rakefile"]]),
  "language:yaml": marker([[".yamllint", ".yamllint.yml", ".yamllint.yaml"]]),
  "language:sql": marker([
    [".sqlfluff", "pyproject.toml", "setup.cfg", "tox.ini"]
  ]),
  "language:php": marker([["composer.json", "composer.lock"]]),
  "language:prisma": marker([["prisma/schema.prisma", "schema.prisma"]]),
  "language:java": marker([JAVA_MODULE_MARKERS]),
  "language:kotlin": marker([["build.gradle.kts", "build.gradle", "pom.xml"]]),
  "language:lean": marker([LEAN_ROOT_MARKERS]),
  "language:swift": marker([["Package.swift"]]),
  "language:dart": marker([["pubspec.yaml"]]),
  "language:elixir": marker([["mix.exs"]]),
  "language:cue": marker([["cue.mod", ".git"]]),
  "language:gleam": marker([["gleam.toml"]]),
  "language:terraform": marker([[".terraform.lock.hcl"]]),
  "language:terragrunt": marker([TERRAGRUNT_FILENAMES]),
  "language:nix": marker([["flake.nix"]]),
  "language:toml": marker([["pyproject.toml", "Cargo.toml", "taplo.toml"]]),
  "language:csharp": marker([DOTNET_CSHARP_ROOT_MARKERS]),
  "language:fsharp": marker([DOTNET_FSHARP_ROOT_MARKERS]),
  "runner:ruff": marker([["ruff.toml", ".ruff.toml"]], { language: true }),
  "runner:oxlint": {
    markers: [[".oxlintrc.json", "oxlint.config.js"]],
    language: true,
    anchor: "config",
    config: "oxlint"
  },
  "runner:eslint": {
    markers: [],
    language: true,
    anchor: "config",
    config: "eslint"
  },
  "runner:mypy": {
    markers: [],
    language: true,
    anchor: "config",
    config: "mypy"
  },
  "runner:spellcheck/typos": marker([["_typos.toml", "typos.toml"]], {
    language: true
  }),
  "runner:yamllint": marker([["yamllint.yaml", "yamllint.yml"]], {
    language: true
  }),
  "runner:prettier": marker([[".prettierignore"]], { language: true }),
  "formatter:biome": marker([
    ["biome.json", "biome.jsonc", "package.json", ".gitignore"]
  ]),
  "formatter:prettier": marker([
    [
      ".prettierrc",
      ".prettierrc.json",
      ".prettierrc.yaml",
      ".prettierrc.yml",
      ".prettierrc.js",
      ".prettierrc.cjs",
      ".prettierrc.mjs",
      "prettier.config.js",
      "prettier.config.cjs",
      "prettier.config.mjs",
      ".prettierignore",
      "package.json",
      ".gitignore"
    ]
  ]),
  "formatter:php-cs-fixer": marker([
    [".php-cs-fixer.php", ".php-cs-fixer.dist.php", ".gitignore"]
  ]),
  "formatter:sqlfluff": marker([
    [".sqlfluff", "pyproject.toml", "setup.cfg", ".gitignore"]
  ]),
  "formatter:oxfmt": marker([
    [
      "oxfmt.toml",
      ".oxfmtrc.json",
      "vite-plus.json",
      "package.json",
      ".gitignore"
    ]
  ]),
  "formatter:rustfmt": marker([
    ["rustfmt.toml", ".rustfmt.toml", "Cargo.toml", ".gitignore"]
  ]),
  "formatter:rubocop": marker([
    [".rubocop.yml", ".rubocop.yaml", ".gitignore"]
  ]),
  "formatter:standardrb": marker([
    [".standard.yml", ".standard.yaml", ".gitignore"]
  ]),
  "formatter:clang-format": marker([
    [".clang-format", "_clang-format", ".gitignore"]
  ]),
  "formatter:stylua": marker([["stylua.toml", ".stylua.toml", ".gitignore"]]),
  "formatter:ocamlformat": marker([[".ocamlformat", ".gitignore"]]),
  "formatter:google-java-format": marker([
    [".google-java-format", ".editorconfig", ".gitignore"]
  ]),
  "formatter:cljfmt": marker([
    [".cljfmt.edn", "cljfmt.edn", ".cljfmt", ".gitignore"]
  ]),
  "formatter:cmake-format": marker([
    [
      ".cmake-format",
      ".cmake-format.yaml",
      ".cmake-format.yml",
      ".cmake-format.json",
      ".cmake-format.py",
      "cmake-format.yaml",
      "cmake-format.yml",
      ".editorconfig",
      ".gitignore"
    ]
  ]),
  "formatter:psscriptanalyzer-format": marker([
    [
      "PSScriptAnalyzerSettings.psd1",
      "ScriptAnalyzerSettings.psd1",
      ".gitignore"
    ]
  ]),
  "formatter:csharpier": marker([
    [
      ".csharpierrc",
      ".csharpierrc.json",
      ".csharpierrc.yaml",
      ".csharpierrc.yml",
      ".gitignore"
    ]
  ]),
  "formatter:ormolu": marker([[".ormolu", ".gitignore"]]),
  "formatter:taplo": marker([["taplo.toml", ".taplo.toml", ".gitignore"]]),
  "formatter:terraform": marker([[".terraform.lock.hcl", ".gitignore"]]),
  "formatter:swiftformat": marker([[".swiftformat", ".gitignore"]]),
  "formatter:fantomas": marker([
    [".fantomasignore", ".editorconfig", ".gitignore"]
  ]),
  "formatter:mix": marker([[".formatter.exs", ".gitignore"]]),
  "formatter:shfmt": marker([[".editorconfig", ".gitignore"]]),
  "formatter:ktlint": marker([[".editorconfig", ".gitignore"]]),
  "formatter:ktfmt": marker([
    [
      ".editorconfig",
      ".ktfmt",
      ".ktfmt.kts",
      "build.gradle",
      "build.gradle.kts",
      "settings.gradle",
      "settings.gradle.kts",
      ".gitignore"
    ]
  ]),
  "formatter:typstyle": marker([[".gitignore"]]),
  // #296/#250: a scan launched from a bare cwd never recurses an unrelated
  // parent, and never one at or above `$HOME`.
  "tool:knip": marker([
    [
      "package.json",
      "knip.json",
      "knip.ts",
      "knip.config.js",
      "knip.config.ts"
    ]
  ], { stopAt: [".git", ".hg", ".svn"] }),
  "tool:vulture": marker([["tox.ini"]], {
    language: "python",
    stopAt: [".git", ".hg", ".svn"]
  }),
  "lsp:typescript": {
    markers: [
      ["tsconfig.json", "jsconfig.json"],
      [
        "package-lock.json",
        "bun.lockb",
        "bun.lock",
        "pnpm-lock.yaml",
        "aube-lock.yaml",
        "yarn.lock",
        "package.json"
      ]
    ],
    anchor: "workspace",
    workspace: "tsconfig"
  },
  "lsp:deno": marker([["deno.json", "deno.jsonc"]]),
  "lsp:python": PYTHON_SERVER,
  "lsp:python-jedi": PYTHON_SERVER,
  // gopls roots at the go.work that declares the module, so one server sees
  // the whole workspace; the climb stops at the session's cwd.
  "lsp:go": lsp([["go.work"], ["go.mod", "go.sum"], [".git"]], {
    bound: "session"
  }),
  "lsp:rust": {
    markers: [["Cargo.toml", "Cargo.lock"]],
    anchor: "workspace",
    workspace: "cargo-workspace"
  },
  "lsp:ruby": lsp([["Gemfile", ".ruby-version"], [".git"]]),
  "lsp:php": lsp([["composer.json", "composer.lock"]]),
  "lsp:powershell": GIT_ONLY_SERVER,
  "lsp:csharp": CSHARP_SERVER,
  "lsp:omnisharp": CSHARP_SERVER,
  "lsp:fsharp": marker([DOTNET_FSHARP_ROOT_MARKERS]),
  // The Java language row (#6086): jdtls read no `build.gradle.kts`, so a
  // Kotlin-DSL subproject under a Groovy root rooted at the root.
  "lsp:java": {
    markers: [JAVA_MODULE_MARKERS],
    anchor: "workspace",
    workspace: "maven-modules",
    fallback: {}
  },
  "lsp:kotlin": lsp([["build.gradle.kts", "build.gradle", "pom.xml"]]),
  "lsp:groovy": lsp([["build.gradle", "settings.gradle"]]),
  "lsp:lean": lsp([LEAN_ROOT_MARKERS]),
  "lsp:swift": marker([["Package.swift", "buildServer.json"]]),
  "lsp:dart": lsp([["pubspec.yaml"]]),
  "lsp:lua": marker([[".luarc.json", ".luarc.jsonc", ".luacheckrc"]]),
  "lsp:cpp": lsp([
    ["compile_commands.json", ".clangd", "CMakeLists.txt", "Makefile"]
  ]),
  "lsp:zig": lsp([["build.zig"]]),
  "lsp:haskell": marker([["stack.yaml", "cabal.project", "*.cabal"]]),
  "lsp:elixir": lsp([["mix.exs"]]),
  "lsp:expert": lsp([["mix.exs"]]),
  "lsp:gleam": lsp([["gleam.toml"]]),
  "lsp:tinymist": lsp([["typst.toml", ".git"]]),
  "lsp:marksman": lsp([[".marksman.toml", ".git"]]),
  "lsp:ocaml": marker([["dune-project", "opam"]]),
  "lsp:clojure": marker([["deps.edn", "project.clj"]]),
  "lsp:cue": lsp([["cue.mod", ".git"]]),
  "lsp:terraform": lsp([[".terraform.lock.hcl", ".terraform"]]),
  "lsp:nix": marker([["flake.nix"]]),
  "lsp:fish": GIT_ONLY_SERVER,
  "lsp:cmake": lsp([["CMakeLists.txt", ".git"]]),
  "lsp:docker": COMPOSE_SERVER,
  "lsp:docker-official": COMPOSE_SERVER,
  "lsp:yaml": lsp([
    [".yamllint", "yamllint.yml", "yamllint.yaml", "pyproject.toml"],
    [".git"]
  ]),
  "lsp:json": lsp([["package.json", "tsconfig.json", "jsconfig.json"], [".git"]], {
    bound: "session"
  }),
  "lsp:html": lsp([["package.json", "index.html", "vite.config.ts"]], {
    home: "refuse"
  }),
  "lsp:toml": lsp([["pyproject.toml", "Cargo.toml", "taplo.toml"], [".git"]]),
  "lsp:prisma": lsp([["prisma/schema.prisma", "schema.prisma"]]),
  "lsp:vue": JS_PACKAGE_SERVER,
  "lsp:svelte": JS_PACKAGE_SERVER,
  "lsp:css": lsp([
    [
      "package.json",
      "postcss.config.js",
      "tailwind.config.js",
      "vite.config.ts"
    ]
  ], { home: "refuse" }),
  "lsp:opengrep": GIT_ONLY_SERVER,
  "lsp:zizmor": GIT_ONLY_SERVER,
  "lsp:typos": GIT_ONLY_SERVER,
  "lsp:fallow": GIT_ONLY_SERVER,
  // A single-file server: no marker, so every file is hosted at its own
  // directory.
  "lsp:bash": lsp([]),
  "lsp:shuck": lsp([]),
  "lsp:ast-grep": marker([["sgconfig.yml", "sgconfig.yaml"]], {
    fallback: { nearest: [".git"] }
  })
};
var FORMATTER_DEFAULT = marker([[".gitignore"]]);
var NO_RULE = marker([]);
function languageRule(kind) {
  return kind ? ROOT_RULES[`language:${kind}`] : void 0;
}
function rootRuleFor(subject, file) {
  const own = ROOT_RULES[subject];
  const fileKind = file ? detectFileKind(path2.resolve(file)) : void 0;
  if (own) {
    if (own.language === void 0)
      return own;
    const language = languageRule(own.language === true ? fileKind : own.language);
    if (!language)
      return own;
    const merged = [
      .../* @__PURE__ */ new Set([...flatMarkers(language), ...flatMarkers(own)])
    ];
    return { ...own, markers: merged.length ? [merged] : [] };
  }
  if (subject.startsWith("language:"))
    return NO_RULE;
  if (subject.startsWith("runner:"))
    return languageRule(fileKind) ?? NO_RULE;
  if (subject.startsWith("formatter:")) {
    const runnerSubject = `runner:${subject.slice("formatter:".length)}`;
    if (ROOT_RULES[runnerSubject]?.anchor === "marker")
      return rootRuleFor(runnerSubject, file);
    const language = languageRule(fileKind);
    return language && flatMarkers(language).length ? language : FORMATTER_DEFAULT;
  }
  return NO_RULE;
}
function flatMarkers(rule) {
  return rule.markers.flat();
}
function rootMarkersForFile(filePath, runner) {
  if (!runner) {
    const kind = detectFileKind(path2.resolve(filePath));
    const language = languageRule(kind);
    return language ? flatMarkers(language) : [];
  }
  return flatMarkers(rootRuleFor(`runner:${runner}`, filePath));
}
function lspRootRule(id) {
  return ROOT_RULES[`lsp:${id}`];
}
var toolCwdGeneration = createGenerationSource("tool-cwd");
var logged = createGenerationMap("tool-cwd-resolution-log");
function _toolCwdEphemeralKey(parts) {
  return parts.map(normalizeEphemeralMapKey).join("\0");
}
function syncGeneration() {
  if (toolCwdGeneration.current() === getDegradationLedgerGeneration())
    return;
  logged.clear();
  while (toolCwdGeneration.current() < getDegradationLedgerGeneration()) {
    toolCwdGeneration.bump();
  }
}
function walkMarkerRoot(startDir, markers, homeDir, stopAt = []) {
  for (const current of walkUpDirs(startDir, { homeDir, maxDepth: 64 })) {
    for (const marker2 of markers) {
      const slash = toPosix(marker2).lastIndexOf("/");
      const parent = slash >= 0 ? marker2.slice(0, slash) : "";
      const basename3 = slash >= 0 ? marker2.slice(slash + 1) : marker2;
      const target = parent ? path2.join(current, ...parent.split("/").filter(Boolean)) : current;
      let found = false;
      if (basename3.includes("*")) {
        try {
          found = readdirSync(target, { withFileTypes: true }).some((entry) => (entry.isFile() || entry.isSymbolicLink()) && nameMatchesMarkerGlob(entry.name, basename3));
        } catch {
          found = false;
        }
      } else {
        found = existsSync2(path2.join(target, basename3));
      }
      if (found)
        return { root: current, marker: marker2 };
    }
    if (stopAt.some((name) => existsSync2(path2.join(current, name))))
      return { root: null };
  }
  return { root: null };
}
function findMarkerRoot(startDir, markers, homeDir, stopAt) {
  syncGeneration();
  return walkMarkerRoot(startDir, markers, homeDir, stopAt);
}
function emitResolution(kind, tool, cwd, reason) {
  syncGeneration();
  const key = _toolCwdEphemeralKey([kind, tool, cwd, reason]);
  if (logged.current(key) !== 0)
    return;
  logged.bump(key);
  logExtension({
    subsystem: "tool-cwd",
    level: "debug",
    message: `cwd ${kind} ${tool} cwd=${cwd} reason=${reason}`
  });
}
function logRunnerAdvisoryOnce(ctx, tool, root, message) {
  syncGeneration();
  const key = _toolCwdEphemeralKey(["runner-advisory", tool, root]);
  if (logged.current(key) !== 0)
    return;
  logged.bump(key);
  ctx.log(message, "debug");
}
function configCeiling(cwd, projectRoot) {
  if (!projectRoot)
    return cwd;
  return isUnderDir(cwd, projectRoot) ? projectRoot : cwd;
}
function resolveProjectRoot(start, subject, ctx = {}) {
  const identity = realpathOrResolve(start);
  const startDir = ctx.fromDir ? identity : path2.dirname(identity);
  const homeDir = ctx.homeDir ?? os2.homedir();
  const homeCeiling = realpathOrResolve(homeDir);
  const dispatchRoot = ctx.cwd === void 0 ? void 0 : path2.resolve(ctx.cwd);
  const insideDispatch = dispatchRoot !== void 0 && isUnderDir(identity, dispatchRoot);
  const rule = ctx.rootMarkers ? marker([ctx.rootMarkers]) : rootRuleFor(subject, identity);
  const ceiling = ctx.allowHomeMarker ? path2.parse(homeCeiling).root : homeCeiling;
  for (const group of rule.markers) {
    if (!group.length)
      continue;
    const hit = findMarkerRoot(startDir, group, ceiling, rule.stopAt);
    if (!hit.root)
      continue;
    if (insideDispatch && !isUnderDir(hit.root, dispatchRoot))
      return void 0;
    const found = {
      root: hit.root,
      marker: hit.marker ?? group[0]
    };
    if (rule.anchor !== "config")
      return found;
    const anchor = findToolConfig(rule.config, hit.root, {
      homeDir,
      ...insideDispatch && dispatchRoot !== void 0 ? { ceiling: configCeiling(dispatchRoot, ctx.projectRoot) } : {}
    });
    if (!anchor || pathsEqual(anchor.dir, hit.root) || pathsEqual(anchor.dir, homeCeiling))
      return found;
    return {
      root: anchor.dir,
      marker: basename2(anchor.file),
      packageDir: hit.root
    };
  }
  return void 0;
}
function resolveToolCwd(kind, tool, file, ctx) {
  if (ctx.serverRoot) {
    const rootPath = isWindowsPath(ctx.serverRoot) ? path2.win32 : path2;
    const serverRoot = rootPath.resolve(ctx.serverRoot);
    if (!ctx.suppressTelemetry)
      emitResolution(kind, tool, serverRoot, "server-root");
    return { cwd: serverRoot };
  }
  const dispatchRoot = path2.resolve(ctx.cwd ?? process.cwd());
  const absoluteFile = realpathOrResolve(file);
  const fileDir = path2.dirname(absoluteFile);
  const homeDir = ctx.homeDir ?? os2.homedir();
  const homeCeiling = realpathOrResolve(homeDir);
  const insideDispatch = isUnderDir(absoluteFile, dispatchRoot);
  const found = resolveProjectRoot(absoluteFile, `${kind}:${tool}`, {
    cwd: dispatchRoot,
    homeDir,
    ...ctx.projectRoot !== void 0 && { projectRoot: ctx.projectRoot },
    ...ctx.allowHomeMarker && { allowHomeMarker: true },
    ...kind === "lsp" ? { rootMarkers: ctx.rootMarkers ?? [] } : ctx.rootMarkers && { rootMarkers: ctx.rootMarkers }
  });
  if (found) {
    if (!ctx.suppressTelemetry)
      emitResolution(kind, tool, found.root, `marker:${found.marker}`);
    return {
      cwd: found.root,
      marker: found.marker,
      ...found.packageDir !== void 0 && { packageDir: found.packageDir }
    };
  }
  const memo = ctx.toolCwdMemo;
  if (memo && memo.gitRoot === void 0) {
    const gitResult = findMarkerRoot(fileDir, [".git"], homeCeiling);
    memo.gitRoot = gitResult.root && isRealGitMarker(path2.join(gitResult.root, ".git")) ? gitResult.root : null;
  }
  const gitRoot = memo && memo.gitRoot !== void 0 ? memo.gitRoot : (() => {
    const gitResult = findMarkerRoot(fileDir, [".git"], homeCeiling);
    return gitResult.root && isRealGitMarker(path2.join(gitResult.root, ".git")) ? gitResult.root : null;
  })();
  if (gitRoot && (insideDispatch ? isUnderDir(gitRoot, dispatchRoot) : true)) {
    if (!ctx.suppressTelemetry)
      emitResolution(kind, tool, gitRoot, "git-root");
    return { cwd: gitRoot, marker: ".git" };
  }
  if (insideDispatch) {
    if (kind === "formatter") {
      if (!ctx.suppressTelemetry)
        emitResolution(kind, tool, fileDir, "file-dir-fallback");
      if (!ctx.suppressTelemetry && !isUnderDir(fileDir, homeDir)) {
        recordDegradationOnce({
          kind: "tool-cwd-resolution",
          subject: tool,
          reason: `${kind}:home-cap:${absoluteFile}`
        });
      }
      return { cwd: fileDir };
    }
    if (!ctx.suppressTelemetry)
      emitResolution(kind, tool, dispatchRoot, "dispatch-root");
    return { cwd: dispatchRoot };
  }
  const reason = isUnderDir(fileDir, homeDir) ? "file-dir-fallback" : "home-cap";
  const fallback = isUnderDir(fileDir, homeDir) ? fileDir : homeDir;
  if (!ctx.suppressTelemetry)
    recordDegradationOnce({
      kind: "tool-cwd-resolution",
      subject: tool,
      reason: `${kind}:${reason}:${absoluteFile}`
    });
  if (!ctx.suppressTelemetry)
    emitResolution(kind, tool, fallback, reason);
  return { cwd: fallback };
}
function resolveRunnerCwd(ctx, tool) {
  return resolveToolCwd("runner", tool, ctx.filePath, ctx).cwd;
}
function resolveRunnerCwdWithReason(ctx, tool) {
  return resolveToolCwd("runner", tool, ctx.filePath, ctx);
}

export {
  readFileContent,
  findToolConfig,
  toolConfigDirs,
  isPlainCli2Target,
  markdownlintTargetScope,
  findMarkdownlintConfigFiles,
  hasToolConfig,
  PYTHON_CHECKER_CONFIG_FILES,
  rootMarkersForFile,
  lspRootRule,
  logRunnerAdvisoryOnce,
  configCeiling,
  resolveProjectRoot,
  resolveToolCwd,
  resolveRunnerCwd,
  resolveRunnerCwdWithReason
};
