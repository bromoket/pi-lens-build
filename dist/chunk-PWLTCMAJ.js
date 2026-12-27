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
} from "./chunk-DCHOHCF3.js";
import "./chunk-3MED75HT.js";
import "./chunk-PKLB2XJL.js";
import "./chunk-YH6OTEQ6.js";
import "./chunk-NHJBMOAT.js";
import "./chunk-L3LKUISA.js";
import "./chunk-2TPMGH3W.js";
import "./chunk-TLMQZ5O4.js";
import "./chunk-AQDSV4LS.js";
import "./chunk-NBZYWU4N.js";
import "./chunk-533LMQGJ.js";
import "./chunk-UTNL4XWZ.js";
import "./chunk-WDFOTZ7B.js";
import "./chunk-2OAMWEST.js";
import "./chunk-QHWMX7BE.js";
import "./chunk-WDAQFOW2.js";
import "./chunk-PRO6XXO7.js";
import "./chunk-V6AC6ZVK.js";
import "./chunk-Z54ZSOBZ.js";
import "./chunk-6HWVI6MI.js";
import "./chunk-FADQENSD.js";
import "./chunk-7TRV2U4V.js";
import "./chunk-QMNRDEZ6.js";
import "./chunk-T5FIYDXC.js";
import "./chunk-XU2EBPJG.js";
import "./chunk-U6PHM4SA.js";
import "./chunk-JIFVH6PY.js";
import "./chunk-CFL5URUR.js";
import "./chunk-TYFWRZAQ.js";
import "./chunk-6L6TNA4Q.js";
import "./chunk-OSW4LYAS.js";
import "./chunk-R6GKX2KC.js";
import "./chunk-NLHX62DY.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-6SEGF546.js";
import "./chunk-763B2DX2.js";
import "./chunk-6PGIMRP4.js";
import "./chunk-65BRPELH.js";
import "./chunk-CIA7X2PZ.js";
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
import "./chunk-MSTUA23N.js";
import "./chunk-SQ6P77JE.js";
import "./chunk-VSDBQ5L4.js";
import "./chunk-DS242SNK.js";
import "./chunk-SMF6QWNB.js";
import "./chunk-R7SIJES5.js";
import "./chunk-7ZI5XSNC.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import "./chunk-WUTX4GBE.js";
import "./chunk-5LTTHVGG.js";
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
