#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-VMWU55HD.js";
import "../chunk-V7ZF4ND5.js";
import "../chunk-JE34GFEG.js";
import "../chunk-NYZVN33V.js";
import "../chunk-BERWPPTE.js";
import "../chunk-XWMOVHZ4.js";
import "../chunk-ZBRHYPBO.js";
import "../chunk-JWO4SSZP.js";
import "../chunk-PO6GPEKC.js";
import "../chunk-MZGJSOTS.js";
import "../chunk-PNWJT2L7.js";
import "../chunk-KUHYXSZA.js";
import "../chunk-PHHSRBHF.js";
import "../chunk-WVINQSRJ.js";
import "../chunk-EJDJCAIE.js";
import "../chunk-IHZ3TM7W.js";
import "../chunk-Q3YNM2UT.js";
import "../chunk-OEKUJL2M.js";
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
import {
  initLSPConfig
} from "../chunk-CARLXHVP.js";
import "../chunk-OJIKARTS.js";
import "../chunk-U7FGEC6I.js";
import "../chunk-RGQB3T2K.js";
import "../chunk-YVRLWO6I.js";
import "../chunk-I47ZGEH7.js";
import "../chunk-6LXJBNB3.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-P3YWRZVI.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-QS4JP4Q5.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-PZWXAPJB.js";
import "../chunk-KBD6WOIK.js";
import "../chunk-SCVUQHNF.js";
import "../chunk-NQPAEUCX.js";
import "../chunk-ZWOOEDIW.js";
import "../chunk-W6U5Q5PJ.js";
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
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-HGBPAOO7.js";
import {
  logExtension
} from "../chunk-GH3YSITW.js";
import "../chunk-ARW4YUJQ.js";
import "../chunk-UBVAH4GX.js";
import "../chunk-E2SGD7PT.js";
import "../chunk-LJDODBBZ.js";
import "../chunk-N5QW3YI4.js";
import "../chunk-M2VMQCZO.js";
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
