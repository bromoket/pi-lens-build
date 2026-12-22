import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  classifyBridgeMutation,
  createReadGuardEditBatchSummary,
  getReadGuardCorrelationId,
  isValidRange,
  logReadGuardEvent,
  sanitizeCorrelationId
} from "./chunk-DO5X47XZ.js";
import {
  peekOwnedLspService
} from "./chunk-MU6VGEE5.js";
import {
  exceedsLspSyncLimits,
  feedsJsTsGlobalScope,
  fileAnswerNames,
  goPackageChangedAt,
  implicitScopeOf,
  importSourceNameParts,
  isGoSourceFile,
  lineTextAt,
  lspLineTextAt,
  pathBirthtimeMs,
  scanDocumentContent
} from "./chunk-B6HM6BX7.js";
import {
  importSpecifiers,
  mapWithConcurrency
} from "./chunk-TUFYZV7S.js";
import {
  canWriteAnalysisRoot,
  resolveAnalysisRoot
} from "./chunk-RND5AUR5.js";
import {
  emitBounded
} from "./chunk-MJ3FZ5K7.js";
import {
  FIRST_EMPTY_ANSWER_HOLD_MS,
  getServersForFileWithConfig,
  getStrategy,
  isAuxiliary
} from "./chunk-M5RW5HP6.js";
import {
  loadProjectSnapshot
} from "./chunk-KT2T33TX.js";
import {
  beginScope,
  moveBranch,
  probeCtxActive,
  recordDroppedRead
} from "./chunk-VHFH5AT5.js";
import {
  CONTENT_HASH_MAX_BYTES,
  hashContentBytes,
  hashFileBytes
} from "./chunk-CIA7X2PZ.js";
import {
  createSingleFlight
} from "./chunk-26QRD73M.js";
import {
  combineAbortSignals,
  createGenerationMap,
  getAmbientAbortSignal,
  getProjectDataDir,
  isOwnLiveChild,
  recordLspChild,
  releaseOwnChildPid,
  releaseWhenGroupGone,
  removeLspChild,
  untilAborted,
  windowsExe,
  withDeadline,
  writeFileAtomic
} from "./chunk-4EDBQ37M.js";
import {
  PathKeyedMap,
  compareOrdinal,
  incrementDegradationCount,
  lineEndingAtLine,
  logExtension,
  normalizeToLF,
  readJsonCache,
  recordDegradation,
  recordDegradationOnce,
  restoreLineEndings,
  spawnAbortScope,
  truncateForLedger
} from "./chunk-SBQZ7ZAA.js";
import {
  freshnessFromMtime
} from "./chunk-2VV2XW2J.js";
import {
  createNdjsonLogger,
  getGlobalPiLensLogDir,
  getMaxLogSizeMB,
  getProcessSingleton,
  logLatency
} from "./chunk-RW372LZX.js";
import {
  MAX_TIMER_DELAY_MS,
  isPublishDebugEnabled,
  isTestMode,
  nonNegativeIntEnv,
  positiveIntEnv,
  timerDelay
} from "./chunk-IUOGRQO4.js";
import {
  R,
  decodeFileUri,
  isUnderDir,
  kernelPathIdentityAsync,
  normalizeEphemeralMapKey,
  normalizeFilePath,
  normalizeMapKey,
  pathToUri,
  pathsEqual,
  realpathOrResolve,
  realpathOrResolveAsync,
  relativeInside,
  toPosix,
  uriToDiskPath,
  uriToPath,
  walkUpDirs
} from "./chunk-IVMRJZ6O.js";
import {
  BoundedFifoMap,
  BoundedSet
} from "./chunk-J3JEGRZN.js";
import {
  __commonJS,
  __require,
  __toESM
} from "./chunk-NXL4FFQQ.js";

// node_modules/vscode-jsonrpc/lib/common/is.js
var require_is = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/is.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.boolean = boolean;
    exports.string = string;
    exports.number = number;
    exports.error = error;
    exports.func = func;
    exports.array = array;
    exports.stringArray = stringArray;
    function boolean(value) {
      return value === true || value === false;
    }
    function string(value) {
      return typeof value === "string" || value instanceof String;
    }
    function number(value) {
      return typeof value === "number" || value instanceof Number;
    }
    function error(value) {
      return value instanceof Error;
    }
    function func(value) {
      return typeof value === "function";
    }
    function array(value) {
      return Array.isArray(value);
    }
    function stringArray(value) {
      return array(value) && value.every((elem) => string(elem));
    }
  }
});

// node_modules/vscode-jsonrpc/lib/common/messages.js
var require_messages = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/messages.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Message = exports.NotificationType9 = exports.NotificationType8 = exports.NotificationType7 = exports.NotificationType6 = exports.NotificationType5 = exports.NotificationType4 = exports.NotificationType3 = exports.NotificationType2 = exports.NotificationType1 = exports.NotificationType0 = exports.NotificationType = exports.RequestType9 = exports.RequestType8 = exports.RequestType7 = exports.RequestType6 = exports.RequestType5 = exports.RequestType4 = exports.RequestType3 = exports.RequestType2 = exports.RequestType1 = exports.RequestType = exports.RequestType0 = exports.AbstractMessageSignature = exports.ParameterStructures = exports.ResponseError = exports.ErrorCodes = void 0;
    var is = __importStar(require_is());
    var ErrorCodes;
    (function(ErrorCodes2) {
      ErrorCodes2.ParseError = -32700;
      ErrorCodes2.InvalidRequest = -32600;
      ErrorCodes2.MethodNotFound = -32601;
      ErrorCodes2.InvalidParams = -32602;
      ErrorCodes2.InternalError = -32603;
      ErrorCodes2.jsonrpcReservedErrorRangeStart = -32099;
      ErrorCodes2.serverErrorStart = -32099;
      ErrorCodes2.MessageWriteError = -32099;
      ErrorCodes2.MessageReadError = -32098;
      ErrorCodes2.PendingResponseRejected = -32097;
      ErrorCodes2.ConnectionInactive = -32096;
      ErrorCodes2.ServerNotInitialized = -32002;
      ErrorCodes2.UnknownErrorCode = -32001;
      ErrorCodes2.jsonrpcReservedErrorRangeEnd = -32e3;
      ErrorCodes2.serverErrorEnd = -32e3;
    })(ErrorCodes || (exports.ErrorCodes = ErrorCodes = {}));
    var ResponseError = class _ResponseError extends Error {
      code;
      data;
      constructor(code, message, data) {
        super(message);
        this.code = is.number(code) ? code : ErrorCodes.UnknownErrorCode;
        this.data = data;
        Object.setPrototypeOf(this, _ResponseError.prototype);
      }
      toJson() {
        const result = {
          code: this.code,
          message: this.message
        };
        if (this.data !== void 0) {
          result.data = this.data;
        }
        return result;
      }
    };
    exports.ResponseError = ResponseError;
    var ParameterStructures = class _ParameterStructures {
      kind;
      /**
       * The parameter structure is automatically inferred on the number of parameters
       * and the parameter type in case of a single param.
       */
      static auto = new _ParameterStructures("auto");
      /**
       * Forces `byPosition` parameter structure. This is useful if you have a single
       * parameter which has a literal type.
       */
      static byPosition = new _ParameterStructures("byPosition");
      /**
       * Forces `byName` parameter structure. This is only useful when having a single
       * parameter. The library will report errors if used with a different number of
       * parameters.
       */
      static byName = new _ParameterStructures("byName");
      constructor(kind) {
        this.kind = kind;
      }
      static is(value) {
        return value === _ParameterStructures.auto || value === _ParameterStructures.byName || value === _ParameterStructures.byPosition;
      }
      toString() {
        return this.kind;
      }
    };
    exports.ParameterStructures = ParameterStructures;
    var AbstractMessageSignature = class {
      method;
      numberOfParams;
      constructor(method, numberOfParams) {
        this.method = method;
        this.numberOfParams = numberOfParams;
      }
      get parameterStructures() {
        return ParameterStructures.auto;
      }
    };
    exports.AbstractMessageSignature = AbstractMessageSignature;
    var RequestType0 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 0);
      }
    };
    exports.RequestType0 = RequestType0;
    var RequestType = class extends AbstractMessageSignature {
      _parameterStructures;
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method, _parameterStructures = ParameterStructures.auto) {
        super(method, 1);
        this._parameterStructures = _parameterStructures;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    };
    exports.RequestType = RequestType;
    var RequestType1 = class extends AbstractMessageSignature {
      _parameterStructures;
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method, _parameterStructures = ParameterStructures.auto) {
        super(method, 1);
        this._parameterStructures = _parameterStructures;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    };
    exports.RequestType1 = RequestType1;
    var RequestType2 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 2);
      }
    };
    exports.RequestType2 = RequestType2;
    var RequestType3 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 3);
      }
    };
    exports.RequestType3 = RequestType3;
    var RequestType4 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 4);
      }
    };
    exports.RequestType4 = RequestType4;
    var RequestType5 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 5);
      }
    };
    exports.RequestType5 = RequestType5;
    var RequestType6 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 6);
      }
    };
    exports.RequestType6 = RequestType6;
    var RequestType7 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 7);
      }
    };
    exports.RequestType7 = RequestType7;
    var RequestType8 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 8);
      }
    };
    exports.RequestType8 = RequestType8;
    var RequestType9 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 9);
      }
    };
    exports.RequestType9 = RequestType9;
    var NotificationType = class extends AbstractMessageSignature {
      _parameterStructures;
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method, _parameterStructures = ParameterStructures.auto) {
        super(method, 1);
        this._parameterStructures = _parameterStructures;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    };
    exports.NotificationType = NotificationType;
    var NotificationType0 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 0);
      }
    };
    exports.NotificationType0 = NotificationType0;
    var NotificationType1 = class extends AbstractMessageSignature {
      _parameterStructures;
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method, _parameterStructures = ParameterStructures.auto) {
        super(method, 1);
        this._parameterStructures = _parameterStructures;
      }
      get parameterStructures() {
        return this._parameterStructures;
      }
    };
    exports.NotificationType1 = NotificationType1;
    var NotificationType2 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 2);
      }
    };
    exports.NotificationType2 = NotificationType2;
    var NotificationType3 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 3);
      }
    };
    exports.NotificationType3 = NotificationType3;
    var NotificationType4 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 4);
      }
    };
    exports.NotificationType4 = NotificationType4;
    var NotificationType5 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 5);
      }
    };
    exports.NotificationType5 = NotificationType5;
    var NotificationType6 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 6);
      }
    };
    exports.NotificationType6 = NotificationType6;
    var NotificationType7 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 7);
      }
    };
    exports.NotificationType7 = NotificationType7;
    var NotificationType8 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 8);
      }
    };
    exports.NotificationType8 = NotificationType8;
    var NotificationType9 = class extends AbstractMessageSignature {
      /**
       * Clients must not use this property. It is here to ensure correct typing.
       */
      _;
      constructor(method) {
        super(method, 9);
      }
    };
    exports.NotificationType9 = NotificationType9;
    var Message;
    (function(Message2) {
      function isRequest(message) {
        const candidate = message;
        return candidate && is.string(candidate.method) && (is.string(candidate.id) || is.number(candidate.id));
      }
      Message2.isRequest = isRequest;
      function isNotification(message) {
        const candidate = message;
        return candidate && is.string(candidate.method) && message.id === void 0;
      }
      Message2.isNotification = isNotification;
      function isResponse(message) {
        const candidate = message;
        return candidate && (candidate.result !== void 0 || !!candidate.error) && (is.string(candidate.id) || is.number(candidate.id) || candidate.id === null);
      }
      Message2.isResponse = isResponse;
    })(Message || (exports.Message = Message = {}));
  }
});

// node_modules/vscode-jsonrpc/lib/common/linkedMap.js
var require_linkedMap = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/linkedMap.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LRUCache = exports.LinkedMap = exports.Touch = void 0;
    var Touch;
    (function(Touch2) {
      Touch2.None = 0;
      Touch2.First = 1;
      Touch2.AsOld = Touch2.First;
      Touch2.Last = 2;
      Touch2.AsNew = Touch2.Last;
    })(Touch || (exports.Touch = Touch = {}));
    var LinkedMap = class {
      [Symbol.toStringTag] = "LinkedMap";
      _map;
      _head;
      _tail;
      _size;
      _state;
      constructor() {
        this._map = /* @__PURE__ */ new Map();
        this._head = void 0;
        this._tail = void 0;
        this._size = 0;
        this._state = 0;
      }
      clear() {
        this._map.clear();
        this._head = void 0;
        this._tail = void 0;
        this._size = 0;
        this._state++;
      }
      isEmpty() {
        return !this._head && !this._tail;
      }
      get size() {
        return this._size;
      }
      get first() {
        return this._head?.value;
      }
      get last() {
        return this._tail?.value;
      }
      before(key) {
        const item = this._map.get(key);
        return item ? item.previous?.value : void 0;
      }
      after(key) {
        const item = this._map.get(key);
        return item ? item.next?.value : void 0;
      }
      has(key) {
        return this._map.has(key);
      }
      get(key, touch = Touch.None) {
        const item = this._map.get(key);
        if (!item) {
          return void 0;
        }
        if (touch !== Touch.None) {
          this.touch(item, touch);
        }
        return item.value;
      }
      set(key, value, touch = Touch.None) {
        let item = this._map.get(key);
        if (item) {
          item.value = value;
          if (touch !== Touch.None) {
            this.touch(item, touch);
          }
        } else {
          item = { key, value, next: void 0, previous: void 0 };
          switch (touch) {
            case Touch.None:
              this.addItemLast(item);
              break;
            case Touch.First:
              this.addItemFirst(item);
              break;
            case Touch.Last:
              this.addItemLast(item);
              break;
            default:
              this.addItemLast(item);
              break;
          }
          this._map.set(key, item);
          this._size++;
        }
        return this;
      }
      delete(key) {
        const existed = this._map.has(key);
        this.remove(key);
        return existed;
      }
      remove(key) {
        const item = this._map.get(key);
        if (!item) {
          return void 0;
        }
        this._map.delete(key);
        this.removeItem(item);
        this._size--;
        return item.value;
      }
      shift() {
        if (!this._head && !this._tail) {
          return void 0;
        }
        if (!this._head || !this._tail) {
          throw new Error("Invalid list");
        }
        const item = this._head;
        this._map.delete(item.key);
        this.removeItem(item);
        this._size--;
        return item.value;
      }
      forEach(callbackfn, thisArg) {
        const state2 = this._state;
        let current = this._head;
        while (current) {
          if (thisArg) {
            callbackfn.bind(thisArg)(current.value, current.key, this);
          } else {
            callbackfn(current.value, current.key, this);
          }
          if (this._state !== state2) {
            throw new Error(`LinkedMap got modified during iteration.`);
          }
          current = current.next;
        }
      }
      keys() {
        const state2 = this._state;
        let current = this._head;
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (this._state !== state2) {
              throw new Error(`LinkedMap got modified during iteration.`);
            }
            if (current) {
              const result = { value: current.key, done: false };
              current = current.next;
              return result;
            } else {
              return { value: void 0, done: true };
            }
          }
        };
        return iterator;
      }
      values() {
        const state2 = this._state;
        let current = this._head;
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (this._state !== state2) {
              throw new Error(`LinkedMap got modified during iteration.`);
            }
            if (current) {
              const result = { value: current.value, done: false };
              current = current.next;
              return result;
            } else {
              return { value: void 0, done: true };
            }
          }
        };
        return iterator;
      }
      entries() {
        const state2 = this._state;
        let current = this._head;
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (this._state !== state2) {
              throw new Error(`LinkedMap got modified during iteration.`);
            }
            if (current) {
              const result = { value: [current.key, current.value], done: false };
              current = current.next;
              return result;
            } else {
              return { value: void 0, done: true };
            }
          }
        };
        return iterator;
      }
      [Symbol.iterator]() {
        return this.entries();
      }
      trimOld(newSize) {
        if (newSize >= this.size) {
          return;
        }
        if (newSize === 0) {
          this.clear();
          return;
        }
        let current = this._head;
        let currentSize = this.size;
        while (current && currentSize > newSize) {
          this._map.delete(current.key);
          current = current.next;
          currentSize--;
        }
        this._head = current;
        this._size = currentSize;
        if (current) {
          current.previous = void 0;
        }
        this._state++;
      }
      addItemFirst(item) {
        if (!this._head && !this._tail) {
          this._tail = item;
        } else if (!this._head) {
          throw new Error("Invalid list");
        } else {
          item.next = this._head;
          this._head.previous = item;
        }
        this._head = item;
        this._state++;
      }
      addItemLast(item) {
        if (!this._head && !this._tail) {
          this._head = item;
        } else if (!this._tail) {
          throw new Error("Invalid list");
        } else {
          item.previous = this._tail;
          this._tail.next = item;
        }
        this._tail = item;
        this._state++;
      }
      removeItem(item) {
        if (item === this._head && item === this._tail) {
          this._head = void 0;
          this._tail = void 0;
        } else if (item === this._head) {
          if (!item.next) {
            throw new Error("Invalid list");
          }
          item.next.previous = void 0;
          this._head = item.next;
        } else if (item === this._tail) {
          if (!item.previous) {
            throw new Error("Invalid list");
          }
          item.previous.next = void 0;
          this._tail = item.previous;
        } else {
          const next = item.next;
          const previous = item.previous;
          if (!next || !previous) {
            throw new Error("Invalid list");
          }
          next.previous = previous;
          previous.next = next;
        }
        item.next = void 0;
        item.previous = void 0;
        this._state++;
      }
      touch(item, touch) {
        if (!this._head || !this._tail) {
          throw new Error("Invalid list");
        }
        if (touch !== Touch.First && touch !== Touch.Last) {
          return;
        }
        if (touch === Touch.First) {
          if (item === this._head) {
            return;
          }
          const next = item.next;
          const previous = item.previous;
          if (item === this._tail) {
            previous.next = void 0;
            this._tail = previous;
          } else {
            next.previous = previous;
            previous.next = next;
          }
          item.previous = void 0;
          item.next = this._head;
          this._head.previous = item;
          this._head = item;
          this._state++;
        } else if (touch === Touch.Last) {
          if (item === this._tail) {
            return;
          }
          const next = item.next;
          const previous = item.previous;
          if (item === this._head) {
            next.previous = void 0;
            this._head = next;
          } else {
            next.previous = previous;
            previous.next = next;
          }
          item.next = void 0;
          item.previous = this._tail;
          this._tail.next = item;
          this._tail = item;
          this._state++;
        }
      }
      toJSON() {
        const data = [];
        this.forEach((value, key) => {
          data.push([key, value]);
        });
        return data;
      }
      fromJSON(data) {
        this.clear();
        for (const [key, value] of data) {
          this.set(key, value);
        }
      }
    };
    exports.LinkedMap = LinkedMap;
    var LRUCache = class extends LinkedMap {
      _limit;
      _ratio;
      constructor(limit, ratio = 1) {
        super();
        this._limit = limit;
        this._ratio = Math.min(Math.max(0, ratio), 1);
      }
      get limit() {
        return this._limit;
      }
      set limit(limit) {
        this._limit = limit;
        this.checkTrim();
      }
      get ratio() {
        return this._ratio;
      }
      set ratio(ratio) {
        this._ratio = Math.min(Math.max(0, ratio), 1);
        this.checkTrim();
      }
      get(key, touch = Touch.AsNew) {
        return super.get(key, touch);
      }
      peek(key) {
        return super.get(key, Touch.None);
      }
      set(key, value) {
        super.set(key, value, Touch.Last);
        this.checkTrim();
        return this;
      }
      checkTrim() {
        if (this.size > this._limit) {
          this.trimOld(Math.round(this._limit * this._ratio));
        }
      }
    };
    exports.LRUCache = LRUCache;
  }
});

// node_modules/vscode-jsonrpc/lib/common/disposable.js
var require_disposable = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/disposable.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Disposable = void 0;
    var Disposable;
    (function(Disposable2) {
      function create(func) {
        return {
          dispose: func
        };
      }
      Disposable2.create = create;
    })(Disposable || (exports.Disposable = Disposable = {}));
  }
});

// node_modules/vscode-jsonrpc/lib/common/ral.js
var require_ral = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/ral.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var _ral;
    function RAL() {
      if (_ral === void 0) {
        throw new Error(`No runtime abstraction layer installed`);
      }
      return _ral;
    }
    (function(RAL2) {
      function install(ral) {
        if (ral === void 0) {
          throw new Error(`No runtime abstraction layer provided`);
        }
        _ral = ral;
      }
      RAL2.install = install;
    })(RAL || (RAL = {}));
    exports.default = RAL;
  }
});

// node_modules/vscode-jsonrpc/lib/common/events.js
var require_events = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/events.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Emitter = exports.Event = void 0;
    var ral_1 = __importDefault(require_ral());
    var Event;
    (function(Event2) {
      const _disposable = { dispose() {
      } };
      Event2.None = function() {
        return _disposable;
      };
    })(Event || (exports.Event = Event = {}));
    var CallbackList = class {
      _callbacks;
      _contexts;
      add(callback, context = null, bucket) {
        if (!this._callbacks) {
          this._callbacks = [];
          this._contexts = [];
        }
        this._callbacks.push(callback);
        this._contexts.push(context);
        if (Array.isArray(bucket)) {
          bucket.push({ dispose: () => this.remove(callback, context) });
        }
      }
      remove(callback, context = null) {
        if (!this._callbacks) {
          return;
        }
        let foundCallbackWithDifferentContext = false;
        for (let i = 0, len = this._callbacks.length; i < len; i++) {
          if (this._callbacks[i] === callback) {
            if (this._contexts[i] === context) {
              this._callbacks.splice(i, 1);
              this._contexts.splice(i, 1);
              return;
            } else {
              foundCallbackWithDifferentContext = true;
            }
          }
        }
        if (foundCallbackWithDifferentContext) {
          throw new Error("When adding a listener with a context, you should remove it with the same context");
        }
      }
      invoke(...args) {
        if (!this._callbacks) {
          return [];
        }
        const ret = [], callbacks = this._callbacks.slice(0), contexts = this._contexts.slice(0);
        for (let i = 0, len = callbacks.length; i < len; i++) {
          try {
            ret.push(callbacks[i].apply(contexts[i], args));
          } catch (e) {
            (0, ral_1.default)().console.error(e);
          }
        }
        return ret;
      }
      isEmpty() {
        return !this._callbacks || this._callbacks.length === 0;
      }
      dispose() {
        this._callbacks = void 0;
        this._contexts = void 0;
      }
    };
    var Emitter = class _Emitter {
      _options;
      static _noop = function() {
      };
      _event;
      _callbacks;
      constructor(_options) {
        this._options = _options;
      }
      /**
       * For the public to allow to subscribe
       * to events from this Emitter
       */
      get event() {
        if (!this._event) {
          this._event = (listener, thisArgs, disposables) => {
            if (!this._callbacks) {
              this._callbacks = new CallbackList();
            }
            if (this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty()) {
              this._options.onFirstListenerAdd(this);
            }
            this._callbacks.add(listener, thisArgs);
            const result = {
              dispose: () => {
                if (!this._callbacks) {
                  return;
                }
                this._callbacks.remove(listener, thisArgs);
                result.dispose = _Emitter._noop;
                if (this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty()) {
                  this._options.onLastListenerRemove(this);
                }
              }
            };
            if (Array.isArray(disposables)) {
              disposables.push(result);
            }
            return result;
          };
        }
        return this._event;
      }
      /**
       * To be kept private to fire an event to
       * subscribers
       */
      fire(event) {
        if (this._callbacks) {
          this._callbacks.invoke.call(this._callbacks, event);
        }
      }
      dispose() {
        if (this._callbacks) {
          this._callbacks.dispose();
          this._callbacks = void 0;
        }
      }
    };
    exports.Emitter = Emitter;
  }
});

// node_modules/vscode-jsonrpc/lib/common/cancellation.js
var require_cancellation = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/cancellation.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CancellationTokenSource = exports.CancellationToken = void 0;
    var ral_1 = __importDefault(require_ral());
    var Is = __importStar(require_is());
    var events_1 = require_events();
    var CancellationToken;
    (function(CancellationToken2) {
      CancellationToken2.None = Object.freeze({
        isCancellationRequested: false,
        onCancellationRequested: events_1.Event.None
      });
      CancellationToken2.Cancelled = Object.freeze({
        isCancellationRequested: true,
        onCancellationRequested: events_1.Event.None
      });
      function is(value) {
        const candidate = value;
        return candidate && (candidate === CancellationToken2.None || candidate === CancellationToken2.Cancelled || Is.boolean(candidate.isCancellationRequested) && !!candidate.onCancellationRequested);
      }
      CancellationToken2.is = is;
    })(CancellationToken || (exports.CancellationToken = CancellationToken = {}));
    var shortcutEvent = Object.freeze(function(callback, context) {
      const handle = (0, ral_1.default)().timer.setTimeout(callback.bind(context), 0);
      return { dispose() {
        handle.dispose();
      } };
    });
    var MutableToken = class {
      _isCancelled = false;
      _emitter;
      cancel() {
        if (!this._isCancelled) {
          this._isCancelled = true;
          if (this._emitter) {
            this._emitter.fire(void 0);
            this.dispose();
          }
        }
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        if (this._isCancelled) {
          return shortcutEvent;
        }
        if (!this._emitter) {
          this._emitter = new events_1.Emitter();
        }
        return this._emitter.event;
      }
      dispose() {
        if (this._emitter) {
          this._emitter.dispose();
          this._emitter = void 0;
        }
      }
    };
    var CancellationTokenSource2 = class {
      _token;
      get token() {
        if (!this._token) {
          this._token = new MutableToken();
        }
        return this._token;
      }
      cancel() {
        if (!this._token) {
          this._token = CancellationToken.Cancelled;
        } else if (this._token instanceof MutableToken) {
          this._token.cancel();
        }
      }
      dispose() {
        if (!this._token) {
          this._token = CancellationToken.None;
        } else if (this._token instanceof MutableToken) {
          this._token.dispose();
        }
      }
    };
    exports.CancellationTokenSource = CancellationTokenSource2;
  }
});

// node_modules/vscode-jsonrpc/lib/common/sharedArrayCancellation.js
var require_sharedArrayCancellation = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/sharedArrayCancellation.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SharedArrayReceiverStrategy = exports.SharedArraySenderStrategy = void 0;
    var cancellation_1 = require_cancellation();
    var CancellationState;
    (function(CancellationState2) {
      CancellationState2.Continue = 0;
      CancellationState2.Cancelled = 1;
    })(CancellationState || (CancellationState = {}));
    var SharedArraySenderStrategy = class {
      buffers;
      constructor() {
        this.buffers = /* @__PURE__ */ new Map();
      }
      enableCancellation(request) {
        if (request.id === null) {
          return;
        }
        const buffer = new SharedArrayBuffer(4);
        const data = new Int32Array(buffer, 0, 1);
        data[0] = CancellationState.Continue;
        this.buffers.set(request.id, buffer);
        request.$cancellationData = buffer;
      }
      async sendCancellation(_conn, id) {
        const buffer = this.buffers.get(id);
        if (buffer === void 0) {
          return;
        }
        const data = new Int32Array(buffer, 0, 1);
        Atomics.store(data, 0, CancellationState.Cancelled);
      }
      cleanup(id) {
        this.buffers.delete(id);
      }
      dispose() {
        this.buffers.clear();
      }
    };
    exports.SharedArraySenderStrategy = SharedArraySenderStrategy;
    var SharedArrayBufferCancellationToken = class {
      data;
      constructor(buffer) {
        this.data = new Int32Array(buffer, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === CancellationState.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error(`Cancellation over SharedArrayBuffer doesn't support cancellation events`);
      }
    };
    var SharedArrayBufferCancellationTokenSource = class {
      token;
      constructor(buffer) {
        this.token = new SharedArrayBufferCancellationToken(buffer);
      }
      cancel() {
      }
      dispose() {
      }
    };
    var SharedArrayReceiverStrategy = class {
      kind = "request";
      createCancellationTokenSource(request) {
        const buffer = request.$cancellationData;
        if (buffer === void 0) {
          return new cancellation_1.CancellationTokenSource();
        }
        return new SharedArrayBufferCancellationTokenSource(buffer);
      }
    };
    exports.SharedArrayReceiverStrategy = SharedArrayReceiverStrategy;
  }
});

// node_modules/vscode-jsonrpc/lib/common/semaphore.js
var require_semaphore = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/semaphore.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Semaphore = void 0;
    var ral_1 = __importDefault(require_ral());
    var Semaphore = class {
      _capacity;
      _active;
      _waiting;
      constructor(capacity = 1) {
        if (capacity <= 0) {
          throw new Error("Capacity must be greater than 0");
        }
        this._capacity = capacity;
        this._active = 0;
        this._waiting = [];
      }
      lock(thunk) {
        return new Promise((resolve6, reject) => {
          this._waiting.push({ thunk, resolve: resolve6, reject });
          this.runNext();
        });
      }
      get active() {
        return this._active;
      }
      runNext() {
        if (this._waiting.length === 0 || this._active === this._capacity) {
          return;
        }
        (0, ral_1.default)().timer.setImmediate(() => this.doRunNext());
      }
      doRunNext() {
        if (this._waiting.length === 0 || this._active === this._capacity) {
          return;
        }
        const next = this._waiting.shift();
        this._active++;
        if (this._active > this._capacity) {
          throw new Error(`Too many thunks active`);
        }
        try {
          Promise.resolve(next.thunk()).then((value) => {
            this._active--;
            next.resolve(value);
            this.runNext();
          }, (err) => {
            this._active--;
            next.reject(err);
            this.runNext();
          });
        } catch (err) {
          this._active--;
          next.reject(err);
          this.runNext();
        }
      }
    };
    exports.Semaphore = Semaphore;
  }
});

// node_modules/vscode-jsonrpc/lib/common/messageReader.js
var require_messageReader = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/messageReader.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ReadableStreamMessageReader = exports.AbstractMessageReader = exports.MessageReader = void 0;
    var ral_1 = __importDefault(require_ral());
    var Is = __importStar(require_is());
    var events_1 = require_events();
    var semaphore_1 = require_semaphore();
    var MessageReader;
    (function(MessageReader2) {
      function is(value) {
        const candidate = value;
        return candidate && Is.func(candidate.listen) && Is.func(candidate.dispose) && Is.func(candidate.onError) && Is.func(candidate.onClose) && Is.func(candidate.onPartialMessage);
      }
      MessageReader2.is = is;
    })(MessageReader || (exports.MessageReader = MessageReader = {}));
    var AbstractMessageReader = class {
      errorEmitter;
      closeEmitter;
      partialMessageEmitter;
      constructor() {
        this.errorEmitter = new events_1.Emitter();
        this.closeEmitter = new events_1.Emitter();
        this.partialMessageEmitter = new events_1.Emitter();
      }
      dispose() {
        this.errorEmitter.dispose();
        this.closeEmitter.dispose();
        this.partialMessageEmitter.dispose();
      }
      get onError() {
        return this.errorEmitter.event;
      }
      fireError(error) {
        this.errorEmitter.fire(this.asError(error));
      }
      get onClose() {
        return this.closeEmitter.event;
      }
      fireClose() {
        this.closeEmitter.fire(void 0);
      }
      get onPartialMessage() {
        return this.partialMessageEmitter.event;
      }
      firePartialMessage(info) {
        this.partialMessageEmitter.fire(info);
      }
      asError(error) {
        if (error instanceof Error) {
          return error;
        } else {
          return new Error(`Reader received error. Reason: ${Is.string(error.message) ? error.message : "unknown"}`);
        }
      }
    };
    exports.AbstractMessageReader = AbstractMessageReader;
    var ResolvedMessageReaderOptions;
    (function(ResolvedMessageReaderOptions2) {
      function fromOptions(options) {
        let charset;
        let result;
        let contentDecoder;
        const contentDecoders = /* @__PURE__ */ new Map();
        let contentTypeDecoder;
        const contentTypeDecoders = /* @__PURE__ */ new Map();
        if (options === void 0 || typeof options === "string") {
          charset = options ?? "utf-8";
        } else {
          charset = options.charset ?? "utf-8";
          if (options.contentDecoder !== void 0) {
            contentDecoder = options.contentDecoder;
            contentDecoders.set(contentDecoder.name, contentDecoder);
          }
          if (options.contentDecoders !== void 0) {
            for (const decoder of options.contentDecoders) {
              contentDecoders.set(decoder.name, decoder);
            }
          }
          if (options.contentTypeDecoder !== void 0) {
            contentTypeDecoder = options.contentTypeDecoder;
            contentTypeDecoders.set(contentTypeDecoder.name, contentTypeDecoder);
          }
          if (options.contentTypeDecoders !== void 0) {
            for (const decoder of options.contentTypeDecoders) {
              contentTypeDecoders.set(decoder.name, decoder);
            }
          }
        }
        if (contentTypeDecoder === void 0) {
          contentTypeDecoder = (0, ral_1.default)().applicationJson.decoder;
          contentTypeDecoders.set(contentTypeDecoder.name, contentTypeDecoder);
        }
        return { charset, contentDecoder, contentDecoders, contentTypeDecoder, contentTypeDecoders };
      }
      ResolvedMessageReaderOptions2.fromOptions = fromOptions;
    })(ResolvedMessageReaderOptions || (ResolvedMessageReaderOptions = {}));
    var ReadableStreamMessageReader = class extends AbstractMessageReader {
      readable;
      options;
      callback;
      nextMessageLength;
      messageToken;
      buffer;
      partialMessageTimer;
      _partialMessageTimeout;
      readSemaphore;
      constructor(readable, options) {
        super();
        this.readable = readable;
        this.options = ResolvedMessageReaderOptions.fromOptions(options);
        this.buffer = (0, ral_1.default)().messageBuffer.create(this.options.charset);
        this._partialMessageTimeout = 1e4;
        this.nextMessageLength = -1;
        this.messageToken = 0;
        this.readSemaphore = new semaphore_1.Semaphore(1);
      }
      set partialMessageTimeout(timeout) {
        this._partialMessageTimeout = timeout;
      }
      get partialMessageTimeout() {
        return this._partialMessageTimeout;
      }
      listen(callback) {
        this.nextMessageLength = -1;
        this.messageToken = 0;
        this.partialMessageTimer = void 0;
        this.callback = callback;
        const result = this.readable.onData((data) => {
          this.onData(data);
        });
        this.readable.onError((error) => this.fireError(error));
        this.readable.onClose(() => this.fireClose());
        return result;
      }
      onData(data) {
        try {
          this.buffer.append(data);
          while (true) {
            if (this.nextMessageLength === -1) {
              const headers = this.buffer.tryReadHeaders(true);
              if (!headers) {
                return;
              }
              const contentLength = headers.get("content-length");
              if (!contentLength) {
                this.fireError(new Error(`Header must provide a Content-Length property.
${JSON.stringify(Object.fromEntries(headers))}`));
                return;
              }
              const length = parseInt(contentLength);
              if (isNaN(length)) {
                this.fireError(new Error(`Content-Length value must be a number. Got ${contentLength}`));
                return;
              }
              this.nextMessageLength = length;
            }
            const body = this.buffer.tryReadBody(this.nextMessageLength);
            if (body === void 0) {
              this.setPartialMessageTimer();
              return;
            }
            this.clearPartialMessageTimer();
            this.nextMessageLength = -1;
            this.readSemaphore.lock(async () => {
              const bytes = this.options.contentDecoder !== void 0 ? await this.options.contentDecoder.decode(body) : body;
              const message = await this.options.contentTypeDecoder.decode(bytes, this.options);
              this.callback(message);
            }).catch((error) => {
              this.fireError(error);
            });
          }
        } catch (error) {
          this.fireError(error);
        }
      }
      clearPartialMessageTimer() {
        if (this.partialMessageTimer) {
          this.partialMessageTimer.dispose();
          this.partialMessageTimer = void 0;
        }
      }
      setPartialMessageTimer() {
        this.clearPartialMessageTimer();
        if (this._partialMessageTimeout <= 0) {
          return;
        }
        this.partialMessageTimer = (0, ral_1.default)().timer.setTimeout((token, timeout) => {
          this.partialMessageTimer = void 0;
          if (token === this.messageToken) {
            this.firePartialMessage({ messageToken: token, waitingTime: timeout });
            this.setPartialMessageTimer();
          }
        }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout);
      }
    };
    exports.ReadableStreamMessageReader = ReadableStreamMessageReader;
  }
});

// node_modules/vscode-jsonrpc/lib/common/messageWriter.js
var require_messageWriter = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/messageWriter.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WriteableStreamMessageWriter = exports.AbstractMessageWriter = exports.MessageWriter = void 0;
    var ral_1 = __importDefault(require_ral());
    var Is = __importStar(require_is());
    var semaphore_1 = require_semaphore();
    var events_1 = require_events();
    var ContentLength = "Content-Length: ";
    var CRLF = "\r\n";
    var MessageWriter;
    (function(MessageWriter2) {
      function is(value) {
        const candidate = value;
        return candidate && Is.func(candidate.dispose) && Is.func(candidate.onClose) && Is.func(candidate.onError) && Is.func(candidate.write);
      }
      MessageWriter2.is = is;
    })(MessageWriter || (exports.MessageWriter = MessageWriter = {}));
    var AbstractMessageWriter = class {
      errorEmitter;
      closeEmitter;
      constructor() {
        this.errorEmitter = new events_1.Emitter();
        this.closeEmitter = new events_1.Emitter();
      }
      dispose() {
        this.errorEmitter.dispose();
        this.closeEmitter.dispose();
      }
      get onError() {
        return this.errorEmitter.event;
      }
      fireError(error, message, count) {
        this.errorEmitter.fire([this.asError(error), message, count]);
      }
      get onClose() {
        return this.closeEmitter.event;
      }
      fireClose() {
        this.closeEmitter.fire(void 0);
      }
      asError(error) {
        if (error instanceof Error) {
          return error;
        } else {
          return new Error(`Writer received error. Reason: ${Is.string(error.message) ? error.message : "unknown"}`);
        }
      }
    };
    exports.AbstractMessageWriter = AbstractMessageWriter;
    var ResolvedMessageWriterOptions;
    (function(ResolvedMessageWriterOptions2) {
      function fromOptions(options) {
        if (options === void 0 || typeof options === "string") {
          return { charset: options ?? "utf-8", contentTypeEncoder: (0, ral_1.default)().applicationJson.encoder };
        } else {
          return { charset: options.charset ?? "utf-8", contentEncoder: options.contentEncoder, contentTypeEncoder: options.contentTypeEncoder ?? (0, ral_1.default)().applicationJson.encoder };
        }
      }
      ResolvedMessageWriterOptions2.fromOptions = fromOptions;
    })(ResolvedMessageWriterOptions || (ResolvedMessageWriterOptions = {}));
    var WriteableStreamMessageWriter = class extends AbstractMessageWriter {
      writable;
      options;
      errorCount;
      writeSemaphore;
      constructor(writable, options) {
        super();
        this.writable = writable;
        this.options = ResolvedMessageWriterOptions.fromOptions(options);
        this.errorCount = 0;
        this.writeSemaphore = new semaphore_1.Semaphore(1);
        this.writable.onError((error) => this.fireError(error));
        this.writable.onClose(() => this.fireClose());
      }
      async write(msg) {
        return this.writeSemaphore.lock(async () => {
          const payload = this.options.contentTypeEncoder.encode(msg, this.options).then((buffer) => {
            if (this.options.contentEncoder !== void 0) {
              return this.options.contentEncoder.encode(buffer);
            } else {
              return buffer;
            }
          });
          return payload.then((buffer) => {
            const headers = [];
            headers.push(ContentLength, buffer.byteLength.toString(), CRLF);
            headers.push(CRLF);
            return this.doWrite(msg, headers, buffer);
          }, (error) => {
            this.fireError(error);
            throw error;
          });
        });
      }
      async doWrite(msg, headers, data) {
        try {
          await this.writable.write(headers.join(""), "ascii");
          return this.writable.write(data);
        } catch (error) {
          this.handleError(error, msg);
          return Promise.reject(error);
        }
      }
      handleError(error, msg) {
        this.errorCount++;
        this.fireError(error, msg, this.errorCount);
      }
      end() {
        this.writable.end();
      }
    };
    exports.WriteableStreamMessageWriter = WriteableStreamMessageWriter;
  }
});

// node_modules/vscode-jsonrpc/lib/common/messageBuffer.js
var require_messageBuffer = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/messageBuffer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AbstractMessageBuffer = void 0;
    var CR = 13;
    var LF = 10;
    var CRLF = "\r\n";
    var AbstractMessageBuffer = class {
      _encoding;
      _chunks;
      _totalLength;
      constructor(encoding = "utf-8") {
        this._encoding = encoding;
        this._chunks = [];
        this._totalLength = 0;
      }
      get encoding() {
        return this._encoding;
      }
      append(chunk) {
        const toAppend = typeof chunk === "string" ? this.fromString(chunk, this._encoding) : chunk;
        this._chunks.push(toAppend);
        this._totalLength += toAppend.byteLength;
      }
      tryReadHeaders(lowerCaseKeys = false) {
        if (this._chunks.length === 0) {
          return void 0;
        }
        let state2 = 0;
        let chunkIndex = 0;
        let offset = 0;
        let chunkBytesRead = 0;
        row: while (chunkIndex < this._chunks.length) {
          const chunk = this._chunks[chunkIndex];
          offset = 0;
          while (offset < chunk.length) {
            const value = chunk[offset];
            switch (value) {
              case CR:
                switch (state2) {
                  case 0:
                    state2 = 1;
                    break;
                  case 2:
                    state2 = 3;
                    break;
                  default:
                    state2 = 0;
                }
                break;
              case LF:
                switch (state2) {
                  case 1:
                    state2 = 2;
                    break;
                  case 3:
                    state2 = 4;
                    offset++;
                    break row;
                  default:
                    state2 = 0;
                }
                break;
              default:
                state2 = 0;
            }
            offset++;
          }
          chunkBytesRead += chunk.byteLength;
          chunkIndex++;
        }
        if (state2 !== 4) {
          return void 0;
        }
        const buffer = this._read(chunkBytesRead + offset);
        const result = /* @__PURE__ */ new Map();
        const headers = this.toString(buffer, "ascii").split(CRLF);
        if (headers.length < 2) {
          return result;
        }
        for (let i = 0; i < headers.length - 2; i++) {
          const header = headers[i];
          const index = header.indexOf(":");
          if (index === -1) {
            throw new Error(`Message header must separate key and value using ':'
${header}`);
          }
          const key = header.substr(0, index);
          const value = header.substr(index + 1).trim();
          result.set(lowerCaseKeys ? key.toLowerCase() : key, value);
        }
        return result;
      }
      tryReadBody(length) {
        if (this._totalLength < length) {
          return void 0;
        }
        return this._read(length);
      }
      get numberOfBytes() {
        return this._totalLength;
      }
      _read(byteCount) {
        if (byteCount === 0) {
          return this.emptyBuffer();
        }
        if (byteCount > this._totalLength) {
          throw new Error(`Cannot read so many bytes!`);
        }
        if (this._chunks[0].byteLength === byteCount) {
          const chunk = this._chunks[0];
          this._chunks.shift();
          this._totalLength -= byteCount;
          return this.asNative(chunk);
        }
        if (this._chunks[0].byteLength > byteCount) {
          const chunk = this._chunks[0];
          const result2 = this.asNative(chunk, byteCount);
          this._chunks[0] = chunk.slice(byteCount);
          this._totalLength -= byteCount;
          return result2;
        }
        const result = this.allocNative(byteCount);
        let resultOffset = 0;
        const chunkIndex = 0;
        while (byteCount > 0) {
          const chunk = this._chunks[chunkIndex];
          if (chunk.byteLength > byteCount) {
            const chunkPart = chunk.slice(0, byteCount);
            result.set(chunkPart, resultOffset);
            resultOffset += byteCount;
            this._chunks[chunkIndex] = chunk.slice(byteCount);
            this._totalLength -= byteCount;
            byteCount -= byteCount;
          } else {
            result.set(chunk, resultOffset);
            resultOffset += chunk.byteLength;
            this._chunks.shift();
            this._totalLength -= chunk.byteLength;
            byteCount -= chunk.byteLength;
          }
        }
        return result;
      }
    };
    exports.AbstractMessageBuffer = AbstractMessageBuffer;
  }
});

// node_modules/vscode-jsonrpc/lib/common/connection.js
var require_connection = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/connection.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ConnectionOptions = exports.MessageStrategy = exports.CancellationStrategy = exports.CancellationSenderStrategy = exports.CancellationReceiverStrategy = exports.RequestCancellationReceiverStrategy = exports.IdCancellationReceiverStrategy = exports.ConnectionStrategy = exports.ConnectionError = exports.ConnectionErrors = exports.LogTraceNotification = exports.SetTraceNotification = exports.TraceFormat = exports.TraceValues = exports.TraceValue = exports.Trace = exports.NullLogger = exports.ProgressType = exports.ProgressToken = void 0;
    exports.createMessageConnection = createMessageConnection2;
    var ral_1 = __importDefault(require_ral());
    var Is = __importStar(require_is());
    var messages_1 = require_messages();
    var linkedMap_1 = require_linkedMap();
    var events_1 = require_events();
    var cancellation_1 = require_cancellation();
    var CancelNotification;
    (function(CancelNotification2) {
      CancelNotification2.type = new messages_1.NotificationType("$/cancelRequest");
    })(CancelNotification || (CancelNotification = {}));
    var ProgressToken;
    (function(ProgressToken2) {
      function is(value) {
        return typeof value === "string" || typeof value === "number";
      }
      ProgressToken2.is = is;
    })(ProgressToken || (exports.ProgressToken = ProgressToken = {}));
    var ProgressNotification;
    (function(ProgressNotification2) {
      ProgressNotification2.type = new messages_1.NotificationType("$/progress");
    })(ProgressNotification || (ProgressNotification = {}));
    var ProgressType = class {
      /**
       * Clients must not use these properties. They are here to ensure correct typing.
       * in TypeScript
       */
      __;
      _pr;
      constructor() {
      }
    };
    exports.ProgressType = ProgressType;
    var StarRequestHandler;
    (function(StarRequestHandler2) {
      function is(value) {
        return Is.func(value);
      }
      StarRequestHandler2.is = is;
    })(StarRequestHandler || (StarRequestHandler = {}));
    exports.NullLogger = Object.freeze({
      error: () => {
      },
      warn: () => {
      },
      info: () => {
      },
      log: () => {
      }
    });
    var Trace2;
    (function(Trace3) {
      Trace3[Trace3["Off"] = 0] = "Off";
      Trace3[Trace3["Messages"] = 1] = "Messages";
      Trace3[Trace3["Compact"] = 2] = "Compact";
      Trace3[Trace3["Verbose"] = 3] = "Verbose";
    })(Trace2 || (exports.Trace = Trace2 = {}));
    var TraceValue;
    (function(TraceValue2) {
      TraceValue2.Off = "off";
      TraceValue2.Messages = "messages";
      TraceValue2.Compact = "compact";
      TraceValue2.Verbose = "verbose";
    })(TraceValue || (exports.TraceValue = TraceValue = {}));
    exports.TraceValues = TraceValue;
    (function(Trace3) {
      function fromString(value) {
        if (!Is.string(value)) {
          return Trace3.Off;
        }
        value = value.toLowerCase();
        switch (value) {
          case "off":
            return Trace3.Off;
          case "messages":
            return Trace3.Messages;
          case "compact":
            return Trace3.Compact;
          case "verbose":
            return Trace3.Verbose;
          default:
            return Trace3.Off;
        }
      }
      Trace3.fromString = fromString;
      function toString(value) {
        switch (value) {
          case Trace3.Off:
            return "off";
          case Trace3.Messages:
            return "messages";
          case Trace3.Compact:
            return "compact";
          case Trace3.Verbose:
            return "verbose";
          default:
            return "off";
        }
      }
      Trace3.toString = toString;
    })(Trace2 || (exports.Trace = Trace2 = {}));
    var TraceFormat2;
    (function(TraceFormat3) {
      TraceFormat3["Text"] = "text";
      TraceFormat3["JSON"] = "json";
    })(TraceFormat2 || (exports.TraceFormat = TraceFormat2 = {}));
    (function(TraceFormat3) {
      function fromString(value) {
        if (!Is.string(value)) {
          return TraceFormat3.Text;
        }
        value = value.toLowerCase();
        if (value === "json") {
          return TraceFormat3.JSON;
        } else {
          return TraceFormat3.Text;
        }
      }
      TraceFormat3.fromString = fromString;
    })(TraceFormat2 || (exports.TraceFormat = TraceFormat2 = {}));
    var SetTraceNotification;
    (function(SetTraceNotification2) {
      SetTraceNotification2.type = new messages_1.NotificationType("$/setTrace");
    })(SetTraceNotification || (exports.SetTraceNotification = SetTraceNotification = {}));
    var LogTraceNotification;
    (function(LogTraceNotification2) {
      LogTraceNotification2.type = new messages_1.NotificationType("$/logTrace");
    })(LogTraceNotification || (exports.LogTraceNotification = LogTraceNotification = {}));
    var ConnectionErrors;
    (function(ConnectionErrors2) {
      ConnectionErrors2[ConnectionErrors2["Closed"] = 1] = "Closed";
      ConnectionErrors2[ConnectionErrors2["Disposed"] = 2] = "Disposed";
      ConnectionErrors2[ConnectionErrors2["AlreadyListening"] = 3] = "AlreadyListening";
    })(ConnectionErrors || (exports.ConnectionErrors = ConnectionErrors = {}));
    var ConnectionError = class _ConnectionError extends Error {
      code;
      constructor(code, message) {
        super(message);
        this.code = code;
        Object.setPrototypeOf(this, _ConnectionError.prototype);
      }
    };
    exports.ConnectionError = ConnectionError;
    var ConnectionStrategy;
    (function(ConnectionStrategy2) {
      function is(value) {
        const candidate = value;
        return candidate && Is.func(candidate.cancelUndispatched);
      }
      ConnectionStrategy2.is = is;
    })(ConnectionStrategy || (exports.ConnectionStrategy = ConnectionStrategy = {}));
    var IdCancellationReceiverStrategy;
    (function(IdCancellationReceiverStrategy2) {
      function is(value) {
        const candidate = value;
        return candidate && (candidate.kind === void 0 || candidate.kind === "id") && Is.func(candidate.createCancellationTokenSource) && (candidate.dispose === void 0 || Is.func(candidate.dispose));
      }
      IdCancellationReceiverStrategy2.is = is;
    })(IdCancellationReceiverStrategy || (exports.IdCancellationReceiverStrategy = IdCancellationReceiverStrategy = {}));
    var RequestCancellationReceiverStrategy;
    (function(RequestCancellationReceiverStrategy2) {
      function is(value) {
        const candidate = value;
        return candidate && candidate.kind === "request" && Is.func(candidate.createCancellationTokenSource) && (candidate.dispose === void 0 || Is.func(candidate.dispose));
      }
      RequestCancellationReceiverStrategy2.is = is;
    })(RequestCancellationReceiverStrategy || (exports.RequestCancellationReceiverStrategy = RequestCancellationReceiverStrategy = {}));
    var CancellationReceiverStrategy;
    (function(CancellationReceiverStrategy2) {
      CancellationReceiverStrategy2.Message = Object.freeze({
        createCancellationTokenSource(_) {
          return new cancellation_1.CancellationTokenSource();
        }
      });
      function is(value) {
        return IdCancellationReceiverStrategy.is(value) || RequestCancellationReceiverStrategy.is(value);
      }
      CancellationReceiverStrategy2.is = is;
    })(CancellationReceiverStrategy || (exports.CancellationReceiverStrategy = CancellationReceiverStrategy = {}));
    var CancellationSenderStrategy;
    (function(CancellationSenderStrategy2) {
      CancellationSenderStrategy2.Message = Object.freeze({
        sendCancellation(conn, id) {
          return conn.sendNotification(CancelNotification.type, { id });
        },
        cleanup(_) {
        }
      });
      function is(value) {
        const candidate = value;
        return candidate && Is.func(candidate.sendCancellation) && Is.func(candidate.cleanup);
      }
      CancellationSenderStrategy2.is = is;
    })(CancellationSenderStrategy || (exports.CancellationSenderStrategy = CancellationSenderStrategy = {}));
    var CancellationStrategy;
    (function(CancellationStrategy2) {
      CancellationStrategy2.Message = Object.freeze({
        receiver: CancellationReceiverStrategy.Message,
        sender: CancellationSenderStrategy.Message
      });
      function is(value) {
        const candidate = value;
        return candidate && CancellationReceiverStrategy.is(candidate.receiver) && CancellationSenderStrategy.is(candidate.sender);
      }
      CancellationStrategy2.is = is;
    })(CancellationStrategy || (exports.CancellationStrategy = CancellationStrategy = {}));
    var MessageStrategy;
    (function(MessageStrategy2) {
      function is(value) {
        const candidate = value;
        return candidate && Is.func(candidate.handleMessage);
      }
      MessageStrategy2.is = is;
    })(MessageStrategy || (exports.MessageStrategy = MessageStrategy = {}));
    var ConnectionOptions;
    (function(ConnectionOptions2) {
      function is(value) {
        const candidate = value;
        return candidate && (CancellationStrategy.is(candidate.cancellationStrategy) || ConnectionStrategy.is(candidate.connectionStrategy) || MessageStrategy.is(candidate.messageStrategy) || Is.number(candidate.maxParallelism));
      }
      ConnectionOptions2.is = is;
    })(ConnectionOptions || (exports.ConnectionOptions = ConnectionOptions = {}));
    var ConnectionState;
    (function(ConnectionState2) {
      ConnectionState2[ConnectionState2["New"] = 1] = "New";
      ConnectionState2[ConnectionState2["Listening"] = 2] = "Listening";
      ConnectionState2[ConnectionState2["Closed"] = 3] = "Closed";
      ConnectionState2[ConnectionState2["Disposed"] = 4] = "Disposed";
    })(ConnectionState || (ConnectionState = {}));
    function createMessageConnection2(messageReader, messageWriter, _logger, options) {
      const logger = _logger !== void 0 ? _logger : exports.NullLogger;
      let sequenceNumber = 0;
      let notificationSequenceNumber = 0;
      let unknownResponseSequenceNumber = 0;
      const version = "2.0";
      const maxParallelism = options?.maxParallelism ?? -1;
      let inFlight = 0;
      let starRequestHandler = void 0;
      const requestHandlers = /* @__PURE__ */ new Map();
      let starNotificationHandler = void 0;
      const notificationHandlers = /* @__PURE__ */ new Map();
      const progressHandlers = /* @__PURE__ */ new Map();
      let timer;
      let messageQueue = new linkedMap_1.LinkedMap();
      let responsePromises = /* @__PURE__ */ new Map();
      let knownCanceledRequests = /* @__PURE__ */ new Set();
      let requestTokens = /* @__PURE__ */ new Map();
      let trace = Trace2.Off;
      let traceFormat = TraceFormat2.Text;
      let tracer;
      let state2 = ConnectionState.New;
      const errorEmitter = new events_1.Emitter();
      const closeEmitter = new events_1.Emitter();
      const unhandledNotificationEmitter = new events_1.Emitter();
      const unhandledProgressEmitter = new events_1.Emitter();
      const disposeEmitter = new events_1.Emitter();
      const cancellationStrategy = options && options.cancellationStrategy ? options.cancellationStrategy : CancellationStrategy.Message;
      function cancelUndispatched(_message) {
        return void 0;
      }
      function isListening() {
        return state2 === ConnectionState.Listening;
      }
      function isClosed() {
        return state2 === ConnectionState.Closed;
      }
      function isDisposed() {
        return state2 === ConnectionState.Disposed;
      }
      function closeHandler() {
        if (state2 === ConnectionState.New || state2 === ConnectionState.Listening) {
          state2 = ConnectionState.Closed;
          closeEmitter.fire(void 0);
        }
      }
      function readErrorHandler(error) {
        errorEmitter.fire([error, void 0, void 0]);
      }
      function writeErrorHandler(data) {
        errorEmitter.fire(data);
      }
      messageReader.onClose(closeHandler);
      messageReader.onError(readErrorHandler);
      messageWriter.onClose(closeHandler);
      messageWriter.onError(writeErrorHandler);
      function createRequestQueueKey(id) {
        if (id === null) {
          throw new Error(`Can't send requests with id null since the response can't be correlated.`);
        }
        return "req-" + id.toString();
      }
      function createResponseQueueKey(id) {
        if (id === null) {
          return "res-unknown-" + (++unknownResponseSequenceNumber).toString();
        } else {
          return "res-" + id.toString();
        }
      }
      function createNotificationQueueKey() {
        return "not-" + (++notificationSequenceNumber).toString();
      }
      function addMessageToQueue(queue, message) {
        if (messages_1.Message.isRequest(message)) {
          queue.set(createRequestQueueKey(message.id), message);
        } else if (messages_1.Message.isResponse(message)) {
          if (maxParallelism === -1) {
            queue.set(createResponseQueueKey(message.id), message);
          } else {
            handleResponse(message);
          }
        } else {
          queue.set(createNotificationQueueKey(), message);
        }
      }
      function triggerMessageQueue() {
        if (timer || messageQueue.size === 0) {
          return;
        }
        if (maxParallelism !== -1 && inFlight >= maxParallelism) {
          return;
        }
        timer = (0, ral_1.default)().timer.setImmediate(async () => {
          timer = void 0;
          if (messageQueue.size === 0) {
            return;
          }
          if (maxParallelism !== -1 && inFlight >= maxParallelism) {
            return;
          }
          const message = messageQueue.shift();
          let result;
          try {
            inFlight++;
            const messageStrategy = options?.messageStrategy;
            if (MessageStrategy.is(messageStrategy)) {
              result = messageStrategy.handleMessage(message, handleMessage);
            } else {
              result = handleMessage(message);
            }
          } catch (error) {
            logger.error(`Processing message queue failed: ${error.toString()}`);
          } finally {
            if (result instanceof Promise) {
              result.then(() => {
              }).catch((error) => {
                logger.error(`Processing message queue failed: ${error.toString()}`);
              }).finally(() => {
                inFlight--;
                triggerMessageQueue();
              });
            } else {
              inFlight--;
            }
            triggerMessageQueue();
          }
        });
      }
      async function handleMessage(message) {
        if (messages_1.Message.isRequest(message)) {
          return handleRequest(message);
        } else if (messages_1.Message.isNotification(message)) {
          return handleNotification(message);
        } else if (messages_1.Message.isResponse(message)) {
          return handleResponse(message);
        } else {
          return handleInvalidMessage(message);
        }
      }
      const callback = (message) => {
        try {
          if (messages_1.Message.isNotification(message) && message.method === CancelNotification.type.method) {
            const cancelId = message.params.id;
            const key = createRequestQueueKey(cancelId);
            const toCancel = messageQueue.get(key);
            if (messages_1.Message.isRequest(toCancel)) {
              const strategy = options?.connectionStrategy;
              const response = strategy && strategy.cancelUndispatched ? strategy.cancelUndispatched(toCancel, cancelUndispatched) : cancelUndispatched(toCancel);
              if (response && (response.error !== void 0 || response.result !== void 0)) {
                messageQueue.delete(key);
                requestTokens.delete(cancelId);
                response.id = toCancel.id;
                traceSendingResponse(response, message.method, Date.now());
                messageWriter.write(response).catch(() => logger.error(`Sending response for canceled message failed.`));
                return;
              }
            }
            const cancellationToken = requestTokens.get(cancelId);
            if (cancellationToken !== void 0) {
              cancellationToken.cancel();
              traceReceivedNotification(message);
              return;
            } else {
              knownCanceledRequests.add(cancelId);
            }
          }
          addMessageToQueue(messageQueue, message);
        } finally {
          triggerMessageQueue();
        }
      };
      async function handleRequest(requestMessage) {
        if (isDisposed()) {
          return Promise.resolve();
        }
        function reply(resultOrError, method, startTime2) {
          const message = {
            jsonrpc: version,
            id: requestMessage.id
          };
          if (resultOrError instanceof messages_1.ResponseError) {
            message.error = resultOrError.toJson();
          } else {
            message.result = resultOrError === void 0 ? null : resultOrError;
          }
          traceSendingResponse(message, method, startTime2);
          return messageWriter.write(message);
        }
        function replyError(error, method, startTime2) {
          const message = {
            jsonrpc: version,
            id: requestMessage.id,
            error: error.toJson()
          };
          traceSendingResponse(message, method, startTime2);
          return messageWriter.write(message);
        }
        traceReceivedRequest(requestMessage);
        const element = requestHandlers.get(requestMessage.method);
        let type;
        let requestHandler;
        if (element) {
          type = element.type;
          requestHandler = element.handler;
        }
        const startTime = Date.now();
        if (requestHandler || starRequestHandler) {
          const tokenKey = requestMessage.id ?? String(Date.now());
          const cancellationSource = IdCancellationReceiverStrategy.is(cancellationStrategy.receiver) ? cancellationStrategy.receiver.createCancellationTokenSource(tokenKey) : cancellationStrategy.receiver.createCancellationTokenSource(requestMessage);
          if (requestMessage.id !== null && knownCanceledRequests.has(requestMessage.id)) {
            cancellationSource.cancel();
          }
          if (requestMessage.id !== null) {
            requestTokens.set(tokenKey, cancellationSource);
          }
          try {
            let handlerResult;
            if (requestHandler) {
              if (requestMessage.params === void 0) {
                if (type !== void 0 && type.numberOfParams !== 0) {
                  return replyError(new messages_1.ResponseError(messages_1.ErrorCodes.InvalidParams, `Request ${requestMessage.method} defines ${type.numberOfParams} params but received none.`), requestMessage.method, startTime);
                }
                handlerResult = requestHandler(cancellationSource.token);
              } else if (Array.isArray(requestMessage.params)) {
                if (type !== void 0 && type.parameterStructures === messages_1.ParameterStructures.byName) {
                  return replyError(new messages_1.ResponseError(messages_1.ErrorCodes.InvalidParams, `Request ${requestMessage.method} defines parameters by name but received parameters by position`), requestMessage.method, startTime);
                }
                handlerResult = requestHandler(...requestMessage.params, cancellationSource.token);
              } else {
                if (type !== void 0 && type.parameterStructures === messages_1.ParameterStructures.byPosition) {
                  return replyError(new messages_1.ResponseError(messages_1.ErrorCodes.InvalidParams, `Request ${requestMessage.method} defines parameters by position but received parameters by name`), requestMessage.method, startTime);
                }
                handlerResult = requestHandler(requestMessage.params, cancellationSource.token);
              }
            } else if (starRequestHandler) {
              handlerResult = starRequestHandler(requestMessage.method, requestMessage.params, cancellationSource.token);
            }
            const resultOrError = await handlerResult;
            await reply(resultOrError, requestMessage.method, startTime);
          } catch (error) {
            if (error instanceof messages_1.ResponseError) {
              await reply(error, requestMessage.method, startTime);
            } else if (error && Is.string(error.message)) {
              await replyError(new messages_1.ResponseError(messages_1.ErrorCodes.InternalError, `Request ${requestMessage.method} failed with message: ${error.message}`), requestMessage.method, startTime);
            } else {
              await replyError(new messages_1.ResponseError(messages_1.ErrorCodes.InternalError, `Request ${requestMessage.method} failed unexpectedly without providing any details.`), requestMessage.method, startTime);
            }
          } finally {
            requestTokens.delete(tokenKey);
          }
        } else {
          await replyError(new messages_1.ResponseError(messages_1.ErrorCodes.MethodNotFound, `Unhandled method ${requestMessage.method}`), requestMessage.method, startTime);
        }
      }
      function handleResponse(responseMessage) {
        if (isDisposed()) {
          return;
        }
        if (responseMessage.id === null) {
          if (responseMessage.error) {
            logger.error(`Received response message without id: Error is: 
${JSON.stringify(responseMessage.error, void 0, 4)}`);
          } else {
            logger.error(`Received response message without id. No further error information provided.`);
          }
        } else {
          const key = responseMessage.id;
          const responsePromise = responsePromises.get(key);
          traceReceivedResponse(responseMessage, responsePromise);
          if (responsePromise !== void 0) {
            responsePromises.delete(key);
            try {
              if (responseMessage.error) {
                const error = responseMessage.error;
                responsePromise.reject(new messages_1.ResponseError(error.code, error.message, error.data));
              } else if (responseMessage.result !== void 0) {
                responsePromise.resolve(responseMessage.result);
              } else {
                throw new Error("Should never happen.");
              }
            } catch (error) {
              if (error.message) {
                logger.error(`Response handler '${responsePromise.method}' failed with message: ${error.message}`);
              } else {
                logger.error(`Response handler '${responsePromise.method}' failed unexpectedly.`);
              }
            }
          }
        }
      }
      async function handleNotification(message) {
        if (isDisposed()) {
          return;
        }
        let type = void 0;
        let notificationHandler;
        if (message.method === CancelNotification.type.method) {
          const cancelId = message.params.id;
          knownCanceledRequests.delete(cancelId);
          traceReceivedNotification(message);
          return;
        } else {
          const element = notificationHandlers.get(message.method);
          if (element) {
            notificationHandler = element.handler;
            type = element.type;
          }
        }
        if (notificationHandler || starNotificationHandler) {
          try {
            traceReceivedNotification(message);
            if (notificationHandler) {
              if (message.params === void 0) {
                if (type !== void 0) {
                  if (type.numberOfParams !== 0 && type.parameterStructures !== messages_1.ParameterStructures.byName) {
                    logger.error(`Notification ${message.method} defines ${type.numberOfParams} params but received none.`);
                  }
                }
                await notificationHandler();
              } else if (Array.isArray(message.params)) {
                const params = message.params;
                if (message.method === ProgressNotification.type.method && params.length === 2 && ProgressToken.is(params[0])) {
                  await notificationHandler({ token: params[0], value: params[1] });
                } else {
                  if (type !== void 0) {
                    if (type.parameterStructures === messages_1.ParameterStructures.byName) {
                      logger.error(`Notification ${message.method} defines parameters by name but received parameters by position`);
                    }
                    if (type.numberOfParams !== message.params.length) {
                      logger.error(`Notification ${message.method} defines ${type.numberOfParams} params but received ${params.length} arguments`);
                    }
                  }
                  await notificationHandler(...params);
                }
              } else {
                if (type !== void 0 && type.parameterStructures === messages_1.ParameterStructures.byPosition) {
                  logger.error(`Notification ${message.method} defines parameters by position but received parameters by name`);
                }
                await notificationHandler(message.params);
              }
            } else if (starNotificationHandler) {
              await starNotificationHandler(message.method, message.params);
            }
          } catch (error) {
            if (error.message) {
              logger.error(`Notification handler '${message.method}' failed with message: ${error.message}`);
            } else {
              logger.error(`Notification handler '${message.method}' failed unexpectedly.`);
            }
          }
        } else {
          unhandledNotificationEmitter.fire(message);
        }
      }
      function handleInvalidMessage(message) {
        if (!message) {
          logger.error("Received empty message.");
          return;
        }
        logger.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(message, null, 4)}`);
        const responseMessage = message;
        if (Is.string(responseMessage.id) || Is.number(responseMessage.id)) {
          const key = responseMessage.id;
          const responseHandler = responsePromises.get(key);
          if (responseHandler) {
            responseHandler.reject(new Error("The received response has neither a result nor an error property."));
          }
        }
      }
      function stringifyTrace(params) {
        if (params === void 0 || params === null) {
          return void 0;
        }
        switch (trace) {
          case Trace2.Verbose:
            return JSON.stringify(params, null, 4);
          case Trace2.Compact:
            return JSON.stringify(params);
          default:
            return void 0;
        }
      }
      function traceSendingRequest(message) {
        if (trace === Trace2.Off || !tracer) {
          return;
        }
        if (traceFormat === TraceFormat2.Text) {
          let data = void 0;
          if ((trace === Trace2.Verbose || trace === Trace2.Compact) && message.params) {
            data = `Params: ${stringifyTrace(message.params)}`;
          }
          tracer.log(`Sending request '${message.method} - (${message.id})'.`, data);
        } else {
          logLSPMessage("send-request", message);
        }
      }
      function traceSendingNotification(message) {
        if (trace === Trace2.Off || !tracer) {
          return;
        }
        if (traceFormat === TraceFormat2.Text) {
          let data = void 0;
          if (trace === Trace2.Verbose || trace === Trace2.Compact) {
            if (message.params) {
              data = `Params: ${stringifyTrace(message.params)}`;
            } else {
              data = "No parameters provided.";
            }
          }
          tracer.log(`Sending notification '${message.method}'.`, data);
        } else {
          logLSPMessage("send-notification", message);
        }
      }
      function traceSendingResponse(message, method, startTime) {
        if (trace === Trace2.Off || !tracer) {
          return;
        }
        if (traceFormat === TraceFormat2.Text) {
          let data = void 0;
          if (trace === Trace2.Verbose || trace === Trace2.Compact) {
            if (message.error && message.error.data) {
              data = `Error data: ${stringifyTrace(message.error.data)}`;
            } else {
              if (message.result) {
                data = `Result: ${stringifyTrace(message.result)}`;
              } else if (message.error === void 0) {
                data = "No result returned.";
              }
            }
          }
          const error = message.error ? ` Request failed: ${message.error.message} (${message.error.code}).` : "";
          tracer.log(`Sending response '${method} - (${message.id})'. Processing request took ${Date.now() - startTime}ms.${error}`, data);
        } else {
          logLSPMessage("send-response", message);
        }
      }
      function traceReceivedRequest(message) {
        if (trace === Trace2.Off || !tracer) {
          return;
        }
        if (traceFormat === TraceFormat2.Text) {
          let data = void 0;
          if ((trace === Trace2.Verbose || trace === Trace2.Compact) && message.params) {
            data = `Params: ${stringifyTrace(message.params)}`;
          }
          tracer.log(`Received request '${message.method} - (${message.id})'.`, data);
        } else {
          logLSPMessage("receive-request", message);
        }
      }
      function traceReceivedNotification(message) {
        if (trace === Trace2.Off || !tracer || message.method === LogTraceNotification.type.method) {
          return;
        }
        if (traceFormat === TraceFormat2.Text) {
          let data = void 0;
          if (trace === Trace2.Verbose || trace === Trace2.Compact) {
            if (message.params) {
              data = `Params: ${stringifyTrace(message.params)}`;
            } else {
              data = "No parameters provided.";
            }
          }
          tracer.log(`Received notification '${message.method}'.`, data);
        } else {
          logLSPMessage("receive-notification", message);
        }
      }
      function traceReceivedResponse(message, responsePromise) {
        if (trace === Trace2.Off || !tracer) {
          return;
        }
        if (traceFormat === TraceFormat2.Text) {
          let data = void 0;
          if (trace === Trace2.Verbose || trace === Trace2.Compact) {
            if (message.error && message.error.data) {
              data = `Error data: ${stringifyTrace(message.error.data)}`;
            } else {
              if (message.result) {
                data = `Result: ${stringifyTrace(message.result)}`;
              } else if (message.error === void 0) {
                data = "No result returned.";
              }
            }
          }
          if (responsePromise) {
            const error = message.error ? ` Request failed: ${message.error.message} (${message.error.code}).` : "";
            tracer.log(`Received response '${responsePromise.method} - (${message.id})' in ${Date.now() - responsePromise.timerStart}ms.${error}`, data);
          } else {
            tracer.log(`Received response ${message.id} without active response promise.`, data);
          }
        } else {
          logLSPMessage("receive-response", message);
        }
      }
      function logLSPMessage(type, message) {
        if (!tracer || trace === Trace2.Off) {
          return;
        }
        const lspMessage = {
          isLSPMessage: true,
          type,
          message,
          timestamp: Date.now()
        };
        tracer.log(lspMessage);
      }
      function throwIfClosedOrDisposed() {
        if (isClosed()) {
          throw new ConnectionError(ConnectionErrors.Closed, "Connection is closed.");
        }
        if (isDisposed()) {
          throw new ConnectionError(ConnectionErrors.Disposed, "Connection is disposed.");
        }
      }
      function throwIfListening() {
        if (isListening()) {
          throw new ConnectionError(ConnectionErrors.AlreadyListening, "Connection is already listening");
        }
      }
      function throwIfNotListening() {
        if (!isListening()) {
          throw new Error("Call listen() first.");
        }
      }
      function undefinedToNull(param) {
        if (param === void 0) {
          return null;
        } else {
          return param;
        }
      }
      function nullToUndefined(param) {
        if (param === null) {
          return void 0;
        } else {
          return param;
        }
      }
      function isNamedParam(param) {
        return param !== void 0 && param !== null && !Array.isArray(param) && typeof param === "object";
      }
      function computeSingleParam(parameterStructures, param) {
        switch (parameterStructures) {
          case messages_1.ParameterStructures.auto:
            if (isNamedParam(param)) {
              return nullToUndefined(param);
            } else {
              return [undefinedToNull(param)];
            }
          case messages_1.ParameterStructures.byName:
            if (!isNamedParam(param)) {
              throw new Error(`Received parameters by name but param is not an object literal.`);
            }
            return nullToUndefined(param);
          case messages_1.ParameterStructures.byPosition:
            return [undefinedToNull(param)];
          default:
            throw new Error(`Unknown parameter structure ${parameterStructures.toString()}`);
        }
      }
      function computeMessageParams(type, params) {
        let result;
        const numberOfParams = type.numberOfParams;
        switch (numberOfParams) {
          case 0:
            result = void 0;
            break;
          case 1:
            result = computeSingleParam(type.parameterStructures, params[0]);
            break;
          default:
            result = [];
            for (let i = 0; i < params.length && i < numberOfParams; i++) {
              result.push(undefinedToNull(params[i]));
            }
            if (params.length < numberOfParams) {
              for (let i = params.length; i < numberOfParams; i++) {
                result.push(null);
              }
            }
            break;
        }
        return result;
      }
      const connection = {
        sendNotification: (type, ...args) => {
          throwIfClosedOrDisposed();
          let method;
          let messageParams;
          if (Is.string(type)) {
            method = type;
            const first = args[0];
            let paramStart = 0;
            let parameterStructures = messages_1.ParameterStructures.auto;
            if (messages_1.ParameterStructures.is(first)) {
              paramStart = 1;
              parameterStructures = first;
            }
            const paramEnd = args.length;
            const numberOfParams = paramEnd - paramStart;
            switch (numberOfParams) {
              case 0:
                messageParams = void 0;
                break;
              case 1:
                messageParams = computeSingleParam(parameterStructures, args[paramStart]);
                break;
              default:
                if (parameterStructures === messages_1.ParameterStructures.byName) {
                  throw new Error(`Received ${numberOfParams} parameters for 'by Name' notification parameter structure.`);
                }
                messageParams = args.slice(paramStart, paramEnd).map((value) => undefinedToNull(value));
                break;
            }
          } else {
            const params = args;
            method = type.method;
            messageParams = computeMessageParams(type, params);
          }
          const notificationMessage = {
            jsonrpc: version,
            method,
            params: messageParams
          };
          traceSendingNotification(notificationMessage);
          return messageWriter.write(notificationMessage).catch((error) => {
            logger.error(`Sending notification failed.`);
            throw error;
          });
        },
        onNotification: (type, handler) => {
          throwIfClosedOrDisposed();
          let method;
          if (Is.func(type)) {
            starNotificationHandler = type;
          } else if (handler) {
            if (Is.string(type)) {
              method = type;
              notificationHandlers.set(type, { type: void 0, handler });
            } else {
              method = type.method;
              notificationHandlers.set(type.method, { type, handler });
            }
          }
          return {
            dispose: () => {
              if (method !== void 0) {
                if (notificationHandlers.get(method)?.handler === handler) {
                  notificationHandlers.delete(method);
                }
              } else if (starNotificationHandler === type) {
                starNotificationHandler = void 0;
              }
            }
          };
        },
        onProgress: (_type, token, handler) => {
          if (progressHandlers.has(token)) {
            throw new Error(`Progress handler for token ${token} already registered`);
          }
          progressHandlers.set(token, handler);
          return {
            dispose: () => {
              if (progressHandlers.get(token) === handler) {
                progressHandlers.delete(token);
              }
            }
          };
        },
        sendProgress: (_type, token, value) => {
          return connection.sendNotification(ProgressNotification.type, { token, value });
        },
        onUnhandledProgress: unhandledProgressEmitter.event,
        sendRequest: (type, ...args) => {
          throwIfClosedOrDisposed();
          throwIfNotListening();
          function sendCancellation(connection2, id2) {
            const p = cancellationStrategy.sender.sendCancellation(connection2, id2);
            if (p === void 0) {
              logger.log(`Received no promise from cancellation strategy when cancelling id ${id2}`);
            } else {
              p.catch(() => {
                logger.log(`Sending cancellation messages for id ${id2} failed.`);
              });
            }
          }
          let method;
          let messageParams;
          let token = void 0;
          if (Is.string(type)) {
            method = type;
            const first = args[0];
            const last = args[args.length - 1];
            let paramStart = 0;
            let parameterStructures = messages_1.ParameterStructures.auto;
            if (messages_1.ParameterStructures.is(first)) {
              paramStart = 1;
              parameterStructures = first;
            }
            let paramEnd = args.length;
            if (cancellation_1.CancellationToken.is(last)) {
              paramEnd = paramEnd - 1;
              token = last;
            }
            const numberOfParams = paramEnd - paramStart;
            switch (numberOfParams) {
              case 0:
                messageParams = void 0;
                break;
              case 1:
                messageParams = computeSingleParam(parameterStructures, args[paramStart]);
                break;
              default:
                if (parameterStructures === messages_1.ParameterStructures.byName) {
                  throw new Error(`Received ${numberOfParams} parameters for 'by Name' request parameter structure.`);
                }
                messageParams = args.slice(paramStart, paramEnd).map((value) => undefinedToNull(value));
                break;
            }
          } else {
            const params = args;
            method = type.method;
            messageParams = computeMessageParams(type, params);
            const numberOfParams = type.numberOfParams;
            token = cancellation_1.CancellationToken.is(params[numberOfParams]) ? params[numberOfParams] : void 0;
          }
          const id = sequenceNumber++;
          let disposable;
          let tokenWasCancelled = false;
          if (token !== void 0) {
            if (token.isCancellationRequested) {
              tokenWasCancelled = true;
            } else {
              disposable = token.onCancellationRequested(() => {
                sendCancellation(connection, id);
              });
            }
          }
          const requestMessage = {
            jsonrpc: version,
            id,
            method,
            params: messageParams
          };
          traceSendingRequest(requestMessage);
          if (typeof cancellationStrategy.sender.enableCancellation === "function") {
            cancellationStrategy.sender.enableCancellation(requestMessage);
          }
          return new Promise(async (resolve6, reject) => {
            const resolveWithCleanup = (r) => {
              resolve6(r);
              cancellationStrategy.sender.cleanup(id);
              disposable?.dispose();
            };
            const rejectWithCleanup = (r) => {
              reject(r);
              cancellationStrategy.sender.cleanup(id);
              disposable?.dispose();
            };
            const responsePromise = { method, timerStart: Date.now(), resolve: resolveWithCleanup, reject: rejectWithCleanup };
            try {
              responsePromises.set(id, responsePromise);
              await messageWriter.write(requestMessage);
              if (tokenWasCancelled) {
                sendCancellation(connection, id);
              }
            } catch (error) {
              responsePromises.delete(id);
              responsePromise.reject(new messages_1.ResponseError(messages_1.ErrorCodes.MessageWriteError, error.message ? error.message : "Unknown reason"));
              logger.error(`Sending request failed.`);
            }
          });
        },
        onRequest: (type, handler) => {
          throwIfClosedOrDisposed();
          let method = null;
          if (StarRequestHandler.is(type)) {
            method = void 0;
            starRequestHandler = type;
          } else if (Is.string(type)) {
            method = null;
            if (handler !== void 0) {
              method = type;
              requestHandlers.set(type, { handler, type: void 0 });
            }
          } else {
            if (handler !== void 0) {
              method = type.method;
              requestHandlers.set(type.method, { type, handler });
            }
          }
          return {
            dispose: () => {
              if (method === null) {
                return;
              }
              if (method !== void 0) {
                if (requestHandlers.get(method)?.handler === handler) {
                  requestHandlers.delete(method);
                }
              } else if (starRequestHandler === type) {
                starRequestHandler = void 0;
              }
            }
          };
        },
        hasPendingResponse: () => {
          return responsePromises.size > 0;
        },
        trace: async (_value, _tracer, sendNotificationOrTraceOptions) => {
          let _sendNotification = false;
          let _traceFormat = TraceFormat2.Text;
          if (sendNotificationOrTraceOptions !== void 0) {
            if (Is.boolean(sendNotificationOrTraceOptions)) {
              _sendNotification = sendNotificationOrTraceOptions;
            } else {
              _sendNotification = sendNotificationOrTraceOptions.sendNotification || false;
              _traceFormat = sendNotificationOrTraceOptions.traceFormat || TraceFormat2.Text;
            }
          }
          trace = _value;
          traceFormat = _traceFormat;
          if (trace === Trace2.Off) {
            tracer = void 0;
          } else {
            tracer = _tracer;
          }
          if (_sendNotification && !isClosed() && !isDisposed()) {
            await connection.sendNotification(SetTraceNotification.type, { value: Trace2.toString(_value) });
          }
        },
        onError: errorEmitter.event,
        onClose: closeEmitter.event,
        onUnhandledNotification: unhandledNotificationEmitter.event,
        onDispose: disposeEmitter.event,
        end: () => {
          messageWriter.end();
        },
        dispose: () => {
          if (isDisposed()) {
            return;
          }
          state2 = ConnectionState.Disposed;
          disposeEmitter.fire(void 0);
          const error = new messages_1.ResponseError(messages_1.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
          for (const promise of responsePromises.values()) {
            promise.reject(error);
          }
          responsePromises = /* @__PURE__ */ new Map();
          requestTokens = /* @__PURE__ */ new Map();
          knownCanceledRequests = /* @__PURE__ */ new Set();
          messageQueue = new linkedMap_1.LinkedMap();
          if (Is.func(messageWriter.dispose)) {
            messageWriter.dispose();
          }
          if (Is.func(messageReader.dispose)) {
            messageReader.dispose();
          }
        },
        listen: () => {
          throwIfClosedOrDisposed();
          throwIfListening();
          state2 = ConnectionState.Listening;
          messageReader.listen(callback);
        },
        inspect: () => {
          (0, ral_1.default)().console.log("inspect");
        }
      };
      connection.onNotification(LogTraceNotification.type, (params) => {
        if (trace === Trace2.Off || !tracer) {
          return;
        }
        const verbose = trace === Trace2.Verbose || trace === Trace2.Compact;
        tracer.log(params.message, verbose ? params.verbose : void 0);
      });
      connection.onNotification(ProgressNotification.type, async (params) => {
        const handler = progressHandlers.get(params.token);
        if (handler) {
          await handler(params.value);
        } else {
          unhandledProgressEmitter.fire(params);
        }
      });
      return connection;
    }
  }
});

// node_modules/vscode-jsonrpc/lib/common/api.js
var require_api = __commonJS({
  "node_modules/vscode-jsonrpc/lib/common/api.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ProgressType = exports.ProgressToken = exports.createMessageConnection = exports.NullLogger = exports.ConnectionOptions = exports.ConnectionStrategy = exports.AbstractMessageBuffer = exports.WriteableStreamMessageWriter = exports.AbstractMessageWriter = exports.MessageWriter = exports.ReadableStreamMessageReader = exports.AbstractMessageReader = exports.MessageReader = exports.SharedArrayReceiverStrategy = exports.SharedArraySenderStrategy = exports.CancellationToken = exports.CancellationTokenSource = exports.Emitter = exports.Event = exports.Disposable = exports.LRUCache = exports.Touch = exports.LinkedMap = exports.ParameterStructures = exports.NotificationType9 = exports.NotificationType8 = exports.NotificationType7 = exports.NotificationType6 = exports.NotificationType5 = exports.NotificationType4 = exports.NotificationType3 = exports.NotificationType2 = exports.NotificationType1 = exports.NotificationType0 = exports.NotificationType = exports.ErrorCodes = exports.ResponseError = exports.RequestType9 = exports.RequestType8 = exports.RequestType7 = exports.RequestType6 = exports.RequestType5 = exports.RequestType4 = exports.RequestType3 = exports.RequestType2 = exports.RequestType1 = exports.RequestType0 = exports.RequestType = exports.Message = exports.RAL = void 0;
    exports.MessageStrategy = exports.CancellationStrategy = exports.CancellationSenderStrategy = exports.RequestCancellationReceiverStrategy = exports.IdCancellationReceiverStrategy = exports.CancellationReceiverStrategy = exports.ConnectionError = exports.ConnectionErrors = exports.LogTraceNotification = exports.SetTraceNotification = exports.TraceFormat = exports.TraceValues = exports.TraceValue = exports.Trace = void 0;
    var messages_1 = require_messages();
    Object.defineProperty(exports, "Message", { enumerable: true, get: function() {
      return messages_1.Message;
    } });
    Object.defineProperty(exports, "RequestType", { enumerable: true, get: function() {
      return messages_1.RequestType;
    } });
    Object.defineProperty(exports, "RequestType0", { enumerable: true, get: function() {
      return messages_1.RequestType0;
    } });
    Object.defineProperty(exports, "RequestType1", { enumerable: true, get: function() {
      return messages_1.RequestType1;
    } });
    Object.defineProperty(exports, "RequestType2", { enumerable: true, get: function() {
      return messages_1.RequestType2;
    } });
    Object.defineProperty(exports, "RequestType3", { enumerable: true, get: function() {
      return messages_1.RequestType3;
    } });
    Object.defineProperty(exports, "RequestType4", { enumerable: true, get: function() {
      return messages_1.RequestType4;
    } });
    Object.defineProperty(exports, "RequestType5", { enumerable: true, get: function() {
      return messages_1.RequestType5;
    } });
    Object.defineProperty(exports, "RequestType6", { enumerable: true, get: function() {
      return messages_1.RequestType6;
    } });
    Object.defineProperty(exports, "RequestType7", { enumerable: true, get: function() {
      return messages_1.RequestType7;
    } });
    Object.defineProperty(exports, "RequestType8", { enumerable: true, get: function() {
      return messages_1.RequestType8;
    } });
    Object.defineProperty(exports, "RequestType9", { enumerable: true, get: function() {
      return messages_1.RequestType9;
    } });
    Object.defineProperty(exports, "ResponseError", { enumerable: true, get: function() {
      return messages_1.ResponseError;
    } });
    Object.defineProperty(exports, "ErrorCodes", { enumerable: true, get: function() {
      return messages_1.ErrorCodes;
    } });
    Object.defineProperty(exports, "NotificationType", { enumerable: true, get: function() {
      return messages_1.NotificationType;
    } });
    Object.defineProperty(exports, "NotificationType0", { enumerable: true, get: function() {
      return messages_1.NotificationType0;
    } });
    Object.defineProperty(exports, "NotificationType1", { enumerable: true, get: function() {
      return messages_1.NotificationType1;
    } });
    Object.defineProperty(exports, "NotificationType2", { enumerable: true, get: function() {
      return messages_1.NotificationType2;
    } });
    Object.defineProperty(exports, "NotificationType3", { enumerable: true, get: function() {
      return messages_1.NotificationType3;
    } });
    Object.defineProperty(exports, "NotificationType4", { enumerable: true, get: function() {
      return messages_1.NotificationType4;
    } });
    Object.defineProperty(exports, "NotificationType5", { enumerable: true, get: function() {
      return messages_1.NotificationType5;
    } });
    Object.defineProperty(exports, "NotificationType6", { enumerable: true, get: function() {
      return messages_1.NotificationType6;
    } });
    Object.defineProperty(exports, "NotificationType7", { enumerable: true, get: function() {
      return messages_1.NotificationType7;
    } });
    Object.defineProperty(exports, "NotificationType8", { enumerable: true, get: function() {
      return messages_1.NotificationType8;
    } });
    Object.defineProperty(exports, "NotificationType9", { enumerable: true, get: function() {
      return messages_1.NotificationType9;
    } });
    Object.defineProperty(exports, "ParameterStructures", { enumerable: true, get: function() {
      return messages_1.ParameterStructures;
    } });
    var linkedMap_1 = require_linkedMap();
    Object.defineProperty(exports, "LinkedMap", { enumerable: true, get: function() {
      return linkedMap_1.LinkedMap;
    } });
    Object.defineProperty(exports, "LRUCache", { enumerable: true, get: function() {
      return linkedMap_1.LRUCache;
    } });
    Object.defineProperty(exports, "Touch", { enumerable: true, get: function() {
      return linkedMap_1.Touch;
    } });
    var disposable_1 = require_disposable();
    Object.defineProperty(exports, "Disposable", { enumerable: true, get: function() {
      return disposable_1.Disposable;
    } });
    var events_1 = require_events();
    Object.defineProperty(exports, "Event", { enumerable: true, get: function() {
      return events_1.Event;
    } });
    Object.defineProperty(exports, "Emitter", { enumerable: true, get: function() {
      return events_1.Emitter;
    } });
    var cancellation_1 = require_cancellation();
    Object.defineProperty(exports, "CancellationTokenSource", { enumerable: true, get: function() {
      return cancellation_1.CancellationTokenSource;
    } });
    Object.defineProperty(exports, "CancellationToken", { enumerable: true, get: function() {
      return cancellation_1.CancellationToken;
    } });
    var sharedArrayCancellation_1 = require_sharedArrayCancellation();
    Object.defineProperty(exports, "SharedArraySenderStrategy", { enumerable: true, get: function() {
      return sharedArrayCancellation_1.SharedArraySenderStrategy;
    } });
    Object.defineProperty(exports, "SharedArrayReceiverStrategy", { enumerable: true, get: function() {
      return sharedArrayCancellation_1.SharedArrayReceiverStrategy;
    } });
    var messageReader_1 = require_messageReader();
    Object.defineProperty(exports, "MessageReader", { enumerable: true, get: function() {
      return messageReader_1.MessageReader;
    } });
    Object.defineProperty(exports, "AbstractMessageReader", { enumerable: true, get: function() {
      return messageReader_1.AbstractMessageReader;
    } });
    Object.defineProperty(exports, "ReadableStreamMessageReader", { enumerable: true, get: function() {
      return messageReader_1.ReadableStreamMessageReader;
    } });
    var messageWriter_1 = require_messageWriter();
    Object.defineProperty(exports, "MessageWriter", { enumerable: true, get: function() {
      return messageWriter_1.MessageWriter;
    } });
    Object.defineProperty(exports, "AbstractMessageWriter", { enumerable: true, get: function() {
      return messageWriter_1.AbstractMessageWriter;
    } });
    Object.defineProperty(exports, "WriteableStreamMessageWriter", { enumerable: true, get: function() {
      return messageWriter_1.WriteableStreamMessageWriter;
    } });
    var messageBuffer_1 = require_messageBuffer();
    Object.defineProperty(exports, "AbstractMessageBuffer", { enumerable: true, get: function() {
      return messageBuffer_1.AbstractMessageBuffer;
    } });
    var connection_1 = require_connection();
    Object.defineProperty(exports, "ConnectionStrategy", { enumerable: true, get: function() {
      return connection_1.ConnectionStrategy;
    } });
    Object.defineProperty(exports, "ConnectionOptions", { enumerable: true, get: function() {
      return connection_1.ConnectionOptions;
    } });
    Object.defineProperty(exports, "NullLogger", { enumerable: true, get: function() {
      return connection_1.NullLogger;
    } });
    Object.defineProperty(exports, "createMessageConnection", { enumerable: true, get: function() {
      return connection_1.createMessageConnection;
    } });
    Object.defineProperty(exports, "ProgressToken", { enumerable: true, get: function() {
      return connection_1.ProgressToken;
    } });
    Object.defineProperty(exports, "ProgressType", { enumerable: true, get: function() {
      return connection_1.ProgressType;
    } });
    Object.defineProperty(exports, "Trace", { enumerable: true, get: function() {
      return connection_1.Trace;
    } });
    Object.defineProperty(exports, "TraceValue", { enumerable: true, get: function() {
      return connection_1.TraceValue;
    } });
    Object.defineProperty(exports, "TraceFormat", { enumerable: true, get: function() {
      return connection_1.TraceFormat;
    } });
    Object.defineProperty(exports, "SetTraceNotification", { enumerable: true, get: function() {
      return connection_1.SetTraceNotification;
    } });
    Object.defineProperty(exports, "LogTraceNotification", { enumerable: true, get: function() {
      return connection_1.LogTraceNotification;
    } });
    Object.defineProperty(exports, "ConnectionErrors", { enumerable: true, get: function() {
      return connection_1.ConnectionErrors;
    } });
    Object.defineProperty(exports, "ConnectionError", { enumerable: true, get: function() {
      return connection_1.ConnectionError;
    } });
    Object.defineProperty(exports, "CancellationReceiverStrategy", { enumerable: true, get: function() {
      return connection_1.CancellationReceiverStrategy;
    } });
    Object.defineProperty(exports, "IdCancellationReceiverStrategy", { enumerable: true, get: function() {
      return connection_1.IdCancellationReceiverStrategy;
    } });
    Object.defineProperty(exports, "RequestCancellationReceiverStrategy", { enumerable: true, get: function() {
      return connection_1.RequestCancellationReceiverStrategy;
    } });
    Object.defineProperty(exports, "CancellationSenderStrategy", { enumerable: true, get: function() {
      return connection_1.CancellationSenderStrategy;
    } });
    Object.defineProperty(exports, "CancellationStrategy", { enumerable: true, get: function() {
      return connection_1.CancellationStrategy;
    } });
    Object.defineProperty(exports, "MessageStrategy", { enumerable: true, get: function() {
      return connection_1.MessageStrategy;
    } });
    Object.defineProperty(exports, "TraceValues", { enumerable: true, get: function() {
      return connection_1.TraceValues;
    } });
    var ral_1 = __importDefault(require_ral());
    exports.RAL = ral_1.default;
  }
});

// node_modules/vscode-jsonrpc/lib/node/ril.js
var require_ril = __commonJS({
  "node_modules/vscode-jsonrpc/lib/node/ril.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = __require("util");
    var crypto_1 = __require("crypto");
    var api_1 = require_api();
    var MessageBuffer = class _MessageBuffer extends api_1.AbstractMessageBuffer {
      static emptyBuffer = Buffer.allocUnsafe(0);
      constructor(encoding = "utf-8") {
        super(encoding);
      }
      emptyBuffer() {
        return _MessageBuffer.emptyBuffer;
      }
      fromString(value, encoding) {
        return Buffer.from(value, encoding);
      }
      toString(value, encoding) {
        if (value instanceof Buffer) {
          return value.toString(encoding);
        } else {
          return new util_1.TextDecoder(encoding).decode(value);
        }
      }
      asNative(buffer, length) {
        if (length === void 0) {
          return buffer instanceof Buffer ? buffer : Buffer.from(buffer);
        } else {
          return buffer instanceof Buffer ? buffer.slice(0, length) : Buffer.from(buffer.subarray(0, length));
        }
      }
      allocNative(length) {
        return Buffer.allocUnsafe(length);
      }
    };
    var ReadableStreamWrapper = class {
      stream;
      constructor(stream) {
        this.stream = stream;
      }
      onClose(listener) {
        this.stream.on("close", listener);
        return api_1.Disposable.create(() => this.stream.off("close", listener));
      }
      onError(listener) {
        this.stream.on("error", listener);
        return api_1.Disposable.create(() => this.stream.off("error", listener));
      }
      onEnd(listener) {
        this.stream.on("end", listener);
        return api_1.Disposable.create(() => this.stream.off("end", listener));
      }
      onData(listener) {
        this.stream.on("data", listener);
        return api_1.Disposable.create(() => this.stream.off("data", listener));
      }
    };
    var WritableStreamWrapper = class {
      stream;
      constructor(stream) {
        this.stream = stream;
      }
      onClose(listener) {
        this.stream.on("close", listener);
        return api_1.Disposable.create(() => this.stream.off("close", listener));
      }
      onError(listener) {
        this.stream.on("error", listener);
        return api_1.Disposable.create(() => this.stream.off("error", listener));
      }
      onEnd(listener) {
        this.stream.on("end", listener);
        return api_1.Disposable.create(() => this.stream.off("end", listener));
      }
      write(data, encoding) {
        return new Promise((resolve6, reject) => {
          const callback = (error) => {
            if (error === void 0 || error === null) {
              resolve6();
            } else {
              reject(error);
            }
          };
          if (typeof data === "string") {
            this.stream.write(data, encoding, callback);
          } else {
            this.stream.write(data, callback);
          }
        });
      }
      end() {
        this.stream.end();
      }
    };
    var _ril = Object.freeze({
      crypto: Object.freeze({
        randomUUID: () => (0, crypto_1.randomUUID)()
      }),
      messageBuffer: Object.freeze({
        create: (encoding) => new MessageBuffer(encoding)
      }),
      applicationJson: Object.freeze({
        encoder: Object.freeze({
          name: "application/json",
          encode: (msg, options) => {
            try {
              return Promise.resolve(Buffer.from(JSON.stringify(msg, void 0, 0), options.charset));
            } catch (err) {
              return Promise.reject(err);
            }
          }
        }),
        decoder: Object.freeze({
          name: "application/json",
          decode: (buffer, options) => {
            try {
              if (buffer instanceof Buffer) {
                return Promise.resolve(JSON.parse(buffer.toString(options.charset)));
              } else {
                return Promise.resolve(JSON.parse(new util_1.TextDecoder(options.charset).decode(buffer)));
              }
            } catch (err) {
              return Promise.reject(err);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: (stream) => new ReadableStreamWrapper(stream),
        asWritableStream: (stream) => new WritableStreamWrapper(stream)
      }),
      console,
      timer: Object.freeze({
        setTimeout(callback, ms, ...args) {
          const handle = setTimeout(callback, ms, ...args);
          return { dispose: () => clearTimeout(handle) };
        },
        setImmediate(callback, ...args) {
          const handle = setImmediate(callback, ...args);
          return { dispose: () => clearImmediate(handle) };
        },
        setInterval(callback, ms, ...args) {
          const handle = setInterval(callback, ms, ...args);
          return { dispose: () => clearInterval(handle) };
        }
      })
    });
    function RIL() {
      return _ril;
    }
    (function(RIL2) {
      function install() {
        api_1.RAL.install(_ril);
      }
      RIL2.install = install;
    })(RIL || (RIL = {}));
    exports.default = RIL;
  }
});

// node_modules/vscode-jsonrpc/lib/node/main.js
var require_main = __commonJS({
  "node_modules/vscode-jsonrpc/lib/node/main.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.StreamMessageWriter = exports.StreamMessageReader = exports.SocketMessageWriter = exports.SocketMessageReader = exports.PortMessageWriter = exports.PortMessageReader = exports.IPCMessageWriter = exports.IPCMessageReader = void 0;
    exports.generateRandomPipeName = generateRandomPipeName;
    exports.createClientPipeTransport = createClientPipeTransport;
    exports.createServerPipeTransport = createServerPipeTransport;
    exports.createClientSocketTransport = createClientSocketTransport;
    exports.createServerSocketTransport = createServerSocketTransport;
    exports.createMessageConnection = createMessageConnection2;
    var ril_1 = __importDefault(require_ril());
    ril_1.default.install();
    var path8 = __importStar(__require("path"));
    var os2 = __importStar(__require("os"));
    var fs7 = __importStar(__require("fs"));
    var crypto_1 = __require("crypto");
    var net_1 = __require("net");
    var api_1 = require_api();
    __exportStar(require_api(), exports);
    var IPCMessageReader = class extends api_1.AbstractMessageReader {
      process;
      constructor(process2) {
        super();
        this.process = process2;
        const eventEmitter = this.process;
        eventEmitter.on("error", (error) => this.fireError(error));
        eventEmitter.on("close", () => this.fireClose());
      }
      listen(callback) {
        this.process.on("message", callback);
        return api_1.Disposable.create(() => this.process.off("message", callback));
      }
    };
    exports.IPCMessageReader = IPCMessageReader;
    var IPCMessageWriter = class extends api_1.AbstractMessageWriter {
      process;
      errorCount;
      constructor(process2) {
        super();
        this.process = process2;
        this.errorCount = 0;
        const eventEmitter = this.process;
        eventEmitter.on("error", (error) => this.fireError(error));
        eventEmitter.on("close", () => this.fireClose());
      }
      write(msg) {
        try {
          if (typeof this.process.send === "function") {
            this.process.send(msg, void 0, void 0, (error) => {
              if (error) {
                this.errorCount++;
                this.handleError(error, msg);
              } else {
                this.errorCount = 0;
              }
            });
          }
          return Promise.resolve();
        } catch (error) {
          this.handleError(error, msg);
          return Promise.reject(error);
        }
      }
      handleError(error, msg) {
        this.errorCount++;
        this.fireError(error, msg, this.errorCount);
      }
      end() {
      }
    };
    exports.IPCMessageWriter = IPCMessageWriter;
    var PortMessageReader = class extends api_1.AbstractMessageReader {
      onData;
      constructor(port) {
        super();
        this.onData = new api_1.Emitter();
        port.on("close", () => this.fireClose());
        port.on("error", (error) => this.fireError(error));
        port.on("message", (message) => {
          this.onData.fire(message);
        });
      }
      listen(callback) {
        return this.onData.event(callback);
      }
    };
    exports.PortMessageReader = PortMessageReader;
    var PortMessageWriter = class extends api_1.AbstractMessageWriter {
      port;
      errorCount;
      constructor(port) {
        super();
        this.port = port;
        this.errorCount = 0;
        port.on("close", () => this.fireClose());
        port.on("error", (error) => this.fireError(error));
      }
      write(msg) {
        try {
          this.port.postMessage(msg);
          return Promise.resolve();
        } catch (error) {
          this.handleError(error, msg);
          return Promise.reject(error);
        }
      }
      handleError(error, msg) {
        this.errorCount++;
        this.fireError(error, msg, this.errorCount);
      }
      end() {
      }
    };
    exports.PortMessageWriter = PortMessageWriter;
    var SocketMessageReader = class extends api_1.ReadableStreamMessageReader {
      constructor(socket, encoding = "utf-8") {
        super((0, ril_1.default)().stream.asReadableStream(socket), encoding);
      }
    };
    exports.SocketMessageReader = SocketMessageReader;
    var SocketMessageWriter = class extends api_1.WriteableStreamMessageWriter {
      socket;
      constructor(socket, options) {
        super((0, ril_1.default)().stream.asWritableStream(socket), options);
        this.socket = socket;
      }
      dispose() {
        super.dispose();
        this.socket.destroy();
      }
    };
    exports.SocketMessageWriter = SocketMessageWriter;
    var StreamMessageReader2 = class extends api_1.ReadableStreamMessageReader {
      constructor(readable, encoding) {
        super((0, ril_1.default)().stream.asReadableStream(readable), encoding);
      }
    };
    exports.StreamMessageReader = StreamMessageReader2;
    var StreamMessageWriter2 = class extends api_1.WriteableStreamMessageWriter {
      constructor(writable, options) {
        super((0, ril_1.default)().stream.asWritableStream(writable), options);
      }
    };
    exports.StreamMessageWriter = StreamMessageWriter2;
    var XDG_RUNTIME_DIR = process.env["XDG_RUNTIME_DIR"];
    var safeIpcPathLengths = /* @__PURE__ */ new Map([
      ["linux", 107],
      ["darwin", 102]
    ]);
    function generateRandomPipeName() {
      if (process.platform === "win32") {
        return `\\\\.\\pipe\\lsp-${(0, crypto_1.randomBytes)(16).toString("hex")}-sock`;
      }
      let randomLength = 32;
      const fixedLength = "/lsp-.sock".length;
      const tmpDir = fs7.realpathSync(XDG_RUNTIME_DIR ?? os2.tmpdir());
      const limit = safeIpcPathLengths.get(process.platform);
      if (limit !== void 0) {
        randomLength = Math.min(limit - tmpDir.length - fixedLength, randomLength);
      }
      if (randomLength < 16) {
        throw new Error(`Unable to generate a random pipe name with ${randomLength} characters.`);
      }
      const randomSuffix = (0, crypto_1.randomBytes)(Math.floor(randomLength / 2)).toString("hex");
      return path8.join(tmpDir, `lsp-${randomSuffix}.sock`);
    }
    function createClientPipeTransport(pipeName, encoding = "utf-8") {
      let connectResolve;
      const connected = new Promise((resolve6, _reject) => {
        connectResolve = resolve6;
      });
      return new Promise((resolve6, reject) => {
        const server = (0, net_1.createServer)((socket) => {
          server.close();
          connectResolve([
            new SocketMessageReader(socket, encoding),
            new SocketMessageWriter(socket, encoding)
          ]);
        });
        server.on("error", reject);
        server.listen(pipeName, () => {
          server.removeListener("error", reject);
          resolve6({
            onConnected: () => {
              return connected;
            },
            close: () => {
              server.close();
            }
          });
        });
      });
    }
    function createServerPipeTransport(pipeName, encoding = "utf-8") {
      const socket = (0, net_1.createConnection)(pipeName);
      return [
        new SocketMessageReader(socket, encoding),
        new SocketMessageWriter(socket, encoding)
      ];
    }
    function createClientSocketTransport(port, encoding = "utf-8") {
      let connectResolve;
      const connected = new Promise((resolve6, _reject) => {
        connectResolve = resolve6;
      });
      return new Promise((resolve6, reject) => {
        const server = (0, net_1.createServer)((socket) => {
          server.close();
          connectResolve([
            new SocketMessageReader(socket, encoding),
            new SocketMessageWriter(socket, encoding)
          ]);
        });
        server.on("error", reject);
        server.listen(port, "127.0.0.1", () => {
          server.removeListener("error", reject);
          const address = server.address();
          if (address === null || typeof address === "string") {
            reject(new Error(`Unexpected server address: ${address}`));
            return;
          }
          const boundPort = address.port;
          resolve6({
            port: () => boundPort,
            onConnected: () => {
              return connected;
            },
            close: () => {
              server.close();
            }
          });
        });
      });
    }
    function createServerSocketTransport(port, encoding = "utf-8") {
      const socket = (0, net_1.createConnection)(port, "127.0.0.1");
      return [
        new SocketMessageReader(socket, encoding),
        new SocketMessageWriter(socket, encoding)
      ];
    }
    function isReadableStream(value) {
      const candidate = value;
      return candidate.read !== void 0 && candidate.addListener !== void 0;
    }
    function isWritableStream(value) {
      const candidate = value;
      return candidate.write !== void 0 && candidate.addListener !== void 0;
    }
    function createMessageConnection2(input, output, logger, options) {
      if (!logger) {
        logger = api_1.NullLogger;
      }
      const reader = isReadableStream(input) ? new StreamMessageReader2(input) : input;
      const writer2 = isWritableStream(output) ? new StreamMessageWriter2(output) : output;
      if (api_1.ConnectionStrategy.is(options)) {
        options = { connectionStrategy: options };
      }
      return (0, api_1.createMessageConnection)(reader, writer2, logger, options);
    }
  }
});

// dist/clients/lsp/client.js
import { spawn as nodeSpawn } from "node:child_process";
import { EventEmitter } from "node:events";
import { access, lstat, stat } from "node:fs/promises";
import * as os from "node:os";
import { basename as basename2, dirname as dirname3, isAbsolute, join as join4 } from "node:path";

// dist/clients/deps/vscode-jsonrpc.js
var import_node = __toESM(require_main(), 1);

// dist/clients/lsp/workspace-diagnostics-session.js
var _sessionStartedAt = Date.now();
function resetWorkspaceDiagnosticsCacheSession(startedAt = Date.now()) {
  _sessionStartedAt = startedAt;
  _fileCreations.clear();
  _allFilesChangedAt = 0;
}
function workspaceDiagnosticsCacheSessionStart() {
  return _sessionStartedAt;
}
var MAX_FILE_CREATIONS = 1024;
var _fileCreations = new BoundedFifoMap(MAX_FILE_CREATIONS);
var _allFilesChangedAt = 0;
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

// dist/clients/lsp-mutation.js
import * as path4 from "node:path";

// dist/clients/mutation-bridge.js
import * as nodeFs from "node:fs";

// dist/clients/fix-run-restore.js
import * as fs from "node:fs";

// dist/clients/file-mutation-queue.js
var loadHostSdk;
var hostQueue;
var hostSessionManager;
function unavailable(reason) {
  recordDegradationOnce({
    kind: "host-file-mutation-queue-unavailable",
    subject: "withFileMutationQueue",
    reason
  });
  return void 0;
}
function resolved(sdk) {
  if (typeof sdk.withFileMutationQueue !== "function")
    return unavailable("the host SDK exports no withFileMutationQueue");
  const hostCopy = hostSessionManager === void 0 || typeof sdk.SessionManager !== "function" ? void 0 : hostSessionManager instanceof sdk.SessionManager;
  if (hostCopy === false) {
    unavailable("the host SDK import loaded a second copy of the package (the host's session manager is not its SessionManager), so its queue does not order pi's own edits");
  } else {
    logExtension({
      subsystem: "file-mutation-queue",
      level: "debug",
      message: "resolved the host's withFileMutationQueue",
      metadata: { hostCopy: hostCopy ? "verified" : "unverified" }
    });
  }
  return sdk.withFileMutationQueue;
}
function resolveHostQueue(loader) {
  hostQueue ??= loader().then(resolved, (failure) => unavailable(failure instanceof Error ? failure.message : String(failure)));
  return hostQueue;
}
function withHostFileMutationQueue(filePath, fn) {
  const loader = loadHostSdk;
  if (!loader)
    return fn();
  return resolveHostQueue(loader).then((queue) => queue ? realpathOrResolveAsync(filePath).then((key) => queue(key, fn)) : fn());
}
async function withHostFileMutationQueues(filePaths, fn) {
  const keys = await Promise.all(filePaths.map((filePath) => realpathOrResolveAsync(filePath)));
  return [...new Set(keys)].sort(compareOrdinal).reduceRight((inner, key) => () => withHostFileMutationQueue(key, inner), fn)();
}

// dist/clients/fix-run-restore.js
var FIX_RUN_MAX_FILE_BYTES = 1024 * 1024;
var FIX_RUN_HASH_BYTE_BUDGET = 64 * 1024 * 1024;
var REGISTRY_FAMILY = "fix-run-restore";
var REGISTRY_VERSION = 2;
function registry() {
  return getProcessSingleton(REGISTRY_FAMILY, REGISTRY_VERSION, () => ({
    active: /* @__PURE__ */ new Set(),
    pendingCalls: /* @__PURE__ */ new Map()
  }));
}
function callsOn(run, key, exceptId) {
  const calls = [];
  for (const [id, call] of run.calls)
    if (id !== exceptId && call.key === key)
      calls.push(call);
  return calls;
}
function coversContradiction(captured, own, text) {
  for (const edit of captured) {
    const added = normalizeToLF(edit.newText);
    const removed = normalizeToLF(edit.oldText ?? "");
    if (added.length > 0 && !text.includes(added) && !own.some((stated) => normalizeToLF(stated.oldText ?? "").includes(added)))
      return false;
    if (removed.length > 0 && !added.includes(removed) && text.includes(removed) && !own.some((stated) => normalizeToLF(stated.newText).includes(removed)))
      return false;
  }
  return true;
}
function covers(stated, own, disk, text) {
  if (!own || verdictFor(disk, own) !== "verified")
    return false;
  if (own.content !== void 0)
    return true;
  if (stated.content !== void 0)
    return false;
  return coversContradiction(stated.edits ?? [], own.edits ?? [], text);
}
function accountedByOwnCall(run, key, stated, disk, exceptId) {
  if (!stated)
    return false;
  const text = normalizeToLF(disk.toString("utf8"));
  for (const call of callsOn(run, key, exceptId))
    if (covers(stated, call.expected, disk, text))
      return true;
  return false;
}
function captureVerdict(run, key, bytes, expected) {
  const verdict = verdictFor(bytes, expected);
  return verdict === "overwritten" && accountedByOwnCall(run, key, expected, bytes) ? "accounted" : verdict;
}
function keepsNewerCapture(stated, verdict, bytes, old) {
  if (verdict !== "overwritten")
    return false;
  if (old?.verdict !== "verified" || !old.bytes.equals(bytes))
    return false;
  const own = old.expected;
  if (!stated || !own || own.content !== void 0 || stated.content !== void 0)
    return false;
  return coversContradiction(stated.edits ?? [], own.edits ?? [], normalizeToLF(bytes.toString("utf8")));
}
function noteAgentMutation(filePath, expected) {
  const { active } = registry();
  if (active.size === 0)
    return;
  let key;
  for (const run of active) {
    key ??= normalizeMapKey(filePath);
    const file = run.files.get(key);
    if (!file)
      continue;
    try {
      const bytes = fs.readFileSync(file.filePath);
      if (hashContentBytes(bytes) === file.hash) {
        delete file.capture;
        continue;
      }
      const old = file.capture;
      const verdict = captureVerdict(run, key, bytes, expected);
      if (old && (old.verdict === "overwritten" || !old.bytes.equals(bytes) && (old.verdict === "unverifiable" || old.displaced)))
        file.superseded = file.superseded === "overwritten" || old.verdict === "overwritten" ? "overwritten" : "unverifiable";
      if (!keepsNewerCapture(expected, verdict, bytes, old))
        file.capture = { bytes, verdict, expected };
    } catch {
      delete file.capture;
    }
  }
}
function verdictFor(bytes, expected) {
  if (!expected)
    return "unverifiable";
  const text = normalizeToLF(bytes.toString("utf8"));
  if (expected.content !== void 0)
    return text === normalizeToLF(expected.content) ? "verified" : "overwritten";
  const edits = expected.edits ?? [];
  let checkable = 0;
  for (const edit of edits) {
    const added = normalizeToLF(edit.newText);
    const removed = normalizeToLF(edit.oldText ?? "");
    let checked = false;
    if (added.length > 0) {
      checked = true;
      if (!text.includes(added))
        return "overwritten";
    }
    if (removed.length > 0 && !added.includes(removed)) {
      checked = true;
      if (text.includes(removed))
        return "overwritten";
    }
    if (checked)
      checkable += 1;
  }
  return edits.length > 0 && checkable === edits.length ? "verified" : "unverifiable";
}
function expectationFromToolInput(input, kind) {
  const args = input;
  if (kind === "write")
    return typeof args?.content === "string" ? { content: args.content } : void 0;
  const raw = Array.isArray(args?.edits) ? args.edits : [args];
  const edits = raw.flatMap((edit) => {
    const pair = edit;
    if (typeof pair?.newText !== "string")
      return [];
    return [
      {
        newText: pair.newText,
        ...typeof pair.oldText === "string" && { oldText: pair.oldText }
      }
    ];
  });
  return edits.length > 0 ? { edits } : void 0;
}

// dist/clients/observed-mutation.js
import * as path2 from "node:path";

// dist/clients/partial-edit-apply.js
import { createHash } from "node:crypto";
var MAX_APPLIED_RECORDS_PER_FILE = 8;
var MAX_APPLIED_RECORD_FILES = 64;
function editPairDigest(oldText, newText) {
  return createHash("sha256").update(JSON.stringify([oldText, newText ?? ""]), "utf8").digest("hex");
}
var PartialApplyRecordStore = class {
  // Bounded on the PathKeyedMap itself (#2442): the file axis used to
  // hand-roll `keys().next().value` here, which also evicted an unrelated
  // file when a path ALREADY in the map was re-recorded at capacity.
  files = new PathKeyedMap(normalizeMapKey, MAX_APPLIED_RECORD_FILES);
  find(filePath, oldText, newText) {
    if (!oldText)
      return void 0;
    const pairDigest = editPairDigest(oldText, newText);
    const records = this.files.get(filePath) ?? [];
    return records.find((r) => r.pairDigest === pairDigest);
  }
  record(filePath, oldText, newText, contentHash) {
    if (!oldText)
      return;
    const pairDigest = editPairDigest(oldText, newText);
    const records = this.files.get(filePath) ?? [];
    const existing = records.findIndex((r) => r.pairDigest === pairDigest);
    if (existing >= 0)
      records.splice(existing, 1);
    const entry = {
      pairDigest,
      contentHash: contentHash ?? hashFile(filePath),
      appliedAtMs: Date.now()
    };
    if (records.length >= MAX_APPLIED_RECORDS_PER_FILE)
      records.shift();
    records.push(entry);
    this.files.set(filePath, records);
  }
  /**
   * Stamps the post-afterWrite file hash onto an existing record so a later
   * identical retry against the formatter-rewritten file is still recognized as
   * already-applied (#2402). No-op when the pair was never recorded.
   */
  noteAfterWriteHash(filePath, oldText, newText, afterWriteContentHash) {
    if (!oldText)
      return;
    const pairDigest = editPairDigest(oldText, newText);
    const record = this.files.get(filePath)?.find((r) => r.pairDigest === pairDigest);
    if (record)
      record.afterWriteContentHash = afterWriteContentHash;
  }
  clear() {
    this.files.clear();
  }
  get fileCount() {
    return this.files.size;
  }
};
function hashFile(filePath) {
  try {
    return hashFileBytes(filePath);
  } catch {
    return void 0;
  }
}

// dist/clients/read-guard.js
import { constants as bufferConstants } from "node:buffer";
import * as fs3 from "node:fs";

// dist/clients/file-time.js
import * as fs2 from "node:fs";
import * as path from "node:path";
var globalState = {
  reads: /* @__PURE__ */ new Map()
};
var FileTime = class {
  sessionID;
  constructor(sessionID) {
    this.sessionID = sessionID;
  }
  /**
   * Record a file read with current stats
   * Call this after ANY file modification (including formatting)
   */
  read(filePath) {
    const absolutePath = path.resolve(filePath);
    const stamp = createStamp(absolutePath);
    let sessionReads = globalState.reads.get(this.sessionID);
    if (!sessionReads) {
      sessionReads = /* @__PURE__ */ new Map();
      globalState.reads.set(this.sessionID, sessionReads);
    }
    sessionReads.set(absolutePath, stamp);
    return stamp;
  }
  /**
   * Get last recorded stamp for a file
   */
  get(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    return sessionReads?.get(absolutePath);
  }
  /**
   * Assert file hasn't changed since last read
   * Throws error if file modified externally - forces agent to re-read
   */
  assert(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    const recorded = sessionReads?.get(absolutePath);
    if (!recorded) {
      throw new FileTimeError(`You must read file ${absolutePath} before modifying it. Use the read tool first.`, absolutePath, "not-read");
    }
    const current = createStamp(absolutePath);
    const changed = current.mtime !== recorded.mtime || current.ctime !== recorded.ctime || current.size !== recorded.size;
    if (changed) {
      throw new FileTimeError(`File ${absolutePath} has been modified since it was last read.
Last modification: ${new Date(current.mtime ?? Date.now()).toISOString()}
Last read: ${recorded.readAt.toISOString()}

Please read the file again before modifying it.`, absolutePath, "modified");
    }
  }
  /**
   * Check if file has changed (non-throwing version of assert)
   */
  hasChanged(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    const recorded = sessionReads?.get(absolutePath);
    if (!recorded)
      return true;
    const current = createStamp(absolutePath);
    return current.mtime !== recorded.mtime || current.ctime !== recorded.ctime || current.size !== recorded.size;
  }
  /**
   * Clear all tracked files for this session
   */
  clear() {
    globalState.reads.delete(this.sessionID);
  }
  /**
   * Clear specific file tracking
   */
  clearFile(filePath) {
    const absolutePath = path.resolve(filePath);
    const sessionReads = globalState.reads.get(this.sessionID);
    sessionReads?.delete(absolutePath);
  }
};
var FileTimeError = class extends Error {
  filePath;
  reason;
  constructor(message, filePath, reason) {
    super(message);
    this.name = "FileTimeError";
    this.filePath = filePath;
    this.reason = reason;
  }
};
function createStamp(filePath) {
  try {
    const stats = fs2.statSync(filePath);
    return {
      readAt: /* @__PURE__ */ new Date(),
      mtime: stats.mtime.getTime(),
      ctime: stats.ctime.getTime(),
      size: stats.size
    };
  } catch {
    return {
      readAt: /* @__PURE__ */ new Date(),
      mtime: void 0,
      ctime: void 0,
      size: void 0
    };
  }
}
function createFileTime(sessionID) {
  return new FileTime(sessionID);
}
function clearAllSessions() {
  globalState.reads.clear();
}

// dist/clients/read-guard.js
var READ_GUARD_STATE_VERSION = 2;
var DEFAULT_CONFIG = {
  enabled: true,
  mode: "block",
  contextLines: 3,
  exemptions: [
    { pattern: "*.md", mode: "warn" },
    { pattern: "*.txt", mode: "allow" },
    { pattern: "*.log", mode: "allow" }
  ]
};
var READ_HASH_MAX_LINES = positiveIntEnv("PI_LENS_READ_GUARD_HASH_MAX_LINES", 3e3);
var READ_BINDING_MAX_BYTES = 4 * 1024 * 1024;
var ABSENT_SIZE = -1;
function observeAuthoredBytes(filePath, knownHash, authoredRanges) {
  try {
    const stat2 = fs3.statSync(filePath);
    const hash = knownHash !== void 0 ? knownHash : stat2.size <= READ_BINDING_MAX_BYTES ? hashFileBytes(filePath) : void 0;
    return {
      size: stat2.size,
      mtimeMs: stat2.mtimeMs,
      ctimeMs: stat2.ctimeMs,
      ...hash !== void 0 && { hash },
      ...authoredRanges !== void 0 && { authoredRanges },
      ...authoredRanges !== void 0 && {
        authoredLineCount: splitLines(fs3.readFileSync(filePath, "utf-8")).length
      }
    };
  } catch {
    return { size: ABSENT_SIZE, mtimeMs: 0, ctimeMs: 0 };
  }
}
function composeAuthoredRanges(previous, next, nextLineCount) {
  const ranges = previous.authoredLineCount !== void 0 && nextLineCount === previous.authoredLineCount ? [...previous.authoredRanges ?? [], ...next] : next;
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of sorted) {
    const last = merged.at(-1);
    if (last && start <= last[1] + 1)
      last[1] = Math.max(last[1], end);
    else
      merged.push([start, end]);
  }
  return merged;
}
function authoredRangeCovers(authored, touchedLines, editRanges) {
  if (authored.authoredRanges === void 0)
    return true;
  const requested = requestedEditRanges(touchedLines, editRanges);
  return requested !== void 0 && requested.every(([start, end]) => authored.authoredRanges.some(([authoredStart, authoredEnd]) => start >= authoredStart && end <= authoredEnd));
}
function requestedEditRanges(touchedLines, editRanges) {
  if (editRanges !== void 0 && editRanges.length > 0)
    return editRanges;
  return touchedLines ? [touchedLines] : void 0;
}
function isValidAuthoredRanges(value) {
  return Array.isArray(value) && value.every((range) => Array.isArray(range) && range.length === 2 && Number.isFinite(range[0]) && Number.isFinite(range[1]));
}
function authoredBytesIntact(filePath, authored) {
  let stat2;
  try {
    stat2 = fs3.statSync(filePath);
  } catch {
    return authored.size === ABSENT_SIZE;
  }
  if (stat2.size === authored.size && stat2.mtimeMs === authored.mtimeMs && stat2.ctimeMs === authored.ctimeMs)
    return true;
  if (authored.hash === void 0 || stat2.size !== authored.size)
    return false;
  try {
    if (hashFileBytes(filePath) !== authored.hash)
      return false;
  } catch {
    return false;
  }
  authored.mtimeMs = stat2.mtimeMs;
  authored.ctimeMs = stat2.ctimeMs;
  return true;
}
var READ_GUARD_MAX_FILES = 256;
var READ_GUARD_MAX_RECORDS_PER_FILE = 128;
var NO_TRIM = {
  evictedCount: 0,
  evictedCreditCount: 0,
  evictedGenuineCount: 0
};
function enforceRecordCapForFile(records) {
  if (records.length <= READ_GUARD_MAX_RECORDS_PER_FILE)
    return NO_TRIM;
  const excess = records.length - READ_GUARD_MAX_RECORDS_PER_FILE;
  const evicted = /* @__PURE__ */ new Set();
  let evictedCreditCount = 0;
  for (let i = 0; i < records.length && evicted.size < excess; i++) {
    if (records[i].searchCredit !== void 0) {
      evicted.add(i);
      evictedCreditCount++;
    }
  }
  for (let i = 0; i < records.length && evicted.size < excess; i++) {
    evicted.add(i);
  }
  const kept = records.filter((_, i) => !evicted.has(i));
  records.length = 0;
  for (const record of kept)
    records.push(record);
  return {
    evictedCount: excess,
    evictedCreditCount,
    evictedGenuineCount: excess - evictedCreditCount
  };
}
var READ_GUARD_MAX_EDITS_PER_FILE = 256;
var READ_GUARD_MAX_UNCONSUMED_FILES = 4096;
var READ_GUARD_MAX_AUTHORED_FILES = READ_GUARD_MAX_UNCONSUMED_FILES;
var READ_GUARD_MAX_CHECKED_CALLS = 16;
var READ_GUARD_MAX_CHECKED_PATHS_PER_CALL = 128;
var READ_GUARD_IDLE_EVICT_MS_DEFAULT = 30 * 6e4;
function captureReadContentBinding(filePath, offset, limit) {
  try {
    if (fs3.statSync(filePath).size > READ_BINDING_MAX_BYTES)
      return void 0;
    const content = fs3.readFileSync(filePath, "utf-8");
    const lines = splitLinesThrough(content, READ_HASH_MAX_LINES + 1);
    if (lines.length <= READ_HASH_MAX_LINES) {
      return {
        hash: hashContentBytes(Buffer.from(content, "utf8")),
        fullFile: true,
        offset: 1,
        limit: lines.length
      };
    }
    const scopedOffset = Math.max(1, offset);
    const scopedLimit = Math.min(Math.max(0, limit), READ_HASH_MAX_LINES);
    if (scopedLimit === 0)
      return void 0;
    const rangeLines = splitLinesThrough(content, scopedOffset - 1 + scopedLimit);
    const scopedContent = rangeLines.slice(scopedOffset - 1, scopedOffset - 1 + scopedLimit).join("\n");
    return {
      hash: hashContentBytes(Buffer.from(scopedContent, "utf8")),
      fullFile: false,
      offset: scopedOffset,
      limit: scopedLimit
    };
  } catch {
    return void 0;
  }
}
function _currentContentMatchesBindingForTests(filePath, binding) {
  try {
    const content = fs3.readFileSync(filePath, "utf-8");
    const boundContent = binding.fullFile ? content : splitLines(content).slice(binding.offset - 1, binding.offset - 1 + binding.limit).join("\n");
    return hashContentBytes(Buffer.from(boundContent, "utf8")) === binding.hash;
  } catch {
    return false;
  }
}
var currentContentMatchesBinding = _currentContentMatchesBindingForTests;
var RELOCATION_WINDOW_MIN = positiveIntEnv("PI_LENS_READ_GUARD_RELOCATION_WINDOW_MIN", 40);
var RELOCATION_WINDOW_PER_EDIT = nonNegativeIntEnv("PI_LENS_READ_GUARD_RELOCATION_WINDOW_PER_EDIT", 20);
var RELOCATION_WINDOW_MAX = Math.max(RELOCATION_WINDOW_MIN, positiveIntEnv("PI_LENS_READ_GUARD_RELOCATION_WINDOW_MAX", 400));
function splitLines(text) {
  return normalizeToLF(text).split("\n");
}
function readLinesOrNone(filePath) {
  try {
    return splitLines(fs3.readFileSync(filePath, "utf-8"));
  } catch {
    return [];
  }
}
function splitLinesThrough(text, maxLines) {
  if (maxLines <= 0)
    return [];
  const folded = normalizeToLF(text);
  const lines = [];
  let start = 0;
  while (lines.length < maxLines) {
    const newline = folded.indexOf("\n", start);
    if (newline === -1) {
      lines.push(folded.slice(start));
      break;
    }
    lines.push(folded.slice(start, newline));
    start = newline + 1;
    if (start === folded.length && lines.length < maxLines) {
      lines.push("");
      break;
    }
  }
  return lines;
}
function lineContentHash(line) {
  const normalized = line.replace(/\s+/g, "");
  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    hash = Math.imul(hash ^ normalized.charCodeAt(i), 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}
function readRangeCoversLine(read, lineNo) {
  return lineNo >= read.effectiveOffset && lineNo <= read.effectiveOffset + read.effectiveLimit - 1;
}
function newestViewOfLine(reads, lineNo) {
  for (let i = reads.length - 1; i >= 0; i -= 1) {
    if (reads[i].provisional !== true && readRangeCoversLine(reads[i], lineNo)) {
      return reads[i];
    }
  }
  return void 0;
}
function hashLines(lines, firstLine) {
  const hashes = {};
  lines.forEach((line, i) => {
    hashes[firstLine + i] = lineContentHash(line);
  });
  return lines.length > 0 ? hashes : void 0;
}
var SCAN_CHUNK_BYTES = 64 * 1024;
var LF_BYTE = 10;
var CR_BYTE = 13;
var SCAN_MAX_BYTES = bufferConstants.MAX_STRING_LENGTH;
function hashedWindow(offset, limit) {
  if (limit <= 0 || limit > READ_HASH_MAX_LINES)
    return void 0;
  const first = Math.max(1, offset);
  const last = offset + limit - 1;
  return last < first ? void 0 : [first, last];
}
function scanFileLines(filePath, ranges, opts) {
  const windows = ranges.flatMap((r) => {
    const window = hashedWindow(r.offset, Math.min(r.limit, READ_HASH_MAX_LINES));
    return window ? [window] : [];
  }).sort((a, b) => a[0] - b[0]);
  let cursor = 0;
  const wanted = (lineNo) => {
    let window = windows[cursor];
    while (window && window[1] < lineNo) {
      cursor += 1;
      window = windows[cursor];
    }
    return window !== void 0 && window[0] <= lineNo;
  };
  const lastWanted = windows.reduce((max, [, last]) => Math.max(max, last), 0);
  const done = (lineNo) => !opts.count && lineNo > lastWanted;
  const lines = /* @__PURE__ */ new Map();
  let fd;
  try {
    fd = fs3.openSync(filePath, "r");
    const size = fs3.fstatSync(fd).size;
    if (size > SCAN_MAX_BYTES)
      return overByteGate(filePath, size);
    const byteBudget = size > 0 ? size : SCAN_MAX_BYTES + 1;
    const chunk = Buffer.allocUnsafe(Math.min(SCAN_CHUNK_BYTES, byteBudget));
    let consumed = 0;
    let lineNo = 1;
    let keep = wanted(lineNo);
    let parts = [];
    let crEndedChunk = false;
    const keepLine = () => lines.set(lineNo, Buffer.concat(parts).toString("utf8"));
    while (consumed < byteBudget && !done(lineNo)) {
      const n = fs3.readSync(fd, chunk, 0, Math.min(chunk.length, byteBudget - consumed), null);
      if (n === 0)
        break;
      consumed += n;
      if (consumed > SCAN_MAX_BYTES)
        return overByteGate(filePath, consumed);
      const filled = chunk.subarray(0, n);
      let start = crEndedChunk && filled[0] === LF_BYTE ? 1 : 0;
      crEndedChunk = false;
      let lastBreak = -1;
      let lf = filled.indexOf(LF_BYTE, start);
      let cr = filled.indexOf(CR_BYTE, start);
      let runStart = -1;
      let runLine = 0;
      const flushRun = (end) => {
        if (runStart < 0)
          return;
        normalizeToLF(chunk.toString("utf8", runStart, end)).split("\n").forEach((text, i) => lines.set(runLine + i, text));
        runStart = -1;
      };
      while (!done(lineNo)) {
        if (lf !== -1 && lf < start)
          lf = filled.indexOf(LF_BYTE, start);
        if (cr !== -1 && cr < start)
          cr = filled.indexOf(CR_BYTE, start);
        const crFirst = cr !== -1 && (lf === -1 || cr < lf);
        const newline = crFirst ? cr : lf;
        if (newline === -1) {
          if (keep)
            parts.push(Buffer.from(chunk.subarray(start, n)));
          break;
        }
        const width = crFirst && lf === cr + 1 ? 2 : 1;
        if (crFirst && cr === n - 1)
          crEndedChunk = true;
        if (!keep)
          flushRun(lastBreak);
        else if (parts.length > 0) {
          parts.push(chunk.subarray(start, newline));
          keepLine();
          parts = [];
        } else if (runStart < 0) {
          runStart = start;
          runLine = lineNo;
        }
        lineNo += 1;
        keep = wanted(lineNo);
        lastBreak = newline;
        start = newline + width;
      }
      flushRun(lastBreak);
    }
    if (keep && !done(lineNo))
      keepLine();
    return {
      totalLines: opts.count ? lineNo : void 0,
      hashes(offset, limit) {
        const window = hashedWindow(offset, limit);
        if (!window)
          return void 0;
        const shown = [];
        for (let n = window[0]; n <= window[1] && lines.has(n); n += 1)
          shown.push(lines.get(n));
        return hashLines(shown, window[0]);
      }
    };
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0)
      fs3.closeSync(fd);
  }
}
function overByteGate(filePath, bytes) {
  recordDegradationOnce({
    kind: "read-guard-scan-byte-gate",
    subject: filePath,
    reason: `${bytes} bytes is over the ${SCAN_MAX_BYTES}-byte read-accounting gate: one line counted, no line hashes`
  });
  return void 0;
}
function deliveredLineEvidence(text, offset) {
  const lines = splitLines(text);
  return {
    lineCount: lines.length,
    lineHashes: lines.length <= READ_HASH_MAX_LINES ? hashLines(lines, offset) : void 0
  };
}
var SNAPSHOT_LINE_SAMPLE = 20;
function hashedLinesOf(reads) {
  const lines = /* @__PURE__ */ new Set();
  for (const read of reads) {
    for (const key of Object.keys(read.lineHashes ?? {})) {
      lines.add(Number(key));
    }
  }
  return [...lines].sort((a, b) => a - b);
}
var ReadGuard = class {
  config;
  reads = /* @__PURE__ */ new Map();
  edits = /* @__PURE__ */ new Map();
  fileLastUsed = /* @__PURE__ */ new Map();
  fileIdleTimers = /* @__PURE__ */ new Map();
  /** Reads remain behavior-gating until the corresponding edit is published. */
  consumedReadFiles = /* @__PURE__ */ new Set();
  fileTime;
  exemptions = /* @__PURE__ */ new Set();
  // One-time exemptions via /lens-allow-edit
  pendingCreations = /* @__PURE__ */ new Map();
  // Files that recordWritten() has fired on this session: the only evidence
  // of session authorship, independent of filesystem mtime granularity or
  // clock skew (NFS, FAT32, etc.) and of other writers' mtimes (#3520).
  // Each holds the content identity of the bytes the conversation last
  // wrote; authorship ends (`retired`) when the disk's bytes differ (#4131).
  writtenThisSession = /* @__PURE__ */ new Map();
  // #4187 R4-1: the paths each in-flight call's own `tool_call` pre-write
  // check ran on, keyed by the call id (`noteCheckedPaths`). A write that
  // carries no bytes of its own may re-baseline an authorship ONLY for a path
  // in its own call's set, because the set a tool NAMES at `tool_call` can be
  // narrower than the set it WRITES: a rename's importers, an ast-grep folder
  // or its project default, a server-initiated `workspace/applyEdit` that has
  // no call at all. Bounded by READ_GUARD_MAX_CHECKED_CALLS (the cap lives in
  // the map's own `set`, #4570); session state, so it dies with the guard
  // every session start replaces, and a branch move clears it with the
  // authorship it licenses.
  checkedPathsByCall = new BoundedFifoMap(READ_GUARD_MAX_CHECKED_CALLS);
  // Files whose write record idle-expired (#3520): `evictFile` drops the
  // authorship with the rest of the file's state, and a later zero-read edit
  // must say so instead of "you have not read" (false for a file the agent
  // wrote). Insertion order is eviction order; a branch move clears it with
  // the authorship it describes. Session-scoped like the guard: `/new` and
  // `/fork` build a fresh one, and a `/reload` does not carry it.
  expiredWrites = new BoundedSet(READ_GUARD_MAX_FILES);
  // Existence-independent index for hasKnownPath/forgetPath (#1668 review
  // F1). `this.key()` (normalizeFilePath) branches on whether `filePath`
  // currently exists on disk, on EVERY platform since #3098 — an existing
  // file resolves to its path identity (`realpathSync.native` on both, #4689
  // on POSIX), a missing one to its nearest existing ancestor's identity
  // plus a lowercased tail on win32 and the caller's own tail on POSIX.
  // recordRead/recordWritten always key while the file is still on disk
  // (real casing); hasKnownPath/forgetPath are queried AFTER an external
  // delete already landed, when the path no longer exists — recomputing
  // `this.key()` at that point returns a DIFFERENT string for any
  // mixed-case basename (win32 `MyModule.ts` → `mymodule.ts`; POSIX
  // `Components/x.ts` held against an on-disk `components/`), so a lookup
  // against `reads`/`writtenThisSession` silently misses. This index maps
  // a purely syntactic key (`normalizeEphemeralMapKey` — slash-fold +
  // lowercase, no filesystem access, so it never depends on current disk
  // state) to the REAL key `reads`/`writtenThisSession` used at record
  // time, so a post-delete lookup finds the same entry regardless of what
  // happened to the file since. Pruned inside `evictFile` so it never
  // outlives the record it points at.
  //
  // ONLY hasKnownPath/forgetPath route through this index, because only they
  // need the real key BACK. `noteCreatedFile` (keys while the file is still
  // absent) and `recordWritten` (keys after it exists) straddle the same
  // state change, and used to do it through `this.key()` directly — a
  // spelling whose key moved orphaned the `pendingCreations` entry and the
  // creation read was never injected (#3163, pre-existing on win32 and
  // reachable on POSIX since #3098). They now key `pendingCreations` by the
  // same existence-independent `normalizeEphemeralMapKey` spelling this index
  // is keyed by; no index is needed there, since the real key is derived by
  // `recordWritten` itself at the moment it is used.
  knownPathIndex = /* @__PURE__ */ new Map();
  /** Running per-file record-cap trim totals for this session (#1913 F1). */
  trimAccumulators = /* @__PURE__ */ new Map();
  sessionId;
  /**
   * The scope whose branch epoch this guard reads (#3611). Every
   * `retainBranch` moves it (#3521). A deferred writer captures the epoch
   * before it awaits, and `recordWritten` refuses the write when a `/tree`
   * moved the conversation in between (catalog shape 22). A guard built
   * outside a coordinator owns a scope of its own.
   */
  scope;
  constructor(sessionId, config = {}, scope = beginScope({ role: "primary" })) {
    this.scope = scope;
    this.sessionId = sessionId;
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.fileTime = createFileTime(sessionId);
  }
  /**
   * Canonical Map key for a file path. Read sources arrive with mixed
   * separators/casing — the Read tool gives OS-native backslashes on Windows,
   * while LSP-expanded and search-tool reads arrive slash-normalized from URIs.
   * Keying the reads/edits/exemptions maps on the raw path made a read recorded
   * under one form invisible to an edit checked under another, producing a false
   * `zero_read` block despite the file having been read. `normalizeFilePath`
   * folds separators and Windows casing to one key and, for an absolute path,
   * answers its path identity (#4689), so a read through a link credits an
   * edit of its target and the reverse. Every map access in this class MUST
   * key through here, the tool_call license included: before #4689 the
   * license had its own realpath key (`licenseKey`) while the read credit kept
   * the spelling, so one class held two identities for one file.
   */
  key(filePath) {
    return normalizeFilePath(filePath);
  }
  idleEvictMs() {
    return positiveIntEnv("PI_LENS_READ_GUARD_IDLE_EVICT_MS", READ_GUARD_IDLE_EVICT_MS_DEFAULT, MAX_TIMER_DELAY_MS);
  }
  clearFileTimer(filePath) {
    const timer = this.fileIdleTimers.get(filePath);
    if (timer)
      clearTimeout(timer);
    this.fileIdleTimers.delete(filePath);
  }
  /**
   * #1918: `enforceRecordCapForFile` (the per-file record cap) is the only
   * `read-guard.ts` eviction path #1913 gave a bounded record. This whole-file
   * evictor has four call sites — `enforceFileCap`'s consumed-file cap, its
   * unconsumed-file cap, `touchFile`'s idle timer, and `forgetPath`'s
   * external-delete cleanup — and none of them left any trace. A live
   * regression in any of the four (e.g. a cap set too low) dropped a file's
   * read/edit history with nothing in `~/.pi-lens/read-guard.log` to show it
   * happened.
   *
   * Follows #1913's aggregate-after-first pattern for the three PRESSURE
   * reasons (cap exhaustion, external delete): `incrementDegradationCount`
   * keeps the exact per-file eviction tally (and its own power-of-two
   * milestone rows in latency.log) while the read-guard.log line fires only
   * on the rising edge, so a file evicted repeatedly across a session can't
   * flood the log.
   *
   * `idle-timeout` is deliberately excluded from the ledger tally and, for a
   * file that carried no write record, from the log line (#1918 review F2):
   * idle eviction is designed housekeeping, not a fault signal — N is
   * unbounded (every distinct file path touched that session is its own
   * ledger subject). Recording it here would grow the ledger's tally map
   * without bound and spam `pilens_health` in every healthy session, unlike
   * the other three reasons, which are rare by construction (only real
   * pressure or an explicit delete reaches them). The one exception is a
   * dropped write record (#3520): it changes the next edit's verdict, so
   * {@link noteExpiredWrite} logs it once per file, outside the ledger.
   */
  evictFile(filePath, reason) {
    this.clearFileTimer(filePath);
    this.reads.delete(filePath);
    this.edits.delete(filePath);
    this.fileLastUsed.delete(filePath);
    this.consumedReadFiles.delete(filePath);
    const droppedAuthorship = this.writtenThisSession.delete(filePath);
    for (const [syntacticKey, stored] of this.knownPathIndex) {
      if (stored === filePath)
        this.knownPathIndex.delete(syntacticKey);
    }
    if (reason === "idle-timeout") {
      if (droppedAuthorship)
        this.noteExpiredWrite(filePath);
      return;
    }
    const isRisingEdge = incrementDegradationCount({
      kind: "read-guard-file-evicted",
      subject: filePath,
      reason: `evicted (${reason})`
    });
    if (isRisingEdge) {
      logReadGuardEvent({
        event: "read_file_evicted",
        sessionId: this.sessionId,
        filePath,
        metadata: { reason }
      });
    }
  }
  /**
   * #3520: remember that an idle eviction dropped this file's write record,
   * and log it once per file (the set is the once-only gate). The set holds
   * at most `READ_GUARD_MAX_FILES` files, oldest dropped first.
   */
  noteExpiredWrite(filePath, reason = "idle-timeout") {
    if (this.expiredWrites.has(filePath))
      return;
    this.expiredWrites.add(filePath);
    if (reason === "authorship-cap") {
      const isRisingEdge = incrementDegradationCount({
        kind: "read-guard-authorship-cap",
        subject: this.sessionId,
        reason: "authorship cap evicted a live write record"
      });
      if (isRisingEdge) {
        logReadGuardEvent({
          event: "read_file_evicted",
          sessionId: this.sessionId,
          filePath,
          metadata: { reason, authorshipDropped: true }
        });
      }
      return;
    }
    logReadGuardEvent({
      event: "read_file_evicted",
      sessionId: this.sessionId,
      filePath,
      metadata: { reason, authorshipDropped: true }
    });
  }
  /**
   * #4187 R2-6: hold `writtenThisSession` at READ_GUARD_MAX_AUTHORED_FILES.
   * A retired entry blocks like no entry, so it goes first; a live one is
   * dropped least recently credited first, as an expired write (#3520).
   */
  enforceAuthorshipCap() {
    let excess = this.writtenThisSession.size - READ_GUARD_MAX_AUTHORED_FILES;
    if (excess <= 0)
      return;
    for (const [filePath, authored] of this.writtenThisSession) {
      if (excess <= 0)
        return;
      if (!authored.retired)
        continue;
      this.writtenThisSession.delete(filePath);
      excess -= 1;
    }
    for (const filePath of this.writtenThisSession.keys()) {
      if (excess <= 0)
        return;
      this.writtenThisSession.delete(filePath);
      this.noteExpiredWrite(filePath, "authorship-cap");
      excess -= 1;
    }
  }
  touchFile(filePath) {
    const now = Date.now();
    this.fileLastUsed.set(filePath, now);
    this.clearFileTimer(filePath);
    if (this.reads.has(filePath) && !this.consumedReadFiles.has(filePath))
      return;
    const stamp = now;
    const timer = setTimeout(() => {
      if (this.fileLastUsed.get(filePath) !== stamp)
        return;
      if (this.reads.has(filePath) && !this.consumedReadFiles.has(filePath))
        return;
      this.evictFile(filePath, "idle-timeout");
    }, this.idleEvictMs());
    timer.unref?.();
    this.fileIdleTimers.set(filePath, timer);
  }
  enforceFileCap() {
    while (this.reads.size > READ_GUARD_MAX_FILES) {
      const victim = [...this.reads.keys()].filter((filePath) => this.consumedReadFiles.has(filePath)).sort((a, b) => (this.fileLastUsed.get(a) ?? 0) - (this.fileLastUsed.get(b) ?? 0))[0];
      if (!victim)
        break;
      this.evictFile(victim, "file-cap-consumed");
    }
    while (this.reads.size > READ_GUARD_MAX_UNCONSUMED_FILES) {
      const victim = [...this.reads.keys()].filter((filePath) => !this.consumedReadFiles.has(filePath)).sort((a, b) => (this.fileLastUsed.get(a) ?? 0) - (this.fileLastUsed.get(b) ?? 0))[0];
      if (!victim)
        break;
      this.evictFile(victim, "file-cap-unconsumed");
    }
  }
  // --- Public API ---
  /**
   * Drop every provisional native-read capture still held. The run boundary's
   * backstop (`handleAgentEnd`): a call's capture is released when the call
   * ends ({@link dropProvisionalReadByCall}), and only a run that dies
   * between a read's tool_call and its tool_execution_end leaves one here
   * (#4185 R2-3, round 4). Returns how many it dropped.
   */
  dropProvisionalReads() {
    let dropped = 0;
    for (const [filePath, records] of this.reads) {
      const kept = records.filter((record) => {
        if (!record.provisional)
          return true;
        dropped += 1;
        return false;
      });
      if (kept.length === 0)
        this.reads.delete(filePath);
      else if (kept.length !== records.length)
        this.reads.set(filePath, kept);
    }
    return dropped;
  }
  /**
   * Drop the tool_call capture of the read call `toolCallId` (the record
   * whose `source` is `native-read:<call>:provisional`), whatever path
   * spelling the call's result carries. The delivered record supersedes it
   * ({@link recordRead}); a call that ended in error, failed by the host or
   * blocked by a later extension, releases it at tool_execution_end
   * (`handleToolExecutionEnd`), because alone it satisfied the zero-read
   * check for an oldText edit of lines the agent never saw (#4185 rounds 2
   * to 4; `formal/read-guard` FailedReadLive, BlockedReadLive). Keyed by
   * the call's own identity: a nested call's is unique where its parent's,
   * the transcript identity a record carries, is shared by every read a
   * script makes. Returns whether a capture was found.
   */
  dropProvisionalReadByCall(toolCallId) {
    for (const [filePath, records] of this.reads) {
      const source = `native-read:${toolCallId}:provisional`;
      const index = records.findIndex((record) => record.source === source);
      if (index < 0)
        continue;
      records.splice(index, 1);
      if (records.length === 0)
        this.reads.delete(filePath);
      return true;
    }
    return false;
  }
  /**
   * Record that a file was read.
   * Call this from the tool_call handler after any LSP expansion.
   */
  recordRead(record, opts) {
    const filePath = this.key(record.filePath);
    if (opts?.supersedes)
      this.dropProvisionalReadByCall(opts.supersedes.toolCallId);
    this.knownPathIndex.set(normalizeEphemeralMapKey(record.filePath), filePath);
    const { effectiveOffset: offset, effectiveLimit: limit } = record;
    const storedRecord = {
      ...record,
      filePath,
      lineHashes: record.lineHashes ?? (opts?.captureLineHashes === false || !hashedWindow(offset, limit) ? void 0 : scanFileLines(filePath, [{ offset, limit }], {
        count: false
      })?.hashes(offset, limit))
    };
    const arr = this.reads.get(storedRecord.filePath) ?? [];
    this.consumedReadFiles.delete(storedRecord.filePath);
    arr.push(storedRecord);
    this.reads.set(storedRecord.filePath, arr);
    const rawReadCountForFile = arr.length;
    const { evictedCount: evictedRecordCount, evictedCreditCount, evictedGenuineCount } = enforceRecordCapForFile(arr);
    this.touchFile(storedRecord.filePath);
    this.enforceFileCap();
    logReadGuardEvent({
      event: "read_recorded",
      sessionId: this.sessionId,
      filePath: storedRecord.filePath,
      requestedOffset: storedRecord.requestedOffset,
      requestedLimit: storedRecord.requestedLimit,
      effectiveOffset: storedRecord.effectiveOffset,
      effectiveLimit: storedRecord.effectiveLimit,
      symbol: storedRecord.enclosingSymbol?.name,
      symbolKind: storedRecord.enclosingSymbol?.kind,
      symbolStartLine: storedRecord.enclosingSymbol?.startLine,
      symbolEndLine: storedRecord.enclosingSymbol?.endLine,
      metadata: {
        expandedByLsp: storedRecord.expandedByLsp,
        turnIndex: storedRecord.turnIndex,
        writeIndex: storedRecord.writeIndex,
        readCountForFile: arr.length,
        hashLineCount: Object.keys(storedRecord.lineHashes ?? {}).length,
        ...storedRecord.source !== void 0 && {
          source: storedRecord.source
        },
        ...storedRecord.searchCredit !== void 0 && {
          searchCreditReason: storedRecord.searchCredit.reason,
          searchCreditMarginBefore: storedRecord.searchCredit.marginBefore,
          searchCreditMarginAfter: storedRecord.searchCredit.marginAfter
        },
        ...evictedRecordCount > 0 && {
          evictedRecordCount,
          rawReadCountForFile
        }
      }
    });
    if (evictedRecordCount > 0) {
      const key = storedRecord.filePath;
      const acc = this.trimAccumulators.get(key) ?? {
        totalEvicted: 0,
        evictedCreditCount: 0,
        evictedGenuineCount: 0,
        trimEventCount: 0
      };
      acc.totalEvicted += evictedRecordCount;
      acc.evictedCreditCount += evictedCreditCount;
      acc.evictedGenuineCount += evictedGenuineCount;
      acc.trimEventCount += 1;
      this.trimAccumulators.set(key, acc);
      const isRisingEdge = incrementDegradationCount({
        kind: "read-guard-record-cap-trim",
        subject: key,
        reason: `trim #${acc.trimEventCount}: evicted ${evictedRecordCount} (credit ${evictedCreditCount}, genuine ${evictedGenuineCount})`
      });
      if (isRisingEdge) {
        logReadGuardEvent({
          event: "read_cap_trimmed",
          sessionId: this.sessionId,
          filePath: storedRecord.filePath,
          metadata: {
            trimEventCount: acc.trimEventCount,
            evictedRecordCount: acc.totalEvicted,
            evictedCreditCount: acc.evictedCreditCount,
            evictedGenuineCount: acc.evictedGenuineCount,
            rawReadCountForFile
          }
        });
      }
    }
    if (opts?.stampFileTime !== false)
      this.fileTime.read(storedRecord.filePath);
  }
  /**
   * #4131: end the file's authorship when its bytes are no longer the ones the
   * conversation last wrote. Called by every guard decision that relies on
   * authorship: the zero-read edit check, and the start of a write that
   * carries no bytes of its own (a recognized bash write's tool_call, the
   * agent_end drain), which would otherwise re-baseline over the other
   * writer's bytes. Returns true when it ended the authorship here.
   */
  retireChangedAuthorship(rawFilePath) {
    return this.retireIfChanged(this.key(rawFilePath));
  }
  /**
   * #4187 R4-1: record the paths THIS call's `tool_call` pre-write check ran
   * on, so the call's own bytes-less write may advance exactly those and no
   * other path it changes. The `tool_call` handler calls it beside
   * {@link retireChangedAuthorship}: the licensed set IS the checked set.
   *
   * A call id both sides normalize with `sanitizeCorrelationId`, so a producer
   * passes the host's raw id. No id (a server-initiated `workspace/applyEdit`,
   * a drain) licenses nothing. Both caps fail closed: a path past
   * READ_GUARD_MAX_CHECKED_PATHS_PER_CALL, or one named by a call evicted
   * past READ_GUARD_MAX_CHECKED_CALLS, ends an authorship instead of
   * re-baselining it, which costs a read and never vouches for a byte the
   * conversation did not see.
   */
  noteCheckedPaths(rawToolCallId, rawPaths) {
    const toolCallId = sanitizeCorrelationId(rawToolCallId);
    if (toolCallId === void 0 || rawPaths.length === 0)
      return;
    let checked = this.checkedPathsByCall.get(toolCallId);
    if (!checked) {
      checked = /* @__PURE__ */ new Set();
      this.checkedPathsByCall.set(toolCallId, checked);
    }
    for (const rawPath of rawPaths) {
      if (checked.size >= READ_GUARD_MAX_CHECKED_PATHS_PER_CALL)
        return;
      checked.add(this.key(rawPath));
    }
  }
  /**
   * Consume whether `toolCallId`'s own `tool_call` licensed this path
   * ({@link noteCheckedPaths}). A `(call,path)` license is single-use: a
   * settled call id must not re-baseline a later writer's bytes.
   */
  consumeCheckedAtCall(toolCallId, filePath) {
    const callId = sanitizeCorrelationId(toolCallId);
    if (callId === void 0)
      return false;
    const checked = this.checkedPathsByCall.get(callId);
    const licensedPath = this.key(filePath);
    if (checked?.has(licensedPath) !== true)
      return false;
    checked.delete(licensedPath);
    if (checked.size === 0)
      this.checkedPathsByCall.delete(callId);
    return true;
  }
  /**
   * {@link retireChangedAuthorship} on a key. `writer` names a write that
   * ended it after the fact (a `bridge` write, which no pre-write check
   * guarded), so the record tells the two triggers apart.
   */
  retireIfChanged(filePath, writer2) {
    const authored = this.writtenThisSession.get(filePath);
    if (!authored || authored.retired || authoredBytesIntact(filePath, authored))
      return false;
    authored.retired = true;
    const isRisingEdge = incrementDegradationCount({
      kind: "read-guard-authorship-retired",
      subject: filePath,
      reason: "another writer changed the bytes the conversation wrote; the next edit needs a read"
    });
    if (isRisingEdge)
      logReadGuardEvent({
        event: "authorship_retired",
        sessionId: this.sessionId,
        filePath,
        metadata: {
          authoredSize: authored.size,
          hashed: authored.hash !== void 0,
          ...writer2 !== void 0 && { writer: writer2 },
          ...authored.toolCallId !== void 0 && {
            toolCallId: authored.toolCallId
          }
        }
      });
    return true;
  }
  /**
   * #3525: whether the disk may hold bytes no read or own write accounts
   * for: FileTime moved since its stamp, or there is none. An edit that
   * passes `checkEdit` then did so on other evidence (line hashes, a
   * resolved oldText), and its own write must not re-stamp FileTime.
   */
  fileTimeMoved(filePath) {
    return this.fileTime.hasChanged(this.key(filePath));
  }
  /**
   * #3524: whether another write moved the file after its last FileTime
   * stamp (a native read's tool_call takes one). False when there is no
   * stamp at all: nothing says when the delivered bytes were read.
   */
  diskMovedSinceStamp(filePath) {
    const key = this.key(filePath);
    return this.fileTime.get(key) !== void 0 && this.fileTime.hasChanged(key);
  }
  /**
   * Record a structured symbol read (the `readSymbol` engine capability / its
   * MCP mirror) as a genuine read of that symbol's line range — the
   * read-substitute tie-in for #245. `readSymbol` returns the verbatim body, so
   * an edit within [startLine, endLine] is legitimately covered, exactly like a
   * TS/LSP-expanded read that delivered the whole enclosing symbol. Line hashes
   * for the range are captured by recordRead, so the edit is also
   * snapshot-verified (drift since the symbol read still blocks).
   *
   * Intentionally NOT offered for module *outlines*: an outline shows a symbol's
   * shape (name/signature/range), not its body, so granting edit coverage from
   * it would let the agent edit lines it never saw. Only a body-delivering read
   * (readSymbol / raw Read) records coverage.
   */
  recordSymbolRead(filePath, symbol, turnIndex, writeIndex, toolCallId) {
    const span = Math.max(1, symbol.endLine - symbol.startLine + 1);
    this.recordRead({
      filePath,
      requestedOffset: symbol.startLine,
      requestedLimit: span,
      effectiveOffset: symbol.startLine,
      effectiveLimit: span,
      expandedByLsp: false,
      enclosingSymbol: {
        name: symbol.name,
        kind: symbol.kind,
        startLine: symbol.startLine,
        endLine: symbol.endLine
      },
      turnIndex,
      writeIndex,
      timestamp: Date.now(),
      ...toolCallId !== void 0 && { toolCallId }
    });
  }
  /**
   * Check if an edit should be allowed.
   * Returns verdict with action and optional reason for blocking.
   */
  checkEdit(filePath, touchedLines, editRanges, options) {
    filePath = this.key(filePath);
    if (this.reads.has(filePath) || this.edits.has(filePath))
      this.touchFile(filePath);
    if (this.exemptions.has(filePath)) {
      this.exemptions.delete(filePath);
      const verdict2 = this.allow();
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "manual_exemption"
      });
      return verdict2;
    }
    const exemptionMode = this.getExemptionMode(filePath);
    if (exemptionMode === "allow") {
      const verdict2 = this.allow();
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "pattern_exemption",
        exemptionMode
      });
      return verdict2;
    }
    const effectiveMode = exemptionMode === "warn" ? "warn" : void 0;
    const fileReads = this.reads.get(filePath);
    if (!fileReads || fileReads.length === 0) {
      this.retireChangedAuthorship(filePath);
      if (this.writtenThisSession.get(filePath)?.retired) {
        const verdict3 = this.blockOrWarn("authorship-retired", `\u{1F504} RETRYABLE \u2014 File modified since your write: \`${filePath}\` no longer holds the bytes this conversation wrote. Read it first, then retry: \`read path="${filePath}"\`.`, void 0, effectiveMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict3, {
          reasonKind: "authorship_retired"
        });
        return verdict3;
      }
      const authored = this.writtenThisSession.get(filePath);
      if (authored && authoredRangeCovers(authored, touchedLines, editRanges)) {
        if (authored.authoredRanges === void 0)
          this.injectCreationRead(filePath, 0, 0, authored.toolCallId);
        const verdict3 = this.allow();
        this.recordVerdict(filePath, "edit", touchedLines, verdict3, {
          reasonKind: "session_authored"
        });
        return verdict3;
      }
      if (authored) {
        const verdict3 = this.blockOrWarn("authorship-range", `\u{1F504} RETRYABLE \u2014 Edit without read: this write only covered part of \`${filePath}\`; read the requested lines first, then retry.`, void 0, effectiveMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict3, {
          reasonKind: "authorship_range"
        });
        return verdict3;
      }
      const writeRecordExpired = this.expiredWrites.has(filePath);
      const verdict2 = this.blockOrWarn("zero-read", writeRecordExpired ? `\u{1F504} RETRYABLE \u2014 Edit without read: the earlier write record for \`${filePath}\` expired, so it needs a read again. Read it first, then retry: \`read path="${filePath}"\`.` : `\u{1F504} RETRYABLE \u2014 Edit without read: you have not read \`${filePath}\` in this conversation. Read it first, then retry: \`read path="${filePath}"\`.`, void 0, effectiveMode);
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "zero_read",
        ...writeRecordExpired ? { writeRecordExpired } : {}
      });
      return verdict2;
    }
    const lastBoundRead = [...fileReads].reverse().find((read) => read.contentBinding !== void 0);
    if (lastBoundRead?.contentBinding && !currentContentMatchesBinding(filePath, lastBoundRead.contentBinding) && !this.newerReadSupersedesBinding(filePath, fileReads, lastBoundRead, touchedLines, editRanges)) {
      const verdict2 = this.blockOrWarn("file-modified", `\u{1F504} RETRYABLE \u2014 File modified since read

You last read \`${filePath}\` at ${new Date(lastBoundRead.timestamp).toISOString()}.
The file content no longer matches the bridge-recorded read.

Your mental model is out of sync with the actual file content.
To proceed:
  1. Re-read the file: \`read path="${filePath}"\``, void 0, effectiveMode);
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "file_modified",
        lastReadTimestamp: lastBoundRead.timestamp,
        contentBindingMismatch: true
      });
      return verdict2;
    }
    let ignoredHashStaleness = false;
    let ignoredOldTextResolvedStaleness = false;
    if (this.fileTime.hasChanged(filePath)) {
      const lastRead = fileReads[fileReads.length - 1];
      if (options?.oldTextResolved === true) {
        ignoredOldTextResolvedStaleness = true;
      } else if (this.canIgnoreStalenessByHashes(filePath, fileReads, touchedLines, editRanges)) {
        ignoredHashStaleness = true;
      } else {
        const verdict2 = this.blockOrWarn("file-modified", `\u{1F504} RETRYABLE \u2014 File modified since read

You last read \`${filePath}\` at ${new Date(lastRead.timestamp).toISOString()}.
The file has been modified on disk since then (auto-format, external tool, or previous edit).

Your mental model is out of sync with the actual file content.
To proceed:
  1. Re-read the file: \`read path="${filePath}"\``, void 0, effectiveMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
          reasonKind: "file_modified",
          lastReadTimestamp: lastRead.timestamp
        });
        return verdict2;
      }
    }
    const rangesToCheck = requestedEditRanges(touchedLines, editRanges);
    if (!rangesToCheck) {
      const verdict2 = this.allow();
      this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
        reasonKind: "no_line_info"
      });
      return verdict2;
    }
    const hashedLinesCache = {};
    let viaSymbol = false;
    for (const range of rangesToCheck) {
      const coverage = this.checkCoverage(filePath, range);
      if (!coverage.covered) {
        const lastRead = fileReads[fileReads.length - 1];
        const [editStart, editEnd] = range;
        const lastReadEnd = lastRead.effectiveOffset + lastRead.effectiveLimit - 1;
        const outOfRangeMode = options?.oldTextResolved ? "warn" : effectiveMode;
        const verdict2 = this.blockOrWarn("out-of-range", `\u{1F504} RETRYABLE \u2014 Edit outside read range

You read \`${filePath}\` lines ${lastRead.effectiveOffset}-${lastReadEnd}${lastRead.enclosingSymbol ? ` (${lastRead.enclosingSymbol.kind} \`${lastRead.enclosingSymbol.name}\`)` : ""}, but your edit touches lines ${editStart}-${editEnd}.

Read the relevant section first, then retry the edit:
  \`read path="${filePath}" offset=${Math.max(1, editStart - 5)} limit=${Math.min(30, editEnd - editStart + 10)}\``, {
          editRange: range,
          readRanges: fileReads.map((r) => ({
            start: r.effectiveOffset,
            end: r.effectiveOffset + r.effectiveLimit - 1
          })),
          symbolRanges: fileReads.filter((r) => r.enclosingSymbol).map((r) => ({
            name: r.enclosingSymbol.name,
            start: r.enclosingSymbol.startLine,
            end: r.enclosingSymbol.endLine
          }))
        }, outOfRangeMode);
        this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
          reasonKind: "out_of_range",
          oldTextResolved: options?.oldTextResolved ?? false
        });
        return verdict2;
      }
      const snapshotValidation = this.validateRangeSnapshot(filePath, range, !!options?.skipSnapshotCheck, hashedLinesCache);
      if (snapshotValidation.shouldBlock && !options?.skipSnapshotCheck) {
        const [editStart, editEnd] = range;
        const relocation = this.findRelocation(filePath, fileReads, range);
        const relocationNote = relocation ? `

\u{1F4CD} The content you read at lines ${relocation.from[0]}-${relocation.from[1]} now appears unchanged at lines ${relocation.to[0]}-${relocation.to[1]} \u2014 it shifted position. Re-target your edit to lines ${relocation.to[0]}-${relocation.to[1]}.` : "";
        const verdict2 = this.blockOrWarn("range-stale", `\u{1F504} RETRYABLE \u2014 Edit range changed since read

You are editing \`${filePath}\` lines ${editStart}-${editEnd}, but those lines no longer match the content you read earlier.${relocationNote}

Re-read the relevant section, then retry the edit using the current line range/content:
  \`read path="${filePath}" offset=${Math.max(1, editStart - 5)} limit=${Math.min(30, editEnd - editStart + 10)}\``, {
          editRange: range,
          readRanges: fileReads.map((r) => ({
            start: r.effectiveOffset,
            end: r.effectiveOffset + r.effectiveLimit - 1
          })),
          symbolRanges: fileReads.filter((r) => r.enclosingSymbol).map((r) => ({
            name: r.enclosingSymbol.name,
            start: r.enclosingSymbol.startLine,
            end: r.enclosingSymbol.endLine
          })),
          snapshot: {
            status: snapshotValidation.status,
            mismatchedLines: snapshotValidation.mismatchedLines,
            missingLines: snapshotValidation.missingLines
          },
          ...relocation ? { relocation } : {}
        }, effectiveMode);
        if (relocation && rangesToCheck.length === 1) {
          verdict2.relocation = relocation;
        }
        this.recordVerdict(filePath, "edit", touchedLines, verdict2, {
          reasonKind: "range_stale",
          range,
          mismatchedLines: snapshotValidation.mismatchedLines.slice(0, 20),
          relocatedTo: relocation?.to ?? null,
          relocationAutoApplyOffered: !!verdict2.relocation
        });
        return verdict2;
      }
      if (coverage.viaSymbol)
        viaSymbol = true;
    }
    const verdict = this.allow();
    this.recordVerdict(filePath, "edit", touchedLines, verdict, {
      reasonKind: ignoredOldTextResolvedStaleness ? "file_modified_oldtext_unique" : viaSymbol ? "symbol_coverage" : "range_coverage",
      viaSymbol,
      ignoredHashStaleness,
      oldTextResolved: ignoredOldTextResolvedStaleness
    });
    return verdict;
  }
  /**
   * Check if this is a new file (no existing file on disk).
   * New file writes are exempt from the guard.
   */
  isNewFile(filePath) {
    try {
      return !fs3.existsSync(filePath);
    } catch {
      return true;
    }
  }
  /**
   * Whether pi-lens has any record of this path from a read or write this
   * session (#1668). Gates external-delete detection: a path pi-lens never
   * read or wrote is one no LSP server's cache was ever told about through
   * us, so an `rm` naming it carries no signal worth checking disk for —
   * this is a lookup against state already being tracked, never a fresh
   * filesystem stat over an unbounded path set.
   *
   * MUST go through `knownPathIndex`, not `this.key(filePath)` directly
   * (#1668 review F1): this is called AFTER a bash delete has already
   * landed, when `filePath` no longer exists — `this.key()` at that point
   * returns a lowercased-tail key, not the real-casing key `recordRead`/
   * `recordWritten` stored while the file was still on disk. For a
   * mixed-case basename (`MyModule.ts`) the two keys differ and a direct
   * `this.key()` lookup always misses.
   */
  hasKnownPath(filePath) {
    const stored = this.knownPathIndex.get(normalizeEphemeralMapKey(filePath));
    return stored !== void 0 && (this.reads.has(stored) || this.writtenThisSession.has(stored));
  }
  /**
   * Every path this guard has a read or a write record for, as normalized keys
   * (#2430).
   *
   * This is the read-guard half of the observational net's TRACKED-FILE SET:
   * the files pi-lens has actually seen this session, which the `agent_settled`
   * sweep hash-checks instead of walking the workspace. It reads state already
   * held in memory and stats nothing; both backing containers are capped
   * (`READ_GUARD_MAX_UNCONSUMED_FILES`), so the result is bounded by
   * construction.
   *
   * `touchFile` is deliberately NOT called: enumerating is not using, and
   * refreshing every entry's idle clock on each sweep would make the idle
   * eviction unreachable.
   */
  getTrackedPaths() {
    const tracked = new Set(this.reads.keys());
    for (const written of this.writtenThisSession.keys())
      tracked.add(written);
    return [...tracked];
  }
  /**
   * Drop all record of a path pi-lens confirmed no longer exists on disk
   * (#1668, external delete). Without this a later write reusing the same
   * path would inherit a stale writtenThisSession/reads entry from before
   * the delete, and a repeat `rm` of the same already-gone path would keep
   * matching {@link hasKnownPath} and re-emitting a type-3 notification.
   *
   * MUST evict through `knownPathIndex`, not `this.key(filePath)` directly
   * (#1668 review F1) — same reasoning as {@link hasKnownPath}: `filePath`
   * is already gone from disk by the time this runs, so recomputing
   * `this.key()` targets the wrong (lowercased-tail) key for a mixed-case
   * basename and leaves the real entry behind un-evicted.
   */
  forgetPath(filePath) {
    const stored = this.knownPathIndex.get(normalizeEphemeralMapKey(filePath));
    this.evictFile(stored ?? this.key(filePath), "external-delete");
  }
  /**
   * Mark a file as pending creation (Write tool to a non-existing file).
   * Must be called from the tool_call handler before the write lands so
   * isNewFile() still returns true. recordWritten will inject a synthetic
   * read so immediate follow-up edits are not blocked by zero_read.
   *
   * Keyed by the existence-INDEPENDENT syntactic spelling
   * (`normalizeEphemeralMapKey`, the same key `knownPathIndex` uses), NOT by
   * `this.key()` (#3163). This entry is written while the file is still
   * ABSENT and read back by `recordWritten` once it EXISTS — the one state
   * change `normalizeFilePath` itself branches on — so a `this.key()` on each
   * side answered with two different strings for any spelling whose key moves
   * when the file appears (win32: a mixed-case basename, lower-cased in the
   * absent branch by `resolveNonExisting`; POSIX since #3098: a parent whose
   * canonical casing is adopted once `realpathSync.native` succeeds). The
   * entry was then orphaned — nothing prunes `pendingCreations` — and the
   * creation read never injected. The syntactic key never touches the
   * filesystem, so it cannot move; the REAL key the injected read needs is
   * derived by `recordWritten` itself and is not stored here.
   */
  noteCreatedFile(filePath, turnIndex, writeIndex, toolCallId) {
    this.pendingCreations.set(normalizeEphemeralMapKey(filePath), {
      turnIndex,
      writeIndex,
      ...toolCallId !== void 0 && { toolCallId }
    });
  }
  /** Disk-derived pre-image for an internal writer; no binding means no capture. */
  captureWriteBinding(rawFilePath) {
    const binding = [...this.reads.get(this.key(rawFilePath)) ?? []].reverse().find((read) => read.contentBinding)?.contentBinding;
    return binding && captureReadContentBinding(rawFilePath, binding.offset, binding.limit);
  }
  /**
   * Refresh the FileTime stamp after the model's own write lands on disk.
   * Call this from the tool_result handler so the next checkEdit on the same
   * file doesn't see "file_modified" caused by our own previous edit.
   * A deferred writer passes the `branchEpoch` it captured before awaiting;
   * a write from before a `/tree` is then not credited (#3521).
   */
  recordWritten(rawFilePath, opts) {
    if (opts?.branchEpoch !== void 0 && opts.branchEpoch !== this.currentBranchEpoch) {
      incrementDegradationCount({
        kind: "read-guard-write-after-branch-move",
        subject: "recordWritten",
        reason: `a write captured at branch epoch ${opts.branchEpoch} landed at ${this.currentBranchEpoch}; not credited to the new branch`
      });
      return;
    }
    const filePath = this.key(rawFilePath);
    this.knownPathIndex.set(normalizeEphemeralMapKey(rawFilePath), filePath);
    if (opts?.stampFileTime !== false)
      this.fileTime.read(filePath);
    const boundReads = this.reads.get(filePath) ?? [];
    const lastBoundRead = [...boundReads].reverse().find((read) => read.contentBinding !== void 0);
    if (lastBoundRead?.contentBinding && (opts?.stampFileTime !== false || opts.authorship === "whole-file") && opts?.preWriteBinding?.hash === lastBoundRead.contentBinding.hash) {
      const previousBinding = lastBoundRead.contentBinding;
      const { offset, limit } = previousBinding;
      const binding = captureReadContentBinding(filePath, offset, limit);
      for (const read of boundReads)
        delete read.contentBinding;
      if (binding !== void 0)
        lastBoundRead.contentBinding = binding.hash === opts.contentHash ? binding : previousBinding;
      if (binding === void 0 || binding.hash !== opts.contentHash)
        recordDegradationOnce({
          kind: "read-guard-binding-capture-failed",
          subject: filePath,
          reason: "post-write binding unavailable or differs from written bytes; refresh refused"
        });
    }
    this.creditAuthorship(filePath, opts);
    if (this.reads.has(filePath))
      this.consumedReadFiles.add(filePath);
    this.touchFile(filePath);
    this.enforceFileCap();
    const creationKey = normalizeEphemeralMapKey(rawFilePath);
    const creation = this.pendingCreations.get(creationKey);
    if (creation) {
      this.pendingCreations.delete(creationKey);
      this.injectCreationRead(filePath, creation.turnIndex, creation.writeIndex, creation.toolCallId, opts?.writtenContent);
    }
  }
  /**
   * Add a one-time exemption for a file.
   * Called via /lens-allow-edit command.
   */
  addExemption(filePath) {
    this.exemptions.add(this.key(filePath));
    logReadGuardEvent({
      event: "exemption_added",
      sessionId: this.sessionId,
      filePath,
      metadata: {
        source: "lens-allow-edit"
      }
    });
  }
  /**
   * Get summary statistics for /lens-health.
   */
  getSummary() {
    let totalEdits = 0;
    let totalBlocks = 0;
    let lspExpansionsHelped = 0;
    const byReason = {};
    const byFile = {};
    for (const [filePath, records] of this.edits) {
      for (const record of records) {
        totalEdits++;
        byFile[filePath] = byFile[filePath] ?? { edits: 0, blocks: 0 };
        byFile[filePath].edits++;
        if (record.verdict === "blocked") {
          totalBlocks++;
          byFile[filePath].blocks++;
        }
        if (record.reason) {
          byReason[record.reason] = (byReason[record.reason] ?? 0) + 1;
        }
        if (record.precedingReads.some((r) => r.expandedByLsp) && record.verdict === "allowed") {
          lspExpansionsHelped++;
        }
      }
    }
    return {
      totalEdits,
      totalBlocks,
      byReason,
      byFile,
      lspExpansionsHelped
    };
  }
  /**
   * Get all read records for a file (for debugging).
   */
  getReadHistory(filePath) {
    const key = this.key(filePath);
    if (this.reads.has(key))
      this.touchFile(key);
    return this.reads.get(key) ?? [];
  }
  /**
   * Whether the current bytes still match the newest full-content read binding.
   * Undefined means this file has no full-content binding to compare; callers
   * must preserve their existing uncertainty wording in that case.
   */
  contentMatchesLastRead(filePath) {
    const reads = this.getReadHistory(filePath);
    const binding = [...reads].reverse().find((read) => read.contentBinding?.fullFile)?.contentBinding;
    return binding === void 0 ? void 0 : currentContentMatchesBinding(filePath, binding);
  }
  /**
   * Session-lifetime record-cap trim totals for a file (#1913 review F1).
   * `recordRead` only writes ONE `read_cap_trimmed` read-guard.log line per
   * file per session (on the first trim), so this is the running-totals
   * surface for everything after that — the exact split this class already
   * computes on every trim, not re-derivable from `getReadHistory` alone
   * (which only shows the SURVIVING records, not what was evicted).
   */
  getTrimStats(filePath) {
    const stats = this.trimAccumulators.get(this.key(filePath));
    return stats ? { ...stats } : void 0;
  }
  /**
   * Snapshot the read-set for persistence across a session resume (#1041).
   * Mirrors widget-state's `exportWidgetState`: the Map is emitted as
   * `[key, records]` tuples, keys already in `normalizeFilePath` form. Only
   * `reads` is serialized — it is the payload `checkEdit`'s zero-read/coverage
   * checks consult. Safe to call even when the guard is disabled (an empty or
   * never-populated `reads` simply exports zero entries).
   */
  exportState() {
    return {
      version: READ_GUARD_STATE_VERSION,
      reads: [...this.reads.entries()].map(([key, records]) => [
        key,
        records.map((record) => ({ ...record }))
      ])
    };
  }
  /**
   * The files this session authored (#3612, D5): `writtenThisSession`, which
   * the zero-read check reads, each with the content identity and transcript
   * id of its write (#4131, #3603).
   */
  exportAuthorship() {
    return {
      // A released reader treats every `written` path as authored, so a
      // retired one is carried in `entries` only.
      written: [...this.writtenThisSession].flatMap(([filePath, authored]) => authored.retired ? [] : [filePath]),
      entries: [...this.writtenThisSession].map(([filePath, authored]) => ({
        filePath,
        ...authored
      }))
    };
  }
  /**
   * Restore {@link exportAuthorship}'s output for the branch this session
   * starts on (#3603): the {@link importBranch} rule, an entry is imported
   * iff its write's `toolCallId` is in `onBranch`. Its content identity
   * comes with it, so bytes another writer changed meanwhile end it at the
   * next check. A released writer's row (#3612: `written` paths only, maybe a
   * `sessionStartMs`) names no write, so it imports nothing. Null-safe on a
   * malformed payload; never throws.
   */
  importAuthorship(state2, onBranch) {
    const result = { imported: 0, dropped: 0 };
    const authorship = state2;
    const entries = Array.isArray(authorship?.entries) ? authorship.entries : [];
    const withEntry = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      const candidate = entry;
      if (typeof candidate?.filePath !== "string")
        continue;
      withEntry.add(candidate.filePath);
      if (typeof candidate.toolCallId !== "string" || !onBranch.has(candidate.toolCallId) || typeof candidate.size !== "number" || typeof candidate.mtimeMs !== "number" || typeof candidate.ctimeMs !== "number" || candidate.hash !== void 0 && typeof candidate.hash !== "string" || candidate.retired !== void 0 && candidate.retired !== true || candidate.authoredRanges !== void 0 && !isValidAuthoredRanges(candidate.authoredRanges) || candidate.authoredLineCount !== void 0 && typeof candidate.authoredLineCount !== "number") {
        result.dropped += 1;
        continue;
      }
      const filePath = this.key(candidate.filePath);
      this.knownPathIndex.set(normalizeEphemeralMapKey(candidate.filePath), filePath);
      this.writtenThisSession.set(filePath, {
        size: candidate.size,
        mtimeMs: candidate.mtimeMs,
        ctimeMs: candidate.ctimeMs,
        ...candidate.hash !== void 0 && { hash: candidate.hash },
        toolCallId: candidate.toolCallId,
        ...candidate.retired === true && { retired: true },
        ...candidate.authoredRanges !== void 0 && {
          authoredRanges: candidate.authoredRanges
        },
        ...candidate.authoredLineCount !== void 0 && {
          authoredLineCount: candidate.authoredLineCount
        }
      });
      result.imported += 1;
    }
    this.enforceAuthorshipCap();
    if (Array.isArray(authorship?.written)) {
      for (const filePath of authorship.written)
        if (typeof filePath === "string" && !withEntry.has(filePath))
          result.dropped += 1;
    }
    return result;
  }
  /**
   * Keep exactly the reads the conversation still shows the agent, after it
   * moved to another branch in this activation (`/tree`, #3521).
   *
   * A record stays, whole, when its `toolCallId` is in `onBranch` (the
   * `toolResult`s on the new branch); every other record is deleted. Nothing
   * is re-verified or re-stamped here: the FileTime stamps are cleared, so
   * each kept record must pass the per-line hash check against disk at the
   * next edit. A stamp taken on the abandoned branch would otherwise vouch
   * for bytes this branch never showed. Authorship follows the same rule
   * (#3603): it stays, retired or not, iff the write it came from is on the
   * branch, and its content identity still decides. Edits, idle-expiry
   * marks and pending creations came from the old branch, so they go.
   */
  retainBranch(onBranch) {
    const result = { kept: 0, dropped: 0 };
    for (const [filePath, records] of this.reads) {
      const kept = [];
      for (const read of records)
        if (read.toolCallId !== void 0 && onBranch.has(read.toolCallId))
          kept.push(read);
      result.kept += kept.length;
      result.dropped += records.length - kept.length;
      if (kept.length > 0) {
        this.reads.set(filePath, kept);
        continue;
      }
      this.reads.delete(filePath);
    }
    for (const [filePath, authored] of this.writtenThisSession)
      if (authored.toolCallId === void 0 || !onBranch.has(authored.toolCallId))
        this.writtenThisSession.delete(filePath);
    this.edits.clear();
    this.expiredWrites.clear();
    this.pendingCreations.clear();
    this.checkedPathsByCall.clear();
    this.fileTime.clear();
    moveBranch(this.scope);
    return result;
  }
  /**
   * #4942 review F8: drop this guard's own {@link FileTime} bucket, which
   * lives in a process-global map keyed by session id and outlives the
   * guard object. Called when the owning session is forgotten. Unlike
   * {@link retainBranch} it leaves the shared branch epoch alone.
   */
  releaseFileTime() {
    this.fileTime.clear();
  }
  /** The epoch a deferred writer captures before it awaits (#3521). */
  get currentBranchEpoch() {
    return this.scope.branchEpoch();
  }
  /**
   * #3676: which guard lifetime {@link currentBranchEpoch} counts in. The epoch
   * restarts at 0 in every new guard (`/fork`, `/new`, a resume), so a stamp
   * that outlives its guard, in a cache file for instance, carries this beside
   * the epoch. The scope ticket is drawn from a per-process counter that starts
   * at 1 in every process, so the pid is part of the key.
   */
  get lineageKey() {
    return `${process.pid}:${this.scope.scopeId}`;
  }
  /**
   * Load a persisted read-set (#1041) for the branch this session starts on
   * (#3521): a resume, `pi --fork`, or the fork/clone hand-off. The same rule
   * as {@link retainBranch}: a record is imported, whole, only when its
   * `toolCallId` is in `onBranch`, and without a FileTime stamp, so the
   * per-line hash check decides each edit against the current disk. The
   * guard is fresh here (`resetForSession`), so there is no older
   * conversation state to clear. A
   * record for a file that no longer exists is dropped. Version-guarded and
   * null-safe: `undefined`, a version-1 sidecar (no ids), or a malformed
   * payload loads as no reads and never throws — a throw here would abort
   * the whole session_start rehydration.
   */
  importBranch(state2, onBranch) {
    const result = { imported: 0, dropped: 0 };
    if (!state2 || state2.version !== READ_GUARD_STATE_VERSION)
      return result;
    if (!Array.isArray(state2.reads))
      return result;
    for (const entry of state2.reads) {
      if (!Array.isArray(entry) || entry.length !== 2)
        continue;
      const [rawPath, records] = entry;
      if (typeof rawPath !== "string")
        continue;
      if (!Array.isArray(records) || records.length === 0)
        continue;
      const filePath = this.key(rawPath);
      const exists = fs3.existsSync(filePath);
      for (const read of records) {
        const id = read?.toolCallId;
        if (!exists || typeof id !== "string" || !onBranch.has(id)) {
          result.dropped += 1;
          continue;
        }
        this.recordRead({ ...read, filePath, lineHashes: read.lineHashes ?? {} }, { stampFileTime: false });
        result.imported += 1;
      }
    }
    return result;
  }
  /**
   * Get all edit records for a file (for debugging).
   */
  getEditHistory(filePath) {
    const key = this.key(filePath);
    if (this.edits.has(key))
      this.touchFile(key);
    return this.edits.get(key) ?? [];
  }
  // --- Private helpers ---
  /**
   * #4187 R4-1: whether a write may re-baseline an EXISTING authorship over
   * the bytes it just landed. One rule, three caller classes:
   *
   * - `advanceAuthorship` omitted — the caller checked this exact path
   *   immediately before writing (a native edit's preflight, a drain's
   *   `retireChangedAuthorshipBeforeDrain`), so the only unaccounted bytes
   *   are its own. Advance.
   * - `true` — a bytes-less in-process tool write (an LSP edit, an ast-grep
   *   apply, a diagnostic-mark suppress, an observed replay). Advance only a
   *   path its OWN `tool_call` checked ({@link noteCheckedPaths}): the set a
   *   tool names can be narrower than the set it writes, and a path outside
   *   it ends the authorship instead.
   * - `false` — a record with no pre-write check at all (a co-process
   *   producer, the settled sweep). Never advance.
   *
   * A path with no entry is a first credit only when the writer supplies
   * evidence for it. Partial bridge credits retain their reported range;
   * settled-sweep drift supplies no such evidence (#4210).
   */
  mayAdvanceAuthorship(filePath, opts) {
    if (opts?.advanceAuthorship === void 0)
      return true;
    if (opts.advanceAuthorship !== true)
      return false;
    return this.consumeCheckedAtCall(opts.toolCallId, filePath);
  }
  /**
   * #4131: record the content identity of the bytes `recordWritten` just
   * credited. A retired authorship is never resumed (see
   * `AuthoredBytes.retired`).
   */
  creditAuthorship(filePath, opts) {
    const existing = this.writtenThisSession.get(filePath);
    if (!existing && opts?.allowFirstAuthorship === false)
      return;
    if (existing?.retired)
      return;
    if (existing && !this.mayAdvanceAuthorship(filePath, opts)) {
      this.retireIfChanged(filePath, "bridge");
      return;
    }
    if (opts?.authorship === "unknown" && !existing)
      return;
    const keeps = opts?.authorship !== "unknown" || (this.reads.get(filePath)?.some((read) => read.toolCallId !== void 0) ?? false);
    const nextRanges = !existing ? opts?.authoredRanges : keeps && existing.authoredRanges === void 0 ? void 0 : opts?.authoredRanges ?? [];
    const observed = observeAuthoredBytes(filePath, opts?.contentHash, nextRanges);
    const { authoredRanges: _observedRanges, ...observedWithoutRanges } = observed;
    const composedRanges = nextRanges !== void 0 && keeps && existing?.authoredRanges !== void 0 ? composeAuthoredRanges(existing, nextRanges, observed.authoredLineCount) : nextRanges;
    const toolCallId = sanitizeCorrelationId(opts?.toolCallId) ?? existing?.toolCallId;
    this.writtenThisSession.delete(filePath);
    this.writtenThisSession.set(filePath, {
      ...observedWithoutRanges,
      ...composedRanges !== void 0 ? {
        authoredRanges: composedRanges,
        ...observed.authoredLineCount !== void 0 && {
          authoredLineCount: observed.authoredLineCount
        }
      } : {},
      ...toolCallId !== void 0 && { toolCallId }
    });
    this.enforceAuthorshipCap();
  }
  /**
   * `writtenContent`, when the write's bytes are known, is the agent's view
   * of the file: hashed from it, not from a disk another writer may have
   * moved before this handler ran (#3524). Without it (the `session_authored`
   * path, #3520) the disk is all there is.
   */
  injectCreationRead(filePath, turnIndex, writeIndex, toolCallId, writtenContent) {
    let evidence;
    try {
      evidence = writtenContent !== void 0 ? deliveredLineEvidence(writtenContent, 1) : {
        lineCount: splitLines(fs3.readFileSync(filePath, "utf-8")).length,
        lineHashes: void 0
      };
    } catch {
      return;
    }
    const { lineCount, lineHashes } = evidence;
    if (lineCount === 0)
      return;
    this.recordRead({
      filePath,
      requestedOffset: 1,
      requestedLimit: lineCount,
      effectiveOffset: 1,
      effectiveLimit: lineCount,
      expandedByLsp: false,
      ...lineHashes && { lineHashes },
      turnIndex,
      writeIndex,
      timestamp: Date.now(),
      ...toolCallId !== void 0 && { toolCallId }
    });
  }
  canIgnoreStalenessByHashes(filePath, reads, touchedLines, editRanges, requireWholeFile = false) {
    let lines;
    try {
      if (requireWholeFile && fs3.statSync(filePath).size > READ_BINDING_MAX_BYTES)
        return false;
      lines = splitLines(fs3.readFileSync(filePath, "utf-8"));
    } catch {
      return false;
    }
    const rangesToCheck = requestedEditRanges(touchedLines, editRanges);
    if (!rangesToCheck) {
      if (requireWholeFile) {
        return reads.some((candidate) => candidate.provisional !== true && this.readRangeHashesStillMatch(candidate, lines, [
          1,
          lines.length > 1 && lines.at(-1) === "" ? lines.length - 1 : lines.length
        ]));
      }
      const lastRead = reads.at(-1);
      return !!lastRead && this.readHashesStillMatch(lastRead, lines);
    }
    return rangesToCheck.every(([startLine, endLine]) => {
      for (let lineNo = startLine; lineNo <= endLine; lineNo += 1) {
        const view = newestViewOfLine(reads, lineNo);
        if (!view || !this.readRangeHashesStillMatch(view, lines, [lineNo, lineNo])) {
          return false;
        }
      }
      return true;
    });
  }
  validateRangeSnapshot(filePath, [startLine, endLine], snapshotCheckSkipped, hashedLinesCache) {
    const reads = this.reads.get(filePath) ?? [];
    let currentLines;
    let nextHashed = 0;
    let runCount = 0;
    let lastView;
    let checkedLineCount = 0;
    let missingLineCount = 0;
    const missingLines = [];
    const mismatchedLines = [];
    let lineNo = startLine;
    while (lineNo <= endLine) {
      const view = newestViewOfLine(reads, lineNo);
      const expected = view?.lineHashes?.[lineNo];
      if (expected !== void 0) {
        currentLines ??= readLinesOrNone(filePath);
        if (view !== lastView)
          runCount += 1;
        lastView = view;
        checkedLineCount += 1;
        const current = currentLines[lineNo - 1];
        if (current === void 0 || lineContentHash(current) !== expected)
          mismatchedLines.push(lineNo);
        lineNo += 1;
        continue;
      }
      lastView = void 0;
      hashedLinesCache.value ??= hashedLinesOf(reads);
      let next = hashedLinesCache.value[nextHashed] ?? Number.POSITIVE_INFINITY;
      while (next <= lineNo) {
        nextHashed += 1;
        next = hashedLinesCache.value[nextHashed] ?? Number.POSITIVE_INFINITY;
      }
      const gapEnd = Math.min(next - 1, endLine);
      missingLineCount += gapEnd - lineNo + 1;
      for (let n = lineNo; n <= gapEnd && missingLines.length < SNAPSHOT_LINE_SAMPLE; n += 1)
        missingLines.push(n);
      lineNo = next;
    }
    const status = mismatchedLines.length > 0 ? "mismatch" : missingLineCount === 0 ? "match" : "unavailable";
    const shouldBlock = status === "mismatch";
    const outcome = shouldBlock ? snapshotCheckSkipped ? "bypassed-content-match" : "enforced-block" : status === "match" ? "enforced-pass" : "not-decidable";
    logReadGuardEvent({
      event: "range_snapshot_validation",
      sessionId: this.sessionId,
      filePath,
      metadata: {
        range: [startLine, endLine],
        status,
        viewRunCount: runCount,
        checkedLineCount,
        missingLineCount,
        mismatchedLineCount: mismatchedLines.length,
        missingLines,
        mismatchedLines: mismatchedLines.slice(0, SNAPSHOT_LINE_SAMPLE),
        enforced: shouldBlock || status === "match",
        outcome
      }
    });
    return { status, missingLines, mismatchedLines, shouldBlock };
  }
  readRangeHashesStillMatch(read, lines, [startLine, endLine]) {
    const hashes = read.lineHashes ?? {};
    for (let lineNo = startLine; lineNo <= endLine; lineNo += 1) {
      if (!readRangeCoversLine(read, lineNo) || hashes[lineNo] === void 0) {
        return false;
      }
      if (lineNo < 1 || lineNo > lines.length)
        return false;
      if (lineContentHash(lines[lineNo - 1] ?? "") !== hashes[lineNo]) {
        return false;
      }
    }
    return true;
  }
  /**
   * #3962: whether a read recorded AFTER `boundRead` is at least as strong
   * evidence for THIS edit as the bridge `contentBinding` it would otherwise be
   * judged against. A stale binding (its snapshot no longer matches disk) must
   * not keep blocking once a newer record has DELIVERED every edited line from
   * the current bytes: the block's own remedy ("Re-read the file") is exactly
   * what a native re-read cannot satisfy, because native records carry hashes,
   * never a binding. The rule lives here, in the evidence owner; consumers do
   * not re-derive it.
   *
   * Eligibility is deliberately narrow so the strong anchor is never dropped
   * for weak evidence: the candidate must be non-provisional (delivered), its
   * effective range must cover the line (never the context zone), it must
   * carry a read-time hash for the line, and that hash must equal the bytes on
   * disk now. A newer partial, unhashed, search-slack-only, or stale read is
   * not eligible. A producer that supplies only `editRanges` gives the range
   * the check judges; a call with no range needs hashes for every disk line.
   */
  newerReadSupersedesBinding(filePath, fileReads, boundRead, touchedLines, editRanges) {
    const rangesToCheck = requestedEditRanges(touchedLines, editRanges);
    const boundIndex = fileReads.lastIndexOf(boundRead);
    if (boundIndex < 0)
      return false;
    if (!rangesToCheck) {
      return this.canIgnoreStalenessByHashes(filePath, fileReads.slice(boundIndex + 1), touchedLines, editRanges, true);
    }
    const currentLines = readLinesOrNone(filePath);
    for (const candidate of fileReads.slice(boundIndex + 1).reverse()) {
      if (candidate.provisional === true)
        continue;
      if (rangesToCheck.every((range) => this.readRangeHashesStillMatch(candidate, currentLines, range)))
        return true;
    }
    return false;
  }
  /**
   * Content-verified relocation. When a range the agent read has drifted, find
   * where the read-time line-hash sequence for [startLine,endLine] now appears
   * in the current file. Returns the unique new location, or undefined when:
   * no recorded read captured hashes for the whole range; the sequence is too
   * short to be collision-resistant (<2 lines); or it now matches zero or
   * multiple spots. Powers a *hint* only — never a silent positional re-apply.
   */
  findRelocation(filePath, reads, [startLine, endLine]) {
    const span = endLine - startLine + 1;
    if (span < 2)
      return void 0;
    const source = newestViewOfLine(reads, startLine);
    if (!source?.lineHashes)
      return void 0;
    const wanted = [];
    for (let lineNo = startLine; lineNo <= endLine; lineNo += 1) {
      const hash = source.lineHashes[lineNo];
      if (hash === void 0 || newestViewOfLine(reads, lineNo) !== source) {
        return void 0;
      }
      wanted.push(hash);
    }
    let lines;
    try {
      lines = splitLines(fs3.readFileSync(filePath, "utf-8"));
    } catch {
      return void 0;
    }
    const currentHashes = lines.map((line) => lineContentHash(line));
    const lastStart = currentHashes.length - span;
    const matchStarts = [];
    for (let i = 0; i <= lastStart; i += 1) {
      let ok = true;
      for (let j = 0; j < span; j += 1) {
        if (currentHashes[i + j] !== wanted[j]) {
          ok = false;
          break;
        }
      }
      if (ok)
        matchStarts.push(i + 1);
    }
    let newStart;
    if (matchStarts.length === 1) {
      newStart = matchStarts[0];
    } else if (matchStarts.length > 1) {
      const appliedEdits = (this.edits.get(filePath) ?? []).filter((record) => record.verdict !== "blocked").length;
      const window = Math.min(RELOCATION_WINDOW_MAX, Math.max(RELOCATION_WINDOW_MIN, appliedEdits * RELOCATION_WINDOW_PER_EDIT));
      const lo = startLine - window;
      const hi = endLine + window;
      const local = matchStarts.filter((start) => start >= lo && start <= hi);
      if (local.length === 1)
        newStart = local[0];
    }
    if (newStart === void 0 || newStart === startLine)
      return void 0;
    return { from: [startLine, endLine], to: [newStart, newStart + span - 1] };
  }
  readHashesStillMatch(read, lines) {
    const entries = Object.entries(read.lineHashes ?? {});
    if (entries.length === 0)
      return false;
    for (const [lineText, expected] of entries) {
      const lineNo = Number(lineText);
      if (!Number.isInteger(lineNo) || lineNo < 1 || lineNo > lines.length) {
        return false;
      }
      if (lineContentHash(lines[lineNo - 1] ?? "") !== expected)
        return false;
    }
    return true;
  }
  checkCoverage(filePath, touchedLines) {
    const [editStart, editEnd] = touchedLines;
    const reads = this.reads.get(filePath) ?? [];
    for (const read of reads) {
      if (read.provisional === true)
        continue;
      const readStart = Math.max(1, read.effectiveOffset - this.config.contextLines);
      const readEnd = read.effectiveOffset + read.effectiveLimit - 1 + this.config.contextLines;
      if (editStart >= readStart && editEnd <= readEnd) {
        return { covered: true, viaSymbol: false };
      }
      if (read.enclosingSymbol) {
        const symStart = read.enclosingSymbol.startLine;
        const symEnd = read.enclosingSymbol.endLine;
        if (symStart <= editStart && symEnd >= editEnd) {
          return { covered: true, viaSymbol: true };
        }
      }
    }
    const intervals = reads.filter((read) => read.provisional !== true).map((read) => [
      Math.max(1, read.effectiveOffset - this.config.contextLines),
      read.effectiveOffset + read.effectiveLimit - 1 + this.config.contextLines
    ]);
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const [s, e] of intervals) {
      if (merged.length > 0 && s <= merged[merged.length - 1][1] + 1) {
        merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], e);
      } else {
        merged.push([s, e]);
      }
    }
    for (const [s, e] of merged) {
      if (editStart >= s && editEnd <= e) {
        return { covered: true, viaSymbol: false };
      }
    }
    return { covered: false, viaSymbol: false };
  }
  getExemptionMode(filePath) {
    for (const exemption of this.config.exemptions) {
      if (this.matchesPattern(filePath, exemption.pattern)) {
        return exemption.mode;
      }
    }
    return null;
  }
  matchesPattern(filePath, pattern) {
    if (pattern.startsWith("*")) {
      const suffix = pattern.slice(1);
      return filePath.endsWith(suffix);
    }
    if (pattern.includes("*")) {
      const collapsedPattern = pattern.replace(/\*+/g, "*");
      const regex = new RegExp(`^${collapsedPattern.replace(/\\/g, "\\\\").replace(/\./g, "\\.").replace(/\*/g, ".*")}$`);
      return regex.test(filePath);
    }
    return filePath === pattern;
  }
  blockOrWarn(_reason, message, details, overrideMode) {
    const mode = overrideMode ?? this.config.mode;
    if (mode === "warn") {
      return { action: "warn", reason: message, details };
    }
    return { action: "block", reason: message, details };
  }
  allow() {
    return { action: "allow" };
  }
  recordEdit(filePath, tool, touchedLines, verdict) {
    this.touchFile(filePath);
    const arr = this.edits.get(filePath) ?? [];
    arr.push({
      filePath,
      tool,
      touchedLines,
      precedingReads: this.reads.get(filePath) ?? [],
      verdict: mapVerdictAction(verdict.action),
      reason: verdict.reason,
      timestamp: Date.now()
    });
    if (arr.length > READ_GUARD_MAX_EDITS_PER_FILE) {
      const trimmedCount = arr.length - READ_GUARD_MAX_EDITS_PER_FILE;
      arr.splice(0, trimmedCount);
      const isRisingEdge = incrementDegradationCount({
        kind: "read-guard-edits-cap-trim",
        subject: filePath,
        reason: `trimmed ${trimmedCount} edit record(s) past cap`
      });
      if (isRisingEdge) {
        logReadGuardEvent({
          event: "edits_cap_trimmed",
          sessionId: this.sessionId,
          filePath,
          metadata: { trimmedCount, cappedLength: arr.length }
        });
      }
    }
    this.edits.set(filePath, arr);
  }
  recordVerdict(filePath, tool, touchedLines, verdict, metadata = {}) {
    const normalizedTouchedLines = touchedLines ?? [1, 1];
    this.recordEdit(filePath, tool, normalizedTouchedLines, verdict);
    const reads = this.reads.get(filePath) ?? [];
    logReadGuardEvent({
      event: verdict.action === "allow" ? "edit_allowed" : verdict.action === "warn" ? "edit_warned" : "edit_blocked",
      sessionId: this.sessionId,
      filePath,
      metadata: {
        tool,
        touchedLines: touchedLines ?? null,
        normalizedTouchedLines,
        readCount: reads.length,
        reads: reads.map((read) => ({
          requestedOffset: read.requestedOffset,
          requestedLimit: read.requestedLimit,
          effectiveOffset: read.effectiveOffset,
          effectiveLimit: read.effectiveLimit,
          expandedByLsp: read.expandedByLsp,
          enclosingSymbol: read.enclosingSymbol ?? null,
          timestamp: read.timestamp
        })),
        verdictAction: verdict.action,
        details: verdict.details,
        ...metadata
      }
    });
  }
};
function mapVerdictAction(action) {
  switch (action) {
    case "allow":
      return "allowed";
    case "block":
      return "blocked";
    case "warn":
      return "warned";
  }
}

// dist/clients/read-guard-tool-lines.js
var MAX_FAILURE_TRACKER_SIZE = 200;
var recentOldTextFailures = new BoundedFifoMap(MAX_FAILURE_TRACKER_SIZE);

// dist/clients/bash-file-access.js
var ANSI_C_ESCAPES = new Map(Object.entries({
  a: 7,
  b: 8,
  e: 27,
  E: 27,
  f: 12,
  n: 10,
  r: 13,
  t: 9,
  v: 11,
  "\\": 92,
  "'": 39,
  '"': 34,
  "?": 63
}).map(([escape, value]) => [escape.charCodeAt(0), value]));
var MOVE_CLUSTER_LETTERS = new Set("abdfilnprRsvx");
var RSYNC_VALUE_LETTERS = new Set("eBTfM@");
var TAR_VALUE_LETTERS = new Set("bCfFgHIKLNTVX");

// dist/clients/opaque-mutation-scan.js
var OPAQUE_HASH_BUDGET_BYTES = 8 * 1024 * 1024;
var MAX_GIT_STATUS_OUTPUT_BYTES = 16 * 1024 * 1024;
var PI_BUILTIN_TOOL_WRITES = new Map(Object.entries({
  bash: "opaque",
  powershell: "opaque",
  write: "named",
  edit: "named",
  read: "none",
  grep: "none",
  find: "none",
  ls: "none"
}));
var globalNonWriters;
var OPAQUE_BASELINE_PENDING_CAP = 64;
var OpaqueBaselineStore = class _OpaqueBaselineStore {
  pending = new BoundedFifoMap(OPAQUE_BASELINE_PENDING_CAP);
  static keyOf(slot, callId) {
    return callId === void 0 ? slot : `${slot}#${callId}`;
  }
  /**
   * Store `state` for a call. A baseline this displaces is lost: its
   * `tool_result` will find nothing and report `partial-recognition-no-baseline`,
   * withholding the blocker section of a write the agent authored. That loss is
   * counted in the degradation ledger, one entry per cause with a running count,
   * never one row per occurrence (#4137).
   *
   * First, an entry whose turn is over is retired: pi sends no `tool_result`
   * for a call a `tool_call` handler blocked or Escape aborted before it ran,
   * and on a non-git project the entry holds a whole-tree stat snapshot.
   */
  record(slot, callId, state2, turn) {
    for (const [staleKey, entry] of this.pending.entriesArray())
      if (entry.turn && !entry.turn.isLive(entry.turn.key)) {
        this.pending.delete(staleKey);
        recordBaselineLoss("unsettled");
      }
    const key = _OpaqueBaselineStore.keyOf(slot, callId);
    const overwrote = this.pending.delete(key);
    const evicted = this.pending.set(key, { state: state2, turn });
    if (overwrote)
      recordBaselineLoss("overwrite");
    if (evicted.length > 0)
      recordBaselineLoss("cap");
  }
  /**
   * #4732: whether `tool_call` recorded a baseline for this call. A tool other
   * than bash recovers only then, so its `tool_result` follows the decision its
   * own `tool_call` made instead of re-deriving it (shape 19).
   */
  has(slot, callId) {
    return this.pending.has(_OpaqueBaselineStore.keyOf(slot, callId));
  }
  take(slot, callId) {
    const key = _OpaqueBaselineStore.keyOf(slot, callId);
    const entry = this.pending.get(key);
    this.pending.delete(key);
    return entry?.state;
  }
  /** Session-boundary clear - unconsumed baselines are unreachable after reset. */
  takeAllForTest() {
    this.pending.clear();
  }
};
var BASELINE_LOSS_REASONS = {
  overwrite: "a pending opaque baseline (bash or another captured tool) was replaced before its tool_result took it; that call reports partial-recognition-no-baseline and withholds blockers (host without distinct tool-call ids, or a reused id)",
  cap: `more than ${OPAQUE_BASELINE_PENDING_CAP} opaque baselines (bash or other captured tools) awaited a tool_result; the oldest was dropped`,
  unsettled: "an opaque baseline (bash or another captured tool) outlived its turn with no tool_result (the call was blocked or aborted before it ran) and was retired; a result that still arrives reports partial-recognition-no-baseline"
};
function recordBaselineLoss(cause) {
  incrementDegradationCount({
    kind: "opaque-baseline-lost",
    subject: cause,
    reason: BASELINE_LOSS_REASONS[cause]
  });
}
function getOpaqueBaselineStore() {
  return getProcessSingleton("opaque-baseline-store", 1, () => new OpaqueBaselineStore());
}
var gitRepoMemo = /* @__PURE__ */ new Map();
var overCapRootMemo = new BoundedFifoMap(16);
function resetOpaqueMutationState() {
  globalNonWriters = void 0;
  getOpaqueBaselineStore().takeAllForTest();
  gitRepoMemo.clear();
  overCapRootMemo.clear();
  gitToplevelMemo.clear();
  headRecords.clear();
  headLooks.clear();
  pendingHeadDiscards.clear();
}
var HEAD_RECORD_CAP = 64;
var headRecords = new BoundedFifoMap(HEAD_RECORD_CAP);
var pendingHeadDiscards = new BoundedFifoMap(HEAD_RECORD_CAP);
var headLooks = createSingleFlight({ coalesceTrailing: true });
var gitToplevelMemo = /* @__PURE__ */ new Map();

// dist/clients/observed-mutation.js
var OBSERVED_HANDLED_MAX = 1e3;
var OBSERVED_HASH_BUDGET_BYTES = 2 * 1024 * 1024;
var OBSERVED_SWEEP_HASH_BUDGET_BYTES = 2 * 1024 * 1024;
var OBSERVED_SWEEP_RANGE_BUDGET_BYTES = 1024 * 1024;
var OBSERVED_LINE_HASH_MAX_BYTES = 512 * 1024;
var OBSERVED_PENDING_MAX = 32;
var OBSERVED_LEDGER_MAX = 1e3;
var OBSERVED_FAMILY = "observed-mutation-net";
var OBSERVED_VERSION = 4;
function state() {
  return getProcessSingleton(OBSERVED_FAMILY, OBSERVED_VERSION, () => ({
    pending: new BoundedFifoMap(OBSERVED_PENDING_MAX),
    ledger: new BoundedFifoMap(OBSERVED_LEDGER_MAX),
    handled: new BoundedSet(OBSERVED_HANDLED_MAX),
    turnIndex: -1,
    turnSpentMs: 0,
    parkedSpendMs: /* @__PURE__ */ new Map(),
    sweepCursor: 0
  }));
}
function resetObservedMutationNet() {
  const current = state();
  current.pending.clear();
  current.ledger.clear();
  current.handled.clear();
  current.turnIndex = -1;
  current.turnSpentMs = 0;
  current.parkedSpendMs.clear();
  current.sweepCursor = 0;
}
function noteMutationHandled(filePath) {
  try {
    const handled = state().handled;
    const key = normalizeMapKey(path2.resolve(filePath));
    const evicted = handled.add(key);
    for (const oldest of evicted) {
      emitBounded(
        "observed_handled_evicted",
        // Identity is the DROPPED PATH, not a constant label: the ledger
        // entry is keyed by subject and survives the per-turn cap on the
        // detailed record, so it is what still names WHICH file lost its
        // mark after a turn that overflowed the set many times.
        oldest,
        {
          filePath: oldest,
          durationMs: 0,
          result: `cap:${OBSERVED_HANDLED_MAX}`
        },
        {
          ledgerKind: "observed-mutation-budget",
          reason: `the handled set is full at ${OBSERVED_HANDLED_MAX}; the oldest pi-lens-authored file lost its mark, so its next drift is reported as third-party`,
          capPerTurn: { limit: 2, turnIndex: state().turnIndex }
        }
      );
    }
  } catch {
  }
}

// dist/clients/process-bridge.js
function getProcessBridge(key, version) {
  const bridge = globalThis[key];
  if (!bridge || typeof bridge !== "object")
    return void 0;
  const candidate = bridge;
  if (candidate.version !== version)
    return void 0;
  return candidate;
}

// dist/clients/recent-touches.js
var RECENT_TOUCHES_FRESHNESS_MS = 15 * 60 * 1e3;

// dist/clients/live-bus-emitter.js
import * as path3 from "node:path";
var BUS_EVENTS_LOG_FILE = path3.join(getGlobalPiLensLogDir(), "bus-events.log");
var writer = createNdjsonLogger({
  filePath: BUS_EVENTS_LOG_FILE,
  maxBytes: getMaxLogSizeMB() * 1024 * 1024
});
var eventRollupCounts = /* @__PURE__ */ new Map();
function bumpRollupCount(event, outcome) {
  const existing = eventRollupCounts.get(event) ?? {
    emitted: 0,
    skipped_stale_session: 0,
    emit_failed: 0
  };
  existing[outcome] += 1;
  eventRollupCounts.set(event, existing);
}
function logBusEvent(entry) {
  if (entry.outcome === "emitted" || entry.outcome === "skipped_stale_session" || entry.outcome === "emit_failed") {
    bumpRollupCount(entry.event, entry.outcome);
  }
  if (isTestMode()) {
    return;
  }
  writer.log({ ts: (/* @__PURE__ */ new Date()).toISOString(), ...entry });
}
var STALE_CTX_MESSAGE = "This extension ctx is stale after session replacement";
function recordStaleBusFailure(subject, error) {
  const reason = String(error);
  if (!reason.includes(STALE_CTX_MESSAGE))
    return;
  recordDegradation({ kind: "bus-stale", subject, reason });
}
function createLiveBusEmitter() {
  let emit;
  let getter;
  return {
    wire(next) {
      emit = next;
      getter = void 0;
    },
    wireGetter(next) {
      getter = next;
      emit = void 0;
    },
    resolve() {
      const target = getter?.() ?? emit;
      if (!target)
        return { outcome: "unwired", ctxSource: "unwired" };
      if (typeof target === "function") {
        return { outcome: "ready", emit: target, ctxSource: "global-fallback" };
      }
      const ctxSource = "own";
      if (probeCtxActive(target.ctx) === false) {
        return { outcome: "stale-session", ctxSource };
      }
      return { outcome: "ready", emit: target.emit, ctxSource };
    },
    reset() {
      emit = void 0;
      getter = void 0;
    }
  };
}
function resolveLiveBusEmitter(liveEmitter3, entry) {
  const resolution = liveEmitter3.resolve();
  if (resolution.outcome === "stale-session") {
    logBusEvent({
      ...entry(),
      outcome: "skipped_stale_session",
      level: "info",
      ctxSource: resolution.ctxSource
    });
  }
  return resolution;
}
function createBusPublisher(liveEmitter3, options) {
  let failureLogged = false;
  let unwiredLogged = false;
  let disabledLogged = false;
  return {
    publish(call) {
      const { event } = call;
      let normalized;
      const cwd = () => {
        normalized ??= normalizeFilePath(call.cwd);
        return normalized;
      };
      const extra = call.extra ?? {};
      if (call.enabled === false) {
        if (!disabledLogged) {
          disabledLogged = true;
          logBusEvent({
            event,
            outcome: "skipped_disabled",
            cwd: cwd(),
            ...extra
          });
        }
        return;
      }
      call.whenEnabled?.();
      const resolution = resolveLiveBusEmitter(liveEmitter3, () => ({
        event,
        cwd: cwd(),
        ...extra
      }));
      if (resolution.outcome === "stale-session")
        return;
      if (resolution.outcome === "unwired") {
        if (!unwiredLogged) {
          unwiredLogged = true;
          if (options.onUnwired)
            options.onUnwired(event);
          else {
            logBusEvent({
              event,
              outcome: "skipped_unwired",
              cwd: cwd(),
              ...extra
            });
          }
        }
        return;
      }
      try {
        const payload = call.build(cwd());
        resolution.emit(event, payload);
        failureLogged = false;
        logBusEvent({
          event,
          outcome: "emitted",
          cwd: cwd(),
          ...extra,
          ...call.emittedFields?.(payload)
        });
      } catch (err) {
        logBusEvent({
          event,
          outcome: "emit_failed",
          cwd: cwd(),
          ...extra,
          error: String(err),
          ctxSource: resolution.ctxSource
        });
        if (!failureLogged) {
          failureLogged = true;
          recordStaleBusFailure(event, err);
          call.dbg?.(`${options.module}: ${event} emit failed (further failures suppressed): ${err}`);
        }
      }
    },
    reset() {
      failureLogged = false;
      unwiredLogged = false;
      disabledLogged = false;
    }
  };
}

// dist/clients/bus-publish.js
var liveEmitter = createLiveBusEmitter();
var publisher = createBusPublisher(liveEmitter, {
  module: "bus-publish"
});
var _envCache;
function isBusPublishEnabled() {
  if (_envCache === void 0) {
    _envCache = process.env.PI_LENS_BUS_PUBLISH !== "0";
  }
  return _envCache;
}

// dist/clients/format-events-publish.js
var BUS_FORMAT_QUEUED_EVENT = "pilens:format:queued";
var BUS_FORMAT_QUEUED_VERSION = 1;
var liveEmitter2 = createLiveBusEmitter();
var queuedPublisher = createBusPublisher(liveEmitter2, {
  module: "format-events-publish"
});
var startPublisher = createBusPublisher(liveEmitter2, {
  module: "format-events-publish"
});
var donePublisher = createBusPublisher(liveEmitter2, {
  module: "format-events-publish"
});
var autofixStartPublisher = createBusPublisher(liveEmitter2, {
  module: "format-events-publish"
});
function publishFormatQueued(args) {
  queuedPublisher.publish({
    event: BUS_FORMAT_QUEUED_EVENT,
    enabled: isBusPublishEnabled(),
    cwd: args.cwd,
    build: (cwd) => ({
      v: BUS_FORMAT_QUEUED_VERSION,
      source: "pi-lens",
      filePath: normalizeFilePath(args.filePath),
      cwd,
      tool: args.tool,
      kinds: args.kinds,
      ...args.ownerSessionId === void 0 ? {} : { ownerSessionId: args.ownerSessionId },
      ...args.turnIndex === void 0 ? {} : { turnIndex: args.turnIndex },
      ...args.batchId === void 0 ? {} : { batchId: args.batchId }
    }),
    emittedFields: () => ({ fileCount: 1 }),
    dbg: args.dbg
  });
}

// dist/clients/mutation-bridge.js
var MUTATION_BRIDGE_KEY = /* @__PURE__ */ Symbol.for("pi-lens:mutation-bridge");
function mutationEntryProblem(entry) {
  if (typeof entry !== "object" || entry === null)
    return "entry must be an object";
  const e = entry;
  if (typeof e["filePath"] !== "string" || e["filePath"] === "")
    return "filePath must be a non-empty string";
  const kind = e["kind"];
  if (kind !== "write" && kind !== "edit")
    return 'kind must be "edit" or "write"';
  if (e["touchedLines"] !== void 0 && !isValidRange(e["touchedLines"]))
    return "touchedLines must be 1-indexed [start, end]";
  const editRanges = e["editRanges"];
  if (editRanges !== void 0) {
    if (!Array.isArray(editRanges) || editRanges.length === 0)
      return "edit ranges must be a non-empty array";
    if (!editRanges.every(isValidRange))
      return "edit ranges must be 1-indexed [start, end] with start <= end";
  }
  if (e["consumer"] !== void 0 && typeof e["consumer"] !== "string")
    return "consumer must be a string";
  if (e["importsChanged"] !== void 0 && typeof e["importsChanged"] !== "boolean")
    return "importsChanged must be a boolean";
  if (e["deferAutofix"] !== void 0 && typeof e["deferAutofix"] !== "boolean")
    return "deferAutofix must be a boolean";
  const provenance = e["provenance"];
  if (provenance !== void 0 && provenance !== "observed" && provenance !== "settled-sweep")
    return 'provenance must be "observed" or "settled-sweep"';
  if (e["toolCallId"] !== void 0 && typeof e["toolCallId"] !== "string")
    return "toolCallId must be a string";
  return void 0;
}
function resolveReadGuardBranchEpoch(value, currentEpoch) {
  if (value === void 0)
    return void 0;
  const wellFormed = typeof value === "number" && Number.isInteger(value) && value >= 0;
  if (wellFormed && value <= currentEpoch)
    return value;
  recordDegradationOnce({
    kind: "mutation-bridge-invalid-branch-epoch",
    subject: "readGuardBranchEpoch",
    // #3677 review round 1 F3: `typeof`, never `String(value)` — a
    // null-proto object has no `toString`, and the throw dropped the whole
    // record (turn state, receipt, deferral) out of the bridge's try.
    reason: wellFormed ? `ignored a readGuardBranchEpoch above the live epoch (${value} > ${currentEpoch})` : `ignored a foreign readGuardBranchEpoch (typeof ${typeof value}) (current ${currentEpoch})`
  });
  return void 0;
}
function resolveChangedRange(classification, deps, filePath) {
  if (classification.touchedLines) {
    const [start, end] = classification.touchedLines;
    return { start, end };
  }
  if (classification.editRanges && classification.editRanges.length > 0) {
    const starts = classification.editRanges.map(([start]) => start);
    const ends = classification.editRanges.map(([, end]) => end);
    return { start: Math.min(...starts), end: Math.max(...ends) };
  }
  return { start: 1, end: Math.max(1, deps.countFileLines(filePath)) };
}
function resolveAuthorshipRanges(classification) {
  if (classification.authorshipUnknown === true)
    return void 0;
  if (classification.editRanges && classification.editRanges.length > 0)
    return classification.editRanges;
  if (classification.touchedLines)
    return [classification.touchedLines];
  return void 0;
}
function rejectedOutcome(reason, detail) {
  return { recorded: false, accepted: false, reason, detail, queued: [] };
}
var WRITER_STAGES = {
  agent: { capture: true, stamp: true, handled: true },
  drain: { capture: false, stamp: true, handled: true },
  pipeline: { capture: false, stamp: false, handled: true },
  "tool-result": { capture: false, stamp: false, handled: false }
};
function stampLiveMutation(ctx, stampReadGuard) {
  const { entry, classification, runtime, filePath } = ctx;
  const lineage = entry.lineage;
  let sessionLive = true;
  if (lineage !== void 0 && lineage.guardedWrite(filePath, () => true) !== true) {
    sessionLive = false;
    if (stampReadGuard) {
      recordDroppedRead(lineage, entry.provenance ?? classification.toolName, entry.readGuardBranchEpoch ?? lineage.branchEpoch);
    }
  }
  const stamp = sessionLive && WRITER_STAGES[ctx.writer].stamp ? resolveReadGuardBranchEpoch(entry.readGuardBranchEpoch, runtime.readGuard.currentBranchEpoch) : void 0;
  if (sessionLive && stampReadGuard)
    runStage(ctx, "stamp", () => stampReadGuardWrite(ctx, stamp));
  return { sessionLive, stamp };
}
function stampReadGuardWrite(ctx, stamp) {
  const { entry, classification, runtime, filePath } = ctx;
  {
    const authoredRanges = resolveAuthorshipRanges(classification);
    runtime.readGuard.recordWritten?.(filePath, {
      ...stamp !== void 0 && { branchEpoch: stamp },
      // A process bridge reports a mutation, not the bytes delivered to the
      // conversation. Credit authorship, but leave FileTime at its last
      // conversation-backed observation (#3865).
      stampFileTime: false,
      // Nor may it re-baseline an existing authorship over bytes it wrote
      // around (#4131, #4187 R2-4): only the observed replay had a
      // pre-write check, its tool_call's retire. The rest (a co-process
      // producer, ast_grep_replace or an LSP edit) may create a first
      // authorship; settled-sweep drift never does (#4210). A drain retired
      // a changed authorship just before it wrote: the pre-write check
      // `recordWritten` reads from an omitted flag.
      ...ctx.writer !== "drain" && {
        advanceAuthorship: entry.provenance === "observed"
      },
      // A first bridge credit is limited to the producer's reported range;
      // settled-sweep drift has no producer evidence and may not create one.
      ...authoredRanges !== void 0 && { authoredRanges },
      authorship: authoredRanges !== void 0 ? "partial" : entry.kind === "write" ? "whole-file" : "unknown",
      allowFirstAuthorship: entry.provenance !== "settled-sweep",
      // #4187 R4-1: and an observed replay advances only a path its OWN
      // call licensed at tool_call (`ReadGuard.noteCheckedPaths`), since a
      // tool writes a set wider than the one it named. An entry with no
      // call (a co-process producer, a server-initiated edit) names none.
      ...entry.toolCallId !== void 0 && { toolCallId: entry.toolCallId }
    });
  }
}
function runStage(ctx, stage, run) {
  try {
    run();
    return true;
  } catch (err) {
    ctx.deps.dbg?.(`mutation_bridge: ${stage} failed for ${ctx.filePath}: ${err}`);
    recordDegradationOnce({
      kind: "mutation-bridge-stage-failed",
      subject: stage,
      reason: `the ${stage} stage of a mutation record threw for ${ctx.filePath}; the other stages still ran: ${err}`
    });
    return false;
  }
}
function recordedRanges(ctx) {
  if (ctx.hunks === void 0) {
    const range = resolveChangedRange(ctx.classification, ctx.deps, ctx.filePath);
    return { turn: [range], receipt: range };
  }
  return {
    turn: ctx.hunks,
    receipt: ctx.hunks.length === 1 ? ctx.hunks[0] : void 0
  };
}
function applyTurnAndChangeLog(ctx, sessionLive) {
  const { entry, deps, runtime, filePath, projectRoot } = ctx;
  const ranges = recordedRanges(ctx);
  if (sessionLive) {
    runStage(ctx, "turn-state", () => {
      const cacheManager = deps.getCacheManager();
      for (const range of ranges.turn)
        cacheManager.addModifiedRange?.(filePath, range, entry.importsChanged ?? false, projectRoot, entry.sessionId ?? runtime.telemetrySessionId);
    });
  }
  if (!sessionLive && ctx.writer === "drain")
    return;
  runtime.recordProjectMutation?.({
    filePath,
    source: ctx.source,
    cwd: projectRoot,
    changedRange: ranges.receipt,
    // #4943: the writing session's change-log row (the turn-state range above
    // reads the same entry field).
    sessionId: entry.sessionId,
    onAppendError: (err) => deps.dbg?.(`mutation_bridge: change log append failed: ${err}`)
  });
  if (WRITER_STAGES[ctx.writer].handled)
    noteMutationHandled(filePath);
}
function queueDeferredMutation(ctx, sessionLive, stamp, queued) {
  const { entry, classification, runtime, filePath, projectRoot, dispatchCwd } = ctx;
  if (!sessionLive || entry.deferAutofix === false)
    return;
  for (const kind of ["autofix", "format"]) {
    const landed = runtime.deferMutation?.(
      filePath,
      dispatchCwd,
      classification.toolName,
      projectRoot,
      kind,
      // #4943: the writing session owns the record, so its own settle drains
      // it (the same owner the turn-state range above reads).
      entry.sessionId ?? runtime.telemetrySessionId,
      projectRoot,
      // #3521: the settled sweep's epoch, so a record it queues after
      // a /tree is not credited to the new branch. #3677: a value this
      // scope cannot hold is dropped (undefined), so the merge uses the
      // current epoch.
      stamp
    );
    if (landed)
      queued.push(kind);
  }
}
function runMutationBookkeeping(ctx, queued) {
  const stampReadGuard = WRITER_STAGES[ctx.writer].stamp && (ctx.deps.shouldStampReadGuard?.() ?? true);
  const { sessionLive, stamp } = stampLiveMutation(ctx, stampReadGuard);
  applyTurnAndChangeLog(ctx, sessionLive);
  runStage(ctx, "deferral", () => queueDeferredMutation(ctx, sessionLive, stamp, queued));
  return sessionLive;
}
function recordMutationOutcome(entry, deps, opts) {
  if (deps === void 0)
    return runToolResultPhase(entry);
  const problem = mutationEntryProblem(entry);
  if (problem !== void 0) {
    deps.dbg?.(`mutation_bridge: dropped malformed entry: ${problem}`);
    return rejectedOutcome("malformed", problem);
  }
  const valid = entry;
  if (!deps.isRecordable(valid.filePath)) {
    deps.dbg?.(`mutation_bridge: out of scope ${valid.filePath}`);
    return rejectedOutcome("out-of-scope", valid.filePath);
  }
  const outcome = runAdmittedMutation(valid, deps, opts);
  if (outcome.queued.length > 0)
    publishQueued(valid, deps, outcome.queued);
  return outcome;
}
function runToolResultPhase(step) {
  switch (step.phase) {
    case "capture":
      if (step.mutation && step.filePath && !step.hostFailed)
        noteAgentMutation(step.filePath, expectationFromToolInput(step.input, step.mutation.kind));
      return;
    case "handled":
      noteMutationHandled(step.filePath);
      return;
    case "stamp":
      stampToolResultWrite(step);
      return;
    case "after-analysis":
      queueAfterAnalysis(step);
  }
}
function stampToolResultWrite(step) {
  const { afterClaim, authoredRanges, filePath } = step;
  if (!step.bytesAuthored || afterClaim?.noReadGuard)
    return;
  if (afterClaim && !afterClaim.sessionLive) {
    recordDroppedRead(afterClaim.session, "tool-result", afterClaim.session.branchEpoch);
    return;
  }
  step.readGuard?.recordWritten?.(filePath, {
    authorship: step.kind === "write" ? "whole-file" : authoredRanges !== void 0 ? "partial" : "unknown",
    ...authoredRanges !== void 0 && { authoredRanges },
    ...step.stamp,
    // No second write occurred during bootstrap; its pre-image is spent.
    ...afterClaim && { preWriteBinding: void 0 },
    contentHash: step.contentHash
  });
}
function queueAfterAnalysis(step) {
  const { runtime, result, autofixMode, filePath, dispatchCwd, turnStateCwd, toolName, sessionId, resolutionBasis, analysisRootMode, getFlag, dbg } = step;
  const mayDefer = canWriteAnalysisRoot(analysisRootMode);
  let autofixNewlyQueued = false;
  if (step.sessionLive && !result.isError && step.bytesAuthored && mayDefer && autofixMode === "deferred" && nodeFs.existsSync(filePath)) {
    autofixNewlyQueued = runtime.deferMutation?.call(runtime, filePath, dispatchCwd, toolName, turnStateCwd, "autofix", sessionId, resolutionBasis, void 0, analysisRootMode) ?? false;
    dbg(`tool_result: queued deferred autofix for ${filePath}`);
  }
  let formatQueued = false;
  if (step.sessionLive && !result.isError && step.bytesAuthored && mayDefer && !getFlag("no-autoformat", filePath) && (autofixMode === "deferred" || !getFlag("immediate-format")) && nodeFs.existsSync(filePath)) {
    const isNewlyQueued = runtime.deferFormat(filePath, dispatchCwd, toolName, turnStateCwd, sessionId, resolutionBasis, analysisRootMode);
    formatQueued = true;
    dbg(`tool_result: queued deferred format for ${filePath}`);
    logLatency({
      type: "phase",
      toolName,
      filePath,
      phase: "deferred_format_queued",
      durationMs: 0,
      metadata: { cwd: dispatchCwd }
    });
    if (isNewlyQueued || autofixNewlyQueued) {
      publishDeferredQueue(step, autofixMode === "deferred" ? ["autofix", "format"] : ["format"]);
    }
  }
  if (autofixNewlyQueued && !formatQueued) {
    publishDeferredQueue(step, ["autofix"]);
  }
}
function publishDeferredQueue(step, kinds) {
  const identity = step.runtime.deferredFormatIdentity?.(step.filePath);
  publishFormatQueued({
    filePath: step.filePath,
    cwd: step.dispatchCwd,
    // The v1 `pilens:format:queued` payload declares
    // `tool: "write" | "edit"`, so a third-party tool publishes under
    // its KIND rather than its name. Widening the published field is a
    // public-API decision tracked in #2421; until then the kind is the
    // honest projection.
    tool: step.kind,
    dbg: step.dbg,
    kinds,
    ...identity === void 0 ? {} : {
      ...identity.ownerSessionId === void 0 ? {} : { ownerSessionId: identity.ownerSessionId },
      turnIndex: identity.turnIndex,
      batchId: identity.batchId
    }
  });
}
function publishQueued(entry, deps, queued) {
  const publish = deps.publishFormatQueued ?? publishFormatQueued;
  try {
    publish({
      filePath: entry.filePath,
      cwd: deps.getDispatchCwd(entry.filePath),
      tool: entry.kind,
      kinds: [...queued],
      ...deps.dbg !== void 0 && { dbg: deps.dbg }
    });
  } catch (err) {
    deps.dbg?.(`mutation_bridge: format-queued publish failed for ${entry.filePath}: ${err}`);
  }
}
function runAdmittedMutation(entry, deps, opts) {
  const writer2 = opts?.writer ?? "agent";
  if (WRITER_STAGES[writer2].capture)
    (deps.noteAgentMutation ?? noteAgentMutation)(entry.filePath);
  const classification = classifyBridgeMutation(entry);
  const ctx = {
    entry,
    classification,
    deps,
    writer: writer2,
    hunks: opts?.hunks,
    source: opts?.source ?? `agent-tool:${classification.toolName}`,
    runtime: deps.getRuntime(),
    filePath: entry.filePath,
    projectRoot: deps.getProjectRoot(),
    dispatchCwd: deps.getDispatchCwd(entry.filePath)
  };
  const queued = [];
  let sessionLive = true;
  try {
    sessionLive = runMutationBookkeeping(ctx, queued);
  } catch (err) {
    deps.dbg?.(`mutation_bridge: recording failed for ${ctx.filePath}: ${err}`);
    return {
      recorded: false,
      accepted: false,
      reason: "bookkeeping-error",
      detail: `${err}`,
      queued
    };
  }
  if (entry.toolCallId !== void 0)
    ctx.runtime.noteCallWrite?.(entry.toolCallId, ctx.filePath);
  const accepted = sessionLive || opts?.rejectStaleLineage !== true;
  return accepted ? { recorded: true, accepted: true, queued } : { recorded: true, accepted: false, reason: "stale-lineage", queued };
}
function getMutationBridge() {
  const candidate = getProcessBridge(MUTATION_BRIDGE_KEY, 1);
  return typeof candidate?.recordMutation === "function" ? candidate : void 0;
}

// dist/clients/lsp-mutation.js
var noBridgeDbgLogged = false;
function resetLspMutationNoBridgeDbgLatch() {
  noBridgeDbgLogged = false;
}
var MAX_SAMPLES = 100;
var MAX_SUMMARIES_PER_CONTEXT = 100;
function newLspMutationCorrelationId(toolCallId) {
  return getReadGuardCorrelationId(toolCallId ? { toolCallId } : {});
}
function allResults(options) {
  return options.results ?? [];
}
function combineResults(results) {
  const files = /* @__PURE__ */ new Set();
  const fileDetails = [];
  const appliedIndexes = [];
  const paths = [];
  let requestedTotal = 0;
  let appliedTotal = 0;
  let textEdits = 0;
  let create = 0;
  let rename = 0;
  let deleteCount = 0;
  for (const result of results) {
    requestedTotal += result.operationTotal;
    appliedTotal += result.appliedOperationTotal;
    textEdits += result.operationCounts.textEdits;
    create += result.operationCounts.create;
    rename += result.operationCounts.rename;
    deleteCount += result.operationCounts.delete;
    for (const index of result.appliedOperationIndexes)
      appliedIndexes.push(index);
    for (const file of result.files) {
      if (!files.has(file)) {
        files.add(file);
        paths.push(file);
      }
    }
    fileDetails.push(...result.fileDetails);
  }
  return {
    requestedTotal,
    appliedTotal,
    appliedIndexes,
    files: [...files],
    fileDetails,
    textEdits,
    create,
    rename,
    delete: deleteCount,
    paths
  };
}
function uniqueDetails(files, fileDetails) {
  const byPath = /* @__PURE__ */ new Map();
  const keyMemo = /* @__PURE__ */ new Map();
  const keyFor = (filePath) => {
    let key = keyMemo.get(filePath);
    if (key === void 0) {
      key = normalizeMapKey(path4.resolve(filePath));
      keyMemo.set(filePath, key);
    }
    return key;
  };
  for (const detail of fileDetails) {
    const key = keyFor(detail.filePath);
    const previous = byPath.get(key);
    if (!previous) {
      byPath.set(key, {
        ...detail,
        ranges: detail.ranges ?? (detail.range ? [detail.range] : void 0)
      });
      continue;
    }
    byPath.set(key, {
      filePath: previous.filePath,
      range: previous.range && detail.range ? {
        start: Math.min(previous.range.start, detail.range.start),
        end: Math.max(previous.range.end, detail.range.end)
      } : previous.range ?? detail.range,
      ranges: [
        ...previous.ranges ?? (previous.range ? [previous.range] : []),
        ...detail.ranges ?? (detail.range ? [detail.range] : [])
      ],
      authorshipUnknown: previous.authorshipUnknown === true || detail.authorshipUnknown === true,
      importsChanged: previous.importsChanged || detail.importsChanged
    });
  }
  return files.map((filePath) => byPath.get(keyFor(filePath)) ?? {
    filePath,
    // Resource operations have no already-computed text range. A small
    // range is still enough to invalidate the touched-file turn state;
    // never synchronously re-read the whole file here.
    range: { start: 1, end: 1 },
    authorshipUnknown: true,
    importsChanged: true
  });
}
function lspMutationEntry(context, filePath, detail) {
  const known = detail.authorshipUnknown !== true;
  const editRanges = detail.ranges && known ? detail.ranges.map(({ start, end }) => [start, end]) : detail.range && known ? [[detail.range.start, detail.range.end]] : void 0;
  return {
    filePath,
    kind: "edit",
    ...detail.range !== void 0 && {
      touchedLines: [detail.range.start, detail.range.end]
    },
    ...!known && { authorshipUnknown: true },
    ...editRanges !== void 0 ? { editRanges } : {},
    ...context.sessionId !== void 0 && { sessionId: context.sessionId },
    consumer: context.tool,
    // The server computed the bytes and the call's own `tool_call` retire
    // licenses the advance (#3525, #4187 R4-1): an observed write.
    provenance: "observed",
    // The tsserver organize-imports or add-import case is exactly the
    // import-changing one (#2450 review round 2, F1).
    importsChanged: detail.importsChanged ?? true,
    // An LSP-applied edit queues no deferred autofix or format pass (#2450
    // review round 2, F3).
    deferAutofix: false,
    ...context.session && { lineage: context.session },
    ...context.toolCallId !== void 0 && {
      toolCallId: context.toolCallId
    }
  };
}
function directBookkeepingDeps(context, runtime, cacheManager) {
  const readGuard = context.readGuard;
  return {
    getRuntime: () => ({
      turnIndex: runtime.turnIndex ?? 0,
      telemetrySessionId: runtime.telemetrySessionId,
      readGuard: {
        // An LSP entry names no `readGuardBranchEpoch`, so the seam never
        // compares against this.
        currentBranchEpoch: 0,
        ...readGuard !== void 0 && {
          recordWritten: (filePath, opts) => readGuard.recordWritten(filePath, opts)
        }
      },
      ...runtime.recordProjectMutation !== void 0 && {
        recordProjectMutation: (args) => runtime.recordProjectMutation?.(args)
      },
      ...runtime.noteCallWrite !== void 0 && {
        noteCallWrite: (toolCallId, filePath) => runtime.noteCallWrite?.(toolCallId, filePath)
      }
    }),
    getCacheManager: () => ({
      addModifiedRange: (filePath, range, importsChanged, cwd, sessionId) => cacheManager.addModifiedRange(filePath, range, importsChanged, cwd, sessionId ?? void 0, void 0, runtime.projectRoot ?? context.cwd)
    }),
    getProjectRoot: () => context.cwd,
    getDispatchCwd: () => context.cwd,
    // Every detail carries a range (`uniqueDetails`), so the seam never
    // counts lines; a resource operation must not re-read the file.
    countFileLines: () => 1,
    // `bookkeepLspMutation` applied `context.isRecordable` already.
    isRecordable: () => true,
    shouldStampReadGuard: () => readGuard !== void 0,
    noteAgentMutation: () => void 0,
    ...context.dbg !== void 0 && { dbg: context.dbg }
  };
}
function bookkeepLspMutation(context, files, fileDetails) {
  const details = uniqueDetails(files, fileDetails);
  const runtime = context.runtime;
  const cacheManager = context.cacheManager;
  const deps = runtime && cacheManager ? directBookkeepingDeps(context, runtime, cacheManager) : void 0;
  for (const detail of details) {
    const filePath = path4.resolve(detail.filePath);
    if (context.isRecordable && !context.isRecordable(filePath)) {
      context.dbg?.(`lsp mutation not recordable, skipping ${filePath}`);
      continue;
    }
    let sessionLive;
    if (deps) {
      recordMutationOutcome(lspMutationEntry(context, filePath, detail), deps, {
        source: context.source
      });
      sessionLive = !context.session || context.session.isCurrent();
    } else {
      sessionLive = !context.session || context.session.guardedWrite(filePath, () => true) !== void 0;
      if (sessionLive)
        stampFallbackReadGuard(context, filePath, detail);
      recordThroughBridge(context, filePath, detail);
    }
    if (sessionLive && context.recordAutofix && context.source === "autofix") {
      const key = normalizeMapKey(filePath);
      const seen = context.autofixRecordedPaths ?? new BoundedSet(MAX_SAMPLES);
      context.autofixRecordedPaths = seen;
      if (!seen.has(key)) {
        seen.add(key);
        context.recordAutofix(filePath);
      }
    }
  }
  if (context.publishFilesTouched && files.length > 0) {
    context.publishFilesTouched(files);
  }
}
function stampFallbackReadGuard(context, filePath, detail) {
  if (!context.readGuard)
    return;
  try {
    context.readGuard.recordWritten(filePath, {
      stampFileTime: false,
      advanceAuthorship: true,
      ...detail.authorshipUnknown !== true && detail.ranges !== void 0 && {
        authorship: "partial",
        authoredRanges: detail.ranges.map(({ start, end }) => [start, end])
      },
      ...detail.authorshipUnknown === true && { authorship: "unknown" },
      ...context.toolCallId !== void 0 && {
        toolCallId: context.toolCallId
      }
    });
  } catch (err) {
    context.dbg?.(`lsp mutation read-guard stamp failed for ${filePath}: ${err}`);
  }
}
function recordThroughBridge(context, filePath, detail) {
  const bridge = getMutationBridge();
  if (!bridge) {
    recordDegradationOnce({
      kind: "lsp-mutation-bridge-unmounted",
      subject: "lsp-mutation:no-bridge",
      reason: "workspace/applyEdit bookkeeping fell back to the mutation bridge, but no bridge is mounted in this process (e.g. the MCP server, which never runs pi's extension activation) \u2014 the write is unrecorded (no read-guard stamp, no turn-state entry, no change-log receipt)."
    });
    if (!noBridgeDbgLogged) {
      noBridgeDbgLogged = true;
      context.dbg?.(`lsp mutation bridge unavailable, dropping bookkeeping for ${filePath}`);
    }
    return;
  }
  try {
    if (bridge.recordMutation(lspMutationEntry(context, filePath, detail)))
      return;
    context.dbg?.(`lsp mutation bridge dropped ${filePath} (recordMutation() returned false \u2014 see the mutation_bridge debug output for the reason: malformed entry, out-of-scope path, or a bookkeeping error)`);
  } catch (err) {
    context.dbg?.(`lsp mutation bridge fallback failed for ${filePath}: ${err}`);
  }
}
function telemetryFor(context, options) {
  const combined = combineResults(allResults(options));
  const requestedTotal = options.requestedTotal ?? combined.requestedTotal;
  const appliedTotal = combined.appliedTotal;
  const requestedIndexes = Array.from({ length: Math.min(requestedTotal, MAX_SAMPLES) }, (_, index) => index);
  const rejectedTotal = Math.max(0, requestedTotal - appliedTotal);
  const rejectedReasons = Array.from({ length: Math.min(rejectedTotal, MAX_SAMPLES) }, (_, index) => ({ index, code: "write_failed" }));
  const status = options.status ?? (appliedTotal > 0 ? "success" : "skipped");
  const editBatchSummary = createReadGuardEditBatchSummary({
    requestedIndexes,
    requestedTotal,
    resolvedIndexes: requestedIndexes,
    resolvedTotal: requestedTotal,
    rejectedReasons,
    rejectedTotal,
    appliedIndexes: combined.appliedIndexes,
    appliedTotal,
    participantIds: [context.correlationId],
    participantTotal: 1,
    commitStatus: status === "failed" ? "failed" : appliedTotal > 0 ? "committed" : "no_changes",
    terminalStatus: status
  });
  return {
    editBatchSummary,
    operationCounts: {
      requested: requestedTotal,
      applied: appliedTotal,
      textEdits: combined.textEdits,
      create: combined.create,
      rename: combined.rename,
      delete: combined.delete
    },
    sampledPaths: combined.paths.slice(0, MAX_SAMPLES),
    sampledPathsTotal: combined.paths.length,
    sampledPathsTruncated: combined.paths.length > MAX_SAMPLES,
    considered: options.considered,
    completed: options.completed,
    failedCount: options.failedCount
  };
}
function recordLspMutation(context, options = {}) {
  const results = allResults(options);
  const combined = combineResults(results);
  if (options.bookkeep !== false && combined.files.length > 0) {
    bookkeepLspMutation(context, combined.files, combined.fileDetails);
  }
  const telemetry = telemetryFor(context, options);
  if (context.emitSummary !== false) {
    const summaryCount = context.summaryCount ?? 0;
    context.summaryEmitted = true;
    if (summaryCount < MAX_SUMMARIES_PER_CONTEXT) {
      context.summaryCount = summaryCount + 1;
      logReadGuardEvent({
        event: "edit_batch_summary",
        correlationId: context.correlationId,
        filePath: combined.files[0] ?? context.cwd,
        metadata: {
          tool: context.tool,
          source: context.source,
          outcome: telemetry.editBatchSummary.terminalStatus,
          // The outer correlation identifies the soliciting tool call; the
          // bounded sequence distinguishes multiple applyEdit requests within it.
          summaryIndex: summaryCount,
          editBatchSummary: telemetry.editBatchSummary,
          operationCounts: telemetry.operationCounts,
          sampledPaths: telemetry.sampledPaths,
          sampledPathsTotal: telemetry.sampledPathsTotal,
          sampledPathsTruncated: telemetry.sampledPathsTruncated,
          considered: telemetry.considered,
          completed: telemetry.completed,
          failedCount: telemetry.failedCount
        }
      });
    } else if (!context.summaryOverflowed) {
      context.summaryOverflowed = true;
      logReadGuardEvent({
        event: "edit_batch_summary_overflow",
        correlationId: context.correlationId,
        filePath: combined.files[0] ?? context.cwd,
        metadata: {
          tool: context.tool,
          source: context.source,
          summaryLimit: MAX_SUMMARIES_PER_CONTEXT,
          suppressedSummaries: "one or more"
        }
      });
    }
  }
  return telemetry;
}
function recordLspMutationOutcome(context, status) {
  return recordLspMutation(context, { status, requestedTotal: 0 });
}

// dist/clients/lsp/aggregation.js
async function raceToCompletion(promises2, shouldComplete, options = { timeoutMs: 1500 }) {
  const results = [];
  results.length = promises2.length;
  results.fill(void 0);
  let graceTimer;
  let auxGraceTimer;
  let completed = false;
  let remaining = promises2.length;
  const descriptors = options.descriptors ?? [];
  const hasAuxiliaries = descriptors.some((d) => isAuxiliary(d));
  const auxIndices = hasAuxiliaries ? new Set(descriptors.map((d, i) => isAuxiliary(d) ? i : -1).filter((i) => i >= 0)) : /* @__PURE__ */ new Set();
  const languageCount = promises2.length - auxIndices.size;
  let languageRemaining = languageCount;
  let auxGraceStarted = false;
  return new Promise((resolve6) => {
    const timeout = setTimeout(() => {
      completed = true;
      if (graceTimer)
        clearTimeout(graceTimer);
      if (auxGraceTimer)
        clearTimeout(auxGraceTimer);
      resolve6(results.filter((r) => r !== void 0));
    }, timerDelay(options.timeoutMs));
    const finalize = () => {
      if (completed)
        return;
      completed = true;
      clearTimeout(timeout);
      if (graceTimer)
        clearTimeout(graceTimer);
      if (auxGraceTimer)
        clearTimeout(auxGraceTimer);
      resolve6(results.filter((r) => r !== void 0));
    };
    const startAuxGrace = () => {
      if (auxGraceStarted || completed)
        return;
      auxGraceStarted = true;
      const ceilingMs = options.auxGraceMs ?? 500;
      const pendingAuxBudgets = [...auxIndices].filter((i) => results[i] === void 0).map((i) => descriptors[i]?.budgetMs).filter((b) => typeof b === "number" && b >= 0);
      const graceMs = pendingAuxBudgets.length > 0 ? Math.min(ceilingMs, Math.max(...pendingAuxBudgets)) : ceilingMs;
      if (graceMs <= 0) {
        finalize();
        return;
      }
      auxGraceTimer = setTimeout(() => finalize(), graceMs);
    };
    const check = () => {
      if (completed)
        return;
      if (remaining === 0) {
        finalize();
        return;
      }
      if (hasAuxiliaries && languageRemaining === 0 && !auxGraceStarted) {
        startAuxGrace();
      }
      const collected = results.filter((r) => r !== void 0);
      if (shouldComplete(collected)) {
        if (options.graceMs !== void 0 && options.graceMs > 0 && !graceTimer) {
          graceTimer = setTimeout(() => finalize(), options.graceMs);
        } else if (auxGraceStarted) {
        } else if (!hasAuxiliaries || languageRemaining === 0) {
          finalize();
        }
      }
    };
    for (let i = 0; i < promises2.length; i++) {
      const index = i;
      const isAux = auxIndices.has(index);
      promises2[i].then((result) => {
        if (!completed) {
          results[index] = result;
          remaining--;
          if (!isAux)
            languageRemaining--;
          check();
        }
      }).catch(() => {
        if (!completed) {
          remaining--;
          if (!isAux)
            languageRemaining--;
          check();
        }
      });
    }
  });
}

// dist/clients/lsp/diagnostic-binding.js
import * as fs4 from "node:fs";
var TOUCH_INCONCLUSIVE_REASON_PHRASE = {
  "notify-write": "the document write did not finish within its budget",
  "diagnostics-wait": "no document diagnostics arrived within the wait budget",
  "server-loading": "the language server is still loading",
  "server-load-failed": "the language server failed to load",
  mixed: "the document write and diagnostics wait did not both finish",
  "primary-unavailable": "no primary language server answered",
  "server-progress": "the language server is still checking"
};
function resolveTouchVerdict(input) {
  const unavailableIds = [...new Set(input.unavailablePrimaryServerIds ?? [])];
  if (unavailableIds.length > 0) {
    const disabledIds = [...new Set(input.disabledPrimaryServerIds ?? [])];
    return {
      inconclusive: true,
      inconclusiveServerIds: unavailableIds,
      inconclusiveReason: "primary-unavailable",
      ...disabledIds.length > 0 && { disabledPrimaryServerIds: disabledIds },
      ...input.primaryUnavailableCause !== void 0 && {
        primaryUnavailableCause: input.primaryUnavailableCause
      }
    };
  }
  const progressIds = [...new Set(input.progressServerIds ?? [])];
  if (progressIds.length > 0) {
    return {
      inconclusive: true,
      inconclusiveServerIds: progressIds,
      inconclusiveReason: "server-progress"
    };
  }
  const notifyIds = [...new Set(input.primaryNotifyWriteTimedOutServerIds)];
  const waitIds = input.diagnosticsTimedOut ? [...new Set(input.diagnosticsUnansweredServerIds)] : [];
  if (notifyIds.length === 0 && !input.diagnosticsTimedOut) {
    return { inconclusive: false };
  }
  const serverIds = [.../* @__PURE__ */ new Set([...notifyIds, ...waitIds])];
  const loadingIds = new Set(input.loadingServerIds ?? []);
  const failedIds = new Set(input.loadFailedServerIds ?? []);
  const lapsedNotReady = waitIds.length > 0 && waitIds.every((id) => loadingIds.has(id) || failedIds.has(id));
  const lapsedLoadFailed = lapsedNotReady && waitIds.some((id) => failedIds.has(id));
  const reason = notifyIds.length > 0 && input.diagnosticsTimedOut ? "mixed" : notifyIds.length > 0 ? "notify-write" : lapsedLoadFailed ? "server-load-failed" : lapsedNotReady ? "server-loading" : "diagnostics-wait";
  return {
    inconclusive: true,
    ...serverIds.length > 0 && { inconclusiveServerIds: serverIds },
    inconclusiveReason: reason,
    ...reason === "server-load-failed" && input.loadFailureDetail !== void 0 && {
      inconclusiveDetail: input.loadFailureDetail
    }
  };
}
var PRIMARY_UNAVAILABLE_CAUSE = {
  unstarted: "it could not be started, or was still starting",
  trustRefused: "it was refused because the project is not trusted",
  disabled: "it is disabled in config by lsp.disabledServers",
  disabledFallback: "it is disabled in config by lsp.disabledServers, and its fallback could not be started, or was still starting",
  either: "it could not be started, was still starting, or is disabled in config by lsp.disabledServers",
  eitherTrust: "it was refused because the project is not trusted, could not be started, was still starting, or is disabled in config by lsp.disabledServers"
};
function primaryUnavailableCause(serverIds, disabledServerIds, fallbackServerIds = [], trustRefusedServerIds = /* @__PURE__ */ new Set()) {
  const wasRefused = (id) => trustRefusedServerIds.has(id);
  if (serverIds.some(wasRefused))
    return serverIds.every(wasRefused) ? "trustRefused" : "eitherTrust";
  const disabled = new Set(disabledServerIds);
  if (disabled.size === 0)
    return "unstarted";
  if (serverIds.every((id) => disabled.has(id)))
    return "disabled";
  const fallback = new Set(fallbackServerIds);
  return serverIds.every((id) => disabled.has(id) || fallback.has(id)) ? "disabledFallback" : "either";
}
function combinePrimaryUnavailableCauses(causes) {
  const distinct = new Set(causes);
  if (distinct.size === 0)
    return void 0;
  if (distinct.size === 1)
    return [...distinct][0];
  return distinct.has("trustRefused") || distinct.has("eitherTrust") ? "eitherTrust" : "either";
}
function touchCoverageGap(result) {
  return result?.unconfirmedServerIds ?? [];
}
function touchCompletedConfirmationPolicy(result) {
  return result?.confirmation === "confirmed" || result?.confirmation === "partial";
}
function touchPrimaryAnswered(result) {
  if (typeof result?.primaryAnswered === "boolean")
    return result.primaryAnswered;
  return touchCompletedConfirmationPolicy(result);
}
function auxiliaryPublicationEvidence({ bindingMatchesContent, baseline, currentPathVersion, raced = true, earlierSendMayAnswer }) {
  return bindingMatchesContent || earlierSendMayAnswer !== true && raced && Number.isFinite(baseline) && currentPathVersion !== void 0 && currentPathVersion > baseline;
}
function auxiliaryCoverageGap(evidence) {
  return evidence.filter((aux) => aux.outcome !== "answered" && aux.publishedThisContent !== true).map((aux) => aux.serverId);
}
function hashDiagnosticContent(content) {
  return hashContentBytes(Buffer.from(content, "utf8"));
}
function composeBoundToCurrentDisk(values) {
  if (values.some((v) => v === false))
    return false;
  if (values.every((v) => v === "unknown")) {
    return "unknown";
  }
  return true;
}
function warmAnswerBinding(answer) {
  const wire = answer.binding;
  const fields = typeof wire === "object" && wire !== null ? wire : {};
  const verdict = fields.boundToCurrentDisk;
  return {
    ...typeof fields.contentHash === "string" && {
      contentHash: fields.contentHash
    },
    boundToCurrentDisk: verdict === true || verdict === false || verdict === "unknown" ? verdict : false
  };
}
function bindingStateLabel(value) {
  if (value === true)
    return "bound";
  if (value === false)
    return "mismatch";
  return "unknown";
}
function readBoundToCurrentDisk(rawDiags) {
  return rawDiags?.binding?.boundToCurrentDisk;
}
var DISK_BINDING_MEMO_MAX = 4096;
function createDiskBindingCache() {
  const diskHashByPath = new PathKeyedMap(normalizeEphemeralMapKey);
  return {
    boundToCurrentDisk(filePath, stored) {
      if (stored.contentHash === void 0)
        return "unknown";
      let stat2;
      try {
        stat2 = fs4.statSync(filePath);
      } catch {
        return "unknown";
      }
      let cached = diskHashByPath.get(filePath);
      if (!cached || cached.mtimeMs !== stat2.mtimeMs || cached.size !== stat2.size) {
        let diskHash;
        try {
          diskHash = hashDiagnosticContent(fs4.readFileSync(filePath, "utf-8"));
        } catch {
          return "unknown";
        }
        cached = { mtimeMs: stat2.mtimeMs, size: stat2.size, hash: diskHash };
        if (diskHashByPath.size >= DISK_BINDING_MEMO_MAX) {
          diskHashByPath.clear();
        }
        diskHashByPath.set(filePath, cached);
      }
      return cached.hash === stored.contentHash;
    }
  };
}

// dist/clients/lsp/edits.js
import fs5 from "node:fs/promises";
import { readFileSync as readFileSync4, realpathSync, statSync as statSync5 } from "node:fs";
import path5 from "node:path";
import { URL } from "node:url";

// dist/clients/lsp/position-encoding.js
var ADVERTISED_POSITION_ENCODINGS = [
  "utf-16",
  "utf-8"
];
function negotiatePositionEncoding(serverCapabilities) {
  const raw = serverCapabilities?.positionEncoding;
  if (raw === "utf-8" || raw === "utf-16" || raw === "utf-32")
    return raw;
  return "utf-16";
}
function convertCharacterOffset(encoding, lineText, utf16Character) {
  if (encoding === "utf-16")
    return utf16Character;
  if (utf16Character <= 0)
    return 0;
  const clamped = Math.min(utf16Character, lineText.length);
  const prefix = lineText.slice(0, clamped);
  if (encoding === "utf-8")
    return Buffer.byteLength(prefix, "utf8");
  return [...prefix].length;
}
function characterOffsetFromEncoding(encoding, lineText, encodingCharacter) {
  if (encoding === "utf-16")
    return encodingCharacter;
  if (encodingCharacter <= 0)
    return 0;
  if (encoding === "utf-8") {
    const buffer = Buffer.from(lineText, "utf8");
    let target = Math.min(encodingCharacter, buffer.length);
    while (target > 0 && ((buffer[target] ?? 0) & 192) === 128)
      target -= 1;
    return buffer.toString("utf8", 0, target).length;
  }
  let seen = 0;
  let offset = 0;
  while (offset < lineText.length && seen < encodingCharacter) {
    const code = lineText.charCodeAt(offset);
    const next = offset + 1 < lineText.length ? lineText.charCodeAt(offset + 1) : 0;
    const isPair = code >= 55296 && code <= 56319 && next >= 56320 && next <= 57343;
    offset += isPair ? 2 : 1;
    seen += 1;
  }
  return offset;
}

// dist/clients/write-source-file.js
function refuseOutOfRootWrites(filePaths, sessionRoot, writer2) {
  return filePaths.filter((filePath) => {
    const mode = resolveAnalysisRoot(filePath, sessionRoot);
    if (canWriteAnalysisRoot(mode))
      return false;
    recordDegradationOnce({
      kind: "adopted-root-writer-skipped",
      subject: `${filePath}:${writer2}`,
      reason: `${writer2} refused: the file's identity is outside the session's writable roots (${mode})`,
      metadata: { writer: writer2, mode }
    });
    return true;
  });
}
async function writeSourceFile(target, write) {
  const exit = await withHostFileMutationQueues(target.filePaths, async () => {
    try {
      return { ok: true, value: await write() };
    } catch (error) {
      return { ok: false, error };
    }
  });
  await target.record(exit);
  if (!exit.ok)
    throw exit.error;
  return exit.value;
}

// dist/clients/lsp/watch-queue.js
var WATCH_DEBOUNCE_MS = 100;
var FILE_CREATED = 1;
var FILE_CHANGED = 2;
var FILE_DELETED = 3;
var WATCH_BIRTH_MARGIN_MS = 100;
function watchedTypeForOpen(birthtimeMs, clientStartedAtMs = Number.POSITIVE_INFINITY) {
  return birthtimeMs >= clientStartedAtMs - WATCH_BIRTH_MARGIN_MS ? FILE_CREATED : FILE_CHANGED;
}
var WatchedFilesQueue = class {
  flushFn;
  debounceMs;
  onCreated;
  // uri → latest FileChangeType. A Map collapses repeated events for the same
  // URI (last-type-wins, except Created is never downgraded to Changed inside
  // one window — #4320) while preserving first-seen insertion order.
  pending = /* @__PURE__ */ new Map();
  timer = null;
  constructor(flushFn, debounceMs = WATCH_DEBOUNCE_MS, onCreated) {
    this.flushFn = flushFn;
    this.debounceMs = debounceMs;
    this.onCreated = onCreated;
  }
  /** Queue a change; arms the debounce timer if not already pending. */
  enqueue(uri, type) {
    const held = this.pending.get(uri);
    this.pending.set(uri, held === FILE_CREATED && type === FILE_CHANGED ? FILE_CREATED : type);
    if (this.timer)
      return;
    this.timer = setTimeout(() => this.flush(), this.debounceMs);
    this.timer.unref?.();
  }
  /** Emit all queued changes as one notification (no-op when empty). */
  flush() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.pending.size === 0)
      return;
    const changes = [...this.pending.entries()].map(([uri, type]) => ({ uri, type }));
    this.pending.clear();
    this.flushFn(changes);
    const created = changes.flatMap((change) => change.type === FILE_CREATED ? [change.uri] : []);
    if (created.length > 0)
      this.onCreated?.(created);
  }
  /**
   * #4320: send now when a Created is waiting, so a read that follows is
   * answered by a server that has heard of the new path. Leaves a queue of
   * edits alone to coalesce as usual.
   */
  flushIfCreated() {
    for (const type of this.pending.values()) {
      if (type === FILE_CREATED) {
        this.flush();
        return;
      }
    }
  }
  /** Drop the timer + any queued changes without emitting (client teardown). */
  cancel() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.pending.clear();
  }
  /** Number of distinct URIs currently queued (for tests/introspection). */
  get size() {
    return this.pending.size;
  }
};

// dist/clients/lsp/edits.js
var WorkspaceEditRefusedError = class extends Error {
  paths;
  constructor(paths) {
    super(`workspace edit refused: ${paths.join(", ")} ${paths.length === 1 ? "is" : "are"} outside the session's writable roots`);
    this.paths = paths;
    this.name = "WorkspaceEditRefusedError";
  }
};
var StaleWorkspaceEditContentError = class extends Error {
};
function refuseStaleWorkspaceEdit(filePath, why) {
  incrementDegradationCount({
    kind: "lsp-edit-stale-content",
    subject: filePath,
    reason: `${why}; the edit was not applied`
  });
  throw new StaleWorkspaceEditContentError(`stale text document content for ${filePath}: ${why}`);
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isPosition(value) {
  return isRecord(value) && Number.isFinite(value.line) && Number.isInteger(value.line) && value.line >= 0 && Number.isFinite(value.character) && Number.isInteger(value.character) && value.character >= 0;
}
function comparePosition(a, b) {
  return a.line === b.line ? a.character - b.character : a.line - b.line;
}
function isRange(value) {
  if (!isRecord(value) || !isPosition(value.start) || !isPosition(value.end)) {
    return false;
  }
  return comparePosition(value.start, value.end) <= 0;
}
function isTextEdit(value) {
  return isRecord(value) && isRange(value.range) && typeof value.newText === "string";
}
function parseTextEdits(value, context) {
  if (!Array.isArray(value))
    throw new Error(`${context}.edits must be an array`);
  if (!value.every(isTextEdit))
    throw new Error(`malformed text edit in ${context}`);
  return value;
}
function parseVersion(value, context) {
  if (value === void 0 || value === null)
    return value;
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < 0) {
    throw new Error(`${context}.version must be a nonnegative integer or null`);
  }
  return value;
}
function parseResourceOptions(value, kind) {
  if (value === void 0)
    return void 0;
  if (!isRecord(value))
    throw new Error(`${kind}.options must be an object`);
  const allowed = new Set(kind === "delete" ? ["ignoreIfNotExists", "recursive"] : ["overwrite", "ignoreIfExists"]);
  for (const key of Object.keys(value)) {
    if (!allowed.has(key) || typeof value[key] !== "boolean") {
      throw new Error(`invalid ${kind}.options.${key}`);
    }
  }
  if (kind !== "delete" && value.ignoreIfNotExists !== void 0) {
    throw new Error(`${kind} does not support ignoreIfNotExists`);
  }
  if (kind === "delete" && value.overwrite !== void 0) {
    throw new Error(`delete does not support overwrite`);
  }
  return value;
}
function parseTextDocumentEdit(value, context) {
  if (!isRecord(value) || !isRecord(value.textDocument))
    return null;
  if (typeof value.textDocument.uri !== "string") {
    throw new Error(`${context}.textDocument.uri must be a string`);
  }
  const version = parseVersion(value.textDocument.version, `${context}.textDocument`);
  return {
    textDocument: { uri: value.textDocument.uri, version },
    edits: parseTextEdits(value.edits, context)
  };
}
function parseWorkspaceEdit(edit) {
  if (!isRecord(edit))
    throw new Error("workspace edit must be an object");
  if (edit.changes !== void 0) {
    if (!isRecord(edit.changes))
      throw new Error("workspace edit changes must be an object");
    for (const [uri, edits] of Object.entries(edit.changes)) {
      if (typeof uri !== "string")
        throw new Error("workspace edit URI must be a string");
      parseTextEdits(edits, `changes[${uri}]`);
    }
  }
  if (edit.documentChanges !== void 0 && !Array.isArray(edit.documentChanges)) {
    throw new Error("workspace edit documentChanges must be an array");
  }
  for (const [index, change] of (edit.documentChanges ?? []).entries()) {
    const text = parseTextDocumentEdit(change, `documentChanges[${index}]`);
    if (text)
      continue;
    if (!isRecord(change) || typeof change.kind !== "string") {
      throw new Error(`malformed documentChanges[${index}]`);
    }
    switch (change.kind) {
      case "create":
        if (typeof change.uri !== "string")
          throw new Error("create.uri must be a string");
        parseResourceOptions(change.options, "create");
        break;
      case "rename":
        if (typeof change.oldUri !== "string" || typeof change.newUri !== "string") {
          throw new Error("rename requires oldUri and newUri strings");
        }
        parseResourceOptions(change.options, "rename");
        break;
      case "delete":
        if (typeof change.uri !== "string")
          throw new Error("delete.uri must be a string");
        parseResourceOptions(change.options, "delete");
        break;
      default:
        throw new Error(`unsupported workspace resource operation: ${change.kind}`);
    }
  }
  return edit.documentChanges !== void 0 ? { changes: {}, documentChanges: edit.documentChanges } : { changes: edit.changes ?? {}, documentChanges: [] };
}
function formatRange(range) {
  return `${range.start.line + 1}:${range.start.character + 1}-${range.end.line + 1}:${range.end.character + 1}`;
}
function rangesOverlap(a, b) {
  return comparePosition(a.start, b.end) < 0 && comparePosition(b.start, a.end) < 0;
}
function positionsEqual(a, b) {
  return a.line === b.line && a.character === b.character;
}
function isEmptyRange(range) {
  return positionsEqual(range.start, range.end);
}
function sortEditsForApplication(edits) {
  return edits.map((edit, index) => ({ edit, index })).sort((a, b) => {
    const startDelta = comparePosition(b.edit.range.start, a.edit.range.start);
    if (startDelta !== 0)
      return startDelta;
    const endDelta = comparePosition(b.edit.range.end, a.edit.range.end);
    if (endDelta !== 0)
      return endDelta;
    return b.index - a.index;
  }).map(({ edit }) => edit);
}
function validateTextEdits(edits) {
  const unique = [];
  const seen = /* @__PURE__ */ new Set();
  for (const edit of edits) {
    if (!isEmptyRange(edit.range)) {
      const key = textEditKey("", edit);
      if (seen.has(key))
        continue;
      seen.add(key);
    }
    unique.push(edit);
  }
  const ordered = sortEditsForApplication(unique);
  for (let index = 0; index < ordered.length - 1; index++) {
    const later = ordered[index]?.range;
    const earlier = ordered[index + 1]?.range;
    if (later && earlier && comparePosition(earlier.end, later.start) > 0) {
      throw new Error(`overlapping LSP edits: ${formatRange(earlier)} conflicts with ${formatRange(later)}`);
    }
  }
  return unique;
}
function utf16Position(content, position, encoding) {
  const line = lineTextAt(content, position.line);
  const wireLength = convertCharacterOffset(encoding, line, line.length);
  const hasTrailingCR = line.endsWith("\r");
  const clampedLength = hasTrailingCR ? line.length - 1 : line.length;
  const clampedWireLength = hasTrailingCR ? wireLength - 1 : wireLength;
  if (position.character > clampedWireLength) {
    return { line: position.line, character: clampedLength };
  }
  if (encoding === "utf-16")
    return position;
  for (let offset = 0; offset <= line.length; offset++) {
    if (encoding === "utf-32" && offset > 0 && offset < line.length) {
      const previous = line.charCodeAt(offset - 1);
      const current = line.charCodeAt(offset);
      if (previous >= 55296 && previous <= 56319 && current >= 56320 && current <= 57343)
        continue;
    }
    if (convertCharacterOffset(encoding, line, offset) === position.character) {
      return { line: position.line, character: offset };
    }
  }
  throw new Error(`text edit character ${position.character} is not a ${encoding} boundary`);
}
function normalizeTextEditsForContent(content, edits, encoding) {
  const lines = content.split("\n");
  const lastLine = Math.max(0, lines.length - 1);
  const clamp = (position) => {
    if (position.line >= lines.length) {
      return { line: lastLine, character: (lines[lastLine] ?? "").length };
    }
    return utf16Position(content, position, encoding);
  };
  const converted = edits.map((edit) => {
    const start = clamp(edit.range.start);
    const end = clamp(edit.range.end);
    if (comparePosition(start, end) > 0)
      throw new Error("text edit range is out of order");
    return {
      ...edit,
      range: { start, end },
      newText: restoreLineEndings(normalizeToLF(edit.newText), lineEndingAtLine(lines, start.line))
    };
  });
  return validateTextEdits(converted);
}
function applyTextEditsToString(content, edits, positionEncoding = "utf-16") {
  const lines = content.split("\n");
  const normalized = sortEditsForApplication(normalizeTextEditsForContent(content, edits, positionEncoding));
  for (const edit of normalized) {
    const { start, end } = edit.range;
    if (start.line === end.line) {
      const line = lines[start.line] ?? "";
      lines[start.line] = line.slice(0, start.character) + edit.newText + line.slice(end.character);
      continue;
    }
    const startLine = lines[start.line] ?? "";
    const endLine = lines[end.line] ?? "";
    const replacement = startLine.slice(0, start.character) + edit.newText + endLine.slice(end.character);
    lines.splice(start.line, end.line - start.line + 1, ...replacement.split("\n"));
  }
  return lines.join("\n");
}
async function normalizeWorkspaceEditToUtf16(edit, positionEncoding, cwd, documentVersions) {
  const shape = parseWorkspaceEdit(edit);
  if (positionEncoding === "utf-16")
    return edit;
  const planned = planWorkspaceEdit(edit, true);
  const prepared = await preflightWorkspaceEdit(planned, cwd, {
    positionEncoding,
    ...documentVersions === void 0 ? {} : { documentVersions }
  });
  const normalizedByOrigin = /* @__PURE__ */ new Map();
  for (const op of planned) {
    if (op.kind !== "text")
      continue;
    for (const origin of op.origins ?? []) {
      normalizedByOrigin.set(textEditOriginKey(origin), prepared.textByOrigin.get(textEditOriginKey(origin)) ?? []);
    }
  }
  const changes = {};
  for (const uri of Object.keys(shape.changes)) {
    changes[uri] = normalizedByOrigin.get(textEditOriginKey({ kind: "changes", uri, edits: [] })) ?? [];
  }
  const documentChanges = [];
  for (const [index, change] of shape.documentChanges.entries()) {
    const text = parseTextDocumentEdit(change, `documentChanges[${index}]`);
    if (!text) {
      documentChanges.push(change);
      continue;
    }
    documentChanges.push({
      ...change,
      edits: normalizedByOrigin.get(textEditOriginKey({ kind: "documentChanges", index, edits: [] })) ?? []
    });
  }
  if (edit.documentChanges !== void 0)
    return { documentChanges };
  return edit.changes !== void 0 ? { changes } : {};
}
function flattenWorkspaceTextEdits(edit) {
  const shape = parseWorkspaceEdit(edit);
  const buckets = /* @__PURE__ */ new Map();
  const push = (uri, edits) => {
    const textEdits = parseTextEdits(edits, uri);
    if (textEdits.length === 0)
      return;
    const key = pathIndexKey(uri);
    const existing = buckets.get(key);
    if (existing)
      existing.edits.push(...textEdits);
    else
      buckets.set(key, { uri, edits: [...textEdits] });
  };
  for (const [uri, edits] of Object.entries(shape.changes))
    push(uri, edits);
  for (const change of shape.documentChanges) {
    const text = parseTextDocumentEdit(change, "documentChanges");
    if (text)
      push(text.textDocument.uri, text.edits);
  }
  return new Map([...buckets.values()].map(({ uri, edits }) => [uri, edits]));
}
function textEditKey(uri, edit) {
  return [
    pathIndexKey(uri),
    edit.range.start.line,
    edit.range.start.character,
    edit.range.end.line,
    edit.range.end.character,
    edit.newText
  ].join(":");
}
function mergeWorkspaceTextEditsByPriority(entries) {
  const merged = /* @__PURE__ */ new Map();
  const seenExact = /* @__PURE__ */ new Set();
  let droppedConflicts = 0;
  let inputEditCount = 0;
  const serverIds = [];
  for (const entry of entries) {
    serverIds.push(entry.serverId);
    if (!entry.edit)
      continue;
    for (const [uri, edits] of flattenWorkspaceTextEdits(entry.edit)) {
      const key = pathIndexKey(uri);
      const bucket = merged.get(key) ?? {
        uri,
        edits: [],
        sourceClientKeys: /* @__PURE__ */ new Set()
      };
      const kept = bucket.edits;
      for (const edit of edits) {
        inputEditCount += 1;
        const exactKey = isEmptyRange(edit.range) ? void 0 : textEditKey(uri, edit);
        if (exactKey !== void 0 && seenExact.has(exactKey))
          continue;
        if (kept.some((existing) => rangesOverlap(existing.range, edit.range))) {
          droppedConflicts += 1;
          continue;
        }
        if (exactKey !== void 0)
          seenExact.add(exactKey);
        kept.push(edit);
        bucket.sourceClientKeys.add(entry.clientKey ?? entry.serverId);
      }
      if (kept.length > 0)
        merged.set(key, bucket);
    }
  }
  const changes = {};
  const sourceClientKeys = /* @__PURE__ */ new Map();
  for (const [key, { uri, edits, sourceClientKeys: sources }] of merged) {
    changes[uri] = edits;
    sourceClientKeys.set(key, [...sources]);
  }
  return {
    edit: { changes },
    droppedConflicts,
    inputEditCount,
    serverIds,
    sourceClientKeys
  };
}
function pathIndexKey(uri) {
  return normalizeEphemeralMapKey(uriToPath(uri));
}
function textEditOriginKey(origin) {
  return origin.kind === "changes" ? `changes:${origin.uri}` : `documentChanges:${origin.index}`;
}
function parseResource(change) {
  const kind = change.kind;
  if (kind === "create")
    return {
      kind,
      uri: change.uri,
      options: parseResourceOptions(change.options, kind)
    };
  if (kind === "rename")
    return {
      kind,
      oldUri: change.oldUri,
      newUri: change.newUri,
      options: parseResourceOptions(change.options, kind)
    };
  if (kind === "delete")
    return {
      kind,
      uri: change.uri,
      options: parseResourceOptions(change.options, kind)
    };
  throw new Error(`unsupported workspace resource operation: ${String(kind)}`);
}
function plannedDiskPaths(planned) {
  return planned.flatMap((op) => op.kind === "rename" ? [uriToDiskPath(op.oldUri), uriToDiskPath(op.newUri)] : [uriToDiskPath(op.uri)]);
}
function workspaceEditTextPaths(edit) {
  return planWorkspaceEdit(edit).flatMap((op) => op.kind === "text" ? [uriToDiskPath(op.uri)] : []);
}
var RENAME_MTIME_MARGIN_MS = 2e3;
function captureRenameExpectedContent(edit, cwd, requestedAtMs, readTrackedSend, target, sourceClientKeysByPath) {
  const expected = /* @__PURE__ */ new Map();
  let targetRealPath;
  if (target !== void 0) {
    try {
      targetRealPath = realpathSync.native(target.filePath);
    } catch {
      targetRealPath = void 0;
    }
  }
  for (const diskPath of workspaceEditTextPaths(edit)) {
    let realPath;
    let content;
    let mtimeMs;
    try {
      realPath = realpathSync.native(diskPath);
      content = readFileSync4(realPath, "utf-8");
      mtimeMs = statSync5(realPath).mtimeMs;
    } catch {
      continue;
    }
    if (target !== void 0 && realPath === targetRealPath) {
      expected.set(realPath, target.content);
      continue;
    }
    const contributorKeys = sourceClientKeysByPath?.get(normalizeEphemeralMapKey(realPath));
    const trackedResult = readTrackedSend(diskPath, cwd, contributorKeys);
    const tracked = trackedResult === void 0 ? [] : Array.isArray(trackedResult) ? trackedResult : [trackedResult];
    const contentHash = hashDiagnosticContent(content);
    let hasComparableSend = false;
    const comparableKeys = /* @__PURE__ */ new Set();
    for (const trackedSend of tracked) {
      const firstOpenedAfterRequest = (trackedSend.openedAtMs ?? 0) >= requestedAtMs;
      const quietSinceClientStart = trackedSend.clientStartedAtMs !== void 0 && mtimeMs < trackedSend.clientStartedAtMs - RENAME_MTIME_MARGIN_MS;
      const sent = firstOpenedAfterRequest && quietSinceClientStart ? void 0 : trackedSend;
      if (sent !== void 0) {
        hasComparableSend = true;
        comparableKeys.add(trackedSend.clientKey);
        if (sent.hash !== contentHash || (sent.changedAtMs ?? requestedAtMs) >= requestedAtMs) {
          refuseStaleWorkspaceEdit(diskPath, "it changed after the language server computed the rename from it");
        }
      } else if (trackedSend.hash !== contentHash || trackedSend.openedHash !== trackedSend.hash) {
        refuseStaleWorkspaceEdit(diskPath, "it changed after the language client first opened it, after the rename was requested");
      }
    }
    const unboundKeys = contributorKeys?.filter((key) => !comparableKeys.has(key)) ?? [];
    const boundByRecord = hasComparableSend && unboundKeys.length === 0;
    const noOpenCopy = unboundKeys.length === 0 ? "the language server has no open copy" : `the language client ${unboundKeys.join(", ")} that edits it had no open copy`;
    if (!boundByRecord && mtimeMs >= requestedAtMs) {
      refuseStaleWorkspaceEdit(diskPath, `it was written after the rename was requested and ${noOpenCopy}, so it may not have read these bytes`);
    } else if (!boundByRecord && mtimeMs >= requestedAtMs - RENAME_MTIME_MARGIN_MS) {
      refuseStaleWorkspaceEdit(diskPath, `it was modified within ${RENAME_MTIME_MARGIN_MS / 1e3} s of the rename request${unboundKeys.length === 0 ? "" : ` and ${noOpenCopy}`}; retry`);
    }
    expected.set(realPath, content);
  }
  return expected;
}
function planWorkspaceEdit(edit, trackOrigins = false) {
  const shape = parseWorkspaceEdit(edit);
  const ops = [];
  const pending2 = /* @__PURE__ */ new Map();
  const descendants = /* @__PURE__ */ new Map();
  const indexedAncestors = /* @__PURE__ */ new Map();
  const seenResources = /* @__PURE__ */ new Set();
  const pathKeys = /* @__PURE__ */ new Map();
  const indexKey = (uri) => {
    const cached = pathKeys.get(uri);
    if (cached !== void 0)
      return cached;
    const key = pathIndexKey(uri);
    pathKeys.set(uri, key);
    return key;
  };
  const addIndex = (key) => {
    const ancestors = [];
    let current = key;
    while (true) {
      const set = descendants.get(current) ?? /* @__PURE__ */ new Set();
      set.add(key);
      descendants.set(current, set);
      ancestors.push(current);
      const parent = path5.dirname(current);
      if (parent === current)
        break;
      current = parent;
    }
    indexedAncestors.set(key, ancestors);
  };
  const removeIndex = (key) => {
    for (const ancestor of indexedAncestors.get(key) ?? [])
      descendants.get(ancestor)?.delete(key);
    indexedAncestors.delete(key);
  };
  const queue = (uri, edits, version, index, origin) => {
    const key = indexKey(uri);
    const existing = pending2.get(key);
    if (existing) {
      const existingNumeric = typeof existing.version === "number" ? existing.version : void 0;
      const incomingNumeric = typeof version === "number" ? version : void 0;
      if (existingNumeric !== void 0 && incomingNumeric !== void 0 && existingNumeric !== incomingNumeric) {
        throw new Error(`conflicting text document versions for ${uri}`);
      }
      existing.edits.push(...edits);
      existing.entries.push({ index, edits });
      if (origin)
        (existing.origins ??= []).push(origin);
      if (existingNumeric === void 0 && incomingNumeric !== void 0) {
        existing.version = version;
        existing.versionIndex = index;
      }
      return;
    }
    if (origin) {
      pending2.set(key, {
        uri,
        edits: [...edits],
        version,
        versionIndex: index,
        origins: [origin],
        entries: [{ index, edits }],
        index
      });
    } else {
      pending2.set(key, {
        uri,
        edits: [...edits],
        version,
        versionIndex: index,
        entries: [{ index, edits }],
        index
      });
    }
    addIndex(key);
  };
  const flushUri = (uri) => {
    const key = indexKey(uri);
    const item = pending2.get(key);
    if (!item)
      return;
    pending2.delete(key);
    removeIndex(key);
    if (item.origins) {
      ops.push({
        kind: "text",
        uri: item.uri,
        edits: item.edits,
        version: item.version,
        versionIndex: item.versionIndex,
        origins: item.origins,
        entries: item.entries,
        index: item.index
      });
    } else {
      ops.push({
        kind: "text",
        uri: item.uri,
        edits: item.edits,
        version: item.version,
        versionIndex: item.versionIndex,
        entries: item.entries,
        index: item.index
      });
    }
  };
  const flushSubtree = (uri) => {
    const key = indexKey(uri);
    for (const candidate of descendants.get(key) ?? []) {
      const item = pending2.get(candidate);
      if (item)
        flushUri(item.uri);
    }
  };
  for (const [index, [uri, edits]] of Object.entries(shape.changes).entries()) {
    const parsed = parseTextEdits(edits, `changes[${uri}]`);
    queue(uri, parsed, void 0, index, trackOrigins ? { kind: "changes", uri, edits: parsed } : void 0);
  }
  for (const [index, change] of shape.documentChanges.entries()) {
    const text = parseTextDocumentEdit(change, `documentChanges[${index}]`);
    if (text) {
      queue(text.textDocument.uri, text.edits, text.textDocument.version, index, trackOrigins ? {
        kind: "documentChanges",
        index,
        edits: text.edits
      } : void 0);
      continue;
    }
    const resource = parseResource(change);
    const resourceKey = resource.kind === "rename" ? `rename:${indexKey(resource.oldUri)}:${indexKey(resource.newUri)}` : `${resource.kind}:${indexKey(resource.uri)}`;
    if (seenResources.has(resourceKey))
      throw new Error(`duplicate workspace resource operation: ${resourceKey}`);
    seenResources.add(resourceKey);
    if (resource.kind === "create")
      flushUri(resource.uri);
    else if (resource.kind === "rename") {
      flushSubtree(resource.oldUri);
      flushSubtree(resource.newUri);
    } else
      flushSubtree(resource.uri);
    ops.push({ ...resource, index });
  }
  for (const item of pending2.values())
    flushUri(item.uri);
  return ops;
}
function applySteps(planned) {
  const changes = [];
  for (const op of planned) {
    if (op.kind !== "text")
      changes.push({ op, index: op.index, through: 1 });
    else
      for (const [k, entry] of op.entries.entries())
        changes.push({ op, index: entry.index, through: k + 1 });
  }
  changes.sort((a, b) => a.index - b.index);
  const steps = [];
  for (const change of changes) {
    const last = steps.at(-1);
    if (last?.op === change.op)
      last.through = change.through;
    else
      steps.push(change);
  }
  return steps;
}
function relativeToCwd(filePath, cwd) {
  const rel = path5.relative(cwd, filePath) || path5.basename(filePath);
  return toPosix(rel);
}
var IMPORT_RELEVANT_LINE = /^\s*import\b|^\s*export\s[^;]*\bfrom\s|\bfrom\s+['"]/;
function importsSignature(text) {
  return text.split("\n").filter((line) => IMPORT_RELEVANT_LINE.test(line)).join("\n");
}
function summarizeWorkspaceEdit(edit, cwd) {
  const lines = [];
  for (const [uri, edits] of flattenWorkspaceTextEdits(edit))
    lines.push(`Apply ${edits.length} edit(s) to ${relativeToCwd(uriToPath(uri), cwd)}`);
  for (const change of edit.documentChanges ?? []) {
    if (!isRecord(change) || typeof change.kind !== "string")
      continue;
    if (change.kind === "create" && typeof change.uri === "string")
      lines.push(`Create ${relativeToCwd(uriToPath(change.uri), cwd)}`);
    else if (change.kind === "rename" && typeof change.oldUri === "string" && typeof change.newUri === "string")
      lines.push(`Rename ${relativeToCwd(uriToPath(change.oldUri), cwd)} \u2192 ${relativeToCwd(uriToPath(change.newUri), cwd)}`);
    else if (change.kind === "delete" && typeof change.uri === "string")
      lines.push(`Delete ${relativeToCwd(uriToPath(change.uri), cwd)}`);
  }
  return lines;
}
async function lstatOrMissing(filePath) {
  try {
    return await fs5.lstat(filePath);
  } catch (err) {
    if (err.code === "ENOENT")
      return void 0;
    throw err;
  }
}
function isSameFsIdentity(a, b) {
  return a.dev === b.dev && a.ino !== 0n && b.ino !== 0n && a.ino === b.ino;
}
async function bigintLstatOrMissing(filePath, follow = false) {
  try {
    return follow ? await fs5.stat(filePath, { bigint: true }) : await fs5.lstat(filePath, { bigint: true });
  } catch (err) {
    if (err.code === "ENOENT")
      return void 0;
    throw err;
  }
}
async function isSameFsEntry(a, b) {
  const [statA, statB] = await Promise.all([
    bigintLstatOrMissing(a),
    bigintLstatOrMissing(b)
  ]);
  return Boolean(statA && statB && isSameFsIdentity(statA, statB));
}
async function directoryEntries(oldDisk, newDisk) {
  const [oldParent, newParent] = await Promise.all([
    bigintLstatOrMissing(path5.dirname(oldDisk), true),
    bigintLstatOrMissing(path5.dirname(newDisk), true)
  ]);
  if (!oldParent || !newParent)
    return "alias";
  if (!isSameFsIdentity(oldParent, newParent))
    return oldParent.ino !== 0n && newParent.ino !== 0n ? "two" : "alias";
  const oldName = path5.basename(oldDisk);
  const newName = path5.basename(newDisk);
  if (oldName === newName)
    return "one";
  const names = await fs5.readdir(path5.dirname(oldDisk));
  return names.includes(oldName) && names.includes(newName) ? "two" : "alias";
}
var MAX_LINK_HOPS = 40;
async function entryPath(filePath) {
  return path5.join(await realpathOrResolveAsync(path5.dirname(filePath)), path5.basename(filePath));
}
async function isLinkToDestination(source, destination) {
  const link = await bigintLstatOrMissing(source);
  if (!link?.isSymbolicLink())
    return false;
  const destinationEntry = await entryPath(destination);
  let current = source;
  for (let hop = 0; hop < MAX_LINK_HOPS; hop++) {
    const text = await fs5.readlink(current);
    const next = await entryPath(path5.isAbsolute(text) ? text : path5.dirname(current) + path5.sep + text);
    if (await isSameEntry(next, destinationEntry))
      return true;
    if (!(await bigintLstatOrMissing(next))?.isSymbolicLink())
      return false;
    current = next;
  }
  return true;
}
async function isSameEntry(a, b) {
  if (a === b)
    return true;
  const [statA, statB] = await Promise.all([
    bigintLstatOrMissing(a),
    bigintLstatOrMissing(b)
  ]);
  if (!statA || !statB)
    return false;
  if (statA.ino === 0n || statB.ino === 0n)
    return true;
  return isSameFsIdentity(statA, statB) && await directoryEntries(a, b) !== "two";
}
async function claimTextFile(textFiles, filePath, physicalPath) {
  if (!physicalPath)
    return;
  const file = await bigintLstatOrMissing(physicalPath, true);
  if (!file || file.ino === 0n)
    return;
  const key = `${file.dev}:${file.ino}`;
  const named = textFiles.get(key);
  if (named !== void 0 && !pathsEqual(named, physicalPath))
    throw new Error(`text edits name one file under two paths: ${named} and ${filePath}`);
  textFiles.set(key, physicalPath);
}
async function assertParentIsUsable(filePath, stateFor) {
  for (const current of walkUpDirs(path5.dirname(filePath), {
    spelling: true
  })) {
    const known = await stateFor(current);
    if (known.exists) {
      if (!known.directory)
        throw new Error(`resource parent is not a directory: ${current}`);
      return;
    }
  }
  throw new Error(`resource parent does not exist: ${filePath}`);
}
async function requireKernelIdentity(filePath, subject) {
  const identity = await kernelPathIdentityAsync(filePath);
  if (identity === void 0 || !identity.kernelConfirmed)
    throw new Error(`workspace edit path identity is unresolvable: ${subject}`);
  return identity.identity;
}
async function createWorkspaceUriConfiner(cwd) {
  const root = await requireKernelIdentity(cwd, cwd);
  return async (uri) => {
    let filePath = "";
    try {
      const parsed = new URL(uri);
      if (parsed.protocol !== "file:" || parsed.host !== "" && parsed.hostname !== "localhost")
        throw new Error("URI must be a local file URI");
      filePath = uriToPath(uri);
    } catch (err) {
      throw new Error(`invalid workspace edit URI ${uri}: ${err instanceof Error ? err.message : String(err)}`, { cause: err });
    }
    if (!path5.isAbsolute(filePath))
      throw new Error(`workspace edit path escapes workspace: ${uri}`);
    const resolved2 = await requireKernelIdentity(filePath, uri);
    if (!isUnderDir(resolved2, root))
      throw new Error(`workspace edit path escapes workspace: ${uri}`);
    return filePath;
  };
}
async function validateWorkspaceEdit(edit, cwd) {
  const planned = planWorkspaceEdit(edit);
  await preflightWorkspaceEdit(planned, cwd, {});
}
async function preflightWorkspaceEdit(planned, cwd, options, cursor) {
  const confine = await createWorkspaceUriConfiner(cwd);
  const virtual = /* @__PURE__ */ new Map();
  const virtualOverrides = /* @__PURE__ */ new Map();
  const virtualMoves = [];
  const virtualTombstones = [];
  const text = /* @__PURE__ */ new Map();
  const textByOrigin = /* @__PURE__ */ new Map();
  const ignored = /* @__PURE__ */ new Set();
  const aliased = /* @__PURE__ */ new Set();
  const textFiles = /* @__PURE__ */ new Map();
  const resolveVirtualPath = (filePath) => {
    let resolved2 = filePath;
    for (let index = virtualMoves.length - 1; index >= 0; index--) {
      const move = virtualMoves[index];
      if (isUnderDir(resolved2, move.to) && (move.directory || pathsEqual(resolved2, move.to))) {
        const suffix = path5.relative(move.to, resolved2);
        resolved2 = suffix ? path5.join(move.from, suffix) : move.from;
        continue;
      }
      if (isUnderDir(resolved2, move.from) && (move.directory || pathsEqual(resolved2, move.from))) {
        return void 0;
      }
    }
    return resolved2;
  };
  const isTombstoned = (filePath) => virtualTombstones.some((tombstone) => pathsEqual(filePath, tombstone.path) || tombstone.directory && isUnderDir(filePath, tombstone.path));
  const clearTombstonesUnder = (filePath) => {
    for (let index = virtualTombstones.length - 1; index >= 0; index--) {
      const tombstone = virtualTombstones[index];
      if (pathsEqual(tombstone.path, filePath) || isUnderDir(tombstone.path, filePath)) {
        virtualTombstones.splice(index, 1);
      }
    }
  };
  const stateFor = async (filePath) => {
    if (isTombstoned(filePath))
      return { exists: false, directory: false };
    const physicalPath = resolveVirtualPath(filePath);
    if (!physicalPath) {
      return virtualOverrides.get(normalizeMapKey(filePath)) ?? {
        exists: false,
        directory: false
      };
    }
    const key = normalizeMapKey(physicalPath);
    const known = virtual.get(key);
    if (known)
      return known;
    const stat2 = await lstatOrMissing(physicalPath);
    const value = {
      exists: Boolean(stat2),
      directory: stat2?.isDirectory() ?? false
    };
    virtual.set(key, value);
    return value;
  };
  const contentFor = async (filePath, state2) => {
    if (!state2.exists || state2.directory)
      throw new Error(`text edit target is not a file: ${filePath}`);
    if (state2.content !== void 0)
      return state2.content;
    const physicalPath = resolveVirtualPath(filePath);
    if (!physicalPath)
      throw new Error(`text edit target does not exist: ${filePath}`);
    const content = await fs5.readFile(physicalPath, "utf-8");
    const expected = options.expectedContent?.get(await realpathOrResolveAsync(physicalPath));
    if (expected !== void 0 && expected !== content) {
      refuseStaleWorkspaceEdit(filePath, "the file changed after the edit was computed from it");
    }
    state2.content = content;
    return content;
  };
  for (const op of planned) {
    if (cursor)
      cursor.index = op.index;
    if (op.kind === "text") {
      const filePath2 = await confine(op.uri);
      const state3 = await stateFor(filePath2);
      if (op.version !== void 0 && op.version !== null) {
        const current = options.documentVersions?.get(normalizeMapKey(filePath2));
        if (current === void 0 || current !== op.version) {
          if (cursor)
            cursor.index = op.versionIndex;
          throw new Error(`stale text document version for ${filePath2}: expected ${op.version}, current ${current ?? "unknown"}`);
        }
      }
      const content = await contentFor(filePath2, state3);
      await claimTextFile(textFiles, filePath2, resolveVirtualPath(filePath2));
      const encoding = options.positionEncoding ?? "utf-16";
      const normalized = normalizeTextEditsForContent(content, op.edits, encoding);
      text.set(op, normalized);
      for (const origin of op.origins ?? []) {
        textByOrigin.set(textEditOriginKey(origin), normalizeTextEditsForContent(content, origin.edits, encoding));
      }
      state3.content = applyTextEditsToString(content, normalized);
      continue;
    }
    if (op.kind === "create") {
      const filePath2 = await confine(op.uri);
      const state3 = await stateFor(filePath2);
      await assertParentIsUsable(filePath2, stateFor);
      if (state3.exists) {
        if (op.options?.ignoreIfExists && !op.options.overwrite) {
          ignored.add(op);
          continue;
        }
        if (!op.options?.overwrite || state3.directory)
          throw new Error(`create target already exists: ${filePath2}`);
        state3.content = "";
      } else {
        clearTombstonesUnder(filePath2);
        state3.exists = true;
        state3.directory = false;
        state3.content = "";
        const physicalPath = resolveVirtualPath(filePath2);
        if (physicalPath)
          virtual.set(normalizeMapKey(physicalPath), state3);
        else
          virtualOverrides.set(normalizeMapKey(filePath2), state3);
      }
      continue;
    }
    if (op.kind === "rename") {
      const oldPath = await confine(op.oldUri);
      const newPath = await confine(op.newUri);
      const oldDisk = uriToDiskPath(op.oldUri);
      const newDisk = uriToDiskPath(op.newUri);
      if (toPosix(path5.resolve(oldDisk)) === toPosix(path5.resolve(newDisk))) {
        throw new Error("rename source and destination must differ");
      }
      const source = await stateFor(oldPath);
      if (!source.exists)
        throw new Error(`rename source does not exist: ${oldPath}`);
      const sourceFromOverride = resolveVirtualPath(oldPath) === void 0;
      await assertParentIsUsable(newPath, stateFor);
      const destination = await stateFor(newPath);
      if (destination.exists) {
        const sourceIsLink = (await bigintLstatOrMissing(oldDisk))?.isSymbolicLink() ?? false;
        const aliasesSource = destination === source && !sourceIsLink || await isSameFsEntry(oldDisk, newDisk);
        const entries = aliasesSource ? await directoryEntries(oldDisk, newDisk) : "two";
        if (entries === "one") {
          ignored.add(op);
          continue;
        }
        if (entries === "alias")
          aliased.add(op);
        else {
          if (op.options?.ignoreIfExists && !op.options.overwrite) {
            ignored.add(op);
            continue;
          }
          if (!op.options?.overwrite)
            throw new Error(`rename destination already exists: ${newPath}`);
          if (await isLinkToDestination(oldDisk, newDisk))
            throw new Error(`rename source is a link to its destination: ${oldDisk}`);
        }
      }
      clearTombstonesUnder(newPath);
      if (!source.directory)
        await contentFor(oldPath, source);
      if (sourceFromOverride) {
        virtualOverrides.delete(normalizeMapKey(oldPath));
        const destinationPhysicalPath = resolveVirtualPath(newPath);
        if (destinationPhysicalPath)
          virtual.set(normalizeMapKey(destinationPhysicalPath), source);
        else
          virtualOverrides.set(normalizeMapKey(newPath), source);
      } else {
        virtualMoves.push({
          from: oldPath,
          to: newPath,
          directory: source.directory
        });
      }
      continue;
    }
    const filePath = await confine(op.uri);
    const state2 = await stateFor(filePath);
    if (!state2.exists) {
      if (op.options?.ignoreIfNotExists)
        ignored.add(op);
      else
        throw new Error(`delete target does not exist: ${filePath}`);
    } else {
      if (state2.directory && !op.options?.recursive)
        throw new Error(`delete directory requires recursive: ${filePath}`);
      state2.exists = false;
      state2.content = void 0;
      virtualTombstones.push({ path: filePath, directory: state2.directory });
    }
  }
  if (cursor)
    cursor.index = void 0;
  return { text, textByOrigin, ignored, aliased };
}
async function announceResourceOperations(changes, sink) {
  const target = sink ?? peekOwnedLspService();
  if (!target)
    return;
  for (const change of changes) {
    await target.notifyExternalFileChange(change.filePath, change.type);
  }
}
async function applyWorkspaceEdit(edit, cwd, options = {}) {
  return applyPlannedWorkspaceEdit(edit, cwd, options, {});
}
async function answerWorkspaceEdit(edit, cwd, options = {}) {
  const cursor = {};
  try {
    await applyPlannedWorkspaceEdit(edit, cwd, options, cursor);
    return { applied: true };
  } catch (err) {
    const failureReason = err instanceof Error ? err.message : String(err);
    const failedChange = cursor.index;
    return failedChange === void 0 ? { applied: false, failureReason } : { applied: false, failureReason, failedChange };
  }
}
async function applyPlannedWorkspaceEdit(edit, cwd, options, cursor) {
  const descriptions = [];
  const touchedFiles = /* @__PURE__ */ new Set();
  const fileDetails = [];
  const appliedOperationIndexes = [];
  let appliedOperationTotal = 0;
  const operationCounts = { textEdits: 0, create: 0, rename: 0, delete: 0 };
  const resourceChanges = [];
  const planned = planWorkspaceEdit(edit);
  let operationTotal = 0;
  let prepared;
  const operationSize = (op) => op.kind === "text" ? prepared.text.get(op)?.length ?? 0 : 1;
  let operationIndex = 0;
  const markApplied = (count) => {
    for (let index = 0; index < count; index++) {
      if (appliedOperationIndexes.length < 100) {
        appliedOperationIndexes.push(operationIndex + index);
      }
    }
    appliedOperationTotal += count;
    operationIndex += count;
  };
  const skipOperation = (op) => {
    operationIndex += operationSize(op);
  };
  const makeResult = () => ({
    descriptions,
    files: [...touchedFiles],
    operationTotal,
    appliedOperationTotal,
    appliedOperationIndexes,
    operationCounts,
    fileDetails
  });
  const queuePaths = plannedDiskPaths(planned);
  const target = {
    filePaths: queuePaths,
    record: async (exit) => {
      await announceResourceOperations(resourceChanges, options.watchedFileSink);
      if (options.mutationContext && options.observe !== false) {
        recordLspMutation(options.mutationContext, {
          results: [makeResult()],
          status: !exit.ok ? "failed" : appliedOperationTotal > 0 ? "success" : "skipped"
        });
      }
    }
  };
  try {
    const queueStart = Date.now();
    await writeSourceFile(target, async () => {
      logLatency({
        type: "phase",
        filePath: cwd,
        phase: "lsp_edit_queue_wait",
        durationMs: Date.now() - queueStart,
        metadata: { paths: queuePaths.length }
      });
      prepared = await preflightWorkspaceEdit(planned, cwd, options, cursor);
      const refused = refuseOutOfRootWrites(queuePaths, options.sessionRoot ?? options.mutationContext?.runtime?.projectRoot ?? cwd, "lsp-edit");
      if (refused.length > 0)
        throw new WorkspaceEditRefusedError(refused);
      for (const op of planned) {
        const size = operationSize(op);
        if (op.kind === "text")
          operationCounts.textEdits += size;
        else
          operationCounts[op.kind]++;
        operationTotal += size;
      }
      const textWrites = /* @__PURE__ */ new Map();
      for (const step of applySteps(planned)) {
        const { op } = step;
        cursor.index = step.index;
        if (prepared.ignored.has(op)) {
          skipOperation(op);
          continue;
        }
        if (op.kind === "text") {
          const filePath = uriToPath(op.uri);
          const diskPath = uriToDiskPath(op.uri);
          const written = textWrites.get(op);
          const base = written?.base ?? await fs5.readFile(diskPath, "utf-8");
          const all = normalizeTextEditsForContent(base, op.entries.slice(0, step.through).flatMap((e) => e.edits), options.positionEncoding ?? "utf-16");
          const before = written?.applied ?? 0;
          const edits = all.slice(before);
          if (edits.length === 0)
            continue;
          const content = written?.content ?? base;
          const updated = applyTextEditsToString(base, all, "utf-16");
          const changesLineCount = edits.some((edit2) => {
            const removedLines = edit2.range.end.line - edit2.range.start.line;
            const insertedLines = (edit2.newText.match(/\r\n|\r|\n/g) ?? []).length;
            return removedLines !== insertedLines;
          });
          await fs5.writeFile(diskPath, updated, "utf-8");
          textWrites.set(op, { base, content: updated, applied: all.length });
          const start = Math.min(...edits.map((item) => item.range.start.line + 1));
          const end = Math.max(...edits.map((item) => item.range.end.line + (item.range.end.character === 0 && item.range.end.line > item.range.start.line ? 0 : 1)));
          touchedFiles.add(filePath);
          fileDetails.push({
            filePath,
            range: { start, end },
            ranges: edits.map((item) => ({
              start: item.range.start.line + 1,
              end: item.range.end.line + (item.range.end.character === 0 && item.range.end.line > item.range.start.line ? 0 : 1)
            })),
            authorshipUnknown: changesLineCount,
            importsChanged: importsSignature(content) !== importsSignature(updated)
          });
          markApplied(edits.length);
          descriptions.push(`Applied ${edits.length} edit(s) to ${relativeToCwd(filePath, cwd)}`);
        } else if (op.kind === "create") {
          const filePath = uriToPath(op.uri);
          const diskPath = uriToDiskPath(op.uri);
          await fs5.mkdir(path5.dirname(diskPath), { recursive: true });
          if (op.options?.overwrite)
            await fs5.writeFile(diskPath, "", "utf-8");
          else
            await fs5.writeFile(diskPath, "", { flag: "wx" });
          resourceChanges.push({ filePath: diskPath, type: FILE_CREATED });
          touchedFiles.add(filePath);
          fileDetails.push({
            filePath,
            range: { start: 1, end: 1 },
            authorshipUnknown: true,
            importsChanged: false
          });
          markApplied(1);
          descriptions.push(`Created ${relativeToCwd(filePath, cwd)}`);
        } else if (op.kind === "rename") {
          const oldPath = uriToPath(op.oldUri);
          const newPath = uriToPath(op.newUri);
          const oldDisk = uriToDiskPath(op.oldUri);
          const newDisk = uriToDiskPath(op.newUri);
          await fs5.mkdir(path5.dirname(newDisk), { recursive: true });
          if (op.options?.overwrite && !prepared.aliased.has(op))
            await fs5.rm(newDisk, { recursive: true, force: true });
          await fs5.rename(oldDisk, newDisk);
          resourceChanges.push({ filePath: oldDisk, type: FILE_DELETED }, { filePath: newDisk, type: FILE_CREATED });
          touchedFiles.add(oldPath);
          touchedFiles.add(newPath);
          fileDetails.push({
            filePath: oldPath,
            range: { start: 1, end: 1 },
            authorshipUnknown: true,
            importsChanged: true
          }, {
            filePath: newPath,
            range: { start: 1, end: 1 },
            authorshipUnknown: true,
            importsChanged: true
          });
          markApplied(1);
          descriptions.push(`Renamed ${relativeToCwd(oldPath, cwd)} \u2192 ${relativeToCwd(newPath, cwd)}`);
        } else {
          const filePath = uriToPath(op.uri);
          const diskPath = uriToDiskPath(op.uri);
          await fs5.rm(diskPath, {
            recursive: op.options?.recursive === true,
            force: false
          });
          resourceChanges.push({ filePath: diskPath, type: FILE_DELETED });
          touchedFiles.add(filePath);
          fileDetails.push({
            filePath,
            range: { start: 1, end: 1 },
            authorshipUnknown: true,
            importsChanged: true
          });
          markApplied(1);
          descriptions.push(`Deleted ${relativeToCwd(filePath, cwd)}`);
        }
      }
    });
  } catch (err) {
    const partial = makeResult();
    const already = [...touchedFiles];
    if (already.length > 0) {
      const alreadyList = already.map((f) => `  \u2022 ${relativeToCwd(f, cwd)}`).join("\n");
      const failure = new Error(`Workspace edit failed mid-application \u2014 ${already.length} file(s) already written, no rollback performed:
${alreadyList}
Cause: ${err instanceof Error ? err.message : String(err)}`);
      failure.appliedWorkspaceEdit = partial;
      throw failure;
    }
    throw err;
  }
  return makeResult();
}

// dist/clients/lsp/sync-kind.js
var TEXT_DOCUMENT_SYNC_KIND_FULL = 1;
var TEXT_DOCUMENT_SYNC_KIND_INCREMENTAL = 2;
function isSyncKind(value) {
  return value === 0 || value === 1 || value === 2;
}
function negotiateSyncKind(serverCapabilities) {
  const sync = serverCapabilities?.textDocumentSync;
  if (isSyncKind(sync))
    return sync;
  if (sync && typeof sync === "object") {
    const change = sync.change;
    if (isSyncKind(change))
      return change;
  }
  return TEXT_DOCUMENT_SYNC_KIND_FULL;
}
function negotiateSaveOptions(serverCapabilities, traits) {
  const sync = serverCapabilities?.textDocumentSync;
  if (isSyncKind(sync)) {
    return traits?.changeAnsweredOnSave === true ? { includeText: false } : void 0;
  }
  if (!sync || typeof sync !== "object")
    return void 0;
  const save = sync.save;
  if (save === true)
    return { includeText: false };
  if (save && typeof save === "object") {
    return {
      includeText: save.includeText === true
    };
  }
  return void 0;
}

// dist/clients/lsp/tsserver-sync.js
var TSSERVER_REQUEST_COMMAND = "typescript.tsserverRequest";
var INFERRED_PROJECT_SENTINEL = /^(?:[A-Za-z]:)?[/\\]dev[/\\]null[/\\]inferredProject\d*\*?$/i;
function classifyProjectInfo(body) {
  if (!body || typeof body !== "object") {
    return { projectKind: "unassociated", association: "unassociated" };
  }
  const info = body;
  const configFile = typeof info.configFileName === "string" && info.configFileName.length > 0 ? info.configFileName : void 0;
  const inferred = configFile ? INFERRED_PROJECT_SENTINEL.test(configFile) : false;
  const projectKind = configFile ? inferred ? "inferred" : /(?:^|[/\\])(?:tsconfig|jsconfig)\.json$/i.test(configFile) ? "configured" : "unassociated" : "unassociated";
  return {
    projectKind,
    ...configFile ? { configFile } : {},
    association: info.languageServiceDisabled === true ? "language-service-disabled" : projectKind === "unassociated" ? "unassociated" : "associated"
  };
}
async function probeTsserverProjectIdentity(options) {
  const normalizedFile = options.normalizedFile ?? normalizeMapKey(options.file);
  const startedAt = Date.now();
  const logOutcome = (outcome, metadata = {}) => logLatency({
    type: "phase",
    phase: "lsp_typescript_project_identity",
    filePath: normalizedFile,
    durationMs: Date.now() - startedAt,
    metadata: {
      serverId: options.serverId,
      launchVariant: options.launchVariant,
      clientRoot: options.clientRoot,
      outcome,
      ...metadata
    }
  });
  if (options.serverId !== "typescript" || options.launchVariant !== "classic" || typeof options.commandChannel.executeCommand !== "function") {
    return;
  }
  if (options.probedFiles.has(normalizedFile))
    return;
  options.probedFiles.add(normalizedFile);
  try {
    const outcome = await options.commandChannel.executeCommand(TSSERVER_REQUEST_COMMAND, [
      "projectInfo",
      { file: pathToUri(options.file), needFileNameList: false }
    ]);
    if (!outcome.executed) {
      logOutcome("not-executed");
      return;
    }
    const response = outcome.result;
    if (!response) {
      logOutcome("no-response");
      return;
    }
    if (response.success !== true) {
      logOutcome("unsuccessful");
      return;
    }
    const identity = classifyProjectInfo(response.body);
    logLatency({
      type: "phase",
      phase: "lsp_typescript_project_identity",
      filePath: normalizedFile,
      durationMs: Date.now() - startedAt,
      metadata: {
        outcome: "ok",
        serverId: options.serverId,
        launchVariant: options.launchVariant,
        clientRoot: options.clientRoot,
        projectKind: identity.projectKind,
        configFile: identity.configFile,
        association: identity.association
      }
    });
  } catch {
    logOutcome("threw");
  }
}
async function fetchTsserverProjectIdentity(svc, file) {
  try {
    if (typeof svc.executeReadOnlyCommandOnLiveClient !== "function") {
      return void 0;
    }
    const outcome = await svc.executeReadOnlyCommandOnLiveClient(file, TSSERVER_REQUEST_COMMAND, ["projectInfo", { file: pathToUri(file), needFileNameList: false }]);
    if (!outcome.executed)
      return void 0;
    const response = outcome.result;
    if (!response || response.success !== true)
      return void 0;
    return classifyProjectInfo(response.body);
  } catch {
    return void 0;
  }
}
function isTsserverSyncRawDiagnostic(value) {
  if (!value || typeof value !== "object")
    return false;
  const v = value;
  return typeof v.message === "string" && typeof v.category === "string";
}
function tsserverSeverityFromCategory(category) {
  switch (category) {
    case "error":
      return 1;
    case "warning":
      return 2;
    case "suggestion":
      return 4;
    // Hint
    default:
      return 3;
  }
}
function tsserverSyncDiagnosticToLsp(d) {
  const startLine = Math.max(0, (d.startLocation?.line ?? 1) - 1);
  const startChar = Math.max(0, (d.startLocation?.offset ?? 1) - 1);
  const endLine = Math.max(0, (d.endLocation?.line ?? d.startLocation?.line ?? 1) - 1);
  const endChar = Math.max(0, (d.endLocation?.offset ?? d.startLocation?.offset ?? 1) - 1);
  return {
    severity: tsserverSeverityFromCategory(d.category),
    message: d.message,
    range: {
      start: { line: startLine, character: startChar },
      end: { line: endLine, character: endChar }
    },
    code: d.code,
    source: "typescript"
  };
}
async function runTsserverSyncCommand(svc, file, command) {
  if (typeof svc.executeCommand !== "function")
    return void 0;
  const outcome = await svc.executeCommand(file, TSSERVER_REQUEST_COMMAND, [
    command,
    { file: pathToUri(file), includeLinePosition: true }
  ]);
  if (!outcome.executed)
    return void 0;
  const result = outcome.result;
  if (!result || result.success !== true || !Array.isArray(result.body)) {
    return void 0;
  }
  return result.body.filter(isTsserverSyncRawDiagnostic);
}
function tsserverIgnoredDiagnosticCodes(settings) {
  const codes = settings?.diagnostics?.ignoredCodes;
  return new Set((Array.isArray(codes) ? codes : []).filter((code) => typeof code === "number" || typeof code === "string"));
}
async function attemptTsserverSyncDiagnostics(file, svc) {
  try {
    const advertised = await svc.getAdvertisedCommands(file);
    if (!advertised.includes(TSSERVER_REQUEST_COMMAND))
      return void 0;
    const [semantic, syntactic, suggestion] = await Promise.all([
      runTsserverSyncCommand(svc, file, "semanticDiagnosticsSync"),
      runTsserverSyncCommand(svc, file, "syntacticDiagnosticsSync"),
      runTsserverSyncCommand(svc, file, "suggestionDiagnosticsSync")
    ]);
    if (semantic === void 0 || syntactic === void 0 || suggestion === void 0) {
      return void 0;
    }
    const ignored = tsserverIgnoredDiagnosticCodes(await svc.getSentSettings?.(file));
    return [...syntactic, ...semantic, ...suggestion].map(tsserverSyncDiagnosticToLsp).filter((diagnostic) => diagnostic.code === void 0 || !ignored.has(diagnostic.code));
  } catch {
    return void 0;
  }
}

// dist/clients/lsp/wait-policy/classification.js
function classifyServerWaitTier(serverId, snapshot) {
  if (!snapshot)
    return "waits";
  const mode = snapshot.workspaceDiagnosticsSupport?.mode;
  if (mode === "pull")
    return "pull-capable";
  if (snapshot.customServer === true && mode === "push-only" && snapshot.diagnosticsUnsupported === true && snapshot.diagnosticsPublished !== true) {
    return "diagnostics-unsupported";
  }
  if (mode !== "push-only")
    return "waits";
  const strategy = getStrategy(serverId, snapshot.launchVariant);
  if (strategy.silentOnClean !== true)
    return "waits";
  if (snapshot.launchVariant === "native-ts7")
    return "waits";
  return "tier3-silent";
}
function resolvePrimaryServerForWaitPolicy(filePath, snapshots) {
  const servers = getServersForFileWithConfig(filePath).filter((s) => !isAuxiliary(s));
  const primary = servers[0];
  if (!primary)
    return void 0;
  return {
    serverId: primary.id,
    snapshot: snapshots.find((s) => s.serverId === primary.id)
  };
}
function classifyCascadeWaitTier(lspService, filePath, snapshots) {
  void lspService;
  const primary = resolvePrimaryServerForWaitPolicy(filePath, snapshots);
  if (!primary)
    return "waits";
  return classifyServerWaitTier(primary.serverId, primary.snapshot);
}
async function judgeSilence(servers) {
  const refuse = (checks) => {
    checks.forEach((check, index) => {
      if (check !== void 0)
        servers[index]?.refused(check);
    });
    return checks.some((check) => check !== void 0);
  };
  const beforeProbe = servers.map((server) => {
    if (!server.tier3Silent)
      return "tier";
    if (!server.heldBeforeTouch)
      return "held";
    return server.unwithdrawn() === false ? void 0 : "unwithdrawn";
  });
  if (refuse(beforeProbe))
    return false;
  const liveness = await Promise.all(servers.map((server) => server.ping()));
  const afterProbe = servers.map((server, index) => {
    if (!liveness[index])
      return "liveness";
    if (!server.probeable)
      return "probeable";
    return server.unwithdrawn() === false ? void 0 : "unwithdrawn";
  });
  return !refuse(afterProbe);
}

// dist/clients/lsp/swallowed-creation.js
import { basename, dirname } from "node:path";
var MODULE_NOT_FOUND_CODES = /* @__PURE__ */ new Set(["2307", "2792"]);
var SOURCE_EXTENSION = /(\.d)?\.[cm]?[jt]sx?$/i;
function moduleStem(file) {
  return basename(file).replace(SOURCE_EXTENSION, "").toLowerCase();
}
var MISSING_MODULE_NAMES_MAX = 64;
var MISSING_MODULE_NAMES_CHARS_MAX = 2048;
function missingModuleNames(diagnostics) {
  const kept = [];
  const seen = /* @__PURE__ */ new Set();
  let chars = 0;
  for (const { code, message } of diagnostics) {
    if (!MODULE_NOT_FOUND_CODES.has(String(code)))
      continue;
    const specifier = /'([^']+)'/.exec(message)?.[1];
    if (!specifier)
      continue;
    const name = moduleStem(specifier);
    if (seen.has(name))
      continue;
    seen.add(name);
    if (kept.length >= MISSING_MODULE_NAMES_MAX || chars + name.length > MISSING_MODULE_NAMES_CHARS_MAX)
      continue;
    kept.push(name);
    chars += name.length;
  }
  return { names: kept, dropped: seen.size - kept.length };
}
function importedModuleNames(content, filePath) {
  const specifiers = importSpecifiers(content, filePath);
  return specifiers && [...new Set(specifiers.map(moduleStem))];
}
function creationsReportedMissing(creations, reports) {
  const missing = /* @__PURE__ */ new Set();
  for (const names of reports)
    for (const name of names)
      missing.add(name);
  if (missing.size === 0)
    return [];
  const answered = [];
  for (const file of creations) {
    const stem = moduleStem(file);
    if (missing.has(stem) || stem === "index" && missing.has(moduleStem(dirname(file))))
      answered.push(file);
  }
  return answered;
}

// dist/clients/lsp/spec-contract.js
var SPEC_RULES = [
  {
    id: "INITIALIZE_RAW",
    section: "#initialize",
    since: "3.0",
    quote: "The capabilities the language server provides.",
    sends: ["initialize"],
    kind: "spec",
    expected: "the initialize result carries the server's capabilities (`InitializeResult.capabilities`, required); `serverInfo` is optional (since 3.15)",
    defaultHandler: "NEGOTIATE_FROM_CAPABILITIES",
    probe: "initialize-raw"
  },
  {
    id: "PUBLISH_VERSION",
    section: "#textDocument_publishDiagnostics",
    since: "3.15",
    quote: "Optionally, the version number of the document the diagnostics are published for.",
    handles: ["textDocument/publishDiagnostics"],
    kind: "spec",
    expected: "a publish may omit `version` ('Optionally, the version number of the document the diagnostics are published for'); a version it carries names that document's version",
    defaultHandler: "BIND_BY_VERSION",
    probe: "publish-version"
  },
  {
    id: "REPUBLISH_ON_CHANGE",
    section: "#textDocument_publishDiagnostics",
    since: "3.0",
    quote: "When a file changes, it is the server's responsibility to re-compute diagnostics and push them to the client. If the computed set is empty, the server has to push the empty array to clear former diagnostics.",
    handles: ["textDocument/publishDiagnostics"],
    kind: "spec",
    // The one statement of the reading the probe measures. The 3.18 text
    // ("When a file changes, it is the server's responsibility to
    // re-compute diagnostics and push them to the client") makes no
    // exception for a result equal to the last push, so a server silent
    // after a clean-to-clean change departs from the rule. A maintainer
    // who overrules it edits this text and makes `classifyRepublishOnChange`
    // leave the `cleanAgainVersion` change out of the cell.
    expected: "when a file changes the server re-computes diagnostics and pushes them, also when the result equals the last push; an empty set is pushed as the empty array",
    defaultHandler: "COUNT_OWED_PUBLICATION",
    probe: "republish-on-change"
  },
  {
    id: "FIRST_PUBLISH",
    section: "#textDocument_publishDiagnostics",
    since: "3.0",
    quote: `Diagnostics are "owned" by the server, so it is the server's responsibility to clear them if necessary.`,
    kind: "policy",
    expected: "the first publish after didOpen is the answer for the opened content",
    defaultHandler: "FIRST_PUBLISH_IS_ANSWER",
    probe: "first-publish"
  },
  {
    id: "STALE_AFTER_BURST",
    section: "#textDocument_didChange",
    since: "3.15",
    quote: "The version number points to the version after all provided content changes have been applied.",
    kind: "spec",
    expected: "after two changes in a row, no publish for the older content arrives stamped as the newer version",
    defaultHandler: "DROP_SUPERSEDED_VERSION",
    probe: "stale-after-burst"
  },
  {
    id: "RESEND_IDENTICAL_ANSWERED",
    section: "#textDocument_didChange",
    since: "3.0",
    quote: "The document change notification is sent from the client to the server to signal changes to a text document.",
    kind: "policy",
    expected: "a change that carries the bytes the server already holds is still a change: the server publishes for the new version",
    defaultHandler: "RESEND_EXPECTS_ANSWER",
    probe: "resend-identical"
  },
  {
    id: "SAVE_CHANGES_ANSWER",
    section: "#textDocument_didSave",
    since: "3.0",
    quote: "The document save notification is sent from the client to the server when the document was saved in the client.",
    kind: "policy",
    expected: "the answer for synced content does not wait for didSave; a save adds no new content",
    defaultHandler: "ANSWER_WITHOUT_SAVE",
    probe: "save-changes-answer"
  },
  {
    id: "PULL_UNCHANGED",
    section: "#textDocument_pullDiagnostics",
    since: "3.17",
    quote: "A server can only return `unchanged` if result IDs are provided.",
    sends: ["textDocument/diagnostic", "workspace/diagnostic"],
    kind: "spec",
    expected: "a server returns an `unchanged` report only for a pull that carried a previous result id; otherwise a full report",
    defaultHandler: "REUSE_ON_UNCHANGED",
    probe: "pull-unchanged"
  },
  {
    // #6231 measured 2026-12-17: rust-analyzer 1.99.1 on a two-file crate
    // returned no relatedDocuments in any textDocument/diagnostic report,
    // with relatedDocumentSupport omitted or declared; no declaration ships.
    id: "PULL_RELATED_DOCUMENTS",
    section: "#diagnosticClientCapabilities",
    since: "3.17",
    quote: "Whether the clients supports related documents for document diagnostic pulls.",
    kind: "spec",
    expected: "with relatedDocumentSupport declared, a pull report may carry relatedDocuments, each replacing that document's diagnostics",
    defaultHandler: "APPLY_RELATED_DOCUMENTS",
    probe: "pull-related-documents"
  },
  {
    // #6231 measured 2026-12-17: rust-analyzer 1.99.1 sent 4
    // workspace/diagnostic/refresh requests (after crate graph build and
    // didChange, plus flycheck) with refreshSupport declared and 1 without
    // (flycheck only), so the client declares refreshSupport.
    id: "DIAGNOSTIC_REFRESH",
    section: "#diagnostic_refresh",
    since: "3.17",
    quote: "The workspace/diagnostic/refresh request is sent from the server to the client.",
    handles: ["workspace/diagnostic/refresh"],
    kind: "spec",
    expected: "with refreshSupport declared, the server asks the client to pull again with workspace/diagnostic/refresh",
    defaultHandler: "REPULL_ON_REFRESH",
    probe: "diagnostic-refresh"
  },
  {
    id: "SERVER_CANCELLED_RETRIGGER",
    section: "#textDocument_pullDiagnostics",
    since: "3.17",
    quote: "A server can return a DiagnosticServerCancellationData to indicate whether the client should re-trigger the request. If no data is provided, it defaults to { retriggerRequest: true }",
    kind: "spec",
    expected: "a pull cancelled with ServerCancelled (-32802) is asked again when data.retriggerRequest is true or absent",
    defaultHandler: "RETRIGGER_ONCE",
    probe: "server-cancelled-retrigger"
  },
  {
    id: "POSITION_ENCODING",
    section: "#positionEncodingKind",
    since: "3.17",
    quote: "The server can pick one of the encodings offered by the client and signals that encoding back to the client via the initialize result's property capabilities.positionEncoding.",
    kind: "spec",
    expected: "positions in both directions use the encoding the server chose from the client's offer",
    defaultHandler: "CONVERT_NEGOTIATED_ENCODING",
    probe: "position-encoding"
  },
  {
    id: "MIDWRITE_RECOVERY",
    section: "#textDocument_publishDiagnostics",
    since: "3.0",
    quote: "Newly pushed diagnostics always replace previously pushed diagnostics. There is no merging that happens on the client side.",
    handles: ["textDocument/publishDiagnostics"],
    kind: "spec",
    expected: "newly pushed diagnostics replace every earlier push for the document; nothing merges",
    defaultHandler: "REPLACE_ON_PUBLISH",
    probe: "midwrite-recovery"
  },
  {
    id: "WORKDONE_PROGRESS_READY",
    section: "#workDoneProgress",
    since: "3.15",
    quote: "Work done progress is reported using the generic $/progress notification.",
    handles: ["$/progress"],
    kind: "policy",
    expected: "analysis reported through work-done progress is finished when its `end` arrives",
    defaultHandler: "WAIT_FOR_PROGRESS_END",
    probe: "workdone-progress"
  },
  // #6247 slice 2: every other method the client sends or handles, by family
  // in order of risk. Each row is `pending` until its probe lands.
  //
  // Edits that write files.
  {
    id: "WORKSPACE_EDIT_SHAPE",
    section: "#workspaceEdit",
    since: "3.0",
    quote: "The edit should either provide changes or documentChanges. If the client can handle versioned document edits and if documentChanges are present, the latter are preferred over changes.",
    handles: ["workspace/applyEdit"],
    kind: "spec",
    expected: "an edit carries `changes` or `documentChanges`; when both are present, `documentChanges` is applied and `changes` is not",
    defaultHandler: "PREFER_DOCUMENT_CHANGES",
    probe: "workspace-edit-shape"
  },
  {
    id: "RESOURCE_OPERATION_ORDER",
    section: "#workspaceEdit",
    since: "3.13",
    quote: "If resource operations are present, clients need to execute the operations in the order in which they are provided.",
    kind: "spec",
    expected: "create, rename and delete operations and the text edits around them apply in the order the edit lists them; an invalid sequence fails the edit, and a failure at change i leaves exactly the changes before i applied (the nightly reads the answer to each edit carrying a resource operation; the real-handler tests pin the bytes)",
    defaultHandler: "APPLY_OPERATIONS_IN_ORDER",
    probe: "resource-operation-order"
  },
  {
    id: "VERSIONED_EDIT_STALE",
    section: "#textDocumentEdit",
    since: "3.16",
    quote: "The text document is referred to as an OptionalVersionedTextDocumentIdentifier to allow clients to check the text document version before an edit is applied.",
    kind: "spec",
    expected: "a text document edit names the document version it was computed for, so the client can check that version before the edit is applied",
    defaultHandler: "REFUSE_STALE_EDIT",
    probe: "versioned-edit-stale"
  },
  {
    id: "APPLY_EDIT_ANSWER",
    section: "#workspace_applyEdit",
    since: "3.0",
    quote: "The workspace/applyEdit request is sent from the server to the client to modify resource on the client side.",
    handles: ["workspace/applyEdit"],
    kind: "spec",
    expected: "a client that answers applyEdit declares `workspace.applyEdit`; every request gets `applied`, and a refusal carries `failureReason`, plus the index of the failing change in `failedChange` under the client's declared `failureHandling` (the nightly reads `applied` and the reason; the real-handler tests pin `failedChange`)",
    defaultHandler: "ANSWER_APPLIED_OR_REASON",
    probe: "apply-edit-answer"
  },
  {
    id: "EXECUTE_COMMAND_EDITS",
    section: "#workspace_executeCommand",
    since: "3.0",
    quote: "In most cases, the server creates a WorkspaceEdit structure and applies the changes to the workspace using the request workspace/applyEdit, which is sent from the server to the client.",
    sends: ["workspace/executeCommand"],
    kind: "spec",
    expected: "a command is sent only when the server listed it in `executeCommandProvider.commands` or registered it; its edits arrive as applyEdit requests while it runs",
    defaultHandler: "ADVERTISED_COMMANDS_ONLY",
    probe: "execute-command-edits"
  },
  {
    id: "RENAME_RESULT",
    section: "#textDocument_rename",
    since: "3.0",
    quote: "null should be treated the same as WorkspaceEdit with no changes (no change was required).",
    sends: ["textDocument/rename"],
    kind: "spec",
    expected: "the result is a WorkspaceEdit or null, and null means no change is required",
    defaultHandler: "NULL_RENAME_IS_NO_CHANGE",
    probe: "rename-result"
  },
  {
    id: "CODE_ACTION_RESOLVE",
    section: "#textDocument_codeAction",
    since: "3.16",
    quote: "The server capability codeActionProvider.resolveProvider signals that a server will offer a codeAction/resolve route.",
    sends: ["textDocument/codeAction", "codeAction/resolve"],
    kind: "spec",
    expected: "codeAction/resolve goes only to a server whose codeActionProvider declares resolveProvider",
    defaultHandler: "RESOLVE_ONLY_WHEN_PROVIDED",
    probe: "code-action-resolve"
  },
  {
    id: "WILL_RENAME_EDIT",
    section: "#workspace_willRenameFiles",
    since: "3.16",
    quote: "The request can return a WorkspaceEdit which will be applied to the workspace before the files are renamed.",
    sends: ["workspace/willRenameFiles"],
    kind: "spec",
    expected: "the returned WorkspaceEdit, when any, is applied before the rename; a slow or failing answer may be dropped",
    defaultHandler: "APPLY_BEFORE_RENAME",
    probe: "will-rename-edit"
  },
  {
    id: "FILE_OPERATION_NOTICES",
    section: "#workspace_didRenameFiles",
    since: "3.16",
    quote: "The did rename files notification is sent from the client to the server when files were renamed from within the client.",
    sends: ["workspace/didRenameFiles", "workspace/didCreateFiles"],
    kind: "spec",
    expected: "after the client renames or creates a file, the server is told with didRenameFiles or didCreateFiles",
    defaultHandler: "NOTIFY_FILE_OPERATIONS",
    probe: "file-operation-notices"
  },
  // Lifecycle and sync.
  {
    id: "INITIALIZED_ONCE",
    section: "#initialized",
    since: "3.0",
    quote: "The initialized notification is sent from the client to the server after the client received the result of the initialize request, but before the client is sending any other request or notification to the server.",
    sends: ["initialized"],
    kind: "spec",
    expected: "initialized goes once, after the initialize result and before any other request or notification",
    defaultHandler: "SEND_INITIALIZED_ONCE",
    probe: "initialized-once",
    decidedBy: "client"
  },
  {
    id: "SHUTDOWN_THEN_EXIT",
    section: "#shutdown",
    since: "3.0",
    quote: "Clients should also wait with sending the exit notification until they have received a response from the shutdown request.",
    sends: ["shutdown", "exit"],
    kind: "spec",
    expected: "shutdown first, exit after its response, and nothing but exit after shutdown",
    defaultHandler: "SHUTDOWN_BEFORE_EXIT",
    probe: "shutdown-then-exit",
    decidedBy: "client"
  },
  {
    id: "OPEN_CLOSE_BALANCED",
    section: "#textDocument_didOpen",
    since: "3.0",
    quote: "An open notification must not be sent more than once without a corresponding close notification send before.",
    sends: ["textDocument/didOpen"],
    kind: "spec",
    expected: "a document is opened at most once until it is closed",
    defaultHandler: "BALANCE_OPEN_CLOSE",
    probe: "open-close-balanced",
    decidedBy: "client"
  },
  {
    id: "CLOSE_AFTER_OPEN",
    section: "#textDocument_didClose",
    since: "3.0",
    quote: "A close notification requires a previous open notification to be sent.",
    sends: ["textDocument/didClose"],
    kind: "spec",
    expected: "only an open document is closed",
    defaultHandler: "CLOSE_ONLY_OPEN",
    probe: "close-after-open",
    decidedBy: "client"
  },
  {
    id: "CHANGE_VERSION_INCREASES",
    section: "#versionedTextDocumentIdentifier",
    since: "3.0",
    quote: "The version number of a document will increase after each change, including undo/redo. The number doesn't need to be consecutive.",
    sends: ["textDocument/didChange"],
    kind: "spec",
    expected: "every didChange carries a version greater than the document's previous one",
    defaultHandler: "INCREASE_VERSION_PER_CHANGE",
    probe: "change-version-increases",
    decidedBy: "client"
  },
  {
    id: "SAVE_AFTER_CHANGE_ORDER",
    section: "#messageOrdering",
    since: "3.0",
    // #6222: fsautocomplete 0.87.0 handled a didSave before the didChange
    // sent ahead of it (`didSaveOvertakesChange` in strategies.ts).
    quote: "The server may do so as long as this reordering doesn't affect the correctness of the responses.",
    sends: ["textDocument/didSave"],
    kind: "spec",
    expected: "a server handles a didSave after every didChange sent ahead of it, so the saved text is the text the last change produced",
    defaultHandler: "SEND_SAVE_AFTER_CHANGE",
    probe: "save-after-change-order"
  },
  {
    id: "CANCEL_REQUEST",
    section: "#cancelRequest",
    since: "3.0",
    quote: "A request that got canceled still needs to return from the server and send a response back.",
    sends: ["$/cancelRequest"],
    census: "wire",
    kind: "spec",
    expected: "a cancelled request still gets a response, an error or a partial result; the client does not wait for it",
    defaultHandler: "RELEASE_ON_CANCEL",
    probe: "cancel-request"
  },
  {
    id: "CONTENT_MODIFIED_RETRY",
    section: "#implementationConsiderations",
    since: "3.16",
    quote: "Clients can resend the request if they know how to do so.",
    kind: "spec",
    expected: "a request that errors with ContentModified (-32801) may be resent",
    defaultHandler: "RETRY_ONCE_ON_CONTENT_MODIFIED",
    probe: "content-modified-retry"
  },
  {
    id: "CONFIGURATION_ANSWER",
    section: "#workspace_configuration",
    since: "3.6",
    quote: "If the client can't provide a configuration setting for a given scope, then null needs to be present in the returned array.",
    handles: ["workspace/configuration"],
    kind: "spec",
    expected: "one answer per requested item, in item order, and null for a setting the client cannot provide",
    defaultHandler: "ANSWER_PER_ITEM",
    probe: "configuration-answer",
    decidedBy: "client"
  },
  {
    id: "CONFIGURATION_PUSH",
    section: "#workspace_didChangeConfiguration",
    since: "3.0",
    quote: "A notification sent from the client to the server to signal the change of configuration settings.",
    sends: ["workspace/didChangeConfiguration"],
    kind: "spec",
    expected: "the client tells the server its settings with didChangeConfiguration",
    defaultHandler: "PUSH_SETTINGS_AFTER_INITIALIZED",
    probe: "configuration-push"
  },
  {
    id: "WATCHED_FILES_NOTICE",
    section: "#workspace_didChangeWatchedFiles",
    since: "3.0",
    quote: "The watched files notification is sent from the client to the server when the client detects changes to files and folders watched by the language client",
    sends: ["workspace/didChangeWatchedFiles"],
    kind: "spec",
    expected: "a change the client makes to a file on disk reaches the server as a watched-files event",
    defaultHandler: "NOTIFY_OWN_WRITES",
    probe: "watched-files-notice"
  },
  {
    id: "WORKSPACE_FOLDERS_ANSWER",
    section: "#workspace_workspaceFolders",
    since: "3.6",
    quote: "The workspace/workspaceFolders request is sent from the server to the client to fetch the current open list of workspace folders.",
    handles: ["workspace/workspaceFolders"],
    kind: "spec",
    expected: "the answer lists the client's open workspace folders",
    defaultHandler: "ANSWER_ONE_ROOT",
    probe: "workspace-folders-answer",
    decidedBy: "client"
  },
  // Capability gating.
  {
    id: "CAPABILITY_GATED_REQUEST",
    section: "#capabilities",
    since: "3.0",
    quote: "As an example, a server announces that it can handle the textDocument/hover request, but it might not handle the workspace/symbol request.",
    kind: "spec",
    expected: "a request goes only to a server that advertised its capability, statically or by registration",
    defaultHandler: "UNSUPPORTED_NOT_EMPTY",
    probe: "capability-gated-request",
    decidedBy: "client"
  },
  {
    id: "DYNAMIC_REGISTRATION",
    section: "#client_registerCapability",
    since: "3.0",
    quote: "The client/registerCapability request is sent from the server to the client to register for a new capability on the client side.",
    handles: ["client/registerCapability"],
    kind: "spec",
    expected: "a registration adds its method's capability after initialize, so the initialize result alone is not the capability set",
    defaultHandler: "TRACK_REGISTRATIONS",
    probe: "dynamic-registration"
  },
  {
    id: "DYNAMIC_UNREGISTRATION",
    section: "#client_unregisterCapability",
    since: "3.0",
    quote: "The client/unregisterCapability request is sent from the server to the client to unregister a previously registered capability.",
    handles: ["client/unregisterCapability"],
    kind: "spec",
    expected: "an unregistration withdraws the capability its registration added; a request it gated then reads unsupported",
    defaultHandler: "WITHDRAW_ON_UNREGISTER",
    probe: "dynamic-unregistration"
  },
  {
    id: "PROGRESS_CREATE_ANSWER",
    section: "#window_workDoneProgress_create",
    since: "3.15",
    quote: "The window/workDoneProgress/create request is sent from the server to the client to ask the client to create a work done progress.",
    handles: ["window/workDoneProgress/create"],
    kind: "spec",
    expected: "the client answers the request, after which the server reports against the token",
    defaultHandler: "ACCEPT_PROGRESS_TOKEN",
    probe: "progress-create-answer",
    decidedBy: "client"
  },
  {
    id: "SHOW_MESSAGE",
    section: "#window_showMessage",
    since: "3.0",
    quote: "The show message notification is sent from a server to a client to ask the client to display a particular message in the user interface.",
    handles: ["window/showMessage"],
    kind: "spec",
    expected: "a notification the client may display; it answers nothing and changes no document state",
    defaultHandler: "OBSERVE_SHOW_MESSAGE",
    probe: "show-message",
    decidedBy: "client"
  },
  {
    id: "TELEMETRY_EVENT",
    section: "#telemetry_event",
    since: "3.0",
    quote: "The protocol doesn't specify the payload since no interpretation of the data happens in the protocol.",
    handles: ["telemetry/event"],
    kind: "spec",
    expected: "the payload is the server's own; the protocol gives it no meaning",
    defaultHandler: "READ_TELEMETRY_AS_VENDOR_DATA",
    probe: "telemetry-event",
    decidedBy: "client"
  },
  {
    id: "SERVER_STATUS_READY",
    section: "#clientCapabilities",
    since: "3.0",
    quote: "Experimental client capabilities.",
    handles: ["experimental/serverStatus"],
    kind: "policy",
    expected: "a server the client offered `experimental.serverStatusNotification` (rust-analyzer) reports `quiescent`; an empty answer before it is not clean",
    defaultHandler: "HOLD_UNTIL_QUIESCENT",
    probe: "server-status-ready"
  },
  {
    id: "RULES_REFRESHED",
    section: "#notificationMessage",
    since: "3.0",
    quote: "A processed notification message must not send a response back. They work like events.",
    handles: ["semgrep/rulesRefreshed"],
    kind: "policy",
    expected: "opengrep's notice that its rules loaded; an empty publish before it is not an answer",
    defaultHandler: "HOLD_EMPTY_UNTIL_RULES",
    probe: "rules-refreshed"
  },
  {
    id: "DOCUMENT_ANALYZED",
    section: "#notificationMessage",
    since: "3.0",
    quote: "A processed notification message must not send a response back. They work like events.",
    handles: ["fsharp/documentAnalyzed"],
    kind: "policy",
    expected: "fsautocomplete's notice that it checked a version; an empty publish for that version before it is not an answer",
    defaultHandler: "HOLD_EMPTY_UNTIL_ANALYZED",
    probe: "document-analyzed"
  },
  // Read-only navigation.
  {
    id: "LOCATION_RESULT_SHAPES",
    section: "#textDocument_definition",
    since: "3.14",
    quote: "The result type LocationLink[] got introduced with version 3.14.0 and depends on the corresponding client capability textDocument.definition.linkSupport.",
    sends: [
      "textDocument/definition",
      "textDocument/declaration",
      "textDocument/typeDefinition",
      "textDocument/implementation"
    ],
    kind: "spec",
    expected: "the result is Location, Location[], LocationLink[] or null; LocationLink[] only for a client that declared linkSupport",
    defaultHandler: "READ_LOCATION_OR_LINK",
    probe: "location-result-shapes"
  },
  {
    id: "NULL_IS_NO_RESULT",
    section: "#languageServerProtocol",
    since: "3.0",
    quote: "Please also note that a response return value of null indicates no result. It doesn't tell the client to resend the request.",
    sends: [
      "textDocument/references",
      "textDocument/hover",
      "textDocument/signatureHelp"
    ],
    kind: "spec",
    expected: "null and an empty array both mean the server found nothing",
    defaultHandler: "NULL_READS_EMPTY_FAILURE_DOES_NOT",
    probe: "null-is-no-result"
  },
  {
    id: "DOCUMENT_SYMBOL_SHAPES",
    section: "#textDocument_documentSymbol",
    since: "3.0",
    quote: "Servers should whenever possible return DocumentSymbol since it is the richer data structure.",
    sends: ["textDocument/documentSymbol"],
    kind: "spec",
    expected: "the result is DocumentSymbol[] (a hierarchy), SymbolInformation[] (flat, no hierarchy to infer) or null",
    defaultHandler: "READ_BOTH_SYMBOL_SHAPES",
    probe: "document-symbol-shapes"
  },
  {
    id: "WORKSPACE_SYMBOL_SHAPES",
    section: "#workspace_symbol",
    since: "3.17",
    quote: "It is recommended that you use the new WorkspaceSymbol.",
    sends: ["workspace/symbol"],
    kind: "spec",
    expected: "the result is SymbolInformation[], WorkspaceSymbol[] or null; a WorkspaceSymbol location may lack a range only for a client with resolveSupport",
    defaultHandler: "READ_BOTH_WORKSPACE_SYMBOL_SHAPES",
    probe: "workspace-symbol-shapes"
  },
  {
    id: "CALL_HIERARCHY_TWO_STEP",
    section: "#callHierarchy_incomingCalls",
    since: "3.16",
    quote: "It is only issued if a server registers for the textDocument/prepareCallHierarchy request.",
    sends: [
      "textDocument/prepareCallHierarchy",
      "callHierarchy/incomingCalls",
      "callHierarchy/outgoingCalls"
    ],
    kind: "spec",
    expected: "incoming and outgoing calls are asked only for an item prepareCallHierarchy returned, of a server that provides call hierarchy",
    defaultHandler: "PREPARE_THEN_RESOLVE_CALLS",
    probe: "call-hierarchy-two-step"
  }
];
var RULE_IDS = SPEC_RULES.map((rule) => rule.id);
function deviationFor(server, rule) {
  return server?.deviations?.[rule];
}

// dist/clients/lsp/answer-rules.js
function answerRulesFor(serverId, launchVariant, deviations, role) {
  const strategy = getStrategy(serverId, launchVariant);
  const inOrder = deviationFor({ deviations }, "PUBLISH_VERSION") === void 0;
  const lapses = inOrder && !isAuxiliary({ role }) && deviationFor({ deviations }, "REPUBLISH_ON_CHANGE") !== void 0;
  return {
    publishOrder: inOrder ? "in-order" : "out-of-order",
    serverCancelledRetrigger: deviationFor({ deviations }, "SERVER_CANCELLED_RETRIGGER") === void 0,
    progressAnnouncesLoading: deviationFor({ deviations }, "WORKDONE_PROGRESS_READY") !== void 0,
    firstPushComplete: strategy.seedFirstPush,
    emptyUntilAnalyzed: strategy.emptyUntilAnalyzed !== void 0,
    // A declared skipper's owed sends lapse after the wait budget a touch
    // gives it, with a mark that keeps the next publication unattributed
    // until a send finds nothing owed.
    ...lapses && { owedLapsesAfterMs: strategy.aggregateWaitMs }
  };
}

// dist/clients/lsp/pending-aux-coverage.js
var MAX_PENDING_AUX_ENTRIES = 50;
var DEFAULT_LATE_AUX_REARM_TTL_MS = 5 * 6e4;
var MAX_LATE_AUX_REARMS = 8;
function readLateAuxRearmTtlMs() {
  return nonNegativeIntEnv("PI_LENS_LATE_AUX_REARM_TTL_MS", DEFAULT_LATE_AUX_REARM_TTL_MS);
}
function captureAuxPublicationBacklog(client, filePath) {
  const counts = client?.getPublicationCountsForPath?.(filePath);
  if (!client || !counts)
    return void 0;
  const notified = new WeakRef(client);
  return {
    unpublished: Math.max(0, counts.sent - counts.published),
    publishedAtMark: counts.published,
    readPublished: () => {
      const live = notified.deref();
      if (!live || live.isAlive?.() === false)
        return void 0;
      return live.getPublicationCountsForPath?.(filePath)?.published;
    }
  };
}
function isAuxBacklogPublished(pair) {
  const backlog = pair.backlog;
  if (!backlog)
    return true;
  const published = backlog.readPublished();
  if (published === void 0)
    return true;
  return published - backlog.publishedAtMark >= backlog.unpublished;
}
function isPendingAuxiliaryPastRearmTtl(pair, nowMs = Date.now()) {
  const anchor = pair.lastRearmedAtMs ?? pair.markedAtMs;
  return nowMs - anchor >= readLateAuxRearmTtlMs();
}
function canRearmPendingAuxiliary(pair, nowMs = Date.now()) {
  return !isPendingAuxiliaryPastRearmTtl(pair, nowMs) && (pair.rearmCount ?? 0) < MAX_LATE_AUX_REARMS;
}
var pending = new BoundedFifoMap(MAX_PENDING_AUX_ENTRIES);
var claimedPairs = /* @__PURE__ */ new WeakSet();
var capEvictedCount = 0;
function storeEntry(key, entry) {
  pending.delete(key);
  capEvictedCount += pending.set(key, Object.freeze(entry)).length;
}
function pairKey(filePath, serverId, sessionId) {
  return `${normalizeEphemeralMapKey(filePath)}\0${serverId}\0${sessionId ?? ""}`;
}
function markPendingAuxiliaryCoverage(filePath, serverIds, markedAtMs = Date.now(), rearmedAtMs, rearmCount, backlog, role, sessionId) {
  for (const serverId of serverIds) {
    const key = pairKey(filePath, serverId, sessionId);
    const existing = pending.get(key);
    if (existing) {
      storeEntry(key, rearmedAtMs === void 0 ? {
        filePath,
        serverId,
        markedAtMs,
        ...role ?? existing.role ? { role: role ?? existing.role } : {},
        ...sessionId ?? existing.sessionId ? { sessionId: sessionId ?? existing.sessionId } : {},
        ...backlog && { backlog }
      } : {
        filePath,
        serverId,
        ...existing.role ? { role: existing.role } : {},
        ...existing.sessionId ? { sessionId: existing.sessionId } : {},
        markedAtMs: existing.markedAtMs,
        lastRearmedAtMs: rearmedAtMs,
        rearmCount: rearmCount ?? (existing.rearmCount ?? 0) + 1,
        ...existing.backlog && { backlog: existing.backlog }
      });
      continue;
    }
    storeEntry(key, rearmedAtMs === void 0 ? {
      filePath,
      serverId,
      markedAtMs,
      ...role ? { role } : {},
      ...sessionId ? { sessionId } : {},
      ...backlog && { backlog }
    } : {
      filePath,
      serverId,
      ...role ? { role } : {},
      ...sessionId ? { sessionId } : {},
      markedAtMs,
      lastRearmedAtMs: rearmedAtMs,
      rearmCount: rearmCount ?? 1,
      ...backlog && { backlog }
    });
  }
}
function rearmEntry(pair, rearmedAtMs, deliveredAnswerAtMs) {
  const key = pairKey(pair.filePath, pair.serverId, pair.sessionId);
  const existing = pending.get(key);
  if (existing !== void 0 && existing !== pair)
    return false;
  storeEntry(key, {
    ...pair,
    lastRearmedAtMs: rearmedAtMs,
    rearmCount: (pair.rearmCount ?? 0) + 1,
    ...deliveredAnswerAtMs !== void 0 && { deliveredAnswerAtMs }
  });
  return true;
}
function markPendingLatePrimaryCoverage(filePath, serverIds, markedAtMs = Date.now(), backlog, sessionId) {
  markPendingAuxiliaryCoverage(filePath, serverIds, markedAtMs, void 0, void 0, backlog, "primary", sessionId);
}
function peekLatePrimaryPairsToSettle() {
  return [...pending.values()].filter((pair) => pair.role === "primary");
}
function hasPendingAuxiliaryCoverage(filePath, serverId, sessionId) {
  return pending.has(pairKey(filePath, serverId, sessionId));
}
function clearPendingAuxiliaryCoverage(filePath, serverId, sessionId) {
  pending.delete(pairKey(filePath, serverId, sessionId));
}
function clearPendingAuxiliaryPairIfSame(pair) {
  const key = pairKey(pair.filePath, pair.serverId, pair.sessionId);
  if (pending.get(key) !== pair)
    return false;
  return pending.delete(key);
}
function restoreEntry(pair) {
  const key = pairKey(pair.filePath, pair.serverId, pair.sessionId);
  const existing = pending.get(key);
  if (existing !== void 0 && existing !== pair)
    return false;
  storeEntry(key, pair);
  return true;
}
function isForeignDrainedPair(pair, drainSessionId) {
  return pair.sessionId !== void 0 && drainSessionId !== void 0 && pair.sessionId !== drainSessionId;
}
function hasNewerLatePublication(pair, publishedAt) {
  return publishedAt !== void 0 && publishedAt > (pair.deliveredAnswerAtMs ?? pair.markedAtMs);
}
function settleDrainedPendingPair(pair, scope) {
  const guard = scope.guard ?? ((write) => write());
  if (isForeignDrainedPair(pair, scope.drainSessionId)) {
    const restored = guard(() => restoreEntry(pair));
    if (restored === void 0)
      return "stale-scope";
    return restored ? "restored" : "superseded";
  }
  const nowMs = scope.nowMs ?? Date.now();
  if (!canRearmPendingAuxiliary(pair, nowMs)) {
    return isPendingAuxiliaryPastRearmTtl(pair, nowMs) ? "expired" : "ceiling";
  }
  const landed = guard(() => rearmEntry(pair, nowMs, scope.deliveredBlockerAtMs ?? pair.deliveredAnswerAtMs));
  if (landed === void 0)
    return "stale-scope";
  if (!landed)
    return "superseded";
  return (scope.deliveredBlockerAtMs ?? pair.deliveredAnswerAtMs) === void 0 ? "rearmed" : "kept";
}
function drainPendingAuxiliaryCoverage() {
  const drained = [...pending.values()].filter((pair) => !claimedPairs.has(pair));
  for (const pair of drained)
    pending.delete(pairKey(pair.filePath, pair.serverId, pair.sessionId));
  return drained;
}
function pendingAuxiliaryCoverageSize() {
  return pending.size;
}
function drainPendingAuxCapEvictedCount() {
  const count = capEvictedCount;
  capEvictedCount = 0;
  return count;
}
var MAX_NAPI_COVERAGE_ENTRIES = 50;
var napiFallbackCoverage = new BoundedFifoMap(MAX_NAPI_COVERAGE_ENTRIES);
function recordNapiFallbackCoverage(filePath, atMs = Date.now()) {
  const key = normalizeEphemeralMapKey(filePath);
  napiFallbackCoverage.delete(key);
  napiFallbackCoverage.set(key, atMs);
}
function napiFallbackCoveredSince(filePath, sinceMs) {
  const ts = napiFallbackCoverage.get(normalizeEphemeralMapKey(filePath));
  return ts !== void 0 && ts >= sinceMs;
}
function resetPendingAuxiliaryCoverage() {
  pending.clear();
  claimedPairs = /* @__PURE__ */ new WeakSet();
  capEvictedCount = 0;
  napiFallbackCoverage.clear();
}

// dist/clients/lsp/diagnostic-evidence.js
var evidenceStateKey = getProcessSingleton("lsp-diagnostic-evidence-state", 1, () => ({ key: /* @__PURE__ */ Symbol("pi-lens.lsp.diagnostic-evidence.state") }));
var EVIDENCE_STATE = evidenceStateKey.key;
function dataOf(state2) {
  return state2.evidence[EVIDENCE_STATE];
}
function createDiagnosticEvidence() {
  const data = {
    pushDiagnostics: /* @__PURE__ */ new Map(),
    pushDiagnosticTimestamps: /* @__PURE__ */ new Map(),
    documentPullDiagnostics: /* @__PURE__ */ new Map(),
    documentPullDiagnosticTimestamps: /* @__PURE__ */ new Map(),
    pendingDiagnostics: /* @__PURE__ */ new Map(),
    diagnosticsVersion: 0,
    diagnosticsVersionsByPath: /* @__PURE__ */ new Map(),
    sendLedgers: /* @__PURE__ */ new Map(),
    expectedPublicationsBeyondSends: /* @__PURE__ */ new Map(),
    diagnosticDocVersions: /* @__PURE__ */ new Map(),
    diagnosticBindings: /* @__PURE__ */ new Map(),
    pullResultIds: /* @__PURE__ */ new Map(),
    documentPullDiagnosticsBySource: /* @__PURE__ */ new Map(),
    pullGenerations: /* @__PURE__ */ new Map(),
    pullRequestSequences: /* @__PURE__ */ new Map(),
    workspacePullResultCache: /* @__PURE__ */ new Map()
  };
  const view = {
    get pushDiagnostics() {
      return data.pushDiagnostics;
    },
    get pushDiagnosticTimestamps() {
      return data.pushDiagnosticTimestamps;
    },
    get pendingDiagnostics() {
      return data.pendingDiagnostics;
    },
    get diagnosticDocVersions() {
      return data.diagnosticDocVersions;
    },
    get diagnosticBindings() {
      return data.diagnosticBindings;
    },
    get nonEmptyAnswerPhases() {
      return data.nonEmptyAnswerPhases;
    },
    get ownNoticeEchoes() {
      return data.ownNoticeEchoes;
    },
    get unwithdrawnPushFindings() {
      return data.unwithdrawnPushFindings;
    },
    get answeredUnder() {
      return data.answeredUnder;
    },
    get documentPullDiagnostics() {
      return data.documentPullDiagnostics;
    },
    get documentPullDiagnosticTimestamps() {
      return data.documentPullDiagnosticTimestamps;
    },
    get documentPullDiagnosticsBySource() {
      return data.documentPullDiagnosticsBySource;
    },
    get pullResultIds() {
      return data.pullResultIds;
    },
    get pullGenerations() {
      return data.pullGenerations;
    },
    get pullRequestSequences() {
      return data.pullRequestSequences;
    },
    get lastPullRequestSequence() {
      return data.lastPullRequestSequence;
    },
    get abandonedPullRequests() {
      return data.abandonedPullRequests;
    },
    get workspacePullResultCache() {
      return data.workspacePullResultCache;
    },
    get pullAnswerVersions() {
      return data.pullAnswerVersions;
    },
    get documentPullOutcome() {
      return data.documentPullOutcome;
    },
    get documentPullRequestedPaths() {
      return data.documentPullRequestedPaths;
    },
    get diagnosticsVersion() {
      return data.diagnosticsVersion;
    },
    get diagnosticsVersionsByPath() {
      return data.diagnosticsVersionsByPath;
    },
    get analyzedVersions() {
      return data.analyzedVersions;
    },
    get sendLedgers() {
      return data.sendLedgers;
    },
    get expectedPublicationsBeyondSends() {
      return data.expectedPublicationsBeyondSends;
    }
  };
  Object.defineProperty(view, EVIDENCE_STATE, { value: data });
  Object.freeze(view);
  return view;
}
function mergeDiagnosticLists(...lists) {
  const merged = [];
  const seen = /* @__PURE__ */ new Set();
  for (const diagnostic of lists.flatMap((list) => list ?? [])) {
    const key = [
      diagnostic.range.start.line,
      diagnostic.range.start.character,
      diagnostic.range.end.line,
      diagnostic.range.end.character,
      diagnostic.code ?? "",
      diagnostic.source ?? "",
      diagnostic.message
    ].join(":");
    if (seen.has(key))
      continue;
    seen.add(key);
    merged.push(diagnostic);
  }
  return merged;
}
function getMergedDiagnosticsForPath(state2, normalizedPath) {
  const legacy = state2;
  return mergeDiagnosticLists(dataOf(state2).pushDiagnostics?.get(normalizedPath) ?? legacy.diagnostics?.get(normalizedPath), dataOf(state2).documentPullDiagnostics?.get(normalizedPath));
}
var PULL_SOURCE_KEY_SEPARATOR = "\0";
var BARE_PULL_SOURCE = "";
function pullSourceKey(normalizedPath, identifier) {
  return identifier === void 0 ? normalizedPath : `${normalizedPath}${PULL_SOURCE_KEY_SEPARATOR}${identifier}`;
}
function pullSourceKeysForPath(state2, normalizedPath) {
  const prefix = `${normalizedPath}${PULL_SOURCE_KEY_SEPARATOR}`;
  return [
    normalizedPath,
    ...[...dataOf(state2).pullResultIds?.keys() ?? []].filter((key) => key.startsWith(prefix))
  ];
}
function pullSourcesFor(state2, normalizedPath) {
  const evidence = dataOf(state2);
  if (!evidence.documentPullDiagnosticsBySource) {
    evidence.documentPullDiagnosticsBySource = /* @__PURE__ */ new Map();
  }
  let sources = evidence.documentPullDiagnosticsBySource.get(normalizedPath);
  if (!sources) {
    sources = /* @__PURE__ */ new Map();
    evidence.documentPullDiagnosticsBySource.set(normalizedPath, sources);
  }
  return sources;
}
function pulledAnswer(state2, normalizedPath, identifier) {
  return dataOf(state2).documentPullDiagnosticsBySource?.get(normalizedPath)?.get(identifier ?? BARE_PULL_SOURCE);
}
function pullSourceDiagnostics(state2, normalizedPath, identifier) {
  const sources = dataOf(state2).documentPullDiagnosticsBySource?.get(normalizedPath);
  const stored = pulledAnswer(state2, normalizedPath, identifier);
  if (stored)
    return stored;
  return sources && sources.size > 0 ? [] : dataOf(state2).documentPullDiagnostics.get(normalizedPath) ?? [];
}
function storePullSourceDiagnostics(state2, normalizedPath, identifier, diagnostics) {
  const sources = pullSourcesFor(state2, normalizedPath);
  sources.set(identifier ?? BARE_PULL_SOURCE, diagnostics);
  storePullUnion(state2, normalizedPath, sources);
}
function storePullUnion(state2, normalizedPath, sources, stamp) {
  const merged = mergeDiagnosticLists(...sources.values());
  dataOf(state2).documentPullDiagnostics.set(normalizedPath, merged);
  if (stamp !== void 0)
    dataOf(state2).pullAnswerVersions?.set(merged, stamp);
}
function pullGenerationFor(state2, normalizedPath) {
  return dataOf(state2).pullGenerations?.get(normalizedPath) ?? 0;
}
function bumpPullGeneration(state2, normalizedPath) {
  const evidence = dataOf(state2);
  if (!evidence.pullGenerations)
    evidence.pullGenerations = /* @__PURE__ */ new Map();
  evidence.pullGenerations.set(normalizedPath, (evidence.pullGenerations.get(normalizedPath) ?? 0) + 1);
}
function claimPullRequestSequence(state2, sourceKey) {
  const evidence = dataOf(state2);
  if (!evidence.pullRequestSequences)
    evidence.pullRequestSequences = /* @__PURE__ */ new Map();
  const next = (evidence.lastPullRequestSequence ?? 0) + 1;
  evidence.lastPullRequestSequence = next;
  evidence.pullRequestSequences.set(sourceKey, next);
  return next;
}
function isNewestPullRequest(state2, sourceKey, sequence) {
  return (dataOf(state2).pullRequestSequences?.get(sourceKey) ?? 0) === sequence;
}
function retirePullSource(state2, identifier) {
  const suffix = `${PULL_SOURCE_KEY_SEPARATOR}${identifier}`;
  for (const source of [
    dataOf(state2).pullResultIds,
    dataOf(state2).pullRequestSequences
  ]) {
    if (!source)
      continue;
    for (const key of source.keys()) {
      if (key.endsWith(suffix))
        source.delete(key);
    }
  }
  for (const [normalizedPath, sources] of dataOf(state2).documentPullDiagnosticsBySource ?? []) {
    const retired = sources.get(identifier);
    sources.delete(identifier);
    if (retired?.length) {
      const previous = dataOf(state2).documentPullDiagnostics.get(normalizedPath);
      const stamp = previous && dataOf(state2).pullAnswerVersions?.get(previous);
      storePullUnion(state2, normalizedPath, sources, stamp);
    }
    if (retired)
      bumpDiagnosticsVersion(state2, normalizedPath);
    state2.diagnosticEmitter.emit("diagnostics", normalizedPath);
  }
}
function bumpDiagnosticsVersion(state2, normalizedPath) {
  dataOf(state2).diagnosticsVersion += 1;
  dataOf(state2).diagnosticsVersionsByPath?.set(normalizedPath, dataOf(state2).diagnosticsVersion);
}
function ledgerFor(state2, normalizedPath) {
  const ledgers = dataOf(state2).sendLedgers;
  let ledger = ledgers.get(normalizedPath);
  if (!ledger) {
    ledger = {
      answered: 0,
      credited: false,
      readThrough: false,
      lapsed: false,
      ambiguous: false,
      lastSentAt: 0
    };
    ledgers.set(normalizedPath, ledger);
  }
  return ledger;
}
function recordPublicationReceipt(state2, normalizedPath, docVersion, sentAtReceipt) {
  const { sent } = publicationCountsForPath(state2, normalizedPath);
  const cap = sentAtReceipt === void 0 ? sent : Math.min(sent, sentAtReceipt);
  const versionless = docVersion === void 0;
  if (sent === 0) {
    ledgerFor(state2, normalizedPath);
    return {
      versionless,
      ...versionless ? { pairedSend: sent, unattributed: false } : {},
      unattributed: false
    };
  }
  const hadLedger = dataOf(state2).sendLedgers.has(normalizedPath);
  const ledger = ledgerFor(state2, normalizedPath);
  const answeredBefore = ledger.answered;
  if (versionless && ledger.readThrough && answerRulesOf(state2).publishOrder === "in-order") {
    ledger.answered = Math.max(answeredBefore, cap);
    ledger.credited = true;
    ledger.readThrough = false;
    return { versionless, pairedSend: cap, unattributed: false };
  }
  ledger.answered = Math.max(answeredBefore, Math.min(answeredBefore + 1, cap));
  ledger.credited = true;
  if (!versionless)
    return { versionless, unattributed: false };
  if (!hadLedger)
    return { versionless, pairedSend: cap, unattributed: false };
  return {
    versionless,
    pairedSend: cap,
    unattributed: ledger.ambiguous || ledger.lapsed
  };
}
function rebaselineForRulesRefresh(state2) {
  const ledgers = dataOf(state2).sendLedgers;
  let rebaselined = 0;
  for (const [normalizedPath, ledger] of ledgers) {
    if (!ledger.credited)
      continue;
    ledger.answered -= 1;
    rebaselined += 1;
    void normalizedPath;
  }
  for (const normalizedPath of dataOf(state2).pendingDiagnostics.keys()) {
    const existing = ledgers.get(normalizedPath);
    if ((existing?.credited ?? false) || publicationCountsForPath(state2, normalizedPath).sent === 0)
      continue;
    const ledger = ledgerFor(state2, normalizedPath);
    ledger.answered = -1;
    ledger.credited = true;
    rebaselined += 1;
  }
  logLatency({
    type: "phase",
    phase: "lsp_rules_refreshed",
    filePath: state2.root,
    durationMs: 0,
    metadata: {
      serverId: state2.serverId,
      rebaselinedPaths: rebaselined,
      heldEmptyPublishes: state2.heldEmptyPublishes ?? 0
    }
  });
  state2.heldEmptyPublishes = 0;
}
function publicationCountsForPath(state2, normalizedPath) {
  const lastSent = state2.documentVersions.get(normalizedPath);
  return {
    sent: (lastSent === void 0 ? 0 : lastSent + 1) + (dataOf(state2).expectedPublicationsBeyondSends?.get(normalizedPath) ?? 0),
    published: dataOf(state2).sendLedgers?.get(normalizedPath)?.answered ?? 0
  };
}
function owedSendsForPath(state2, normalizedPath) {
  const { sent, published } = publicationCountsForPath(state2, normalizedPath);
  return Math.max(0, sent - published);
}
function noteAnswerableSend(state2, normalizedPath) {
  const ledger = ledgerFor(state2, normalizedPath);
  const now = Date.now();
  const { sent } = publicationCountsForPath(state2, normalizedPath);
  const priorOwed = Math.max(0, sent - 1 - ledger.answered);
  const rules = answerRulesOf(state2);
  ledger.readThrough = false;
  if (priorOwed === 0) {
    ledger.lapsed = false;
    ledger.ambiguous = false;
  } else if (rules.publishOrder === "out-of-order") {
    if (now - ledger.lastSentAt > readLateAuxRearmTtlMs()) {
      ledger.answered += priorOwed;
      ledger.ambiguous = false;
    } else {
      ledger.ambiguous = true;
    }
  } else {
    const lapse = rules.owedLapsesAfterMs;
    if (lapse !== void 0 && now - ledger.lastSentAt > lapse) {
      ledger.answered += priorOwed;
      ledger.lapsed = true;
    }
  }
  ledger.lastSentAt = now;
}
function noteSendsRead(state2, normalizedPath) {
  ledgerFor(state2, normalizedPath).readThrough = true;
}
function answerBacklogForPath(state2, normalizedPath) {
  const reading = readStoredAnswer(state2, normalizedPath);
  const owedSends = owedSendsForPath(state2, normalizedPath);
  const unattributed = reading.kind === "unconfirmed" && reading.rule === "PUBLISH_VERSION" && reading.reason === "unattributed" || reading.kind === "finding" && reading.pushBinding === "unattributed";
  return {
    owedSends,
    unattributed,
    // #6230: the terminal burst state. A fresh send has zero prior debt
    // (`noteAnswerableSend` clears `ambiguous`), so the send itself is the
    // transition waiting can never make.
    recoveryOwed: unattributed && owedSends === 0
  };
}
function noteScanReplyFailure(state2, params) {
  const { message, stack } = params ?? {};
  if (message !== "Error resolving reply" || typeof stack !== "string" || !stack.includes("Scan_helpers.scan_file.get_diagnostics"))
    return;
  const owing = /* @__PURE__ */ new Set();
  for (const normalizedPath of [
    ...state2.documentVersions.keys(),
    ...dataOf(state2).expectedPublicationsBeyondSends?.keys() ?? []
  ])
    if (owedSendsForPath(state2, normalizedPath) > 0)
      owing.add(normalizedPath);
  const [only] = owing;
  if (owing.size === 1 && only !== void 0) {
    recordPublicationReceipt(state2, only, void 0, publicationCountsForPath(state2, only).sent);
    return;
  }
  incrementDegradationCount({
    kind: "lsp-scan-failure-unattributed",
    subject: state2.serverId,
    reason: `a scan reported failed while ${String(owing.size)} paths owed an answer; counted for none`
  });
}
function diagnosticsPublishedAtForPath(state2, normalizedPath) {
  const ts = Math.max(dataOf(state2).pushDiagnosticTimestamps?.get(normalizedPath) ?? 0, dataOf(state2).documentPullDiagnosticTimestamps?.get(normalizedPath) ?? 0);
  return ts > 0 ? ts : void 0;
}
function noteOwnNoticeQueued(state2, normalizedPath, uri, sentVersion) {
  (dataOf(state2).ownNoticeEchoes ??= /* @__PURE__ */ new Map()).set(normalizedPath, {
    uri,
    sentVersion,
    flushed: false,
    sawNonEmpty: false
  });
}
function noteOwnNoticeFlushed(state2, changes) {
  const echoes = dataOf(state2).ownNoticeEchoes;
  if (!echoes)
    return;
  for (const [normalizedPath, echo] of echoes) {
    if (!echo.flushed && changes.length === 1 && changes[0]?.uri === echo.uri)
      echo.flushed = true;
    else
      echoes.delete(normalizedPath);
  }
}
function holdEmptyEchoOfOwnNotice(state2, normalizedPath, diagnosticCount, docVersion) {
  const echo = dataOf(state2).ownNoticeEchoes?.get(normalizedPath);
  if (!echo || docVersion !== void 0 || echo.sentVersion !== state2.documentVersions.get(normalizedPath))
    return false;
  if (diagnosticCount > 0) {
    echo.sawNonEmpty = true;
    return false;
  }
  if (!echo.flushed || !echo.sawNonEmpty)
    return false;
  dataOf(state2).ownNoticeEchoes?.delete(normalizedPath);
  incrementDegradationCount({
    kind: "lsp-watched-echo-held",
    subject: state2.serverId,
    reason: "an empty version-less publish followed the client's own watched-files notice for a document the server had already reported on"
  });
  return true;
}
function invalidatePullStateForPath(state2, normalizedPath) {
  dataOf(state2).documentPullRequestedPaths?.delete(normalizedPath);
  dataOf(state2).documentPullDiagnostics?.delete(normalizedPath);
  dataOf(state2).documentPullDiagnosticTimestamps?.delete(normalizedPath);
  for (const key of pullSourceKeysForPath(state2, normalizedPath)) {
    dataOf(state2).pullResultIds?.delete(key);
  }
  dataOf(state2).documentPullDiagnosticsBySource?.delete(normalizedPath);
  bumpPullGeneration(state2, normalizedPath);
  dataOf(state2).workspacePullResultCache?.delete(normalizedPath);
}
function clearDiagnosticsForPath(state2, normalizedPath) {
  const legacy = state2;
  dataOf(state2).pushDiagnostics?.delete(normalizedPath);
  dropPendingReceipt(state2, normalizedPath);
  dataOf(state2).pushDiagnosticTimestamps?.delete(normalizedPath);
  dataOf(state2).diagnosticDocVersions?.delete(normalizedPath);
  dataOf(state2).nonEmptyAnswerPhases?.delete(normalizedPath);
  dataOf(state2).ownNoticeEchoes?.delete(normalizedPath);
  dataOf(state2).diagnosticBindings?.delete(normalizedPath);
  dataOf(state2).diagnosticsVersionsByPath?.delete(normalizedPath);
  dataOf(state2).analyzedVersions?.delete(normalizedPath);
  invalidatePullStateForPath(state2, normalizedPath);
  legacy.diagnostics?.delete(normalizedPath);
  legacy.diagnosticTimestamps?.delete(normalizedPath);
}
function retractUnscannedEmptyPublications(state2) {
  let retracted = 0;
  const emptyStoredPaths = [];
  for (const [normalizedPath, diags] of dataOf(state2).pushDiagnostics) {
    if (diags.length === 0)
      emptyStoredPaths.push(normalizedPath);
  }
  for (const normalizedPath of emptyStoredPaths) {
    dataOf(state2).pushDiagnostics.delete(normalizedPath);
    dataOf(state2).pushDiagnosticTimestamps.delete(normalizedPath);
    dataOf(state2).diagnosticDocVersions.delete(normalizedPath);
    dataOf(state2).diagnosticBindings.delete(normalizedPath);
    dataOf(state2).diagnosticsVersionsByPath.delete(normalizedPath);
    retracted += 1;
    emitBounded("lsp_publish_dropped_server_config_failed", `${state2.serverId}:dropped:${normalizedPath}`, {
      filePath: normalizedPath,
      durationMs: 0,
      metadata: {
        serverId: state2.serverId,
        via: "retracted",
        message: state2.configLoadFailure?.message ?? ""
      }
    }, {
      ledgerKind: "lsp-server-config-load-failed",
      reason: `stored empty answer retracted: ${state2.configLoadFailure?.message ?? ""}`,
      risingEdgePer: "identity"
    });
  }
  return retracted;
}
function trackAbandonedPullRequest(state2, sourceKey, requestPromise) {
  const evidence = dataOf(state2);
  if (!evidence.abandonedPullRequests)
    evidence.abandonedPullRequests = /* @__PURE__ */ new Map();
  evidence.abandonedPullRequests.set(sourceKey, requestPromise);
  const release = () => {
    if (evidence.abandonedPullRequests?.get(sourceKey) === requestPromise) {
      evidence.abandonedPullRequests.delete(sourceKey);
    }
  };
  requestPromise.then(release, release);
}
function noteAnsweredUnder(state2, answer, given) {
  if (answer)
    (dataOf(state2).answeredUnder ??= /* @__PURE__ */ new WeakMap()).set(answer, given);
}
function expectSaveRescan(state2, normalizedPath) {
  const beyond = dataOf(state2).expectedPublicationsBeyondSends;
  beyond?.set(normalizedPath, (beyond.get(normalizedPath) ?? 0) + 1);
}
function giveBackSaveRescan(state2, normalizedPath) {
  const beyond = dataOf(state2).expectedPublicationsBeyondSends;
  const current = beyond?.get(normalizedPath);
  if (beyond && current !== void 0 && current > 0)
    beyond.set(normalizedPath, current - 1);
}
var WORKSPACE_PULL_RESULT_CACHE_MAX = 4096;
function dropPendingReceipt(state2, normalizedPath) {
  const pending2 = dataOf(state2).pendingDiagnostics?.get(normalizedPath);
  if (!pending2)
    return;
  clearTimeout(pending2.timer);
  dataOf(state2).pendingDiagnostics.delete(normalizedPath);
}
function armPendingReceipt(state2, normalizedPath, receipt) {
  dataOf(state2).pendingDiagnostics.set(normalizedPath, receipt);
}
function takePendingReceipt(state2, normalizedPath) {
  dataOf(state2).pendingDiagnostics.delete(normalizedPath);
}
function cancelAllPendingReceipts(state2) {
  for (const { timer } of dataOf(state2).pendingDiagnostics.values()) {
    clearTimeout(timer);
  }
  dataOf(state2).pendingDiagnostics.clear();
}
function retainFindingsOnClose(state2, normalizedPath) {
  dropPendingReceipt(state2, normalizedPath);
  bumpPullGeneration(state2, normalizedPath);
}
function noteUnwithdrawnPushFinding(state2, normalizedPath) {
  (dataOf(state2).unwithdrawnPushFindings ??= /* @__PURE__ */ new Set()).add(normalizedPath);
}
function hasUnwithdrawnPushFinding(state2, normalizedPath) {
  if (state2.evidence.unwithdrawnPushFindings?.has(normalizedPath))
    return true;
  return readStoredAnswer(state2, normalizedPath).kind === "unconfirmed";
}
function stampNonEmptyAnswerPhase(state2, normalizedPath, phase) {
  (dataOf(state2).nonEmptyAnswerPhases ??= /* @__PURE__ */ new Map()).set(normalizedPath, phase);
}
function storePushAnswer(state2, normalizedPath, diagnostics, docVersion, receipt) {
  const evidence = dataOf(state2);
  evidence.pushDiagnostics.set(normalizedPath, diagnostics);
  noteAnsweredUnder(state2, diagnostics, state2.serverStatus?.revision);
  if (diagnostics.length === 0)
    evidence.unwithdrawnPushFindings?.delete(normalizedPath);
  evidence.pushDiagnosticTimestamps.set(normalizedPath, Date.now());
  if (docVersion !== void 0) {
    evidence.diagnosticDocVersions.set(normalizedPath, docVersion);
  } else {
    evidence.diagnosticDocVersions.delete(normalizedPath);
  }
  if (docVersion === void 0) {
    evidence.diagnosticBindings.delete(normalizedPath);
  } else {
    const sent = state2.documentContentHashes.get(normalizedPath);
    evidence.diagnosticBindings.set(normalizedPath, {
      version: docVersion,
      contentHash: sent && sent.version === docVersion ? sent.hash : void 0
    });
  }
  bumpDiagnosticsVersion(state2, normalizedPath);
  const ledger = dataOf(state2).sendLedgers?.get(normalizedPath);
  if (ledger) {
    if (docVersion === void 0) {
      const pairedSend = receipt?.pairedSend ?? publicationCountsForPath(state2, normalizedPath).sent;
      ledger.storedAnswer = {
        kind: "versionless",
        pairedSend,
        unattributed: receipt?.unattributed ?? false
      };
    } else {
      ledger.storedAnswer = {
        kind: "versioned",
        unattributed: false
      };
    }
  }
}
function forgetAnalyzedVersion(state2, normalizedPath) {
  dataOf(state2).analyzedVersions?.delete(normalizedPath);
}
function noteAnalyzedVersion(state2, normalizedPath, analyzed) {
  const evidence = dataOf(state2);
  evidence.analyzedVersions ??= /* @__PURE__ */ new Map();
  evidence.analyzedVersions.set(normalizedPath, analyzed);
}
function clearPullStateOnRefresh(state2) {
  dataOf(state2).workspacePullResultCache.clear();
  for (const normalizedPath of state2.openDocuments) {
    invalidatePullStateForPath(state2, normalizedPath);
    dataOf(state2).diagnosticBindings?.delete(normalizedPath);
    dataOf(state2).diagnosticsVersionsByPath?.delete(normalizedPath);
  }
}
function stampPullAnswer(state2, normalizedPath, answer, complete) {
  bumpDiagnosticsVersion(state2, normalizedPath);
  const evidence = dataOf(state2);
  evidence.diagnosticBindings.set(normalizedPath, {
    contentHash: state2.documentContentHashes.get(normalizedPath)?.hash
  });
  evidence.pullAnswerVersions ??= /* @__PURE__ */ new WeakMap();
  evidence.pullAnswerVersions.set(answer, evidence.diagnosticsVersion);
  if (!complete)
    return;
  for (const slice of pullSourcesFor(state2, normalizedPath).values()) {
    if (slice.length > 0)
      evidence.pullAnswerVersions.set(slice, evidence.diagnosticsVersion);
  }
}
function notePullRequested(state2, normalizedPath) {
  (dataOf(state2).documentPullRequestedPaths ??= /* @__PURE__ */ new Set()).add(normalizedPath);
}
function datePullAnswer(state2, normalizedPath, identifier, answeredAt, revision) {
  if (!dataOf(state2).documentPullDiagnostics.has(normalizedPath))
    return;
  dataOf(state2).documentPullDiagnosticTimestamps.set(normalizedPath, answeredAt);
  const answer = pulledAnswer(state2, normalizedPath, identifier);
  noteAnsweredUnder(state2, answer, revision);
}
function storeRelatedPullAnswer(state2, normalizedPath, identifier, diagnostics) {
  storePullSourceDiagnostics(state2, normalizedPath, identifier, diagnostics);
  dataOf(state2).diagnosticBindings.delete(normalizedPath);
}
function recordPullResultId(state2, sourceKey, resultId) {
  if (resultId !== void 0) {
    dataOf(state2).pullResultIds.set(sourceKey, resultId);
  } else {
    dataOf(state2).pullResultIds.delete(sourceKey);
  }
}
function notePullAnswered(state2) {
  dataOf(state2).documentPullOutcome = "answered";
}
function notePullFailed(state2) {
  if (dataOf(state2).documentPullOutcome !== "answered")
    dataOf(state2).documentPullOutcome = "failed";
}
function renewWorkspacePullResultId(state2, normalizedPath, prior, resultId) {
  dataOf(state2).workspacePullResultCache.set(normalizedPath, {
    ...prior,
    diagnostics: prior.diagnostics,
    resultId
  });
}
function recordWorkspacePullResult(state2, normalizedPath, result) {
  const results = dataOf(state2).workspacePullResultCache;
  if (result === void 0) {
    results.delete(normalizedPath);
    return;
  }
  if (results.size >= WORKSPACE_PULL_RESULT_CACHE_MAX)
    results.clear();
  results.set(normalizedPath, result);
}
function resetPublicationCountOnFirstOpen(state2, normalizedPath) {
  if (!dataOf(state2).expectedPublicationsBeyondSends?.has(normalizedPath)) {
    const ledger = dataOf(state2).sendLedgers?.get(normalizedPath);
    if (ledger) {
      ledger.answered = 0;
      ledger.credited = false;
    }
  }
}
function carryExpectedPublicationsAcrossClose(state2, normalizedPath) {
  dataOf(state2).expectedPublicationsBeyondSends?.set(normalizedPath, publicationCountsForPath(state2, normalizedPath).sent);
}
var CONFORMANT_ANSWER_RULES = {
  publishOrder: "in-order",
  firstPushComplete: false,
  emptyUntilAnalyzed: false,
  serverCancelledRetrigger: true,
  progressAnnouncesLoading: false
};
function answerRulesOf(state2) {
  return state2.answerRules ?? CONFORMANT_ANSWER_RULES;
}
var NO_ANSWER = { kind: "none" };
function readingAnswers(reading) {
  return reading.kind === "finding" || reading.kind === "clean";
}
function pullDiagnosticSources(state2) {
  const identifiers = /* @__PURE__ */ new Set();
  for (const registration of state2.dynamicRegistrations?.values() ?? []) {
    if (registration.method !== "textDocument/diagnostic")
      continue;
    if (registration.identifier)
      identifiers.add(registration.identifier);
  }
  return [void 0, ...[...identifiers].sort((a, b) => a.localeCompare(b))];
}
function serverNotReady(state2) {
  return state2.serverStatus?.quiescent === false || !!state2.serverStatus?.failed;
}
function emptyAnswerStands(state2, given) {
  return !serverNotReady(state2) && (given ?? 1) === (state2.serverStatus?.revision ?? 1);
}
function storedVersionAwaitsAnalysis(state2, normalizedPath) {
  if (!answerRulesOf(state2).emptyUntilAnalyzed)
    return false;
  const stored = dataOf(state2).diagnosticDocVersions?.get(normalizedPath);
  return stored === void 0 || dataOf(state2).analyzedVersions?.get(normalizedPath) !== stored || dataOf(state2).pendingDiagnostics.has(normalizedPath);
}
function allPullSourcesCurrent(state2, normalizedPath) {
  const sources = dataOf(state2).documentPullDiagnosticsBySource?.get(normalizedPath);
  if (!sources?.size)
    return false;
  return pullDiagnosticSources(state2).every((id) => {
    const answer = sources.get(id ?? BARE_PULL_SOURCE);
    return answer !== void 0 && emptyAnswerStands(state2, dataOf(state2).answeredUnder?.get(answer));
  });
}
function pushBindingOf(state2, normalizedPath) {
  const stored = dataOf(state2).diagnosticDocVersions.get(normalizedPath);
  if (stored !== void 0) {
    const sent2 = state2.documentVersions.get(normalizedPath);
    return sent2 !== void 0 && stored < sent2 ? "older-version" : "current";
  }
  const stamp = dataOf(state2).sendLedgers?.get(normalizedPath)?.storedAnswer;
  if (!stamp || stamp.kind !== "versionless")
    return "current";
  const sent = publicationCountsForPath(state2, normalizedPath).sent;
  return !stamp.unattributed && stamp.pairedSend === sent ? "current" : "unattributed";
}
function refusalOfEmptyPush(state2, normalizedPath, push, pushBinding) {
  if (pushBinding !== "current")
    return {
      kind: "unconfirmed",
      rule: "PUBLISH_VERSION",
      reason: pushBinding
    };
  if (storedVersionAwaitsAnalysis(state2, normalizedPath))
    return {
      kind: "unconfirmed",
      rule: "DOCUMENT_ANALYZED",
      reason: "not-analyzed"
    };
  if (dataOf(state2).documentPullRequestedPaths?.has(normalizedPath) && state2.workspaceDiagnosticsSupport.mode === "pull" && !answerRulesOf(state2).firstPushComplete)
    return { kind: "unconfirmed", rule: "FIRST_PUBLISH", reason: "pull-due" };
  if (!emptyAnswerStands(state2, dataOf(state2).answeredUnder?.get(push)))
    return {
      kind: "unconfirmed",
      rule: "SERVER_STATUS_READY",
      reason: "readiness-changed"
    };
  return void 0;
}
function readStoredAnswer(state2, normalizedPath, options = {}) {
  const evidence = dataOf(state2);
  const push = evidence.pushDiagnostics?.get(normalizedPath);
  const pulled = evidence.documentPullDiagnostics?.get(normalizedPath);
  const legacy = state2.diagnostics?.get(normalizedPath);
  if (push === void 0 && pulled === void 0 && legacy === void 0)
    return NO_ANSWER;
  const stamp = evidence.diagnosticsVersionsByPath?.get(normalizedPath) ?? 0;
  if (options.minVersion !== void 0 && stamp <= options.minVersion)
    return NO_ANSWER;
  const publishedAt = diagnosticsPublishedAtForPath(state2, normalizedPath);
  const binding = evidence.diagnosticBindings?.get(normalizedPath);
  const pushBinding = push === void 0 ? "current" : pushBindingOf(state2, normalizedPath);
  if ((push ?? legacy ?? []).length > 0 || (pulled ?? []).length > 0)
    return {
      kind: "finding",
      get diagnostics() {
        return getMergedDiagnosticsForPath(state2, normalizedPath);
      },
      publishedAt,
      binding,
      pushBinding
    };
  if (allPullSourcesCurrent(state2, normalizedPath))
    return { kind: "clean", basis: "pull-current", publishedAt, binding };
  if (push === void 0) {
    const sources = evidence.documentPullDiagnosticsBySource?.get(normalizedPath);
    const allAnswered = pullDiagnosticSources(state2).every((id) => sources?.has(id ?? BARE_PULL_SOURCE));
    return allAnswered ? {
      kind: "unconfirmed",
      rule: "SERVER_STATUS_READY",
      reason: "readiness-changed"
    } : {
      kind: "unconfirmed",
      rule: "DYNAMIC_REGISTRATION",
      reason: "pull-source-unanswered"
    };
  }
  return refusalOfEmptyPush(state2, normalizedPath, push, pushBinding) ?? {
    kind: "clean",
    basis: evidence.diagnosticDocVersions.has(normalizedPath) ? "versioned-current" : "attributed",
    publishedAt,
    binding
  };
}

// dist/clients/lsp/workspace-diagnostics-cache.js
import * as fs6 from "node:fs";
import * as path7 from "node:path";

// dist/clients/reverse-deps.js
import * as path6 from "node:path";
function rankFilesByReverseDependencyCentrality(index) {
  const files = /* @__PURE__ */ new Set([
    ...Object.keys(index.imports),
    ...Object.keys(index.importedBy)
  ]);
  return [...files].sort((a, b) => {
    const fanIn = (index.importedBy[b]?.length ?? 0) - (index.importedBy[a]?.length ?? 0);
    if (fanIn !== 0)
      return fanIn;
    const fanOut = (index.imports[b]?.length ?? 0) - (index.imports[a]?.length ?? 0);
    return fanOut || a.localeCompare(b);
  });
}
function sortedUnique(values) {
  return [...new Set([...values].map((value) => normalizeMapKey(value)))].sort((a, b) => a.localeCompare(b));
}
function addEdge(index, fromFile, toFile) {
  const from = normalizeMapKey(fromFile);
  const to = normalizeMapKey(toFile);
  if (from === to)
    return;
  (index.imports[from] ??= []).push(to);
  (index.importedBy[to] ??= []).push(from);
}
function normalizeIndex(index) {
  const importFileKeys = [...new Set(Object.keys(index.imports))].sort((a, b) => a.localeCompare(b));
  const allFileKeys = /* @__PURE__ */ new Set([
    ...importFileKeys,
    ...Object.keys(index.importedBy)
  ]);
  const imports = {};
  for (const file of importFileKeys) {
    imports[file] = sortedUnique(index.imports[file] ?? []);
  }
  const importedBy = {};
  for (const file of [...allFileKeys].sort((a, b) => a.localeCompare(b))) {
    importedBy[file] = sortedUnique(index.importedBy[file] ?? []);
  }
  return { ...index, imports, importedBy };
}
function filePathForNode(graph, nodeId) {
  const filePath = graph.nodes.get(nodeId)?.filePath;
  return filePath ? normalizeMapKey(filePath) : void 0;
}
function buildReverseDependencyIndexFromGraph(args) {
  const index = {
    projectRoot: normalizeMapKey(path6.resolve(args.cwd)),
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    seq: args.seq,
    imports: {},
    importedBy: {},
    source: "review-graph"
  };
  for (const filePath of args.graph.fileNodes.keys()) {
    const normalized = normalizeMapKey(filePath);
    index.imports[normalized] ??= [];
    index.importedBy[normalized] ??= [];
  }
  for (const edge of args.graph.edges) {
    if (edge.kind !== "imports")
      continue;
    const fromFile = filePathForNode(args.graph, edge.from);
    const toFile = filePathForNode(args.graph, edge.to);
    if (!fromFile || !toFile)
      continue;
    addEdge(index, fromFile, toFile);
  }
  return normalizeIndex(index);
}
function buildReverseDependencyIndexFromSnapshot(snapshot) {
  const reverseDeps = snapshot.reverseDeps ?? {};
  const hasReverseDeps = Object.keys(reverseDeps).length > 0;
  const fileEntries = Object.entries(snapshot.files ?? {});
  const hasFileImports = fileEntries.some(([, file]) => Array.isArray(file.imports));
  if (!hasReverseDeps && !hasFileImports)
    return null;
  const index = {
    projectRoot: normalizeMapKey(snapshot.projectRoot),
    generatedAt: snapshot.generatedAt,
    seq: snapshot.seq,
    imports: {},
    importedBy: {},
    source: "project-snapshot"
  };
  for (const [filePath, file] of fileEntries) {
    const normalized = normalizeMapKey(file.path || filePath);
    if (Array.isArray(file.imports)) {
      const imports = sortedUnique(file.imports);
      index.imports[normalized] = imports;
      for (const imported of imports) {
        index.importedBy[imported] ??= [];
        index.importedBy[imported].push(normalized);
      }
    }
    index.importedBy[normalized] ??= [];
  }
  for (const [filePath, importers] of Object.entries(reverseDeps)) {
    const normalized = normalizeMapKey(filePath);
    index.importedBy[normalized] = sortedUnique([
      ...index.importedBy[normalized] ?? [],
      ...importers
    ]);
    for (const importer of index.importedBy[normalized]) {
      if (index.imports[importer] === void 0)
        continue;
      if (!index.imports[importer].includes(normalized)) {
        index.imports[importer].push(normalized);
      }
    }
  }
  return normalizeIndex(index);
}
function loadReverseDependencyIndexFromSnapshot(args) {
  const snapshot = loadProjectSnapshot(args.cwd);
  if (!snapshot)
    return null;
  if (typeof args.currentProjectSeq === "number" && snapshot.seq !== args.currentProjectSeq) {
    return null;
  }
  return buildReverseDependencyIndexFromSnapshot(snapshot);
}
function getReverseDepsFromIndex(index, filePath) {
  return sortedUnique(index.importedBy[normalizeMapKey(path6.resolve(filePath))] ?? []);
}

// dist/clients/lsp/workspace-diagnostics-cache.js
var WORKSPACE_DIAGNOSTICS_CACHE_VERSION = 6;
var RELEASED_OLDER_CACHE_VERSIONS = /* @__PURE__ */ new Set([
  1,
  2,
  3,
  4,
  5
]);
var CACHE_FILE = "lsp-workspace-diagnostics.json";
function cachePath(cwd) {
  return path7.join(getProjectDataDir(cwd), "cache", CACHE_FILE);
}
var MAX_REGISTERED_CWDS = 64;
var _registeredCwds = /* @__PURE__ */ new Set();
function clearAllWorkspaceDiagnosticsCaches() {
  for (const cwd of _registeredCwds) {
    clearWorkspaceDiagnosticsCache(cwd);
  }
}
function clearWorkspaceDiagnosticsCacheAtAndAbove(cwd, ceiling = process.cwd()) {
  const root = path7.resolve(cwd);
  const workspaceRoot = path7.resolve(ceiling);
  clearWorkspaceDiagnosticsCache(root);
  if (relativeInside(workspaceRoot, root) === void 0)
    return;
  if (normalizeMapKey(root) === normalizeMapKey(workspaceRoot))
    return;
  for (const ancestor of walkUpDirs(path7.dirname(root), { spelling: true })) {
    clearWorkspaceDiagnosticsCache(ancestor);
    if (normalizeMapKey(ancestor) === normalizeMapKey(workspaceRoot))
      return;
  }
}
var _cacheEpochs = createGenerationMap("workspace-diagnostics-cache", {
  normalizeKey: normalizeMapKey
});
function loadWorkspaceDiagnosticsCache(cwd) {
  return readJsonCache(cachePath(cwd), (parsed) => {
    if (!parsed || typeof parsed !== "object")
      return void 0;
    const cache = parsed;
    if (cache.version !== WORKSPACE_DIAGNOSTICS_CACHE_VERSION) {
      if (RELEASED_OLDER_CACHE_VERSIONS.has(cache.version)) {
        recordDegradationOnce({
          kind: "lsp-workspace-cache-migration",
          subject: path7.resolve(cwd),
          reason: `rejected v${cache.version} cache with ${cache.entries && typeof cache.entries === "object" ? Object.keys(cache.entries).length : 0} entries during cache version migration`
        });
      }
      return void 0;
    }
    if (!cache.entries || typeof cache.entries !== "object")
      return void 0;
    const validEntries = {};
    for (const [key, entry] of Object.entries(cache.entries)) {
      if (!entry || typeof entry !== "object")
        continue;
      if (!Array.isArray(entry.diagnostics) || entry.diagnostics.some((diagnostic) => !diagnostic || typeof diagnostic !== "object" || typeof diagnostic.serverId !== "string" || diagnostic.serverId.length === 0)) {
        continue;
      }
      validEntries[key] = entry;
    }
    return { ...cache, entries: validEntries };
  });
}
function saveWorkspaceDiagnosticsCache(cwd, cache) {
  const filePath = cachePath(cwd);
  fs6.mkdirSync(path7.dirname(filePath), { recursive: true });
  writeFileAtomic(filePath, JSON.stringify(cache, null, 2), {
    bestEffort: false
  });
}
function clearWorkspaceDiagnosticsCache(cwd) {
  const root = path7.resolve(cwd);
  _cacheEpochs.bump(root);
  try {
    saveWorkspaceDiagnosticsCache(root, {
      version: WORKSPACE_DIAGNOSTICS_CACHE_VERSION,
      entries: {}
    });
  } catch {
  }
}
var WORKSPACE_DIAGNOSTICS_FINDING_MAX_AGE_MS = 4 * 60 * 6e4;
function classifyWorkspaceDiagnosticsCacheExpiry(entry, now, sessionStartedAt, fileCreatedAt = 0) {
  const findings = Array.isArray(entry.diagnostics) ? entry.diagnostics.length : 0;
  if (findings > 0 && entry.scannedAt < sessionStartedAt)
    return "pre-session";
  if (fileCreatedAt > 0 && entry.scannedAt <= fileCreatedAt) {
    return "file-created";
  }
  if (findings === 0)
    return void 0;
  if (now - entry.scannedAt > WORKSPACE_DIAGNOSTICS_FINDING_MAX_AGE_MS) {
    return "max-age";
  }
  return void 0;
}
function isEntryFresh(filePath, entry, getImports) {
  let ownStat;
  try {
    ownStat = fs6.statSync(filePath);
  } catch {
    return false;
  }
  if (entry.sizeBytes !== void 0 && ownStat.size !== entry.sizeBytes) {
    return false;
  }
  if (ownStat.mtimeMs !== entry.mtimeMs) {
    if (entry.contentHash === void 0 || ownStat.size > CONTENT_HASH_MAX_BYTES)
      return false;
    try {
      if (hashFileBytes(filePath) !== entry.contentHash)
        return false;
    } catch {
      return false;
    }
  }
  const imports = getImports(filePath);
  if (imports === void 0) {
    return entry.depIndexAtScan !== true;
  }
  for (const dep of imports) {
    let mtimeMs;
    try {
      mtimeMs = fs6.statSync(dep).mtimeMs;
    } catch {
      return false;
    }
    const verdict = freshnessFromMtime({
      mtimeMs,
      referenceMs: entry.scannedAt
    });
    if (verdict.verdict === "stale")
      return false;
  }
  return true;
}
function cacheKeyFor(filePath) {
  return normalizeMapKey(filePath);
}
function buildScopeKey(clientScope, excludeServerIds) {
  const excluded = excludeServerIds ? [...excludeServerIds].sort(compareOrdinal) : [];
  return `${clientScope}|${excluded.join(",")}`;
}
function buildProbeScopeKey(clientScope, configDisabledServerIds) {
  const off = [...configDisabledServerIds ?? []].sort(compareOrdinal);
  const base = buildScopeKey(clientScope);
  return off.length === 0 ? base : `${base}off=${off.join(",")}`;
}
function createWorkspaceDiagnosticsCacheContext(cwd) {
  const root = path7.resolve(cwd);
  if (_registeredCwds.size < MAX_REGISTERED_CWDS || _registeredCwds.has(root)) {
    _registeredCwds.add(root);
  }
  const epoch = _cacheEpochs.capture(root);
  const existing = loadWorkspaceDiagnosticsCache(root);
  const entries = {
    ...existing?.entries
  };
  const reverseDepsIndex = loadReverseDependencyIndexFromSnapshot({
    cwd: root
  });
  const getImports = (filePath) => reverseDepsIndex?.imports[cacheKeyFor(filePath)];
  const hasDepKnowledge = (filePath) => getImports(filePath) !== void 0;
  const diskBindingCache = createDiskBindingCache();
  const importScopes = /* @__PURE__ */ new Map();
  const feedsGlobalScope = /* @__PURE__ */ new Map();
  const answerNames = /* @__PURE__ */ new Map();
  const feedsGlobalScopeOf = (created) => {
    let feeds = feedsGlobalScope.get(created);
    if (feeds === void 0) {
      feeds = feedsJsTsGlobalScope(created);
      feedsGlobalScope.set(created, feeds);
    }
    return feeds;
  };
  const answerNamesOf = (created) => {
    let found = answerNames.get(created);
    if (!found) {
      found = fileAnswerNames(created);
      answerNames.set(created, found);
    }
    return found;
  };
  const goPackageChangedAtByDir = /* @__PURE__ */ new Map();
  const createdInScopeAt = (filePath, key, entry, onOutOfScope) => {
    const serverIds = new Set(entry.diagnostics.map((d) => d.serverId));
    const findings = serverIds.size > 0;
    const scope = importScopes.get(key);
    const implicit = implicitScopeOf(key, feedsGlobalScopeOf);
    const unknown = findings && (!implicit || scope?.complete !== true);
    const names = scope?.unresolvedNames;
    let indexed;
    const inScope = (created) => {
      if (created === key)
        return false;
      indexed ??= new Set(getImports(filePath) ?? []);
      if (indexed.has(created) || scope?.targets.has(created))
        return true;
      if (names?.size && answerNamesOf(created).some((n) => names.has(n))) {
        return true;
      }
      return implicit?.(created) === true;
    };
    const holds = /* @__PURE__ */ new Map();
    return workspaceFileCreatedAtFor((serverId) => !findings || serverIds.has(serverId), (root2) => {
      let held = holds.get(root2);
      if (held === void 0) {
        held = isUnderDir(filePath, root2);
        holds.set(root2, held);
      }
      return held;
    }, (creation) => {
      if (creation.at < entry.scannedAt)
        return false;
      if (unknown || inScope(creation.path))
        return true;
      onOutOfScope();
      return false;
    });
  };
  const goPackageChangedSince = (key, scannedAt) => {
    if (!isGoSourceFile(key))
      return false;
    const dir = path7.posix.dirname(key);
    if (!goPackageChangedAtByDir.has(dir)) {
      goPackageChangedAtByDir.set(dir, goPackageChangedAt(dir));
    }
    return freshnessFromMtime({
      mtimeMs: goPackageChangedAtByDir.get(dir),
      referenceMs: scannedAt
    }).verdict !== "fresh";
  };
  let dirty = false;
  let expiredCount = 0;
  let oldestExpiredAgeMs = 0;
  const expiredByReason = { "pre-session": 0, "max-age": 0, "file-created": 0 };
  let depIndexColdRefusalCount = 0;
  let servedPastCreationCount = 0;
  const flushExpiryTelemetry = () => {
    if (expiredCount === 0 && depIndexColdRefusalCount === 0 && servedPastCreationCount === 0) {
      return;
    }
    logLatency({
      type: "phase",
      phase: "lsp_workspace_diagnostics_cache_expiry",
      filePath: root,
      durationMs: 0,
      metadata: {
        expiredEntries: expiredCount,
        oldestExpiredAgeMs,
        preSession: expiredByReason["pre-session"],
        maxAge: expiredByReason["max-age"],
        fileCreated: expiredByReason["file-created"],
        depIndexColdRefusals: depIndexColdRefusalCount,
        servedPastCreation: servedPastCreationCount,
        sessionStartedAt: workspaceDiagnosticsCacheSessionStart(),
        maxAgeMs: WORKSPACE_DIAGNOSTICS_FINDING_MAX_AGE_MS
      }
    });
    expiredCount = 0;
    oldestExpiredAgeMs = 0;
    expiredByReason["pre-session"] = 0;
    expiredByReason["max-age"] = 0;
    expiredByReason["file-created"] = 0;
    depIndexColdRefusalCount = 0;
    servedPastCreationCount = 0;
  };
  const lookup = (filePath, scopeKey) => {
    if (!epoch.isCurrent())
      return void 0;
    const key = cacheKeyFor(filePath);
    const entry = entries[key];
    if (!entry || entry.scopeKey !== scopeKey)
      return void 0;
    const now = Date.now();
    let pastCreation = false;
    const expiry = classifyWorkspaceDiagnosticsCacheExpiry(entry, now, workspaceDiagnosticsCacheSessionStart(), createdInScopeAt(filePath, key, entry, () => {
      pastCreation = true;
    }));
    if (expiry) {
      delete entries[key];
      dirty = true;
      expiredCount += 1;
      expiredByReason[expiry] += 1;
      oldestExpiredAgeMs = Math.max(oldestExpiredAgeMs, Math.max(0, now - entry.scannedAt));
      return void 0;
    }
    if (entry.depIndexAtScan === true && !hasDepKnowledge(filePath)) {
      delete entries[key];
      dirty = true;
      depIndexColdRefusalCount += 1;
      return void 0;
    }
    if (!isEntryFresh(filePath, entry, getImports))
      return void 0;
    if (goPackageChangedSince(key, entry.scannedAt))
      return void 0;
    if (pastCreation)
      servedPastCreationCount += 1;
    return {
      diagnostics: entry.diagnostics,
      count: entry.count,
      binding: {
        contentHash: entry.contentHash,
        boundToCurrentDisk: diskBindingCache.boundToCurrentDisk(filePath, {
          contentHash: entry.contentHash
        })
      },
      scannedAt: entry.scannedAt
    };
  };
  return {
    importsFor(filePath) {
      return getImports(filePath);
    },
    servesClean(filePath, scopeKey) {
      const entry = entries[cacheKeyFor(filePath)];
      if (!entry || entry.diagnostics.length > 0)
        return false;
      const answer = lookup(filePath, scopeKey);
      return answer !== void 0 && answer.binding.boundToCurrentDisk !== false;
    },
    noteImportScope(filePath, { targets, unresolved, complete: enumerated }) {
      const unresolvedNames = /* @__PURE__ */ new Set();
      let complete = enumerated;
      for (const source of unresolved) {
        const parts = importSourceNameParts(source);
        if (parts.length === 0)
          complete = false;
        for (const part of parts)
          unresolvedNames.add(part);
      }
      importScopes.set(cacheKeyFor(filePath), {
        targets: new Set(targets.map(cacheKeyFor)),
        unresolvedNames,
        complete
      });
    },
    lookup,
    record(filePath, scopeKey, diagnostics, mtimeMs, contentHash, sizeBytes, scannedAt = Date.now()) {
      entries[cacheKeyFor(filePath)] = {
        diagnostics,
        count: diagnostics.length,
        mtimeMs,
        scannedAt,
        scopeKey,
        // #1793: stamp whether THIS FILE actually had dependency
        // knowledge this sweep (not just whether SOME index was
        // loaded — see `hasDepKnowledge`'s doc comment), so a later
        // cold session can refuse to revalidate this entry via the
        // weaker mtime-only path only when that refusal is warranted.
        depIndexAtScan: hasDepKnowledge(filePath),
        ...contentHash !== void 0 && { contentHash },
        ...sizeBytes !== void 0 && { sizeBytes }
      };
      dirty = true;
    },
    forget(filePath) {
      delete entries[cacheKeyFor(filePath)];
      dirty = true;
    },
    persist() {
      flushExpiryTelemetry();
      if (!dirty)
        return;
      const published = epoch.guardedWrite(root, () => {
        try {
          saveWorkspaceDiagnosticsCache(root, {
            version: WORKSPACE_DIAGNOSTICS_CACHE_VERSION,
            entries
          });
          return true;
        } catch {
          return false;
        }
      });
      if (published !== false)
        dirty = false;
    }
  };
}

// dist/clients/lsp/request-timeout-error.js
var timeoutBrand = /* @__PURE__ */ Symbol.for("pi-lens.LspRequestTimeoutError");
var LspRequestTimeoutError = class extends Error {
  [timeoutBrand] = true;
  method;
  timeoutMs;
  elapsedMs;
  constructor(method, timeoutMs, elapsedMs) {
    super(`LSP request timed out: ${method} after ${elapsedMs}ms`);
    this.name = "LspRequestTimeoutError";
    this.method = method;
    this.timeoutMs = timeoutMs;
    this.elapsedMs = elapsedMs;
  }
};
function isLspRequestTimeoutError(err) {
  return err?.[timeoutBrand] === true;
}

// dist/clients/lsp/crash-output.js
import { writeSync } from "node:fs";
var CRASH_STACK_MAX_BYTES = 16 * 1024;
var CRASH_WRITE_DEADLINE_MS = 1e3;
var CRASH_WRITE_RETRY_MS = 10;
function writeLspCrashStack(failure) {
  let text;
  try {
    text = failure instanceof Error ? String(failure.stack ?? failure.message ?? failure.name) : String(failure);
  } catch {
    text = "[lsp-crash] unprintable failure";
  }
  try {
    logExtension({
      subsystem: "lsp-crash",
      message: "crash guard terminating"
    });
  } catch {
  }
  try {
    void process.stderr;
    const output = boundedReport(text);
    const deadline = Date.now() + CRASH_WRITE_DEADLINE_MS;
    let offset = 0;
    while (offset < output.byteLength) {
      let written;
      try {
        written = writeSync(2, output, offset, output.byteLength - offset);
      } catch (writeFailure) {
        const code = writeFailure.code;
        if (code !== "EAGAIN" && code !== "EWOULDBLOCK")
          break;
        if (Date.now() >= deadline)
          break;
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, CRASH_WRITE_RETRY_MS);
        continue;
      }
      if (written <= 0)
        break;
      offset += written;
    }
  } catch {
  }
}
function boundedReport(text) {
  const head = Buffer.from(text.slice(0, CRASH_STACK_MAX_BYTES));
  if (text.length <= CRASH_STACK_MAX_BYTES && head.byteLength <= CRASH_STACK_MAX_BYTES)
    return Buffer.from(`${text}
`);
  return Buffer.concat([
    head.subarray(0, CRASH_STACK_MAX_BYTES),
    Buffer.from(`
[lsp-crash] crash report truncated at ${CRASH_STACK_MAX_BYTES} bytes
`)
  ]);
}

// dist/clients/lsp/wire-observability.js
var KNOWN_OUTCOMES = {
  "outbound.request": /* @__PURE__ */ new Set([
    "answered",
    "server-error",
    "timed-out",
    "cancelled",
    "late-answer-discarded",
    "unknown"
  ]),
  "outbound.notification": /* @__PURE__ */ new Set(["sent", "unknown"]),
  "outbound.response": /* @__PURE__ */ new Set(["result", "error", "unknown"]),
  "inbound.request": /* @__PURE__ */ new Set([
    "handled",
    "handler-error",
    "unknown-method",
    "unknown"
  ]),
  "inbound.notification": /* @__PURE__ */ new Set([
    "handled",
    "handler-error",
    "unknown-method",
    "unknown"
  ]),
  "inbound.response": /* @__PURE__ */ new Set(["result", "error", "unknown"])
};
function classifyWireOutcome(direction, kind, rawOutcome) {
  const allowed = KNOWN_OUTCOMES[`${direction}.${kind}`];
  if (typeof rawOutcome !== "string" || !allowed?.has(rawOutcome))
    return "unknown";
  return rawOutcome;
}
var MAX_WIRE_METHODS = 256;
var MAX_PENDING_OUTBOUND_REQUESTS = 256;
var MAX_PENDING_INBOUND_REQUESTS = 256;
var OVERFLOW_METHOD = "<overflow>";
var UNKNOWN_METHOD = "<unknown>";
var MAX_WIRE_METHOD_LENGTH = 256;
var MAX_WIRE_ID_LENGTH = 256;
var TRUNCATED_MARKER = "<truncated>";
function normalizeMethod(method) {
  if (typeof method !== "string" || method.length === 0)
    return UNKNOWN_METHOD;
  if (method.length <= MAX_WIRE_METHOD_LENGTH)
    return method;
  return `${method.slice(0, MAX_WIRE_METHOD_LENGTH - TRUNCATED_MARKER.length)}${TRUNCATED_MARKER}`;
}
function messageMethod(message) {
  return normalizeMethod(message.method);
}
function normalizeId(id) {
  if (typeof id !== "number" && typeof id !== "string")
    return void 0;
  const key = `${typeof id}:${id}`;
  if (key.length <= MAX_WIRE_ID_LENGTH)
    return key;
  return `${key.slice(0, MAX_WIRE_ID_LENGTH - TRUNCATED_MARKER.length)}${TRUNCATED_MARKER}`;
}
function messageId(message) {
  return normalizeId(message.id);
}
function messageIsResponse(message) {
  const m = message;
  return m.method === void 0 && (m.id === void 0 || m.id === null || typeof m.id !== "object") && ("result" in m || "error" in m);
}
function messageErrorCode(message) {
  const error = message.error;
  const code = error?.code;
  return typeof code === "number" || typeof code === "string" ? code : void 0;
}
function responseOutcome(message) {
  const m = message;
  if (m.error !== void 0)
    return "error";
  if ("result" in m)
    return "result";
  return "unknown";
}
function requestOutcomeFromResponse(message) {
  const m = message;
  if (m.error === void 0)
    return "result" in m ? "handled" : "unknown";
  const code = messageErrorCode(message);
  return String(code) === "-32601" ? "unknown-method" : "handler-error";
}
function isCancellationCode(code) {
  return String(code) === "-32800" || String(code) === "-32802";
}
var WireObserver = class {
  options;
  counts = /* @__PURE__ */ new Map();
  seenMethods = /* @__PURE__ */ new Set();
  total = 0;
  finished = false;
  outboundById = new BoundedFifoMap(MAX_PENDING_OUTBOUND_REQUESTS);
  outboundByPromise = /* @__PURE__ */ new WeakMap();
  unboundOutbound = [];
  inboundRequests = new BoundedFifoMap(MAX_PENDING_INBOUND_REQUESTS);
  overflowRecorded = /* @__PURE__ */ new Set();
  notifications = /* @__PURE__ */ new Map();
  emit;
  constructor(options) {
    this.options = options;
    this.emit = options.emit;
    for (const builtin of ["$/cancelRequest", "$/progress", "$/setTrace"]) {
      this.notifications.set(builtin, "builtin");
    }
  }
  recordOutcome(direction, kind, method, rawOutcome) {
    this.addCount(normalizeMethod(method), direction, kind, classifyWireOutcome(direction, kind, rawOutcome));
  }
  registerNotification(method) {
    this.notifications.set(normalizeMethod(method), "client");
  }
  observeOutbound(message) {
    if (this.finished)
      return;
    const m = message;
    if (typeof m.method === "string") {
      const method = messageMethod(message);
      if (m.id !== void 0 && m.id !== null) {
        const id = messageId(message);
        const pending2 = {
          method,
          ...id !== void 0 ? { id } : {},
          counted: false,
          bound: false
        };
        if (pending2.id !== void 0) {
          const existing = this.outboundById.get(pending2.id);
          if (existing !== void 0) {
            this.outboundById.delete(pending2.id);
            if (!existing.counted) {
              this.recordOutboundOutcome(existing, "unknown");
            }
            this.recordOutboundOutcome(pending2, "unknown");
          } else {
            const evicted = this.outboundById.set(pending2.id, pending2);
            if (evicted.length > 0) {
              for (const [, entry] of evicted) {
                this.recordOutboundOutcome(entry, "unknown");
              }
              this.recordPendingOverflow("outbound");
            }
          }
        }
        this.unboundOutbound.push(pending2);
        if (this.unboundOutbound.length > MAX_WIRE_METHODS) {
          this.unboundOutbound.splice(0, this.unboundOutbound.length - MAX_WIRE_METHODS);
        }
        return;
      }
      return;
    }
    if (messageIsResponse(message)) {
      const id = messageId(message);
      const pending2 = id !== void 0 ? this.inboundRequests.get(id) : void 0;
      const method = pending2?.method ?? UNKNOWN_METHOD;
      this.addCount(method, "outbound", "response", classifyWireOutcome("outbound", "response", responseOutcome(message)));
      if (pending2 && id !== void 0) {
        this.inboundRequests.delete(id);
        this.addCount(method, "inbound", "request", classifyWireOutcome("inbound", "request", requestOutcomeFromResponse(message)));
      }
    }
  }
  observeInbound(message) {
    if (this.finished)
      return;
    if (messageIsResponse(message)) {
      const id = messageId(message);
      const pending2 = id !== void 0 ? this.outboundById.get(id) : void 0;
      const method2 = pending2?.method ?? UNKNOWN_METHOD;
      this.addCount(method2, "inbound", "response", classifyWireOutcome("inbound", "response", responseOutcome(message)));
      this.settleOutboundFromResponse(pending2, message);
      return;
    }
    const m = message;
    if (typeof m.method !== "string")
      return;
    const method = messageMethod(message);
    if (m.id !== void 0 && m.id !== null) {
      const id = messageId(message);
      if (id !== void 0) {
        const existing = this.inboundRequests.get(id);
        if (existing !== void 0) {
          this.inboundRequests.delete(id);
          const outcome = classifyWireOutcome("inbound", "request", "unknown");
          this.addCount(existing.method, "inbound", "request", outcome);
          this.addCount(method, "inbound", "request", outcome);
          return;
        }
        const evicted = this.inboundRequests.set(id, { method, id });
        if (evicted.length > 0) {
          for (const [, request] of evicted) {
            this.addCount(request.method, "inbound", "request", classifyWireOutcome("inbound", "request", "unknown"));
          }
          this.recordPendingOverflow("inbound");
        }
      }
      return;
    }
    const registered = this.notifications.get(method);
    if (registered === "client")
      return;
    if (registered === "builtin") {
      this.addCount(method, "inbound", "notification", classifyWireOutcome("inbound", "notification", "handled"));
      return;
    }
    this.addCount(method, "inbound", "notification", classifyWireOutcome("inbound", "notification", "unknown-method"));
  }
  bindOutboundRequest(method, promise) {
    const pending2 = this.takeUnbound(normalizeMethod(method));
    this.outboundByPromise.set(promise, pending2);
    void promise.then(() => this.settleOutboundResolved(pending2), (error) => {
      this.settleOutboundRejected(pending2, error);
    });
    return pending2;
  }
  markOutboundRequest(promise, outcome) {
    if (!promise)
      return;
    const pending2 = this.outboundByPromise.get(promise);
    if (!pending2 || pending2.counted)
      return;
    this.recordOutboundOutcome(pending2, outcome);
  }
  observeOutboundNotificationSettled(method, ok) {
    this.addCount(normalizeMethod(method), "outbound", "notification", classifyWireOutcome("outbound", "notification", ok ? "sent" : "unknown"));
  }
  observeInboundNotificationOutcome(method, outcome) {
    this.addCount(normalizeMethod(method), "inbound", "notification", classifyWireOutcome("inbound", "notification", outcome));
  }
  finish() {
    if (this.finished)
      return;
    for (const pending2 of this.outboundById.values()) {
      if (!pending2.counted) {
        this.recordOutboundOutcome(pending2, "unknown");
      }
    }
    for (const pending2 of this.inboundRequests.values()) {
      this.addCount(pending2.method, "inbound", "request", classifyWireOutcome("inbound", "request", "unknown"));
    }
    this.finished = true;
    this.inboundRequests.clear();
    this.outboundById.clear();
    this.unboundOutbound.length = 0;
    const entry = {
      type: "phase",
      phase: "lsp_wire_summary",
      filePath: this.options.root,
      durationMs: 0,
      metadata: {
        serverId: this.options.serverId,
        root: this.options.root,
        total: this.total,
        methods: this.summaryMethods()
      }
    };
    if (this.emit)
      this.emit(entry);
    else
      logLatency({
        type: "phase",
        phase: "lsp_wire_summary",
        filePath: this.options.root,
        durationMs: 0,
        metadata: {
          serverId: this.options.serverId,
          root: this.options.root,
          total: this.total,
          methods: this.summaryMethods()
        }
      });
  }
  summary() {
    return {
      serverId: this.options.serverId,
      root: this.options.root,
      total: this.total,
      methods: this.summaryMethods()
    };
  }
  summaryMethods() {
    return Object.fromEntries(Array.from(this.counts, ([method, keys]) => [method, Object.fromEntries(keys)]));
  }
  takeUnbound(method) {
    for (let i = this.unboundOutbound.length - 1; i >= 0; i--) {
      const candidate = this.unboundOutbound[i];
      if (candidate === void 0)
        continue;
      if (!candidate.bound && candidate.method === method) {
        candidate.bound = true;
        this.unboundOutbound.splice(i, 1);
        return candidate;
      }
    }
    const fallback = {
      method,
      counted: false,
      bound: true
    };
    return fallback;
  }
  settleOutboundFromResponse(pending2, message) {
    if (!pending2)
      return;
    const raw = responseOutcome(message);
    if (pending2.counted) {
      if (pending2.outcome === "timed-out" && raw !== "unknown") {
        this.transitionOutbound(pending2, "timed-out", "late-answer-discarded");
      }
      return;
    }
    const outcome = raw === "error" ? isCancellationCode(messageErrorCode(message)) ? "cancelled" : "server-error" : raw === "result" ? "answered" : "unknown";
    this.recordOutboundOutcome(pending2, outcome);
  }
  settleOutboundResolved(pending2) {
    if (pending2.counted) {
      if (pending2.outcome === "timed-out") {
        this.transitionOutbound(pending2, "timed-out", "late-answer-discarded");
      }
      return;
    }
    this.recordOutboundOutcome(pending2, "answered");
  }
  settleOutboundRejected(pending2, error) {
    if (pending2.counted)
      return;
    const code = error?.code;
    const message = error instanceof Error ? error.message.toLowerCase() : String(error);
    let outcome = "unknown";
    if (isCancellationCode(code)) {
      outcome = "cancelled";
    } else if (typeof code === "number" && code < 0 || typeof code === "string" && /^-\d+$/.test(code)) {
      outcome = "server-error";
    } else if (message.includes("cancel")) {
      outcome = "cancelled";
    }
    this.recordOutboundOutcome(pending2, classifyWireOutcome("outbound", "request", outcome));
  }
  recordOutboundOutcome(pending2, outcome) {
    if (pending2.counted)
      return;
    pending2.outcome = outcome;
    pending2.counted = true;
    this.addCount(pending2.method, "outbound", "request", classifyWireOutcome("outbound", "request", outcome));
    if (outcome !== "timed-out" && pending2.id !== void 0) {
      this.outboundById.delete(pending2.id);
    }
  }
  transitionOutbound(pending2, from, to) {
    if (pending2.outcome !== from)
      return;
    const method = this.boundedMethod(pending2.method);
    const map = this.counts.get(method);
    const fromKey = `outbound.request.${from}`;
    const toKey = `outbound.request.${to}`;
    const current = map?.get(fromKey) ?? 0;
    if (current <= 1)
      map?.delete(fromKey);
    else
      map?.set(fromKey, current - 1);
    if (map)
      map.set(toKey, (map.get(toKey) ?? 0) + 1);
    pending2.outcome = to;
    if (pending2.id !== void 0)
      this.outboundById.delete(pending2.id);
  }
  recordPendingOverflow(map) {
    if (this.finished || this.overflowRecorded.has(map))
      return;
    this.overflowRecorded.add(map);
    const metadata = {
      serverId: this.options.serverId,
      map,
      cap: map === "outbound" ? MAX_PENDING_OUTBOUND_REQUESTS : MAX_PENDING_INBOUND_REQUESTS
    };
    if (this.emit) {
      this.emit({
        type: "phase",
        phase: "lsp_wire_pending_overflow",
        filePath: this.options.root,
        durationMs: 0,
        metadata
      });
    } else {
      logLatency({
        type: "phase",
        phase: "lsp_wire_pending_overflow",
        filePath: this.options.root,
        durationMs: 0,
        metadata
      });
    }
  }
  boundedMethod(method) {
    if (this.counts.has(method))
      return method;
    if (this.counts.size < MAX_WIRE_METHODS)
      return method;
    return OVERFLOW_METHOD;
  }
  addCount(method, direction, kind, outcome) {
    if (this.finished)
      return;
    const bounded2 = this.boundedMethod(method);
    let map = this.counts.get(bounded2);
    if (!map) {
      map = /* @__PURE__ */ new Map();
      this.counts.set(bounded2, map);
      if (!this.seenMethods.has(bounded2)) {
        this.seenMethods.add(bounded2);
        if (this.emit) {
          this.emit({
            type: "phase",
            phase: "lsp_wire_method_first_seen",
            filePath: this.options.root,
            durationMs: 0,
            metadata: {
              serverId: this.options.serverId,
              method: bounded2,
              direction,
              kind
            }
          });
        } else {
          logLatency({
            type: "phase",
            phase: "lsp_wire_method_first_seen",
            filePath: this.options.root,
            durationMs: 0,
            metadata: {
              serverId: this.options.serverId,
              method: bounded2,
              direction,
              kind
            }
          });
        }
      }
    }
    const key = `${direction}.${kind}.${outcome}`;
    map.set(key, (map.get(key) ?? 0) + 1);
    this.total += 1;
  }
};
var observersByConnection = /* @__PURE__ */ new WeakMap();
function createWireObserver(options) {
  return new WireObserver(options);
}
function observeMessageWriter(writer2, observer) {
  const wrapped = Object.create(writer2);
  Object.assign(wrapped, {
    write(message) {
      const m = message;
      const isNotification = typeof m.method === "string" && (m.id === void 0 || m.id === null);
      const isRequest = typeof m.method === "string" && m.id !== void 0 && m.id !== null;
      if (isRequest)
        observer.observeOutbound(message);
      let result;
      try {
        result = writer2.write(message);
      } catch (error) {
        if (isNotification) {
          observer.observeOutboundNotificationSettled(messageMethod(message), false);
        }
        throw error;
      }
      if (isNotification) {
        const method = messageMethod(message);
        void Promise.resolve(result).then(() => observer.observeOutboundNotificationSettled(method, true), () => {
          observer.observeOutboundNotificationSettled(method, false);
        });
      } else if (!isRequest) {
        observer.observeOutbound(message);
      }
      return result;
    }
  });
  return wrapped;
}
function observeMessageReader(reader, observer) {
  const wrapped = Object.create(reader);
  Object.assign(wrapped, {
    listen(callback) {
      return reader.listen((message) => {
        observer.observeInbound(message);
        callback(message);
      });
    }
  });
  return wrapped;
}
function observeConnection(connection, observer) {
  const wrapped = Object.assign(Object.create(connection), {
    sendRequest(method, ...args) {
      const methodName = typeof method === "string" ? method : String(method?.method ?? UNKNOWN_METHOD);
      const sent = connection.sendRequest(method, ...args);
      observer.bindOutboundRequest(methodName, sent);
      return sent;
    },
    onNotification(type, handler) {
      if (typeof handler !== "function") {
        return connection.onNotification(type, handler);
      }
      const methodName = typeof type === "string" ? type : typeof type?.method === "string" ? type.method : void 0;
      if (methodName === void 0) {
        return connection.onNotification(type, handler);
      }
      observer.registerNotification(methodName);
      const wrappedHandler = (...args) => {
        let result;
        try {
          result = handler(...args);
        } catch (error) {
          observer.observeInboundNotificationOutcome(methodName, "handler-error");
          throw error;
        }
        if (result !== null && typeof result === "object" && typeof result.then === "function") {
          return Promise.resolve(result).then((value) => {
            observer.observeInboundNotificationOutcome(methodName, "handled");
            return value;
          }, (error) => {
            observer.observeInboundNotificationOutcome(methodName, "handler-error");
            throw error;
          });
        }
        observer.observeInboundNotificationOutcome(methodName, "handled");
        return result;
      };
      return connection.onNotification(type, wrappedHandler);
    }
  });
  observersByConnection.set(wrapped, observer);
  return wrapped;
}
function markOutboundRequestOutcome(connection, promise, outcome) {
  const observer = observersByConnection.get(connection);
  if (!observer)
    return;
  observer.markOutboundRequest(promise, outcome);
}
function finishWireObserver(connection) {
  observersByConnection.get(connection)?.finish();
}

// dist/clients/lsp/client.js
var PUB_DEBUG = isPublishDebugEnabled();
var wireTap;
function setLspWireTap(tap) {
  wireTap = tap;
}
function attachWireTap(reader, client) {
  const tap = wireTap;
  const tappedReader = tap ? Object.assign(Object.create(reader), {
    listen(callback) {
      return reader.listen((message) => {
        const envelope = message;
        const kind = typeof envelope?.method === "string" ? Object.hasOwn(envelope, "id") ? "request" : "notification" : "response";
        tap(client, {
          isLSPMessage: true,
          type: `receive-${kind}`,
          message,
          timestamp: Date.now()
        });
        callback(message);
      });
    }
  }) : reader;
  return {
    reader: tappedReader,
    attach(connection) {
      if (!tap)
        return;
      void connection.trace(import_node.Trace.Messages, {
        log: (traced) => {
          if (traced?.type?.startsWith("send-"))
            tap(client, traced);
        }
      }, { traceFormat: import_node.TraceFormat.JSON });
    }
  };
}
function extractSpawnMarker(args) {
  if (!args)
    return void 0;
  const tmpDir = os.tmpdir();
  for (let i = 0; i < args.length - 1; i++) {
    const flag = args[i];
    if (flag === "--config" || flag === "-c") {
      const value = args[i + 1];
      if (value === void 0 || !isAbsolute(value))
        continue;
      if (relativeInside(tmpDir, value))
        return value;
    }
  }
  return void 0;
}
var INITIALIZE_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_INIT_TIMEOUT_MS", 15e3, MAX_TIMER_DELAY_MS, "max");
var CLIENT_CAPABILITIES = {
  general: { positionEncodings: ADVERTISED_POSITION_ENCODINGS },
  // #974: workDoneProgress is NOT advertised in this shared shape.
  // Declaring it to every server only invites tokens pi-lens would
  // silently ignore — and opengrep's `--experimental` LSP mode
  // crash-loops when it can't parse our spec-correct `{"result": null}`
  // reply to its `window/workDoneProgress/create` request. #6094 narrows
  // the exception: at `initialize` the capability is added for a server
  // whose strategy declares `workDoneProgress` (measured to bracket its
  // real answer in `$/progress`, which the client now tracks), and for
  // no other server. "Only advertise what you implement" — the
  // `window/workDoneProgress/create` handler below stays as a defensive
  // no-op in case a server ignores capabilities and asks anyway.
  window: {},
  // #5487: rust-analyzer announces `experimental/serverStatus` (health plus
  // `quiescent`) only to a client that asks for it here, and answers a pull
  // with an empty authoritative report while it is still loading. This is the
  // readiness signal `$/progress` would also carry, without the
  // `window.workDoneProgress` advertisement #974 withdrew. A server that does
  // not know the key ignores it (LSP `experimental` is opaque); the gate only
  // acts on a server that then sends the notification.
  experimental: { serverStatusNotification: true },
  workspace: {
    // #6247 APPLY_EDIT_ANSWER: the client answers `workspace/applyEdit`
    // (inside an executeCommand window), so it says so; ruff 0.17.3 refuses
    // every edit command of a client that does not. WORKSPACE_EDIT_SHAPE:
    // `documentChanges` is applied in preference to `changes`, with every
    // resource operation `applyWorkspaceEdit` executes. `abort` because
    // there is no rollback: a change that fails validation stops the edit
    // before any write, and a write that fails after it stops the rest,
    // keeping what landed. The writes follow the edit's order
    // (RESOURCE_OPERATION_ORDER), so after a write failure at
    // `failedChange` exactly the changes before it are on disk.
    applyEdit: true,
    workspaceEdit: {
      documentChanges: true,
      resourceOperations: ["create", "rename", "delete"],
      failureHandling: "abort"
    },
    workspaceFolders: true,
    configuration: true,
    // #6231 DIAGNOSTIC_REFRESH: rust-analyzer 1.99.1 sends
    // workspace/diagnostic/refresh only for some changes when this is
    // declared (4 refreshes with it, 1 without, measured 2026-12-17), so
    // the client says it supports the refresh the handler already answers.
    diagnostics: { refreshSupport: true },
    didChangeWatchedFiles: { dynamicRegistration: true },
    fileOperations: {
      dynamicRegistration: false,
      willRename: true,
      didRename: true,
      didCreate: true
    }
  },
  textDocument: {
    synchronization: {
      dynamicRegistration: false,
      willSave: false,
      willSaveWaitUntil: false,
      didSave: true
    },
    completion: {
      dynamicRegistration: false,
      completionItem: { snippetSupport: false }
    },
    hover: { dynamicRegistration: false },
    signatureHelp: { dynamicRegistration: false },
    definition: { dynamicRegistration: false },
    typeDefinition: { dynamicRegistration: false },
    implementation: { dynamicRegistration: false },
    references: { dynamicRegistration: false },
    documentSymbol: {
      dynamicRegistration: false,
      hierarchicalDocumentSymbolSupport: true
    },
    codeAction: {
      dynamicRegistration: false,
      dataSupport: true,
      resolveSupport: { properties: ["edit", "command"] },
      // #1971 review: without literal support, LSP 3.17 constrains
      // textDocument/codeAction responses to Command[] — resolve of an edit
      // would then be protocol-invalid. We parse CodeAction objects.
      codeActionLiteralSupport: {
        codeActionKind: {
          valueSet: [
            "quickfix",
            "refactor",
            "refactor.extract",
            "refactor.inline",
            "refactor.rewrite",
            "source",
            "source.organizeImports"
          ]
        }
      }
    },
    rename: { dynamicRegistration: false },
    publishDiagnostics: {
      relatedInformation: true,
      versionSupport: true
    },
    // #6014: pi-lens pulls (`textDocument/diagnostic`), so it says so. The
    // vscode json, css and html servers and svelte-language-server
    // advertise `diagnosticProvider` but answer every pull with -32601
    // unless the client declares this, and pyright registers its pull only
    // under `dynamicRegistration` (`client/registerCapability` is handled
    // below). Measured on the real servers: a pull answers in 1 to 10 ms,
    // against a push 250 to 550 ms after the change.
    // #6231 PULL_RELATED_DOCUMENTS: relatedDocumentSupport stays undeclared.
    // rust-analyzer 1.99.1 returned no relatedDocuments with or without it
    // (two-file crate, measured 2026-12-17), so no capture shows a change.
    diagnostic: { dynamicRegistration: true }
  }
};
var NAV_REQUEST_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_NAV_REQUEST_TIMEOUT_MS", 1e4, MAX_TIMER_DELAY_MS, "max");
var DIAGNOSTICS_WAIT_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_DIAGNOSTICS_WAIT_MS", 1e4, MAX_TIMER_DELAY_MS, "max");
var PULL_DIAGNOSTICS_RETRY_INTERVAL_MS = positiveIntEnv("PI_LENS_LSP_PULL_RETRY_INTERVAL_MS", 250, MAX_TIMER_DELAY_MS, "max");
var PULL_REQUEST_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_PULL_REQUEST_TIMEOUT_MS", 1e4, MAX_TIMER_DELAY_MS, "max");
var PULL_MIN_USABLE_BUDGET_MS = 5;
var MAX_SERVER_CANCELLED_RETRIGGERS = 1;
var SHUTDOWN_REQUEST_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_SHUTDOWN_TIMEOUT_MS", 1e3, MAX_TIMER_DELAY_MS, "max");
var EXIT_NOTIFY_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_EXIT_NOTIFY_TIMEOUT_MS", 1e3, MAX_TIMER_DELAY_MS, "max");
var LIVENESS_PING_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_LIVENESS_PING_TIMEOUT_MS", 1500, MAX_TIMER_DELAY_MS, "max");
var LIVENESS_PING_QUERY = "__pi_lens_liveness_ping__";
var WORKSPACE_PULL_SCOPE = "*workspace*";
var REFRESH_REPULL_CONCURRENCY = 4;
var EXECUTE_COMMAND_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_EXECUTE_COMMAND_TIMEOUT_MS", 3e4, MAX_TIMER_DELAY_MS, "max");
var PROBE_COMMAND_TIMEOUT_MS = positiveIntEnv("PI_LENS_LSP_PROJECT_IDENTITY_PROBE_TIMEOUT_MS", 2500, MAX_TIMER_DELAY_MS, "max");
var LSP_CRASH_CODES = /* @__PURE__ */ new Set([
  "ERR_STREAM_DESTROYED",
  "ERR_STREAM_WRITE_AFTER_END",
  "EPIPE",
  "ECONNRESET"
]);
var crashGuardState = getProcessSingleton("lsp-crash-guard", 1, () => ({ installed: false }));
function isIgnorableLspRuntimeCrash(err) {
  if (!(err instanceof Error))
    return false;
  try {
    const code = err.code;
    if (code && LSP_CRASH_CODES.has(code))
      return true;
    const msg = err.message.toLowerCase();
    const stack = (err.stack ?? "").toLowerCase();
    return msg.includes("stream") || msg.includes("write after end") || stack.includes("vscode-jsonrpc/lib/node/ril.js");
  } catch {
    return false;
  }
}
function installCrashGuard() {
  if (crashGuardState.installed)
    return;
  crashGuardState.installed = true;
  const onUncaughtException = (err) => {
    if (isIgnorableLspRuntimeCrash(err)) {
      return;
    }
    if (process.listeners("uncaughtException").some((listener) => listener !== onUncaughtException)) {
      return;
    }
    writeLspCrashStack(err);
    process.exit(1);
  };
  process.prependListener("uncaughtException", onUncaughtException);
  const onUnhandledRejection = (reason) => {
    if (isIgnorableLspRuntimeCrash(reason)) {
      return;
    }
    if (process.listeners("unhandledRejection").some((listener) => listener !== onUnhandledRejection)) {
      return;
    }
    throw reason;
  };
  process.prependListener("unhandledRejection", onUnhandledRejection);
}
var MAX_INCREMENTAL_TEXT_RETAINED_ENTRIES = 128;
var MAX_INCREMENTAL_TEXT_RETAINED_BYTES = 64 * 1024 * 1024;
function retainsSentText(state2) {
  return state2.syncKind === TEXT_DOCUMENT_SYNC_KIND_INCREMENTAL || state2.positionEncoding !== "utf-16";
}
var ACTIVE_CLIENTS_FAMILY = "lsp-client.active-clients";
var ACTIVE_CLIENTS_VERSION = 1;
function activeLspClientSet() {
  return getProcessSingleton(ACTIVE_CLIENTS_FAMILY, ACTIVE_CLIENTS_VERSION, () => /* @__PURE__ */ new Set());
}
function getLspDocumentTextRetentionSnapshot() {
  let entries = 0;
  let bytes = 0;
  const roots = /* @__PURE__ */ new Set();
  const active = activeLspClientSet();
  for (const state2 of active) {
    entries += state2.incrementalTextRetainedEntries ?? 0;
    bytes += state2.incrementalTextRetainedBytes ?? 0;
    if (typeof state2.root === "string" && state2.root.length > 0) {
      roots.add(state2.root);
    }
  }
  return { clients: active.size, entries, bytes, roots: roots.size };
}
function isClientAlive(state2) {
  return state2.isConnected && !state2.isDestroyed && !state2.lspProcess.process.killed;
}
function cancelPendingPushWaits(state2) {
  if (state2.pendingPushWaits.size === 0)
    return;
  for (const cancel of state2.pendingPushWaits)
    cancel();
}
function disposeClientConnection(state2) {
  if (state2.connectionDisposed)
    return;
  state2.connectionDisposed = true;
  activeLspClientSet().delete(state2);
  finishWireObserver(state2.connection);
  try {
    state2.connection.dispose();
  } catch {
  }
  cancelPendingPushWaits(state2);
  state2.diagnosticEmitter.emit(SERVER_STATUS_CHANGED);
}
async function killProcessTree(proc, pid, options = {}) {
  if ((proc.exitCode != null || proc.signalCode != null) && !options.processExiting) {
    releaseOwnChildPid(pid);
    proc.unref?.();
    return;
  }
  if (process.platform === "win32" && pid > 0) {
    if (options.processExiting) {
      try {
        proc.kill();
      } catch {
      }
      proc.unref?.();
      return;
    }
    try {
      const taskkill = windowsExe("taskkill.exe");
      const killer = nodeSpawn(taskkill, ["/F", "/T", "/PID", String(pid)], {
        shell: false,
        windowsHide: true,
        stdio: "ignore",
        detached: !!options.fast
      });
      const killerDone = new Promise((resolve6) => {
        killer.once("close", () => resolve6());
        killer.once("error", (err) => {
          logLatency({
            type: "phase",
            phase: "lsp_kill_escalation",
            filePath: "",
            durationMs: 0,
            metadata: { pid, platform: "win32", taskkillError: String(err) }
          });
          resolve6();
        });
      });
      if (options.fast) {
        killer.unref();
        proc.unref?.();
        return;
      }
      await killerDone;
    } catch (err) {
      logLatency({
        type: "phase",
        phase: "lsp_kill_escalation",
        filePath: "",
        durationMs: 0,
        metadata: { pid, platform: "win32", taskkillSpawnError: String(err) }
      });
    }
    return;
  }
  const killPosixProcessGroup = (signal) => {
    if (!isOwnLiveChild(pid, "lsp-stop-posix-group"))
      return false;
    try {
      process.kill(-pid, signal);
      return true;
    } catch {
      return false;
    }
  };
  const killDirectChild = (signal) => {
    try {
      proc.kill(signal);
    } catch {
    }
  };
  try {
    let exited = proc.exitCode != null || proc.signalCode != null;
    proc.once?.("exit", () => {
      exited = true;
    });
    if (!killPosixProcessGroup("SIGTERM")) {
      killDirectChild("SIGTERM");
    }
    if (options.fast) {
      const timer = setTimeout(() => {
        if (!exited) {
          logLatency({
            type: "phase",
            phase: "lsp_kill_escalation",
            filePath: "",
            durationMs: 1500,
            metadata: { pid, platform: "posix", method: "SIGKILL", fast: true }
          });
          if (!killPosixProcessGroup("SIGKILL")) {
            killDirectChild("SIGKILL");
          }
        }
        releaseOwnChildPid(pid);
      }, 1500);
      timer.unref?.();
      proc.unref?.();
      return;
    }
    const exitedInTime = await new Promise((resolve6) => {
      if (proc.exitCode != null || proc.signalCode != null) {
        resolve6(true);
        return;
      }
      const onExit = () => {
        clearTimeout(timer);
        resolve6(true);
      };
      const timer = setTimeout(() => {
        proc.off?.("exit", onExit);
        resolve6(false);
      }, 1500);
      proc.once?.("exit", onExit);
    });
    if (!exitedInTime && !exited) {
      logLatency({
        type: "phase",
        phase: "lsp_kill_escalation",
        filePath: "",
        durationMs: 1500,
        metadata: { pid, platform: "posix", method: "SIGKILL", fast: false }
      });
      if (!killPosixProcessGroup("SIGKILL")) {
        killDirectChild("SIGKILL");
      }
    }
    releaseOwnChildPid(pid);
  } catch {
  }
}
function stripDiagnosticNoiseLines(message) {
  const cleaned = message.split(/\r?\n/).filter((line) => {
    const trimmed = line.trim();
    if (/^for further information visit\b/i.test(trimmed))
      return false;
    if (/^https?:\/\/\S+$/i.test(trimmed))
      return false;
    return true;
  }).join("\n").trim();
  return cleaned || message.trim() || message;
}
function normalizeLspDiagnostic(diagnostic) {
  const message = stripDiagnosticNoiseLines(diagnostic.message);
  return message === diagnostic.message ? diagnostic : { ...diagnostic, message };
}
function normalizeLspDiagnostics(diagnostics) {
  return diagnostics.map(normalizeLspDiagnostic);
}
var INGESTED_RANGE_CONTENT = /* @__PURE__ */ Symbol("lsp-ingested-range-content");
function markRangeContent(value, marker) {
  Object.defineProperty(value, INGESTED_RANGE_CONTENT, {
    value: marker,
    enumerable: false,
    configurable: true
  });
  return value;
}
function rangeContentOf(value) {
  return value[INGESTED_RANGE_CONTENT];
}
function sentContentBinding(state2, filePath, answeredVersion) {
  const pathKey = normalizeMapKey(filePath);
  const sent = state2.documentContentHashes.get(pathKey);
  if (sent?.text === void 0)
    return void 0;
  if (answeredVersion != null && sent.version !== answeredVersion)
    return void 0;
  return {
    pathKey,
    version: sent.version,
    hash: sent.hash,
    text: sent.text
  };
}
function bindingTextOf(state2, ref) {
  const sent = state2.documentContentHashes.get(ref.pathKey);
  if (sent?.text === void 0)
    return void 0;
  if (sent.hash !== ref.hash)
    return void 0;
  return sent.text;
}
function recordMissingPositionContent(missing) {
  for (const entry of missing) {
    recordDegradationOnce({
      kind: "lsp-position-content-missing",
      subject: entry.subject,
      reason: entry.reason
    });
  }
}
function recordOutboundMissingContent(subject) {
  recordDegradationOnce({
    kind: "lsp-position-content-missing",
    subject,
    reason: "no retained sent-content binding for the outbound position; keeping raw offsets"
  });
}
function convertPosition(encoding, content, position, direction) {
  const lineText = lspLineTextAt(content, position.line);
  return {
    line: position.line,
    character: direction === "toUtf16" ? characterOffsetFromEncoding(encoding, lineText, position.character) : convertCharacterOffset(encoding, lineText, position.character)
  };
}
function convertRange(encoding, content, range, direction) {
  return {
    start: convertPosition(encoding, content, range.start, direction),
    end: convertPosition(encoding, content, range.end, direction)
  };
}
function sentRangeRef(binding) {
  return {
    pathKey: binding.pathKey,
    version: binding.version,
    hash: binding.hash
  };
}
function ingestRelatedInformation(state2, primaryBinding, diagnostics, missing) {
  return diagnostics.map((info) => {
    const relatedPath = uriToPath(info.location.uri);
    const relatedBinding = normalizeMapKey(relatedPath) === primaryBinding.pathKey ? primaryBinding : sentContentBinding(state2, relatedPath);
    if (relatedBinding === void 0) {
      missing.push({
        subject: relatedPath,
        reason: "relatedInformation has no sent-content content; keeping raw server offsets"
      });
      return markRangeContent({ ...info }, null);
    }
    return markRangeContent({
      ...info,
      location: {
        ...info.location,
        range: convertRange(state2.positionEncoding, relatedBinding.text, info.location.range, "toUtf16")
      }
    }, sentRangeRef(relatedBinding));
  });
}
function ingestLspDiagnostics(state2, filePath, diagnostics, answeredVersion) {
  const normalized = normalizeLspDiagnostics(diagnostics);
  if (state2.positionEncoding === "utf-16" || normalized.length === 0)
    return { diagnostics: normalized, missing: [] };
  const binding = sentContentBinding(state2, filePath, answeredVersion);
  if (binding === void 0) {
    return {
      diagnostics: normalized.map((diagnostic) => markRangeContent(diagnostic, null)),
      missing: [
        {
          subject: filePath,
          reason: "no sent-content content for the answered version; keeping raw server offsets"
        }
      ]
    };
  }
  const missing = [];
  const converted = normalized.map((diagnostic) => {
    const next = {
      ...diagnostic,
      range: convertRange(state2.positionEncoding, binding.text, diagnostic.range, "toUtf16")
    };
    if (diagnostic.relatedInformation !== void 0) {
      next.relatedInformation = ingestRelatedInformation(state2, binding, diagnostic.relatedInformation, missing);
    }
    return markRangeContent(next, sentRangeRef(binding));
  });
  return { diagnostics: converted, missing };
}
function toWireDiagnostics(state2, diagnostics) {
  if (state2.positionEncoding === "utf-16" || diagnostics.length === 0)
    return diagnostics;
  const encoding = state2.positionEncoding;
  return diagnostics.map((diagnostic) => {
    const marker = rangeContentOf(diagnostic);
    if (marker === void 0 || marker === null)
      return diagnostic;
    const content = bindingTextOf(state2, marker);
    if (content === void 0) {
      recordOutboundMissingContent(marker.pathKey);
      return diagnostic;
    }
    const converted = {
      ...diagnostic,
      range: convertRange(encoding, content, diagnostic.range, "toEncoding")
    };
    if (diagnostic.relatedInformation !== void 0) {
      converted.relatedInformation = diagnostic.relatedInformation.map((info) => {
        const infoMarker = rangeContentOf(info);
        if (infoMarker === void 0 || infoMarker === null)
          return info;
        const infoContent = bindingTextOf(state2, infoMarker);
        if (infoContent === void 0) {
          recordOutboundMissingContent(infoMarker.pathKey);
          return info;
        }
        return {
          ...info,
          location: {
            ...info.location,
            range: convertRange(encoding, infoContent, info.location.range, "toEncoding")
          }
        };
      });
    }
    return converted;
  });
}
function codeActionWireRange(state2, filePath, stored, line, character, endLine, endCharacter) {
  const rawStart = { line, character };
  const rawEnd = { line: endLine, character: endCharacter };
  if (state2.positionEncoding === "utf-16")
    return { start: rawStart, end: rawEnd };
  const matched = stored.find((diagnostic) => diagnostic.range.start.line === line && diagnostic.range.start.character === character && diagnostic.range.end.line === endLine && diagnostic.range.end.character === endCharacter);
  let content;
  if (matched) {
    const marker = rangeContentOf(matched);
    if (marker !== void 0 && marker !== null) {
      content = bindingTextOf(state2, marker);
      if (content === void 0)
        recordOutboundMissingContent(marker.pathKey);
    }
  } else {
    const binding = sentContentBinding(state2, filePath);
    if (binding !== void 0)
      content = binding.text;
    else
      recordOutboundMissingContent(normalizeMapKey(filePath));
  }
  if (content === void 0)
    return { start: rawStart, end: rawEnd };
  return {
    start: convertPosition(state2.positionEncoding, content, rawStart, "toEncoding"),
    end: convertPosition(state2.positionEncoding, content, rawEnd, "toEncoding")
  };
}
function ingestHoverResult(state2, filePath, hover) {
  if (state2.positionEncoding === "utf-16" || hover.range === void 0)
    return hover;
  const binding = sentContentBinding(state2, filePath);
  if (binding === void 0) {
    recordDegradationOnce({
      kind: "lsp-position-content-missing",
      subject: filePath,
      reason: "hover range has no sent-content content; keeping raw server offsets"
    });
    return hover;
  }
  return {
    ...hover,
    range: convertRange(state2.positionEncoding, binding.text, hover.range, "toUtf16")
  };
}
function diagnosticsVersionForPath(state2, normalizedPath) {
  if (!readingAnswers(readStoredAnswer(state2, normalizedPath)))
    return 0;
  return state2.evidence.diagnosticsVersionsByPath?.get(normalizedPath) ?? 0;
}
var PENDING_RECEIPT_DROPPED = "pending-receipt-dropped";
var PULL_REGISTERED = "pull-registered";
var SERVER_STATUS_CHANGED = "server-status-changed";
var SERVER_STATUS_MESSAGE_MAX_CHARS = 200;
function logTypeScriptPullSettle(state2, normalizedPath, durationMs, pullSettleSource) {
  if (state2.serverId !== "typescript")
    return;
  const diagnostics = state2.evidence.documentPullDiagnostics.get(normalizedPath) ?? [];
  const elapsedSinceDidOpenMs = Math.max(0, Date.now() - (state2.documentOpenedAt.get(normalizedPath) ?? Date.now()));
  const diagnosticCodes = [
    ...new Set(diagnostics.map((diagnostic) => diagnostic.code).filter((code) => code !== void 0).map(String))
  ].slice(0, 8);
  const trackedVersion = state2.evidence.diagnosticsVersionsByPath?.get(normalizedPath);
  logLatency({
    type: "phase",
    phase: "lsp_typescript_diagnostic_sequence",
    filePath: normalizedPath,
    durationMs,
    metadata: {
      serverId: state2.serverId,
      outcome: "settled",
      launchVariant: state2.launchVariant ?? "unknown",
      publicationIndex: state2.diagnosticPublicationCounts.get(normalizedPath) ?? 0,
      version: trackedVersion ?? "pull-unversioned",
      diagnosticCount: diagnostics.length,
      diagnosticCodes,
      elapsedSinceDidOpenMs,
      settledReturn: true,
      settleSource: pullSettleSource
    }
  });
}
function recordSentContent(state2, normalizedPath, version, content, coalescedCount = 0, contentHash) {
  const scan = scanDocumentContent(content);
  const previous = state2.documentContentHashes.get(normalizedPath);
  const hash = contentHash ?? hashDiagnosticContent(content);
  noteAnswerableSend(state2, normalizedPath);
  if (previous && previous.version > version) {
    incrementDegradationCount({
      kind: "lsp-document-send-order",
      subject: `${state2.serverId}:${normalizedPath}`,
      reason: `recorded version ${version} after newer version ${previous.version}`
    });
    return;
  }
  if (previous?.text !== void 0) {
    state2.incrementalTextRetainedEntries = Math.max(0, (state2.incrementalTextRetainedEntries ?? 1) - 1);
    state2.incrementalTextRetainedBytes = Math.max(0, (state2.incrementalTextRetainedBytes ?? previous.text.length * 2) - previous.text.length * 2);
    state2.incrementalTextBearingPaths?.delete(normalizedPath);
  }
  state2.documentContentHashes.delete(normalizedPath);
  state2.documentContentHashes.set(normalizedPath, {
    version,
    hash,
    savedHash: previous?.savedHash,
    // #6222 r6 (N7): a re-send of the same bytes still owes their held save.
    heldSave: previous?.hash === hash ? previous.heldSave : void 0,
    changedAtMs: previous?.hash === hash ? previous.changedAtMs : Date.now(),
    openedAtMs: previous?.openedAtMs ?? Date.now(),
    openedHash: previous === void 0 ? hash : previous.openedHash,
    sentAtMs: Date.now(),
    // #1669: retain the full text only for Incremental — the sole reader
    // (`buildContentChanges`) needs it to compute the NEXT change against
    // what the server last saw; Full/None never read this field.
    // #2066: `lastLine` is that reader's answer, already computed by the
    // scan above — it rides along with the text it describes.
    ...retainsSentText(state2) && {
      text: content,
      lastLine: scan.lastLine
    }
  });
  if (retainsSentText(state2)) {
    state2.incrementalTextRetainedEntries = (state2.incrementalTextRetainedEntries ?? 0) + 1;
    state2.incrementalTextRetainedBytes = (state2.incrementalTextRetainedBytes ?? 0) + content.length * 2;
    if (!state2.incrementalTextBearingPaths) {
      state2.incrementalTextBearingPaths = /* @__PURE__ */ new Set();
    }
    state2.incrementalTextBearingPaths.add(normalizedPath);
    while ((state2.incrementalTextRetainedEntries ?? 0) > MAX_INCREMENTAL_TEXT_RETAINED_ENTRIES || (state2.incrementalTextRetainedBytes ?? 0) > MAX_INCREMENTAL_TEXT_RETAINED_BYTES) {
      const oldestPath = state2.incrementalTextBearingPaths?.values().next().value;
      if (oldestPath === void 0)
        break;
      const binding = state2.documentContentHashes.get(oldestPath);
      state2.incrementalTextBearingPaths.delete(oldestPath);
      if (!binding || binding.text === void 0)
        continue;
      state2.documentContentHashes.set(oldestPath, {
        version: binding.version,
        hash: binding.hash,
        savedHash: binding.savedHash,
        changedAtMs: binding.changedAtMs,
        openedAtMs: binding.openedAtMs,
        openedHash: binding.openedHash,
        sentAtMs: binding.sentAtMs,
        changeUnanswered: binding.changeUnanswered,
        heldSave: binding.heldSave
      });
      state2.incrementalTextRetainedEntries = Math.max(0, (state2.incrementalTextRetainedEntries ?? 1) - 1);
      state2.incrementalTextRetainedBytes = Math.max(0, (state2.incrementalTextRetainedBytes ?? 0) - binding.text.length * 2);
    }
  }
  logLatency({
    type: "phase",
    phase: "lsp_document_send",
    filePath: normalizedPath,
    durationMs: 0,
    metadata: {
      version,
      contentLength: content.length,
      contentLineCount: scan.lfNewlineCount + 1,
      ...coalescedCount > 0 && { coalescedCount }
    }
  });
}
function buildContentChanges(state2, normalizedPath, content) {
  if (state2.syncKind !== TEXT_DOCUMENT_SYNC_KIND_INCREMENTAL) {
    return [{ text: content }];
  }
  const previous = state2.documentContentHashes.get(normalizedPath);
  if (previous?.text === void 0) {
    return [{ text: content }];
  }
  const previousText = previous.text;
  const lastLine = previous.lastLine ?? scanDocumentContent(previousText).lastLine;
  const lastLineText = previousText.slice(lastLine.start);
  return [
    {
      range: {
        start: { line: 0, character: 0 },
        end: {
          line: lastLine.index,
          character: convertCharacterOffset(state2.positionEncoding, lastLineText, lastLineText.length)
        }
      },
      text: content
    }
  ];
}
var DYNAMIC_OPERATION_METHOD_MAP = {
  "textDocument/definition": "definition",
  "textDocument/typeDefinition": "typeDefinition",
  "textDocument/declaration": "declaration",
  "textDocument/references": "references",
  "textDocument/hover": "hover",
  "textDocument/signatureHelp": "signatureHelp",
  "textDocument/documentSymbol": "documentSymbol",
  "workspace/symbol": "workspaceSymbol",
  "textDocument/codeAction": "codeAction",
  "textDocument/rename": "rename",
  "textDocument/implementation": "implementation",
  "textDocument/prepareCallHierarchy": "callHierarchy"
};
function applyDynamicCapabilities(state2) {
  const registrations = [...state2.dynamicRegistrations.values()];
  const registeredMethods = new Set(registrations.map((r) => r.method));
  const hasDynamicPull = registeredMethods.has("textDocument/diagnostic") || registeredMethods.has("workspace/diagnostic");
  if (hasDynamicPull) {
    const wasPull = state2.workspaceDiagnosticsSupport.mode === "pull";
    state2.workspaceDiagnosticsSupport = {
      advertised: true,
      mode: "pull",
      // #1667: workspace-pull support is what the REGISTRATION declares. The
      // spec registers workspace pull as `registerOptions.workspaceDiagnostics`
      // on a `textDocument/diagnostic` registration - `workspace/diagnostic` is
      // not itself a registrable method - so reading the method name alone
      // missed every conforming server and this client never issued a
      // workspace pull for one. The method-name check stays as a fallback for
      // servers that register it as a method anyway.
      workspaceDiagnostics: registrations.some((r) => r.workspaceDiagnostics === true) || registeredMethods.has("workspace/diagnostic"),
      diagnosticProviderKind: "dynamic"
    };
    if (!wasPull)
      state2.diagnosticEmitter.emit(PULL_REGISTERED);
  } else if (state2.staticDiagnosticsMode === "push-only" && state2.workspaceDiagnosticsSupport.diagnosticProviderKind === "dynamic") {
    state2.workspaceDiagnosticsSupport = {
      advertised: false,
      mode: "push-only",
      workspaceDiagnostics: false,
      diagnosticProviderKind: "none"
    };
  }
  for (const [method, key] of Object.entries(DYNAMIC_OPERATION_METHOD_MAP)) {
    if (registeredMethods.has(method)) {
      state2.operationSupport[key] = true;
    }
  }
}
function resolveConfigurationSection(initialization, section) {
  if (!initialization)
    return {};
  if (!section)
    return initialization;
  let cur = initialization;
  for (const part of section.split(".")) {
    if (typeof cur !== "object" || cur === null || !Object.hasOwn(cur, part)) {
      return {};
    }
    cur = cur[part];
  }
  return cur;
}
var MAX_TRACKED_SERVER_MESSAGES = 8;
function isConfigLoadFailureMessage(message) {
  return /\b(?:fail|failed|fails|failure|unable|could not|error)\b/i.test(message) && /\b(?:download|load|fetch|resolve|read|parse)\b/i.test(message) && /\b(?:config|configuration|rules?|ruleset)\b/i.test(message);
}
function noteServerShowMessage(state2, params) {
  const raw = typeof params?.message === "string" ? params.message.trim() : "";
  if (!raw)
    return;
  const text = truncateForLedger(raw.replace(/\s+/g, " "));
  const type = typeof params?.type === "number" ? params.type : 4;
  const digest = hashDiagnosticContent(raw).slice(0, 12);
  const isConfigFailure = type === 1 && isConfigLoadFailureMessage(raw);
  let retractedPaths = 0;
  if (isConfigFailure && state2.configLoadFailure === void 0 && isAuxiliary({ role: state2.serverRole })) {
    state2.configLoadFailure = { message: text, atMs: Date.now() };
    retractedPaths = retractUnscannedEmptyPublications(state2);
  }
  const messages = state2.serverMessages ??= /* @__PURE__ */ new Map();
  const known = messages.has(digest);
  const cap = MAX_TRACKED_SERVER_MESSAGES + (isConfigFailure ? 1 : 0);
  if (!known && messages.size >= cap) {
    incrementDegradationCount({
      kind: "lsp-server-message",
      subject: `${state2.serverId}:showMessage-cap`,
      reason: `${type}: distinct showMessage texts reached ${MAX_TRACKED_SERVER_MESSAGES}; later ones are counted, not recorded`
    });
    return;
  }
  messages.set(digest, (messages.get(digest) ?? 0) + 1);
  emitBounded("lsp_server_message", `${state2.serverId}:message:${digest}`, {
    filePath: state2.root,
    durationMs: 0,
    metadata: {
      serverId: state2.serverId,
      messageType: type,
      message: text,
      ...isConfigFailure && { configLoadFailure: true },
      ...retractedPaths > 0 && { retractedPaths }
    }
  }, {
    ledgerKind: isConfigFailure ? "lsp-server-config-load-failed" : "lsp-server-message",
    reason: text,
    risingEdgePer: "identity"
  });
}
function answerPhase(state2, filePath) {
  return `${state2.rulesGeneration ?? 0}:${state2.documentVersions.get(filePath) ?? -1}`;
}
function auxiliaryEmptyIsNotEvidence(state2, filePath, docVersion) {
  const failure = state2.configLoadFailure;
  if (failure === void 0) {
    if (docVersion !== void 0)
      return false;
    const phase = answerPhase(state2, filePath);
    if (state2.evidence.nonEmptyAnswerPhases?.get(filePath) !== phase)
      return false;
    emitBounded(
      "lsp_publish_dropped_empty_after_finding",
      // Keyed per server and path, never per phase: a phase moves with every
      // edit, so a phase key would add one tally per edit for the session
      // (#4790 review F2, shape 46). The phase rides as a field.
      `${state2.serverId}:empty-after-finding:${filePath}`,
      {
        filePath,
        durationMs: 0,
        metadata: { serverId: state2.serverId, phase }
      },
      {
        ledgerKind: "lsp-auxiliary-empty-after-finding",
        reason: "empty publish dropped: a finding from the same rules generation and send stands",
        risingEdgePer: "identity"
      }
    );
    return true;
  }
  emitBounded("lsp_publish_dropped_server_config_failed", `${state2.serverId}:dropped:${filePath}`, {
    filePath,
    durationMs: 0,
    metadata: {
      serverId: state2.serverId,
      via: "publish",
      message: failure.message
    }
  }, {
    ledgerKind: "lsp-server-config-load-failed",
    reason: `empty publish dropped: ${failure.message}`,
    risingEdgePer: "identity"
  });
  return true;
}
function spendEmptyFirstPublishHold(state2, normalizedPath, emptyFirstPublish, diagnosticCount, publishReceivedAt, docVersion, via) {
  if (emptyFirstPublish !== "indexing" || state2.emptyFirstPublishHoldSpent || diagnosticCount !== 0 || state2.evidence.pushDiagnostics.has(normalizedPath) || state2.evidence.pendingDiagnostics.has(normalizedPath)) {
    return false;
  }
  state2.emptyFirstPublishHoldSpent = true;
  logLatency({
    type: "phase",
    phase: "lsp_empty_first_publish_held",
    filePath: normalizedPath,
    // Time from didOpen to the server's first publish: an age, not work
    // this row did (#5379).
    ageMs: Math.max(0, publishReceivedAt - (state2.documentOpenedAt.get(normalizedPath) ?? publishReceivedAt)),
    metadata: {
      serverId: state2.serverId,
      emptyFirstPublish,
      ...via ? { via } : {},
      // `pubVersion`, the `[lsp-pub]` trace's own field name for the
      // publish's LSP document version — not a lifecycle identity, and
      // not the retired glossary spelling (docs/defect-shapes.md "session, turn or
      // generation lifecycle").
      pubVersion: docVersion ?? "push-unversioned"
    }
  });
  return true;
}
function setupIncomingHandlers(state2, initialization, onDiagnosticsPublished) {
  state2.connection.onNotification("textDocument/publishDiagnostics", (params) => {
    const publishReceivedAt = Date.now();
    const receivedUnder = state2.serverStatus?.revision;
    const filePath = uriToPath(params.uri);
    const normalizedPath = normalizeMapKey(filePath);
    const docVersion = params.version;
    const sentWhenReceived = publicationCountsForPath(state2, normalizedPath).sent;
    releaseHeldSave(state2, normalizedPath, docVersion);
    if (docVersion === void 0 && getStrategy(state2.serverId, state2.launchVariant).publishesOnClose) {
      return;
    }
    const receipt = recordPublicationReceipt(state2, normalizedPath, docVersion, sentWhenReceived);
    if (state2.closedDocuments?.has(normalizedPath)) {
      return;
    }
    const ingested = ingestLspDiagnostics(state2, filePath, params.diagnostics || [], docVersion);
    const newDiags = ingested.diagnostics;
    const isSupersededPush = () => {
      if (docVersion === void 0)
        return false;
      const currentVersion = state2.documentVersions.get(normalizedPath);
      return currentVersion !== void 0 && docVersion < currentVersion;
    };
    if (!isSupersededPush())
      trackMissingModules(state2, normalizedPath, newDiags);
    if (newDiags.length > 0)
      noteUnwithdrawnPushFinding(state2, normalizedPath);
    if (newDiags.length === 0 && auxiliaryEmptyIsNotEvidence(state2, normalizedPath, docVersion)) {
      return;
    }
    if (newDiags.length === 0 && serverNotReady(state2)) {
      noteReadinessGate(state2);
      return;
    }
    onDiagnosticsPublished?.(state2.serverId);
    const fence = state2.diagnosticFences.get(normalizedPath);
    if (docVersion === void 0 && fence) {
      fence.dropped += 1;
      spendEmptyFirstPublishHold(state2, normalizedPath, getStrategy(state2.serverId, state2.launchVariant).emptyFirstPublish, newDiags.length, publishReceivedAt, docVersion, "fence-drop");
      return;
    }
    if (holdEmptyEchoOfOwnNotice(state2, normalizedPath, newDiags.length, docVersion)) {
      return;
    }
    if (PUB_DEBUG) {
      logExtension({
        subsystem: "lsp-pub",
        level: "debug",
        message: `server=${state2.serverId} pubVersion=${docVersion} docVersion=${state2.documentVersions?.get(normalizedPath)} diags=${newDiags.length}`,
        metadata: { path: normalizedPath }
      });
    }
    const strategy = getStrategy(state2.serverId, state2.launchVariant);
    const isTypeScriptTelemetry = state2.serverId === "typescript";
    const publicationIndex = isTypeScriptTelemetry ? (state2.diagnosticPublicationCounts.get(normalizedPath) ?? 0) + 1 : 0;
    if (isTypeScriptTelemetry) {
      state2.diagnosticPublicationCounts.set(normalizedPath, publicationIndex);
    }
    const diagnosticCodes = isTypeScriptTelemetry ? [
      ...new Set(newDiags.map((diagnostic) => diagnostic.code).filter((code) => code !== void 0).map(String))
    ].slice(0, 8) : [];
    const logSequence = (settledReturn, settleSource, durationMs) => {
      if (state2.serverId !== "typescript")
        return;
      const elapsedSinceDidOpenMs = Math.max(0, Date.now() - (state2.documentOpenedAt.get(normalizedPath) ?? Date.now()));
      logLatency({
        type: "phase",
        phase: "lsp_typescript_diagnostic_sequence",
        filePath: normalizedPath,
        durationMs,
        metadata: {
          serverId: state2.serverId,
          outcome: settledReturn ? "settled" : "published",
          launchVariant: state2.launchVariant ?? "unknown",
          publicationIndex,
          version: docVersion ?? "push-unversioned",
          diagnosticCount: newDiags.length,
          diagnosticCodes,
          elapsedSinceDidOpenMs,
          settledReturn,
          settleSource
        }
      });
    };
    if (strategy.emptyUntilRulesRefreshed && !state2.rulesGeneration && newDiags.length === 0 && !state2.evidence.pushDiagnostics.has(normalizedPath) && !state2.evidence.pendingDiagnostics.has(normalizedPath)) {
      state2.heldEmptyPublishes = (state2.heldEmptyPublishes ?? 0) + 1;
      return;
    }
    if (spendEmptyFirstPublishHold(state2, normalizedPath, strategy.emptyFirstPublish, newDiags.length, publishReceivedAt, docVersion)) {
      return;
    }
    if (newDiags.length > 0 && isAuxiliary({ role: state2.serverRole })) {
      stampNonEmptyAnswerPhase(state2, normalizedPath, answerPhase(state2, normalizedPath));
    }
    if (strategy.seedFirstPush && !state2.evidence.pushDiagnostics.has(normalizedPath)) {
      if (isSupersededPush()) {
        return;
      }
      dropPendingReceipt(state2, normalizedPath);
      storePushAnswer(state2, normalizedPath, newDiags, docVersion, receipt);
      recordMissingPositionContent(ingested.missing);
      state2.diagnosticEmitter.emit("diagnostics", normalizedPath);
      logSequence(true, "first-push", 0);
      return;
    }
    logSequence(false, "publication", 0);
    dropPendingReceipt(state2, normalizedPath);
    forgetAnalyzedVersion(state2, normalizedPath);
    const timer = setTimeout(() => {
      takePendingReceipt(state2, normalizedPath);
      if (isSupersededPush()) {
        state2.diagnosticEmitter.emit(PENDING_RECEIPT_DROPPED, normalizedPath);
        return;
      }
      if (newDiags.length === 0 && auxiliaryEmptyIsNotEvidence(state2, normalizedPath, docVersion)) {
        state2.diagnosticEmitter.emit(PENDING_RECEIPT_DROPPED, normalizedPath);
        return;
      }
      if (newDiags.length === 0 && !emptyAnswerStands(state2, receivedUnder)) {
        noteReadinessGate(state2);
        state2.diagnosticEmitter.emit(PENDING_RECEIPT_DROPPED, normalizedPath);
        return;
      }
      storePushAnswer(state2, normalizedPath, newDiags, docVersion, receipt);
      recordMissingPositionContent(ingested.missing);
      state2.diagnosticEmitter.emit("diagnostics", normalizedPath);
      logSequence(true, "quiet-window", Date.now() - publishReceivedAt);
    }, strategy.debounceMs);
    armPendingReceipt(state2, normalizedPath, {
      timer,
      hasEligibleFinding: () => newDiags.length > 0 && !isSupersededPush(),
      receipt
    });
  });
  const analyzedNotification = getStrategy(state2.serverId, state2.launchVariant).emptyUntilAnalyzed;
  if (analyzedNotification) {
    state2.connection.onNotification(analyzedNotification, (params) => {
      const uri = params?.textDocument?.uri;
      const analyzed = params?.textDocument?.version;
      if (typeof uri !== "string" || typeof analyzed !== "number")
        return;
      const normalizedPath = normalizeMapKey(uriToPath(uri));
      if (state2.documentVersions.get(normalizedPath) !== analyzed)
        return;
      noteAnalyzedVersion(state2, normalizedPath, analyzed);
      state2.diagnosticEmitter.emit("diagnostics", normalizedPath);
    });
  }
  state2.connection.onRequest("workspace/workspaceFolders", () => [
    { name: "workspace", uri: pathToUri(state2.root) }
  ]);
  state2.connection.onRequest("client/registerCapability", async (params) => {
    for (const reg of params?.registrations ?? []) {
      const options = reg.registerOptions;
      const commands = Array.isArray(options?.commands) ? options.commands.filter((cmd) => typeof cmd === "string") : void 0;
      if (reg.id && reg.method) {
        state2.dynamicRegistrations.set(reg.id, {
          method: reg.method,
          ...typeof options?.identifier === "string" && options.identifier ? { identifier: options.identifier } : {},
          ...typeof options?.workspaceDiagnostics === "boolean" ? { workspaceDiagnostics: options.workspaceDiagnostics } : {},
          ...commands ? { commands } : {}
        });
      }
      if (reg.method === "workspace/executeCommand" && commands) {
        for (const cmd of commands)
          state2.advertisedCommands.add(cmd);
      }
    }
    applyDynamicCapabilities(state2);
  });
  state2.connection.onRequest("client/unregisterCapability", async (params) => {
    const retiredIdentifiers = /* @__PURE__ */ new Set();
    for (const unreg of params?.unregisterations ?? []) {
      if (!unreg.id)
        continue;
      const registration = state2.dynamicRegistrations.get(unreg.id);
      state2.dynamicRegistrations.delete(unreg.id);
      if (registration?.method === "textDocument/diagnostic" && registration.identifier) {
        retiredIdentifiers.add(registration.identifier);
      }
    }
    const stillRegistered = new Set([...state2.dynamicRegistrations.values()].filter((r) => r.method === "textDocument/diagnostic").map((r) => r.identifier));
    for (const identifier of retiredIdentifiers) {
      if (!stillRegistered.has(identifier)) {
        retirePullSource(state2, identifier);
      }
    }
    applyDynamicCapabilities(state2);
  });
  state2.connection.onRequest("workspace/applyEdit", async (params) => {
    if (state2.serverEditsAllowed <= 0 || !params?.edit) {
      return { applied: false, failureReason: "edit not solicited" };
    }
    const context = state2.activeMutationContext;
    const telemetryContext = context ?? {
      cwd: state2.root,
      correlationId: newLspMutationCorrelationId(),
      tool: "lsp-workspace-applyEdit",
      source: "lsp-execute-command"
    };
    return answerWorkspaceEdit(params.edit, state2.root, {
      positionEncoding: state2.positionEncoding,
      documentVersions: state2.documentVersions,
      mutationContext: telemetryContext
    });
  });
  state2.connection.onRequest("workspace/configuration", async (params) => {
    const items = params?.items ?? [];
    return items.map((item) => resolveConfigurationSection(initialization, item?.section));
  });
  state2.connection.onRequest("window/workDoneProgress/create", async () => {
  });
  state2.connection.onNotification("$/progress", (params) => {
    noteProgress(state2, params);
  });
  state2.connection.onNotification("window/showMessage", (params) => {
    noteServerShowMessage(state2, params);
  });
  state2.connection.onNotification("telemetry/event", (params) => {
    noteScanReplyFailure(state2, params);
  });
  state2.connection.onNotification("semgrep/rulesRefreshed", () => {
    state2.rulesGeneration = (state2.rulesGeneration ?? 0) + 1;
    delete state2.configLoadFailure;
    rebaselineForRulesRefresh(state2);
  });
  state2.connection.onNotification("experimental/serverStatus", (params) => {
    const quiescent = params?.quiescent;
    if (typeof quiescent !== "boolean")
      return;
    const failed = params?.health === "error";
    const message = failed && typeof params?.message === "string" ? params.message.slice(0, SERVER_STATUS_MESSAGE_MAX_CHARS) : void 0;
    const previous = state2.serverStatus;
    if (previous?.quiescent === quiescent && previous.failed === failed) {
      if (message !== void 0)
        previous.message = message;
      return;
    }
    state2.serverStatus = {
      quiescent,
      failed,
      ...message !== void 0 && { message },
      revision: (previous?.revision ?? 0) + 1
    };
    state2.diagnosticEmitter.emit(SERVER_STATUS_CHANGED);
  });
  let refreshRepullRunning = false;
  let refreshRepullRerunRequested = false;
  const runRefreshRepullPool = async () => {
    do {
      refreshRepullRerunRequested = false;
      const toRepull = state2.workspaceDiagnosticsSupport.mode === "pull" ? [...state2.openDocuments] : [];
      if (toRepull.length > 0) {
        try {
          await mapWithConcurrency(toRepull, REFRESH_REPULL_CONCURRENCY, async (normalizedPath) => {
            const uri = state2.openDocumentUris?.get(normalizedPath);
            const filePath = uri ? uriToPath(uri) : normalizedPath;
            await clientRequestPullDiagnostics(state2, filePath, void 0, getAmbientAbortSignal());
          });
        } catch (err) {
          incrementDegradationCount({
            kind: "lsp-pull-unconfirmed",
            subject: state2.serverId,
            reason: `refresh re-pull threw: ${err instanceof Error ? err.message : String(err)}`
          });
        }
      }
    } while (refreshRepullRerunRequested);
    refreshRepullRunning = false;
  };
  state2.connection.onRequest("workspace/diagnostic/refresh", async () => {
    clearPullStateOnRefresh(state2);
    clearAllWorkspaceDiagnosticsCaches();
    clearWorkspaceDiagnosticsCacheAtAndAbove(state2.root);
    if (state2.workspaceDiagnosticsSupport.mode === "pull" && state2.openDocuments.size > 0) {
      if (refreshRepullRunning) {
        refreshRepullRerunRequested = true;
      } else {
        refreshRepullRunning = true;
        setImmediate(() => {
          void spawnAbortScope.run(REFRESH_REPULL_SIGNAL, () => runRefreshRepullPool());
        });
      }
    }
    return null;
  });
}
function markExitedIfUnset(state2) {
  if (state2.exitedAt === void 0) {
    state2.exitedAt = Date.now();
  }
}
function setupConnectionLifecycle(state2, recentStderr) {
  state2.connection.onError(([error]) => {
    state2.lastError = error instanceof Error ? error : new Error(String(error));
    state2.isConnected = false;
    state2.isDestroyed = true;
    markExitedIfUnset(state2);
    disposeClientConnection(state2);
  });
  state2.connection.onClose(() => {
    state2.isConnected = false;
    state2.isDestroyed = true;
    markExitedIfUnset(state2);
    disposeClientConnection(state2);
  });
  state2.lspProcess.process.on("exit", (code, signal) => {
    const wasIntentional = state2.shutdownRequested;
    state2.isConnected = false;
    state2.isDestroyed = true;
    markExitedIfUnset(state2);
    disposeClientConnection(state2);
    if (!wasIntentional) {
      logLatency({
        type: "phase",
        phase: "lsp_server_unexpected_exit",
        filePath: state2.root,
        durationMs: 0,
        metadata: {
          serverId: state2.serverId,
          pid: state2.lspProcess.pid,
          exitCode: code ?? null,
          exitSignal: signal ?? null,
          stderrTail: recentStderr(20)
        }
      });
    }
  });
  state2.lspProcess.process.on("close", (code, signal) => {
    if (state2.shutdownRequested)
      return;
    try {
      const stderrTail = recentStderr(20);
      incrementDegradationCount({
        kind: "lsp-server-unexpected-close",
        subject: state2.serverId,
        reason: `closed unprompted: code=${code ?? "none"} signal=${signal ?? "none"} stderr=${stderrTail.length > 0 ? `present(${stderrTail.length}b)` : "empty"} root=${state2.root}`
      });
    } catch {
    }
  });
}
var PULL_RACE_BACKSTOP_MARGIN_MS = 25;
async function clientRequestPullDiagnostics(state2, filePath, budgetMs = PULL_REQUEST_TIMEOUT_MS, abortSignal) {
  if (!isClientAlive(state2))
    return { status: "unavailable" };
  const sources = pullDiagnosticSources(state2);
  if (sources.length === 1) {
    return aggregatePullOutcomes(state2, filePath, [
      await pullDiagnosticSource(state2, filePath, budgetMs, void 0, abortSignal)
    ]);
  }
  const round = { remaining: sources.length, full: false };
  const attempts = sources.map((identifier) => pullDiagnosticSource(state2, filePath, budgetMs, identifier, abortSignal, round));
  const settled = await raceToCompletion(attempts, (results) => results.some((r) => r.status === "found" && r.primaryCount > 0), {
    // No graceMs: finalize the instant a source answers for this file.
    // The per-request `withDeadline` inside each attempt is the real bound;
    // this deadline is only a backstop, so it sits just past it.
    timeoutMs: Math.max(1, Math.min(PULL_REQUEST_TIMEOUT_MS, budgetMs)) + PULL_RACE_BACKSTOP_MARGIN_MS
  });
  return aggregatePullOutcomes(state2, filePath, settled);
}
function aggregatePullOutcomes(state2, filePath, outcomes) {
  const found = outcomes.filter((o) => o.status === "found");
  if (found.length > 0) {
    const normalizedPath = normalizeMapKey(filePath);
    const unionCount = state2.evidence.documentPullDiagnostics.get(normalizedPath)?.length ?? 0;
    return {
      status: "found",
      count: Math.max(unionCount, ...found.map((o) => o.count))
    };
  }
  if (outcomes.some((o) => o.status === "unavailable")) {
    return { status: "unavailable" };
  }
  return outcomes.some((o) => o.status === "clean") ? { status: "clean" } : { status: "unavailable" };
}
function confirmPullAnswer(state2, normalizedPath, full, round) {
  if (round) {
    round.remaining--;
    round.full ||= full !== void 0;
  }
  const complete = round ? round.remaining === 0 && round.full && allPullSourcesCurrent(state2, normalizedPath) : full?.length === 0;
  const answer = complete ? state2.evidence.documentPullDiagnostics.get(normalizedPath) : full;
  if (!answer || !complete && answer.length === 0)
    return;
  stampPullAnswer(state2, normalizedPath, answer, complete);
}
var PULL_ABORTED = /* @__PURE__ */ Symbol("pull-aborted");
async function requestPullWithRetrigger(args) {
  const retriggerAllowed = answerRulesOf(args.state).serverCancelledRetrigger;
  let retriggered = 0;
  for (; ; ) {
    const requestStartedAt = Date.now();
    const statusAtSend = args.state.serverStatus;
    const attemptBudgetMs = retriggered === 0 ? args.budgetMs : args.deadlineAt - Date.now();
    const effectiveTimeoutMs = args.maxRequestTimeoutMs === void 0 ? Math.max(1, attemptBudgetMs) : Math.max(1, Math.min(args.maxRequestTimeoutMs, attemptBudgetMs));
    const abort = new AbortController();
    const settlement = { cancelled: false };
    const requestPromise = safeSendRequest(args.state.connection, args.method, args.params, abort.signal, settlement, { timeoutMs: effectiveTimeoutMs, cancel: true });
    const attempt = {
      requestPromise,
      abort,
      settlement,
      requestStartedAt,
      statusAtSend,
      effectiveTimeoutMs
    };
    let report;
    try {
      const awaited = await untilAborted(requestPromise, args.abortSignal, PULL_ABORTED);
      if (awaited === PULL_ABORTED)
        return { status: "aborted", attempt };
      report = awaited;
    } catch (error) {
      return { status: "failed", attempt, error };
    }
    if (report)
      return { status: "answered", report, attempt };
    const retrigger = serverCancelledRetrigger(settlement.error);
    if (retrigger === void 0)
      return { status: "empty", attempt };
    if (!retrigger || !retriggerAllowed) {
      return {
        status: "cancelled",
        attempt,
        error: settlement.error,
        exhausted: false
      };
    }
    if (retriggered < MAX_SERVER_CANCELLED_RETRIGGERS) {
      if (args.deadlineAt - Date.now() < PULL_MIN_USABLE_BUDGET_MS) {
        return {
          status: "cancelled",
          attempt,
          error: settlement.error,
          exhausted: false
        };
      }
      retriggered += 1;
      continue;
    }
    return {
      status: "cancelled",
      attempt,
      error: settlement.error,
      exhausted: true
    };
  }
}
async function pullDiagnosticSource(state2, filePath, budgetMs, identifier, abortSignal, round) {
  if (!isClientAlive(state2))
    return { status: "unavailable" };
  if (abortSignal?.aborted)
    return { status: "unavailable" };
  const normalizedPath = normalizeMapKey(filePath);
  notePullRequested(state2, normalizedPath);
  if (budgetMs < PULL_MIN_USABLE_BUDGET_MS) {
    emitBounded("lsp_pull_skipped_budget_exhausted", `${state2.serverId}::${pullSourceKey(normalizedPath, identifier)}`, {
      type: "phase",
      filePath: normalizedPath,
      durationMs: 0,
      metadata: {
        identifier: identifier ?? "bare",
        remainingBudgetMs: budgetMs,
        server: state2.serverId
      }
    }, {
      ledgerKind: "lsp-pull-skipped-budget-exhausted",
      reason: `pull skipped on ${state2.serverId}: budget already exhausted (${budgetMs}ms remaining)`
    });
    return { status: "unavailable" };
  }
  const uri = documentUri(state2, filePath, normalizedPath);
  const sourceKey = pullSourceKey(normalizedPath, identifier);
  if (state2.evidence.abandonedPullRequests?.has(sourceKey)) {
    return { status: "unavailable" };
  }
  const previousResultId = state2.evidence.pullResultIds.get(sourceKey);
  const generation = pullGenerationFor(state2, normalizedPath);
  const requestSequence = claimPullRequestSequence(state2, sourceKey);
  const pullDeadlineAt = Date.now() + Math.max(0, budgetMs);
  const pullOutcome = await requestPullWithRetrigger({
    state: state2,
    method: "textDocument/diagnostic",
    params: {
      textDocument: { uri },
      // #1667: name the source this request is for, so the server answers
      // from that source instead of its default one.
      ...identifier !== void 0 && { identifier },
      ...previousResultId !== void 0 && { previousResultId }
    },
    budgetMs,
    deadlineAt: pullDeadlineAt,
    maxRequestTimeoutMs: PULL_REQUEST_TIMEOUT_MS,
    abortSignal
  });
  if (pullOutcome.status === "aborted") {
    trackAbandonedPullRequest(state2, sourceKey, pullOutcome.attempt.settlement.wirePromise ?? pullOutcome.attempt.requestPromise);
    pullOutcome.attempt.abort.abort();
    return { status: "unavailable" };
  }
  if (pullOutcome.status === "cancelled") {
    if (pullOutcome.exhausted) {
      recordPullFailure(state2, "textDocument/diagnostic", pullOutcome.error ?? new Error("server cancelled pull"));
    }
    return { status: "unavailable" };
  }
  if (pullOutcome.status === "empty") {
    recordPullFailure(state2, "textDocument/diagnostic", new Error("empty response"));
    return { status: "unavailable" };
  }
  if (pullOutcome.status === "failed") {
    const { attempt, error } = pullOutcome;
    if (isPullTimeoutError(error, attempt.effectiveTimeoutMs)) {
      trackAbandonedPullRequest(state2, sourceKey, attempt.settlement.wirePromise ?? attempt.requestPromise);
      attempt.abort.abort();
      recordPullTimeoutTelemetry({
        scope: normalizedPath,
        identifier,
        effectiveBudgetMs: attempt.effectiveTimeoutMs,
        hadPreviousResultId: previousResultId !== void 0,
        elapsedMs: Date.now() - attempt.requestStartedAt,
        server: state2.serverId
      });
      armLateAnswerTelemetry({
        requestPromise: attempt.settlement.wirePromise ?? attempt.requestPromise,
        scope: normalizedPath,
        identifier,
        subject: sourceKey,
        requestStartedAt: attempt.requestStartedAt,
        server: state2.serverId,
        settlement: attempt.settlement
      });
    }
    recordPullFailure(state2, "textDocument/diagnostic", error);
    return { status: "unavailable" };
  }
  const report = pullOutcome.report;
  const statusAtSend = pullOutcome.attempt.statusAtSend;
  try {
    const now = Date.now();
    const dateAnswer = (answered) => datePullAnswer(state2, answered, identifier, now, statusAtSend?.revision);
    if (pullGenerationFor(state2, normalizedPath) !== generation || !isNewestPullRequest(state2, sourceKey, requestSequence)) {
      return { status: "unavailable" };
    }
    if (reportCarriesNothing(report) && !pullAnswerIsSettled(state2, statusAtSend)) {
      noteReadinessGate(state2);
      return { status: "unavailable" };
    }
    const ingestedFull = report.kind === "unchanged" ? void 0 : ingestLspDiagnostics(state2, filePath, report.items ?? []);
    const full = ingestedFull?.diagnostics;
    let relatedCount = 0;
    if (report.relatedDocuments) {
      for (const [relatedUri, related] of Object.entries(report.relatedDocuments)) {
        const relatedPath = uriToPath(relatedUri);
        const relatedNormalized = normalizeMapKey(relatedPath);
        if (reportCarriesNothing(related ?? {}) && !pullAnswerIsSettled(state2, statusAtSend)) {
          continue;
        }
        if (related?.kind === "unchanged") {
          relatedCount += pullSourceDiagnostics(state2, relatedNormalized, identifier).length;
        } else {
          const ingestedRelated = ingestLspDiagnostics(state2, relatedPath, related?.items ?? []);
          const relatedItems = ingestedRelated.diagnostics;
          storeRelatedPullAnswer(state2, relatedNormalized, identifier, relatedItems);
          recordMissingPositionContent(ingestedRelated.missing);
          relatedCount += relatedItems.length;
        }
        dateAnswer(relatedNormalized);
        if (related?.resultId !== void 0) {
          recordPullResultId(state2, pullSourceKey(relatedNormalized, identifier), related.resultId);
        }
      }
    }
    if (full) {
      storePullSourceDiagnostics(state2, normalizedPath, identifier, full);
      recordMissingPositionContent(ingestedFull?.missing ?? []);
    }
    const primaryCount = full?.length ?? pullSourceDiagnostics(state2, normalizedPath, identifier).length;
    dateAnswer(normalizedPath);
    recordPullResultId(state2, sourceKey, report.resultId);
    confirmPullAnswer(state2, normalizedPath, full, round);
    notePullAnswered(state2);
    state2.diagnosticEmitter.emit("diagnostics", normalizedPath);
    const totalCount = primaryCount + relatedCount;
    return totalCount > 0 ? { status: "found", count: totalCount, primaryCount } : { status: "clean" };
  } catch (err) {
    recordPullFailure(state2, "textDocument/diagnostic", err);
    return { status: "unavailable" };
  }
}
function isPullTimeoutError(err, timeoutMs) {
  return err instanceof Error && err.message === `Timeout after ${timeoutMs}ms`;
}
function recordPullTimeoutTelemetry(args) {
  emitBounded("lsp_pull_diagnostic_timeout", `${args.server}::${args.scope}::${args.identifier ?? "bare"}`, {
    type: "phase",
    filePath: args.scope,
    durationMs: args.elapsedMs,
    metadata: {
      identifier: args.identifier ?? "bare",
      effectiveBudgetMs: args.effectiveBudgetMs,
      hadPreviousResultId: args.hadPreviousResultId,
      server: args.server
    }
  }, {
    ledgerKind: "lsp-pull-diagnostic-timeout",
    reason: `pull timeout on ${args.server} after ${args.elapsedMs}ms (budget ${args.effectiveBudgetMs}ms)`
  });
}
function armLateAnswerTelemetry(args) {
  args.requestPromise.then(() => {
    if (args.settlement.cancelled)
      return;
    try {
      const elapsedMs = Date.now() - args.requestStartedAt;
      emitBounded("lsp_pull_late_answer_discarded", args.subject, {
        type: "phase",
        filePath: args.scope,
        durationMs: elapsedMs,
        metadata: { identifier: args.identifier ?? "bare" }
      }, {
        ledgerKind: "lsp-pull-late-answer",
        reason: `late pull answer discarded after ${elapsedMs}ms`
      });
    } catch {
    }
  }, (err) => {
    if (isCancellationError(err))
      return;
    try {
      const elapsedMs = Date.now() - args.requestStartedAt;
      const candidate = err;
      const code = typeof candidate?.code === "number" || typeof candidate?.code === "string" ? candidate.code : void 0;
      emitBounded(
        "lsp_pull_late_rejection",
        // #1774 review: prefix the server, same reason the timeout kind
        // does (#1771). The workspace call site's `subject` is the bare
        // `WORKSPACE_PULL_SCOPE` constant — without the server prefix,
        // two servers' abandoned-workspace-pull rejections would collapse
        // into one ledger subject and hide which server is storming.
        `${args.server}::${args.subject}`,
        {
          type: "phase",
          filePath: args.scope,
          durationMs: elapsedMs,
          metadata: {
            identifier: args.identifier ?? "bare",
            server: args.server,
            ...code !== void 0 && { code }
          }
        },
        {
          ledgerKind: "lsp-pull-late-rejection",
          reason: `late pull rejection ${elapsedMs}ms after timeout${code !== void 0 ? ` (code ${code})` : ""}`
        }
      );
    } catch {
    }
  });
}
var PULL_FAILURE_HISTORY_LIMIT = 10;
function recordPullFailure(state2, method, failure) {
  const candidate = failure;
  const message = typeof candidate.message === "string" ? candidate.message : "";
  const unsupportedMessage = /^(?:method not found|unknown method|unsupported method)(?::|$)/i;
  const refused = candidate.code === -32601 || candidate.code === "-32601" || unsupportedMessage.test(message.trim());
  emitBounded("lsp_pull_failed", `${state2.serverId}::${method}`, {
    type: "phase",
    filePath: state2.root,
    durationMs: 0,
    metadata: {
      server: state2.serverId,
      method,
      refused,
      ...(typeof candidate.code === "number" || typeof candidate.code === "string") && { code: candidate.code },
      message: message || String(failure)
    }
  }, {
    ledgerKind: "lsp-pull-failed",
    reason: `${method} ${refused ? "refused" : "failed"}: ${message || String(failure)}`,
    risingEdgePer: "identity"
  });
  if (refused) {
    if (method === "textDocument/diagnostic") {
      state2.workspaceDiagnosticsSupport = {
        advertised: state2.workspaceDiagnosticsSupport.advertised,
        mode: "push-only",
        workspaceDiagnostics: false,
        diagnosticProviderKind: "refused"
      };
      state2.staticDiagnosticsMode = "push-only";
    }
    return;
  }
  if (method === "textDocument/diagnostic")
    notePullFailed(state2);
  state2.pullFailureHistory.push({
    timestamp: Date.now(),
    method,
    ...typeof candidate.code === "number" || typeof candidate.code === "string" ? { code: candidate.code } : {},
    message: typeof candidate.message === "string" ? candidate.message : String(failure)
  });
  if (state2.pullFailureHistory.length > PULL_FAILURE_HISTORY_LIMIT) {
    state2.pullFailureHistory.splice(0, state2.pullFailureHistory.length - PULL_FAILURE_HISTORY_LIMIT);
  }
}
async function clientRequestWorkspaceDiagnostics(state2, budgetMs) {
  if (!isClientAlive(state2))
    return void 0;
  if (!state2.workspaceDiagnosticsSupport.workspaceDiagnostics)
    return void 0;
  const abortSignal = getAmbientAbortSignal();
  if (abortSignal?.aborted)
    return void 0;
  if (state2.evidence.abandonedPullRequests?.has(WORKSPACE_PULL_SCOPE))
    return void 0;
  const previousResultIds = Array.from(state2.evidence.workspacePullResultCache.values()).map((entry) => ({ uri: entry.uri, value: entry.resultId }));
  if (budgetMs < PULL_MIN_USABLE_BUDGET_MS) {
    emitBounded("lsp_pull_skipped_budget_exhausted", `${state2.serverId}::${WORKSPACE_PULL_SCOPE}`, {
      type: "phase",
      filePath: WORKSPACE_PULL_SCOPE,
      durationMs: 0,
      metadata: {
        identifier: "bare",
        remainingBudgetMs: budgetMs,
        server: state2.serverId
      }
    }, {
      ledgerKind: "lsp-pull-skipped-budget-exhausted",
      reason: `workspace pull skipped on ${state2.serverId}: budget already exhausted (${budgetMs}ms remaining)`
    });
    return void 0;
  }
  const workspacePullDeadlineAt = Date.now() + Math.max(0, budgetMs);
  const workspaceOutcome = await requestPullWithRetrigger({
    state: state2,
    method: "workspace/diagnostic",
    params: { previousResultIds },
    budgetMs,
    deadlineAt: workspacePullDeadlineAt,
    maxRequestTimeoutMs: void 0,
    abortSignal
  });
  if (workspaceOutcome.status === "aborted") {
    trackAbandonedPullRequest(state2, WORKSPACE_PULL_SCOPE, workspaceOutcome.attempt.settlement.wirePromise ?? workspaceOutcome.attempt.requestPromise);
    workspaceOutcome.attempt.abort.abort();
    return void 0;
  }
  if (workspaceOutcome.status === "cancelled") {
    if (workspaceOutcome.exhausted) {
      recordPullFailure(state2, "workspace/diagnostic", workspaceOutcome.error ?? new Error("server cancelled pull"));
    }
    return void 0;
  }
  if (workspaceOutcome.status === "empty")
    return void 0;
  if (workspaceOutcome.status === "failed") {
    const { attempt, error } = workspaceOutcome;
    if (isPullTimeoutError(error, attempt.effectiveTimeoutMs)) {
      trackAbandonedPullRequest(state2, WORKSPACE_PULL_SCOPE, attempt.settlement.wirePromise ?? attempt.requestPromise);
      attempt.abort.abort();
      recordPullTimeoutTelemetry({
        scope: WORKSPACE_PULL_SCOPE,
        identifier: void 0,
        effectiveBudgetMs: attempt.effectiveTimeoutMs,
        hadPreviousResultId: previousResultIds.length > 0,
        elapsedMs: Date.now() - attempt.requestStartedAt,
        server: state2.serverId
      });
      armLateAnswerTelemetry({
        requestPromise: attempt.settlement.wirePromise ?? attempt.requestPromise,
        scope: WORKSPACE_PULL_SCOPE,
        identifier: void 0,
        subject: WORKSPACE_PULL_SCOPE,
        requestStartedAt: attempt.requestStartedAt,
        server: state2.serverId,
        settlement: attempt.settlement
      });
    }
    recordPullFailure(state2, "workspace/diagnostic", error);
    return void 0;
  }
  const report = workspaceOutcome.report;
  if (!Array.isArray(report.items))
    return void 0;
  try {
    const out = [];
    const fallbackPullDeadline = Date.now() + Math.max(1, budgetMs);
    for (const item of report.items) {
      if (!item?.uri)
        continue;
      const filePath = uriToPath(item.uri);
      const normalizedPath = normalizeMapKey(filePath);
      if (item.kind === "unchanged") {
        const prior = state2.evidence.workspacePullResultCache.get(normalizedPath);
        if (!prior) {
          const remainingMs = fallbackPullDeadline - Date.now();
          if (remainingMs <= 0) {
            incrementDegradationCount({
              kind: "lsp-pull-unconfirmed",
              subject: state2.serverId,
              reason: "unchanged report with no workspacePullResultCache basis; the shared fallback-pull deadline was already exhausted by earlier files this sweep"
            });
            continue;
          }
          const outcome = await clientRequestPullDiagnostics(state2, filePath, remainingMs, abortSignal);
          if (outcome.status === "found") {
            out.push({
              filePath,
              diagnostics: [
                ...state2.evidence.documentPullDiagnostics.get(normalizedPath) ?? []
              ],
              contentHash: state2.evidence.diagnosticBindings.get(normalizedPath)?.contentHash
            });
          } else if (outcome.status === "unavailable") {
            incrementDegradationCount({
              kind: "lsp-pull-unconfirmed",
              subject: state2.serverId,
              reason: "unchanged report with no workspacePullResultCache basis, and the per-file fallback pull was unavailable"
            });
          }
          continue;
        }
        if (item.resultId !== void 0) {
          renewWorkspacePullResultId(state2, normalizedPath, prior, item.resultId);
        }
        out.push({
          filePath,
          diagnostics: [...prior.diagnostics],
          contentHash: prior.contentHash
        });
        continue;
      }
      const ingested = ingestLspDiagnostics(state2, filePath, item.items ?? [], item.version);
      const diagnostics = ingested.diagnostics;
      const sent = state2.openDocuments.has(normalizedPath) ? state2.documentContentHashes.get(normalizedPath) : void 0;
      const contentHash = sent !== void 0 && sent.version === item.version ? sent.hash : void 0;
      recordWorkspacePullResult(state2, normalizedPath, item.resultId !== void 0 ? {
        uri: item.uri,
        resultId: item.resultId,
        diagnostics,
        contentHash
      } : void 0);
      recordMissingPositionContent(ingested.missing);
      out.push({ filePath, diagnostics, contentHash });
    }
    return out;
  } catch (err) {
    recordPullFailure(state2, "workspace/diagnostic", err);
    return void 0;
  }
}
function waitForQuiescence(state2, budgetMs, signal) {
  if (state2.serverStatus?.quiescent !== false)
    return Promise.resolve(true);
  if (budgetMs <= 0 || !isClientAlive(state2) || signal?.aborted) {
    return Promise.resolve(false);
  }
  return new Promise((resolve6) => {
    const finish = (ready) => {
      clearTimeout(timer);
      state2.diagnosticEmitter.off(SERVER_STATUS_CHANGED, onChange);
      signal?.removeEventListener("abort", onAbort);
      resolve6(ready);
    };
    const onChange = () => {
      if (!isClientAlive(state2))
        finish(false);
      else if (state2.serverStatus?.quiescent !== false)
        finish(true);
    };
    const onAbort = () => finish(false);
    const timer = setTimeout(() => finish(false), budgetMs);
    state2.diagnosticEmitter.on(SERVER_STATUS_CHANGED, onChange);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
var PULL_UNSETTLED = /* @__PURE__ */ Symbol("pull-unsettled");
var REFRESH_REPULL_SIGNAL = new AbortController().signal;
function pullAnswerIsSettled(state2, sentAt) {
  const now = state2.serverStatus;
  return sentAt?.revision === now?.revision && now?.quiescent !== false && now?.failed !== true;
}
var MAX_ACTIVE_PROGRESS_TOKENS = 32;
function hasActiveProgress(state2) {
  if (!getStrategy(state2.serverId, state2.launchVariant).workDoneProgress)
    return false;
  return (state2.activeProgressTokens?.size ?? 0) > 0;
}
function hasPendingPublication(state2, normalizedPath) {
  if (!getStrategy(state2.serverId, state2.launchVariant).workDoneProgress)
    return false;
  return state2.evidence.pendingDiagnostics.has(normalizedPath);
}
function waitForStoredFindings(state2, normalizedPath, deadlineAt) {
  const holdsFinding = () => getMergedDiagnosticsForPath(state2, normalizedPath).length > 0;
  if (holdsFinding() || deadlineAt - Date.now() <= 0)
    return Promise.resolve();
  return new Promise((resolve6) => {
    let timer;
    const finish = () => {
      clearTimeout(timer);
      state2.diagnosticEmitter.off("diagnostics", onStored);
      resolve6();
    };
    const onStored = (storedPath) => {
      if (normalizeMapKey(storedPath) === normalizedPath && holdsFinding())
        finish();
    };
    const arm = () => {
      timer = setTimeout(() => {
        if (deadlineAt - Date.now() > 0)
          arm();
        else
          finish();
      }, deadlineAt - Date.now());
      timer.unref?.();
    };
    arm();
    state2.diagnosticEmitter.on("diagnostics", onStored);
  });
}
function writeProgressReadiness(state2, quiescent) {
  const previous = state2.serverStatus;
  if (previous?.quiescent === quiescent && previous.failed === false)
    return;
  state2.serverStatus = {
    quiescent,
    failed: false,
    revision: (previous?.revision ?? 0) + 1
  };
  state2.diagnosticEmitter.emit(SERVER_STATUS_CHANGED);
}
function noteProgress(state2, params) {
  const token = params?.token;
  if (typeof token !== "string" && typeof token !== "number")
    return;
  const key = String(token);
  const kind = params?.value?.kind;
  if (kind === "begin") {
    const tokens = state2.activeProgressTokens ??= new BoundedSet(MAX_ACTIVE_PROGRESS_TOKENS);
    tokens.delete(key);
    if (tokens.add(key).length > 0)
      state2.progressTokensOverflowed = true;
    if (answerRulesOf(state2).progressAnnouncesLoading) {
      writeProgressReadiness(state2, false);
    }
  } else if (kind === "end") {
    state2.activeProgressTokens?.delete(key);
    if (answerRulesOf(state2).progressAnnouncesLoading && !state2.progressTokensOverflowed && (state2.activeProgressTokens?.size ?? 0) === 0) {
      writeProgressReadiness(state2, true);
    }
  }
}
function readinessBlockOf(state2) {
  if (!isClientAlive(state2))
    return void 0;
  const announced = state2.serverStatus;
  if (announced?.quiescent === false)
    return { reason: "server-loading" };
  if (announced?.failed) {
    return {
      reason: "server-load-failed",
      ...announced.message !== void 0 && { detail: announced.message }
    };
  }
  return void 0;
}
function reportCarriesNothing(report) {
  return (report.items?.length ?? 0) === 0;
}
async function pullDiagnosticsWhenReady(state2, filePath, budgetMs, deadlineAt, readinessSignal) {
  let requestBudgetMs = budgetMs;
  let waitedForReadiness = false;
  for (; ; ) {
    if (state2.serverStatus?.quiescent === false) {
      waitedForReadiness = true;
      noteReadinessGate(state2);
      const ready = await waitForQuiescence(state2, deadlineAt - Date.now(), readinessSignal);
      if (!ready)
        return PULL_UNSETTLED;
      requestBudgetMs = deadlineAt - Date.now();
    }
    const sentAt = state2.serverStatus;
    const outcome = await clientRequestPullDiagnostics(state2, filePath, requestBudgetMs, readinessSignal);
    if (outcome.status === "found")
      return outcome;
    const settled = pullAnswerIsSettled(state2, sentAt);
    if (!settled)
      waitedForReadiness = true;
    const retryAfterBeat = settled && waitedForReadiness && outcome.status === "unavailable" && isClientAlive(state2);
    if (settled && !retryAfterBeat)
      return outcome;
    if (readinessSignal?.aborted)
      return PULL_UNSETTLED;
    if (state2.serverStatus?.failed && state2.serverStatus.quiescent !== false) {
      noteReadinessGate(state2);
      return PULL_UNSETTLED;
    }
    const remainingMs = deadlineAt - Date.now();
    if (remainingMs <= 0)
      return PULL_UNSETTLED;
    if (retryAfterBeat) {
      await new Promise((resolve6) => setTimeout(resolve6, Math.min(PULL_DIAGNOSTICS_RETRY_INTERVAL_MS, remainingMs)));
    }
    requestBudgetMs = deadlineAt - Date.now();
  }
}
function noteReadinessGate(state2) {
  const announced = state2.serverStatus;
  const loadFailed = announced?.failed === true && announced.quiescent !== false;
  emitBounded(
    "lsp_server_loading_gated",
    // A failed load is its own rising edge: a server that failed after it
    // finished loading still gets its record.
    loadFailed ? `${state2.serverId}:load-failed` : state2.serverId,
    {
      filePath: state2.root,
      durationMs: 0,
      metadata: {
        serverId: state2.serverId,
        quiescent: announced?.quiescent,
        revision: announced?.revision,
        ...loadFailed && {
          loadFailed: true,
          ...announced?.message !== void 0 && {
            message: announced.message
          }
        }
      }
    },
    {
      ledgerKind: "lsp-server-loading-gated",
      reason: loadFailed ? `${state2.serverId}: workspace failed to load${announced?.message ? ` (${announced.message})` : ""}` : `${state2.serverId}: pull held to the server's announced readiness`,
      risingEdgePer: "identity"
    }
  );
}
async function clientWaitForDiagnostics(state2, filePath, timeoutMs, options = {}) {
  const normalizedPath = normalizeMapKey(filePath);
  const callerSignal = "abortSignal" in options ? options.abortSignal : getAmbientAbortSignal();
  const enterAgain = (deadlineAt2) => clientWaitForDiagnostics(state2, filePath, Math.max(0, deadlineAt2 - Date.now()), { ...options, abortSignal: callerSignal, pushDeadlineAt: deadlineAt2 });
  const minVersion = options.minVersion;
  const pullSettleSource = options.pullSettleSource ?? "pull";
  const pullBaseline = minVersion ?? state2.evidence.diagnosticsVersion;
  const fresh = (answer) => (state2.evidence.pullAnswerVersions?.get(answer) ?? 0) > pullBaseline;
  const freshPullAnswer = () => {
    const union = state2.evidence.documentPullDiagnostics.get(normalizedPath);
    if (!union)
      return void 0;
    if (union.length === 0)
      return fresh(union) && allPullSourcesCurrent(state2, normalizedPath) ? union : void 0;
    for (const slice of state2.evidence.documentPullDiagnosticsBySource?.get(normalizedPath)?.values() ?? []) {
      if (slice.length > 0 && fresh(slice))
        return slice;
    }
    return void 0;
  };
  const versionsMatch = () => {
    const reading = readStoredAnswer(state2, normalizedPath, { minVersion });
    return reading.kind === "clean" || reading.kind === "finding" && (reading.pushBinding === "current" || (freshPullAnswer()?.length ?? 0) > 0);
  };
  const laterReceiptPending = () => state2.evidence.pendingDiagnostics.has(normalizedPath);
  const settlePull = (startedAt) => {
    logTypeScriptPullSettle(state2, normalizedPath, Date.now() - startedAt, pullSettleSource);
    return "answered";
  };
  let deferredPull;
  if (state2.workspaceDiagnosticsSupport.mode === "pull") {
    const pullSettleStartedAt = Date.now();
    const pullDeadlineAt = pullSettleStartedAt + timeoutMs;
    const unansweredPullOutcome = () => !isClientAlive(state2) ? "client-died" : callerSignal?.aborted ? "aborted" : options.cancelSignal?.aborted ? "cancelled" : "deadline-expired";
    const firstPull = await pullDiagnosticsWhenReady(state2, filePath, timeoutMs, pullDeadlineAt, combineAbortSignals(callerSignal, options.cancelSignal));
    if (firstPull === PULL_UNSETTLED)
      return unansweredPullOutcome();
    let outcome = firstPull;
    if (outcome.status === "found")
      return settlePull(pullSettleStartedAt);
    let cleanGeneration = outcome.status === "clean" ? pullGenerationFor(state2, normalizedPath) : void 0;
    const heldUnder = state2.serverStatus?.revision;
    const strategy = getStrategy(state2.serverId, state2.launchVariant);
    const rowRetryBudgetMs = strategy.pullRetryBudgetMs > 0 ? Math.min(timeoutMs, strategy.pullRetryBudgetMs) : 0;
    const startedAt = Date.now();
    const holdBudgetMs = strategy.pullRetryBudgetMs > 0 && !state2.firstEmptyAnswerHeld ? Math.min(timeoutMs, Math.max(strategy.pullRetryBudgetMs, FIRST_EMPTY_ANSWER_HOLD_MS)) : rowRetryBudgetMs;
    const retryBudgetMs = Math.min(holdBudgetMs, Math.max(0, pullDeadlineAt - startedAt));
    let retrySent = false;
    while (outcome.status !== "found" && // #6014: a refused pull made the server push-only
    // (`recordPullFailure`): no re-pull, the push wait below takes its
    // publishes.
    state2.workspaceDiagnosticsSupport.mode === "pull" && Date.now() - startedAt < retryBudgetMs && !callerSignal?.aborted) {
      state2.firstEmptyAnswerHeld = true;
      const remainingMs = retryBudgetMs - (Date.now() - startedAt);
      const sleepMs = strategy.expectSemanticSecondPush ? Math.min(PULL_DIAGNOSTICS_RETRY_INTERVAL_MS, Math.max(1, remainingMs / 2)) : Math.min(PULL_DIAGNOSTICS_RETRY_INTERVAL_MS, remainingMs);
      await new Promise((resolve6) => setTimeout(resolve6, sleepMs));
      const retryRemainingMs = retryBudgetMs - (Date.now() - startedAt);
      if (retryRemainingMs < PULL_MIN_USABLE_BUDGET_MS)
        continue;
      if (retrySent || outcome.status !== "clean" || !strategy.expectSemanticSecondPush)
        continue;
      retrySent = true;
      const retryOutcome = await pullDiagnosticsWhenReady(state2, filePath, retryRemainingMs, pullDeadlineAt, combineAbortSignals(callerSignal, options.cancelSignal));
      outcome = retryOutcome === PULL_UNSETTLED ? { status: "unavailable" } : retryOutcome;
      if (outcome.status === "clean")
        cleanGeneration = pullGenerationFor(state2, normalizedPath);
    }
    const sawClean = cleanGeneration === pullGenerationFor(state2, normalizedPath) && (state2.evidence.documentPullDiagnosticsBySource?.has(normalizedPath) ? allPullSourcesCurrent(state2, normalizedPath) : state2.evidence.documentPullDiagnostics.has(normalizedPath) && pullDiagnosticSources(state2).length === 1);
    if (!emptyAnswerStands(state2, heldUnder) && !readingAnswers(readStoredAnswer(state2, normalizedPath))) {
      noteReadinessGate(state2);
      return enterAgain(pullDeadlineAt);
    }
    if (outcome.status === "found" || sawClean)
      return settlePull(pullSettleStartedAt);
    if (callerSignal?.aborted)
      return unansweredPullOutcome();
    const pending2 = laterReceiptPending();
    if (options.pullOnly || pending2) {
      const replacement = freshPullAnswer();
      if (pending2 && replacement?.length === 0) {
        deferredPull = {
          startedAt: pullSettleStartedAt,
          deadlineAt: pullDeadlineAt
        };
      } else if (options.pullOnly) {
        return replacement ? settlePull(pullSettleStartedAt) : unansweredPullOutcome();
      }
    }
  }
  const readyAtArm = deferredPull !== void 0 || versionsMatch() && (getMergedDiagnosticsForPath(state2, normalizedPath).length > 0 || minVersion !== void 0 && state2.evidence.diagnosticDocVersions?.has(normalizedPath) === true || freshPullAnswer() !== void 0);
  if (readyAtArm && !laterReceiptPending())
    return "answered";
  const answerStored = () => {
    if (deferredPull && options.pullOnly)
      return freshPullAnswer() !== void 0;
    return versionsMatch() && (state2.evidence.pushDiagnostics.has(normalizedPath) || !!state2.evidence.documentPullDiagnostics.get(normalizedPath)?.length || freshPullAnswer() !== void 0);
  };
  const answerCanSettle = () => {
    if (laterReceiptPending() && (deferredPull || freshPullAnswer()?.length === 0))
      return false;
    return answerStored();
  };
  const deadlineAt = deferredPull?.deadlineAt ?? options.pushDeadlineAt;
  const pushBudgetMs = deadlineAt === void 0 ? timeoutMs : Math.max(0, deadlineAt - Date.now());
  const pushDeadlineAt = Date.now() + pushBudgetMs;
  const settled = await new Promise((resolve6) => {
    if (!isClientAlive(state2)) {
      resolve6("client-died");
      return;
    }
    let debounceTimer;
    let settleDeferred = readyAtArm;
    const cancelSignal = combineAbortSignals(options.cancelSignal, callerSignal);
    const finish = (outcome = "answered") => {
      if (readinessBlockOf(state2)?.reason === "server-load-failed")
        noteReadinessGate(state2);
      if (debounceTimer)
        clearTimeout(debounceTimer);
      state2.diagnosticEmitter.off("diagnostics", onDiagnostics);
      state2.diagnosticEmitter.off(PENDING_RECEIPT_DROPPED, onReceiptDropped);
      state2.diagnosticEmitter.off(PULL_REGISTERED, onPullRegistered);
      state2.diagnosticEmitter.off(SERVER_STATUS_CHANGED, finishAfterFailedLoad);
      clearTimeout(timeout);
      cancelSignal?.removeEventListener("abort", onAborted);
      state2.pendingPushWaits.delete(shutdownCancel);
      resolve6(outcome);
    };
    const onAborted = () => {
      finish(callerSignal?.aborted === true ? "aborted" : "cancelled");
    };
    const shutdownCancel = () => {
      finish("client-died");
    };
    state2.pendingPushWaits.add(shutdownCancel);
    const finishAfterFailedLoad = () => {
      if (deferredPull && readinessBlockOf(state2)?.reason === "server-load-failed" && !answerStored() && (options.pullOnly || !state2.evidence.pendingDiagnostics.get(normalizedPath)?.hasEligibleFinding()))
        finish("deadline-expired");
    };
    const onDiagnostics = (fp) => {
      if (normalizeMapKey(fp) !== normalizedPath)
        return;
      if (!versionsMatch())
        return;
      if (debounceTimer)
        clearTimeout(debounceTimer);
      const strategy = getStrategy(state2.serverId, state2.launchVariant);
      const hit = state2.evidence.pushDiagnosticTimestamps.get(normalizedPath);
      const timeSincePush = hit ? Date.now() - hit : Infinity;
      const remaining = Math.max(0, strategy.debounceMs - timeSincePush);
      debounceTimer = setTimeout(() => {
        debounceTimer = void 0;
        if (laterReceiptPending()) {
          settleDeferred = true;
          return;
        }
        if (answerCanSettle())
          finish();
        else
          finishAfterFailedLoad();
      }, remaining);
    };
    const onReceiptDropped = (fp) => {
      if (normalizeMapKey(fp) !== normalizedPath)
        return;
      if (settleDeferred && answerCanSettle())
        finish();
      else
        finishAfterFailedLoad();
    };
    const onPullRegistered = () => finish(PULL_REGISTERED);
    if (deferredPull)
      state2.diagnosticEmitter.on(SERVER_STATUS_CHANGED, finishAfterFailedLoad);
    state2.diagnosticEmitter.on("diagnostics", onDiagnostics);
    state2.diagnosticEmitter.on(PENDING_RECEIPT_DROPPED, onReceiptDropped);
    state2.diagnosticEmitter.on(PULL_REGISTERED, onPullRegistered);
    const timeout = setTimeout(() => {
      const answered = answerCanSettle();
      const unanswered = answered ? void 0 : readStoredAnswer(state2, normalizedPath);
      const refused = unanswered?.kind === "unconfirmed" && state2.evidence.pushDiagnostics.has(normalizedPath) && !laterReceiptPending() ? emptyPushRefusedAtBudget(unanswered) : void 0;
      if (refused)
        recordDegradationOnce({
          ...refused,
          subject: state2.serverId,
          metadata: { filePath: normalizedPath }
        });
      finish(answered ? "answered" : "deadline-expired");
    }, pushBudgetMs);
    if (cancelSignal) {
      if (cancelSignal.aborted)
        onAborted();
      else
        cancelSignal.addEventListener("abort", onAborted, { once: true });
    }
  });
  if (deferredPull && options.pullOnly && settled === "answered")
    return settlePull(deferredPull.startedAt);
  return settled === PULL_REGISTERED ? enterAgain(pushDeadlineAt) : settled;
}
function emptyPushRefusedAtBudget(reading) {
  if (reading.rule === "DOCUMENT_ANALYZED")
    return {
      kind: "lsp-empty-publish-not-analyzed",
      reason: "the server published an empty set and never said it analyzed the file, so the check reads unconfirmed"
    };
  if (reading.rule === "PUBLISH_VERSION" && reading.reason === "unattributed")
    return {
      kind: "lsp-empty-publish-unattributed",
      reason: "the server published an empty set with no version while an earlier send of other bytes was still owed, and no later answer came, so the check reads unconfirmed"
    };
  return void 0;
}
function documentUri(state2, filePath, normalizedPath = normalizeMapKey(filePath)) {
  const open = state2.openDocumentUris?.get(normalizedPath);
  if (open !== void 0)
    return open;
  if (relativeInside(state2.root, filePath) !== void 0)
    return pathToUri(filePath);
  const underRoot = join4(realpathOrResolve(dirname3(filePath)), basename2(filePath));
  return pathToUri(relativeInside(state2.root, underRoot) !== void 0 ? underRoot : filePath);
}
function handleNotifyExternalChange(state2, filePath, type) {
  if (!isClientAlive(state2))
    return;
  const normalizedPath = normalizeMapKey(filePath);
  const uri = documentUri(state2, filePath, normalizedPath);
  enqueueWatchedChange(state2, normalizedPath, uri, type);
}
function enqueueWatchedChange(state2, normalizedPath, uri, type, onDisk = true, birthMs) {
  if (type === FILE_CREATED && onDisk) {
    const id = (state2.nextCreationId ?? 0) + 1;
    state2.nextCreationId = id;
    state2.createdAnnounced?.set(normalizedPath, id);
    state2.unrefreshedCreations?.set(normalizedPath, {
      id,
      birthMs: birthMs ?? Date.now(),
      attempts: 0
    });
  } else if (type === FILE_DELETED) {
    state2.createdAnnounced?.delete(normalizedPath);
    state2.unrefreshedCreations?.delete(normalizedPath);
    state2.reportedMissingModules?.delete(normalizedPath);
  }
  if (type === FILE_CREATED && !state2.openDocuments.has(normalizedPath) && getStrategy(state2.serverId, state2.launchVariant).skipUnopenedCreatedWatch) {
    noteWorkspaceFileCreated(state2.serverId, state2.root, [uriToPath(uri)]);
    refreshProjectForCreations(state2);
    return;
  }
  state2.watchQueue.enqueue(uri, type);
}
function trackMissingModules(state2, normalizedPath, diagnostics) {
  const { names, dropped } = missingModuleNames(diagnostics);
  if (dropped > 0) {
    recordDegradationOnce({
      kind: "lsp-missing-module-names-capped",
      subject: state2.serverId,
      reason: `dropped ${dropped} module names past the cap of ${MISSING_MODULE_NAMES_MAX} names or ${MISSING_MODULE_NAMES_CHARS_MAX} characters on one path; a creation of a dropped name does not reload the project`
    });
  }
  if (names.length === 0) {
    state2.reportedMissingModules?.delete(normalizedPath);
    return;
  }
  state2.reportedMissingModules?.set(normalizedPath, names);
  refreshProjectForCreations(state2);
}
var PROJECT_REFRESH_RECORD_MAX_FILES = 20;
var PROJECT_REFRESH_MAX_ATTEMPTS = 2;
function takeAndSendProjectRefresh(state2, pending2, files) {
  const taken = [];
  for (const file of files) {
    const entry = pending2.get(file);
    if (!entry)
      continue;
    pending2.delete(file);
    taken.push({
      file,
      id: entry.id,
      birthMs: entry.birthMs,
      attempts: entry.attempts + 1
    });
  }
  if (taken.length === 0)
    return;
  void sendProjectRefresh(state2, taken);
}
function refreshProjectForCreations(state2) {
  const pending2 = state2.unrefreshedCreations;
  const reported = state2.reportedMissingModules;
  if (!pending2?.size || !reported?.size)
    return;
  if (!state2.advertisedCommands.has(TSSERVER_REQUEST_COMMAND))
    return;
  const files = creationsReportedMissing(pending2.keys(), reported.values());
  if (files.length === 0)
    return;
  takeAndSendProjectRefresh(state2, pending2, files);
}
function mayRefreshForFirstOpen(state2) {
  return Boolean(state2.unrefreshedCreations?.size) && state2.advertisedCommands.has(TSSERVER_REQUEST_COMMAND);
}
function refreshProjectForFirstOpen(state2, normalizedPath, content, importerMtimeMs) {
  const pending2 = state2.unrefreshedCreations;
  if (!pending2)
    return;
  const predated = [];
  for (const [file, entry] of pending2) {
    if (file === normalizedPath)
      continue;
    const { verdict } = freshnessFromMtime({
      mtimeMs: importerMtimeMs,
      referenceMs: entry.birthMs,
      // Both come from one filesystem (or the announcement clock, which the
      // coarse mtime never leads): no skew to forgive, and the default
      // 50 ms would read an importer written in the same batch as the
      // module as one that predates it.
      toleranceMs: 0
    });
    if (verdict === "fresh")
      predated.push(file);
  }
  const imported = importedModuleNames(content, normalizedPath);
  if (!imported)
    return;
  const files = creationsReportedMissing(predated, [imported]);
  if (files.length === 0)
    return;
  takeAndSendProjectRefresh(state2, pending2, files);
}
async function sendProjectRefresh(state2, taken) {
  const files = taken.map((entry) => entry.file);
  const startedAt = Date.now();
  let ok = false;
  let failure;
  try {
    const response = await safeSendRequest(state2.connection, "workspace/executeCommand", {
      command: TSSERVER_REQUEST_COMMAND,
      arguments: ["reloadProjects", {}]
    }, void 0, void 0, { timeoutMs: EXECUTE_COMMAND_TIMEOUT_MS, cancel: true });
    ok = response?.success === true;
  } catch (cause) {
    failure = String(cause);
  }
  if (ok) {
    noteWorkspaceFileCreated(state2.serverId, state2.root, files);
  } else if (isClientAlive(state2)) {
    const pending2 = state2.unrefreshedCreations;
    for (const { file, id, birthMs, attempts } of taken) {
      if (state2.createdAnnounced && state2.createdAnnounced.get(file) !== id) {
        continue;
      }
      if (attempts < PROJECT_REFRESH_MAX_ATTEMPTS) {
        pending2?.set(file, { id, birthMs, attempts });
      } else {
        recordDegradationOnce({
          kind: "lsp-project-refresh-retries-exhausted",
          subject: file,
          reason: `project reload failed ${attempts} times on ${state2.serverId}; creation retry budget spent${failure ? ` (${failure})` : ""}`
        });
      }
    }
  }
  logLatency({
    type: "phase",
    phase: "lsp_project_refresh",
    filePath: state2.root,
    durationMs: Date.now() - startedAt,
    metadata: {
      serverId: state2.serverId,
      ok,
      fileCount: files.length,
      files: files.slice(0, PROJECT_REFRESH_RECORD_MAX_FILES),
      ...failure !== void 0 && { failure }
    }
  });
}
function watchedTypeForExisting(state2, normalizedPath, info) {
  const birth = pathBirthtimeMs(info, normalizedPath);
  if (birth === void 0)
    return FILE_CHANGED;
  if (watchedTypeForOpen(birth, state2.startedAtMs) !== FILE_CREATED) {
    return FILE_CHANGED;
  }
  return state2.createdAnnounced?.has(normalizedPath) ? FILE_CHANGED : FILE_CREATED;
}
async function handleAnnounceCreated(state2, entries) {
  if (!isClientAlive(state2))
    return;
  const didCreateUris = [];
  for (const { filePath, stat: info } of entries) {
    const normalizedPath = normalizeMapKey(filePath);
    if (watchedTypeForExisting(state2, normalizedPath, info) !== FILE_CREATED) {
      continue;
    }
    const uri = documentUri(state2, filePath, normalizedPath);
    enqueueWatchedChange(state2, normalizedPath, uri, FILE_CREATED, true, pathBirthtimeMs(info, normalizedPath));
    if (await fileOperationFiltersMatch(state2.fileOperationFilters?.didCreate, uri, uri, filePath, filePath)) {
      didCreateUris.push(uri);
    }
  }
  if (didCreateUris.length > 0 && isClientAlive(state2)) {
    await safeSendNotification(state2.connection, "workspace/didCreateFiles", {
      files: didCreateUris.map((uri) => ({ uri }))
    });
  }
  state2.watchQueue.flushIfCreated();
}
async function sendDidSave(state2, normalizedPath, uri, content, onlyIfOwed = false) {
  const save = state2.saveOptions;
  if (!save || !isClientAlive(state2))
    return false;
  const covered = state2.documentContentHashes.get(normalizedPath);
  if (onlyIfOwed && covered && covered.savedHash === covered.hash)
    return true;
  if (covered?.changeUnanswered === true) {
    covered.heldSave = { uri, content: content ?? covered.heldSave?.content };
    return true;
  }
  const text = content ?? covered?.heldSave?.content;
  if (covered)
    covered.heldSave = void 0;
  if (getStrategy(state2.serverId, state2.launchVariant).rescansOnSave)
    expectSaveRescan(state2, normalizedPath);
  const limit = save.includeText && text !== void 0 ? exceedsLspSyncLimits(text) : { tooLarge: false, reason: "" };
  if (limit.tooLarge) {
    recordDegradationOnce({
      kind: "lsp-did-save-text-omitted",
      subject: state2.serverId,
      reason: limit.reason
    });
  }
  let sent = false;
  try {
    sent = await safeSendNotification(state2.connection, "textDocument/didSave", {
      textDocument: { uri },
      ...save.includeText && text !== void 0 && !limit.tooLarge ? { text } : {}
    });
  } catch {
  }
  if (!sent) {
    giveBackSaveRescan(state2, normalizedPath);
    recordDidSaveSendFailed(state2, normalizedPath);
  } else if (covered) {
    covered.savedHash = covered.hash;
  }
  return sent;
}
function releaseHeldSave(state2, normalizedPath, docVersion) {
  const latest = state2.documentContentHashes.get(normalizedPath);
  if (latest === void 0 || docVersion !== latest.version)
    return;
  latest.changeUnanswered = false;
  if (latest.heldSave === void 0)
    return;
  void enqueueDocumentNotify(state2, normalizedPath, async () => {
    const now = state2.documentContentHashes.get(normalizedPath);
    if (now?.heldSave === void 0)
      return false;
    return sendDidSave(state2, normalizedPath, now.heldSave.uri);
  }, false, void 0, false, true);
}
async function sendDidSaveForHeldDocument(state2, normalizedPath, onlyIfOwed = false) {
  if (!state2.saveOptions || !isClientAlive(state2))
    return false;
  if (!state2.openDocuments.has(normalizedPath))
    return false;
  const uri = state2.openDocumentUris?.get(normalizedPath);
  if (uri === void 0)
    return false;
  return sendDidSave(state2, normalizedPath, uri, void 0, onlyIfOwed);
}
function recordDidSaveSendFailed(state2, normalizedPath) {
  recordDegradationOnce({
    kind: "lsp-did-save-send-failed",
    subject: state2.serverId,
    reason: "textDocument/didSave did not leave the process",
    metadata: { filePath: normalizedPath }
  });
}
async function sendDocumentChange(state2, normalizedPath, uri, documentVersion, content, coalescedCount, saved, contentHash) {
  const changeSent = await sendFenced(state2, normalizedPath, uri, "textDocument/didChange", {
    textDocument: { uri, version: documentVersion },
    contentChanges: buildContentChanges(state2, normalizedPath, content)
  });
  if (changeSent) {
    recordSentContent(state2, normalizedPath, documentVersion, content, coalescedCount, contentHash);
    const sent = state2.documentContentHashes.get(normalizedPath);
    if (sent?.version === documentVersion && getStrategy(state2.serverId, state2.launchVariant).didSaveOvertakesChange)
      sent.changeUnanswered = true;
  }
  if (saved && changeSent)
    await sendDidSave(state2, normalizedPath, uri, content);
  return changeSent;
}
async function handleNotifyOpenOnce(state2, filePath, content, languageId, preserveDiagnostics = false, silent = false, coalescedCount = 0, saved = false, contentHash) {
  if (!isClientAlive(state2))
    return false;
  const normalizedPath = normalizeMapKey(filePath);
  const uri = documentUri(state2, filePath, normalizedPath);
  if (state2.openDocuments.has(normalizedPath) || state2.pendingOpens.has(normalizedPath)) {
    const version = (state2.documentVersions.get(normalizedPath) ?? 0) + 1;
    state2.documentVersions.set(normalizedPath, version);
    noteDocumentSent(state2, normalizedPath);
    if (!preserveDiagnostics) {
      clearDiagnosticsForPath(state2, normalizedPath);
    }
    if (getStrategy(state2.serverId, state2.launchVariant).reopenOnResync) {
      await safeSendNotification(state2.connection, "textDocument/didClose", {
        textDocument: { uri }
      });
      state2.openDocuments.delete(normalizedPath);
      state2.openDocumentUris?.delete(normalizedPath);
      state2.documentVersions.set(normalizedPath, version);
      state2.documentOpenedAt.set(normalizedPath, Date.now());
      state2.diagnosticPublicationCounts.set(normalizedPath, 0);
      if (!isClientAlive(state2))
        return false;
      const reopenSent = await safeSendNotification(state2.connection, "textDocument/didOpen", { textDocument: { uri, languageId, version, text: content } });
      if (reopenSent)
        recordSentContent(state2, normalizedPath, version, content, coalescedCount, contentHash);
      state2.openDocuments.add(normalizedPath);
      state2.openDocumentUris?.set(normalizedPath, uri);
      if (saved && reopenSent)
        await sendDidSave(state2, normalizedPath, uri, content);
      return reopenSent;
    }
    return sendDocumentChange(state2, normalizedPath, uri, version, content, coalescedCount, saved, contentHash);
  }
  if (await closedAndGone(state2, filePath, normalizedPath))
    return false;
  state2.pendingOpens.add(normalizedPath);
  state2.documentVersions.set(normalizedPath, 0);
  state2.documentOpenedAt.set(normalizedPath, Date.now());
  state2.diagnosticPublicationCounts.set(normalizedPath, 0);
  clearDiagnosticsForPath(state2, normalizedPath);
  resetPublicationCountOnFirstOpen(state2, normalizedPath);
  let info;
  if (!silent || mayRefreshForFirstOpen(state2)) {
    try {
      info = await stat(filePath);
    } catch {
    }
  }
  if (!silent) {
    const onDisk = info !== void 0;
    const watchedType = info ? watchedTypeForExisting(state2, normalizedPath, info) : FILE_CREATED;
    if (info && watchedType === FILE_CREATED && await fileOperationFiltersMatch(state2.fileOperationFilters?.didCreate, uri, uri, filePath, filePath)) {
      await safeSendNotification(state2.connection, "workspace/didCreateFiles", {
        files: [{ uri }]
      });
    }
    enqueueWatchedChange(state2, normalizedPath, uri, watchedType, onDisk, info ? pathBirthtimeMs(info, normalizedPath) : void 0);
    if (state2.holdsOwnNoticeEcho)
      noteOwnNoticeQueued(state2, normalizedPath, uri, 0);
  }
  if (!isClientAlive(state2))
    return false;
  if (info && mayRefreshForFirstOpen(state2)) {
    refreshProjectForFirstOpen(state2, normalizedPath, content, info.mtimeMs);
  }
  const openSent = await sendFenced(state2, normalizedPath, uri, "textDocument/didOpen", { textDocument: { uri, languageId, version: 0, text: content } });
  if (openSent)
    recordSentContent(state2, normalizedPath, 0, content, coalescedCount, contentHash);
  state2.pendingOpens.delete(normalizedPath);
  state2.openDocuments.add(normalizedPath);
  state2.closedDocuments?.delete(normalizedPath);
  state2.openDocumentUris?.set(normalizedPath, uri);
  enforceOpenDocumentCap(state2);
  if (saved && openSent)
    await sendDidSave(state2, normalizedPath, uri, content);
  void probeTsserverProjectIdentity({
    serverId: state2.serverId,
    launchVariant: state2.launchVariant,
    clientRoot: state2.root,
    file: filePath,
    normalizedFile: normalizedPath,
    probedFiles: state2.projectIdentityProbedFiles ?? (state2.projectIdentityProbedFiles = /* @__PURE__ */ new Set()),
    commandChannel: {
      executeCommand: (command, args) => runReadOnlyServerCommand(state2, command, args)
    }
  });
  return openSent;
}
function enqueueDocumentNotify(state2, normalizedPath, run, saved = false, readStamp, close = false, saveOnly = false, onlyIfOwed = false) {
  let queue = state2.notifyChangeQueues.get(normalizedPath);
  if (!queue) {
    queue = { running: false, active: void 0 };
    state2.notifyChangeQueues.set(normalizedPath, queue);
  }
  return new Promise((resolve6, reject) => {
    if (queue.closing && !close) {
      resolve6(false);
      return;
    }
    const previous = queue?.pending;
    const waiters = previous?.waiters ?? [];
    if (close) {
      for (const waiter of waiters)
        waiter.stale = true;
      queue.closing = true;
    }
    const lastSent = state2.sentReadStamps.get(normalizedPath);
    const before = (a, b) => a !== void 0 && b !== void 0 && a < b;
    const stale = previous !== void 0 && (saveOnly || before(readStamp, previous.readStamp) || before(readStamp, lastSent));
    const heldStamp = before(previous?.readStamp, lastSent) ? void 0 : previous?.readStamp;
    waiters.push({ resolve: resolve6, reject, stale });
    queue.pending = {
      run: stale ? previous.run : run,
      saveOnly: stale ? previous.saveOnly : saveOnly,
      waiters,
      // A save-only entry coalesces no content send.
      coalescedCount: (previous?.coalescedCount ?? 0) + (previous && !saveOnly ? 1 : 0),
      saved: saved || previous?.saved === true,
      // An explicit save in either entry keeps its notification request.
      onlyIfOwed: onlyIfOwed && (previous === void 0 || previous.onlyIfOwed === true),
      // An unstamped replacement cannot say how old its bytes are; keeping the
      // pending stamp keeps an older read arriving next out (#3481 round 1).
      // A close carries no content, so it never inherits a stamp: the
      // runner's stale-read drop must not drop the didClose (#3477).
      readStamp: close ? void 0 : stale ? previous.readStamp : readStamp ?? heldStamp
    };
    if (queue.running)
      return;
    queue.running = true;
    void Promise.resolve().then(async () => {
      try {
        for (; ; ) {
          const next = queue.pending;
          if (!next)
            break;
          queue.pending = void 0;
          queue.active = next;
          const lastSent2 = state2.sentReadStamps.get(normalizedPath);
          if (next.readStamp !== void 0 && lastSent2 !== void 0 && next.readStamp < lastSent2) {
            if (next.saved)
              await sendDidSaveForHeldDocument(state2, normalizedPath);
            for (const waiter of next.waiters)
              waiter.resolve(false);
            continue;
          }
          if (next.readStamp !== void 0)
            state2.sentReadStamps.set(normalizedPath, next.readStamp);
          try {
            const sent = await next.run(next.coalescedCount, next.saved, next.onlyIfOwed);
            for (const waiter of next.waiters)
              waiter.resolve(sent !== false && !waiter.stale);
          } catch (error) {
            for (const waiter of next.waiters)
              waiter.reject(error);
          }
        }
      } finally {
        queue.active = void 0;
        queue.running = false;
        if (!queue.pending && state2.notifyChangeQueues.get(normalizedPath) === queue) {
          state2.notifyChangeQueues.delete(normalizedPath);
        }
      }
    });
  });
}
function cancelDocumentNotifyQueues(state2) {
  for (const queue of state2.notifyChangeQueues.values()) {
    for (const waiter of queue.pending?.waiters ?? [])
      waiter.resolve(false);
    queue.pending = void 0;
  }
  state2.notifyChangeQueues.clear();
}
function handleNotifySave(state2, filePath, onlyIfOwed = false) {
  const normalizedPath = normalizeMapKey(filePath);
  return enqueueDocumentNotify(state2, normalizedPath, (_count, _saved, debtOnly) => sendDidSaveForHeldDocument(state2, normalizedPath, debtOnly), true, void 0, false, true, onlyIfOwed);
}
function toWireDocument(state2, content, contentHash) {
  if (state2.serverId !== "powershell" || content.charCodeAt(0) !== 65279) {
    return { text: content, contentHash };
  }
  return {
    text: ` ${content.slice(1)}`,
    contentHash: contentHash ?? hashDiagnosticContent(content)
  };
}
function handleNotifyOpen(state2, filePath, content, languageId, preserveDiagnostics = false, silent = false, saved = false, readStamp, contentHash) {
  const normalizedPath = normalizeMapKey(filePath);
  const wire = toWireDocument(state2, content, contentHash);
  return enqueueDocumentNotify(state2, normalizedPath, (coalescedCount, queuedSaved) => handleNotifyOpenOnce(state2, filePath, wire.text, languageId, preserveDiagnostics, silent, coalescedCount, queuedSaved, wire.contentHash), saved, readStamp);
}
async function handleNotifyChangeOnce(state2, filePath, content, normalizedPath, coalescedCount = 0, saved = false, contentHash) {
  if (!isClientAlive(state2))
    return false;
  const uri = documentUri(state2, filePath, normalizedPath);
  if (!state2.openDocuments.has(normalizedPath)) {
    if (await closedAndGone(state2, filePath, normalizedPath))
      return false;
    const fallbackOpenSent = await sendFenced(state2, normalizedPath, uri, "textDocument/didOpen", {
      textDocument: {
        uri,
        languageId: "plaintext",
        version: 0,
        text: content
      }
    });
    state2.documentVersions.set(normalizedPath, 0);
    state2.documentOpenedAt.set(normalizedPath, Date.now());
    state2.diagnosticPublicationCounts.set(normalizedPath, 0);
    if (fallbackOpenSent)
      recordSentContent(state2, normalizedPath, 0, content, coalescedCount, contentHash);
    state2.openDocuments.add(normalizedPath);
    state2.closedDocuments?.delete(normalizedPath);
    state2.openDocumentUris?.set(normalizedPath, uri);
    enforceOpenDocumentCap(state2);
    if (saved && fallbackOpenSent)
      await sendDidSave(state2, normalizedPath, uri, content);
    return fallbackOpenSent;
  }
  const version = (state2.documentVersions.get(normalizedPath) ?? 0) + 1;
  state2.documentVersions.set(normalizedPath, version);
  noteDocumentSent(state2, normalizedPath);
  clearDiagnosticsForPath(state2, normalizedPath);
  return sendDocumentChange(state2, normalizedPath, uri, version, content, coalescedCount, saved, contentHash);
}
function handleNotifyChange(state2, filePath, content, contentHash) {
  const normalizedPath = normalizeMapKey(filePath);
  const wire = toWireDocument(state2, content, contentHash);
  return enqueueDocumentNotify(state2, normalizedPath, (coalescedCount, queuedSaved) => handleNotifyChangeOnce(state2, filePath, wire.text, normalizedPath, coalescedCount, queuedSaved, wire.contentHash));
}
async function closedAndGone(state2, filePath, normalizedPath) {
  if (!state2.closedDocuments?.has(normalizedPath))
    return false;
  try {
    await access(filePath);
    return false;
  } catch {
    return true;
  }
}
function noteDocumentSent(state2, normalizedPath) {
  if (state2.openDocuments.delete(normalizedPath))
    state2.openDocuments.add(normalizedPath);
}
function recordCapCloseFailure(state2, victim, err) {
  emitBounded("lsp_open_document_cap_close_failed", `${state2.serverId}:close-failed`, {
    filePath: victim,
    durationMs: 0,
    metadata: { serverId: state2.serverId, reason: String(err) }
  }, {
    ledgerKind: "lsp-open-document-cap-close-failed",
    risingEdgePer: "identity",
    reason: "a didClose past the cap failed; the document stays open"
  });
}
function enforceOpenDocumentCap(state2) {
  const cap = state2.openDocumentCap;
  if (cap === void 0)
    return;
  let excess = state2.openDocuments.size - (state2.budgetClosesQueued ?? 0) - cap;
  if (excess <= 0)
    return;
  for (const victim of state2.openDocuments) {
    if (excess <= 0)
      break;
    if (state2.notifyChangeQueues.has(victim) || state2.evidence.pendingDiagnostics.has(victim))
      continue;
    excess -= 1;
    state2.budgetClosesQueued = (state2.budgetClosesQueued ?? 0) + 1;
    void enqueueDocumentNotify(state2, victim, () => closeDocumentOnce(state2, victim, victim, true)).catch((err) => recordCapCloseFailure(state2, victim, err)).finally(() => {
      state2.budgetClosesQueued = Math.max(0, (state2.budgetClosesQueued ?? 1) - 1);
    });
    recordDegradationOnce({
      kind: "lsp-open-document-cap",
      subject: state2.serverId,
      reason: `closed the least recently sent documents past the cap of ${cap}; their last findings stay readable, marked closed, until the next touch opens them again`
    });
  }
}
async function closeDocument(state2, filePath) {
  if (!isClientAlive(state2))
    return;
  const normalizedPath = normalizeMapKey(filePath);
  await enqueueDocumentNotify(state2, normalizedPath, () => closeDocumentOnce(state2, filePath, normalizedPath), false, void 0, true);
}
async function closeDocumentOnce(state2, filePath, normalizedPath, retainFindings = false) {
  if (!isClientAlive(state2))
    return;
  state2.reportedMissingModules?.delete(normalizedPath);
  if (!state2.openDocuments.has(normalizedPath)) {
    state2.closedDocuments?.add(normalizedPath);
    return;
  }
  await safeSendNotification(state2.connection, "textDocument/didClose", {
    textDocument: {
      uri: documentUri(state2, filePath, normalizedPath)
    }
  });
  state2.openDocuments.delete(normalizedPath);
  state2.closedDocuments?.add(normalizedPath);
  state2.openDocumentUris?.delete(normalizedPath);
  carryExpectedPublicationsAcrossClose(state2, normalizedPath);
  state2.documentVersions.delete(normalizedPath);
  state2.sentReadStamps.delete(normalizedPath);
  state2.documentOpenedAt.delete(normalizedPath);
  state2.diagnosticPublicationCounts.delete(normalizedPath);
  state2.projectIdentityProbedFiles?.delete(normalizedPath);
  const retained = state2.documentContentHashes.get(normalizedPath);
  if (retained?.text !== void 0) {
    state2.incrementalTextRetainedEntries = Math.max(0, (state2.incrementalTextRetainedEntries ?? 1) - 1);
    state2.incrementalTextRetainedBytes = Math.max(0, (state2.incrementalTextRetainedBytes ?? retained.text.length * 2) - retained.text.length * 2);
    state2.incrementalTextBearingPaths?.delete(normalizedPath);
  }
  state2.documentContentHashes.delete(normalizedPath);
  if (!retainFindings)
    clearDiagnosticsForPath(state2, normalizedPath);
  else
    retainFindingsOnClose(state2, normalizedPath);
}
function isAtLeastAsAggressiveShutdown(existing, requested) {
  return !!existing.fast >= !!requested.fast && !!existing.processExiting >= !!requested.processExiting;
}
function clientShutdown(state2, options = {}) {
  if (state2.shutdownPromise && state2.shutdownOptions && isAtLeastAsAggressiveShutdown(state2.shutdownOptions, options)) {
    return state2.shutdownPromise;
  }
  state2.shutdownOptions = options;
  const attempt = clientShutdownOnce(state2, options);
  state2.shutdownPromise = attempt;
  attempt.catch(() => {
    if (state2.shutdownPromise === attempt) {
      state2.shutdownPromise = void 0;
      state2.shutdownOptions = void 0;
    }
  });
  return attempt;
}
async function clientShutdownOnce(state2, options) {
  const shutdownStart = Date.now();
  state2.shutdownRequested = true;
  state2.isConnected = false;
  state2.isDestroyed = true;
  cancelAllPendingReceipts(state2);
  state2.pendingOpens.clear();
  state2.openDocuments.clear();
  state2.openDocumentUris?.clear();
  cancelDocumentNotifyQueues(state2);
  state2.projectIdentityProbedFiles?.clear();
  state2.watchQueue?.cancel();
  cancelPendingPushWaits(state2);
  state2.diagnosticEmitter.emit(SERVER_STATUS_CHANGED);
  state2.diagnosticEmitter.removeAllListeners();
  let shutdownRequestTimedOut = false;
  let exitNotifyTimedOut = false;
  let shutdownRequestUndelivered = false;
  let exitNotifyUndelivered = false;
  try {
    if (!options.fast) {
      try {
        const shutdownAck = await withDeadline(safeSendRequest(state2.connection, "shutdown", {}), { ms: SHUTDOWN_REQUEST_TIMEOUT_MS });
        if (shutdownAck === void 0)
          shutdownRequestUndelivered = true;
      } catch (err) {
        if (isShutdownTimeoutError(err, SHUTDOWN_REQUEST_TIMEOUT_MS)) {
          shutdownRequestTimedOut = true;
        } else {
          shutdownRequestUndelivered = true;
        }
      }
      try {
        const exitSent = await withDeadline(safeSendNotification(state2.connection, "exit", {}), { ms: EXIT_NOTIFY_TIMEOUT_MS });
        if (exitSent === false)
          exitNotifyUndelivered = true;
      } catch (err) {
        if (isShutdownTimeoutError(err, EXIT_NOTIFY_TIMEOUT_MS)) {
          exitNotifyTimedOut = true;
        } else {
          exitNotifyUndelivered = true;
        }
      }
    }
  } finally {
    disposeClientConnection(state2);
    const pid = state2.lspProcess.pid;
    logLatency({
      type: "phase",
      phase: "lsp_client_shutdown",
      filePath: state2.root,
      durationMs: Date.now() - shutdownStart,
      metadata: {
        serverId: state2.serverId,
        pid,
        fast: !!options.fast,
        processExiting: !!options.processExiting,
        shutdownRequestTimedOut,
        // #1620: `shutdownRequestTimedOut` covered only the request half, so
        // a hung exit notify was indistinguishable from a clean exit — and
        // pre-fix no record was emitted at all. Report both halves plus one
        // rolled-up verdict, so a forced teardown is countable from the log.
        exitNotifyTimedOut,
        // #1620 residual 1 / residual-review F2: the *Undelivered pair covers
        // the failure the *TimedOut pair used to also claim — a rejection
        // that is NOT the timer winning, OR (the F2 gap) a swallowed stream
        // error that `safeSendRequest`/`safeSendNotification` resolved
        // instead of rejecting, so no exception ever reached the catches
        // above. Both still roll into shutdownOutcome "forced" below — an
        // undelivered write is never reported as "graceful".
        shutdownRequestUndelivered,
        exitNotifyUndelivered,
        shutdownOutcome: options.fast ? "fast" : shutdownRequestTimedOut || exitNotifyTimedOut || shutdownRequestUndelivered || exitNotifyUndelivered ? "forced" : "graceful"
      }
    });
    await killProcessTree(state2.lspProcess.process, pid, options);
  }
}
async function toWirePosition(state2, filePath, line, character) {
  if (state2.positionEncoding === "utf-16")
    return { line, character };
  const binding = sentContentBinding(state2, filePath);
  if (binding === void 0) {
    recordOutboundMissingContent(normalizeMapKey(filePath));
    return { line, character };
  }
  return convertPosition(state2.positionEncoding, binding.text, { line, character }, "toEncoding");
}
function navStaleDropEnabled() {
  return process.env.PI_LENS_LSP_NAV_STALE_DROP !== "0";
}
async function navRequest(state2, method, params, staleCheckPath, timeoutMs = NAV_REQUEST_TIMEOUT_MS, signal = getAmbientAbortSignal()) {
  if (!isClientAlive(state2))
    return null;
  const normalizedPath = staleCheckPath !== void 0 ? normalizeMapKey(staleCheckPath) : void 0;
  const requestVersion = normalizedPath !== void 0 ? state2.documentVersions.get(normalizedPath) : void 0;
  const requestStartedAt = Date.now();
  const result = await safeSendRequest(state2.connection, method, params, signal, void 0, {
    timeoutMs,
    cancel: true,
    onLateSettle: (answered) => {
      if (answered) {
        recordNavLateAnswerTelemetry({
          method,
          scope: normalizedPath,
          requestStartedAt
        });
      }
    }
  }).catch((err) => {
    if (isNavTimeoutError(err, timeoutMs)) {
      recordNavTimeoutTelemetry({
        method,
        scope: normalizedPath,
        budgetMs: timeoutMs,
        elapsedMs: Date.now() - requestStartedAt
      });
      throw new LspRequestTimeoutError(method, timeoutMs, Date.now() - requestStartedAt);
    }
    throw err;
  });
  if (normalizedPath !== void 0 && requestVersion !== void 0 && navStaleDropEnabled()) {
    const currentVersion = state2.documentVersions.get(normalizedPath);
    if (currentVersion !== void 0 && currentVersion > requestVersion) {
      return void 0;
    }
  }
  return result;
}
function isNavTimeoutError(err, timeoutMs) {
  return err instanceof Error && err.message === `Timeout after ${timeoutMs}ms`;
}
function isShutdownTimeoutError(err, timeoutMs) {
  return err instanceof Error && err.message === `Timeout after ${timeoutMs}ms`;
}
var NAV_REQUEST_NO_PATH_SCOPE = "*no-path*";
function recordNavTimeoutTelemetry(args) {
  emitBounded("lsp_nav_request_timeout", `${args.method}:${args.scope ?? NAV_REQUEST_NO_PATH_SCOPE}`, {
    type: "phase",
    filePath: args.scope ?? NAV_REQUEST_NO_PATH_SCOPE,
    durationMs: args.elapsedMs,
    metadata: { method: args.method, effectiveBudgetMs: args.budgetMs }
  }, {
    ledgerKind: "lsp-nav-request-timeout",
    risingEdgePer: "identity",
    reason: `timeout budget=${args.budgetMs}ms elapsed=${args.elapsedMs}ms`
  });
}
function recordNavLateAnswerTelemetry(args) {
  try {
    const elapsedMs = Date.now() - args.requestStartedAt;
    emitBounded("lsp_nav_late_answer_discarded", `${args.method}:${args.scope ?? NAV_REQUEST_NO_PATH_SCOPE}`, {
      type: "phase",
      filePath: args.scope ?? NAV_REQUEST_NO_PATH_SCOPE,
      durationMs: elapsedMs,
      metadata: { method: args.method }
    }, {
      ledgerKind: "lsp-nav-late-answer",
      risingEdgePer: "identity",
      reason: `late nav answer discarded after ${elapsedMs}ms`
    });
  } catch {
  }
}
function chooseLivenessProbe(state2) {
  if (state2.operationSupport?.workspaceSymbol === true) {
    return {
      method: "workspace/symbol",
      params: { query: LIVENESS_PING_QUERY }
    };
  }
  const openUri = firstOpenDocumentUri(state2);
  if (openUri === void 0)
    return void 0;
  if (state2.operationSupport?.documentSymbol === true) {
    return {
      method: "textDocument/documentSymbol",
      params: { textDocument: { uri: openUri } }
    };
  }
  if (state2.operationSupport?.hover === true) {
    return {
      method: "textDocument/hover",
      params: {
        textDocument: { uri: openUri },
        position: { line: 0, character: 0 }
      }
    };
  }
  return void 0;
}
function firstOpenDocumentUri(state2) {
  for (const normalizedPath of state2.openDocuments) {
    const uri = state2.openDocumentUris?.get(normalizedPath);
    if (uri !== void 0)
      return uri;
  }
  return void 0;
}
async function clientPingLiveness(state2, timeoutMs = LIVENESS_PING_TIMEOUT_MS, signal) {
  if (!isClientAlive(state2))
    return false;
  if (signal?.aborted)
    return false;
  const probe = chooseLivenessProbe(state2);
  if (probe === void 0) {
    try {
      incrementDegradationCount({
        kind: "lsp-liveness-probe-unsupported",
        subject: state2.serverId,
        reason: "no advertised request method to probe with (no workspaceSymbolProvider, and no open document with documentSymbolProvider or hoverProvider); liveness from process and connection state only"
      });
    } catch {
    }
    return isClientAlive(state2);
  }
  try {
    await safeSendRequest(state2.connection, probe.method, probe.params, signal, void 0, { timeoutMs, cancel: true });
    if (signal?.aborted)
      return false;
  } catch (err) {
    if (err instanceof Error && err.message.startsWith("Timeout after")) {
      return false;
    }
  }
  return isClientAlive(state2);
}
function syncMutationContextSlot(state2) {
  state2.activeMutationContext = state2.activeMutationDepth === 1 ? state2.mutationContextOwner : void 0;
}
async function runServerCommand(state2, command, args, timeoutMs = EXECUTE_COMMAND_TIMEOUT_MS, mutationContext) {
  if (!isClientAlive(state2)) {
    return { executed: false, reason: "lsp client not alive" };
  }
  if (!state2.advertisedCommands.has(command)) {
    return {
      executed: false,
      reason: `command "${command}" is not advertised by the ${state2.serverId} server`
    };
  }
  state2.serverEditsAllowed += 1;
  state2.activeMutationDepth = (state2.activeMutationDepth ?? 0) + 1;
  const isMutationContextOwner = state2.activeMutationDepth === 1;
  if (isMutationContextOwner) {
    state2.mutationContextOwner = mutationContext;
  }
  syncMutationContextSlot(state2);
  try {
    let result;
    try {
      result = await safeSendRequest(state2.connection, "workspace/executeCommand", { command, arguments: args ?? [] }, void 0, void 0, { timeoutMs, cancel: false });
    } catch (err) {
      if (err instanceof Error && err.message.startsWith("Timeout after")) {
        return {
          executed: false,
          reason: `workspace/executeCommand timed out after ${timeoutMs}ms \u2014 the command may still be applying server-side`
        };
      }
      throw err;
    }
    return { executed: true, result };
  } finally {
    state2.serverEditsAllowed -= 1;
    state2.activeMutationDepth = Math.max(0, (state2.activeMutationDepth ?? 0) - 1);
    if (isMutationContextOwner) {
      state2.mutationContextOwner = void 0;
    }
    syncMutationContextSlot(state2);
  }
}
async function runReadOnlyServerCommand(state2, command, args, timeoutMs = PROBE_COMMAND_TIMEOUT_MS, caller) {
  if (!isClientAlive(state2)) {
    return { executed: false, reason: "lsp client not alive" };
  }
  if (!state2.advertisedCommands.has(command)) {
    return {
      executed: false,
      reason: `command "${command}" is not advertised by the ${state2.serverId} server`
    };
  }
  const abortSignal = caller ? caller.abortSignal : getAmbientAbortSignal();
  try {
    const result = await safeSendRequest(state2.connection, "workspace/executeCommand", { command, arguments: args ?? [] }, abortSignal, void 0, { timeoutMs, cancel: true });
    if (result === void 0 && abortSignal?.aborted) {
      return { executed: false, reason: "aborted" };
    }
    return { executed: true, result };
  } catch (err) {
    if (err instanceof Error && err.message.startsWith("Timeout after")) {
      recordDegradationOnce({
        kind: "lsp-readonly-command-released",
        subject: state2.serverId,
        reason: `${command} timed out after ${timeoutMs}ms; the request was cancelled and released locally`
      });
      return {
        executed: false,
        reason: `workspace/executeCommand timed out after ${timeoutMs}ms`
      };
    }
    throw err;
  }
}
function validateWorkspaceEditVersions(state2, edit) {
  for (const change of edit.documentChanges ?? []) {
    if (typeof change !== "object" || change === null || !("textDocument" in change))
      continue;
    const textDocument = change.textDocument;
    if (!textDocument || typeof textDocument.uri !== "string" || textDocument.version == null)
      continue;
    const current = state2.documentVersions.get(normalizeMapKey(uriToPath(textDocument.uri)));
    if (current === void 0 || current !== textDocument.version) {
      throw new Error(`stale workspace edit document version for ${textDocument.uri}`);
    }
  }
}
function stripDocumentVersions(edit) {
  if (!Array.isArray(edit.documentChanges))
    return edit;
  const documentChanges = edit.documentChanges.map((change) => {
    if (typeof change === "object" && change !== null && "textDocument" in change && "edits" in change) {
      const textDocument = change.textDocument;
      if (textDocument && typeof textDocument.version === "number") {
        return {
          ...change,
          textDocument: { ...textDocument, version: null }
        };
      }
    }
    return change;
  });
  return { ...edit, documentChanges };
}
async function normalizeClientWorkspaceEdit(state2, edit) {
  validateWorkspaceEditVersions(state2, edit);
  const normalized = await normalizeWorkspaceEditToUtf16(edit, state2.positionEncoding, state2.root, state2.documentVersions);
  return stripDocumentVersions(normalized);
}
async function resolveCodeActionBestEffort(state2, action) {
  if (!isClientAlive(state2))
    return action;
  if (action.edit) {
    return {
      ...action,
      edit: await normalizeClientWorkspaceEdit(state2, action.edit)
    };
  }
  if (!state2.operationSupport.codeActionResolve) {
    recordDegradationOnce({
      kind: "lsp-capability-skip",
      subject: `${state2.serverId}:codeAction/resolve`,
      reason: "server did not advertise codeActionProvider.resolveProvider"
    });
    return action;
  }
  let resolved2;
  try {
    resolved2 = await safeSendRequest(state2.connection, "codeAction/resolve", action, getAmbientAbortSignal(), void 0, { timeoutMs: NAV_REQUEST_TIMEOUT_MS, cancel: true });
  } catch {
    return action;
  }
  if (!resolved2 || typeof resolved2 !== "object")
    return action;
  const merged = { ...action, ...resolved2 };
  return merged.edit ? {
    ...merged,
    edit: await normalizeClientWorkspaceEdit(state2, merged.edit)
  } : merged;
}
function sentContentFor(state2, filePath) {
  const sent = state2.documentContentHashes.get(normalizeMapKey(filePath));
  return sent && {
    hash: sent.hash,
    savedHash: sent.savedHash,
    changedAtMs: sent.changedAtMs,
    openedAtMs: sent.openedAtMs,
    openedHash: sent.openedHash,
    sentAtMs: sent.sentAtMs,
    clientStartedAtMs: state2.startedAtMs
  };
}
function hasNotifyInFlightFor(state2, filePath) {
  const queue = state2.notifyChangeQueues.get(normalizeMapKey(filePath));
  return queue?.active?.saveOnly === false || queue?.pending?.saveOnly === false;
}
async function createLSPClient(options) {
  installCrashGuard();
  const { serverId, process: lspProcess, root, sessionCwd, initialization, initializeTimeoutMs = INITIALIZE_TIMEOUT_MS, launchVariant, settingsSection, role, custom, echoesOwnNotice, onDiagnosticsPublished } = options;
  const childRowWrite = recordLspChild({
    pid: lspProcess.pid,
    serverId,
    command: lspProcess.command,
    marker: extractSpawnMarker(lspProcess.args),
    spawnedAtMs: Date.now(),
    sessionIdentity: {
      projectRoot: sessionCwd ?? process.cwd(),
      rootSource: sessionCwd ? "service-cwd" : "lsp-fallback",
      startedAt: new Date(workspaceDiagnosticsCacheSessionStart()).toISOString()
    }
  }).catch((err) => {
    logLatency({
      type: "phase",
      phase: "lsp_registry_write_failed",
      filePath: "",
      durationMs: 0,
      metadata: { op: "record", pid: lspProcess.pid, error: String(err) }
    });
  });
  const removeRow = () => {
    void childRowWrite.then(() => removeLspChild(lspProcess.pid, extractSpawnMarker(lspProcess.args))).catch((err) => {
      logLatency({
        type: "phase",
        phase: "lsp_registry_write_failed",
        filePath: "",
        durationMs: 0,
        metadata: { op: "remove", pid: lspProcess.pid, error: String(err) }
      });
    });
  };
  const forgetChild = () => {
    releaseWhenGroupGone(lspProcess.pid, removeRow);
  };
  if (lspProcess.process.exitCode != null || lspProcess.process.signalCode != null)
    forgetChild();
  else
    lspProcess.process.on("exit", forgetChild);
  const startupState = {
    exitCode: null,
    exitSignal: null,
    closeCode: null,
    closeSignal: null,
    stderr: ""
  };
  const stderrRing = [];
  const MAX_STDERR_LINES = 100;
  const onStderr = (chunk) => {
    stderrRing.push(chunk.toString());
    if (stderrRing.length > MAX_STDERR_LINES)
      stderrRing.shift();
    if (startupState.stderr.length < 4096) {
      startupState.stderr += chunk.toString();
    }
  };
  const recentStderr = (lines = 10) => stderrRing.slice(-lines).join("").trim();
  const checkProcessAlive = () => {
    const exited = lspProcess.process.exitCode;
    if (exited !== null) {
      const tail = recentStderr(20);
      return `LSP server ${serverId} exited with code ${exited}${tail ? `. stderr: ${tail}` : ""}`;
    }
    if (lspProcess.process.killed) {
      return `LSP server ${serverId} was killed`;
    }
    return void 0;
  };
  const onProcessExit = (code, signal) => {
    startupState.exitCode = code;
    startupState.exitSignal = signal;
  };
  const onProcessClose = (code, signal) => {
    startupState.closeCode = code;
    startupState.closeSignal = signal;
  };
  lspProcess.stderr.on("data", onStderr);
  lspProcess.process.on("exit", onProcessExit);
  lspProcess.process.on("close", onProcessClose);
  const streamErrorHandler = (_label) => (err) => {
    if (err.code === "ERR_STREAM_DESTROYED" || err.code === "ERR_STREAM_WRITE_AFTER_END" || err.code === "EPIPE" || err.code === "ECONNRESET")
      return;
  };
  lspProcess.stdin.on("error", streamErrorHandler("stdin"));
  lspProcess.stdout.on("error", streamErrorHandler("stdout"));
  lspProcess.stderr.on("error", streamErrorHandler("stderr"));
  const reader = new import_node.StreamMessageReader(lspProcess.stdout);
  reader.partialMessageTimeout = 0;
  const wireObserver = createWireObserver({ serverId, root });
  const tap = attachWireTap(reader, { serverId, root });
  const connection = observeConnection((0, import_node.createMessageConnection)(observeMessageReader(tap.reader, wireObserver), observeMessageWriter(new import_node.StreamMessageWriter(lspProcess.stdin), wireObserver)), wireObserver);
  tap.attach(connection);
  const diagnosticEmitter = new EventEmitter();
  diagnosticEmitter.setMaxListeners(50);
  const evidence = createDiagnosticEvidence();
  const state2 = {
    isConnected: true,
    isDestroyed: false,
    startedAtMs: Date.now(),
    createdAnnounced: new BoundedFifoMap(4096),
    nextCreationId: 0,
    unrefreshedCreations: new BoundedFifoMap(4096),
    reportedMissingModules: new BoundedFifoMap(512),
    shutdownRequested: false,
    shutdownPromise: void 0,
    shutdownOptions: void 0,
    exitedAt: void 0,
    connectionDisposed: false,
    lastError: void 0,
    connection,
    get evidence() {
      return evidence;
    },
    pullFailureHistory: [],
    pendingPushWaits: /* @__PURE__ */ new Set(),
    diagnosticPublicationCounts: /* @__PURE__ */ new Map(),
    documentOpenedAt: /* @__PURE__ */ new Map(),
    diagnosticEmitter,
    documentVersions: /* @__PURE__ */ new Map(),
    notifyChangeQueues: /* @__PURE__ */ new Map(),
    sentReadStamps: /* @__PURE__ */ new Map(),
    documentContentHashes: /* @__PURE__ */ new Map(),
    incrementalTextRetainedEntries: 0,
    incrementalTextBearingPaths: /* @__PURE__ */ new Set(),
    incrementalTextRetainedBytes: 0,
    openDocuments: /* @__PURE__ */ new Set(),
    // #4764: the declared role, so a config-load failure gates only an
    // auxiliary scanner's empty publications.
    ...role !== void 0 && { serverRole: role },
    // #5131 round 2: the echo hold reads a config-declared server, or a
    // built-in row that declares `echoesOwnNotice`.
    holdsOwnNoticeEcho: custom === true || echoesOwnNotice === true,
    answerRules: answerRulesFor(serverId, launchVariant, options.deviations, role),
    // #3310: one-shot, per client session.
    emptyFirstPublishHoldSpent: false,
    // #6077: one-shot, per client session.
    firstEmptyAnswerHeld: false,
    progressTokensOverflowed: false,
    rulesGeneration: 0,
    diagnosticFences: /* @__PURE__ */ new Map(),
    closedDocuments: /* @__PURE__ */ new Set(),
    ...options.openDocumentCap !== void 0 && {
      openDocumentCap: options.openDocumentCap
    },
    openDocumentUris: /* @__PURE__ */ new Map(),
    pendingOpens: /* @__PURE__ */ new Set(),
    projectIdentityProbedFiles: /* @__PURE__ */ new Set(),
    // these are filled in after initialize — cast to avoid two-phase init
    workspaceDiagnosticsSupport: (
      // SAFETY: initialize fills this capability before any workspace diagnostic request.
      void 0
    ),
    // SAFETY: initialize fills this capability before operation dispatch.
    operationSupport: void 0,
    staticDiagnosticsMode: "push-only",
    positionEncoding: "utf-16",
    syncKind: TEXT_DOCUMENT_SYNC_KIND_FULL,
    dynamicRegistrations: /* @__PURE__ */ new Map(),
    advertisedCommands: /* @__PURE__ */ new Set(),
    serverEditsAllowed: 0,
    activeMutationDepth: 0,
    serverId,
    launchVariant,
    root,
    lspProcess,
    // two-phase: the flush closure needs `state` (below)
    // SAFETY: state construction completes before the flush closure can run.
    watchQueue: void 0
  };
  activeLspClientSet().add(state2);
  state2.watchQueue = new WatchedFilesQueue(
    (changes) => {
      if (!isClientAlive(state2))
        return;
      noteOwnNoticeFlushed(state2, changes);
      void safeSendNotification(state2.connection, "workspace/didChangeWatchedFiles", { changes });
    },
    void 0,
    // #4320: a creation can answer an import a cached finding reported missing.
    // #4346: the paths go with it, so only entries whose dependency scope
    // holds one are refused.
    (uris) => {
      noteWorkspaceFileCreated(state2.serverId, state2.root, uris.map(uriToPath));
      refreshProjectForCreations(state2);
    }
  );
  const settings = settingsSection && initialization ? { [settingsSection]: initialization } : initialization;
  setupIncomingHandlers(state2, settings, onDiagnosticsPublished);
  connection.listen();
  setupConnectionLifecycle(state2, recentStderr);
  let initResult;
  try {
    initResult = await withDeadline(safeSendRequest(connection, "initialize", {
      processId: process.pid,
      rootUri: pathToUri(root),
      workspaceFolders: [{ name: "workspace", uri: pathToUri(root) }],
      capabilities: getStrategy(state2.serverId, state2.launchVariant).workDoneProgress ? {
        ...CLIENT_CAPABILITIES,
        window: { workDoneProgress: true }
      } : CLIENT_CAPABILITIES,
      initializationOptions: initialization
    }), { ms: initializeTimeoutMs });
  } catch (err) {
    state2.shutdownRequested = true;
    const pid = lspProcess.pid;
    void killProcessTree(lspProcess.process, pid);
    setTimeout(() => {
      if (lspProcess.process.exitCode === null && lspProcess.process.signalCode === null && process.platform !== "win32") {
        lspProcess.process.kill("SIGKILL");
      }
    }, 2e3);
    throw err;
  } finally {
    lspProcess.stderr.off("data", onStderr);
  }
  if (initResult === void 0) {
    const compactStderr = startupState.stderr.replace(/\s+/g, " ").trim().slice(0, 320);
    const reinstallHint = serverId === "cpp" ? "Install clangd (LLVM/clang-tools) and ensure clangd.exe is on PATH." : `Try reinstalling: npm install -g ${serverId}-language-server.`;
    const telemetry = [
      `pid=${lspProcess.pid}`,
      `exitCode=${startupState.exitCode ?? "none"}`,
      `exitSignal=${startupState.exitSignal ?? "none"}`,
      `closeCode=${startupState.closeCode ?? "none"}`,
      `closeSignal=${startupState.closeSignal ?? "none"}`,
      `root=${root}`,
      compactStderr ? `stderr=${compactStderr}` : "stderr=<empty>"
    ].join(" ");
    throw new Error(`[lsp] ${serverId} failed to initialize - stream may have been destroyed. The server binary may be missing or crashed immediately. ${reinstallHint} telemetry: ${telemetry}`);
  }
  state2.workspaceDiagnosticsSupport = detectWorkspaceDiagnosticsSupport(initResult);
  state2.operationSupport = detectOperationSupport(initResult);
  const capabilities = initResult?.capabilities ?? {};
  const workspace = isCapabilityRecord(capabilities.workspace) ? capabilities.workspace : void 0;
  const fileOperations = isCapabilityRecord(workspace) ? workspace.fileOperations : void 0;
  const malformedFileOperationRegistrations = /* @__PURE__ */ new Set();
  if (isCapabilityRecord(fileOperations)) {
    for (const operation of ["didCreate", "willRename", "didRename"]) {
      if (fileOperations[operation] !== void 0 && parseFileOperationFilters(fileOperations[operation]) === void 0) {
        malformedFileOperationRegistrations.add(operation);
      }
    }
  }
  state2.fileOperationMalformedRegistrations = malformedFileOperationRegistrations;
  if (isCapabilityRecord(fileOperations)) {
    state2.fileOperationFilters = {
      didCreate: parseFileOperationFilters(fileOperations.didCreate),
      willRename: parseFileOperationFilters(fileOperations.willRename),
      didRename: parseFileOperationFilters(fileOperations.didRename)
    };
  }
  state2.positionEncoding = negotiatePositionEncoding(initResult?.capabilities);
  state2.syncKind = negotiateSyncKind(initResult?.capabilities);
  state2.saveOptions = negotiateSaveOptions(initResult?.capabilities, {
    // #6173: a measured `changeAnsweredOnSave` row (fallow) declares
    // its save through the strategy trait when its bare-number sync
    // shape cannot. Read through the launch variant, so a command
    // override (trait reset) gets no exception — its own object-shaped
    // declaration, if any, is still honored by negotiation itself.
    changeAnsweredOnSave: getStrategy(state2.serverId, state2.launchVariant).changeAnsweredOnSave === true
  });
  state2.rawCapabilityKeys = Object.keys(initResult?.capabilities ?? {}).sort((a, b) => a.localeCompare(b));
  for (const cmd of detectExecuteCommands(initResult)) {
    state2.advertisedCommands.add(cmd);
  }
  state2.staticDiagnosticsMode = state2.workspaceDiagnosticsSupport.mode;
  await safeSendNotification(connection, "initialized", {});
  if (settings) {
    await safeSendNotification(connection, "workspace/didChangeConfiguration", {
      settings
    });
  }
  return {
    serverId,
    root,
    connection,
    isAlive: () => isClientAlive(state2),
    /** True if the server process has exited or been killed. */
    processExited: () => lspProcess.process.exitCode !== null || lspProcess.process.killed === true,
    /** #1127: mirrors `state.shutdownRequested` — see interface doc. */
    wasShutdownIntentional: () => state2.shutdownRequested,
    /** #1127: mirrors `state.exitedAt` — see interface doc. */
    getExitedAt: () => state2.exitedAt,
    /** Last N lines of server stderr for diagnostics. */
    recentStderr: (lines) => recentStderr(lines),
    getPullFailureHistory: () => state2.pullFailureHistory.map((entry) => ({
      ...entry,
      message: entry.message.slice(0, 200)
    })),
    /** Pre-request health check — returns error string if dead. */
    checkAlive: () => checkProcessAlive(),
    /** #1277: cheap request round-trip proving the server still responds. */
    pingLiveness: (timeoutMs, signal) => clientPingLiveness(state2, timeoutMs, signal),
    /** #5487: the server announced it is still loading (see interface doc). */
    readinessBlock: () => readinessBlockOf(state2),
    /** #2358: the OS pid of the live server process (see interface doc). */
    getProcessPid: () => lspProcess.pid,
    getLaunchCommand: () => lspProcess,
    notify: {
      async open(filePath, content, languageId, preserveDiagnostics, silent, saved, readStamp, contentHash) {
        return handleNotifyOpen(state2, filePath, content, languageId, preserveDiagnostics, silent, saved, readStamp, contentHash);
      },
      async change(filePath, content, contentHash) {
        return handleNotifyChange(state2, filePath, content, contentHash);
      },
      save(filePath, onlyIfOwed) {
        return handleNotifySave(state2, filePath, onlyIfOwed);
      },
      watchedFileChange(filePath, type) {
        handleNotifyExternalChange(state2, filePath, type);
      },
      flushWatched() {
        if (isClientAlive(state2))
          state2.watchQueue.flush();
      },
      announceCreated(entries) {
        handleAnnounceCreated(state2, entries).catch((cause) => {
          incrementDegradationCount({
            kind: "lsp-sibling-announcement",
            subject: `${state2.serverId}:workspace/didCreateFiles`,
            reason: `didCreateFiles failed: ${String(cause)}`
          });
        });
      }
    },
    getDiagnostics(filePath) {
      return getMergedDiagnosticsForPath(state2, normalizeMapKey(filePath));
    },
    getConfigLoadFailure() {
      return state2.configLoadFailure?.message;
    },
    getSentSettings() {
      return settings;
    },
    getDiagnosticBinding(filePath) {
      const reading = readStoredAnswer(state2, normalizeMapKey(filePath));
      return reading.kind === "finding" || reading.kind === "clean" ? reading.binding : void 0;
    },
    getDiagnosticsVersionForPath(filePath) {
      return diagnosticsVersionForPath(state2, normalizeMapKey(filePath));
    },
    getDiagnosticsPublishedAt(filePath) {
      return diagnosticsPublishedAtForPath(state2, normalizeMapKey(filePath));
    },
    getPublicationCountsForPath(filePath) {
      return publicationCountsForPath(state2, normalizeMapKey(filePath));
    },
    getAnswerBacklogForPath(filePath) {
      return answerBacklogForPath(state2, normalizeMapKey(filePath));
    },
    hasActiveProgress() {
      return hasActiveProgress(state2);
    },
    getDocumentChangedAtMs(filePath) {
      return sentContentFor(state2, filePath)?.changedAtMs;
    },
    hasPendingPublication(filePath) {
      return hasPendingPublication(state2, normalizeMapKey(filePath));
    },
    waitForStoredFindings(filePath, deadlineAt) {
      return waitForStoredFindings(state2, normalizeMapKey(filePath), deadlineAt);
    },
    hasUnwithdrawnPushFindings(filePath) {
      return hasUnwithdrawnPushFinding(state2, normalizeMapKey(filePath));
    },
    getAllDiagnostics() {
      const result = /* @__PURE__ */ new Map();
      const keys = /* @__PURE__ */ new Set([
        ...state2.evidence.pushDiagnostics.keys(),
        ...state2.evidence.documentPullDiagnostics.keys()
      ]);
      for (const key of keys) {
        const reading = readStoredAnswer(state2, key);
        if (reading.kind !== "finding" && reading.kind !== "clean")
          continue;
        result.set(key, {
          diags: reading.kind === "finding" ? reading.diagnostics : [],
          ts: reading.publishedAt ?? 0,
          binding: reading.binding,
          // #5700: the open-document cap closed it; the server no longer
          // re-checks it, so these are its last findings, not live ones.
          ...state2.closedDocuments?.has(key) && { closed: true }
        });
      }
      return result;
    },
    getTrackedDiagnosticPaths() {
      return [
        .../* @__PURE__ */ new Set([
          ...state2.evidence.pushDiagnostics.keys(),
          ...state2.evidence.documentPullDiagnostics.keys()
        ])
      ];
    },
    pruneDiagnostics(predicate) {
      let removed = 0;
      const keys = /* @__PURE__ */ new Set([
        ...state2.evidence.pushDiagnostics.keys(),
        ...state2.evidence.documentPullDiagnostics.keys()
      ]);
      for (const key of keys) {
        if (state2.evidence.pendingDiagnostics.has(key))
          continue;
        const diags = getMergedDiagnosticsForPath(state2, key);
        const ts = diagnosticsPublishedAtForPath(state2, key) ?? 0;
        if (!predicate(key, ts, diags))
          continue;
        clearDiagnosticsForPath(state2, key);
        removed++;
      }
      return removed;
    },
    getWorkspaceDiagnosticsSupport() {
      return {
        ...state2.workspaceDiagnosticsSupport,
        ...state2.evidence.documentPullOutcome !== void 0 && {
          pullOutcome: state2.evidence.documentPullOutcome
        }
      };
    },
    requestWorkspaceDiagnostics(budgetMs) {
      return clientRequestWorkspaceDiagnostics(state2, budgetMs);
    },
    getOperationSupport() {
      return state2.operationSupport;
    },
    getMalformedFileOperationRegistrations() {
      return state2.fileOperationMalformedRegistrations ?? /* @__PURE__ */ new Set();
    },
    getAdvertisedCommands() {
      return [...state2.advertisedCommands];
    },
    getRawCapabilityKeys() {
      return state2.rawCapabilityKeys ?? [];
    },
    getSaveOptions() {
      return state2.saveOptions ? { ...state2.saveOptions } : void 0;
    },
    getLaunchVariant() {
      return state2.launchVariant;
    },
    async executeCommand(command, args, mutationContext) {
      return runServerCommand(state2, command, args, EXECUTE_COMMAND_TIMEOUT_MS, mutationContext);
    },
    async executeReadOnlyCommand(command, args, bound) {
      return bound === void 0 ? runReadOnlyServerCommand(state2, command, args) : runReadOnlyServerCommand(state2, command, args, bound.timeoutMs, {
        abortSignal: bound.abortSignal
      });
    },
    get diagnosticsVersion() {
      return state2.evidence.diagnosticsVersion;
    },
    async waitForDiagnostics(filePath, timeoutMs = DIAGNOSTICS_WAIT_TIMEOUT_MS, options2) {
      return clientWaitForDiagnostics(state2, filePath, timeoutMs, options2);
    },
    async definition(filePath, line, character) {
      const result = await navRequest(state2, "textDocument/definition", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character)
      }, filePath);
      if (!result)
        return [];
      return Array.isArray(result) ? result : [result];
    },
    async typeDefinition(filePath, line, character) {
      const result = await navRequest(state2, "textDocument/typeDefinition", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character)
      }, filePath);
      if (!result)
        return [];
      return Array.isArray(result) ? result : [result];
    },
    async declaration(filePath, line, character) {
      const result = await navRequest(state2, "textDocument/declaration", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character)
      }, filePath);
      if (!result)
        return [];
      return Array.isArray(result) ? result : [result];
    },
    async references(filePath, line, character, includeDeclaration = true) {
      const result = await navRequest(state2, "textDocument/references", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character),
        context: { includeDeclaration }
      }, filePath);
      return result ?? [];
    },
    async hover(filePath, line, character) {
      const result = await navRequest(state2, "textDocument/hover", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character)
      }, filePath);
      return result ? ingestHoverResult(state2, filePath, result) : null;
    },
    async signatureHelp(filePath, line, character) {
      const result = await navRequest(state2, "textDocument/signatureHelp", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character)
      }, filePath);
      return result ?? null;
    },
    async documentSymbol(filePath) {
      const result = await navRequest(state2, "textDocument/documentSymbol", { textDocument: { uri: documentUri(state2, filePath) } }, filePath);
      return result ?? [];
    },
    isDocumentOpen(filePath) {
      return state2.openDocuments.has(normalizeMapKey(filePath));
    },
    openDocumentPaths() {
      return [...state2.openDocuments];
    },
    getSentContent(filePath) {
      return sentContentFor(state2, filePath);
    },
    hasNotifyInFlight(filePath) {
      return hasNotifyInFlightFor(state2, filePath);
    },
    isBusy() {
      return isConnectionBusy(connection);
    },
    getDocumentUri(filePath) {
      return state2.openDocumentUris?.get(normalizeMapKey(filePath));
    },
    async workspaceSymbol(query) {
      if (!isClientAlive(state2))
        return [];
      const result = await navRequest(state2, "workspace/symbol", {
        query
      });
      return result ?? [];
    },
    async codeAction(filePath, line, character, endLine, endCharacter) {
      if (!isClientAlive(state2))
        return void 0;
      const uri = documentUri(state2, filePath);
      const stored = getMergedDiagnosticsForPath(state2, normalizeMapKey(filePath));
      const result = await navRequest(state2, "textDocument/codeAction", {
        textDocument: { uri },
        range: codeActionWireRange(state2, filePath, stored, line, character, endLine, endCharacter),
        context: {
          diagnostics: toWireDiagnostics(state2, stored)
        }
      }, filePath);
      if (result === void 0)
        return void 0;
      if (result === null)
        return [];
      if (!Array.isArray(result))
        return void 0;
      const actions = result.filter((item) => typeof item === "object" && item !== null && "title" in item);
      return Promise.all(actions.map((action) => resolveCodeActionBestEffort(state2, action)));
    },
    async rename(filePath, line, character, newName) {
      const result = await navRequest(state2, "textDocument/rename", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character),
        newName
      }, filePath);
      return result ? await normalizeClientWorkspaceEdit(state2, result) : null;
    },
    closeDocument: (filePath) => closeDocument(state2, filePath),
    async willRenameFiles(oldFilePath, newFilePath) {
      if (!isClientAlive(state2))
        return null;
      const oldUri = pathToUri(oldFilePath);
      const newUri = pathToUri(newFilePath);
      if (!await fileOperationFiltersMatch(state2.fileOperationFilters?.willRename, oldUri, newUri, oldFilePath, newFilePath)) {
        recordDegradationOnce({
          kind: "lsp-capability-skip",
          subject: `${state2.serverId}:workspace/willRenameFiles:filter`,
          reason: "filter-mismatch"
        });
        return null;
      }
      const result = await navRequest(state2, "workspace/willRenameFiles", {
        files: [
          {
            oldUri,
            newUri
          }
        ]
      });
      return result ? await normalizeClientWorkspaceEdit(state2, result) : null;
    },
    async didRenameFiles(oldFilePath, newFilePath, oldUri, newUri) {
      if (!isClientAlive(state2))
        return;
      const wireOldUri = oldUri ?? pathToUri(oldFilePath);
      const wireNewUri = newUri ?? pathToUri(newFilePath);
      if (!await fileOperationFiltersMatch(state2.fileOperationFilters?.didRename, wireOldUri, wireNewUri, oldFilePath, newFilePath)) {
        recordDegradationOnce({
          kind: "lsp-capability-skip",
          subject: `${state2.serverId}:workspace/didRenameFiles:filter`,
          reason: "filter-mismatch"
        });
        return;
      }
      await safeSendNotification(state2.connection, "workspace/didRenameFiles", {
        files: [
          {
            oldUri: wireOldUri,
            newUri: wireNewUri
          }
        ]
      });
    },
    async implementation(filePath, line, character) {
      const result = await navRequest(state2, "textDocument/implementation", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character)
      }, filePath);
      if (!result)
        return [];
      return Array.isArray(result) ? result : [result];
    },
    async prepareCallHierarchy(filePath, line, character) {
      const result = await navRequest(state2, "textDocument/prepareCallHierarchy", {
        textDocument: { uri: documentUri(state2, filePath) },
        position: await toWirePosition(state2, filePath, line, character)
      }, filePath);
      if (!result)
        return [];
      return Array.isArray(result) ? result : [result];
    },
    async incomingCalls(item) {
      const result = await navRequest(state2, "callHierarchy/incomingCalls", { item });
      return result ?? [];
    },
    async outgoingCalls(item) {
      const result = await navRequest(state2, "callHierarchy/outgoingCalls", { item });
      return result ?? [];
    },
    async shutdown(options2) {
      return clientShutdown(state2, options2);
    }
  };
}
function sendFenced(state2, normalizedPath, uri, method, params) {
  const sent = safeSendNotification(state2.connection, method, params);
  armDiagnosticsFence(state2, normalizedPath, uri);
  return sent;
}
function armDiagnosticsFence(state2, normalizedPath, uri) {
  if (getStrategy(state2.serverId, state2.launchVariant).diagnosticsFence !== "reply-first") {
    return;
  }
  if (state2.operationSupport?.documentSymbol !== true) {
    if (!state2.fenceSkipRecorded) {
      state2.fenceSkipRecorded = true;
      logLatency({
        type: "phase",
        phase: "lsp_diagnostics_fence",
        filePath: normalizedPath,
        durationMs: 0,
        metadata: { serverId: state2.serverId, outcome: "no-request" }
      });
    }
    return;
  }
  const armedAt = Date.now();
  const cancellation = new import_node.CancellationTokenSource();
  const end = (outcome) => {
    if (ended)
      return;
    ended = true;
    clearTimeout(bound);
    state2.diagnosticFences.delete(normalizedPath);
    cancellation.cancel();
    cancellation.dispose();
    if (outcome === "timeout" || fence.dropped > 0) {
      logLatency({
        type: "phase",
        phase: "lsp_diagnostics_fence",
        filePath: normalizedPath,
        durationMs: Date.now() - armedAt,
        metadata: {
          serverId: state2.serverId,
          outcome,
          droppedPublishes: fence.dropped
        }
      });
    }
  };
  let ended = false;
  const fence = {
    dropped: 0,
    supersede: () => end("superseded")
  };
  state2.diagnosticFences.get(normalizedPath)?.supersede();
  state2.diagnosticFences.set(normalizedPath, fence);
  const bound = setTimeout(() => end("timeout"), DIAGNOSTICS_WAIT_TIMEOUT_MS);
  bound.unref?.();
  let reply;
  try {
    reply = Promise.resolve(state2.connection.sendRequest("textDocument/documentSymbol", { textDocument: { uri } }, cancellation.token));
  } catch (thrown) {
    reply = Promise.reject(thrown);
  }
  const replied = () => {
    if (!ended)
      noteSendsRead(state2, normalizedPath);
    end("reply");
  };
  reply.then(replied, replied);
}
async function safeSendNotification(connection, method, params) {
  try {
    await connection.sendNotification(method, params);
    return true;
  } catch (err) {
    if (isStreamError(err)) {
      return false;
    }
    throw err;
  }
}
var activeRequestsByConnection = /* @__PURE__ */ new WeakMap();
var RELEASED_ON_ABORT = /* @__PURE__ */ Symbol("released-on-abort");
var RELEASED_ON_TIMEOUT = /* @__PURE__ */ Symbol("released-on-timeout");
function isConnectionBusy(connection) {
  return (activeRequestsByConnection.get(connection) ?? 0) > 0;
}
async function safeSendRequest(connection, method, params, signal, settlement, bound) {
  if (signal?.aborted)
    return void 0;
  let tokenSource;
  let onAbort;
  let released;
  let release;
  let timer;
  let timeoutError;
  let currentSent;
  if (signal || bound?.cancel)
    tokenSource = new import_node.CancellationTokenSource();
  if (bound) {
    released = new Promise((resolve6) => {
      release = resolve6;
    });
    timer = setTimeout(() => {
      timeoutError = new Error(`Timeout after ${bound.timeoutMs}ms`);
      if (currentSent) {
        markOutboundRequestOutcome(connection, currentSent, "timed-out");
      }
      release?.(RELEASED_ON_TIMEOUT);
      if (bound.cancel)
        tokenSource?.cancel();
    }, Math.max(0, bound.timeoutMs));
  }
  if (signal) {
    onAbort = () => {
      if (currentSent) {
        markOutboundRequestOutcome(connection, currentSent, "cancelled");
      }
      release?.(RELEASED_ON_ABORT);
      tokenSource?.cancel();
    };
    signal.addEventListener("abort", onAbort, { once: true });
  }
  const send = () => tokenSource ? connection.sendRequest(method, params, tokenSource.token) : connection.sendRequest(method, params);
  activeRequestsByConnection.set(connection, (activeRequestsByConnection.get(connection) ?? 0) + 1);
  try {
    const MAX_ATTEMPTS = 2;
    for (let attempt = 1; ; attempt++) {
      try {
        if (!released)
          return await send();
        const sent = Promise.resolve(send());
        currentSent = sent;
        if (settlement)
          settlement.wirePromise = sent;
        const reply = await Promise.race([sent, released]);
        if (reply === RELEASED_ON_ABORT || reply === RELEASED_ON_TIMEOUT) {
          markOutboundRequestOutcome(connection, sent, reply === RELEASED_ON_TIMEOUT ? "timed-out" : "cancelled");
          const lateHook = reply === RELEASED_ON_TIMEOUT ? bound?.onLateSettle : void 0;
          sent.then(() => lateHook?.(true), () => lateHook?.(false));
          if (reply === RELEASED_ON_TIMEOUT)
            throw timeoutError;
          return void 0;
        }
        return reply;
      } catch (err) {
        if (isCancellationError(err)) {
          if (settlement) {
            settlement.cancelled = true;
            settlement.error = err;
          }
          return void 0;
        }
        if (isStreamError(err)) {
          return void 0;
        }
        if (isContentModifiedError(err)) {
          if (attempt < MAX_ATTEMPTS && !signal?.aborted)
            continue;
          return void 0;
        }
        throw err;
      }
    }
  } finally {
    const remaining = (activeRequestsByConnection.get(connection) ?? 1) - 1;
    if (remaining > 0)
      activeRequestsByConnection.set(connection, remaining);
    else
      activeRequestsByConnection.delete(connection);
    if (timer)
      clearTimeout(timer);
    if (signal && onAbort)
      signal.removeEventListener("abort", onAbort);
    tokenSource?.dispose();
  }
}
function isCancellationError(err) {
  const code = err?.code;
  return code === -32800 || code === -32802;
}
function serverCancelledRetrigger(err) {
  const candidate = err;
  if (candidate?.code !== -32802)
    return void 0;
  const data = candidate.data;
  return data?.retriggerRequest !== false;
}
function isContentModifiedError(err) {
  return err?.code === -32801;
}
function isStreamError(err) {
  if (!(err instanceof Error))
    return false;
  const msg = err.message.toLowerCase();
  return msg.includes("stream") || msg.includes("destroyed") || msg.includes("closed") || msg.includes("disposed") || msg.includes("cancelled") || err.code === "ERR_STREAM_DESTROYED" || err.code === "ERR_STREAM_WRITE_AFTER_END" || err.code === "EPIPE";
}
function detectWorkspaceDiagnosticsSupport(initResult) {
  const capabilities = typeof initResult === "object" && initResult !== null ? initResult.capabilities : void 0;
  const diagnosticProvider = capabilities?.diagnosticProvider;
  if (!diagnosticProvider) {
    return {
      advertised: false,
      mode: "push-only",
      workspaceDiagnostics: false,
      diagnosticProviderKind: "none"
    };
  }
  if (typeof diagnosticProvider === "boolean") {
    return {
      advertised: diagnosticProvider,
      mode: diagnosticProvider ? "pull" : "push-only",
      // The boolean form of diagnosticProvider only signals document pull.
      workspaceDiagnostics: false,
      diagnosticProviderKind: "boolean"
    };
  }
  if (typeof diagnosticProvider === "object") {
    return {
      advertised: true,
      mode: "pull",
      workspaceDiagnostics: diagnosticProvider.workspaceDiagnostics === true,
      diagnosticProviderKind: "object"
    };
  }
  return {
    advertised: false,
    mode: "push-only",
    workspaceDiagnostics: false,
    diagnosticProviderKind: typeof diagnosticProvider
  };
}
function detectExecuteCommands(initResult) {
  const capabilities = typeof initResult === "object" && initResult !== null ? initResult.capabilities : void 0;
  const provider = capabilities?.executeCommandProvider;
  if (typeof provider !== "object" || provider === null)
    return [];
  const commands = provider.commands;
  if (!Array.isArray(commands))
    return [];
  return commands.filter((cmd) => typeof cmd === "string");
}
function detectOperationSupport(initResult) {
  const capabilities = typeof initResult === "object" && initResult !== null ? initResult.capabilities : void 0;
  const hasProvider = (key) => {
    const value = capabilities?.[key];
    if (value === void 0 || value === null)
      return false;
    if (typeof value === "boolean")
      return value;
    return isCapabilityRecord(value);
  };
  const codeActionProvider = capabilities?.codeActionProvider;
  const workspace = capabilities?.workspace;
  const fileOperations = isCapabilityRecord(workspace) ? workspace.fileOperations : void 0;
  return {
    definition: hasProvider("definitionProvider"),
    typeDefinition: hasProvider("typeDefinitionProvider"),
    declaration: hasProvider("declarationProvider"),
    references: hasProvider("referencesProvider"),
    hover: hasProvider("hoverProvider"),
    signatureHelp: hasProvider("signatureHelpProvider"),
    documentSymbol: hasProvider("documentSymbolProvider"),
    workspaceSymbol: hasProvider("workspaceSymbolProvider"),
    codeAction: hasProvider("codeActionProvider"),
    codeActionResolve: isCapabilityRecord(codeActionProvider) && codeActionProvider.resolveProvider === true,
    rename: hasProvider("renameProvider"),
    willRenameFiles: isCapabilityRecord(fileOperations) && isFileOperationRegistrationOptions(fileOperations.willRename),
    didRenameFiles: isCapabilityRecord(fileOperations) && isFileOperationRegistrationOptions(fileOperations.didRename),
    didCreateFiles: isCapabilityRecord(fileOperations) && isFileOperationRegistrationOptions(fileOperations.didCreate),
    implementation: hasProvider("implementationProvider"),
    callHierarchy: hasProvider("callHierarchyProvider")
  };
}
function isCapabilityRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isFileOperationRegistrationOptions(value) {
  return parseFileOperationFilters(value) !== void 0;
}
function parseFileOperationFilters(value) {
  if (!isCapabilityRecord(value) || !Array.isArray(value.filters)) {
    return void 0;
  }
  const filters = [];
  for (const entry of value.filters) {
    if (!isCapabilityRecord(entry))
      return void 0;
    const pattern = entry.pattern;
    if (!isCapabilityRecord(pattern) || typeof pattern.glob !== "string" || pattern.glob.trim() === "") {
      return void 0;
    }
    if (entry.scheme !== void 0 && (typeof entry.scheme !== "string" || entry.scheme.trim() === "" || !/^[A-Za-z][A-Za-z0-9+.-]*$/.test(entry.scheme))) {
      return void 0;
    }
    const matches = pattern.matches;
    if (matches !== void 0 && matches !== "file" && matches !== "folder") {
      return void 0;
    }
    if (pattern.options !== void 0 && !isCapabilityRecord(pattern.options)) {
      return void 0;
    }
    const options = isCapabilityRecord(pattern.options) ? pattern.options : void 0;
    if (options?.ignoreCase !== void 0 && typeof options.ignoreCase !== "boolean") {
      return void 0;
    }
    filters.push({
      scheme: entry.scheme?.toLowerCase(),
      glob: pattern.glob,
      matches: matches === "file" || matches === "folder" ? matches : void 0,
      ignoreCase: options?.ignoreCase === true
    });
  }
  return filters;
}
async function fileOperationFiltersMatch(filters, oldUri, newUri, oldFilePath, newFilePath) {
  if (!filters || filters.length === 0)
    return false;
  const candidates = [oldUri, newUri].flatMap(fileOperationUriCandidates);
  const entityKind = filters.some((filter) => filter.matches !== void 0) ? await probeRenameEntityKind(oldFilePath, newFilePath) : void 0;
  for (const filter of filters) {
    if (filter.scheme !== void 0 && filter.scheme !== "file")
      continue;
    if (filter.matches !== void 0 && filter.matches !== entityKind)
      continue;
    for (const candidate of candidates) {
      try {
        if (R(candidate, filter.glob, {
          nocase: filter.ignoreCase,
          dot: true
        })) {
          return true;
        }
      } catch {
      }
    }
  }
  return false;
}
function fileOperationUriCandidates(uri) {
  const filePath = decodeFileUri(uri);
  return filePath === void 0 ? [] : [toPosix(filePath)];
}
async function probeRenameEntityKind(oldFilePath, newFilePath) {
  for (const filePath of [oldFilePath, newFilePath]) {
    try {
      const info = await lstat(filePath);
      return info.isDirectory() ? "folder" : "file";
    } catch {
    }
  }
  return void 0;
}

export {
  FILE_CREATED,
  FILE_CHANGED,
  watchedTypeForOpen,
  resetWorkspaceDiagnosticsCacheSession,
  noteWorkspaceFilesChangedOnDisk,
  noteWorkspaceDependenciesChanged,
  workspaceFileCreatedAtFor,
  PartialApplyRecordStore,
  clearAllSessions,
  lineContentHash,
  ReadGuard,
  resetOpaqueMutationState,
  resetObservedMutationNet,
  createLiveBusEmitter,
  createBusPublisher,
  isBusPublishEnabled,
  getMutationBridge,
  resetLspMutationNoBridgeDbgLatch,
  newLspMutationCorrelationId,
  recordLspMutation,
  recordLspMutationOutcome,
  raceToCompletion,
  TOUCH_INCONCLUSIVE_REASON_PHRASE,
  resolveTouchVerdict,
  PRIMARY_UNAVAILABLE_CAUSE,
  primaryUnavailableCause,
  combinePrimaryUnavailableCauses,
  touchCoverageGap,
  touchPrimaryAnswered,
  auxiliaryPublicationEvidence,
  auxiliaryCoverageGap,
  hashDiagnosticContent,
  composeBoundToCurrentDisk,
  warmAnswerBinding,
  bindingStateLabel,
  readBoundToCurrentDisk,
  createDiskBindingCache,
  refuseOutOfRootWrites,
  writeSourceFile,
  mergeWorkspaceTextEditsByPriority,
  captureRenameExpectedContent,
  summarizeWorkspaceEdit,
  validateWorkspaceEdit,
  applyWorkspaceEdit,
  TSSERVER_REQUEST_COMMAND,
  fetchTsserverProjectIdentity,
  attemptTsserverSyncDiagnostics,
  classifyServerWaitTier,
  resolvePrimaryServerForWaitPolicy,
  classifyCascadeWaitTier,
  judgeSilence,
  captureAuxPublicationBacklog,
  isAuxBacklogPublished,
  isPendingAuxiliaryPastRearmTtl,
  canRearmPendingAuxiliary,
  markPendingAuxiliaryCoverage,
  markPendingLatePrimaryCoverage,
  peekLatePrimaryPairsToSettle,
  hasPendingAuxiliaryCoverage,
  clearPendingAuxiliaryCoverage,
  clearPendingAuxiliaryPairIfSame,
  isForeignDrainedPair,
  hasNewerLatePublication,
  settleDrainedPendingPair,
  drainPendingAuxiliaryCoverage,
  pendingAuxiliaryCoverageSize,
  drainPendingAuxCapEvictedCount,
  recordNapiFallbackCoverage,
  napiFallbackCoveredSince,
  resetPendingAuxiliaryCoverage,
  bumpDiagnosticsVersion,
  rebaselineForRulesRefresh,
  publicationCountsForPath,
  diagnosticsPublishedAtForPath,
  clearDiagnosticsForPath,
  pullDiagnosticSources,
  rankFilesByReverseDependencyCentrality,
  buildReverseDependencyIndexFromGraph,
  loadReverseDependencyIndexFromSnapshot,
  getReverseDepsFromIndex,
  buildScopeKey,
  buildProbeScopeKey,
  createWorkspaceDiagnosticsCacheContext,
  LspRequestTimeoutError,
  isLspRequestTimeoutError,
  setLspWireTap,
  INITIALIZE_TIMEOUT_MS,
  CLIENT_CAPABILITIES,
  MAX_INCREMENTAL_TEXT_RETAINED_ENTRIES,
  MAX_INCREMENTAL_TEXT_RETAINED_BYTES,
  getLspDocumentTextRetentionSnapshot,
  killProcessTree,
  stripDiagnosticNoiseLines,
  diagnosticsVersionForPath,
  applyDynamicCapabilities,
  resolveConfigurationSection,
  MAX_TRACKED_SERVER_MESSAGES,
  isConfigLoadFailureMessage,
  noteServerShowMessage,
  setupIncomingHandlers,
  clientRequestWorkspaceDiagnostics,
  noteReadinessGate,
  clientWaitForDiagnostics,
  handleNotifyExternalChange,
  handleNotifySave,
  handleNotifyOpen,
  handleNotifyChange,
  closeDocument,
  clientShutdown,
  navRequest,
  runServerCommand,
  runReadOnlyServerCommand,
  normalizeClientWorkspaceEdit,
  sentContentFor,
  hasNotifyInFlightFor,
  createLSPClient,
  isConnectionBusy
};
