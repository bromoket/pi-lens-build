#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  buildOrUpdateGraph,
  flushReviewGraphPersist,
  getGraphBuildInfoForGraph,
  getLastGraphBuildInfo,
  getLastReviewGraphBuildAttempt,
  graphWasmTrapDetail,
  reviewGraphCachePath
} from "../chunk-3VH6AMUF.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-MAFUI3OL.js";
import "../chunk-VBLIMXHI.js";
import "../chunk-V6POXKJW.js";
import "../chunk-3ZA5FMP2.js";
import "../chunk-KYYOV4U2.js";
import "../chunk-UR6M5QIO.js";
import "../chunk-W6LFOP5G.js";
import "../chunk-ZXNXDWS7.js";
import "../chunk-3LOENRRA.js";
import "../chunk-AI7RKEES.js";
import "../chunk-G7OHIVWW.js";
import "../chunk-ISBTEWLT.js";
import "../chunk-5W3R6LFT.js";
import "../chunk-OBOR5DS4.js";
import "../chunk-MV4QHVKC.js";
import "../chunk-27L7NAFV.js";
import "../chunk-QMNRDEZ6.js";
import {
  isTreeSitterWasmAborted
} from "../chunk-Q32O2TBU.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-PL2234BE.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-LYXG57L2.js";
import "../chunk-5CAVGTMI.js";
import "../chunk-C33ZPVJR.js";
import "../chunk-ZWC4OP73.js";
import "../chunk-SNXZRATY.js";
import "../chunk-EJ74IC2X.js";
import "../chunk-2WPMOT7X.js";
import "../chunk-H3UU7TPM.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-C4V2AACE.js";
import "../chunk-Y5XOWFRO.js";
import "../chunk-SSCFO4JZ.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-S4WMKWS2.js";
import "../chunk-RQ77VHNW.js";
import "../chunk-EVJEPDQG.js";
import "../chunk-36GQRZV7.js";
import "../chunk-D4NN2M7X.js";
import "../chunk-MI52PWQ6.js";
import "../chunk-LLHPQ67G.js";
import "../chunk-3VVEB6LM.js";
import "../chunk-BJFHH2MM.js";
import "../chunk-ZC5RHPMO.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-5VKVSVSS.js";
import {
  setProjectTrustState
} from "../chunk-UNUAVBPM.js";
import {
  logExtension
} from "../chunk-OMBBGZSX.js";
import "../chunk-DNCD76KZ.js";
import "../chunk-PBHAV7ID.js";
import "../chunk-PBKYAE65.js";
import "../chunk-LJDODBBZ.js";
import {
  FactStore
} from "../chunk-CUKPTMQD.js";
import "../chunk-NQG3KXRA.js";
import "../chunk-NXL4FFQQ.js";

// dist/mcp/cli.js
import * as fs from "node:fs";
import * as path from "node:path";
process.env.PI_LENS_GRAPH_PERSIST_DEBOUNCE_MS = "3600000";
function cwdArg() {
  const equals = process.argv.find((arg) => arg.startsWith("--cwd="));
  if (equals)
    return equals.slice("--cwd=".length);
  const index = process.argv.indexOf("--cwd");
  if (index >= 0) {
    const value = process.argv[index + 1];
    if (!value || value.startsWith("-"))
      throw new Error("--cwd requires a directory");
    return value;
  }
  return process.cwd();
}
var FAILED = /* @__PURE__ */ Symbol("build-graph-failed");
function fail(reason) {
  process.stderr.write(`pi-lens build-graph failed: ${reason}
`);
  process.exitCode = 1;
  throw FAILED;
}
async function buildGraph() {
  const cwd = path.resolve(cwdArg());
  let stat;
  try {
    stat = fs.statSync(cwd);
  } catch (err) {
    fail(`cannot access cwd ${cwd}: ${err.message}`);
  }
  if (!stat.isDirectory())
    fail(`cwd is not a directory: ${cwd}`);
  const startedAt = Date.now();
  const graph = await buildOrUpdateGraph(cwd, [], new FactStore("mcp-cli"));
  const attempt = getLastReviewGraphBuildAttempt(cwd);
  if (!attempt || attempt.outcome !== "succeeded") {
    fail(attempt?.reason ?? attempt?.outcome ?? "build produced no result");
  }
  const persisted = flushReviewGraphPersist(cwd);
  if (!persisted.ok) {
    const buildInfo = getLastGraphBuildInfo();
    const snapshotPath = reviewGraphCachePath(cwd);
    if (!buildInfo.graphChanged && fs.existsSync(snapshotPath)) {
      const bytes = fs.statSync(snapshotPath).size;
      const durationMs2 = Date.now() - startedAt;
      process.stdout.write(`pi-lens build-graph: snapshot already current (mode=${buildInfo.mode}) files=${graph.fileNodes.size} nodes=${graph.nodes.size} edges=${graph.edges.length} jsonBytes=${bytes} durationMs=${durationMs2}
`);
      return;
    }
    fail(persisted.reason ?? "graph snapshot was not persisted");
  }
  const durationMs = Date.now() - startedAt;
  const coverage = persisted.coverage;
  const wasmTrappedFiles = getGraphBuildInfoForGraph(graph).wasmTrappedFiles ?? 0;
  const wasmAborted = isTreeSitterWasmAborted();
  if (wasmAborted || wasmTrappedFiles > 0) {
    const degraded = wasmAborted ? "review graph degraded \u2014 tree-sitter disabled for this process until restart" : graphWasmTrapDetail(wasmTrappedFiles);
    const recovery = wasmAborted ? "" : "those files were skipped and are re-extracted on the next build; ";
    process.stdout.write(`pi-lens build-graph: ${degraded}; ${recovery}` + (coverage?.partial ? `PARTIAL persist (cap=${coverage.cap} exceeded) persistedNodes=${coverage.persistedNodes}/${coverage.totalNodes} persistedEdges=${coverage.persistedEdges}/${coverage.totalEdges} ` : "") + `files=${graph.fileNodes.size} nodes=${graph.nodes.size} edges=${graph.edges.length} elements=${persisted.elements} jsonBytes=${persisted.bytes} durationMs=${durationMs}
`);
    return;
  }
  if (coverage?.partial) {
    process.stdout.write(`pi-lens build-graph: PARTIAL persist (cap=${coverage.cap} exceeded) files=${graph.fileNodes.size} nodes=${graph.nodes.size} edges=${graph.edges.length} persistedNodes=${coverage.persistedNodes}/${coverage.totalNodes} persistedEdges=${coverage.persistedEdges}/${coverage.totalEdges} elements=${persisted.elements} jsonBytes=${persisted.bytes} durationMs=${durationMs}
`);
    return;
  }
  process.stdout.write(`pi-lens build-graph: files=${graph.fileNodes.size} nodes=${graph.nodes.size} edges=${graph.edges.length} elements=${persisted.elements} jsonBytes=${persisted.bytes} durationMs=${durationMs}
`);
}
async function main() {
  setProjectTrustState("trusted");
  logExtension({
    subsystem: "project-trust",
    level: "debug",
    message: "build-graph: workspace trust belongs to the calling client; pi trust not consulted"
  });
  const command = process.argv[2];
  if (command !== "build-graph") {
    fail("usage: pi-lens build-graph [--cwd <dir>]");
  }
  await buildGraph();
}
main().catch((err) => {
  if (err === FAILED)
    return;
  process.stderr.write(`pi-lens build-graph failed: ${err instanceof Error ? err.message : String(err)}
`);
  process.exitCode = 1;
});
