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
} from "./chunk-3AISJ6ZM.js";
import "./chunk-3MED75HT.js";
import "./chunk-PKLB2XJL.js";
import "./chunk-QRYIXKUC.js";
import "./chunk-5JWSLWYC.js";
import "./chunk-2TPMGH3W.js";
import "./chunk-SQN6ZKYB.js";
import "./chunk-DO5X47XZ.js";
import "./chunk-MU6VGEE5.js";
import "./chunk-BDEVUZJO.js";
import "./chunk-RML6DG27.js";
import "./chunk-B6HM6BX7.js";
import "./chunk-EXBCDFEW.js";
import "./chunk-ONVXUNVD.js";
import "./chunk-Z54ZSOBZ.js";
import "./chunk-6HWVI6MI.js";
import "./chunk-JHRJWYGD.js";
import "./chunk-TUFYZV7S.js";
import "./chunk-QMNRDEZ6.js";
import "./chunk-RND5AUR5.js";
import "./chunk-MJ3FZ5K7.js";
import "./chunk-62JIDGKU.js";
import "./chunk-Q7LQXDWX.js";
import "./chunk-WLEIOFSA.js";
import "./chunk-DKUKERPP.js";
import "./chunk-KT2T33TX.js";
import "./chunk-XNFN4EDB.js";
import "./chunk-TS32OO3U.js";
import "./chunk-EWQ2RVHC.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-WCOSVUV6.js";
import "./chunk-VHFH5AT5.js";
import "./chunk-XZB464RC.js";
import "./chunk-OQPG5CGS.js";
import "./chunk-CIA7X2PZ.js";
import "./chunk-ZUVEKKTH.js";
import "./chunk-5TWRIZ6X.js";
import "./chunk-QRCYDMSV.js";
import "./chunk-665SOJOD.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-IJYGIDF4.js";
import "./chunk-LGRSM36J.js";
import "./chunk-AYRQRGTP.js";
import "./chunk-ITMC7VFF.js";
import "./chunk-IXVFAAG7.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-USOAE3HD.js";
import "./chunk-NDRD35HC.js";
import "./chunk-AHFQCB2A.js";
import "./chunk-ZCQQL7ZY.js";
import "./chunk-26QRD73M.js";
import "./chunk-X5S5TSVW.js";
import "./chunk-WHH2H52H.js";
import "./chunk-4EDBQ37M.js";
import "./chunk-SBQZ7ZAA.js";
import "./chunk-OCIW6LFY.js";
import "./chunk-2VV2XW2J.js";
import "./chunk-RW372LZX.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-IXDCR2TW.js";
import "./chunk-IVMRJZ6O.js";
import "./chunk-J3JEGRZN.js";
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
