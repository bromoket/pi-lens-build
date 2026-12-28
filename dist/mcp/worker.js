#!/usr/bin/env node
import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  analyzeFile
} from "../chunk-NDJO3FCV.js";
import "../chunk-XIATP6JH.js";
import "../chunk-RNIQ3WUV.js";
import "../chunk-RBFK2HNJ.js";
import "../chunk-PMQL72EP.js";
import "../chunk-GJNZUPO4.js";
import "../chunk-D6JZ2FEJ.js";
import "../chunk-DP37QI6A.js";
import "../chunk-FZBTDJBJ.js";
import "../chunk-KGUEUZM6.js";
import "../chunk-JRXH5UCF.js";
import "../chunk-OTV5KBIE.js";
import "../chunk-RQKIKDMN.js";
import "../chunk-HVYWVBSZ.js";
import "../chunk-PLDJ4RQC.js";
import "../chunk-OGLU7JJH.js";
import "../chunk-65O7HXGU.js";
import "../chunk-2I6SIOZ4.js";
import "../chunk-IHEXNI6A.js";
import "../chunk-CAXCNJDH.js";
import "../chunk-3MED75HT.js";
import "../chunk-PKLB2XJL.js";
import "../chunk-IV3NEXMY.js";
import "../chunk-3SHC7F5K.js";
import "../chunk-DWJAIRU3.js";
import "../chunk-2TPMGH3W.js";
import "../chunk-NLGGVIQV.js";
import "../chunk-UUGR7GS5.js";
import "../chunk-QNKZUI6D.js";
import "../chunk-ESIBBOZR.js";
import "../chunk-JGDJ47YJ.js";
import "../chunk-WDFOTZ7B.js";
import "../chunk-UP57LFEG.js";
import "../chunk-66W4RVUF.js";
import "../chunk-JLRXH3UO.js";
import "../chunk-PDXCX3CA.js";
import "../chunk-FFRZILKQ.js";
import "../chunk-Z54ZSOBZ.js";
import "../chunk-6HWVI6MI.js";
import "../chunk-M5UITYX6.js";
import "../chunk-XQJZKKTZ.js";
import "../chunk-QMNRDEZ6.js";
import "../chunk-X7XOY2JS.js";
import "../chunk-NQELZLCJ.js";
import {
  initLSPConfig
} from "../chunk-BI6BTWWV.js";
import "../chunk-7IWEIM5U.js";
import "../chunk-PYAAMQXF.js";
import "../chunk-6ASI53AQ.js";
import "../chunk-GGRTOVCQ.js";
import "../chunk-G3ASX2GL.js";
import "../chunk-R6H5KTZM.js";
import "../chunk-ZIJNEU7C.js";
import "../chunk-QYF5S6P6.js";
import {
  declareNoPiHost
} from "../chunk-FDQAECPU.js";
import "../chunk-E3CVQW7M.js";
import "../chunk-KA3X5C2X.js";
import "../chunk-SIF2NEGD.js";
import "../chunk-OD5CCSIY.js";
import "../chunk-XZQX7QPD.js";
import "../chunk-B4S27HJM.js";
import "../chunk-QRCYDMSV.js";
import "../chunk-PCII4YFG.js";
import "../chunk-2BEMIWEW.js";
import "../chunk-MIVOGGCA.js";
import "../chunk-CME6VUSD.js";
import "../chunk-KPDDBIOM.js";
import "../chunk-INOLZ7JJ.js";
import "../chunk-Z3CXADAH.js";
import "../chunk-G3PMMTF3.js";
import "../chunk-WNIR4QOP.js";
import "../chunk-S7EQ7HSG.js";
import "../chunk-62XPRU3W.js";
import "../chunk-ZN4Y6FKW.js";
import "../chunk-VFGMVQL4.js";
import "../chunk-RGZVJ7X6.js";
import "../chunk-WHH2H52H.js";
import "../chunk-LXWVPSRW.js";
import {
  setProjectTrustState,
  settleRegistryWritesBeforeExit
} from "../chunk-532IIGQB.js";
import {
  logExtension
} from "../chunk-2K3MBIZS.js";
import "../chunk-MODSN5ZX.js";
import "../chunk-TJKH47KH.js";
import "../chunk-NNAUY4RR.js";
import "../chunk-IUOGRQO4.js";
import "../chunk-LJDODBBZ.js";
import "../chunk-2U54ONB2.js";
import "../chunk-VKQI3QBW.js";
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
  declareNoPiHost();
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
