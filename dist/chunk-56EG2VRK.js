import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  PROJECT_SNAPSHOT_MAX_WARM_ROOTS,
  PROJECT_SNAPSHOT_VERSION,
  SNAPSHOT_PARSE_CACHE_MAX,
  _failedSnapshotPersistKeysForTests,
  _getAuthoritativeSnapshotCacheKeysForTests,
  _projectSnapshotParseCacheRetainsWordIndexForTests,
  _resetProjectSnapshotParseCacheForTests,
  _seedFailedSnapshotPersistForTests,
  _seedSnapshotParseCacheForTests,
  _seedSuccessfulSnapshotPersistForTests,
  _snapshotParseCacheGetForTests,
  _snapshotParseCacheKeysForTests,
  _stripTopLevelJsonKeysForTests,
  _successfulSnapshotPersistGetForTests,
  _successfulSnapshotPersistKeysForTests,
  buildProjectSnapshotFromRuntime,
  flushProjectSnapshotPersistsForTests,
  getLastNarrowParseDigestForTests,
  getProjectSnapshotLegacyPath,
  getProjectSnapshotMetaPath,
  getProjectSnapshotPath,
  getProjectSnapshotPersistErrorForTests,
  getProjectSnapshotPersistStateForTests,
  getProjectSnapshotPersistWorkerHeapStatistics,
  getSnapshotBodyReadCountForTests,
  hydrateRuntimeFromProjectSnapshot,
  hydrateRuntimeFromProjectSnapshotIfIdle,
  isProjectSnapshotFresh,
  isProjectSnapshotMetaStale,
  loadProjectSnapshot,
  loadProjectSnapshotExportsAndRules,
  loadProjectSnapshotWithoutWordIndex,
  readProjectSnapshotMeta,
  refreshProjectSnapshotPersistWorkerHeapStatistics,
  resetLastNarrowParseDigestForTests,
  resetProjectSnapshotPersistWorkerForTests,
  resetSnapshotBodyReadCountForTests,
  runSnapshotPersistExitFlushForTests,
  saveProjectSnapshot,
  saveRuntimeProjectSnapshot,
  setProjectSnapshotGenerationGateForTests,
  setProjectSnapshotPromotionSeamForTests,
  snapshotWorkerEnabled,
  terminateProjectSnapshotPersistWorkerForTests,
  waitForProjectSnapshotPersistsForTests
} from "./chunk-KBD6WOIK.js";
import "./chunk-SCVUQHNF.js";
import "./chunk-NQPAEUCX.js";
import "./chunk-ZWOOEDIW.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-IJYGIDF4.js";
import "./chunk-X5XDJKWY.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-HGBPAOO7.js";
import "./chunk-GH3YSITW.js";
import "./chunk-ARW4YUJQ.js";
import "./chunk-UBVAH4GX.js";
import "./chunk-E2SGD7PT.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-M2VMQCZO.js";
import "./chunk-NXL4FFQQ.js";
export {
  PROJECT_SNAPSHOT_MAX_WARM_ROOTS,
  PROJECT_SNAPSHOT_VERSION,
  SNAPSHOT_PARSE_CACHE_MAX,
  _failedSnapshotPersistKeysForTests,
  _getAuthoritativeSnapshotCacheKeysForTests,
  _projectSnapshotParseCacheRetainsWordIndexForTests,
  _resetProjectSnapshotParseCacheForTests,
  _seedFailedSnapshotPersistForTests,
  _seedSnapshotParseCacheForTests,
  _seedSuccessfulSnapshotPersistForTests,
  _snapshotParseCacheGetForTests,
  _snapshotParseCacheKeysForTests,
  _stripTopLevelJsonKeysForTests,
  _successfulSnapshotPersistGetForTests,
  _successfulSnapshotPersistKeysForTests,
  buildProjectSnapshotFromRuntime,
  flushProjectSnapshotPersistsForTests,
  getLastNarrowParseDigestForTests,
  getProjectSnapshotLegacyPath,
  getProjectSnapshotMetaPath,
  getProjectSnapshotPath,
  getProjectSnapshotPersistErrorForTests,
  getProjectSnapshotPersistStateForTests,
  getProjectSnapshotPersistWorkerHeapStatistics,
  getSnapshotBodyReadCountForTests,
  hydrateRuntimeFromProjectSnapshot,
  hydrateRuntimeFromProjectSnapshotIfIdle,
  isProjectSnapshotFresh,
  isProjectSnapshotMetaStale,
  loadProjectSnapshot,
  loadProjectSnapshotExportsAndRules,
  loadProjectSnapshotWithoutWordIndex,
  readProjectSnapshotMeta,
  refreshProjectSnapshotPersistWorkerHeapStatistics,
  resetLastNarrowParseDigestForTests,
  resetProjectSnapshotPersistWorkerForTests,
  resetSnapshotBodyReadCountForTests,
  runSnapshotPersistExitFlushForTests,
  saveProjectSnapshot,
  saveRuntimeProjectSnapshot,
  setProjectSnapshotGenerationGateForTests,
  setProjectSnapshotPromotionSeamForTests,
  snapshotWorkerEnabled,
  terminateProjectSnapshotPersistWorkerForTests,
  waitForProjectSnapshotPersistsForTests
};
