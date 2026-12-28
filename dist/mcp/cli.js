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
} from "../chunk-CAXCNJDH.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-IV3NEXMY.js";
import "../chunk-3SHC7F5K.js";
import "../chunk-DWJAIRU3.js";
import "../chunk-2TPMGH3W.js";
import "../chunk-NLGGVIQV.js";
import "../chunk-UUGR7GS5.js";
import "../chunk-QNKZUI6D.js";
import "../chunk-ESIBBOZR.js";
import "../chunk-JGDJ47YJ.js";
import "../chunk-WDFOTZ7B.js";
import "../chunk-UP57LFEG.js";
import "../chunk-66W4RVUF.js";
import "../chunk-JLRXH3UO.js";
import "../chunk-PDXCX3CA.js";
import {
  isTreeSitterWasmAborted
} from "../chunk-FFRZILKQ.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-M5UITYX6.js";
import "../chunk-XQJZKKTZ.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-X7XOY2JS.js";
import "../chunk-NQELZLCJ.js";
import "../chunk-BI6BTWWV.js";
import "../chunk-7IWEIM5U.js";
import "../chunk-PYAAMQXF.js";
import "../chunk-6ASI53AQ.js";
import "../chunk-GGRTOVCQ.js";
import "../chunk-G3ASX2GL.js";
import "../chunk-R6H5KTZM.js";
import "../chunk-ZIJNEU7C.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-E3CVQW7M.js";
import "../chunk-KA3X5C2X.js";
import "../chunk-SIF2NEGD.js";
import "../chunk-OD5CCSIY.js";
import "../chunk-XZQX7QPD.js";
import "../chunk-B4S27HJM.js";
import "../chunk-QRCYDMSV.js";
import "../chunk-PCII4YFG.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-MIVOGGCA.js";
import "../chunk-CME6VUSD.js";
import "../chunk-KPDDBIOM.js";
import "../chunk-INOLZ7JJ.js";
import "../chunk-Z3CXADAH.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-WNIR4QOP.js";
import "../chunk-S7EQ7HSG.js";
import "../chunk-62XPRU3W.js";
import "../chunk-ZN4Y6FKW.js";
import "../chunk-VFGMVQL4.js";
import "../chunk-RGZVJ7X6.js";
import "../chunk-WHH2H52H.js";
import "../chunk-LXWVPSRW.js";
import {
  setProjectTrustState
} from "../chunk-532IIGQB.js";
import {
  logExtension
} from "../chunk-2K3MBIZS.js";
import "../chunk-MODSN5ZX.js";
import "../chunk-TJKH47KH.js";
import "../chunk-NNAUY4RR.js";
import "../chunk-IUOGRQO4.js";
import "../chunk-LJDODBBZ.js";
import {
  FactStore
} from "../chunk-2U54ONB2.js";
import "../chunk-VKQI3QBW.js";
import "../chunk-J3JEGRZN.js";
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
