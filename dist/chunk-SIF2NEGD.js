import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  getBundledAstGrepRuleSources
} from "./chunk-B4S27HJM.js";
import {
  normalizeMapKey,
  relativeInside
} from "./chunk-VKQI3QBW.js";

// dist/clients/dispatch/rule-id-normalize.js
import * as fs from "node:fs";
import * as path from "node:path";
function deriveRuleIdLanguageSuffixes(ruleRoot) {
  const suffixes = /* @__PURE__ */ new Set();
  const visit = (dir) => {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const entryPath = path.join(dir, entry.name);
      if (entry.isDirectory())
        visit(entryPath);
      else {
        const match = /-([a-z0-9]+)\.ya?ml$/i.exec(entry.name);
        if (match)
          suffixes.add(match[1].toLowerCase());
      }
    }
  };
  visit(ruleRoot);
  return suffixes;
}
var bundledCodeRabbitRules = getBundledAstGrepRuleSources().find((source) => source.exists && source.origin === "bundled" && source.tier === "secondary");
var RULE_ID_LANGUAGE_SUFFIXES = /* @__PURE__ */ new Set(["js"]);
if (bundledCodeRabbitRules) {
  for (const suffix of deriveRuleIdLanguageSuffixes(bundledCodeRabbitRules.dir)) {
    RULE_ID_LANGUAGE_SUFFIXES.add(suffix);
  }
}
var LSP_SOURCE_PREFIXES = [
  "ast-grep:",
  "shuck:",
  "Pyright:",
  "basedpyright:"
];
function normalizeRuleId(ruleId) {
  let normalized = ruleId;
  for (const prefix of LSP_SOURCE_PREFIXES) {
    if (normalized.startsWith(prefix)) {
      normalized = normalized.slice(prefix.length);
      break;
    }
  }
  for (const suffix of RULE_ID_LANGUAGE_SUFFIXES) {
    if (normalized.endsWith(`-${suffix}`)) {
      normalized = normalized.slice(0, -(suffix.length + 1));
    }
  }
  return normalized;
}
var FINDING_CLASS_RULES = /* @__PURE__ */ new Map([
  [
    "eslint",
    /* @__PURE__ */ new Map([
      ["no-unused-vars", "unused-variable"],
      ["@typescript-eslint/no-unused-vars", "unused-variable"],
      ["no-undef", "undefined-name"]
    ])
  ],
  [
    "oxlint",
    /* @__PURE__ */ new Map([
      ["no-unused-vars", "unused-variable"],
      ["no-undef", "undefined-name"]
    ])
  ],
  [
    "biome",
    /* @__PURE__ */ new Map([
      ["lint/correctness/noUnusedVariables", "unused-variable"],
      ["lint/correctness/noUnusedImports", "unused-import"],
      ["lint/correctness/noUndeclaredVariables", "undefined-name"]
    ])
  ],
  [
    "ruff",
    /* @__PURE__ */ new Map([
      ["F841", "unused-variable"],
      ["F401", "unused-import"],
      ["F821", "undefined-name"]
    ])
  ],
  [
    "pyright",
    /* @__PURE__ */ new Map([
      ["reportUnusedVariable", "unused-variable"],
      ["reportUnusedImport", "unused-import"],
      ["reportUndefinedVariable", "undefined-name"]
    ])
  ],
  ["mypy", /* @__PURE__ */ new Map([["name-defined", "undefined-name"]])]
]);
var PYRIGHT_LSP_SOURCE = /^(?:Pyright|basedpyright):(.+)$/;
function findingClassOf(d) {
  const rule = d.rule;
  if (!rule)
    return void 0;
  const tool = d.tool;
  if (tool === "lsp") {
    const code = PYRIGHT_LSP_SOURCE.exec(rule)?.[1];
    return code === void 0 ? void 0 : FINDING_CLASS_RULES.get("pyright")?.get(code);
  }
  return FINDING_CLASS_RULES.get(tool)?.get(rule);
}
function findingClassKey(d) {
  const cls = findingClassOf(d);
  return cls === void 0 ? void 0 : `${d.filePath}:${d.line ?? 1}:${d.column ?? 1}:class:${cls}`;
}
function withClassSeverity(d) {
  if (d.runnerFault === true)
    return d;
  if (d.semantic !== "warning" && d.semantic !== "none")
    return d;
  if (findingClassOf(d) === void 0)
    return d;
  return { ...d, severity: "error", semantic: "blocking" };
}
var TS_CODES = /* @__PURE__ */ new Map([
  ["1117", ["duplicate-key"]],
  ["2304", ["undefined-name"]],
  ["2451", ["redeclare"]],
  ["2552", ["undefined-name"]],
  ["2588", ["const-assign"]],
  ["6133", ["unused-variable", "unused-import", "unused-private-member"]],
  ["6138", ["unused-private-member"]],
  ["6196", ["unused-variable", "unused-import"]],
  ["7027", ["unreachable-code"]],
  ["7028", ["unused-label"]]
]);
var TS_SOURCES = ["typescript", "ts", "deno-ts"];
var LINT_PROBLEMS = new Map([
  ...["eslint", "oxlint"].flatMap((tool) => [
    [`${tool} no-unreachable`, "unreachable-code"],
    [`${tool} no-dupe-keys`, "duplicate-key"],
    [`${tool} no-const-assign`, "const-assign"],
    [`${tool} no-redeclare`, "redeclare"],
    [`${tool} no-unused-labels`, "unused-label"],
    [`${tool} no-unused-private-class-members`, "unused-private-member"]
  ]),
  [
    "eslint @typescript-eslint/no-unused-private-class-members",
    "unused-private-member"
  ],
  [
    "biome lint/correctness/noUnusedPrivateClassMembers",
    "unused-private-member"
  ],
  ["biome lint/correctness/noUnusedFunctionParameters", "unused-variable"],
  ["biome lint/correctness/noUnreachable", "unreachable-code"],
  ["biome lint/suspicious/noDuplicateObjectKeys", "duplicate-key"],
  ["biome lint/correctness/noConstAssign", "const-assign"],
  ["biome lint/suspicious/noRedeclare", "redeclare"],
  ["biome lint/correctness/noUnusedLabels", "unused-label"]
]);
function sameAnalyzerRule(tool, rule) {
  if (tool === "shellcheck")
    return `shellcheck:${rule}`;
  if (tool === "rubocop")
    return `RuboCop:${rule}`;
  if (tool !== "rust-clippy")
    return void 0;
  return rule.startsWith("clippy::") ? `clippy:${rule.slice("clippy::".length)}` : `rustc:${rule}`;
}
var TRIVY_HADOLINT = [
  ["001", "DL3006"],
  ["001", "DL3007"],
  ["002", "DL3002"],
  ["005", "DL3020"],
  ["007", "DL4004"],
  ["009", "DL3000"],
  ["010", "DL3004"],
  ["016", "DL4003"],
  ["021", "DL3014"],
  ["022", "DL4000"],
  ["024", "DL3005"],
  ["025", "DL3019"],
  ["029", "DL3015"]
];
var TRIVY_HADOLINT_PAIRS = new Set(TRIVY_HADOLINT.flatMap(([n, dl]) => [`DS${n} ${dl}`, `DS-0${n} ${dl}`]));
function restatesFinding(standing, copy) {
  if (standing.filePath !== copy.filePath)
    return false;
  if ((standing.line ?? 1) !== (copy.line ?? 1))
    return false;
  const { tool, rule } = copy;
  if (!rule || !standing.rule)
    return false;
  if (tool === "trivy-config")
    return standing.tool === "hadolint" && TRIVY_HADOLINT_PAIRS.has(`${rule} ${standing.rule}`);
  if (standing.tool !== "lsp")
    return false;
  if (standing.rule === sameAnalyzerRule(tool, rule))
    return true;
  const [source = "", code = ""] = standing.rule.split(":");
  const problems = TS_SOURCES.includes(source) ? TS_CODES.get(code) : void 0;
  const problem = findingClassOf(copy) ?? LINT_PROBLEMS.get(`${tool} ${rule}`);
  if (!problem || !problems?.includes(problem))
    return false;
  return standing.column === copy.column || code === "6133" && standing.column === 1 && problem !== "unused-private-member";
}

// dist/clients/finding-identity.js
import { createHash } from "node:crypto";
var FINDING_ID_HASH_LENGTH = 12;
function foldSpace(message) {
  return message.replace(/\s+/g, " ").trim();
}
function normalizeMessage(message) {
  return foldSpace(message).toLowerCase();
}
var DISPLAYED_MESSAGE_MAX_CHARS = 100;
function displayedMessage(message) {
  const [firstLine = ""] = message.split("\n");
  return firstLine.slice(0, DISPLAYED_MESSAGE_MAX_CHARS);
}
function messageIsCutWhenDisplayed(message) {
  return message.length > DISPLAYED_MESSAGE_MAX_CHARS || message.includes("\n");
}
function messageWithoutRulePrefix(message, rule) {
  if (!rule)
    return void 0;
  const prefix = `[${rule}]`;
  if (!message.startsWith(prefix))
    return void 0;
  const rest = message.slice(prefix.length).trim();
  return rest.length > 0 ? rest : void 0;
}
function crossLaneKey(d) {
  const rule = normalizeRuleId(d.rule || d.id || d.tool || "unknown");
  return `${d.filePath}:${d.line ?? "?"}:${d.column ?? "?"}:${rule}`;
}
function standingFindings(rows, read, rank) {
  const byKey = /* @__PURE__ */ new Map();
  const kept = /* @__PURE__ */ new Set();
  const score = (index) => rank(rows[index]);
  rows.forEach((row, index) => {
    const d = read(row);
    const key = crossLaneKey(d);
    const tools = byKey.get(key) ?? /* @__PURE__ */ new Map();
    byKey.set(key, tools);
    const lane = tools.get(d.tool ?? "") ?? /* @__PURE__ */ new Map();
    tools.set(d.tool ?? "", lane);
    const message = foldSpace(d.message);
    const current = lane.get(message);
    if (current === void 0 || score(index) > score(current))
      lane.set(message, index);
  });
  const best = (lane) => [...lane.values()].reduce((top, index) => Math.max(top, score(index)), 0);
  for (const tools of byKey.values()) {
    const lanes = [...tools.values()];
    const standing = lanes.reduce((a, b) => best(b) > best(a) ? b : a, lanes[0]);
    const larger = lanes.flatMap((lane) => lane !== standing && lane.size > standing.size ? [...lane] : []).sort(([, a], [, b]) => a - b);
    const chosen = /* @__PURE__ */ new Map();
    for (const [message, index] of [...standing, ...larger]) {
      const held = chosen.get(message);
      if (held === void 0 || score(index) > score(held))
        chosen.set(message, index);
    }
    for (const index of chosen.values())
      kept.add(index);
  }
  return rows.flatMap((row, index) => kept.has(index) ? [row] : []);
}
function findingIdentity(d) {
  return JSON.stringify([
    d.tool ?? "",
    d.rule ?? "",
    normalizeMessage(d.message)
  ]);
}
function foldedFindingIdentity(d) {
  return findingIdentity({ ...d, message: d.message.replace(/\d+/g, "#") });
}
var ANY_POSITION = "anywhere";
function retainRecordedFindings(prior, observed, options) {
  const identity = foldedFindingIdentity;
  const byPlace = /* @__PURE__ */ new Map();
  const byIdentity = /* @__PURE__ */ new Map();
  const file = (map, key, d) => {
    const bucket = map.get(key);
    if (bucket)
      bucket.push(d);
    else
      map.set(key, [d]);
  };
  for (const d of observed) {
    file(byIdentity, identity(d), d);
    if (d.line !== void 0)
      file(byPlace, `${identity(d)}@${d.line}`, d);
  }
  const taken = /* @__PURE__ */ new Set();
  const take = (bucket, accepts = () => true) => {
    const match = bucket?.find((d) => !taken.has(d) && accepts(d));
    if (match !== void 0)
      taken.add(match);
    return match;
  };
  const positions = prior.map((d) => options.positionOf(d));
  const matches = prior.map((d, i) => {
    const at = positions[i];
    return typeof at === "number" ? take(byPlace.get(`${identity(d)}@${at}`)) : void 0;
  });
  prior.forEach((d, i) => {
    if (positions[i] === ANY_POSITION)
      matches[i] = take(byIdentity.get(identity(d)), (o) => options.matchesAnywhere?.(d, o) ?? true);
  });
  const kept = [];
  const retired = [];
  prior.forEach((d, i) => {
    const match = matches[i];
    if (match !== void 0)
      kept.push(match);
    else if (options.keepUnobserved(d))
      kept.push(d);
    else
      retired.push(d);
  });
  return { kept, retired };
}
function recordedFindingsStillReported(recorded, observed, place) {
  if (recorded.length === 0 || observed.length === 0)
    return [];
  const { kept, retired } = retainRecordedFindings(recorded, observed, {
    ...place,
    keepUnobserved: () => false
  });
  const unmatched = new Set(retired);
  const matches = kept.values();
  return recorded.flatMap((d) => {
    if (unmatched.has(d))
      return [];
    const match = matches.next().value;
    return [{ recorded: d, observed: match }];
  });
}
function hashText(value, length = FINDING_ID_HASH_LENGTH) {
  return createHash("sha256").update(value).digest("hex").slice(0, length);
}
function withMessageIds(findings) {
  const occurrences = /* @__PURE__ */ new Map();
  return findings.map((d) => {
    const cited = d.message.replace(/(\.(?:ya?ml|tpl|json|txt):|\brendered manifest:|\bline )\d+(?::\d+)?/g, "$1#");
    const name = `${d.id}-${hashText(cited)}`;
    const occurrence = (occurrences.get(name) ?? 0) + 1;
    occurrences.set(name, occurrence);
    return { ...d, id: `${name}-${occurrence}` };
  });
}
function relativeFile(filePath, cwd) {
  const canonicalCwd = normalizeMapKey(cwd);
  const canonicalFile = normalizeMapKey(filePath);
  return relativeInside(canonicalCwd, canonicalFile) || canonicalFile;
}
function stableFindingId(prefix, args) {
  const joined = [
    relativeFile(args.filePath, args.cwd),
    ...args.parts.map((part) => part === void 0 || part === null ? "" : String(part))
  ].join("|");
  return `${prefix}${hashText(joined)}`;
}

export {
  normalizeRuleId,
  findingClassKey,
  withClassSeverity,
  restatesFinding,
  foldSpace,
  normalizeMessage,
  displayedMessage,
  messageIsCutWhenDisplayed,
  messageWithoutRulePrefix,
  crossLaneKey,
  standingFindings,
  findingIdentity,
  foldedFindingIdentity,
  ANY_POSITION,
  retainRecordedFindings,
  recordedFindingsStillReported,
  hashText,
  withMessageIds,
  stableFindingId
};
