import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  isUntrustedProjectPath,
  recordProjectCommandRefusal
} from "./chunk-6ATQWCSP.js";

// dist/clients/command-path.js
import { statSync } from "node:fs";
import * as path from "node:path";
function findCommandOnPath(command, isWindows) {
  const pathEnv = process.env.PATH || process.env.Path || process.env.path || "";
  const dirs = pathEnv.split(path.delimiter);
  const names = isWindows ? [command, `${command}.exe`, `${command}.cmd`, `${command}.bat`] : [command];
  for (const dir of dirs) {
    if (!dir)
      continue;
    for (const name of names) {
      const candidate = isWindows ? path.join(dir, name) : `${dir}${path.sep}${name}`;
      try {
        const stat = statSync(candidate);
        if (!stat.isFile() || stat.size === 0)
          continue;
        if (isUntrustedProjectPath(candidate)) {
          recordProjectCommandRefusal(candidate);
          continue;
        }
        return candidate;
      } catch {
      }
    }
  }
  return null;
}

export {
  findCommandOnPath
};
