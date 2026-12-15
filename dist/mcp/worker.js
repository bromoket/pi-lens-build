#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-6RFEE3VK.js";
import "../chunk-KVJ5BCFM.js";
import "../chunk-BJMOUHY3.js";
import "../chunk-EJORRUOM.js";
import "../chunk-IHLNAJYE.js";
import "../chunk-TVQBYMTB.js";
import "../chunk-H3S7JIIU.js";
import "../chunk-YXBGZOWS.js";
import "../chunk-7M6Z5ENL.js";
import "../chunk-MLO4MIST.js";
import "../chunk-UTYZOBLB.js";
import "../chunk-YUIH4GLS.js";
import "../chunk-ORPI5GRC.js";
import "../chunk-RFKHDJBG.js";
import "../chunk-PYJP6FRM.js";
import "../chunk-26IIAWYA.js";
import "../chunk-WDM7LYIG.js";
import "../chunk-A3BBBWC7.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-KWEM3XQ7.js";
import "../chunk-QHIK5C2U.js";
import "../chunk-HD7H64UN.js";
import "../chunk-3GYZUNQ2.js";
import "../chunk-VNJRQTBU.js";
import "../chunk-MC7L4CDL.js";
import "../chunk-WTKAGYIQ.js";
import "../chunk-HHZMM73F.js";
import {
  initLSPConfig
} from "../chunk-IR2P5EFQ.js";
import "../chunk-VIIM7WS6.js";
import "../chunk-OTXFBYEV.js";
import "../chunk-CUCRXSIF.js";
import "../chunk-5W3R6LFT.js";
import "../chunk-GRKUOQRZ.js";
import "../chunk-M42GFSM4.js";
import "../chunk-OVYLBOGW.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-P642GZUJ.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-GF5C5BEJ.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-G6OW5VYT.js";
import "../chunk-BMY4ZF2L.js";
import "../chunk-6FSKECOH.js";
import "../chunk-EQXIIXGV.js";
import "../chunk-TWY6JNSQ.js";
import "../chunk-RZZXVWS5.js";
import "../chunk-I4CYTENB.js";
import "../chunk-2BSPY267.js";
import "../chunk-F4UAKBRH.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-DTWL72SQ.js";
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
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-YQPGVPP6.js";
import {
  logExtension
} from "../chunk-WIVGLEVM.js";
import "../chunk-2ADFB3UU.js";
import "../chunk-X54FP746.js";
import "../chunk-FDIBYLGY.js";
import "../chunk-LJDODBBZ.js";
import "../chunk-XUUP4ZCU.js";
import "../chunk-RUUHKDJQ.js";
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
