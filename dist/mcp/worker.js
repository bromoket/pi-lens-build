#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-CMALW6LZ.js";
import "../chunk-ICWZYZRZ.js";
import "../chunk-MMOCAAYF.js";
import "../chunk-P7NRJ4II.js";
import "../chunk-F7AKHUGP.js";
import "../chunk-H5ECDFAB.js";
import "../chunk-AEN4FLM4.js";
import "../chunk-46SJBH3A.js";
import "../chunk-YXBRWIKS.js";
import "../chunk-RRROZNQ4.js";
import "../chunk-A6J6VRBI.js";
import "../chunk-2W54KY7I.js";
import "../chunk-6ED73URT.js";
import "../chunk-3PHSKHXI.js";
import "../chunk-SO3Q7AWT.js";
import "../chunk-UH46BDSP.js";
import "../chunk-KG3AYTEO.js";
import "../chunk-BWRAPXJQ.js";
import "../chunk-CZEZWJWV.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-OWTUNOJU.js";
import "../chunk-5JWSLWYC.js";
import "../chunk-2TPMGH3W.js";
import "../chunk-SQN6ZKYB.js";
import "../chunk-DO5X47XZ.js";
import "../chunk-MU6VGEE5.js";
import "../chunk-BDEVUZJO.js";
import "../chunk-RML6DG27.js";
import "../chunk-B6HM6BX7.js";
import "../chunk-EXBCDFEW.js";
import "../chunk-ONVXUNVD.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-JHRJWYGD.js";
import "../chunk-TUFYZV7S.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-RND5AUR5.js";
import "../chunk-MJ3FZ5K7.js";
import {
  initLSPConfig
} from "../chunk-62JIDGKU.js";
import "../chunk-Q7LQXDWX.js";
import "../chunk-WLEIOFSA.js";
import "../chunk-DKUKERPP.js";
import "../chunk-KT2T33TX.js";
import "../chunk-XNFN4EDB.js";
import "../chunk-TS32OO3U.js";
import "../chunk-EWQ2RVHC.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-LUYQB5BU.js";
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
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-4EDBQ37M.js";
import {
  logExtension
} from "../chunk-SBQZ7ZAA.js";
import "../chunk-OCIW6LFY.js";
import "../chunk-2VV2XW2J.js";
import "../chunk-RW372LZX.js";
import "../chunk-IUOGRQO4.js";
import "../chunk-LJDODBBZ.js";
import "../chunk-IXDCR2TW.js";
import "../chunk-IVMRJZ6O.js";
import "../chunk-J3JEGRZN.js";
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
