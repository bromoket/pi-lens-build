#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-3JILFVPO.js";
import "../chunk-MDH2FSOC.js";
import "../chunk-WB2AVICG.js";
import "../chunk-OMBO63DJ.js";
import "../chunk-M66KJN5X.js";
import "../chunk-KJIPPPEL.js";
import "../chunk-JMTMN6JF.js";
import "../chunk-QXNTDVSG.js";
import "../chunk-7E7BGCKC.js";
import "../chunk-ZNMFDMU4.js";
import "../chunk-K4LPT6NX.js";
import "../chunk-OPOVHHML.js";
import "../chunk-BKNLFZ6D.js";
import "../chunk-MJCKVKUO.js";
import "../chunk-BV4ZM6G4.js";
import "../chunk-Y3CNEE5L.js";
import "../chunk-XO3ZZGI2.js";
import "../chunk-5JXYWWHD.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-QR4NHKOS.js";
import "../chunk-VBLIMXHI.js";
import "../chunk-I6KOKCFX.js";
import "../chunk-WSMOBGWG.js";
import "../chunk-4Q7IS23T.js";
import "../chunk-RF67K5PF.js";
import "../chunk-UJKCUDWY.js";
import "../chunk-ZXNXDWS7.js";
import {
  initLSPConfig
} from "../chunk-H64627MU.js";
import "../chunk-JKX5ENJW.js";
import "../chunk-E3RU6XMP.js";
import "../chunk-ISBTEWLT.js";
import "../chunk-5W3R6LFT.js";
import "../chunk-NN2K7EOG.js";
import "../chunk-73GVGTWV.js";
import "../chunk-5JSEDWWK.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-GEBNHBQA.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-PHIG4GM6.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-IKP3LG4C.js";
import "../chunk-ZCJ4VGFX.js";
import "../chunk-27O42Q36.js";
import "../chunk-7MP3FZRJ.js";
import "../chunk-CAQ7CTSG.js";
import "../chunk-POC5ZIHH.js";
import "../chunk-MDAMW3FM.js";
import "../chunk-2WPMOT7X.js";
import "../chunk-H3UU7TPM.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-7EMF7TWJ.js";
import "../chunk-O3O52QLL.js";
import "../chunk-47EZCBDN.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-ZSLHU5TP.js";
import "../chunk-7UCYSXML.js";
import "../chunk-7AGXHWKD.js";
import "../chunk-Q3QLDK7Q.js";
import "../chunk-D4NN2M7X.js";
import "../chunk-QE5JKTSB.js";
import "../chunk-UBKZP4LL.js";
import "../chunk-JCGR3YQA.js";
import "../chunk-IZYOXD6T.js";
import "../chunk-VZJQ5OOZ.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-GFVKF2YF.js";
import {
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-XTSWZ5AD.js";
import {
  logExtension
} from "../chunk-Z56WHFQL.js";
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
