import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";

// dist/clients/env-utils.js
function isTestMode() {
  if (process.env.PI_LENS_TEST_MODE === "1")
    return true;
  if (isVitestProcess() && process.env.PI_LENS_TEST_MODE !== "0")
    return true;
  return false;
}
function isPublishDebugEnabled() {
  return process.env.PILENS_PUB_DEBUG === "1";
}
function isVitestProcess() {
  return Boolean(process.env.VITEST);
}
function isTestSeamEnabled() {
  if (process.env.PI_LENS_TEST_MODE === "1")
    return true;
  if (process.env.PI_LENS_TEST_SCANNER_HARNESS === "1")
    return true;
  if (process.env.PI_LENS_TEST_MODE === "0")
    return false;
  return isVitestProcess();
}
var TEST_ONLY_LIVE_IN_PRODUCTION = /* @__PURE__ */ new Set([
  "PI_LENS_TEST_SNAPSHOT_WORKER_FAIL"
]);
function testOnlyEnv(name) {
  if (!isTestSeamEnabled() && !TEST_ONLY_LIVE_IN_PRODUCTION.has(name))
    return void 0;
  return process.env[name];
}
function testOnlyPositiveIntEnv(name, fallback, max, beyondSafe) {
  if (!isTestSeamEnabled())
    return fallback;
  return positiveIntEnv(name, fallback, max, beyondSafe);
}
function testOnlyNonNegativeIntEnv(name, fallback, max) {
  if (!isTestSeamEnabled())
    return fallback;
  return nonNegativeIntEnv(name, fallback, max);
}
function testNpmScriptOverride() {
  return process.env.PI_LENS_TEST_MODE === "1" ? process.env.PI_LENS_TEST_NPM_SCRIPT : void 0;
}
function isToolInstallDisabled() {
  return process.env.PI_LENS_DISABLE_TOOL_INSTALL === "1";
}
function isLspInstallDisabled() {
  return process.env.PI_LENS_DISABLE_LSP_INSTALL === "1";
}
function toPositiveFinite(value) {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) && num > 0 ? num : 0;
}
var KNOB_TEXT = /^(\d+)(?:\s*ms)?$/;
function parseKnobInteger(raw) {
  const match = KNOB_TEXT.exec(raw.trim());
  if (!match)
    return void 0;
  const parsed = Number(match[1]);
  return Number.isFinite(parsed) ? parsed : void 0;
}
function knobText(name) {
  const raw = process.env[name];
  return raw === void 0 || raw.trim() === "" ? void 0 : raw;
}
var MAX_INVALID_ENV_KNOBS = 128;
var INVALID_ENV_RAW_MAX = 80;
var invalidEnvKnobs = new BoundedFifoMap(MAX_INVALID_ENV_KNOBS);
function noteInvalidEnvKnob(name, raw, rule) {
  if (invalidEnvKnobs.has(name))
    return;
  invalidEnvKnobs.set(name, {
    name,
    raw: raw.slice(0, INVALID_ENV_RAW_MAX),
    rule
  });
}
function getInvalidEnvKnobs() {
  return [...invalidEnvKnobs.values()];
}
function nonNegativeIntEnv(name, fallback, max = Number.POSITIVE_INFINITY) {
  const raw = knobText(name);
  if (raw === void 0)
    return fallback;
  const parsed = parseKnobInteger(raw);
  if (parsed === void 0) {
    noteInvalidEnvKnob(name, raw, "non-negative");
    return fallback;
  }
  return Math.min(parsed, max);
}
var MAX_TIMER_DELAY_MS = 2147483647;
function timerDelay(ms) {
  return Number.isFinite(ms) && ms > MAX_TIMER_DELAY_MS ? MAX_TIMER_DELAY_MS : ms;
}
function positiveIntEnv(name, fallback, max = Number.MAX_SAFE_INTEGER, beyondSafe = "default") {
  const raw = knobText(name);
  if (raw === void 0)
    return fallback;
  const parsed = parseKnobInteger(raw);
  if (parsed !== void 0 && parsed > 0) {
    if (Number.isSafeInteger(parsed))
      return Math.min(parsed, max);
    if (beyondSafe === "max")
      return max;
  }
  noteInvalidEnvKnob(name, raw, "positive");
  return fallback;
}
function lazyEnvNumber(envName, fallback) {
  let memo;
  return {
    get() {
      memo ??= positiveIntEnv(envName, fallback);
      return memo;
    },
    _resetForTests() {
      memo = void 0;
    }
  };
}
function isSpawnUsageSamplingEnabled() {
  return process.env.PI_LENS_SPAWN_USAGE !== "0";
}

export {
  isTestMode,
  isPublishDebugEnabled,
  isVitestProcess,
  testOnlyEnv,
  testOnlyPositiveIntEnv,
  testOnlyNonNegativeIntEnv,
  testNpmScriptOverride,
  isToolInstallDisabled,
  isLspInstallDisabled,
  toPositiveFinite,
  getInvalidEnvKnobs,
  nonNegativeIntEnv,
  MAX_TIMER_DELAY_MS,
  timerDelay,
  positiveIntEnv,
  lazyEnvNumber,
  isSpawnUsageSamplingEnabled
};
