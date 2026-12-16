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
} from "../chunk-OEKUJL2M.js";
import "../chunk-3MED75HT.js";
import "../chunk-5W3R6LFT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-VA2KPSPC.js";
import "../chunk-ULXLD5D4.js";
import "../chunk-TSK2EXOR.js";
import "../chunk-WJ4EUCW5.js";
import "../chunk-6JJDBAU6.js";
import "../chunk-N44ESOKN.js";
import "../chunk-6HPQI6NC.js";
import "../chunk-FLD6JJGT.js";
import "../chunk-CARLXHVP.js";
import "../chunk-OJIKARTS.js";
import "../chunk-U7FGEC6I.js";
import "../chunk-RGQB3T2K.js";
import "../chunk-YVRLWO6I.js";
import "../chunk-I47ZGEH7.js";
import "../chunk-6LXJBNB3.js";
import "../chunk-QMNRDEZ6.js";
import {
  isTreeSitterWasmAborted
} from "../chunk-P3YWRZVI.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-QS4JP4Q5.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-PZWXAPJB.js";
import "../chunk-KBD6WOIK.js";
import "../chunk-SCVUQHNF.js";
import "../chunk-NQPAEUCX.js";
import "../chunk-ZWOOEDIW.js";
import "../chunk-V3PKL6BF.js";
import "../chunk-ZUVEKKTH.js";
import "../chunk-3WC7RUL7.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-XY4AHZ6O.js";
import "../chunk-R2VOVHS4.js";
import "../chunk-664K76XV.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-LTJIB5SV.js";
import "../chunk-HYGDPAWY.js";
import "../chunk-WXHAVYE6.js";
import "../chunk-WHH2H52H.js";
import "../chunk-SKY5ZCV3.js";
import "../chunk-LCGUPAJV.js";
import "../chunk-S4QMONAK.js";
import "../chunk-V7LPFZTJ.js";
import "../chunk-T3AE46K3.js";
import "../chunk-X5XDJKWY.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-ALWW72WA.js";
import {
  setProjectTrustState
} from "../chunk-HGBPAOO7.js";
import {
  logExtension
} from "../chunk-GH3YSITW.js";
import "../chunk-ARW4YUJQ.js";
import "../chunk-UBVAH4GX.js";
import "../chunk-E2SGD7PT.js";
import "../chunk-LJDODBBZ.js";
import {
  FactStore
} from "../chunk-N5QW3YI4.js";
import "../chunk-M2VMQCZO.js";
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
