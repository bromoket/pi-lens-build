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
} from "../chunk-CHY3P5GB.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-WGKAXCII.js";
import "../chunk-QHIK5C2U.js";
import "../chunk-VU3KCJUH.js";
import "../chunk-3GYZUNQ2.js";
import "../chunk-VNJRQTBU.js";
import "../chunk-MC7L4CDL.js";
import "../chunk-WTKAGYIQ.js";
import "../chunk-HHZMM73F.js";
import "../chunk-43SYHMJE.js";
import "../chunk-VIIM7WS6.js";
import "../chunk-OTXFBYEV.js";
import "../chunk-CUCRXSIF.js";
import "../chunk-5W3R6LFT.js";
import "../chunk-GRKUOQRZ.js";
import "../chunk-M42GFSM4.js";
import "../chunk-OVYLBOGW.js";
import "../chunk-QMNRDEZ6.js";
import {
  isTreeSitterWasmAborted
} from "../chunk-P642GZUJ.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-GF5C5BEJ.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-G6OW5VYT.js";
import "../chunk-BMY4ZF2L.js";
import "../chunk-6FSKECOH.js";
import "../chunk-EQXIIXGV.js";
import "../chunk-TWY6JNSQ.js";
import "../chunk-I4CYTENB.js";
import "../chunk-2BSPY267.js";
import "../chunk-F4UAKBRH.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-ARZKVQW5.js";
import "../chunk-NCU33EQA.js";
import "../chunk-IRNE2B3C.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-23ILY2PB.js";
import "../chunk-BZ6XKG5E.js";
import "../chunk-DW5DNCTS.js";
import "../chunk-2SQUC74V.js";
import "../chunk-WHH2H52H.js";
import "../chunk-IEEXQK3N.js";
import "../chunk-H64AEHQV.js";
import "../chunk-NGF3OMCO.js";
import "../chunk-3MUGXXZA.js";
import "../chunk-5ISNYMZX.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-AIR3UDQA.js";
import {
  setProjectTrustState
} from "../chunk-YQPGVPP6.js";
import {
  logExtension
} from "../chunk-WIVGLEVM.js";
import "../chunk-2ADFB3UU.js";
import "../chunk-X54FP746.js";
import "../chunk-FDIBYLGY.js";
import "../chunk-LJDODBBZ.js";
import {
  FactStore
} from "../chunk-XUUP4ZCU.js";
import "../chunk-RUUHKDJQ.js";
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
