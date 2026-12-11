#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-C47P62NP.js";
import "../chunk-AQUBTCFV.js";
import "../chunk-XRNQU5QF.js";
import "../chunk-NQO5J2VT.js";
import "../chunk-TV3QQTS4.js";
import "../chunk-PT3FK5EI.js";
import "../chunk-IPXIQ6IE.js";
import "../chunk-KUUM7ART.js";
import "../chunk-TMOIWFAX.js";
import "../chunk-77N55UEO.js";
import "../chunk-HBANFTM5.js";
import "../chunk-FC3KAUJW.js";
import "../chunk-FHUWCUO6.js";
import "../chunk-AHGFSQLQ.js";
import "../chunk-6WZN45PG.js";
import "../chunk-ENJI6RLW.js";
import "../chunk-UAFYSYLC.js";
import "../chunk-3VH6AMUF.js";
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
import {
  initLSPConfig
} from "../chunk-3LOENRRA.js";
import "../chunk-AI7RKEES.js";
import "../chunk-G7OHIVWW.js";
import "../chunk-ISBTEWLT.js";
import "../chunk-5W3R6LFT.js";
import "../chunk-OBOR5DS4.js";
import "../chunk-MV4QHVKC.js";
import "../chunk-27L7NAFV.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-Q32O2TBU.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-PL2234BE.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-LYXG57L2.js";
import "../chunk-5CAVGTMI.js";
import "../chunk-C33ZPVJR.js";
import "../chunk-ZWC4OP73.js";
import "../chunk-SNXZRATY.js";
import "../chunk-EXXYWXF4.js";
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
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-UNUAVBPM.js";
import {
  logExtension
} from "../chunk-OMBBGZSX.js";
import "../chunk-DNCD76KZ.js";
import "../chunk-PBHAV7ID.js";
import "../chunk-PBKYAE65.js";
import "../chunk-LJDODBBZ.js";
import "../chunk-CUKPTMQD.js";
import "../chunk-NQG3KXRA.js";
import "../chunk-NXL4FFQQ.js";

// dist/mcp/worker.js
function arg(name) {
  const prefix = `--${name}=`;
  const found = process.argv.find((value) => value.startsWith(prefix));
  return found ? found.slice(prefix.length) : void 0;
}
async function main() {
  setProjectTrustState("trusted");
  logExtension({
    subsystem: "project-trust",
    level: "debug",
    message: "mcp-worker: workspace trust belongs to the MCP client; pi trust not consulted"
  });
  const file = arg("file");
  const cwd = arg("cwd") ?? process.cwd();
  if (!file) {
    process.stderr.write("worker: --file is required\n");
    process.exit(2);
  }
  let flags;
  const flagsRaw = arg("flags");
  if (flagsRaw) {
    try {
      flags = JSON.parse(flagsRaw);
    } catch {
      process.stderr.write("worker: --flags must be valid JSON\n");
      process.exit(2);
    }
  }
  try {
    await initLSPConfig(cwd);
  } catch (err) {
    logExtension({
      subsystem: "lsp-config",
      level: "warn",
      message: `mcp-worker: initLSPConfig failed for ${cwd}: ${String(err)}`
    });
  }
  const result = await analyzeFile(file, cwd, { flags });
  if (!await settleRegistryWritesBeforeExit())
    process.stderr.write("worker: registry writes still pending at exit; this worker's instances.json entry may outlive it\n");
  process.stdout.write(JSON.stringify(result), () => process.exit(0));
}
main().catch((err) => {
  process.stderr.write(`worker failed: ${err.message}
`);
  process.exit(1);
});
