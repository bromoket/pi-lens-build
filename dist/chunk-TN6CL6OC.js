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
} from "./chunk-CAXCNJDH.js";
import "./chunk-3MED75HT.js";
import "./chunk-PKLB2XJL.js";
import "./chunk-IV3NEXMY.js";
import "./chunk-3SHC7F5K.js";
import "./chunk-DWJAIRU3.js";
import "./chunk-2TPMGH3W.js";
import "./chunk-NLGGVIQV.js";
import "./chunk-UUGR7GS5.js";
import "./chunk-QNKZUI6D.js";
import "./chunk-ESIBBOZR.js";
import "./chunk-JGDJ47YJ.js";
import "./chunk-WDFOTZ7B.js";
import "./chunk-UP57LFEG.js";
import "./chunk-66W4RVUF.js";
import "./chunk-JLRXH3UO.js";
import "./chunk-PDXCX3CA.js";
import "./chunk-FFRZILKQ.js";
import "./chunk-Z54ZSOBZ.js";
import "./chunk-6HWVI6MI.js";
import "./chunk-M5UITYX6.js";
import "./chunk-XQJZKKTZ.js";
import "./chunk-QMNRDEZ6.js";
import "./chunk-X7XOY2JS.js";
import "./chunk-NQELZLCJ.js";
import "./chunk-BI6BTWWV.js";
import "./chunk-7IWEIM5U.js";
import "./chunk-PYAAMQXF.js";
import "./chunk-6ASI53AQ.js";
import "./chunk-GGRTOVCQ.js";
import "./chunk-G3ASX2GL.js";
import "./chunk-R6H5KTZM.js";
import "./chunk-ZIJNEU7C.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-E3CVQW7M.js";
import "./chunk-KA3X5C2X.js";
import "./chunk-SIF2NEGD.js";
import "./chunk-OD5CCSIY.js";
import "./chunk-XZQX7QPD.js";
import "./chunk-B4S27HJM.js";
import "./chunk-QRCYDMSV.js";
import "./chunk-PCII4YFG.js";
import "./chunk-2BEMIWEW.js";
import "./chunk-MIVOGGCA.js";
import "./chunk-CME6VUSD.js";
import "./chunk-KPDDBIOM.js";
import "./chunk-INOLZ7JJ.js";
import "./chunk-Z3CXADAH.js";
import "./chunk-G3PMMTF3.js";
import "./chunk-WNIR4QOP.js";
import "./chunk-S7EQ7HSG.js";
import "./chunk-62XPRU3W.js";
import "./chunk-ZN4Y6FKW.js";
import "./chunk-VFGMVQL4.js";
import "./chunk-RGZVJ7X6.js";
import "./chunk-WHH2H52H.js";
import "./chunk-LXWVPSRW.js";
import "./chunk-532IIGQB.js";
import "./chunk-2K3MBIZS.js";
import "./chunk-MODSN5ZX.js";
import "./chunk-TJKH47KH.js";
import "./chunk-NNAUY4RR.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-2U54ONB2.js";
import "./chunk-VKQI3QBW.js";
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
