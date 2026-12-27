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
} from "../chunk-DCHOHCF3.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-YH6OTEQ6.js";
import "../chunk-NHJBMOAT.js";
import "../chunk-L3LKUISA.js";
import "../chunk-2TPMGH3W.js";
import "../chunk-TLMQZ5O4.js";
import "../chunk-AQDSV4LS.js";
import "../chunk-NBZYWU4N.js";
import "../chunk-533LMQGJ.js";
import "../chunk-UTNL4XWZ.js";
import "../chunk-WDFOTZ7B.js";
import "../chunk-2OAMWEST.js";
import "../chunk-QHWMX7BE.js";
import "../chunk-WDAQFOW2.js";
import "../chunk-PRO6XXO7.js";
import {
  isTreeSitterWasmAborted
} from "../chunk-V6AC6ZVK.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-FADQENSD.js";
import "../chunk-7TRV2U4V.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-T5FIYDXC.js";
import "../chunk-XU2EBPJG.js";
import "../chunk-U6PHM4SA.js";
import "../chunk-JIFVH6PY.js";
import "../chunk-CFL5URUR.js";
import "../chunk-TYFWRZAQ.js";
import "../chunk-6L6TNA4Q.js";
import "../chunk-OSW4LYAS.js";
import "../chunk-R6GKX2KC.js";
import "../chunk-NLHX62DY.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-6SEGF546.js";
import "../chunk-763B2DX2.js";
import "../chunk-6PGIMRP4.js";
import "../chunk-65BRPELH.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-XZQX7QPD.js";
import "../chunk-UHGHNSHL.js";
import "../chunk-QRCYDMSV.js";
import "../chunk-HHLXN4WZ.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-MIVOGGCA.js";
import "../chunk-LCIOH5BN.js";
import "../chunk-AXU5BIFE.js";
import "../chunk-ZRRCSX3I.js";
import "../chunk-ITFBP6SC.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-C5PI6DTM.js";
import "../chunk-A5XQFQVI.js";
import "../chunk-TDCTDGP6.js";
import "../chunk-KTMVA634.js";
import "../chunk-P2VFB4XL.js";
import "../chunk-QYPZQBYD.js";
import "../chunk-WHH2H52H.js";
import {
  setProjectTrustState
} from "../chunk-MSTUA23N.js";
import "../chunk-SQ6P77JE.js";
import "../chunk-VSDBQ5L4.js";
import {
  logExtension
} from "../chunk-DS242SNK.js";
import "../chunk-SMF6QWNB.js";
import "../chunk-R7SIJES5.js";
import "../chunk-7ZI5XSNC.js";
import "../chunk-IUOGRQO4.js";
import "../chunk-LJDODBBZ.js";
import {
  FactStore
} from "../chunk-WUTX4GBE.js";
import "../chunk-5LTTHVGG.js";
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
