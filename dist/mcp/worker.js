#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-GYEFOCWG.js";
import "../chunk-FNMVVWOT.js";
import "../chunk-CHYO24UN.js";
import "../chunk-2PSUVPUR.js";
import "../chunk-O3RNVONT.js";
import "../chunk-NGMMPNML.js";
import "../chunk-N2DJU6YY.js";
import "../chunk-M6NK4Y6G.js";
import "../chunk-VHLRO6KZ.js";
import "../chunk-CQWKVTRH.js";
import "../chunk-WP72ED23.js";
import "../chunk-W6WHIOFX.js";
import "../chunk-5BTNE6OU.js";
import "../chunk-JVNQM6OR.js";
import "../chunk-4DUOQCRB.js";
import "../chunk-DNDMXIRH.js";
import "../chunk-HE2DPNGB.js";
import "../chunk-ANOEP67Q.js";
import "../chunk-RZ7R5XWF.js";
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
import "../chunk-OYLP2J7U.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-5OTRW63F.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-N25VRBUP.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-Q3BQZFHA.js";
import "../chunk-UVXHPDUE.js";
import {
  initLSPConfig
} from "../chunk-DXXNBA37.js";
import "../chunk-VXEYO4TL.js";
import "../chunk-CE2SX3I6.js";
import "../chunk-UM2H6OG7.js";
import "../chunk-UOBK764O.js";
import "../chunk-CJMP352P.js";
import "../chunk-UGBOAPZW.js";
import "../chunk-2TU7YJTY.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-A6BNLDAA.js";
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
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-BIK3TNA2.js";
import {
  logExtension
} from "../chunk-TJNJ5ABG.js";
import "../chunk-P3BSEZP6.js";
import "../chunk-IY643IGU.js";
import "../chunk-AW2PPE2O.js";
import "../chunk-IUOGRQO4.js";
import "../chunk-LJDODBBZ.js";
import "../chunk-LY6UEY7K.js";
import "../chunk-FW4Q5M6D.js";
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
