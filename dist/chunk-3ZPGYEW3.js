import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  createAvailabilityProbeFlight,
  probeToolAsync
} from "./chunk-AM3MLB26.js";
import {
  classifyProbeFailure,
  createAvailabilityLatch,
  logAvailabilityDecision,
  startHostStallSampler
} from "./chunk-X4KUVZYI.js";
import {
  createSingleFlight
} from "./chunk-SAYTTIVS.js";
import {
  createGenerationSource,
  isUntrustedProjectPath,
  recordProjectCommandRefusal
} from "./chunk-6ATQWCSP.js";

// dist/clients/dispatch/runners/utils/candidate-probe.js
import * as fs from "node:fs";
async function probeAvailabilityCandidates(candidates, probeArgs, timeoutMs) {
  const deadlineAt = Date.now() + timeoutMs;
  let sawTransient = false;
  let transientCause = "probe-timeout";
  let hostStallMs = 0;
  let evidence;
  for (const candidate of candidates) {
    try {
      if (candidate.includes("\\") || candidate.includes("/")) {
        if (fs.existsSync(candidate)) {
          if (isUntrustedProjectPath(candidate)) {
            recordProjectCommandRefusal(candidate);
            continue;
          }
          return {
            foundPath: candidate,
            sawTransient,
            transientCause,
            hostStallMs,
            evidence
          };
        }
        continue;
      }
      const sampler = startHostStallSampler();
      let result;
      let stallMs;
      try {
        const remainingMs = Math.max(0, deadlineAt - Date.now());
        result = await probeToolAsync(candidate, probeArgs, {
          timeout: remainingMs
        });
      } finally {
        stallMs = sampler.stop();
        hostStallMs += stallMs;
      }
      if (!result.error && result.status === 0) {
        return {
          foundPath: candidate,
          sawTransient,
          transientCause,
          hostStallMs,
          evidence
        };
      }
      const classified = classifyProbeFailure(result, {
        hostStallMs: stallMs,
        command: candidate
      });
      evidence = classified.evidence;
      if (classified.outcome === "transient") {
        sawTransient = true;
        transientCause = classified.cause;
      }
    } catch {
    }
  }
  return {
    foundPath: null,
    sawTransient,
    transientCause,
    hostStallMs,
    evidence
  };
}

// dist/clients/dispatch/runners/utils/toolchain-availability.js
var toolchainGenerations = createGenerationSource("toolchain-availability");
var toolchainProbeFlights = createAvailabilityProbeFlight({ generation: toolchainGenerations.current });
var FIRST_USE_TOOLCHAIN_PROBE_BUDGET_MS = 8e3;
function createToolchainAvailability(config) {
  const availabilityLatch = createAvailabilityLatch();
  let toolPath = null;
  let sweepSawTransient = false;
  let sweepTransientCause = "probe-timeout";
  let sweepHostStallMs = 0;
  let sweepEvidence;
  let sweepBudgetMs = config.budgetMs;
  const ensureFlight = createSingleFlight({
    generation: toolchainGenerations.current
  });
  async function findPathWithBudget() {
    if (toolPath)
      return { foundPath: toolPath, budgetMs: sweepBudgetMs };
    const paths = process.platform === "win32" ? config.windowsPaths : config.unixPaths;
    const probeBudgetMs = availabilityLatch.getOutcome() === null ? FIRST_USE_TOOLCHAIN_PROBE_BUDGET_MS : config.budgetMs;
    const handle = toolchainGenerations.capture();
    const shared = toolchainProbeFlights.run(`toolchain:${config.tool}|${config.probeArgs.join("|")}|${config.windowsPaths.join("|")}|${config.unixPaths.join("|")}`, async () => ({
      result: await probeAvailabilityCandidates(paths, config.probeArgs, probeBudgetMs),
      budgetMs: probeBudgetMs
    }));
    const flight = await shared.promise;
    const sweep = flight.result;
    handle.guardedWrite(`findPath:${config.tool}`, () => {
      sweepSawTransient = sweep.sawTransient;
      sweepTransientCause = sweep.transientCause;
      sweepHostStallMs = sweep.hostStallMs;
      sweepEvidence = sweep.evidence;
      sweepBudgetMs = flight.budgetMs;
      if (sweep.foundPath)
        toolPath = sweep.foundPath;
    });
    return { foundPath: sweep.foundPath, budgetMs: flight.budgetMs };
  }
  async function findPath() {
    const { foundPath } = await findPathWithBudget();
    return foundPath;
  }
  async function resolveAvailability() {
    const startedAt = Date.now();
    const handle = toolchainGenerations.capture();
    const sweep = await findPathWithBudget();
    const resolvedPath = sweep.foundPath;
    const decisionBudgetMs = sweep.budgetMs;
    const found = resolvedPath !== null;
    const superseded = !handle.isCurrent();
    if (found) {
      handle.guardedWrite(`latch:${config.tool}`, () => availabilityLatch.noteAvailable());
      config.log(`${config.label} found: ${resolvedPath}`);
      logAvailabilityDecision({
        tool: config.tool,
        verdict: "available",
        outcome: "success",
        cause: "ok",
        elapsedMs: Date.now() - startedAt,
        latched: !superseded,
        hostStallMs: sweepHostStallMs,
        budgetMs: decisionBudgetMs,
        classifiedBy: "probe",
        ...sweepEvidence !== void 0 && { evidence: sweepEvidence }
      });
      return true;
    }
    const outcome = sweepSawTransient ? "transient" : "missing";
    const cause = sweepSawTransient ? sweepTransientCause : "not-found";
    const retryAfterMs = handle.guardedWrite(`latch:${config.tool}`, () => availabilityLatch.noteUnavailable(outcome, cause)) ?? 0;
    logAvailabilityDecision({
      tool: config.tool,
      verdict: "unavailable",
      outcome,
      cause,
      elapsedMs: Date.now() - startedAt,
      latched: !superseded && outcome !== "transient",
      hostStallMs: sweepHostStallMs,
      ...retryAfterMs > 0 && { retryAfterMs },
      budgetMs: decisionBudgetMs,
      // Derived from the sweep's own candidate probes, and carrying what the
      // last of them returned (#1500).
      classifiedBy: "probe",
      ...sweepEvidence !== void 0 && { evidence: sweepEvidence }
    });
    return false;
  }
  async function isAvailable() {
    const memo = availabilityLatch.read();
    if (memo !== null)
      return memo;
    return ensureFlight.run("availability", resolveAvailability);
  }
  function reset() {
    toolPath = null;
    availabilityLatch.reset();
    toolchainGenerations.bump();
  }
  return { findPath, isAvailable, reset };
}

export {
  createToolchainAvailability
};
