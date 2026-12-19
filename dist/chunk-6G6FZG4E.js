import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  resolveToolCommandWithInstallFallback,
  ruffConfigArgs
} from "./chunk-5J7KL23W.js";
import "./chunk-7QZMSDFV.js";
import "./chunk-6AQCN2JU.js";
import "./chunk-BHHKJ4KT.js";
import "./chunk-DMWQILFC.js";
import "./chunk-AUBZXUVK.js";
import "./chunk-S5IBJUMI.js";
import "./chunk-WUG2DWWO.js";
import "./chunk-N7NYFZRR.js";
import "./chunk-O3YC7O6O.js";
import "./chunk-DX7UWY5I.js";
import "./chunk-YV2ZA2QR.js";
import "./chunk-FSZUWMDO.js";
import "./chunk-Q5M7BH5I.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-ZUVEKKTH.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-IJYGIDF4.js";
import "./chunk-I7BTGFSU.js";
import "./chunk-US73EUDR.js";
import "./chunk-QZBDXDFS.js";
import {
  resolveToolCwd
} from "./chunk-SQPL4LSD.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-AM3MLB26.js";
import "./chunk-5FVFJDFL.js";
import "./chunk-4B7IUWZF.js";
import "./chunk-WHH2H52H.js";
import "./chunk-X4KUVZYI.js";
import "./chunk-SAYTTIVS.js";
import "./chunk-LAFRSSRN.js";
import {
  safeSpawnAsync
} from "./chunk-6ATQWCSP.js";
import {
  createSubsystemLogger
} from "./chunk-5SIMPJ2S.js";
import {
  isFileKind
} from "./chunk-USOZFC5C.js";
import "./chunk-DLNNBYVB.js";
import "./chunk-4G74NCTZ.js";
import "./chunk-LJDODBBZ.js";
import {
  pathsEqual
} from "./chunk-X2IYVBQ7.js";
import "./chunk-NXL4FFQQ.js";

// dist/clients/ruff-client.js
import * as fs from "node:fs";
import * as path from "node:path";
var RuffClient = class {
  log;
  constructor(verbose = false) {
    this.log = verbose ? createSubsystemLogger("ruff") : () => {
    };
  }
  /**
   * Check if ruff CLI is available for `cwd`, auto-install if not.
   *
   * The answer is the shared per-tool resolver's (#5410), the one the
   * `ruff-lint` runner asks, so the lint and the fix run the same binary:
   * the project's own venv from `cwd` to the trusted root, then managed, then PATH. The
   * default `process.cwd()` is for the session-start warm-up, which has no
   * file; a fix names the cwd its file runs in.
   */
  async ensureAvailable(cwd = process.cwd()) {
    return await resolveToolCommandWithInstallFallback(cwd, "ruff") !== null;
  }
  /** Resolve the command and cwd a file's runner will use, before any write hold. */
  async resolveCommandForFile(absolutePath, cwd) {
    const resolvedCwd = resolveToolCwd("runner", "ruff", absolutePath, {
      ...cwd !== void 0 && { cwd }
    }).cwd;
    return {
      cwd: resolvedCwd,
      command: await resolveToolCommandWithInstallFallback(resolvedCwd, "ruff")
    };
  }
  /**
   * Check if a file is a Python file
   */
  isPythonFile(filePath) {
    return isFileKind(filePath, "python");
  }
  /**
   * Async auto-fix variant for pipeline use (non-blocking spawn).
   * `cwd` is the dispatch language root. It is the seam's starting point,
   * not the answer: `resolveToolCwd` walks from the file to the nearest
   * `pyproject.toml`/`ruff.toml`/`.ruff.toml` at or above it, capped inside
   * `cwd` (and at `$HOME` when there is none), so a file in a nested package
   * gets that package's config rather than the workspace-root one.
   * `ruffCommand` is the answer `resolveCommandForFile` gave before the
   * caller's write hold; it is resolved from the same inputs, so the spawn
   * root here always equals the root that answer was resolved at.
   */
  async fixFileAsync(filePath, ...args) {
    const absolutePath = path.resolve(filePath);
    const ruffCwd = resolveToolCwd("runner", "ruff", absolutePath, {
      ...args[0] !== void 0 && { cwd: args[0] }
    }).cwd;
    const resolvedRuffCommand = args.length === 2 ? args[1] : await resolveToolCommandWithInstallFallback(ruffCwd, "ruff");
    if (resolvedRuffCommand === null) {
      return {
        success: false,
        changed: false,
        fixed: 0,
        error: "Ruff not available"
      };
    }
    if (!fs.existsSync(absolutePath)) {
      return {
        success: false,
        changed: false,
        fixed: 0,
        error: "File not found"
      };
    }
    try {
      const before = await fs.promises.readFile(absolutePath, "utf-8");
      const configArgs = ruffConfigArgs(ruffCwd);
      const pre = await safeSpawnAsync(resolvedRuffCommand, [
        "check",
        // `--no-fix --no-fix-only` (#5119): the count below must see the
        // findings; a project `fix = true` / `fix-only = true` made this
        // pass fix them first.
        "--no-fix",
        "--no-fix-only",
        "--output-format",
        "json",
        // No target-version override here (#4638): one made the pre-check
        // parse at py310 while `check --fix` below (and the lint runner)
        // read the project's own setting, so a 3.12-only line looked
        // fixable to one pass and unparseable to the other. Ruff
        // discovers the level from the project config itself; a value
        // derived here would be a second owner of that decision.
        ...configArgs,
        absolutePath
      ], { timeout: 1e4, cwd: ruffCwd });
      const beforeDiags = pre.stdout?.trim() ? this.parseOutput(pre.stdout, ruffCwd, absolutePath) : [];
      const fixableCount = beforeDiags.filter((d) => d.fixable).length;
      const fix = await safeSpawnAsync(resolvedRuffCommand, ["check", "--fix", ...configArgs, absolutePath], { timeout: 15e3, cwd: ruffCwd });
      if (fix.error) {
        return {
          success: false,
          changed: false,
          fixed: 0,
          error: fix.error.message
        };
      }
      const after = await fs.promises.readFile(absolutePath, "utf-8");
      const changed = before !== after;
      if (changed) {
        this.log(`Fixed ${fixableCount} issue(s) in ${path.basename(filePath)}`);
      }
      return { success: true, changed, fixed: fixableCount };
    } catch (err) {
      return { success: false, changed: false, fixed: 0, error: err.message };
    }
  }
  // --- Internal ---
  /**
   * `cwd` is the directory ruff RAN in, and it is REQUIRED: a default would
   * hide the wrong base at a call site that forgot it (#3284's D11).
   *
   * ruff's JSON `filename` is the `SourceFile`'s name verbatim — the JSON
   * renderer reads `span.file().path(resolver)` (ruff 0.16.8
   * `crates/ruff_db/src/diagnostic/render/json.rs:58,120`), which for a ruff
   * (not `ty`) diagnostic is `file.name()` (`crates/ruff_db/src/diagnostic/
   * mod.rs:1187-1193`), NOT the cwd-relative `relative_path` the text
   * renderers use (`mod.rs:1195-1204`). That name is
   * `SourceFileBuilder::new(path.to_string_lossy(), …)`
   * (`crates/ruff_linter/src/linter.rs:1049`) over a path the resolver has
   * already absolutized ("Normalize every path (e.g., convert from relative to
   * absolute)", `crates/ruff_workspace/src/resolver.rs:484`). So ruff echoes
   * the absolute path we hand it as argv: the BASE was already right here and
   * the fold deletes a `path.resolve` with no base — which silently meant the
   * EXTENSION's `process.cwd()`, not ruff's — rather than leaving it for a
   * future relative invocation to re-enable.
   */
  parseOutput(output, cwd, filterFile) {
    if (!output.trim())
      return [];
    try {
      const items = JSON.parse(output);
      const diagnostics = [];
      for (const item of items) {
        if (filterFile && !pathsEqual(path.resolve(cwd, item.filename), filterFile))
          continue;
        diagnostics.push({
          line: item.location.row - 1,
          // ruff is 1-indexed
          column: item.location.column - 1,
          endLine: item.end_location.row - 1,
          endColumn: item.end_location.column - 1,
          severity: item.code?.startsWith("E") ? "error" : "warning",
          message: item.message,
          rule: item.code || "unknown",
          file: item.filename,
          fixable: item.fix !== null
        });
      }
      return diagnostics;
    } catch (err) {
      void err;
      this.log("Failed to parse ruff JSON output");
      return [];
    }
  }
};
export {
  RuffClient
};
