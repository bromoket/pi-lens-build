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
} from "../chunk-3AISJ6ZM.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-QRYIXKUC.js";
import "../chunk-5JWSLWYC.js";
import "../chunk-2TPMGH3W.js";
import "../chunk-SQN6ZKYB.js";
import "../chunk-DO5X47XZ.js";
import "../chunk-MU6VGEE5.js";
import "../chunk-BDEVUZJO.js";
import "../chunk-RML6DG27.js";
import "../chunk-B6HM6BX7.js";
import "../chunk-EXBCDFEW.js";
import {
  isTreeSitterWasmAborted
} from "../chunk-ONVXUNVD.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-JHRJWYGD.js";
import "../chunk-TUFYZV7S.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-RND5AUR5.js";
import "../chunk-MJ3FZ5K7.js";
import "../chunk-62JIDGKU.js";
import "../chunk-Q7LQXDWX.js";
import "../chunk-WLEIOFSA.js";
import "../chunk-DKUKERPP.js";
import "../chunk-KT2T33TX.js";
import "../chunk-XNFN4EDB.js";
import "../chunk-TS32OO3U.js";
import "../chunk-EWQ2RVHC.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-WCOSVUV6.js";
import "../chunk-VHFH5AT5.js";
import "../chunk-XZB464RC.js";
import "../chunk-OQPG5CGS.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-ZUVEKKTH.js";
import "../chunk-5TWRIZ6X.js";
import "../chunk-QRCYDMSV.js";
import "../chunk-665SOJOD.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-LGRSM36J.js";
import "../chunk-AYRQRGTP.js";
import "../chunk-ITMC7VFF.js";
import "../chunk-IXVFAAG7.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-USOAE3HD.js";
import "../chunk-NDRD35HC.js";
import "../chunk-AHFQCB2A.js";
import "../chunk-ZCQQL7ZY.js";
import "../chunk-26QRD73M.js";
import "../chunk-X5S5TSVW.js";
import "../chunk-WHH2H52H.js";
import {
  setProjectTrustState
} from "../chunk-4EDBQ37M.js";
import {
  logExtension
} from "../chunk-SBQZ7ZAA.js";
import "../chunk-OCIW6LFY.js";
import "../chunk-2VV2XW2J.js";
import "../chunk-RW372LZX.js";
import "../chunk-IUOGRQO4.js";
import "../chunk-LJDODBBZ.js";
import {
  FactStore
} from "../chunk-IXDCR2TW.js";
import "../chunk-IVMRJZ6O.js";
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
