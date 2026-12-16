import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  GRAPH_PERSIST_MAX_ELEMENTS_DEFAULT,
  REVIEW_GRAPH_VERSION,
  _getReviewGraphCacheStateForTests,
  _getReviewGraphRebuildCountersForTests,
  _getReviewGraphWorkspaceCacheKeysForTests,
  _getReviewGraphWorkspaceGraphForTests,
  _persistedCoverageForTests,
  _readReviewGraphCheckpointForTests,
  _resetCwdWorktreeMismatchLogForTests,
  _resetReviewGraphBuildAttemptsForTests,
  _resetReviewGraphExtractorCacheForTests,
  _resetReviewGraphRebuildCountersForTests,
  _resetReviewGraphSizeSkipTtlForTests,
  _resetReviewGraphSizeSkipVerdictsForTests,
  _resetReviewGraphSourcePathMemoForTests,
  _resetReviewGraphStageSweepForTests,
  _setLastGraphBuildInfoForTests,
  _setReviewGraphBuildGateForTests,
  _setReviewGraphEntryBudgetForTests,
  _setReviewGraphEntryCounterForTests,
  _setReviewGraphWorkspaceEntryForTests,
  _setSessionReviewGraphFactForTests,
  buildOrUpdateGraph,
  captureReviewGraphStructuralIr,
  clearGraphCache,
  clearReviewGraphWorkspaceCache,
  estimateReviewGraphStoreBytes,
  extractSymbolsAndRefsFromGraph,
  flushReviewGraphPersist,
  flushReviewGraphPersistsForExitForTests,
  flushReviewGraphPersistsForTests,
  formatReviewGraphRevisionDriftNote,
  getCachedReviewGraph,
  getCheckpointOffloadCountForTests,
  getGraphBuildInfoForGraph,
  getGraphImportChanges,
  getGraphSourceFiles,
  getLastGraphBuildInfo,
  getLastReviewGraphBuildAttempt,
  getReviewGraphCacheIdentity,
  getReviewGraphPersistWorkerHeapStatistics,
  getReviewGraphRevisionDrift,
  getReviewGraphSizeSkipVerdict,
  getReviewGraphWorkerFallbackReasonForTests,
  getReviewGraphWorkspaceCacheSnapshot,
  graphBuildInfoIsTrustworthy,
  graphCheckpointMinIntervalMs,
  graphPersistDebounceMs,
  graphWasmTrapDetail,
  isGraphBuildInFlight,
  isReviewGraphMigrationNeeded,
  mapKindToTreeSitterLanguage,
  refreshReviewGraphPersistWorkerHeapStatistics,
  resetReviewGraphPersistWorkerForTests,
  reviewGraphCachePath,
  seqFastpathEnabled,
  terminateReviewGraphPersistWorkerForTests,
  waitForReviewGraphPersistsForTests
} from "./chunk-OEKUJL2M.js";
import "./chunk-3MED75HT.js";
import "./chunk-5W3R6LFT.js";
import "./chunk-PKLB2XJL.js";
import "./chunk-VA2KPSPC.js";
import "./chunk-ULXLD5D4.js";
import "./chunk-TSK2EXOR.js";
import "./chunk-WJ4EUCW5.js";
import "./chunk-6JJDBAU6.js";
import "./chunk-N44ESOKN.js";
import "./chunk-6HPQI6NC.js";
import "./chunk-FLD6JJGT.js";
import "./chunk-CARLXHVP.js";
import "./chunk-OJIKARTS.js";
import "./chunk-U7FGEC6I.js";
import "./chunk-RGQB3T2K.js";
import "./chunk-YVRLWO6I.js";
import "./chunk-I47ZGEH7.js";
import "./chunk-6LXJBNB3.js";
import "./chunk-QMNRDEZ6.js";
import "./chunk-P3YWRZVI.js";
import "./chunk-Z54ZSOBZ.js";
import "./chunk-QS4JP4Q5.js";
import "./chunk-6HWVI6MI.js";
import "./chunk-PZWXAPJB.js";
import "./chunk-KBD6WOIK.js";
import "./chunk-SCVUQHNF.js";
import "./chunk-NQPAEUCX.js";
import "./chunk-ZWOOEDIW.js";
import "./chunk-V3PKL6BF.js";
import "./chunk-ZUVEKKTH.js";
import "./chunk-3WC7RUL7.js";
import "./chunk-CIA7X2PZ.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-IJYGIDF4.js";
import "./chunk-XY4AHZ6O.js";
import "./chunk-R2VOVHS4.js";
import "./chunk-664K76XV.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-LTJIB5SV.js";
import "./chunk-HYGDPAWY.js";
import "./chunk-WXHAVYE6.js";
import "./chunk-WHH2H52H.js";
import "./chunk-SKY5ZCV3.js";
import "./chunk-LCGUPAJV.js";
import "./chunk-S4QMONAK.js";
import "./chunk-V7LPFZTJ.js";
import "./chunk-T3AE46K3.js";
import "./chunk-X5XDJKWY.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-ALWW72WA.js";
import "./chunk-HGBPAOO7.js";
import "./chunk-GH3YSITW.js";
import "./chunk-ARW4YUJQ.js";
import "./chunk-UBVAH4GX.js";
import "./chunk-E2SGD7PT.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-N5QW3YI4.js";
import "./chunk-M2VMQCZO.js";
import "./chunk-NXL4FFQQ.js";
export {
  GRAPH_PERSIST_MAX_ELEMENTS_DEFAULT,
  REVIEW_GRAPH_VERSION,
  _getReviewGraphCacheStateForTests,
  _getReviewGraphRebuildCountersForTests,
  _getReviewGraphWorkspaceCacheKeysForTests,
  _getReviewGraphWorkspaceGraphForTests,
  _persistedCoverageForTests,
  _readReviewGraphCheckpointForTests,
  _resetCwdWorktreeMismatchLogForTests,
  _resetReviewGraphBuildAttemptsForTests,
  _resetReviewGraphExtractorCacheForTests,
  _resetReviewGraphRebuildCountersForTests,
  _resetReviewGraphSizeSkipTtlForTests,
  _resetReviewGraphSizeSkipVerdictsForTests,
  _resetReviewGraphSourcePathMemoForTests,
  _resetReviewGraphStageSweepForTests,
  _setLastGraphBuildInfoForTests,
  _setReviewGraphBuildGateForTests,
  _setReviewGraphEntryBudgetForTests,
  _setReviewGraphEntryCounterForTests,
  _setReviewGraphWorkspaceEntryForTests,
  _setSessionReviewGraphFactForTests,
  buildOrUpdateGraph,
  captureReviewGraphStructuralIr,
  clearGraphCache,
  clearReviewGraphWorkspaceCache,
  estimateReviewGraphStoreBytes,
  extractSymbolsAndRefsFromGraph,
  flushReviewGraphPersist,
  flushReviewGraphPersistsForExitForTests,
  flushReviewGraphPersistsForTests,
  formatReviewGraphRevisionDriftNote,
  getCachedReviewGraph,
  getCheckpointOffloadCountForTests,
  getGraphBuildInfoForGraph,
  getGraphImportChanges,
  getGraphSourceFiles,
  getLastGraphBuildInfo,
  getLastReviewGraphBuildAttempt,
  getReviewGraphCacheIdentity,
  getReviewGraphPersistWorkerHeapStatistics,
  getReviewGraphRevisionDrift,
  getReviewGraphSizeSkipVerdict,
  getReviewGraphWorkerFallbackReasonForTests,
  getReviewGraphWorkspaceCacheSnapshot,
  graphBuildInfoIsTrustworthy,
  graphCheckpointMinIntervalMs,
  graphPersistDebounceMs,
  graphWasmTrapDetail,
  isGraphBuildInFlight,
  isReviewGraphMigrationNeeded,
  mapKindToTreeSitterLanguage,
  refreshReviewGraphPersistWorkerHeapStatistics,
  resetReviewGraphPersistWorkerForTests,
  reviewGraphCachePath,
  seqFastpathEnabled,
  terminateReviewGraphPersistWorkerForTests,
  waitForReviewGraphPersistsForTests
};
