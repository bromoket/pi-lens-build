import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  BoundedFifoMap
} from "./chunk-J3JEGRZN.js";

// dist/clients/lsp/workspace-diagnostics-session.js
var _sessionStartedAt = Date.now();
function resetWorkspaceDiagnosticsCacheSession(startedAt = Date.now()) {
  _sessionStartedAt = startedAt;
  _fileCreations.clear();
  _watchedEventsSent.clear();
  _allFilesChangedAt = 0;
}
function workspaceDiagnosticsCacheSessionStart() {
  return _sessionStartedAt;
}
var MAX_FILE_CREATIONS = 1024;
var _fileCreations = new BoundedFifoMap(MAX_FILE_CREATIONS);
var _allFilesChangedAt = 0;
var _watchedEventsSent = new BoundedFifoMap(MAX_FILE_CREATIONS);
function noteWorkspaceFileCreated(serverId, root, paths, at = Date.now(), sentTo) {
  const kind = sentTo ?? "";
  for (const created of paths) {
    const key = `${serverId}\0${root}\0${created}\0${kind}`;
    const latest = Math.max(_fileCreations.get(key)?.at ?? 0, at);
    for (const [, evicted] of _fileCreations.set(key, {
      serverId,
      root,
      path: created,
      at: latest,
      ...sentTo ? { sentTo } : {}
    })) {
      _allFilesChangedAt = Math.max(_allFilesChangedAt, evicted.at);
    }
  }
}
function noteWorkspaceFilesChangedOnDisk(root, paths, at = Date.now(), sentTo) {
  noteWorkspaceFileCreated("", root, paths, at, sentTo);
}
function noteWorkspaceDependenciesChanged(at = Date.now()) {
  _allFilesChangedAt = Math.max(_allFilesChangedAt, at);
}
function workspaceFileCreatedAtFor(fromServer, holds, counts = () => true) {
  let latest = _allFilesChangedAt;
  for (const creation of _fileCreations.values()) {
    if (creation.at > latest && (creation.serverId === "" || fromServer(creation.serverId)) && holds(creation.root) && counts(creation)) {
      latest = creation.at;
    }
  }
  return latest;
}
function noteWatchedEventSent(serverId, root, paths, at) {
  for (const path of paths)
    _watchedEventsSent.set(`${serverId}\0${root}\0${path}`, at);
}
function watchedEventSentAt(serverId, root, path) {
  return _watchedEventsSent.get(`${serverId}\0${root}\0${path}`) ?? 0;
}

export {
  resetWorkspaceDiagnosticsCacheSession,
  workspaceDiagnosticsCacheSessionStart,
  noteWorkspaceFileCreated,
  noteWorkspaceFilesChangedOnDisk,
  noteWorkspaceDependenciesChanged,
  workspaceFileCreatedAtFor,
  noteWatchedEventSent,
  watchedEventSentAt
};
