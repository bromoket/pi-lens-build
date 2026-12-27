import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  SecurityScanClient
} from "./chunk-HVJVICXG.js";
import {
  runReportScan
} from "./chunk-O3AW3UMH.js";
import {
  getScratchTreeDirNames
} from "./chunk-ZYVDXIVH.js";
import "./chunk-SLSCHCRH.js";
import "./chunk-JALY6XDL.js";
import "./chunk-T5FIYDXC.js";
import "./chunk-XU2EBPJG.js";
import {
  resolveOpengrepConfig
} from "./chunk-U6PHM4SA.js";
import "./chunk-JIFVH6PY.js";
import {
  stripPackRuleIdPrefix
} from "./chunk-CFL5URUR.js";
import "./chunk-TYFWRZAQ.js";
import "./chunk-6L6TNA4Q.js";
import "./chunk-OSW4LYAS.js";
import "./chunk-R6GKX2KC.js";
import "./chunk-NLHX62DY.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-XZQX7QPD.js";
import "./chunk-UHGHNSHL.js";
import "./chunk-QRCYDMSV.js";
import "./chunk-HHLXN4WZ.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-MIVOGGCA.js";
import "./chunk-LCIOH5BN.js";
import "./chunk-AXU5BIFE.js";
import "./chunk-ZRRCSX3I.js";
import "./chunk-ITFBP6SC.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-C5PI6DTM.js";
import "./chunk-A5XQFQVI.js";
import "./chunk-TDCTDGP6.js";
import "./chunk-KTMVA634.js";
import "./chunk-P2VFB4XL.js";
import "./chunk-QYPZQBYD.js";
import "./chunk-WHH2H52H.js";
import {
  safeSpawnAsync
} from "./chunk-MSTUA23N.js";
import "./chunk-SQ6P77JE.js";
import "./chunk-VSDBQ5L4.js";
import {
  LEDGER_FIELD_MAX,
  recordDegradationOnce
} from "./chunk-DS242SNK.js";
import "./chunk-SMF6QWNB.js";
import "./chunk-R7SIJES5.js";
import {
  redactSecrets
} from "./chunk-7ZI5XSNC.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import {
  realpathOrResolve,
  toPosix
} from "./chunk-5LTTHVGG.js";
import "./chunk-J3JEGRZN.js";
import "./chunk-NXL4FFQQ.js";

// dist/clients/opengrep-client.js
import * as path from "node:path";
var EMPTY_RESULT = {
  success: false,
  findings: []
};
var OPENGREP_FAILURE_REASONS = {
  "spawn-error": "spawn-failed",
  "no-report": "no-report",
  crashed: "crashed"
};
var SCAN_TIMEOUT_MS = 18e4;
var OpengrepClient = class _OpengrepClient extends SecurityScanClient {
  constructor(verbose = false) {
    super("opengrep", verbose);
  }
  /**
   * Structurally always-on (mirrors `opengrepInitialization` in
   * `clients/lsp/server.ts`) — `resolveOpengrepConfig(cwd, { enabled: true })`
   * only resolves WHICH rules to run, not whether opengrep runs at all.
   * Exported as a static so callers can gate/log without constructing.
   */
  static resolveConfig(cwd) {
    return resolveOpengrepConfig(cwd, { enabled: true });
  }
  /**
   * opengrep's top-level `--version` (no `scan` subcommand) — matches the
   * installer's `checkArgs: ["--version"]` entry (`installer/index.ts`).
   */
  doEnsureAvailable() {
    return this.ensureViaInstaller(["--version"]);
  }
  /**
   * Scan a directory tree with opengrep's rule set (local config, else the refreshed pack, else `auto`).
   * Re-entrancy safe: concurrent calls against the same root share a single
   * opengrep process (mirrors `GitleaksClient`/`JscpdClient`).
   */
  async scan(cwd) {
    const targetDir = realpathOrResolve(cwd);
    const scannedAt = (/* @__PURE__ */ new Date()).toISOString();
    if (!await this.ensureAvailable()) {
      return {
        ...EMPTY_RESULT,
        scannedAt,
        reason: "not-installed",
        summary: "opengrep not installed"
      };
    }
    return this.dedupeScan(targetDir, () => this.runScan(targetDir));
  }
  runScan(cwd) {
    const bin = this.binaryPath ?? "opengrep";
    const resolved = _OpengrepClient.resolveConfig(cwd);
    const packPath = resolved.source === "pack" ? resolved.configArg : void 0;
    return runReportScan("opengrep", {
      spawn: ({ reportPath }) => safeSpawnAsync(
        bin,
        [
          "scan",
          "--config",
          resolved.configArg ?? "auto",
          "--json",
          "--json-output",
          reportPath,
          // Never fail the scan on findings — this is a read, not a gate
          // (matches gitleaks's `--exit-code 0` intent).
          "--no-error",
          "--quiet",
          "--disable-version-check",
          // #1562 class fix: opengrep's own `.gitignore` respect covers the
          // common case (scratch trees are usually gitignored), but not a
          // scratch/cache tree that ISN'T (e.g. an un-gitignored worktree
          // cache) — `--exclude` is semgrep-compatible, so a slash-free
          // pattern matches that directory name anywhere in the tree,
          // independent of gitignore. Same `EXCLUDED_DIRS`-derived list
          // gitleaks/trivy use, so the three scanners can't drift apart.
          // Opengrep's git-mode walk already omits nested linked checkouts.
          // Do not turn each registration into a wcmatch pattern: hundreds of
          // patterns make the matcher quadratic and can hit its pattern limit.
          ...getScratchTreeDirNames().flatMap((pattern) => [
            "--exclude",
            pattern
          ]),
          // A relative target: opengrep matches `--exclude` against the
          // path as scanned, so an absolute `cwd` made a scratch-named
          // ANCESTOR of the project exclude every file (#5500). The spawn
          // `cwd` below is the root, so `.` is the same tree.
          "."
        ],
        // Its rules are YAML and it refuses `pattern-where-python`.
        { cwd, timeout: SCAN_TIMEOUT_MS, runsProjectCode: false }
      ),
      // The report's own content is the verdict, whatever the exit status
      // (#5411: the policy `runReportScan` gives gitleaks and trivy): opengrep
      // runs with `--no-error`, and an error that matters is in the report's
      // `errors`, which `readOpengrepReport` refuses or marks partial.
      parse: (raw, scannedAt, run) => {
        const report = readOpengrepReport(raw);
        if (report.verdict === "refused") {
          this.recordRefusal(cwd, report.reason, run.status);
          return {
            ...EMPTY_RESULT,
            scannedAt,
            reason: "refused",
            summary: report.reason.slice(0, LEDGER_FIELD_MAX)
          };
        }
        if (report.partial) {
          recordDegradationOnce({
            kind: "opengrep-partial-scan",
            subject: cwd,
            reason: report.partial.reason,
            metadata: { status: run.status }
          });
        }
        const canonical = (file) => {
          const spelled = toPosix(file);
          return realpathOrResolve(path.isAbsolute(spelled) ? spelled : `${cwd}/${spelled}`);
        };
        const incomplete = new Set(report.partial?.paths.map(canonical));
        const covered = report.partial?.unlocated ? [] : report.scanned.map(canonical).filter((file) => !incomplete.has(file));
        return {
          success: true,
          // A warning-level partial report with no covered paths (none scanned,
          // every one warned, or a warning that locates no file) proves that
          // the producer went cold. A complete empty report still proves a
          // genuine scan, so it is still "analysed" for the render layer's
          // analysed-and-found-nothing state (#2970) — but it carries no
          // FILE-level authority, which `analyzedFiles: []` below is what
          // says.
          analyzed: !report.partial || covered.length > 0,
          // #2962: the set is ALWAYS carried, empty included. "This producer
          // declared its coverage and it was zero files" and "this producer
          // declares no coverage at all" are different facts; dropping the
          // empty array collapses them into the second, and the second is
          // what hands a zero-file scan whole-root retirement authority
          // downstream (`runnerRetirementDecision`, tools/lens-diagnostics.ts).
          analyzedFiles: covered,
          ...report.partial ? { partial: true } : {},
          ...report.partial ? { summary: report.partial.reason } : {},
          ...report.partial && covered.length === 0 ? { reason: "partial-no-paths" } : {},
          // The cached pack is loaded from a path, so Opengrep prefixes its rule
          // ids with it; report the registry-form id instead.
          findings: packPath ? report.findings.map((finding) => ({
            ...finding,
            checkId: stripPackRuleIdPrefix(finding.checkId, packPath)
          })) : report.findings,
          scannedAt
        };
      },
      fail: (failure) => failure.success ? {
        // A zero exit that wrote no report is an empty run, and it claims
        // no coverage: `analyzed: false` and an empty declared set, so the
        // render layer shows `opengrep — not run (<summary>)` and a zero-file
        // scan never carries whole-root retirement authority (#2962).
        success: true,
        analyzed: false,
        analyzedFiles: [],
        findings: [],
        scannedAt: failure.scannedAt,
        summary: failure.summary
      } : {
        success: false,
        findings: [],
        scannedAt: failure.scannedAt,
        reason: OPENGREP_FAILURE_REASONS[failure.outcome],
        summary: this.failureReason(failure)
      },
      recordFailure: (failure) => this.recordRefusal(cwd, this.failureReason(failure), failure.status),
      log: this.log
    });
  }
  /**
   * opengrep's reason for a scan that never reached its parse: the spawn
   * classification beside the spawn error's message when the child never ran,
   * and the lifecycle's own `formatToolFailure` reason (#1816) for every other
   * cell. The result's `summary` and the `opengrep-scan-refused` row carry the
   * same string, so both read it from here.
   */
  failureReason(failure) {
    if (failure.outcome !== "spawn-error")
      return failure.summary;
    return `${failure.spawnFailure ?? "spawn-failed"}: ${failure.errorMessage ?? ""}`.slice(0, LEDGER_FIELD_MAX);
  }
  recordRefusal(cwd, reason, status) {
    recordDegradationOnce({
      kind: "opengrep-scan-refused",
      subject: cwd,
      reason,
      metadata: { status }
    });
  }
};
function readOpengrepReport(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { verdict: "refused", reason: "unparseable opengrep report" };
  }
  if (!parsed || typeof parsed !== "object")
    return { verdict: "refused", reason: "unparseable opengrep report" };
  const report = parsed;
  if (!Array.isArray(report.results) && !Array.isArray(report.errors))
    return { verdict: "refused", reason: "unparseable opengrep report" };
  const errors = (Array.isArray(report.errors) ? report.errors : []).map((error) => {
    if (typeof error === "string")
      return { message: error, paths: [] };
    if (!error || typeof error !== "object")
      return { message: "unrecognised opengrep error entry", paths: [] };
    const entry = error;
    const level = typeof entry.level === "string" ? entry.level : void 0;
    const message2 = typeof entry.message === "string" ? entry.message : void 0;
    const spanFiles = (Array.isArray(entry.spans) ? entry.spans : []).map((span) => span?.file);
    const paths = [
      ...new Set([entry.path, ...spanFiles].flatMap((file) => typeof file === "string" && file !== "" ? [file] : []))
    ];
    return {
      ...level ? { level } : {},
      paths,
      message: message2 ?? level ?? "unrecognised opengrep error entry"
    };
  });
  const refusal = errors.find((error) => error.level !== "warn");
  if (refusal)
    return { verdict: "refused", reason: refusal.message };
  const scanned = Array.isArray(report.paths?.scanned) ? report.paths.scanned.filter((file) => typeof file === "string") : [];
  const display = (value) => value.replace(/[\p{Cc}\u2028\u2029]/gu, " ");
  const byPath = /* @__PURE__ */ new Map();
  const pathless = errors.filter((entry) => entry.paths.length === 0);
  for (const { paths } of errors) {
    for (const file of paths)
      byPath.set(file, (byPath.get(file) ?? 0) + 1);
  }
  const files = [...byPath].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  const message = display(redactSecrets(pathless[0]?.message.split(/[\r\n\u2028\u2029]/, 1)[0] ?? "")).trim();
  const lead = `${errors.length} Opengrep ${errors.length === 1 ? "warning" : "warnings"}`;
  let summary = errors.length === 1 ? message : `${lead}${message ? `: ${message}` : ""}`;
  if (files.length) {
    const prefix = `${lead} across ${files.length} ${files.length === 1 ? "file" : "files"}${pathless.length ? `, ${pathless.length} without a path` : ""}: `;
    const tail = message ? `; ${message.slice(0, 40)}` : "";
    const detail = [];
    const omitted = (shown) => shown < files.length ? `+${files.length - shown} more` : "";
    const render = (items) => prefix + [...items, omitted(items.length)].filter(Boolean).join(", ") + tail;
    for (const [file, count] of files.slice(0, 3)) {
      const name = display(redactSecrets(file));
      const label = `${name.length > 60 ? `\u2026${name.slice(-59)}` : name} (${count})`;
      if (render([...detail, label]).length > LEDGER_FIELD_MAX)
        break;
      detail.push(label);
    }
    summary = render(detail);
  }
  return {
    verdict: "usable",
    ...errors.length ? {
      partial: {
        paths: [...byPath.keys()],
        unlocated: pathless.length > 0,
        reason: (summary || "Opengrep reported a warning").slice(0, LEDGER_FIELD_MAX)
      }
    } : {},
    findings: parseOpengrepReport(parsed),
    scanned
  };
}
function parseOpengrepReport(rawOrParsed) {
  if (typeof rawOrParsed === "string" && !rawOrParsed.trim())
    return [];
  let parsed = rawOrParsed;
  if (typeof rawOrParsed === "string") {
    try {
      parsed = JSON.parse(rawOrParsed);
    } catch {
      return [];
    }
  }
  if (!parsed || typeof parsed !== "object")
    return [];
  const results = parsed.results;
  if (!Array.isArray(results))
    return [];
  const findings = [];
  for (const entry of results) {
    if (!entry || typeof entry !== "object")
      continue;
    const e = entry;
    const checkId = typeof e.check_id === "string" ? e.check_id : void 0;
    const filePath = typeof e.path === "string" ? e.path : void 0;
    const start = e.start;
    const end = e.end;
    const startLine = typeof start?.line === "number" ? start.line : void 0;
    if (!checkId || !filePath || !Number.isFinite(startLine))
      continue;
    const extra = e.extra ?? {};
    const metadata = extra.metadata ?? {};
    const cwe = Array.isArray(metadata.cwe) ? metadata.cwe.filter((c) => typeof c === "string") : void 0;
    findings.push({
      checkId,
      path: filePath,
      startLine,
      startCol: typeof start?.col === "number" ? start.col : 1,
      endLine: typeof end?.line === "number" ? end.line : startLine,
      endCol: typeof end?.col === "number" ? end.col : 1,
      message: typeof extra.message === "string" ? extra.message : "opengrep finding",
      severity: typeof extra.severity === "string" ? extra.severity : "WARNING",
      cwe
    });
  }
  return findings;
}
export {
  OpengrepClient,
  parseOpengrepReport
};
