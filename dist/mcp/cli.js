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
} from "../chunk-RZ7R5XWF.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-NV6CGRHH.js";
import "../chunk-FKBVHW5Y.js";
import "../chunk-2TPMGH3W.js";
import "../chunk-DFP4C5SG.js";
import "../chunk-CIX6ERN3.js";
import "../chunk-VIHH6MFE.js";
import "../chunk-BW4J7TAX.js";
import "../chunk-VBATSYYH.js";
import "../chunk-NQ76VV6U.js";
import "../chunk-WDPULXLJ.js";
import {
  isTreeSitterWasmAborted
} from "../chunk-OYLP2J7U.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-5OTRW63F.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-N25VRBUP.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-Q3BQZFHA.js";
import "../chunk-UVXHPDUE.js";
import "../chunk-DXXNBA37.js";
import "../chunk-VXEYO4TL.js";
import "../chunk-CE2SX3I6.js";
import "../chunk-UM2H6OG7.js";
import "../chunk-UOBK764O.js";
import "../chunk-CJMP352P.js";
import "../chunk-UGBOAPZW.js";
import "../chunk-2TU7YJTY.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-KGQ6ZAUK.js";
import "../chunk-A2LNOT6K.js";
import "../chunk-MSTMACTG.js";
import "../chunk-KWKVNEEY.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-ZUVEKKTH.js";
import "../chunk-Y4TQBRQC.js";
import "../chunk-QRCYDMSV.js";
import "../chunk-2PW7YR3E.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-RFMWA44W.js";
import "../chunk-W76SRJX7.js";
import "../chunk-UULF46BA.js";
import "../chunk-S63MFIZ7.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-36BHOJSU.js";
import "../chunk-CQ5WEOQ5.js";
import "../chunk-KUGSUL23.js";
import "../chunk-ZHA7HC4S.js";
import "../chunk-7IHYV2JU.js";
import "../chunk-NBRJVBEP.js";
import "../chunk-WHH2H52H.js";
import {
  setProjectTrustState
} from "../chunk-BIK3TNA2.js";
import {
  logExtension
} from "../chunk-TJNJ5ABG.js";
import "../chunk-P3BSEZP6.js";
import "../chunk-IY643IGU.js";
import "../chunk-AW2PPE2O.js";
import "../chunk-IUOGRQO4.js";
import "../chunk-LJDODBBZ.js";
import {
  FactStore
} from "../chunk-LY6UEY7K.js";
import "../chunk-FW4Q5M6D.js";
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
