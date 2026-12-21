import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  testOnlyEnv
} from "./chunk-IUOGRQO4.js";

// dist/clients/scanner-temp-root.js
import * as os from "node:os";
function scannerReportParentDir() {
  const override = testOnlyEnv("PI_LENS_TEST_SCANNER_TMPDIR")?.trim();
  return override && override.length > 0 ? override : os.tmpdir();
}

export {
  scannerReportParentDir
};
