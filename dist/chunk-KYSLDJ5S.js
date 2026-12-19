import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  detectFileRole
} from "./chunk-5SIMPJ2S.js";

// dist/clients/collateral-test-role.js
function isTestRoleCollateral(filePath) {
  try {
    return detectFileRole(filePath) === "test";
  } catch {
    return false;
  }
}

export {
  isTestRoleCollateral
};
