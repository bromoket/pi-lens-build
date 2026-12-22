import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  WORD_INDEX_FORMAT_VERSION,
  WORD_INDEX_MAX_BYTES,
  WordIndexQueryError,
  _resetWordIndexBuildGuardForTests,
  buildWordIndex,
  buildWordIndexAsync,
  buildWordIndexQueryFilter,
  centralityFromReverseDeps,
  collectWordIndexDocs,
  countWordIndexPostingEntries,
  deserializeWordIndex,
  estimateWordIndexResidentBytes,
  flushWordIndexPersistsForTests,
  flushWordIndexRecompactionsForTests,
  getLastWordIndexSerializeWork,
  getWordIndexBuildStatus,
  getWordIndexWireBytes,
  isEmptyWordIndexQuery,
  notifyWordIndexPublished,
  parseWordIndexQuery,
  recordPersistedWordIndexWireBytes,
  refreshWordIndexIncrementally,
  releaseWordIndexMemoAtSettle,
  removeWordIndexDocument,
  removeWordIndexDocumentAsync,
  scheduleWordIndexPersist,
  searchWordIndex,
  serializeWordIndex,
  setWordIndexPublishedListener,
  splitIdentifier,
  tokenizeLine,
  triggerBackgroundWordIndexBuild,
  updateWordIndexDocument,
  updateWordIndexDocumentAsync,
  updateWordIndexDocumentForEdit,
  wordIndexKey,
  wordIndexPersistDebounceMs,
  wordIndexPostingHits
} from "./chunk-XNFN4EDB.js";
import "./chunk-TS32OO3U.js";
import "./chunk-EWQ2RVHC.js";
import "./chunk-QYF5S6P6.js";
import "./chunk-26QRD73M.js";
import "./chunk-SBQZ7ZAA.js";
import "./chunk-OCIW6LFY.js";
import "./chunk-2VV2XW2J.js";
import "./chunk-RW372LZX.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-IVMRJZ6O.js";
import "./chunk-J3JEGRZN.js";
import "./chunk-NXL4FFQQ.js";
export {
  WORD_INDEX_FORMAT_VERSION,
  WORD_INDEX_MAX_BYTES,
  WordIndexQueryError,
  _resetWordIndexBuildGuardForTests,
  buildWordIndex,
  buildWordIndexAsync,
  buildWordIndexQueryFilter,
  centralityFromReverseDeps,
  collectWordIndexDocs,
  countWordIndexPostingEntries,
  deserializeWordIndex,
  estimateWordIndexResidentBytes,
  flushWordIndexPersistsForTests,
  flushWordIndexRecompactionsForTests,
  getLastWordIndexSerializeWork,
  getWordIndexBuildStatus,
  getWordIndexWireBytes,
  isEmptyWordIndexQuery,
  notifyWordIndexPublished,
  parseWordIndexQuery,
  recordPersistedWordIndexWireBytes,
  refreshWordIndexIncrementally,
  releaseWordIndexMemoAtSettle,
  removeWordIndexDocument,
  removeWordIndexDocumentAsync,
  scheduleWordIndexPersist,
  searchWordIndex,
  serializeWordIndex,
  setWordIndexPublishedListener,
  splitIdentifier,
  tokenizeLine,
  triggerBackgroundWordIndexBuild,
  updateWordIndexDocument,
  updateWordIndexDocumentAsync,
  updateWordIndexDocumentForEdit,
  wordIndexKey,
  wordIndexPersistDebounceMs,
  wordIndexPostingHits
};
