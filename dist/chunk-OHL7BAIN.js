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
  persistProjectSequenceSnapshotMeta,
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
} from "./chunk-GGRTOVCQ.js";
import "./chunk-G3ASX2GL.js";
import "./chunk-R6H5KTZM.js";
import "./chunk-ZIJNEU7C.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-MIVOGGCA.js";
import "./chunk-VFGMVQL4.js";
import "./chunk-LXWVPSRW.js";
import "./chunk-532IIGQB.js";
import "./chunk-2K3MBIZS.js";
import "./chunk-MODSN5ZX.js";
import "./chunk-TJKH47KH.js";
import "./chunk-NNAUY4RR.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-VKQI3QBW.js";
import "./chunk-J3JEGRZN.js";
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
  persistProjectSequenceSnapshotMeta,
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
