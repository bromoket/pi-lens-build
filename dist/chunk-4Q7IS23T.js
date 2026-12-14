import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  loadAstGrepNapiSync
} from "./chunk-QMNRDEZ6.js";
import {
  resolveLanguage
} from "./chunk-CAQ7CTSG.js";
import {
  recordDegradationOnce
} from "./chunk-Z56WHFQL.js";

// dist/clients/import-specifiers.js
var NAPI_GRAMMAR = {
  typescript: "TypeScript",
  tsx: "Tsx",
  javascript: "JavaScript"
};
function rules(typescript) {
  const sourceParents = typescript ? ["import_statement", "export_statement", "import_require_clause"] : ["import_statement", "export_statement"];
  return {
    specifiers: {
      rule: {
        any: [
          {
            kind: "string",
            any: sourceParents.map((kind) => ({
              inside: { kind, field: "source" }
            }))
          },
          {
            kind: "string",
            inside: {
              kind: "arguments",
              inside: {
                kind: "call_expression",
                has: {
                  field: "function",
                  any: [
                    { kind: "import" },
                    { kind: "identifier", regex: "^require$" }
                  ]
                }
              }
            }
          },
          { kind: "comment", regex: "^(?:///|/\\*\\*)" }
        ]
      }
    },
    unplaced: {
      rule: {
        any: [
          { kind: "ERROR", has: { regex: "^(?:import|export|from)$" } },
          // A keyword left dangling before an import (`const \nimport ...`)
          // recovers the import as an identifier outside any ERROR (#5898 r6).
          // `type_identifier` is not a JavaScript node kind.
          ...["identifier", ...typescript ? ["type_identifier"] : []].map((kind) => ({ kind, regex: "^(?:import|export)$" })),
          ...typescript ? [
            {
              kind: "import_alias",
              has: { kind: "identifier", regex: "^require$" }
            }
          ] : []
        ]
      }
    }
  };
}
var TYPESCRIPT_RULES = rules(true);
var JAVASCRIPT_RULES = rules(false);
var REFERENCE_PATH = /^\/\/\/\s*<reference\s+path\s*=\s*["']([^"'\r\n]+)["']/;
var JSDOC_IMPORT = /@import\b[^"'@]*?\bfrom\s*["']([^"'\r\n]+)["']/g;
function grammarFor(filePath) {
  return NAPI_GRAMMAR[resolveLanguage(filePath)?.grammar ?? ""];
}
function recordParserUnavailable() {
  recordDegradationOnce({
    kind: "ast-grep-napi-unavailable",
    subject: "import-specifiers",
    reason: "native addon failed to load or its parse threw; every edited JS/TS file reports changed imports (madge rechecks) and no importer gets the first-open project reload"
  });
}
function addFromComment(found, text) {
  const reference = REFERENCE_PATH.exec(text);
  if (reference?.[1])
    found.add(reference[1]);
  for (const match of text.matchAll(JSDOC_IMPORT)) {
    if (match[1])
      found.add(match[1]);
  }
}
function importSpecifiers(content, filePath) {
  const grammar = grammarFor(filePath);
  if (!grammar)
    return void 0;
  const napi = loadAstGrepNapiSync();
  if (!napi) {
    recordParserUnavailable();
    return void 0;
  }
  const { specifiers, unplaced } = grammar === "JavaScript" ? JAVASCRIPT_RULES : TYPESCRIPT_RULES;
  let nodes;
  try {
    const root = napi.parse(napi.Lang[grammar], content).root();
    if (root.find(unplaced))
      return void 0;
    nodes = root.findAll(specifiers);
  } catch {
    recordParserUnavailable();
    return void 0;
  }
  const found = /* @__PURE__ */ new Set();
  for (const node of nodes) {
    const text = node.text();
    if (node.kind() === "comment")
      addFromComment(found, text);
    else
      found.add(text.slice(1, -1));
  }
  return [...found];
}

// dist/clients/map-with-concurrency.js
async function mapWithConcurrency(items, concurrency, mapper, signal) {
  if (items.length === 0)
    return [];
  let nextIndex = 0;
  const workerCount = Math.max(1, Math.min(concurrency, items.length));
  const results = /* @__PURE__ */ new Map();
  const worker = async () => {
    while (true) {
      if (signal?.aborted)
        return;
      const index = nextIndex++;
      if (index >= items.length)
        return;
      results.set(index, await mapper(items[index]));
    }
  };
  const workers = Array.from({ length: workerCount }, () => worker());
  await Promise.all(workers);
  return [...results.entries()].sort(([left], [right]) => left - right).map(([, result]) => result);
}

export {
  importSpecifiers,
  mapWithConcurrency
};
