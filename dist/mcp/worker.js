#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-Q5WKNSU3.js";
import "../chunk-KYSLDJ5S.js";
import "../chunk-SD4EK4SJ.js";
import "../chunk-U234ZVU3.js";
import "../chunk-DO6TNJ66.js";
import "../chunk-JSO7T2GV.js";
import "../chunk-GQR6EHRY.js";
import "../chunk-5SWUNRDW.js";
import "../chunk-SGYOKCVO.js";
import "../chunk-YMUB4MMK.js";
import "../chunk-EVSO66DI.js";
import "../chunk-K3JB3AUS.js";
import "../chunk-3ZPGYEW3.js";
import "../chunk-EHVPAWI3.js";
import "../chunk-LHVFJZKY.js";
import "../chunk-XIAIH3MW.js";
import "../chunk-GUABEGN3.js";
import "../chunk-5J7KL23W.js";
import "../chunk-7XBHCP5Z.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-6KKOR7RG.js";
import "../chunk-TYHLXTEK.js";
import "../chunk-2TPMGH3W.js";
import "../chunk-HADONTEH.js";
import "../chunk-U3LFTKYD.js";
import "../chunk-HZV46MQY.js";
import "../chunk-T2BF3ZG5.js";
import "../chunk-NB23QVP3.js";
import "../chunk-K6YP2WZM.js";
import "../chunk-WUMD5AEL.js";
import "../chunk-WQ54WEW3.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-FAEF3OZY.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-TZXUHIM3.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-7QZMSDFV.js";
import "../chunk-6AQCN2JU.js";
import {
  initLSPConfig
} from "../chunk-BHHKJ4KT.js";
import "../chunk-DMWQILFC.js";
import "../chunk-AUBZXUVK.js";
import "../chunk-S5IBJUMI.js";
import "../chunk-WUG2DWWO.js";
import "../chunk-N7NYFZRR.js";
import "../chunk-O3YC7O6O.js";
import "../chunk-DX7UWY5I.js";
import "../chunk-YV2ZA2QR.js";
import "../chunk-FSZUWMDO.js";
import "../chunk-Q5M7BH5I.js";
import "../chunk-QYF5S6P6.js";
import "../chunk-GVHQRTWF.js";
import "../chunk-AEBB63WE.js";
import "../chunk-5Y6WTXIF.js";
import "../chunk-CIA7X2PZ.js";
import "../chunk-ZUVEKKTH.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-IJYGIDF4.js";
import "../chunk-I7BTGFSU.js";
import "../chunk-US73EUDR.js";
import "../chunk-QZBDXDFS.js";
import "../chunk-SQPL4LSD.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-AM3MLB26.js";
import "../chunk-5FVFJDFL.js";
import "../chunk-4B7IUWZF.js";
import "../chunk-WHH2H52H.js";
import "../chunk-X4KUVZYI.js";
import "../chunk-SAYTTIVS.js";
import "../chunk-LAFRSSRN.js";
import {
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-6ATQWCSP.js";
import {
  logExtension
} from "../chunk-5SIMPJ2S.js";
import "../chunk-USOZFC5C.js";
import "../chunk-DLNNBYVB.js";
import "../chunk-4G74NCTZ.js";
import "../chunk-LJDODBBZ.js";
import "../chunk-ALSAPOHD.js";
import "../chunk-X2IYVBQ7.js";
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
