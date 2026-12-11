import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);

// dist/clients/deps/ast-grep-napi.js
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
var _require = createRequire(import.meta.url);
function loadAstGrepNapi() {
  try {
    const entry = _require.resolve("@ast-grep/napi");
    return import(pathToFileURL(entry).href);
  } catch {
    return import("@ast-grep/napi");
  }
}
function loadAstGrepNapiSync() {
  try {
    return _require("@ast-grep/napi");
  } catch {
    return void 0;
  }
}

export {
  loadAstGrepNapi,
  loadAstGrepNapiSync
};
