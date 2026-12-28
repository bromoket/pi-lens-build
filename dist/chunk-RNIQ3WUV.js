import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  isTestRolePath
} from "./chunk-532IIGQB.js";

// dist/clients/collateral-test-role.js
function isTestRoleCollateral(filePath) {
  try {
    return isTestRolePath(filePath);
  } catch {
    return false;
  }
}

export {
  isTestRoleCollateral
};
