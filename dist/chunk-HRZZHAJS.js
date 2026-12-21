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
} from "./chunk-RZ7R5XWF.js";
import "./chunk-3MED75HT.js";
import "./chunk-PKLB2XJL.js";
import "./chunk-NV6CGRHH.js";
import "./chunk-FKBVHW5Y.js";
import "./chunk-2TPMGH3W.js";
import "./chunk-DFP4C5SG.js";
import "./chunk-CIX6ERN3.js";
import "./chunk-VIHH6MFE.js";
import "./chunk-BW4J7TAX.js";
import "./chunk-VBATSYYH.js";
import "./chunk-NQ76VV6U.js";
import "./chunk-WDPULXLJ.js";
import "./chunk-OYLP2J7U.js";
import "./chunk-Z54ZSOBZ.js";
import "./chunk-5OTRW63F.js";
import "./chunk-6HWVI6MI.js";
import "./chunk-N25VRBUP.js";
import "./chunk-QMNRDEZ6.js";
import "./chunk-Q3BQZFHA.js";
import "./chunk-UVXHPDUE.js";
import "./chunk-DXXNBA37.js";
import "./chunk-VXEYO4TL.js";
import "./chunk-CE2SX3I6.js";
import "./chunk-UM2H6OG7.js";
import "./chunk-UOBK764O.js";
import "./chunk-CJMP352P.js";
import "./chunk-UGBOAPZW.js";
import "./chunk-2TU7YJTY.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-KGQ6ZAUK.js";
import "./chunk-A2LNOT6K.js";
import "./chunk-MSTMACTG.js";
import "./chunk-KWKVNEEY.js";
import "./chunk-CIA7X2PZ.js";
import "./chunk-ZUVEKKTH.js";
import "./chunk-Y4TQBRQC.js";
import "./chunk-QRCYDMSV.js";
import "./chunk-2PW7YR3E.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-IJYGIDF4.js";
import "./chunk-RFMWA44W.js";
import "./chunk-W76SRJX7.js";
import "./chunk-UULF46BA.js";
import "./chunk-S63MFIZ7.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-36BHOJSU.js";
import "./chunk-CQ5WEOQ5.js";
import "./chunk-KUGSUL23.js";
import "./chunk-ZHA7HC4S.js";
import "./chunk-7IHYV2JU.js";
import "./chunk-NBRJVBEP.js";
import "./chunk-WHH2H52H.js";
import "./chunk-BIK3TNA2.js";
import "./chunk-TJNJ5ABG.js";
import "./chunk-P3BSEZP6.js";
import "./chunk-IY643IGU.js";
import "./chunk-AW2PPE2O.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-LY6UEY7K.js";
import "./chunk-FW4Q5M6D.js";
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
