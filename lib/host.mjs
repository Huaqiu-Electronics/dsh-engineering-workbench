import { createRequire } from "node:module";
import { execFile } from "node:child_process";
import { lstat, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { createRequire as createRequire$1 } from "module";
//#region \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
var __require = /* #__PURE__ */ (() => createRequire(import.meta.url))();
//#endregion
//#region ../../node_modules/.pnpm/@tracespace+xml-id@4.2.7/node_modules/@tracespace/xml-id/index.js
var require_xml_id = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var START_CHAR = "_ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
	var CHAR = "-0123456789" + START_CHAR;
	var REPLACE_RE = new RegExp("^[^" + START_CHAR + "]|[^\\" + CHAR + "]", "g");
	var DEFAULT_RANDOM_LENGTH = 12;
	module.exports = {
		random,
		sanitize,
		ensure
	};
	function random(length) {
		length = length || DEFAULT_RANDOM_LENGTH;
		return _getRandomString(1, START_CHAR) + _getRandomString(length - 1, CHAR);
	}
	function sanitize(source) {
		return source.replace(REPLACE_RE, "_");
	}
	function ensure(maybeId, length) {
		return typeof maybeId === "string" ? sanitize(maybeId) : random(length);
	}
	function _getRandomString(length, alphabet) {
		var abLength = alphabet.length;
		var result = "";
		while (length > 0) {
			length--;
			result += alphabet[Math.floor(Math.random() * abLength)];
		}
		return result;
	}
}));
//#endregion
//#region ../../node_modules/.pnpm/lodash.isfinite@3.3.2/node_modules/lodash.isfinite/index.js
var require_lodash_isfinite = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* lodash (Custom Build) <https://lodash.com/>
	* Build: `lodash modularize exports="npm" -o ./`
	* Copyright jQuery Foundation and other contributors <https://jquery.org/>
	* Released under MIT license <https://lodash.com/license>
	* Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
	* Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
	*/
	/** Detect free variable `global` from Node.js. */
	var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
	/** Detect free variable `self`. */
	var freeSelf = typeof self == "object" && self && self.Object === Object && self;
	var nativeIsFinite = (freeGlobal || freeSelf || Function("return this")()).isFinite;
	/**
	* Checks if `value` is a finite primitive number.
	*
	* **Note:** This method is based on
	* [`Number.isFinite`](https://mdn.io/Number/isFinite).
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a finite number,
	*  else `false`.
	* @example
	*
	* _.isFinite(3);
	* // => true
	*
	* _.isFinite(Number.MIN_VALUE);
	* // => true
	*
	* _.isFinite(Infinity);
	* // => false
	*
	* _.isFinite('3');
	* // => false
	*/
	function isFinite(value) {
		return typeof value == "number" && nativeIsFinite(value);
	}
	module.exports = isFinite;
}));
//#endregion
//#region ../../node_modules/.pnpm/inherits@2.0.4/node_modules/inherits/inherits_browser.js
var require_inherits_browser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	if (typeof Object.create === "function") module.exports = function inherits(ctor, superCtor) {
		if (superCtor) {
			ctor.super_ = superCtor;
			ctor.prototype = Object.create(superCtor.prototype, { constructor: {
				value: ctor,
				enumerable: false,
				writable: true,
				configurable: true
			} });
		}
	};
	else module.exports = function inherits(ctor, superCtor) {
		if (superCtor) {
			ctor.super_ = superCtor;
			var TempCtor = function() {};
			TempCtor.prototype = superCtor.prototype;
			ctor.prototype = new TempCtor();
			ctor.prototype.constructor = ctor;
		}
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/inherits@2.0.4/node_modules/inherits/inherits.js
var require_inherits = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	try {
		var util = __require("util");
		/* istanbul ignore next */
		if (typeof util.inherits !== "function") throw "";
		module.exports = util.inherits;
	} catch (e) {
		/* istanbul ignore next */
		module.exports = require_inherits_browser();
	}
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/stream.js
var require_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = __require("stream");
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/buffer_list.js
var require_buffer_list = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function ownKeys(object, enumerableOnly) {
		var keys = Object.keys(object);
		if (Object.getOwnPropertySymbols) {
			var symbols = Object.getOwnPropertySymbols(object);
			enumerableOnly && (symbols = symbols.filter(function(sym) {
				return Object.getOwnPropertyDescriptor(object, sym).enumerable;
			})), keys.push.apply(keys, symbols);
		}
		return keys;
	}
	function _objectSpread(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = null != arguments[i] ? arguments[i] : {};
			i % 2 ? ownKeys(Object(source), !0).forEach(function(key) {
				_defineProperty(target, key, source[key]);
			}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function(key) {
				Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
			});
		}
		return target;
	}
	function _defineProperty(obj, key, value) {
		key = _toPropertyKey(key);
		if (key in obj) Object.defineProperty(obj, key, {
			value,
			enumerable: true,
			configurable: true,
			writable: true
		});
		else obj[key] = value;
		return obj;
	}
	function _classCallCheck(instance, Constructor) {
		if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
	}
	function _defineProperties(target, props) {
		for (var i = 0; i < props.length; i++) {
			var descriptor = props[i];
			descriptor.enumerable = descriptor.enumerable || false;
			descriptor.configurable = true;
			if ("value" in descriptor) descriptor.writable = true;
			Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
		}
	}
	function _createClass(Constructor, protoProps, staticProps) {
		if (protoProps) _defineProperties(Constructor.prototype, protoProps);
		if (staticProps) _defineProperties(Constructor, staticProps);
		Object.defineProperty(Constructor, "prototype", { writable: false });
		return Constructor;
	}
	function _toPropertyKey(arg) {
		var key = _toPrimitive(arg, "string");
		return typeof key === "symbol" ? key : String(key);
	}
	function _toPrimitive(input, hint) {
		if (typeof input !== "object" || input === null) return input;
		var prim = input[Symbol.toPrimitive];
		if (prim !== void 0) {
			var res = prim.call(input, hint || "default");
			if (typeof res !== "object") return res;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return (hint === "string" ? String : Number)(input);
	}
	var Buffer$3 = __require("buffer").Buffer;
	var inspect = __require("util").inspect;
	var custom = inspect && inspect.custom || "inspect";
	function copyBuffer(src, target, offset) {
		Buffer$3.prototype.copy.call(src, target, offset);
	}
	module.exports = /*#__PURE__*/ function() {
		function BufferList() {
			_classCallCheck(this, BufferList);
			this.head = null;
			this.tail = null;
			this.length = 0;
		}
		_createClass(BufferList, [
			{
				key: "push",
				value: function push(v) {
					var entry = {
						data: v,
						next: null
					};
					if (this.length > 0) this.tail.next = entry;
					else this.head = entry;
					this.tail = entry;
					++this.length;
				}
			},
			{
				key: "unshift",
				value: function unshift(v) {
					var entry = {
						data: v,
						next: this.head
					};
					if (this.length === 0) this.tail = entry;
					this.head = entry;
					++this.length;
				}
			},
			{
				key: "shift",
				value: function shift() {
					if (this.length === 0) return;
					var ret = this.head.data;
					if (this.length === 1) this.head = this.tail = null;
					else this.head = this.head.next;
					--this.length;
					return ret;
				}
			},
			{
				key: "clear",
				value: function clear() {
					this.head = this.tail = null;
					this.length = 0;
				}
			},
			{
				key: "join",
				value: function join(s) {
					if (this.length === 0) return "";
					var p = this.head;
					var ret = "" + p.data;
					while (p = p.next) ret += s + p.data;
					return ret;
				}
			},
			{
				key: "concat",
				value: function concat(n) {
					if (this.length === 0) return Buffer$3.alloc(0);
					var ret = Buffer$3.allocUnsafe(n >>> 0);
					var p = this.head;
					var i = 0;
					while (p) {
						copyBuffer(p.data, ret, i);
						i += p.data.length;
						p = p.next;
					}
					return ret;
				}
			},
			{
				key: "consume",
				value: function consume(n, hasStrings) {
					var ret;
					if (n < this.head.data.length) {
						ret = this.head.data.slice(0, n);
						this.head.data = this.head.data.slice(n);
					} else if (n === this.head.data.length) ret = this.shift();
					else ret = hasStrings ? this._getString(n) : this._getBuffer(n);
					return ret;
				}
			},
			{
				key: "first",
				value: function first() {
					return this.head.data;
				}
			},
			{
				key: "_getString",
				value: function _getString(n) {
					var p = this.head;
					var c = 1;
					var ret = p.data;
					n -= ret.length;
					while (p = p.next) {
						var str = p.data;
						var nb = n > str.length ? str.length : n;
						if (nb === str.length) ret += str;
						else ret += str.slice(0, n);
						n -= nb;
						if (n === 0) {
							if (nb === str.length) {
								++c;
								if (p.next) this.head = p.next;
								else this.head = this.tail = null;
							} else {
								this.head = p;
								p.data = str.slice(nb);
							}
							break;
						}
						++c;
					}
					this.length -= c;
					return ret;
				}
			},
			{
				key: "_getBuffer",
				value: function _getBuffer(n) {
					var ret = Buffer$3.allocUnsafe(n);
					var p = this.head;
					var c = 1;
					p.data.copy(ret);
					n -= p.data.length;
					while (p = p.next) {
						var buf = p.data;
						var nb = n > buf.length ? buf.length : n;
						buf.copy(ret, ret.length - n, 0, nb);
						n -= nb;
						if (n === 0) {
							if (nb === buf.length) {
								++c;
								if (p.next) this.head = p.next;
								else this.head = this.tail = null;
							} else {
								this.head = p;
								p.data = buf.slice(nb);
							}
							break;
						}
						++c;
					}
					this.length -= c;
					return ret;
				}
			},
			{
				key: custom,
				value: function value(_, options) {
					return inspect(this, _objectSpread(_objectSpread({}, options), {}, {
						depth: 0,
						customInspect: false
					}));
				}
			}
		]);
		return BufferList;
	}();
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/destroy.js
var require_destroy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function destroy(err, cb) {
		var _this = this;
		var readableDestroyed = this._readableState && this._readableState.destroyed;
		var writableDestroyed = this._writableState && this._writableState.destroyed;
		if (readableDestroyed || writableDestroyed) {
			if (cb) cb(err);
			else if (err) {
				if (!this._writableState) process.nextTick(emitErrorNT, this, err);
				else if (!this._writableState.errorEmitted) {
					this._writableState.errorEmitted = true;
					process.nextTick(emitErrorNT, this, err);
				}
			}
			return this;
		}
		if (this._readableState) this._readableState.destroyed = true;
		if (this._writableState) this._writableState.destroyed = true;
		this._destroy(err || null, function(err) {
			if (!cb && err) {
				if (!_this._writableState) process.nextTick(emitErrorAndCloseNT, _this, err);
				else if (!_this._writableState.errorEmitted) {
					_this._writableState.errorEmitted = true;
					process.nextTick(emitErrorAndCloseNT, _this, err);
				} else process.nextTick(emitCloseNT, _this);
			} else if (cb) {
				process.nextTick(emitCloseNT, _this);
				cb(err);
			} else process.nextTick(emitCloseNT, _this);
		});
		return this;
	}
	function emitErrorAndCloseNT(self, err) {
		emitErrorNT(self, err);
		emitCloseNT(self);
	}
	function emitCloseNT(self) {
		if (self._writableState && !self._writableState.emitClose) return;
		if (self._readableState && !self._readableState.emitClose) return;
		self.emit("close");
	}
	function undestroy() {
		if (this._readableState) {
			this._readableState.destroyed = false;
			this._readableState.reading = false;
			this._readableState.ended = false;
			this._readableState.endEmitted = false;
		}
		if (this._writableState) {
			this._writableState.destroyed = false;
			this._writableState.ended = false;
			this._writableState.ending = false;
			this._writableState.finalCalled = false;
			this._writableState.prefinished = false;
			this._writableState.finished = false;
			this._writableState.errorEmitted = false;
		}
	}
	function emitErrorNT(self, err) {
		self.emit("error", err);
	}
	function errorOrDestroy(stream, err) {
		var rState = stream._readableState;
		var wState = stream._writableState;
		if (rState && rState.autoDestroy || wState && wState.autoDestroy) stream.destroy(err);
		else stream.emit("error", err);
	}
	module.exports = {
		destroy,
		undestroy,
		errorOrDestroy
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/errors.js
var require_errors = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const codes = {};
	function createErrorType(code, message, Base) {
		if (!Base) Base = Error;
		function getMessage(arg1, arg2, arg3) {
			if (typeof message === "string") return message;
			else return message(arg1, arg2, arg3);
		}
		class NodeError extends Base {
			constructor(arg1, arg2, arg3) {
				super(getMessage(arg1, arg2, arg3));
			}
		}
		NodeError.prototype.name = Base.name;
		NodeError.prototype.code = code;
		codes[code] = NodeError;
	}
	function oneOf(expected, thing) {
		if (Array.isArray(expected)) {
			const len = expected.length;
			expected = expected.map((i) => String(i));
			if (len > 2) return `one of ${thing} ${expected.slice(0, len - 1).join(", ")}, or ` + expected[len - 1];
			else if (len === 2) return `one of ${thing} ${expected[0]} or ${expected[1]}`;
			else return `of ${thing} ${expected[0]}`;
		} else return `of ${thing} ${String(expected)}`;
	}
	function startsWith(str, search, pos) {
		return str.substr(!pos || pos < 0 ? 0 : +pos, search.length) === search;
	}
	function endsWith(str, search, this_len) {
		if (this_len === void 0 || this_len > str.length) this_len = str.length;
		return str.substring(this_len - search.length, this_len) === search;
	}
	function includes(str, search, start) {
		if (typeof start !== "number") start = 0;
		if (start + search.length > str.length) return false;
		else return str.indexOf(search, start) !== -1;
	}
	createErrorType("ERR_INVALID_OPT_VALUE", function(name, value) {
		return "The value \"" + value + "\" is invalid for option \"" + name + "\"";
	}, TypeError);
	createErrorType("ERR_INVALID_ARG_TYPE", function(name, expected, actual) {
		let determiner;
		if (typeof expected === "string" && startsWith(expected, "not ")) {
			determiner = "must not be";
			expected = expected.replace(/^not /, "");
		} else determiner = "must be";
		let msg;
		if (endsWith(name, " argument")) msg = `The ${name} ${determiner} ${oneOf(expected, "type")}`;
		else msg = `The "${name}" ${includes(name, ".") ? "property" : "argument"} ${determiner} ${oneOf(expected, "type")}`;
		msg += `. Received type ${typeof actual}`;
		return msg;
	}, TypeError);
	createErrorType("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF");
	createErrorType("ERR_METHOD_NOT_IMPLEMENTED", function(name) {
		return "The " + name + " method is not implemented";
	});
	createErrorType("ERR_STREAM_PREMATURE_CLOSE", "Premature close");
	createErrorType("ERR_STREAM_DESTROYED", function(name) {
		return "Cannot call " + name + " after a stream was destroyed";
	});
	createErrorType("ERR_MULTIPLE_CALLBACK", "Callback called multiple times");
	createErrorType("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable");
	createErrorType("ERR_STREAM_WRITE_AFTER_END", "write after end");
	createErrorType("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError);
	createErrorType("ERR_UNKNOWN_ENCODING", function(arg) {
		return "Unknown encoding: " + arg;
	}, TypeError);
	createErrorType("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event");
	module.exports.codes = codes;
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/state.js
var require_state = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ERR_INVALID_OPT_VALUE = require_errors().codes.ERR_INVALID_OPT_VALUE;
	function highWaterMarkFrom(options, isDuplex, duplexKey) {
		return options.highWaterMark != null ? options.highWaterMark : isDuplex ? options[duplexKey] : null;
	}
	function getHighWaterMark(state, options, duplexKey, isDuplex) {
		var hwm = highWaterMarkFrom(options, isDuplex, duplexKey);
		if (hwm != null) {
			if (!(isFinite(hwm) && Math.floor(hwm) === hwm) || hwm < 0) throw new ERR_INVALID_OPT_VALUE(isDuplex ? duplexKey : "highWaterMark", hwm);
			return Math.floor(hwm);
		}
		return state.objectMode ? 16 : 16384;
	}
	module.exports = { getHighWaterMark };
}));
//#endregion
//#region ../../node_modules/.pnpm/util-deprecate@1.0.2/node_modules/util-deprecate/node.js
var require_node = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* For Node.js, simply re-export the core `util.deprecate` function.
	*/
	module.exports = __require("util").deprecate;
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/_stream_writable.js
var require__stream_writable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Writable;
	function CorkedRequest(state) {
		var _this = this;
		this.next = null;
		this.entry = null;
		this.finish = function() {
			onCorkedFinish(_this, state);
		};
	}
	var Duplex;
	Writable.WritableState = WritableState;
	var internalUtil = { deprecate: require_node() };
	var Stream = require_stream();
	var Buffer$2 = __require("buffer").Buffer;
	var OurUint8Array = (typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : {}).Uint8Array || function() {};
	function _uint8ArrayToBuffer(chunk) {
		return Buffer$2.from(chunk);
	}
	function _isUint8Array(obj) {
		return Buffer$2.isBuffer(obj) || obj instanceof OurUint8Array;
	}
	var destroyImpl = require_destroy();
	var getHighWaterMark = require_state().getHighWaterMark;
	var _require$codes = require_errors().codes;
	var ERR_INVALID_ARG_TYPE = _require$codes.ERR_INVALID_ARG_TYPE;
	var ERR_METHOD_NOT_IMPLEMENTED = _require$codes.ERR_METHOD_NOT_IMPLEMENTED;
	var ERR_MULTIPLE_CALLBACK = _require$codes.ERR_MULTIPLE_CALLBACK;
	var ERR_STREAM_CANNOT_PIPE = _require$codes.ERR_STREAM_CANNOT_PIPE;
	var ERR_STREAM_DESTROYED = _require$codes.ERR_STREAM_DESTROYED;
	var ERR_STREAM_NULL_VALUES = _require$codes.ERR_STREAM_NULL_VALUES;
	var ERR_STREAM_WRITE_AFTER_END = _require$codes.ERR_STREAM_WRITE_AFTER_END;
	var ERR_UNKNOWN_ENCODING = _require$codes.ERR_UNKNOWN_ENCODING;
	var errorOrDestroy = destroyImpl.errorOrDestroy;
	require_inherits()(Writable, Stream);
	function nop() {}
	function WritableState(options, stream, isDuplex) {
		Duplex = Duplex || require__stream_duplex();
		options = options || {};
		if (typeof isDuplex !== "boolean") isDuplex = stream instanceof Duplex;
		this.objectMode = !!options.objectMode;
		if (isDuplex) this.objectMode = this.objectMode || !!options.writableObjectMode;
		this.highWaterMark = getHighWaterMark(this, options, "writableHighWaterMark", isDuplex);
		this.finalCalled = false;
		this.needDrain = false;
		this.ending = false;
		this.ended = false;
		this.finished = false;
		this.destroyed = false;
		var noDecode = options.decodeStrings === false;
		this.decodeStrings = !noDecode;
		this.defaultEncoding = options.defaultEncoding || "utf8";
		this.length = 0;
		this.writing = false;
		this.corked = 0;
		this.sync = true;
		this.bufferProcessing = false;
		this.onwrite = function(er) {
			onwrite(stream, er);
		};
		this.writecb = null;
		this.writelen = 0;
		this.bufferedRequest = null;
		this.lastBufferedRequest = null;
		this.pendingcb = 0;
		this.prefinished = false;
		this.errorEmitted = false;
		this.emitClose = options.emitClose !== false;
		this.autoDestroy = !!options.autoDestroy;
		this.bufferedRequestCount = 0;
		this.corkedRequestsFree = new CorkedRequest(this);
	}
	WritableState.prototype.getBuffer = function getBuffer() {
		var current = this.bufferedRequest;
		var out = [];
		while (current) {
			out.push(current);
			current = current.next;
		}
		return out;
	};
	(function() {
		try {
			Object.defineProperty(WritableState.prototype, "buffer", { get: internalUtil.deprecate(function writableStateBufferGetter() {
				return this.getBuffer();
			}, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003") });
		} catch (_) {}
	})();
	var realHasInstance;
	if (typeof Symbol === "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] === "function") {
		realHasInstance = Function.prototype[Symbol.hasInstance];
		Object.defineProperty(Writable, Symbol.hasInstance, { value: function value(object) {
			if (realHasInstance.call(this, object)) return true;
			if (this !== Writable) return false;
			return object && object._writableState instanceof WritableState;
		} });
	} else realHasInstance = function realHasInstance(object) {
		return object instanceof this;
	};
	function Writable(options) {
		Duplex = Duplex || require__stream_duplex();
		var isDuplex = this instanceof Duplex;
		if (!isDuplex && !realHasInstance.call(Writable, this)) return new Writable(options);
		this._writableState = new WritableState(options, this, isDuplex);
		this.writable = true;
		if (options) {
			if (typeof options.write === "function") this._write = options.write;
			if (typeof options.writev === "function") this._writev = options.writev;
			if (typeof options.destroy === "function") this._destroy = options.destroy;
			if (typeof options.final === "function") this._final = options.final;
		}
		Stream.call(this);
	}
	Writable.prototype.pipe = function() {
		errorOrDestroy(this, new ERR_STREAM_CANNOT_PIPE());
	};
	function writeAfterEnd(stream, cb) {
		var er = new ERR_STREAM_WRITE_AFTER_END();
		errorOrDestroy(stream, er);
		process.nextTick(cb, er);
	}
	function validChunk(stream, state, chunk, cb) {
		var er;
		if (chunk === null) er = new ERR_STREAM_NULL_VALUES();
		else if (typeof chunk !== "string" && !state.objectMode) er = new ERR_INVALID_ARG_TYPE("chunk", ["string", "Buffer"], chunk);
		if (er) {
			errorOrDestroy(stream, er);
			process.nextTick(cb, er);
			return false;
		}
		return true;
	}
	Writable.prototype.write = function(chunk, encoding, cb) {
		var state = this._writableState;
		var ret = false;
		var isBuf = !state.objectMode && _isUint8Array(chunk);
		if (isBuf && !Buffer$2.isBuffer(chunk)) chunk = _uint8ArrayToBuffer(chunk);
		if (typeof encoding === "function") {
			cb = encoding;
			encoding = null;
		}
		if (isBuf) encoding = "buffer";
		else if (!encoding) encoding = state.defaultEncoding;
		if (typeof cb !== "function") cb = nop;
		if (state.ending) writeAfterEnd(this, cb);
		else if (isBuf || validChunk(this, state, chunk, cb)) {
			state.pendingcb++;
			ret = writeOrBuffer(this, state, isBuf, chunk, encoding, cb);
		}
		return ret;
	};
	Writable.prototype.cork = function() {
		this._writableState.corked++;
	};
	Writable.prototype.uncork = function() {
		var state = this._writableState;
		if (state.corked) {
			state.corked--;
			if (!state.writing && !state.corked && !state.bufferProcessing && state.bufferedRequest) clearBuffer(this, state);
		}
	};
	Writable.prototype.setDefaultEncoding = function setDefaultEncoding(encoding) {
		if (typeof encoding === "string") encoding = encoding.toLowerCase();
		if (!([
			"hex",
			"utf8",
			"utf-8",
			"ascii",
			"binary",
			"base64",
			"ucs2",
			"ucs-2",
			"utf16le",
			"utf-16le",
			"raw"
		].indexOf((encoding + "").toLowerCase()) > -1)) throw new ERR_UNKNOWN_ENCODING(encoding);
		this._writableState.defaultEncoding = encoding;
		return this;
	};
	Object.defineProperty(Writable.prototype, "writableBuffer", {
		enumerable: false,
		get: function get() {
			return this._writableState && this._writableState.getBuffer();
		}
	});
	function decodeChunk(state, chunk, encoding) {
		if (!state.objectMode && state.decodeStrings !== false && typeof chunk === "string") chunk = Buffer$2.from(chunk, encoding);
		return chunk;
	}
	Object.defineProperty(Writable.prototype, "writableHighWaterMark", {
		enumerable: false,
		get: function get() {
			return this._writableState.highWaterMark;
		}
	});
	function writeOrBuffer(stream, state, isBuf, chunk, encoding, cb) {
		if (!isBuf) {
			var newChunk = decodeChunk(state, chunk, encoding);
			if (chunk !== newChunk) {
				isBuf = true;
				encoding = "buffer";
				chunk = newChunk;
			}
		}
		var len = state.objectMode ? 1 : chunk.length;
		state.length += len;
		var ret = state.length < state.highWaterMark;
		if (!ret) state.needDrain = true;
		if (state.writing || state.corked) {
			var last = state.lastBufferedRequest;
			state.lastBufferedRequest = {
				chunk,
				encoding,
				isBuf,
				callback: cb,
				next: null
			};
			if (last) last.next = state.lastBufferedRequest;
			else state.bufferedRequest = state.lastBufferedRequest;
			state.bufferedRequestCount += 1;
		} else doWrite(stream, state, false, len, chunk, encoding, cb);
		return ret;
	}
	function doWrite(stream, state, writev, len, chunk, encoding, cb) {
		state.writelen = len;
		state.writecb = cb;
		state.writing = true;
		state.sync = true;
		if (state.destroyed) state.onwrite(new ERR_STREAM_DESTROYED("write"));
		else if (writev) stream._writev(chunk, state.onwrite);
		else stream._write(chunk, encoding, state.onwrite);
		state.sync = false;
	}
	function onwriteError(stream, state, sync, er, cb) {
		--state.pendingcb;
		if (sync) {
			process.nextTick(cb, er);
			process.nextTick(finishMaybe, stream, state);
			stream._writableState.errorEmitted = true;
			errorOrDestroy(stream, er);
		} else {
			cb(er);
			stream._writableState.errorEmitted = true;
			errorOrDestroy(stream, er);
			finishMaybe(stream, state);
		}
	}
	function onwriteStateUpdate(state) {
		state.writing = false;
		state.writecb = null;
		state.length -= state.writelen;
		state.writelen = 0;
	}
	function onwrite(stream, er) {
		var state = stream._writableState;
		var sync = state.sync;
		var cb = state.writecb;
		if (typeof cb !== "function") throw new ERR_MULTIPLE_CALLBACK();
		onwriteStateUpdate(state);
		if (er) onwriteError(stream, state, sync, er, cb);
		else {
			var finished = needFinish(state) || stream.destroyed;
			if (!finished && !state.corked && !state.bufferProcessing && state.bufferedRequest) clearBuffer(stream, state);
			if (sync) process.nextTick(afterWrite, stream, state, finished, cb);
			else afterWrite(stream, state, finished, cb);
		}
	}
	function afterWrite(stream, state, finished, cb) {
		if (!finished) onwriteDrain(stream, state);
		state.pendingcb--;
		cb();
		finishMaybe(stream, state);
	}
	function onwriteDrain(stream, state) {
		if (state.length === 0 && state.needDrain) {
			state.needDrain = false;
			stream.emit("drain");
		}
	}
	function clearBuffer(stream, state) {
		state.bufferProcessing = true;
		var entry = state.bufferedRequest;
		if (stream._writev && entry && entry.next) {
			var l = state.bufferedRequestCount;
			var buffer = new Array(l);
			var holder = state.corkedRequestsFree;
			holder.entry = entry;
			var count = 0;
			var allBuffers = true;
			while (entry) {
				buffer[count] = entry;
				if (!entry.isBuf) allBuffers = false;
				entry = entry.next;
				count += 1;
			}
			buffer.allBuffers = allBuffers;
			doWrite(stream, state, true, state.length, buffer, "", holder.finish);
			state.pendingcb++;
			state.lastBufferedRequest = null;
			if (holder.next) {
				state.corkedRequestsFree = holder.next;
				holder.next = null;
			} else state.corkedRequestsFree = new CorkedRequest(state);
			state.bufferedRequestCount = 0;
		} else {
			while (entry) {
				var chunk = entry.chunk;
				var encoding = entry.encoding;
				var cb = entry.callback;
				doWrite(stream, state, false, state.objectMode ? 1 : chunk.length, chunk, encoding, cb);
				entry = entry.next;
				state.bufferedRequestCount--;
				if (state.writing) break;
			}
			if (entry === null) state.lastBufferedRequest = null;
		}
		state.bufferedRequest = entry;
		state.bufferProcessing = false;
	}
	Writable.prototype._write = function(chunk, encoding, cb) {
		cb(new ERR_METHOD_NOT_IMPLEMENTED("_write()"));
	};
	Writable.prototype._writev = null;
	Writable.prototype.end = function(chunk, encoding, cb) {
		var state = this._writableState;
		if (typeof chunk === "function") {
			cb = chunk;
			chunk = null;
			encoding = null;
		} else if (typeof encoding === "function") {
			cb = encoding;
			encoding = null;
		}
		if (chunk !== null && chunk !== void 0) this.write(chunk, encoding);
		if (state.corked) {
			state.corked = 1;
			this.uncork();
		}
		if (!state.ending) endWritable(this, state, cb);
		return this;
	};
	Object.defineProperty(Writable.prototype, "writableLength", {
		enumerable: false,
		get: function get() {
			return this._writableState.length;
		}
	});
	function needFinish(state) {
		return state.ending && state.length === 0 && state.bufferedRequest === null && !state.finished && !state.writing;
	}
	function callFinal(stream, state) {
		stream._final(function(err) {
			state.pendingcb--;
			if (err) errorOrDestroy(stream, err);
			state.prefinished = true;
			stream.emit("prefinish");
			finishMaybe(stream, state);
		});
	}
	function prefinish(stream, state) {
		if (!state.prefinished && !state.finalCalled) {
			if (typeof stream._final === "function" && !state.destroyed) {
				state.pendingcb++;
				state.finalCalled = true;
				process.nextTick(callFinal, stream, state);
			} else {
				state.prefinished = true;
				stream.emit("prefinish");
			}
		}
	}
	function finishMaybe(stream, state) {
		var need = needFinish(state);
		if (need) {
			prefinish(stream, state);
			if (state.pendingcb === 0) {
				state.finished = true;
				stream.emit("finish");
				if (state.autoDestroy) {
					var rState = stream._readableState;
					if (!rState || rState.autoDestroy && rState.endEmitted) stream.destroy();
				}
			}
		}
		return need;
	}
	function endWritable(stream, state, cb) {
		state.ending = true;
		finishMaybe(stream, state);
		if (cb) {
			if (state.finished) process.nextTick(cb);
			else stream.once("finish", cb);
		}
		state.ended = true;
		stream.writable = false;
	}
	function onCorkedFinish(corkReq, state, err) {
		var entry = corkReq.entry;
		corkReq.entry = null;
		while (entry) {
			var cb = entry.callback;
			state.pendingcb--;
			cb(err);
			entry = entry.next;
		}
		state.corkedRequestsFree.next = corkReq;
	}
	Object.defineProperty(Writable.prototype, "destroyed", {
		enumerable: false,
		get: function get() {
			if (this._writableState === void 0) return false;
			return this._writableState.destroyed;
		},
		set: function set(value) {
			if (!this._writableState) return;
			this._writableState.destroyed = value;
		}
	});
	Writable.prototype.destroy = destroyImpl.destroy;
	Writable.prototype._undestroy = destroyImpl.undestroy;
	Writable.prototype._destroy = function(err, cb) {
		cb(err);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/_stream_duplex.js
var require__stream_duplex = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var objectKeys = Object.keys || function(obj) {
		var keys = [];
		for (var key in obj) keys.push(key);
		return keys;
	};
	module.exports = Duplex;
	var Readable = require__stream_readable();
	var Writable = require__stream_writable();
	require_inherits()(Duplex, Readable);
	var keys = objectKeys(Writable.prototype);
	for (var v = 0; v < keys.length; v++) {
		var method = keys[v];
		if (!Duplex.prototype[method]) Duplex.prototype[method] = Writable.prototype[method];
	}
	function Duplex(options) {
		if (!(this instanceof Duplex)) return new Duplex(options);
		Readable.call(this, options);
		Writable.call(this, options);
		this.allowHalfOpen = true;
		if (options) {
			if (options.readable === false) this.readable = false;
			if (options.writable === false) this.writable = false;
			if (options.allowHalfOpen === false) {
				this.allowHalfOpen = false;
				this.once("end", onend);
			}
		}
	}
	Object.defineProperty(Duplex.prototype, "writableHighWaterMark", {
		enumerable: false,
		get: function get() {
			return this._writableState.highWaterMark;
		}
	});
	Object.defineProperty(Duplex.prototype, "writableBuffer", {
		enumerable: false,
		get: function get() {
			return this._writableState && this._writableState.getBuffer();
		}
	});
	Object.defineProperty(Duplex.prototype, "writableLength", {
		enumerable: false,
		get: function get() {
			return this._writableState.length;
		}
	});
	function onend() {
		if (this._writableState.ended) return;
		process.nextTick(onEndNT, this);
	}
	function onEndNT(self) {
		self.end();
	}
	Object.defineProperty(Duplex.prototype, "destroyed", {
		enumerable: false,
		get: function get() {
			if (this._readableState === void 0 || this._writableState === void 0) return false;
			return this._readableState.destroyed && this._writableState.destroyed;
		},
		set: function set(value) {
			if (this._readableState === void 0 || this._writableState === void 0) return;
			this._readableState.destroyed = value;
			this._writableState.destroyed = value;
		}
	});
}));
//#endregion
//#region ../../node_modules/.pnpm/safe-buffer@5.1.2/node_modules/safe-buffer/index.js
var require_safe_buffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var buffer = __require("buffer");
	var Buffer = buffer.Buffer;
	function copyProps(src, dst) {
		for (var key in src) dst[key] = src[key];
	}
	if (Buffer.from && Buffer.alloc && Buffer.allocUnsafe && Buffer.allocUnsafeSlow) module.exports = buffer;
	else {
		copyProps(buffer, exports);
		exports.Buffer = SafeBuffer;
	}
	function SafeBuffer(arg, encodingOrOffset, length) {
		return Buffer(arg, encodingOrOffset, length);
	}
	copyProps(Buffer, SafeBuffer);
	SafeBuffer.from = function(arg, encodingOrOffset, length) {
		if (typeof arg === "number") throw new TypeError("Argument must not be a number");
		return Buffer(arg, encodingOrOffset, length);
	};
	SafeBuffer.alloc = function(size, fill, encoding) {
		if (typeof size !== "number") throw new TypeError("Argument must be a number");
		var buf = Buffer(size);
		if (fill !== void 0) {
			if (typeof encoding === "string") buf.fill(fill, encoding);
			else buf.fill(fill);
		} else buf.fill(0);
		return buf;
	};
	SafeBuffer.allocUnsafe = function(size) {
		if (typeof size !== "number") throw new TypeError("Argument must be a number");
		return Buffer(size);
	};
	SafeBuffer.allocUnsafeSlow = function(size) {
		if (typeof size !== "number") throw new TypeError("Argument must be a number");
		return buffer.SlowBuffer(size);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/string_decoder@1.1.1/node_modules/string_decoder/lib/string_decoder.js
var require_string_decoder = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Buffer = require_safe_buffer().Buffer;
	var isEncoding = Buffer.isEncoding || function(encoding) {
		encoding = "" + encoding;
		switch (encoding && encoding.toLowerCase()) {
			case "hex":
			case "utf8":
			case "utf-8":
			case "ascii":
			case "binary":
			case "base64":
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le":
			case "raw": return true;
			default: return false;
		}
	};
	function _normalizeEncoding(enc) {
		if (!enc) return "utf8";
		var retried;
		while (true) switch (enc) {
			case "utf8":
			case "utf-8": return "utf8";
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return "utf16le";
			case "latin1":
			case "binary": return "latin1";
			case "base64":
			case "ascii":
			case "hex": return enc;
			default:
				if (retried) return;
				enc = ("" + enc).toLowerCase();
				retried = true;
		}
	}
	function normalizeEncoding(enc) {
		var nenc = _normalizeEncoding(enc);
		if (typeof nenc !== "string" && (Buffer.isEncoding === isEncoding || !isEncoding(enc))) throw new Error("Unknown encoding: " + enc);
		return nenc || enc;
	}
	exports.StringDecoder = StringDecoder;
	function StringDecoder(encoding) {
		this.encoding = normalizeEncoding(encoding);
		var nb;
		switch (this.encoding) {
			case "utf16le":
				this.text = utf16Text;
				this.end = utf16End;
				nb = 4;
				break;
			case "utf8":
				this.fillLast = utf8FillLast;
				nb = 4;
				break;
			case "base64":
				this.text = base64Text;
				this.end = base64End;
				nb = 3;
				break;
			default:
				this.write = simpleWrite;
				this.end = simpleEnd;
				return;
		}
		this.lastNeed = 0;
		this.lastTotal = 0;
		this.lastChar = Buffer.allocUnsafe(nb);
	}
	StringDecoder.prototype.write = function(buf) {
		if (buf.length === 0) return "";
		var r;
		var i;
		if (this.lastNeed) {
			r = this.fillLast(buf);
			if (r === void 0) return "";
			i = this.lastNeed;
			this.lastNeed = 0;
		} else i = 0;
		if (i < buf.length) return r ? r + this.text(buf, i) : this.text(buf, i);
		return r || "";
	};
	StringDecoder.prototype.end = utf8End;
	StringDecoder.prototype.text = utf8Text;
	StringDecoder.prototype.fillLast = function(buf) {
		if (this.lastNeed <= buf.length) {
			buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed);
			return this.lastChar.toString(this.encoding, 0, this.lastTotal);
		}
		buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, buf.length);
		this.lastNeed -= buf.length;
	};
	function utf8CheckByte(byte) {
		if (byte <= 127) return 0;
		else if (byte >> 5 === 6) return 2;
		else if (byte >> 4 === 14) return 3;
		else if (byte >> 3 === 30) return 4;
		return byte >> 6 === 2 ? -1 : -2;
	}
	function utf8CheckIncomplete(self, buf, i) {
		var j = buf.length - 1;
		if (j < i) return 0;
		var nb = utf8CheckByte(buf[j]);
		if (nb >= 0) {
			if (nb > 0) self.lastNeed = nb - 1;
			return nb;
		}
		if (--j < i || nb === -2) return 0;
		nb = utf8CheckByte(buf[j]);
		if (nb >= 0) {
			if (nb > 0) self.lastNeed = nb - 2;
			return nb;
		}
		if (--j < i || nb === -2) return 0;
		nb = utf8CheckByte(buf[j]);
		if (nb >= 0) {
			if (nb > 0) {
				if (nb === 2) nb = 0;
				else self.lastNeed = nb - 3;
			}
			return nb;
		}
		return 0;
	}
	function utf8CheckExtraBytes(self, buf, p) {
		if ((buf[0] & 192) !== 128) {
			self.lastNeed = 0;
			return "�";
		}
		if (self.lastNeed > 1 && buf.length > 1) {
			if ((buf[1] & 192) !== 128) {
				self.lastNeed = 1;
				return "�";
			}
			if (self.lastNeed > 2 && buf.length > 2) {
				if ((buf[2] & 192) !== 128) {
					self.lastNeed = 2;
					return "�";
				}
			}
		}
	}
	function utf8FillLast(buf) {
		var p = this.lastTotal - this.lastNeed;
		var r = utf8CheckExtraBytes(this, buf, p);
		if (r !== void 0) return r;
		if (this.lastNeed <= buf.length) {
			buf.copy(this.lastChar, p, 0, this.lastNeed);
			return this.lastChar.toString(this.encoding, 0, this.lastTotal);
		}
		buf.copy(this.lastChar, p, 0, buf.length);
		this.lastNeed -= buf.length;
	}
	function utf8Text(buf, i) {
		var total = utf8CheckIncomplete(this, buf, i);
		if (!this.lastNeed) return buf.toString("utf8", i);
		this.lastTotal = total;
		var end = buf.length - (total - this.lastNeed);
		buf.copy(this.lastChar, 0, end);
		return buf.toString("utf8", i, end);
	}
	function utf8End(buf) {
		var r = buf && buf.length ? this.write(buf) : "";
		if (this.lastNeed) return r + "�";
		return r;
	}
	function utf16Text(buf, i) {
		if ((buf.length - i) % 2 === 0) {
			var r = buf.toString("utf16le", i);
			if (r) {
				var c = r.charCodeAt(r.length - 1);
				if (c >= 55296 && c <= 56319) {
					this.lastNeed = 2;
					this.lastTotal = 4;
					this.lastChar[0] = buf[buf.length - 2];
					this.lastChar[1] = buf[buf.length - 1];
					return r.slice(0, -1);
				}
			}
			return r;
		}
		this.lastNeed = 1;
		this.lastTotal = 2;
		this.lastChar[0] = buf[buf.length - 1];
		return buf.toString("utf16le", i, buf.length - 1);
	}
	function utf16End(buf) {
		var r = buf && buf.length ? this.write(buf) : "";
		if (this.lastNeed) {
			var end = this.lastTotal - this.lastNeed;
			return r + this.lastChar.toString("utf16le", 0, end);
		}
		return r;
	}
	function base64Text(buf, i) {
		var n = (buf.length - i) % 3;
		if (n === 0) return buf.toString("base64", i);
		this.lastNeed = 3 - n;
		this.lastTotal = 3;
		if (n === 1) this.lastChar[0] = buf[buf.length - 1];
		else {
			this.lastChar[0] = buf[buf.length - 2];
			this.lastChar[1] = buf[buf.length - 1];
		}
		return buf.toString("base64", i, buf.length - n);
	}
	function base64End(buf) {
		var r = buf && buf.length ? this.write(buf) : "";
		if (this.lastNeed) return r + this.lastChar.toString("base64", 0, 3 - this.lastNeed);
		return r;
	}
	function simpleWrite(buf) {
		return buf.toString(this.encoding);
	}
	function simpleEnd(buf) {
		return buf && buf.length ? this.write(buf) : "";
	}
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/end-of-stream.js
var require_end_of_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ERR_STREAM_PREMATURE_CLOSE = require_errors().codes.ERR_STREAM_PREMATURE_CLOSE;
	function once(callback) {
		var called = false;
		return function() {
			if (called) return;
			called = true;
			for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
			callback.apply(this, args);
		};
	}
	function noop() {}
	function isRequest(stream) {
		return stream.setHeader && typeof stream.abort === "function";
	}
	function eos(stream, opts, callback) {
		if (typeof opts === "function") return eos(stream, null, opts);
		if (!opts) opts = {};
		callback = once(callback || noop);
		var readable = opts.readable || opts.readable !== false && stream.readable;
		var writable = opts.writable || opts.writable !== false && stream.writable;
		var onlegacyfinish = function onlegacyfinish() {
			if (!stream.writable) onfinish();
		};
		var writableEnded = stream._writableState && stream._writableState.finished;
		var onfinish = function onfinish() {
			writable = false;
			writableEnded = true;
			if (!readable) callback.call(stream);
		};
		var readableEnded = stream._readableState && stream._readableState.endEmitted;
		var onend = function onend() {
			readable = false;
			readableEnded = true;
			if (!writable) callback.call(stream);
		};
		var onerror = function onerror(err) {
			callback.call(stream, err);
		};
		var onclose = function onclose() {
			var err;
			if (readable && !readableEnded) {
				if (!stream._readableState || !stream._readableState.ended) err = new ERR_STREAM_PREMATURE_CLOSE();
				return callback.call(stream, err);
			}
			if (writable && !writableEnded) {
				if (!stream._writableState || !stream._writableState.ended) err = new ERR_STREAM_PREMATURE_CLOSE();
				return callback.call(stream, err);
			}
		};
		var onrequest = function onrequest() {
			stream.req.on("finish", onfinish);
		};
		if (isRequest(stream)) {
			stream.on("complete", onfinish);
			stream.on("abort", onclose);
			if (stream.req) onrequest();
			else stream.on("request", onrequest);
		} else if (writable && !stream._writableState) {
			stream.on("end", onlegacyfinish);
			stream.on("close", onlegacyfinish);
		}
		stream.on("end", onend);
		stream.on("finish", onfinish);
		if (opts.error !== false) stream.on("error", onerror);
		stream.on("close", onclose);
		return function() {
			stream.removeListener("complete", onfinish);
			stream.removeListener("abort", onclose);
			stream.removeListener("request", onrequest);
			if (stream.req) stream.req.removeListener("finish", onfinish);
			stream.removeListener("end", onlegacyfinish);
			stream.removeListener("close", onlegacyfinish);
			stream.removeListener("finish", onfinish);
			stream.removeListener("end", onend);
			stream.removeListener("error", onerror);
			stream.removeListener("close", onclose);
		};
	}
	module.exports = eos;
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/async_iterator.js
var require_async_iterator = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var _Object$setPrototypeO;
	function _defineProperty(obj, key, value) {
		key = _toPropertyKey(key);
		if (key in obj) Object.defineProperty(obj, key, {
			value,
			enumerable: true,
			configurable: true,
			writable: true
		});
		else obj[key] = value;
		return obj;
	}
	function _toPropertyKey(arg) {
		var key = _toPrimitive(arg, "string");
		return typeof key === "symbol" ? key : String(key);
	}
	function _toPrimitive(input, hint) {
		if (typeof input !== "object" || input === null) return input;
		var prim = input[Symbol.toPrimitive];
		if (prim !== void 0) {
			var res = prim.call(input, hint || "default");
			if (typeof res !== "object") return res;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return (hint === "string" ? String : Number)(input);
	}
	var finished = require_end_of_stream();
	var kLastResolve = Symbol("lastResolve");
	var kLastReject = Symbol("lastReject");
	var kError = Symbol("error");
	var kEnded = Symbol("ended");
	var kLastPromise = Symbol("lastPromise");
	var kHandlePromise = Symbol("handlePromise");
	var kStream = Symbol("stream");
	function createIterResult(value, done) {
		return {
			value,
			done
		};
	}
	function readAndResolve(iter) {
		var resolve = iter[kLastResolve];
		if (resolve !== null) {
			var data = iter[kStream].read();
			if (data !== null) {
				iter[kLastPromise] = null;
				iter[kLastResolve] = null;
				iter[kLastReject] = null;
				resolve(createIterResult(data, false));
			}
		}
	}
	function onReadable(iter) {
		process.nextTick(readAndResolve, iter);
	}
	function wrapForNext(lastPromise, iter) {
		return function(resolve, reject) {
			lastPromise.then(function() {
				if (iter[kEnded]) {
					resolve(createIterResult(void 0, true));
					return;
				}
				iter[kHandlePromise](resolve, reject);
			}, reject);
		};
	}
	var AsyncIteratorPrototype = Object.getPrototypeOf(function() {});
	var ReadableStreamAsyncIteratorPrototype = Object.setPrototypeOf((_Object$setPrototypeO = {
		get stream() {
			return this[kStream];
		},
		next: function next() {
			var _this = this;
			var error = this[kError];
			if (error !== null) return Promise.reject(error);
			if (this[kEnded]) return Promise.resolve(createIterResult(void 0, true));
			if (this[kStream].destroyed) return new Promise(function(resolve, reject) {
				process.nextTick(function() {
					if (_this[kError]) reject(_this[kError]);
					else resolve(createIterResult(void 0, true));
				});
			});
			var lastPromise = this[kLastPromise];
			var promise;
			if (lastPromise) promise = new Promise(wrapForNext(lastPromise, this));
			else {
				var data = this[kStream].read();
				if (data !== null) return Promise.resolve(createIterResult(data, false));
				promise = new Promise(this[kHandlePromise]);
			}
			this[kLastPromise] = promise;
			return promise;
		}
	}, _defineProperty(_Object$setPrototypeO, Symbol.asyncIterator, function() {
		return this;
	}), _defineProperty(_Object$setPrototypeO, "return", function _return() {
		var _this2 = this;
		return new Promise(function(resolve, reject) {
			_this2[kStream].destroy(null, function(err) {
				if (err) {
					reject(err);
					return;
				}
				resolve(createIterResult(void 0, true));
			});
		});
	}), _Object$setPrototypeO), AsyncIteratorPrototype);
	module.exports = function createReadableStreamAsyncIterator(stream) {
		var _Object$create;
		var iterator = Object.create(ReadableStreamAsyncIteratorPrototype, (_Object$create = {}, _defineProperty(_Object$create, kStream, {
			value: stream,
			writable: true
		}), _defineProperty(_Object$create, kLastResolve, {
			value: null,
			writable: true
		}), _defineProperty(_Object$create, kLastReject, {
			value: null,
			writable: true
		}), _defineProperty(_Object$create, kError, {
			value: null,
			writable: true
		}), _defineProperty(_Object$create, kEnded, {
			value: stream._readableState.endEmitted,
			writable: true
		}), _defineProperty(_Object$create, kHandlePromise, {
			value: function value(resolve, reject) {
				var data = iterator[kStream].read();
				if (data) {
					iterator[kLastPromise] = null;
					iterator[kLastResolve] = null;
					iterator[kLastReject] = null;
					resolve(createIterResult(data, false));
				} else {
					iterator[kLastResolve] = resolve;
					iterator[kLastReject] = reject;
				}
			},
			writable: true
		}), _Object$create));
		iterator[kLastPromise] = null;
		finished(stream, function(err) {
			if (err && err.code !== "ERR_STREAM_PREMATURE_CLOSE") {
				var reject = iterator[kLastReject];
				if (reject !== null) {
					iterator[kLastPromise] = null;
					iterator[kLastResolve] = null;
					iterator[kLastReject] = null;
					reject(err);
				}
				iterator[kError] = err;
				return;
			}
			var resolve = iterator[kLastResolve];
			if (resolve !== null) {
				iterator[kLastPromise] = null;
				iterator[kLastResolve] = null;
				iterator[kLastReject] = null;
				resolve(createIterResult(void 0, true));
			}
			iterator[kEnded] = true;
		});
		stream.on("readable", onReadable.bind(null, iterator));
		return iterator;
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/from.js
var require_from = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
		try {
			var info = gen[key](arg);
			var value = info.value;
		} catch (error) {
			reject(error);
			return;
		}
		if (info.done) resolve(value);
		else Promise.resolve(value).then(_next, _throw);
	}
	function _asyncToGenerator(fn) {
		return function() {
			var self = this, args = arguments;
			return new Promise(function(resolve, reject) {
				var gen = fn.apply(self, args);
				function _next(value) {
					asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
				}
				function _throw(err) {
					asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
				}
				_next(void 0);
			});
		};
	}
	function ownKeys(object, enumerableOnly) {
		var keys = Object.keys(object);
		if (Object.getOwnPropertySymbols) {
			var symbols = Object.getOwnPropertySymbols(object);
			enumerableOnly && (symbols = symbols.filter(function(sym) {
				return Object.getOwnPropertyDescriptor(object, sym).enumerable;
			})), keys.push.apply(keys, symbols);
		}
		return keys;
	}
	function _objectSpread(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = null != arguments[i] ? arguments[i] : {};
			i % 2 ? ownKeys(Object(source), !0).forEach(function(key) {
				_defineProperty(target, key, source[key]);
			}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function(key) {
				Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
			});
		}
		return target;
	}
	function _defineProperty(obj, key, value) {
		key = _toPropertyKey(key);
		if (key in obj) Object.defineProperty(obj, key, {
			value,
			enumerable: true,
			configurable: true,
			writable: true
		});
		else obj[key] = value;
		return obj;
	}
	function _toPropertyKey(arg) {
		var key = _toPrimitive(arg, "string");
		return typeof key === "symbol" ? key : String(key);
	}
	function _toPrimitive(input, hint) {
		if (typeof input !== "object" || input === null) return input;
		var prim = input[Symbol.toPrimitive];
		if (prim !== void 0) {
			var res = prim.call(input, hint || "default");
			if (typeof res !== "object") return res;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return (hint === "string" ? String : Number)(input);
	}
	var ERR_INVALID_ARG_TYPE = require_errors().codes.ERR_INVALID_ARG_TYPE;
	function from(Readable, iterable, opts) {
		var iterator;
		if (iterable && typeof iterable.next === "function") iterator = iterable;
		else if (iterable && iterable[Symbol.asyncIterator]) iterator = iterable[Symbol.asyncIterator]();
		else if (iterable && iterable[Symbol.iterator]) iterator = iterable[Symbol.iterator]();
		else throw new ERR_INVALID_ARG_TYPE("iterable", ["Iterable"], iterable);
		var readable = new Readable(_objectSpread({ objectMode: true }, opts));
		var reading = false;
		readable._read = function() {
			if (!reading) {
				reading = true;
				next();
			}
		};
		function next() {
			return _next2.apply(this, arguments);
		}
		function _next2() {
			_next2 = _asyncToGenerator(function* () {
				try {
					var _yield$iterator$next = yield iterator.next(), value = _yield$iterator$next.value;
					if (_yield$iterator$next.done) readable.push(null);
					else if (readable.push(yield value)) next();
					else reading = false;
				} catch (err) {
					readable.destroy(err);
				}
			});
			return _next2.apply(this, arguments);
		}
		return readable;
	}
	module.exports = from;
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/_stream_readable.js
var require__stream_readable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Readable;
	var Duplex;
	Readable.ReadableState = ReadableState;
	__require("events").EventEmitter;
	var EElistenerCount = function EElistenerCount(emitter, type) {
		return emitter.listeners(type).length;
	};
	var Stream = require_stream();
	var Buffer$1 = __require("buffer").Buffer;
	var OurUint8Array = (typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : {}).Uint8Array || function() {};
	function _uint8ArrayToBuffer(chunk) {
		return Buffer$1.from(chunk);
	}
	function _isUint8Array(obj) {
		return Buffer$1.isBuffer(obj) || obj instanceof OurUint8Array;
	}
	var debugUtil = __require("util");
	var debug;
	if (debugUtil && debugUtil.debuglog) debug = debugUtil.debuglog("stream");
	else debug = function debug() {};
	var BufferList = require_buffer_list();
	var destroyImpl = require_destroy();
	var getHighWaterMark = require_state().getHighWaterMark;
	var _require$codes = require_errors().codes;
	var ERR_INVALID_ARG_TYPE = _require$codes.ERR_INVALID_ARG_TYPE;
	var ERR_STREAM_PUSH_AFTER_EOF = _require$codes.ERR_STREAM_PUSH_AFTER_EOF;
	var ERR_METHOD_NOT_IMPLEMENTED = _require$codes.ERR_METHOD_NOT_IMPLEMENTED;
	var ERR_STREAM_UNSHIFT_AFTER_END_EVENT = _require$codes.ERR_STREAM_UNSHIFT_AFTER_END_EVENT;
	var StringDecoder;
	var createReadableStreamAsyncIterator;
	var from;
	require_inherits()(Readable, Stream);
	var errorOrDestroy = destroyImpl.errorOrDestroy;
	var kProxyEvents = [
		"error",
		"close",
		"destroy",
		"pause",
		"resume"
	];
	function prependListener(emitter, event, fn) {
		if (typeof emitter.prependListener === "function") return emitter.prependListener(event, fn);
		if (!emitter._events || !emitter._events[event]) emitter.on(event, fn);
		else if (Array.isArray(emitter._events[event])) emitter._events[event].unshift(fn);
		else emitter._events[event] = [fn, emitter._events[event]];
	}
	function ReadableState(options, stream, isDuplex) {
		Duplex = Duplex || require__stream_duplex();
		options = options || {};
		if (typeof isDuplex !== "boolean") isDuplex = stream instanceof Duplex;
		this.objectMode = !!options.objectMode;
		if (isDuplex) this.objectMode = this.objectMode || !!options.readableObjectMode;
		this.highWaterMark = getHighWaterMark(this, options, "readableHighWaterMark", isDuplex);
		this.buffer = new BufferList();
		this.length = 0;
		this.pipes = null;
		this.pipesCount = 0;
		this.flowing = null;
		this.ended = false;
		this.endEmitted = false;
		this.reading = false;
		this.sync = true;
		this.needReadable = false;
		this.emittedReadable = false;
		this.readableListening = false;
		this.resumeScheduled = false;
		this.paused = true;
		this.emitClose = options.emitClose !== false;
		this.autoDestroy = !!options.autoDestroy;
		this.destroyed = false;
		this.defaultEncoding = options.defaultEncoding || "utf8";
		this.awaitDrain = 0;
		this.readingMore = false;
		this.decoder = null;
		this.encoding = null;
		if (options.encoding) {
			if (!StringDecoder) StringDecoder = require_string_decoder().StringDecoder;
			this.decoder = new StringDecoder(options.encoding);
			this.encoding = options.encoding;
		}
	}
	function Readable(options) {
		Duplex = Duplex || require__stream_duplex();
		if (!(this instanceof Readable)) return new Readable(options);
		var isDuplex = this instanceof Duplex;
		this._readableState = new ReadableState(options, this, isDuplex);
		this.readable = true;
		if (options) {
			if (typeof options.read === "function") this._read = options.read;
			if (typeof options.destroy === "function") this._destroy = options.destroy;
		}
		Stream.call(this);
	}
	Object.defineProperty(Readable.prototype, "destroyed", {
		enumerable: false,
		get: function get() {
			if (this._readableState === void 0) return false;
			return this._readableState.destroyed;
		},
		set: function set(value) {
			if (!this._readableState) return;
			this._readableState.destroyed = value;
		}
	});
	Readable.prototype.destroy = destroyImpl.destroy;
	Readable.prototype._undestroy = destroyImpl.undestroy;
	Readable.prototype._destroy = function(err, cb) {
		cb(err);
	};
	Readable.prototype.push = function(chunk, encoding) {
		var state = this._readableState;
		var skipChunkCheck;
		if (!state.objectMode) {
			if (typeof chunk === "string") {
				encoding = encoding || state.defaultEncoding;
				if (encoding !== state.encoding) {
					chunk = Buffer$1.from(chunk, encoding);
					encoding = "";
				}
				skipChunkCheck = true;
			}
		} else skipChunkCheck = true;
		return readableAddChunk(this, chunk, encoding, false, skipChunkCheck);
	};
	Readable.prototype.unshift = function(chunk) {
		return readableAddChunk(this, chunk, null, true, false);
	};
	function readableAddChunk(stream, chunk, encoding, addToFront, skipChunkCheck) {
		debug("readableAddChunk", chunk);
		var state = stream._readableState;
		if (chunk === null) {
			state.reading = false;
			onEofChunk(stream, state);
		} else {
			var er;
			if (!skipChunkCheck) er = chunkInvalid(state, chunk);
			if (er) errorOrDestroy(stream, er);
			else if (state.objectMode || chunk && chunk.length > 0) {
				if (typeof chunk !== "string" && !state.objectMode && Object.getPrototypeOf(chunk) !== Buffer$1.prototype) chunk = _uint8ArrayToBuffer(chunk);
				if (addToFront) {
					if (state.endEmitted) errorOrDestroy(stream, new ERR_STREAM_UNSHIFT_AFTER_END_EVENT());
					else addChunk(stream, state, chunk, true);
				} else if (state.ended) errorOrDestroy(stream, new ERR_STREAM_PUSH_AFTER_EOF());
				else if (state.destroyed) return false;
				else {
					state.reading = false;
					if (state.decoder && !encoding) {
						chunk = state.decoder.write(chunk);
						if (state.objectMode || chunk.length !== 0) addChunk(stream, state, chunk, false);
						else maybeReadMore(stream, state);
					} else addChunk(stream, state, chunk, false);
				}
			} else if (!addToFront) {
				state.reading = false;
				maybeReadMore(stream, state);
			}
		}
		return !state.ended && (state.length < state.highWaterMark || state.length === 0);
	}
	function addChunk(stream, state, chunk, addToFront) {
		if (state.flowing && state.length === 0 && !state.sync) {
			state.awaitDrain = 0;
			stream.emit("data", chunk);
		} else {
			state.length += state.objectMode ? 1 : chunk.length;
			if (addToFront) state.buffer.unshift(chunk);
			else state.buffer.push(chunk);
			if (state.needReadable) emitReadable(stream);
		}
		maybeReadMore(stream, state);
	}
	function chunkInvalid(state, chunk) {
		var er;
		if (!_isUint8Array(chunk) && typeof chunk !== "string" && chunk !== void 0 && !state.objectMode) er = new ERR_INVALID_ARG_TYPE("chunk", [
			"string",
			"Buffer",
			"Uint8Array"
		], chunk);
		return er;
	}
	Readable.prototype.isPaused = function() {
		return this._readableState.flowing === false;
	};
	Readable.prototype.setEncoding = function(enc) {
		if (!StringDecoder) StringDecoder = require_string_decoder().StringDecoder;
		var decoder = new StringDecoder(enc);
		this._readableState.decoder = decoder;
		this._readableState.encoding = this._readableState.decoder.encoding;
		var p = this._readableState.buffer.head;
		var content = "";
		while (p !== null) {
			content += decoder.write(p.data);
			p = p.next;
		}
		this._readableState.buffer.clear();
		if (content !== "") this._readableState.buffer.push(content);
		this._readableState.length = content.length;
		return this;
	};
	var MAX_HWM = 1073741824;
	function computeNewHighWaterMark(n) {
		if (n >= MAX_HWM) n = MAX_HWM;
		else {
			n--;
			n |= n >>> 1;
			n |= n >>> 2;
			n |= n >>> 4;
			n |= n >>> 8;
			n |= n >>> 16;
			n++;
		}
		return n;
	}
	function howMuchToRead(n, state) {
		if (n <= 0 || state.length === 0 && state.ended) return 0;
		if (state.objectMode) return 1;
		if (n !== n) {
			if (state.flowing && state.length) return state.buffer.head.data.length;
			else return state.length;
		}
		if (n > state.highWaterMark) state.highWaterMark = computeNewHighWaterMark(n);
		if (n <= state.length) return n;
		if (!state.ended) {
			state.needReadable = true;
			return 0;
		}
		return state.length;
	}
	Readable.prototype.read = function(n) {
		debug("read", n);
		n = parseInt(n, 10);
		var state = this._readableState;
		var nOrig = n;
		if (n !== 0) state.emittedReadable = false;
		if (n === 0 && state.needReadable && ((state.highWaterMark !== 0 ? state.length >= state.highWaterMark : state.length > 0) || state.ended)) {
			debug("read: emitReadable", state.length, state.ended);
			if (state.length === 0 && state.ended) endReadable(this);
			else emitReadable(this);
			return null;
		}
		n = howMuchToRead(n, state);
		if (n === 0 && state.ended) {
			if (state.length === 0) endReadable(this);
			return null;
		}
		var doRead = state.needReadable;
		debug("need readable", doRead);
		if (state.length === 0 || state.length - n < state.highWaterMark) {
			doRead = true;
			debug("length less than watermark", doRead);
		}
		if (state.ended || state.reading) {
			doRead = false;
			debug("reading or ended", doRead);
		} else if (doRead) {
			debug("do read");
			state.reading = true;
			state.sync = true;
			if (state.length === 0) state.needReadable = true;
			this._read(state.highWaterMark);
			state.sync = false;
			if (!state.reading) n = howMuchToRead(nOrig, state);
		}
		var ret;
		if (n > 0) ret = fromList(n, state);
		else ret = null;
		if (ret === null) {
			state.needReadable = state.length <= state.highWaterMark;
			n = 0;
		} else {
			state.length -= n;
			state.awaitDrain = 0;
		}
		if (state.length === 0) {
			if (!state.ended) state.needReadable = true;
			if (nOrig !== n && state.ended) endReadable(this);
		}
		if (ret !== null) this.emit("data", ret);
		return ret;
	};
	function onEofChunk(stream, state) {
		debug("onEofChunk");
		if (state.ended) return;
		if (state.decoder) {
			var chunk = state.decoder.end();
			if (chunk && chunk.length) {
				state.buffer.push(chunk);
				state.length += state.objectMode ? 1 : chunk.length;
			}
		}
		state.ended = true;
		if (state.sync) emitReadable(stream);
		else {
			state.needReadable = false;
			if (!state.emittedReadable) {
				state.emittedReadable = true;
				emitReadable_(stream);
			}
		}
	}
	function emitReadable(stream) {
		var state = stream._readableState;
		debug("emitReadable", state.needReadable, state.emittedReadable);
		state.needReadable = false;
		if (!state.emittedReadable) {
			debug("emitReadable", state.flowing);
			state.emittedReadable = true;
			process.nextTick(emitReadable_, stream);
		}
	}
	function emitReadable_(stream) {
		var state = stream._readableState;
		debug("emitReadable_", state.destroyed, state.length, state.ended);
		if (!state.destroyed && (state.length || state.ended)) {
			stream.emit("readable");
			state.emittedReadable = false;
		}
		state.needReadable = !state.flowing && !state.ended && state.length <= state.highWaterMark;
		flow(stream);
	}
	function maybeReadMore(stream, state) {
		if (!state.readingMore) {
			state.readingMore = true;
			process.nextTick(maybeReadMore_, stream, state);
		}
	}
	function maybeReadMore_(stream, state) {
		while (!state.reading && !state.ended && (state.length < state.highWaterMark || state.flowing && state.length === 0)) {
			var len = state.length;
			debug("maybeReadMore read 0");
			stream.read(0);
			if (len === state.length) break;
		}
		state.readingMore = false;
	}
	Readable.prototype._read = function(n) {
		errorOrDestroy(this, new ERR_METHOD_NOT_IMPLEMENTED("_read()"));
	};
	Readable.prototype.pipe = function(dest, pipeOpts) {
		var src = this;
		var state = this._readableState;
		switch (state.pipesCount) {
			case 0:
				state.pipes = dest;
				break;
			case 1:
				state.pipes = [state.pipes, dest];
				break;
			default: state.pipes.push(dest);
		}
		state.pipesCount += 1;
		debug("pipe count=%d opts=%j", state.pipesCount, pipeOpts);
		var endFn = (!pipeOpts || pipeOpts.end !== false) && dest !== process.stdout && dest !== process.stderr ? onend : unpipe;
		if (state.endEmitted) process.nextTick(endFn);
		else src.once("end", endFn);
		dest.on("unpipe", onunpipe);
		function onunpipe(readable, unpipeInfo) {
			debug("onunpipe");
			if (readable === src) {
				if (unpipeInfo && unpipeInfo.hasUnpiped === false) {
					unpipeInfo.hasUnpiped = true;
					cleanup();
				}
			}
		}
		function onend() {
			debug("onend");
			dest.end();
		}
		var ondrain = pipeOnDrain(src);
		dest.on("drain", ondrain);
		var cleanedUp = false;
		function cleanup() {
			debug("cleanup");
			dest.removeListener("close", onclose);
			dest.removeListener("finish", onfinish);
			dest.removeListener("drain", ondrain);
			dest.removeListener("error", onerror);
			dest.removeListener("unpipe", onunpipe);
			src.removeListener("end", onend);
			src.removeListener("end", unpipe);
			src.removeListener("data", ondata);
			cleanedUp = true;
			if (state.awaitDrain && (!dest._writableState || dest._writableState.needDrain)) ondrain();
		}
		src.on("data", ondata);
		function ondata(chunk) {
			debug("ondata");
			var ret = dest.write(chunk);
			debug("dest.write", ret);
			if (ret === false) {
				if ((state.pipesCount === 1 && state.pipes === dest || state.pipesCount > 1 && indexOf(state.pipes, dest) !== -1) && !cleanedUp) {
					debug("false write response, pause", state.awaitDrain);
					state.awaitDrain++;
				}
				src.pause();
			}
		}
		function onerror(er) {
			debug("onerror", er);
			unpipe();
			dest.removeListener("error", onerror);
			if (EElistenerCount(dest, "error") === 0) errorOrDestroy(dest, er);
		}
		prependListener(dest, "error", onerror);
		function onclose() {
			dest.removeListener("finish", onfinish);
			unpipe();
		}
		dest.once("close", onclose);
		function onfinish() {
			debug("onfinish");
			dest.removeListener("close", onclose);
			unpipe();
		}
		dest.once("finish", onfinish);
		function unpipe() {
			debug("unpipe");
			src.unpipe(dest);
		}
		dest.emit("pipe", src);
		if (!state.flowing) {
			debug("pipe resume");
			src.resume();
		}
		return dest;
	};
	function pipeOnDrain(src) {
		return function pipeOnDrainFunctionResult() {
			var state = src._readableState;
			debug("pipeOnDrain", state.awaitDrain);
			if (state.awaitDrain) state.awaitDrain--;
			if (state.awaitDrain === 0 && EElistenerCount(src, "data")) {
				state.flowing = true;
				flow(src);
			}
		};
	}
	Readable.prototype.unpipe = function(dest) {
		var state = this._readableState;
		var unpipeInfo = { hasUnpiped: false };
		if (state.pipesCount === 0) return this;
		if (state.pipesCount === 1) {
			if (dest && dest !== state.pipes) return this;
			if (!dest) dest = state.pipes;
			state.pipes = null;
			state.pipesCount = 0;
			state.flowing = false;
			if (dest) dest.emit("unpipe", this, unpipeInfo);
			return this;
		}
		if (!dest) {
			var dests = state.pipes;
			var len = state.pipesCount;
			state.pipes = null;
			state.pipesCount = 0;
			state.flowing = false;
			for (var i = 0; i < len; i++) dests[i].emit("unpipe", this, { hasUnpiped: false });
			return this;
		}
		var index = indexOf(state.pipes, dest);
		if (index === -1) return this;
		state.pipes.splice(index, 1);
		state.pipesCount -= 1;
		if (state.pipesCount === 1) state.pipes = state.pipes[0];
		dest.emit("unpipe", this, unpipeInfo);
		return this;
	};
	Readable.prototype.on = function(ev, fn) {
		var res = Stream.prototype.on.call(this, ev, fn);
		var state = this._readableState;
		if (ev === "data") {
			state.readableListening = this.listenerCount("readable") > 0;
			if (state.flowing !== false) this.resume();
		} else if (ev === "readable") {
			if (!state.endEmitted && !state.readableListening) {
				state.readableListening = state.needReadable = true;
				state.flowing = false;
				state.emittedReadable = false;
				debug("on readable", state.length, state.reading);
				if (state.length) emitReadable(this);
				else if (!state.reading) process.nextTick(nReadingNextTick, this);
			}
		}
		return res;
	};
	Readable.prototype.addListener = Readable.prototype.on;
	Readable.prototype.removeListener = function(ev, fn) {
		var res = Stream.prototype.removeListener.call(this, ev, fn);
		if (ev === "readable") process.nextTick(updateReadableListening, this);
		return res;
	};
	Readable.prototype.removeAllListeners = function(ev) {
		var res = Stream.prototype.removeAllListeners.apply(this, arguments);
		if (ev === "readable" || ev === void 0) process.nextTick(updateReadableListening, this);
		return res;
	};
	function updateReadableListening(self) {
		var state = self._readableState;
		state.readableListening = self.listenerCount("readable") > 0;
		if (state.resumeScheduled && !state.paused) state.flowing = true;
		else if (self.listenerCount("data") > 0) self.resume();
	}
	function nReadingNextTick(self) {
		debug("readable nexttick read 0");
		self.read(0);
	}
	Readable.prototype.resume = function() {
		var state = this._readableState;
		if (!state.flowing) {
			debug("resume");
			state.flowing = !state.readableListening;
			resume(this, state);
		}
		state.paused = false;
		return this;
	};
	function resume(stream, state) {
		if (!state.resumeScheduled) {
			state.resumeScheduled = true;
			process.nextTick(resume_, stream, state);
		}
	}
	function resume_(stream, state) {
		debug("resume", state.reading);
		if (!state.reading) stream.read(0);
		state.resumeScheduled = false;
		stream.emit("resume");
		flow(stream);
		if (state.flowing && !state.reading) stream.read(0);
	}
	Readable.prototype.pause = function() {
		debug("call pause flowing=%j", this._readableState.flowing);
		if (this._readableState.flowing !== false) {
			debug("pause");
			this._readableState.flowing = false;
			this.emit("pause");
		}
		this._readableState.paused = true;
		return this;
	};
	function flow(stream) {
		var state = stream._readableState;
		debug("flow", state.flowing);
		while (state.flowing && stream.read() !== null);
	}
	Readable.prototype.wrap = function(stream) {
		var _this = this;
		var state = this._readableState;
		var paused = false;
		stream.on("end", function() {
			debug("wrapped end");
			if (state.decoder && !state.ended) {
				var chunk = state.decoder.end();
				if (chunk && chunk.length) _this.push(chunk);
			}
			_this.push(null);
		});
		stream.on("data", function(chunk) {
			debug("wrapped data");
			if (state.decoder) chunk = state.decoder.write(chunk);
			if (state.objectMode && (chunk === null || chunk === void 0)) return;
			else if (!state.objectMode && (!chunk || !chunk.length)) return;
			if (!_this.push(chunk)) {
				paused = true;
				stream.pause();
			}
		});
		for (var i in stream) if (this[i] === void 0 && typeof stream[i] === "function") this[i] = function methodWrap(method) {
			return function methodWrapReturnFunction() {
				return stream[method].apply(stream, arguments);
			};
		}(i);
		for (var n = 0; n < kProxyEvents.length; n++) stream.on(kProxyEvents[n], this.emit.bind(this, kProxyEvents[n]));
		this._read = function(n) {
			debug("wrapped _read", n);
			if (paused) {
				paused = false;
				stream.resume();
			}
		};
		return this;
	};
	if (typeof Symbol === "function") Readable.prototype[Symbol.asyncIterator] = function() {
		if (createReadableStreamAsyncIterator === void 0) createReadableStreamAsyncIterator = require_async_iterator();
		return createReadableStreamAsyncIterator(this);
	};
	Object.defineProperty(Readable.prototype, "readableHighWaterMark", {
		enumerable: false,
		get: function get() {
			return this._readableState.highWaterMark;
		}
	});
	Object.defineProperty(Readable.prototype, "readableBuffer", {
		enumerable: false,
		get: function get() {
			return this._readableState && this._readableState.buffer;
		}
	});
	Object.defineProperty(Readable.prototype, "readableFlowing", {
		enumerable: false,
		get: function get() {
			return this._readableState.flowing;
		},
		set: function set(state) {
			if (this._readableState) this._readableState.flowing = state;
		}
	});
	Readable._fromList = fromList;
	Object.defineProperty(Readable.prototype, "readableLength", {
		enumerable: false,
		get: function get() {
			return this._readableState.length;
		}
	});
	function fromList(n, state) {
		if (state.length === 0) return null;
		var ret;
		if (state.objectMode) ret = state.buffer.shift();
		else if (!n || n >= state.length) {
			if (state.decoder) ret = state.buffer.join("");
			else if (state.buffer.length === 1) ret = state.buffer.first();
			else ret = state.buffer.concat(state.length);
			state.buffer.clear();
		} else ret = state.buffer.consume(n, state.decoder);
		return ret;
	}
	function endReadable(stream) {
		var state = stream._readableState;
		debug("endReadable", state.endEmitted);
		if (!state.endEmitted) {
			state.ended = true;
			process.nextTick(endReadableNT, state, stream);
		}
	}
	function endReadableNT(state, stream) {
		debug("endReadableNT", state.endEmitted, state.length);
		if (!state.endEmitted && state.length === 0) {
			state.endEmitted = true;
			stream.readable = false;
			stream.emit("end");
			if (state.autoDestroy) {
				var wState = stream._writableState;
				if (!wState || wState.autoDestroy && wState.finished) stream.destroy();
			}
		}
	}
	if (typeof Symbol === "function") Readable.from = function(iterable, opts) {
		if (from === void 0) from = require_from();
		return from(Readable, iterable, opts);
	};
	function indexOf(xs, x) {
		for (var i = 0, l = xs.length; i < l; i++) if (xs[i] === x) return i;
		return -1;
	}
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/_stream_transform.js
var require__stream_transform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Transform;
	var _require$codes = require_errors().codes;
	var ERR_METHOD_NOT_IMPLEMENTED = _require$codes.ERR_METHOD_NOT_IMPLEMENTED;
	var ERR_MULTIPLE_CALLBACK = _require$codes.ERR_MULTIPLE_CALLBACK;
	var ERR_TRANSFORM_ALREADY_TRANSFORMING = _require$codes.ERR_TRANSFORM_ALREADY_TRANSFORMING;
	var ERR_TRANSFORM_WITH_LENGTH_0 = _require$codes.ERR_TRANSFORM_WITH_LENGTH_0;
	var Duplex = require__stream_duplex();
	require_inherits()(Transform, Duplex);
	function afterTransform(er, data) {
		var ts = this._transformState;
		ts.transforming = false;
		var cb = ts.writecb;
		if (cb === null) return this.emit("error", new ERR_MULTIPLE_CALLBACK());
		ts.writechunk = null;
		ts.writecb = null;
		if (data != null) this.push(data);
		cb(er);
		var rs = this._readableState;
		rs.reading = false;
		if (rs.needReadable || rs.length < rs.highWaterMark) this._read(rs.highWaterMark);
	}
	function Transform(options) {
		if (!(this instanceof Transform)) return new Transform(options);
		Duplex.call(this, options);
		this._transformState = {
			afterTransform: afterTransform.bind(this),
			needTransform: false,
			transforming: false,
			writecb: null,
			writechunk: null,
			writeencoding: null
		};
		this._readableState.needReadable = true;
		this._readableState.sync = false;
		if (options) {
			if (typeof options.transform === "function") this._transform = options.transform;
			if (typeof options.flush === "function") this._flush = options.flush;
		}
		this.on("prefinish", prefinish);
	}
	function prefinish() {
		var _this = this;
		if (typeof this._flush === "function" && !this._readableState.destroyed) this._flush(function(er, data) {
			done(_this, er, data);
		});
		else done(this, null, null);
	}
	Transform.prototype.push = function(chunk, encoding) {
		this._transformState.needTransform = false;
		return Duplex.prototype.push.call(this, chunk, encoding);
	};
	Transform.prototype._transform = function(chunk, encoding, cb) {
		cb(new ERR_METHOD_NOT_IMPLEMENTED("_transform()"));
	};
	Transform.prototype._write = function(chunk, encoding, cb) {
		var ts = this._transformState;
		ts.writecb = cb;
		ts.writechunk = chunk;
		ts.writeencoding = encoding;
		if (!ts.transforming) {
			var rs = this._readableState;
			if (ts.needTransform || rs.needReadable || rs.length < rs.highWaterMark) this._read(rs.highWaterMark);
		}
	};
	Transform.prototype._read = function(n) {
		var ts = this._transformState;
		if (ts.writechunk !== null && !ts.transforming) {
			ts.transforming = true;
			this._transform(ts.writechunk, ts.writeencoding, ts.afterTransform);
		} else ts.needTransform = true;
	};
	Transform.prototype._destroy = function(err, cb) {
		Duplex.prototype._destroy.call(this, err, function(err2) {
			cb(err2);
		});
	};
	function done(stream, er, data) {
		if (er) return stream.emit("error", er);
		if (data != null) stream.push(data);
		if (stream._writableState.length) throw new ERR_TRANSFORM_WITH_LENGTH_0();
		if (stream._transformState.transforming) throw new ERR_TRANSFORM_ALREADY_TRANSFORMING();
		return stream.push(null);
	}
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/_stream_passthrough.js
var require__stream_passthrough = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = PassThrough;
	var Transform = require__stream_transform();
	require_inherits()(PassThrough, Transform);
	function PassThrough(options) {
		if (!(this instanceof PassThrough)) return new PassThrough(options);
		Transform.call(this, options);
	}
	PassThrough.prototype._transform = function(chunk, encoding, cb) {
		cb(null, chunk);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/lib/internal/streams/pipeline.js
var require_pipeline = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var eos;
	function once(callback) {
		var called = false;
		return function() {
			if (called) return;
			called = true;
			callback.apply(void 0, arguments);
		};
	}
	var _require$codes = require_errors().codes;
	var ERR_MISSING_ARGS = _require$codes.ERR_MISSING_ARGS;
	var ERR_STREAM_DESTROYED = _require$codes.ERR_STREAM_DESTROYED;
	function noop(err) {
		if (err) throw err;
	}
	function isRequest(stream) {
		return stream.setHeader && typeof stream.abort === "function";
	}
	function destroyer(stream, reading, writing, callback) {
		callback = once(callback);
		var closed = false;
		stream.on("close", function() {
			closed = true;
		});
		if (eos === void 0) eos = require_end_of_stream();
		eos(stream, {
			readable: reading,
			writable: writing
		}, function(err) {
			if (err) return callback(err);
			closed = true;
			callback();
		});
		var destroyed = false;
		return function(err) {
			if (closed) return;
			if (destroyed) return;
			destroyed = true;
			if (isRequest(stream)) return stream.abort();
			if (typeof stream.destroy === "function") return stream.destroy();
			callback(err || new ERR_STREAM_DESTROYED("pipe"));
		};
	}
	function call(fn) {
		fn();
	}
	function pipe(from, to) {
		return from.pipe(to);
	}
	function popCallback(streams) {
		if (!streams.length) return noop;
		if (typeof streams[streams.length - 1] !== "function") return noop;
		return streams.pop();
	}
	function pipeline() {
		for (var _len = arguments.length, streams = new Array(_len), _key = 0; _key < _len; _key++) streams[_key] = arguments[_key];
		var callback = popCallback(streams);
		if (Array.isArray(streams[0])) streams = streams[0];
		if (streams.length < 2) throw new ERR_MISSING_ARGS("streams");
		var error;
		var destroys = streams.map(function(stream, i) {
			var reading = i < streams.length - 1;
			return destroyer(stream, reading, i > 0, function(err) {
				if (!error) error = err;
				if (err) destroys.forEach(call);
				if (reading) return;
				destroys.forEach(call);
				callback(error);
			});
		});
		return streams.reduce(pipe);
	}
	module.exports = pipeline;
}));
//#endregion
//#region ../../node_modules/.pnpm/readable-stream@3.6.2/node_modules/readable-stream/readable.js
var require_readable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stream = __require("stream");
	if (process.env.READABLE_STREAM === "disable" && Stream) {
		module.exports = Stream.Readable;
		Object.assign(module.exports, Stream);
		module.exports.Stream = Stream;
	} else {
		exports = module.exports = require__stream_readable();
		exports.Stream = Stream || exports;
		exports.Readable = exports;
		exports.Writable = require__stream_writable();
		exports.Duplex = require__stream_duplex();
		exports.Transform = require__stream_transform();
		exports.PassThrough = require__stream_passthrough();
		exports.finished = require_end_of_stream();
		exports.pipeline = require_pipeline();
	}
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_determine-filetype.js
var require__determine_filetype = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var determine = function(chunk, start, LIMIT) {
		var limit = Math.min(LIMIT - start, chunk.length);
		var current = [];
		var filetype = null;
		var index = -1;
		while (!filetype && ++index < limit) {
			var c = chunk[index];
			if (c === "\n") {
				if (current.length + index) {
					filetype = "drill";
					current = [];
				}
			} else {
				current.push(c);
				if (c === "*" && current[0] !== ";") {
					filetype = "gerber";
					current = [];
				}
			}
		}
		return filetype;
	};
	module.exports = determine;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/get-next-block.js
var require_get_next_block = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var getNext = function(type, chunk, start) {
		if (type !== "gerber" && type !== "drill") throw new Error("filetype to get next block must be \"drill\" or \"gerber\"");
		var limit = chunk.length - start;
		var split = type === "gerber" ? "*" : "\n";
		var param = type === "gerber" ? "%" : "";
		var splitFound = false;
		var paramStarted = false;
		var paramFound = false;
		var blockFound = false;
		var found = [];
		var read = 0;
		var lines = 0;
		while (!blockFound && read < limit) {
			var c = chunk[start + read];
			if (c === "\n") lines++;
			if (c === param) {
				if (!paramStarted) {
					paramStarted = true;
					found.push(c);
				} else {
					paramFound = true;
					found.pop();
				}
			} else if (c === split) {
				splitFound = true;
				if (paramStarted) found.push(c);
			} else if (c >= " " && c <= "~") found.push(c);
			read++;
			blockFound = splitFound && (!paramStarted || paramFound);
		}
		var block = blockFound ? found.join("").trim() : "";
		var rem = !blockFound ? found.join("") : "";
		return {
			lines,
			read,
			block,
			rem
		};
	};
	module.exports = getNext;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_commands.js
var require__commands = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var done = function(line) {
		return {
			type: "done",
			line: line || -1
		};
	};
	var set = function(property, value, line) {
		return {
			type: "set",
			line: line || -1,
			prop: property,
			value
		};
	};
	var level = function(level, value, line) {
		return {
			type: "level",
			line: line || -1,
			level,
			value
		};
	};
	var tool = function(code, tool, line) {
		return {
			type: "tool",
			line: line || -1,
			code,
			tool
		};
	};
	var op = function(operation, location, line) {
		return {
			type: "op",
			line: line || -1,
			op: operation,
			coord: location
		};
	};
	var macro = function(name, blocks, line) {
		return {
			type: "macro",
			line: line || -1,
			name,
			blocks
		};
	};
	module.exports = {
		set,
		done,
		level,
		tool,
		op,
		macro
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/lodash.padstart@4.6.1/node_modules/lodash.padstart/index.js
var require_lodash_padstart = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* lodash (Custom Build) <https://lodash.com/>
	* Build: `lodash modularize exports="npm" -o ./`
	* Copyright jQuery Foundation and other contributors <https://jquery.org/>
	* Released under MIT license <https://lodash.com/license>
	* Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
	* Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
	*/
	/** Used as references for various `Number` constants. */
	var INFINITY = 1 / 0;
	var MAX_SAFE_INTEGER = 9007199254740991;
	var MAX_INTEGER = 17976931348623157e292;
	var NAN = NaN;
	/** `Object#toString` result references. */
	var symbolTag = "[object Symbol]";
	/** Used to match leading and trailing whitespace. */
	var reTrim = /^\s+|\s+$/g;
	/** Used to detect bad signed hexadecimal string values. */
	var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
	/** Used to detect binary string values. */
	var reIsBinary = /^0b[01]+$/i;
	/** Used to detect octal string values. */
	var reIsOctal = /^0o[0-7]+$/i;
	/** Used to compose unicode character classes. */
	var rsAstralRange = "\\ud800-\\udfff";
	var rsComboMarksRange = "\\u0300-\\u036f\\ufe20-\\ufe23";
	var rsComboSymbolsRange = "\\u20d0-\\u20f0";
	var rsVarRange = "\\ufe0e\\ufe0f";
	/** Used to compose unicode capture groups. */
	var rsAstral = "[" + rsAstralRange + "]";
	var rsCombo = "[" + rsComboMarksRange + rsComboSymbolsRange + "]";
	var rsFitz = "\\ud83c[\\udffb-\\udfff]";
	var rsModifier = "(?:" + rsCombo + "|" + rsFitz + ")";
	var rsNonAstral = "[^" + rsAstralRange + "]";
	var rsRegional = "(?:\\ud83c[\\udde6-\\uddff]){2}";
	var rsSurrPair = "[\\ud800-\\udbff][\\udc00-\\udfff]";
	var rsZWJ = "\\u200d";
	/** Used to compose unicode regexes. */
	var reOptMod = rsModifier + "?";
	var rsOptVar = "[" + rsVarRange + "]?";
	var rsOptJoin = "(?:" + rsZWJ + "(?:" + [
		rsNonAstral,
		rsRegional,
		rsSurrPair
	].join("|") + ")" + rsOptVar + reOptMod + ")*";
	var rsSeq = rsOptVar + reOptMod + rsOptJoin;
	var rsSymbol = "(?:" + [
		rsNonAstral + rsCombo + "?",
		rsCombo,
		rsRegional,
		rsSurrPair,
		rsAstral
	].join("|") + ")";
	/** Used to match [string symbols](https://mathiasbynens.be/notes/javascript-unicode). */
	var reUnicode = RegExp(rsFitz + "(?=" + rsFitz + ")|" + rsSymbol + rsSeq, "g");
	/** Used to detect strings with [zero-width joiners or code points from the astral planes](http://eev.ee/blog/2015/09/12/dark-corners-of-unicode/). */
	var reHasUnicode = RegExp("[" + rsZWJ + rsAstralRange + rsComboMarksRange + rsComboSymbolsRange + rsVarRange + "]");
	/** Built-in method references without a dependency on `root`. */
	var freeParseInt = parseInt;
	/** Detect free variable `global` from Node.js. */
	var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
	/** Detect free variable `self`. */
	var freeSelf = typeof self == "object" && self && self.Object === Object && self;
	/** Used as a reference to the global object. */
	var root = freeGlobal || freeSelf || Function("return this")();
	/**
	* Gets the size of an ASCII `string`.
	*
	* @private
	* @param {string} string The string inspect.
	* @returns {number} Returns the string size.
	*/
	var asciiSize = baseProperty("length");
	/**
	* Converts an ASCII `string` to an array.
	*
	* @private
	* @param {string} string The string to convert.
	* @returns {Array} Returns the converted array.
	*/
	function asciiToArray(string) {
		return string.split("");
	}
	/**
	* The base implementation of `_.property` without support for deep paths.
	*
	* @private
	* @param {string} key The key of the property to get.
	* @returns {Function} Returns the new accessor function.
	*/
	function baseProperty(key) {
		return function(object) {
			return object == null ? void 0 : object[key];
		};
	}
	/**
	* Checks if `string` contains Unicode symbols.
	*
	* @private
	* @param {string} string The string to inspect.
	* @returns {boolean} Returns `true` if a symbol is found, else `false`.
	*/
	function hasUnicode(string) {
		return reHasUnicode.test(string);
	}
	/**
	* Gets the number of symbols in `string`.
	*
	* @private
	* @param {string} string The string to inspect.
	* @returns {number} Returns the string size.
	*/
	function stringSize(string) {
		return hasUnicode(string) ? unicodeSize(string) : asciiSize(string);
	}
	/**
	* Converts `string` to an array.
	*
	* @private
	* @param {string} string The string to convert.
	* @returns {Array} Returns the converted array.
	*/
	function stringToArray(string) {
		return hasUnicode(string) ? unicodeToArray(string) : asciiToArray(string);
	}
	/**
	* Gets the size of a Unicode `string`.
	*
	* @private
	* @param {string} string The string inspect.
	* @returns {number} Returns the string size.
	*/
	function unicodeSize(string) {
		var result = reUnicode.lastIndex = 0;
		while (reUnicode.test(string)) result++;
		return result;
	}
	/**
	* Converts a Unicode `string` to an array.
	*
	* @private
	* @param {string} string The string to convert.
	* @returns {Array} Returns the converted array.
	*/
	function unicodeToArray(string) {
		return string.match(reUnicode) || [];
	}
	/**
	* Used to resolve the
	* [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
	* of values.
	*/
	var objectToString = Object.prototype.toString;
	/** Built-in value references. */
	var Symbol = root.Symbol;
	var nativeCeil = Math.ceil;
	var nativeFloor = Math.floor;
	/** Used to convert symbols to primitives and strings. */
	var symbolProto = Symbol ? Symbol.prototype : void 0;
	var symbolToString = symbolProto ? symbolProto.toString : void 0;
	/**
	* The base implementation of `_.repeat` which doesn't coerce arguments.
	*
	* @private
	* @param {string} string The string to repeat.
	* @param {number} n The number of times to repeat the string.
	* @returns {string} Returns the repeated string.
	*/
	function baseRepeat(string, n) {
		var result = "";
		if (!string || n < 1 || n > MAX_SAFE_INTEGER) return result;
		do {
			if (n % 2) result += string;
			n = nativeFloor(n / 2);
			if (n) string += string;
		} while (n);
		return result;
	}
	/**
	* The base implementation of `_.slice` without an iteratee call guard.
	*
	* @private
	* @param {Array} array The array to slice.
	* @param {number} [start=0] The start position.
	* @param {number} [end=array.length] The end position.
	* @returns {Array} Returns the slice of `array`.
	*/
	function baseSlice(array, start, end) {
		var index = -1, length = array.length;
		if (start < 0) start = -start > length ? 0 : length + start;
		end = end > length ? length : end;
		if (end < 0) end += length;
		length = start > end ? 0 : end - start >>> 0;
		start >>>= 0;
		var result = Array(length);
		while (++index < length) result[index] = array[index + start];
		return result;
	}
	/**
	* The base implementation of `_.toString` which doesn't convert nullish
	* values to empty strings.
	*
	* @private
	* @param {*} value The value to process.
	* @returns {string} Returns the string.
	*/
	function baseToString(value) {
		if (typeof value == "string") return value;
		if (isSymbol(value)) return symbolToString ? symbolToString.call(value) : "";
		var result = value + "";
		return result == "0" && 1 / value == -Infinity ? "-0" : result;
	}
	/**
	* Casts `array` to a slice if it's needed.
	*
	* @private
	* @param {Array} array The array to inspect.
	* @param {number} start The start position.
	* @param {number} [end=array.length] The end position.
	* @returns {Array} Returns the cast slice.
	*/
	function castSlice(array, start, end) {
		var length = array.length;
		end = end === void 0 ? length : end;
		return !start && end >= length ? array : baseSlice(array, start, end);
	}
	/**
	* Creates the padding for `string` based on `length`. The `chars` string
	* is truncated if the number of characters exceeds `length`.
	*
	* @private
	* @param {number} length The padding length.
	* @param {string} [chars=' '] The string used as padding.
	* @returns {string} Returns the padding for `string`.
	*/
	function createPadding(length, chars) {
		chars = chars === void 0 ? " " : baseToString(chars);
		var charsLength = chars.length;
		if (charsLength < 2) return charsLength ? baseRepeat(chars, length) : chars;
		var result = baseRepeat(chars, nativeCeil(length / stringSize(chars)));
		return hasUnicode(chars) ? castSlice(stringToArray(result), 0, length).join("") : result.slice(0, length);
	}
	/**
	* Checks if `value` is the
	* [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
	* of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is an object, else `false`.
	* @example
	*
	* _.isObject({});
	* // => true
	*
	* _.isObject([1, 2, 3]);
	* // => true
	*
	* _.isObject(_.noop);
	* // => true
	*
	* _.isObject(null);
	* // => false
	*/
	function isObject(value) {
		var type = typeof value;
		return !!value && (type == "object" || type == "function");
	}
	/**
	* Checks if `value` is object-like. A value is object-like if it's not `null`
	* and has a `typeof` result of "object".
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is object-like, else `false`.
	* @example
	*
	* _.isObjectLike({});
	* // => true
	*
	* _.isObjectLike([1, 2, 3]);
	* // => true
	*
	* _.isObjectLike(_.noop);
	* // => false
	*
	* _.isObjectLike(null);
	* // => false
	*/
	function isObjectLike(value) {
		return !!value && typeof value == "object";
	}
	/**
	* Checks if `value` is classified as a `Symbol` primitive or object.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
	* @example
	*
	* _.isSymbol(Symbol.iterator);
	* // => true
	*
	* _.isSymbol('abc');
	* // => false
	*/
	function isSymbol(value) {
		return typeof value == "symbol" || isObjectLike(value) && objectToString.call(value) == symbolTag;
	}
	/**
	* Converts `value` to a finite number.
	*
	* @static
	* @memberOf _
	* @since 4.12.0
	* @category Lang
	* @param {*} value The value to convert.
	* @returns {number} Returns the converted number.
	* @example
	*
	* _.toFinite(3.2);
	* // => 3.2
	*
	* _.toFinite(Number.MIN_VALUE);
	* // => 5e-324
	*
	* _.toFinite(Infinity);
	* // => 1.7976931348623157e+308
	*
	* _.toFinite('3.2');
	* // => 3.2
	*/
	function toFinite(value) {
		if (!value) return value === 0 ? value : 0;
		value = toNumber(value);
		if (value === INFINITY || value === -Infinity) return (value < 0 ? -1 : 1) * MAX_INTEGER;
		return value === value ? value : 0;
	}
	/**
	* Converts `value` to an integer.
	*
	* **Note:** This method is loosely based on
	* [`ToInteger`](http://www.ecma-international.org/ecma-262/7.0/#sec-tointeger).
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to convert.
	* @returns {number} Returns the converted integer.
	* @example
	*
	* _.toInteger(3.2);
	* // => 3
	*
	* _.toInteger(Number.MIN_VALUE);
	* // => 0
	*
	* _.toInteger(Infinity);
	* // => 1.7976931348623157e+308
	*
	* _.toInteger('3.2');
	* // => 3
	*/
	function toInteger(value) {
		var result = toFinite(value), remainder = result % 1;
		return result === result ? remainder ? result - remainder : result : 0;
	}
	/**
	* Converts `value` to a number.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to process.
	* @returns {number} Returns the number.
	* @example
	*
	* _.toNumber(3.2);
	* // => 3.2
	*
	* _.toNumber(Number.MIN_VALUE);
	* // => 5e-324
	*
	* _.toNumber(Infinity);
	* // => Infinity
	*
	* _.toNumber('3.2');
	* // => 3.2
	*/
	function toNumber(value) {
		if (typeof value == "number") return value;
		if (isSymbol(value)) return NAN;
		if (isObject(value)) {
			var other = typeof value.valueOf == "function" ? value.valueOf() : value;
			value = isObject(other) ? other + "" : other;
		}
		if (typeof value != "string") return value === 0 ? value : +value;
		value = value.replace(reTrim, "");
		var isBinary = reIsBinary.test(value);
		return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
	}
	/**
	* Converts `value` to a string. An empty string is returned for `null`
	* and `undefined` values. The sign of `-0` is preserved.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to process.
	* @returns {string} Returns the string.
	* @example
	*
	* _.toString(null);
	* // => ''
	*
	* _.toString(-0);
	* // => '-0'
	*
	* _.toString([1, 2, 3]);
	* // => '1,2,3'
	*/
	function toString(value) {
		return value == null ? "" : baseToString(value);
	}
	/**
	* Pads `string` on the left side if it's shorter than `length`. Padding
	* characters are truncated if they exceed `length`.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category String
	* @param {string} [string=''] The string to pad.
	* @param {number} [length=0] The padding length.
	* @param {string} [chars=' '] The string used as padding.
	* @returns {string} Returns the padded string.
	* @example
	*
	* _.padStart('abc', 6);
	* // => '   abc'
	*
	* _.padStart('abc', 6, '_-');
	* // => '_-_abc'
	*
	* _.padStart('abc', 3);
	* // => 'abc'
	*/
	function padStart(string, length, chars) {
		string = toString(string);
		length = toInteger(length);
		var strLength = length ? stringSize(string) : 0;
		return length && strLength < length ? createPadding(length - strLength, chars) + string : string;
	}
	module.exports = padStart;
}));
//#endregion
//#region ../../node_modules/.pnpm/lodash.padend@4.6.1/node_modules/lodash.padend/index.js
var require_lodash_padend = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* lodash (Custom Build) <https://lodash.com/>
	* Build: `lodash modularize exports="npm" -o ./`
	* Copyright jQuery Foundation and other contributors <https://jquery.org/>
	* Released under MIT license <https://lodash.com/license>
	* Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
	* Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
	*/
	/** Used as references for various `Number` constants. */
	var INFINITY = 1 / 0;
	var MAX_SAFE_INTEGER = 9007199254740991;
	var MAX_INTEGER = 17976931348623157e292;
	var NAN = NaN;
	/** `Object#toString` result references. */
	var symbolTag = "[object Symbol]";
	/** Used to match leading and trailing whitespace. */
	var reTrim = /^\s+|\s+$/g;
	/** Used to detect bad signed hexadecimal string values. */
	var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
	/** Used to detect binary string values. */
	var reIsBinary = /^0b[01]+$/i;
	/** Used to detect octal string values. */
	var reIsOctal = /^0o[0-7]+$/i;
	/** Used to compose unicode character classes. */
	var rsAstralRange = "\\ud800-\\udfff";
	var rsComboMarksRange = "\\u0300-\\u036f\\ufe20-\\ufe23";
	var rsComboSymbolsRange = "\\u20d0-\\u20f0";
	var rsVarRange = "\\ufe0e\\ufe0f";
	/** Used to compose unicode capture groups. */
	var rsAstral = "[" + rsAstralRange + "]";
	var rsCombo = "[" + rsComboMarksRange + rsComboSymbolsRange + "]";
	var rsFitz = "\\ud83c[\\udffb-\\udfff]";
	var rsModifier = "(?:" + rsCombo + "|" + rsFitz + ")";
	var rsNonAstral = "[^" + rsAstralRange + "]";
	var rsRegional = "(?:\\ud83c[\\udde6-\\uddff]){2}";
	var rsSurrPair = "[\\ud800-\\udbff][\\udc00-\\udfff]";
	var rsZWJ = "\\u200d";
	/** Used to compose unicode regexes. */
	var reOptMod = rsModifier + "?";
	var rsOptVar = "[" + rsVarRange + "]?";
	var rsOptJoin = "(?:" + rsZWJ + "(?:" + [
		rsNonAstral,
		rsRegional,
		rsSurrPair
	].join("|") + ")" + rsOptVar + reOptMod + ")*";
	var rsSeq = rsOptVar + reOptMod + rsOptJoin;
	var rsSymbol = "(?:" + [
		rsNonAstral + rsCombo + "?",
		rsCombo,
		rsRegional,
		rsSurrPair,
		rsAstral
	].join("|") + ")";
	/** Used to match [string symbols](https://mathiasbynens.be/notes/javascript-unicode). */
	var reUnicode = RegExp(rsFitz + "(?=" + rsFitz + ")|" + rsSymbol + rsSeq, "g");
	/** Used to detect strings with [zero-width joiners or code points from the astral planes](http://eev.ee/blog/2015/09/12/dark-corners-of-unicode/). */
	var reHasUnicode = RegExp("[" + rsZWJ + rsAstralRange + rsComboMarksRange + rsComboSymbolsRange + rsVarRange + "]");
	/** Built-in method references without a dependency on `root`. */
	var freeParseInt = parseInt;
	/** Detect free variable `global` from Node.js. */
	var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
	/** Detect free variable `self`. */
	var freeSelf = typeof self == "object" && self && self.Object === Object && self;
	/** Used as a reference to the global object. */
	var root = freeGlobal || freeSelf || Function("return this")();
	/**
	* Gets the size of an ASCII `string`.
	*
	* @private
	* @param {string} string The string inspect.
	* @returns {number} Returns the string size.
	*/
	var asciiSize = baseProperty("length");
	/**
	* Converts an ASCII `string` to an array.
	*
	* @private
	* @param {string} string The string to convert.
	* @returns {Array} Returns the converted array.
	*/
	function asciiToArray(string) {
		return string.split("");
	}
	/**
	* The base implementation of `_.property` without support for deep paths.
	*
	* @private
	* @param {string} key The key of the property to get.
	* @returns {Function} Returns the new accessor function.
	*/
	function baseProperty(key) {
		return function(object) {
			return object == null ? void 0 : object[key];
		};
	}
	/**
	* Checks if `string` contains Unicode symbols.
	*
	* @private
	* @param {string} string The string to inspect.
	* @returns {boolean} Returns `true` if a symbol is found, else `false`.
	*/
	function hasUnicode(string) {
		return reHasUnicode.test(string);
	}
	/**
	* Gets the number of symbols in `string`.
	*
	* @private
	* @param {string} string The string to inspect.
	* @returns {number} Returns the string size.
	*/
	function stringSize(string) {
		return hasUnicode(string) ? unicodeSize(string) : asciiSize(string);
	}
	/**
	* Converts `string` to an array.
	*
	* @private
	* @param {string} string The string to convert.
	* @returns {Array} Returns the converted array.
	*/
	function stringToArray(string) {
		return hasUnicode(string) ? unicodeToArray(string) : asciiToArray(string);
	}
	/**
	* Gets the size of a Unicode `string`.
	*
	* @private
	* @param {string} string The string inspect.
	* @returns {number} Returns the string size.
	*/
	function unicodeSize(string) {
		var result = reUnicode.lastIndex = 0;
		while (reUnicode.test(string)) result++;
		return result;
	}
	/**
	* Converts a Unicode `string` to an array.
	*
	* @private
	* @param {string} string The string to convert.
	* @returns {Array} Returns the converted array.
	*/
	function unicodeToArray(string) {
		return string.match(reUnicode) || [];
	}
	/**
	* Used to resolve the
	* [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
	* of values.
	*/
	var objectToString = Object.prototype.toString;
	/** Built-in value references. */
	var Symbol = root.Symbol;
	var nativeCeil = Math.ceil;
	var nativeFloor = Math.floor;
	/** Used to convert symbols to primitives and strings. */
	var symbolProto = Symbol ? Symbol.prototype : void 0;
	var symbolToString = symbolProto ? symbolProto.toString : void 0;
	/**
	* The base implementation of `_.repeat` which doesn't coerce arguments.
	*
	* @private
	* @param {string} string The string to repeat.
	* @param {number} n The number of times to repeat the string.
	* @returns {string} Returns the repeated string.
	*/
	function baseRepeat(string, n) {
		var result = "";
		if (!string || n < 1 || n > MAX_SAFE_INTEGER) return result;
		do {
			if (n % 2) result += string;
			n = nativeFloor(n / 2);
			if (n) string += string;
		} while (n);
		return result;
	}
	/**
	* The base implementation of `_.slice` without an iteratee call guard.
	*
	* @private
	* @param {Array} array The array to slice.
	* @param {number} [start=0] The start position.
	* @param {number} [end=array.length] The end position.
	* @returns {Array} Returns the slice of `array`.
	*/
	function baseSlice(array, start, end) {
		var index = -1, length = array.length;
		if (start < 0) start = -start > length ? 0 : length + start;
		end = end > length ? length : end;
		if (end < 0) end += length;
		length = start > end ? 0 : end - start >>> 0;
		start >>>= 0;
		var result = Array(length);
		while (++index < length) result[index] = array[index + start];
		return result;
	}
	/**
	* The base implementation of `_.toString` which doesn't convert nullish
	* values to empty strings.
	*
	* @private
	* @param {*} value The value to process.
	* @returns {string} Returns the string.
	*/
	function baseToString(value) {
		if (typeof value == "string") return value;
		if (isSymbol(value)) return symbolToString ? symbolToString.call(value) : "";
		var result = value + "";
		return result == "0" && 1 / value == -Infinity ? "-0" : result;
	}
	/**
	* Casts `array` to a slice if it's needed.
	*
	* @private
	* @param {Array} array The array to inspect.
	* @param {number} start The start position.
	* @param {number} [end=array.length] The end position.
	* @returns {Array} Returns the cast slice.
	*/
	function castSlice(array, start, end) {
		var length = array.length;
		end = end === void 0 ? length : end;
		return !start && end >= length ? array : baseSlice(array, start, end);
	}
	/**
	* Creates the padding for `string` based on `length`. The `chars` string
	* is truncated if the number of characters exceeds `length`.
	*
	* @private
	* @param {number} length The padding length.
	* @param {string} [chars=' '] The string used as padding.
	* @returns {string} Returns the padding for `string`.
	*/
	function createPadding(length, chars) {
		chars = chars === void 0 ? " " : baseToString(chars);
		var charsLength = chars.length;
		if (charsLength < 2) return charsLength ? baseRepeat(chars, length) : chars;
		var result = baseRepeat(chars, nativeCeil(length / stringSize(chars)));
		return hasUnicode(chars) ? castSlice(stringToArray(result), 0, length).join("") : result.slice(0, length);
	}
	/**
	* Checks if `value` is the
	* [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
	* of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is an object, else `false`.
	* @example
	*
	* _.isObject({});
	* // => true
	*
	* _.isObject([1, 2, 3]);
	* // => true
	*
	* _.isObject(_.noop);
	* // => true
	*
	* _.isObject(null);
	* // => false
	*/
	function isObject(value) {
		var type = typeof value;
		return !!value && (type == "object" || type == "function");
	}
	/**
	* Checks if `value` is object-like. A value is object-like if it's not `null`
	* and has a `typeof` result of "object".
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is object-like, else `false`.
	* @example
	*
	* _.isObjectLike({});
	* // => true
	*
	* _.isObjectLike([1, 2, 3]);
	* // => true
	*
	* _.isObjectLike(_.noop);
	* // => false
	*
	* _.isObjectLike(null);
	* // => false
	*/
	function isObjectLike(value) {
		return !!value && typeof value == "object";
	}
	/**
	* Checks if `value` is classified as a `Symbol` primitive or object.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
	* @example
	*
	* _.isSymbol(Symbol.iterator);
	* // => true
	*
	* _.isSymbol('abc');
	* // => false
	*/
	function isSymbol(value) {
		return typeof value == "symbol" || isObjectLike(value) && objectToString.call(value) == symbolTag;
	}
	/**
	* Converts `value` to a finite number.
	*
	* @static
	* @memberOf _
	* @since 4.12.0
	* @category Lang
	* @param {*} value The value to convert.
	* @returns {number} Returns the converted number.
	* @example
	*
	* _.toFinite(3.2);
	* // => 3.2
	*
	* _.toFinite(Number.MIN_VALUE);
	* // => 5e-324
	*
	* _.toFinite(Infinity);
	* // => 1.7976931348623157e+308
	*
	* _.toFinite('3.2');
	* // => 3.2
	*/
	function toFinite(value) {
		if (!value) return value === 0 ? value : 0;
		value = toNumber(value);
		if (value === INFINITY || value === -Infinity) return (value < 0 ? -1 : 1) * MAX_INTEGER;
		return value === value ? value : 0;
	}
	/**
	* Converts `value` to an integer.
	*
	* **Note:** This method is loosely based on
	* [`ToInteger`](http://www.ecma-international.org/ecma-262/7.0/#sec-tointeger).
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to convert.
	* @returns {number} Returns the converted integer.
	* @example
	*
	* _.toInteger(3.2);
	* // => 3
	*
	* _.toInteger(Number.MIN_VALUE);
	* // => 0
	*
	* _.toInteger(Infinity);
	* // => 1.7976931348623157e+308
	*
	* _.toInteger('3.2');
	* // => 3
	*/
	function toInteger(value) {
		var result = toFinite(value), remainder = result % 1;
		return result === result ? remainder ? result - remainder : result : 0;
	}
	/**
	* Converts `value` to a number.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to process.
	* @returns {number} Returns the number.
	* @example
	*
	* _.toNumber(3.2);
	* // => 3.2
	*
	* _.toNumber(Number.MIN_VALUE);
	* // => 5e-324
	*
	* _.toNumber(Infinity);
	* // => Infinity
	*
	* _.toNumber('3.2');
	* // => 3.2
	*/
	function toNumber(value) {
		if (typeof value == "number") return value;
		if (isSymbol(value)) return NAN;
		if (isObject(value)) {
			var other = typeof value.valueOf == "function" ? value.valueOf() : value;
			value = isObject(other) ? other + "" : other;
		}
		if (typeof value != "string") return value === 0 ? value : +value;
		value = value.replace(reTrim, "");
		var isBinary = reIsBinary.test(value);
		return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
	}
	/**
	* Converts `value` to a string. An empty string is returned for `null`
	* and `undefined` values. The sign of `-0` is preserved.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to process.
	* @returns {string} Returns the string.
	* @example
	*
	* _.toString(null);
	* // => ''
	*
	* _.toString(-0);
	* // => '-0'
	*
	* _.toString([1, 2, 3]);
	* // => '1,2,3'
	*/
	function toString(value) {
		return value == null ? "" : baseToString(value);
	}
	/**
	* Pads `string` on the right side if it's shorter than `length`. Padding
	* characters are truncated if they exceed `length`.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category String
	* @param {string} [string=''] The string to pad.
	* @param {number} [length=0] The padding length.
	* @param {string} [chars=' '] The string used as padding.
	* @returns {string} Returns the padded string.
	* @example
	*
	* _.padEnd('abc', 6);
	* // => 'abc   '
	*
	* _.padEnd('abc', 6, '_-');
	* // => 'abc_-_'
	*
	* _.padEnd('abc', 3);
	* // => 'abc'
	*/
	function padEnd(string, length, chars) {
		string = toString(string);
		length = toInteger(length);
		var strLength = length ? stringSize(string) : 0;
		return length && strLength < length ? string + createPadding(length - strLength, chars) : string;
	}
	module.exports = padEnd;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/normalize-coord.js
var require_normalize_coord = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var numIsFinite = require_lodash_isfinite();
	var padLeft = require_lodash_padstart();
	var padRight = require_lodash_padend();
	var normalizeCoord = function(number, format) {
		if (number == null) return NaN;
		var numberString = "" + number;
		var sign = "+";
		if (numberString[0] === "-" || numberString[0] === "+") {
			sign = numberString[0];
			numberString = numberString.slice(1);
		}
		if (numberString.indexOf(".") !== -1 || format == null || format.zero == null) return Number(sign + numberString);
		else {
			if (format.places == null || format.places.length !== 2) return NaN;
			var leading = format.places[0];
			var trailing = format.places[1];
			if (!numIsFinite(leading) || !numIsFinite(trailing)) return NaN;
			if (format.zero === "T") numberString = padRight(numberString, leading + trailing, "0");
			else if (format.zero === "L") numberString = padLeft(numberString, leading + trailing, "0");
			else return NaN;
		}
		var before = numberString.slice(0, leading);
		var after = numberString.slice(leading, leading + trailing);
		return Number(sign + before + "." + after);
	};
	module.exports = normalizeCoord;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/parse-coord.js
var require_parse_coord = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var normalize = require_normalize_coord();
	var RE_TRAILING = /[XY]0\d+/;
	var RE_LEADING = /[XY]\d+0(?=\D|$)/;
	var MATCH = [
		{
			coord: "x",
			test: /X([+-]?[\d.]+)/
		},
		{
			coord: "y",
			test: /Y([+-]?[\d.]+)/
		},
		{
			coord: "i",
			test: /I([+-]?[\d.]+)/
		},
		{
			coord: "j",
			test: /J([+-]?[\d.]+)/
		},
		{
			coord: "a",
			test: /A([\d.]+)/
		}
	];
	var parse = function(coord, format) {
		if (coord == null) return {};
		if (format.zero == null || format.places == null) throw new Error("cannot parse coordinate with format undefined");
		return MATCH.reduce(function(result, matcher) {
			var coordMatch = coord.match(matcher.test);
			if (coordMatch) result[matcher.coord] = normalize(coordMatch[1], format);
			return result;
		}, {});
	};
	var detectZero = function(coord) {
		if (RE_LEADING.test(coord)) return "L";
		if (RE_TRAILING.test(coord)) return "T";
		return null;
	};
	module.exports = {
		parse,
		detectZero
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_parse-macro-expression.js
var require__parse_macro_expression = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var RE_OP = /[+\-/xX()]/;
	var RE_NUMBER = /[$\d.]+/;
	var RE_TOKEN = new RegExp([RE_OP.source, RE_NUMBER.source].join("|"), "g");
	module.exports = function parseMacroExpression(parser, expr) {
		var tokens = expr.match(RE_TOKEN);
		var parseExpression;
		var parsePrimary = function() {
			var t = tokens.shift();
			var exp;
			if (RE_NUMBER.test(t)) exp = {
				type: "n",
				val: t
			};
			else {
				exp = parseExpression();
				tokens.shift();
			}
			return exp;
		};
		var parseMultiplication = function() {
			var exp = parsePrimary();
			var t = tokens[0];
			if (t === "X") {
				parser._warn("multiplication in macros should use 'x', not 'X'");
				t = "x";
			}
			while (t === "x" || t === "/") {
				tokens.shift();
				var right = parsePrimary();
				exp = {
					type: t,
					left: exp,
					right
				};
				t = tokens[0];
			}
			return exp;
		};
		parseExpression = function() {
			var exp = parseMultiplication();
			var t = tokens[0];
			while (t === "+" || t === "-") {
				tokens.shift();
				var right = parseMultiplication();
				exp = {
					type: t,
					left: exp,
					right
				};
				t = tokens[0];
			}
			return exp;
		};
		var tree = parseExpression();
		var evaluate = function(op, mods) {
			var getValue = function(t) {
				if (t[0] === "$") return Number(mods[t]);
				return Number(t);
			};
			var type = op.type;
			if (type === "n") return getValue(op.val);
			if (type === "+") return evaluate(op.left, mods) + evaluate(op.right, mods);
			if (type === "-") return evaluate(op.left, mods) - evaluate(op.right, mods);
			if (type === "x") return evaluate(op.left, mods) * evaluate(op.right, mods);
			return evaluate(op.left, mods) / evaluate(op.right, mods);
		};
		return function(mods) {
			return evaluate(tree, mods);
		};
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_parse-macro-block.js
var require__parse_macro_block = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var parseMacroExpr = require__parse_macro_expression();
	var RE_NUM = /^-?[\d.]+$/;
	var RE_VAR_DEF = /^(\$[\d+])=(.+)/;
	var parseMacroBlock = function(parser, block) {
		if (block[0] === "0") return { type: "comment" };
		if (RE_VAR_DEF.test(block)) {
			var varDefMatch = block.match(RE_VAR_DEF);
			var varName = varDefMatch[1];
			var varExpr = varDefMatch[2];
			var evaluate = parseMacroExpr(parser, varExpr);
			var setMods = function(mods) {
				mods[varName] = evaluate(mods);
				return mods;
			};
			return {
				type: "variable",
				set: setMods
			};
		}
		var modVal = function(m) {
			if (RE_NUM.test(m)) return Number(m);
			return parseMacroExpr(parser, m);
		};
		var mods = block.split(",").map(modVal);
		var code = mods[0];
		var exp = mods[1];
		if (code === 1) return {
			type: "circle",
			exp,
			dia: mods[2],
			cx: mods[3],
			cy: mods[4],
			rot: mods[5] || 0
		};
		if (code === 2) parser._warn("macro aperture vector primitives with code 2 are deprecated");
		if (code === 2 || code === 20) return {
			type: "vect",
			exp,
			width: mods[2],
			x1: mods[3],
			y1: mods[4],
			x2: mods[5],
			y2: mods[6],
			rot: mods[7]
		};
		if (code === 21) return {
			type: "rect",
			exp,
			width: mods[2],
			height: mods[3],
			cx: mods[4],
			cy: mods[5],
			rot: mods[6]
		};
		if (code === 22) {
			parser._warn("macro aperture lower-left rectangle primitives are deprecated");
			return {
				type: "rectLL",
				exp,
				width: mods[2],
				height: mods[3],
				x: mods[4],
				y: mods[5],
				rot: mods[6]
			};
		}
		if (code === 4) return {
			type: "outline",
			exp,
			points: mods.slice(3, -1),
			rot: mods[mods.length - 1]
		};
		if (code === 5) return {
			type: "poly",
			exp,
			vertices: mods[2],
			cx: mods[3],
			cy: mods[4],
			dia: mods[5],
			rot: mods[6]
		};
		if (code === 6) return {
			type: "moire",
			exp: 1,
			cx: mods[1],
			cy: mods[2],
			dia: mods[3],
			ringThx: mods[4],
			ringGap: mods[5],
			maxRings: mods[6],
			crossThx: mods[7],
			crossLen: mods[8],
			rot: mods[9]
		};
		if (code === 7) return {
			type: "thermal",
			exp: 1,
			cx: mods[1],
			cy: mods[2],
			outerDia: mods[3],
			innerDia: mods[4],
			gap: mods[5],
			rot: mods[6]
		};
		else parser._warn(code + " is an unrecognized primitive for a macro aperture");
	};
	module.exports = parseMacroBlock;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_parse-gerber.js
var require__parse_gerber = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var commands = require__commands();
	var normalize = require_normalize_coord();
	var parseCoord = require_parse_coord();
	var parseMacroBlock = require__parse_macro_block();
	var RE_MODE = /^G0*([123])/;
	var RE_REGION = /^G3([67])/;
	var RE_ARC = /^G7([45])/;
	var RE_BKP_UNITS = /^G7([01])/;
	var RE_BKP_NOTA = /^G9([01])/;
	var RE_COMMENT = /^G0*4/;
	var RE_TO = /^%TO[^%*]*/;
	var RE_TOOL = /^(?:G54)?D0*([1-9]\d+)/;
	var RE_OP = /D0*([123])$/;
	var RE_COORD = /^(?:G0*[123])?((?:[XYIJ][+-]?\d+){1,4})(?:D0*[123])?$/;
	var RE_UNITS = /^%MO(IN|MM)/;
	var RE_FORMAT = /^%FS([LT]?)([AI]?)(.*)X([0-7])([0-7])Y\4\5/;
	var RE_POLARITY = /^%LP([CD])/;
	var RE_STEP_REP = /^%SR(?:X(\d+)Y(\d+)I([\d.]+)J([\d.]+))?/;
	var RE_TOOL_DEF = /^%ADD0*(\d{2,})([A-Za-z_$][\w\-.]*)(?:,((?:X?[\d.-]+)*))?/;
	var RE_MACRO = /^%AM([A-Za-z_$][\w\-.]*)\*?(.*)/;
	var RE_CADENCE_ALLEGRO_UNITS_IN_FORMAT = /\*MO(IN|MM)$/;
	var parseUnits = function(parser, unitsMatch) {
		var units = unitsMatch === "IN" ? "in" : "mm";
		return parser._push(commands.set("units", units));
	};
	var parseToolDef = function(parser, block) {
		var format = { places: parser.format.places };
		var toolMatch = block.match(RE_TOOL_DEF);
		var tool = toolMatch[1];
		var shapeMatch = toolMatch[2];
		var toolArgs = toolMatch[3] ? toolMatch[3].split("X") : [];
		var shape;
		var maxArgs;
		if (shapeMatch === "C") {
			shape = "circle";
			maxArgs = 3;
		} else if (shapeMatch === "R") {
			shape = "rect";
			maxArgs = 4;
		} else if (shapeMatch === "O") {
			shape = "obround";
			maxArgs = 4;
		} else if (shapeMatch === "P") {
			shape = "poly";
			maxArgs = 5;
		} else {
			shape = shapeMatch;
			maxArgs = 0;
		}
		var val;
		if (shape === "circle") val = [normalize(toolArgs[0], format)];
		else if (shape === "rect" || shape === "obround") val = [normalize(toolArgs[0], format), normalize(toolArgs[1], format)];
		else if (shape === "poly") {
			val = [
				normalize(toolArgs[0], format),
				Number(toolArgs[1]),
				0
			];
			if (toolArgs[2]) val[2] = Number(toolArgs[2]);
		} else val = toolArgs.map(Number);
		var hole = [];
		if (toolArgs[maxArgs - 1]) hole = [normalize(toolArgs[maxArgs - 2], format), normalize(toolArgs[maxArgs - 1], format)];
		else if (toolArgs[maxArgs - 2]) hole = [normalize(toolArgs[maxArgs - 2], format)];
		var toolDef = {
			shape,
			params: val,
			hole
		};
		return parser._push(commands.tool(tool, toolDef));
	};
	var parseMacroDef = function(parser, block) {
		var macroMatch = block.match(RE_MACRO);
		var name = macroMatch[1];
		if (name.match(/-/)) parser._warn("hyphens in macro name are illegal: " + name);
		var blocks = (macroMatch[2].length ? macroMatch[2].split("*") : []).filter(Boolean).map(function(block) {
			return parseMacroBlock(parser, block);
		});
		return parser._push(commands.macro(name, blocks));
	};
	var parse = function(parser, block) {
		if (RE_COMMENT.test(block) || RE_TO.test(block)) return;
		if (block === "M02") return parser._push(commands.done());
		if (RE_REGION.test(block)) {
			var region = block.match(RE_REGION)[1] === "6";
			return parser._push(commands.set("region", region));
		}
		if (RE_ARC.test(block)) {
			var arc = block.match(RE_ARC)[1] === "4" ? "s" : "m";
			return parser._push(commands.set("arc", arc));
		}
		if (RE_UNITS.test(block)) {
			var unitsMatch = block.match(RE_UNITS)[1];
			return parseUnits(parser, unitsMatch);
		}
		if (RE_BKP_UNITS.test(block)) {
			var backupUnits = block.match(RE_BKP_UNITS)[1] === "0" ? "in" : "mm";
			return parser._push(commands.set("backupUnits", backupUnits));
		}
		if (RE_FORMAT.test(block)) {
			var formatMatch = block.match(RE_FORMAT);
			var zero = formatMatch[1];
			var nota = formatMatch[2];
			var unknown = formatMatch[3];
			var leading = Number(formatMatch[4]);
			var trailing = Number(formatMatch[5]);
			var format = parser.format;
			format.zero = format.zero || zero;
			if (!format.places) format.places = [leading, trailing];
			if (!format.zero) {
				format.zero = "L";
				parser._warn("zero suppression missing from format; assuming leading");
			} else if (format.zero === "T") parser._warn("trailing zero suppression has been deprecated");
			if (unknown) parser._warn("unknown characters \"" + unknown + "\" in \"" + block + "\" were ignored");
			var epsilon = 1.5 * Math.pow(10, -format.places[1]);
			parser._push(commands.set("nota", nota));
			parser._push(commands.set("epsilon", epsilon));
			if (RE_CADENCE_ALLEGRO_UNITS_IN_FORMAT.test(block)) {
				var caUnitsMatch = block.match(RE_CADENCE_ALLEGRO_UNITS_IN_FORMAT)[1];
				parseUnits(parser, caUnitsMatch);
			}
			return;
		}
		if (RE_BKP_NOTA.test(block)) {
			var backupNota = block.match(RE_BKP_NOTA)[1] === "0" ? "A" : "I";
			return parser._push(commands.set("backupNota", backupNota));
		}
		if (RE_POLARITY.test(block)) {
			var polarity = block.match(RE_POLARITY)[1];
			return parser._push(commands.level("polarity", polarity));
		}
		if (RE_STEP_REP.test(block)) {
			var stepRepeatMatch = block.match(RE_STEP_REP);
			var x = stepRepeatMatch[1] || 1;
			var y = stepRepeatMatch[2] || 1;
			var i = stepRepeatMatch[3] || 0;
			var j = stepRepeatMatch[4] || 0;
			var sr = {
				x: Number(x),
				y: Number(y),
				i: Number(i),
				j: Number(j)
			};
			return parser._push(commands.level("stepRep", sr));
		}
		if (RE_TOOL.test(block)) {
			var tool = block.match(RE_TOOL)[1];
			return parser._push(commands.set("tool", tool));
		}
		if (RE_TOOL_DEF.test(block)) return parseToolDef(parser, block);
		if (RE_MACRO.test(block)) return parseMacroDef(parser, block);
		if (RE_OP.test(block) || RE_MODE.test(block) || RE_COORD.test(block)) {
			var opMatch = block.match(RE_OP);
			var modeMatch = block.match(RE_MODE);
			var coordMatch = block.match(RE_COORD);
			var mode;
			if (modeMatch) {
				if (modeMatch[1] === "1") mode = "i";
				else if (modeMatch[1] === "2") mode = "cw";
				else mode = "ccw";
				parser._push(commands.set("mode", mode));
			}
			if (opMatch || coordMatch) {
				var opCode = opMatch ? opMatch[1] : "";
				var coordString = coordMatch ? coordMatch[1] : "";
				var coord = parseCoord.parse(coordString, parser.format);
				var op = "last";
				if (opCode === "1") op = "int";
				else if (opCode === "2") op = "move";
				else if (opCode === "3") op = "flash";
				parser._push(commands.op(op, coord));
			}
			return;
		}
		return parser._warn("block \"" + block + "\" was not recognized and was ignored");
	};
	module.exports = parse;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_drill-mode.js
var require__drill_mode = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		DRILL: "5",
		MOVE: "0",
		LINEAR: "1",
		CW_ARC: "2",
		CCW_ARC: "3"
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_parse-drill.js
var require__parse_drill = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var numIsFinite = require_lodash_isfinite();
	var commands = require__commands();
	var drillMode = require__drill_mode();
	var normalize = require_normalize_coord();
	var parseCoord = require_parse_coord();
	var RE_ALTIUM_HINT = /;FILE_FORMAT=(\d):(\d)/;
	var RE_ALTIUM_PLATING_HINT = /;TYPE=(PLATED|NON_PLATED)/;
	var RE_KI_HINT = /;FORMAT={(.):(.)\/ (absolute|.+)? \/ (metric|inch) \/.+(trailing|leading|decimal|keep)/;
	var RE_UNITS = /^(INCH|METRIC|M71|M72)/;
	var RE_ZERO = /,([TL])Z/;
	var RE_FORMAT = /,(0{1,8})\.(0{1,8})/;
	var RE_TOOL_DEF = /T0*(\d+)[\S]*C([\d.]+)/;
	var RE_TOOL_SET = /T0*(\d+)(?![\S]*C)/;
	var RE_COORD = /((?:[XYIJA][+-]?[\d.]+){1,4})(?:G85((?:[XY][+-]?[\d.]+){1,2}))?/;
	var RE_ROUTE = /^G0([01235])/;
	var parseCommentForFormatHints = function(parser, block, line) {
		var result = {};
		if (RE_KI_HINT.test(block)) {
			var kicadMatch = block.match(RE_KI_HINT);
			var leading = Number(kicadMatch[1]);
			var trailing = Number(kicadMatch[2]);
			var absolute = kicadMatch[3];
			var unitSet = kicadMatch[4];
			var suppressionSet = kicadMatch[5];
			if (numIsFinite(leading) && numIsFinite(trailing)) result.places = [leading, trailing];
			if (absolute === "absolute") parser._push(commands.set("backupNota", "A", line));
			else parser._push(commands.set("backupNota", "I", line));
			if (unitSet === "metric") parser._push(commands.set("backupUnits", "mm", line));
			else parser._push(commands.set("backupUnits", "in", line));
			if (suppressionSet === "leading" || suppressionSet === "keep") result.zero = "L";
			else if (suppressionSet === "trailing") result.zero = "T";
			else result.zero = "D";
		} else if (RE_ALTIUM_HINT.test(block)) {
			var altiumMatch = block.match(RE_ALTIUM_HINT);
			result.places = [Number(altiumMatch[1]), Number(altiumMatch[2])];
		} else if (RE_ALTIUM_PLATING_HINT.test(block)) {
			var holePlating = block.match(RE_ALTIUM_PLATING_HINT)[1] === "PLATED" ? "pth" : "npth";
			parser._push(commands.set("holePlating", holePlating, line));
		}
		return result;
	};
	var parseUnits = function(parser, block, line) {
		var unitsMatch = block.match(RE_UNITS);
		var zeroMatch = block.match(RE_ZERO);
		var formatMatch = block.match(RE_FORMAT);
		var units = unitsMatch[1] === "METRIC" || unitsMatch[1] === "M71" ? "mm" : "in";
		var keep = zeroMatch && zeroMatch[1];
		if (parser.format.zero == null && keep) parser.format.zero = keep === "T" ? "L" : "T";
		if (parser.format.places == null) {
			if (formatMatch) parser.format.places = [formatMatch[1].length, formatMatch[2].length];
			else parser.format.places = units === "in" ? [2, 4] : [3, 3];
		}
		parser._push(commands.set("units", units, line));
	};
	var coordToCommand = function(parser, block, line) {
		var coordMatch = block.match(RE_COORD);
		var coord = parseCoord.parse(coordMatch[1], parser.format);
		if (coordMatch[2]) {
			parser._push(commands.op("move", coord, line));
			parser._push(commands.set("mode", "i", line));
			coord = parseCoord.parse(coordMatch[2], parser.format);
			return parser._push(commands.op("int", coord, line));
		}
		if (RE_ROUTE.test(block)) parser._drillMode = block.match(RE_ROUTE)[1];
		switch (parser._drillMode) {
			case drillMode.DRILL: return parser._push(commands.op("flash", coord, line));
			case drillMode.MOVE: return parser._push(commands.op("move", coord, line));
			case drillMode.LINEAR:
				parser._push(commands.set("mode", "i", line));
				return parser._push(commands.op("int", coord, line));
			case drillMode.CW_ARC:
				parser._push(commands.set("mode", "cw", line));
				return parser._push(commands.op("int", coord, line));
			case drillMode.CCW_ARC:
				parser._push(commands.set("mode", "ccw", line));
				return parser._push(commands.op("int", coord, line));
		}
	};
	var parseBlock = function(parser, block, line) {
		if (RE_TOOL_DEF.test(block)) {
			var toolMatch = block.match(RE_TOOL_DEF);
			var toolCode = toolMatch[1];
			var toolDef = {
				shape: "circle",
				params: [normalize(toolMatch[2])],
				hole: []
			};
			return parser._push(commands.tool(toolCode, toolDef, line));
		}
		if (RE_TOOL_SET.test(block)) {
			var toolSet = block.match(RE_TOOL_SET)[1];
			parser._push(commands.set("tool", toolSet, line));
		}
		if (RE_COORD.test(block)) {
			if (!parser.format.places) {
				parser.format.places = [2, 4];
				parser._warn("places format missing; assuming [2, 4]");
			}
			if (!parser.format.zero) {
				parser.format.zero = "T";
				parser._warn("zero suppression missing; assuming trailing suppression");
			}
			return coordToCommand(parser, block, line);
		}
		if (block === "M00" || block === "M30") return parser._push(commands.done(line));
		if (block === "G90") return parser._push(commands.set("nota", "A", line));
		if (block === "G91") return parser._push(commands.set("nota", "I", line));
		if (RE_UNITS.test(block)) return parseUnits(parser, block, line);
	};
	var flush = function(parser) {
		parser._drillStash.forEach(function(data) {
			parseBlock(parser, data.block, data.line);
		});
		parser._drillStash = [];
	};
	var parse = function(parser, block) {
		if (block[0] === ";") {
			var formatHints = parseCommentForFormatHints(parser, block, parser.line);
			Object.keys(formatHints).forEach(function(key) {
				if (!parser.format[key]) parser.format[key] = formatHints[key];
			});
		} else if (!parser.format.zero) {
			parser._drillStash.push({
				line: parser.line,
				block
			});
			if (RE_COORD.test(block)) {
				parser.format.zero = parseCoord.detectZero(block);
				if (parser.format.zero) parser._warn("zero suppression missing; detected " + (parser.format.zero === "L" ? "leading" : "trailing") + " suppression");
			}
			if (parser.format.zero || RE_ZERO.test(block) || parser._drillStash.length >= 1e3) flush(parser);
		} else parseBlock(parser, block, parser.line);
	};
	module.exports = {
		parse,
		flush
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/_warning.js
var require__warning$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var warning = function(message, line) {
		return {
			message,
			line
		};
	};
	module.exports = warning;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/lib/parser.js
var require_parser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var StringDecoder = __require("string_decoder").StringDecoder;
	var inherits = require_inherits();
	var Transform = require_readable().Transform;
	var determineFiletype = require__determine_filetype();
	var getNext = require_get_next_block();
	var parseGerber = require__parse_gerber();
	var parseDrill = require__parse_drill();
	var warning = require__warning$1();
	var drillMode = require__drill_mode();
	var LIMIT = 65535;
	var Parser = function(places, zero, filetype) {
		Transform.call(this, { readableObjectMode: true });
		this._decoder = new StringDecoder("utf8");
		this._stash = "";
		this._index = 0;
		this._drillMode = drillMode.DRILL;
		this._drillStash = [];
		this._syncResult = null;
		this.line = 0;
		this.format = {
			places,
			zero,
			filetype
		};
	};
	inherits(Parser, Transform);
	Parser.prototype._process = function(chunk, filetype) {
		while (this._index < chunk.length) {
			var next = getNext(filetype, chunk, this._index);
			this._index += next.read;
			this.line += next.lines;
			this._stash += next.rem;
			if (next.block) {
				if (filetype === "gerber") parseGerber(this, next.block);
				else parseDrill.parse(this, next.block);
			}
		}
	};
	Parser.prototype._transform = function(chunk, encoding, done) {
		var filetype = this.format.filetype;
		chunk = this._decoder.write(chunk);
		if (!filetype) {
			filetype = determineFiletype(chunk, this._index, LIMIT);
			this._index += chunk.length;
			if (!filetype) {
				if (this._index >= LIMIT) return done(/* @__PURE__ */ new Error("unable to determine filetype"));
				this._stash += chunk;
				return done();
			} else {
				this.format.filetype = filetype;
				this._index = 0;
			}
		}
		chunk = this._stash + chunk;
		this._stash = "";
		this._process(chunk, filetype);
		this._index = 0;
		done();
	};
	Parser.prototype._flush = function(done) {
		if (this.format.filetype === "drill") parseDrill.flush(this);
		return done && done();
	};
	Parser.prototype._push = function(data) {
		if (data.line === -1) data.line = this.line;
		(!this._syncResult ? this : this._syncResult).push(data);
	};
	Parser.prototype._warn = function(message) {
		this.emit("warning", warning(message, this.line));
	};
	Parser.prototype.parseSync = function(file) {
		var filetype = determineFiletype(file, this._index, 100 * LIMIT);
		this.format.filetype = filetype;
		this._syncResult = [];
		this._process(file, filetype);
		this._flush();
		return this._syncResult;
	};
	module.exports = Parser;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-parser@4.2.7/node_modules/gerber-parser/index.js
var require_gerber_parser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var isFinite = require_lodash_isfinite();
	var Parser = require_parser();
	var verifyPlaces = function(p) {
		if (Array.isArray(p) && p.length === 2 && isFinite(p[0]) && isFinite(p[1])) return p;
		throw new Error("places must be an array of two whole numbers");
	};
	var verifyZero = function(z) {
		if (z === "T" || z === "L") return z;
		throw new Error("zero suppression must be 'L' or 'T'");
	};
	var verifyFiletype = function(f) {
		if (f === "gerber" || f === "drill") return f;
		throw new Error("filetype must be \"drill\" or \"gerber\"");
	};
	module.exports = function(options) {
		options = options || {};
		return new Parser(options.places ? verifyPlaces(options.places) : null, options.zero ? verifyZero(options.zero) : null, options.filetype ? verifyFiletype(options.filetype) : null);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/lodash.fill@3.4.0/node_modules/lodash.fill/index.js
var require_lodash_fill = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* lodash (Custom Build) <https://lodash.com/>
	* Build: `lodash modularize exports="npm" -o ./`
	* Copyright jQuery Foundation and other contributors <https://jquery.org/>
	* Released under MIT license <https://lodash.com/license>
	* Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
	* Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
	*/
	/** Used as references for various `Number` constants. */
	var INFINITY = 1 / 0;
	var MAX_SAFE_INTEGER = 9007199254740991;
	var MAX_INTEGER = 17976931348623157e292;
	var NAN = NaN;
	/** Used as references for the maximum length and index of an array. */
	var MAX_ARRAY_LENGTH = 4294967295;
	/** `Object#toString` result references. */
	var funcTag = "[object Function]";
	var genTag = "[object GeneratorFunction]";
	var symbolTag = "[object Symbol]";
	/** Used to match leading and trailing whitespace. */
	var reTrim = /^\s+|\s+$/g;
	/** Used to detect bad signed hexadecimal string values. */
	var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
	/** Used to detect binary string values. */
	var reIsBinary = /^0b[01]+$/i;
	/** Used to detect octal string values. */
	var reIsOctal = /^0o[0-7]+$/i;
	/** Used to detect unsigned integer values. */
	var reIsUint = /^(?:0|[1-9]\d*)$/;
	/** Built-in method references without a dependency on `root`. */
	var freeParseInt = parseInt;
	/**
	* Used to resolve the
	* [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
	* of values.
	*/
	var objectToString = Object.prototype.toString;
	/**
	* The base implementation of `_.clamp` which doesn't coerce arguments.
	*
	* @private
	* @param {number} number The number to clamp.
	* @param {number} [lower] The lower bound.
	* @param {number} upper The upper bound.
	* @returns {number} Returns the clamped number.
	*/
	function baseClamp(number, lower, upper) {
		if (number === number) {
			if (upper !== void 0) number = number <= upper ? number : upper;
			if (lower !== void 0) number = number >= lower ? number : lower;
		}
		return number;
	}
	/**
	* The base implementation of `_.fill` without an iteratee call guard.
	*
	* @private
	* @param {Array} array The array to fill.
	* @param {*} value The value to fill `array` with.
	* @param {number} [start=0] The start position.
	* @param {number} [end=array.length] The end position.
	* @returns {Array} Returns `array`.
	*/
	function baseFill(array, value, start, end) {
		var length = array.length;
		start = toInteger(start);
		if (start < 0) start = -start > length ? 0 : length + start;
		end = end === void 0 || end > length ? length : toInteger(end);
		if (end < 0) end += length;
		end = start > end ? 0 : toLength(end);
		while (start < end) array[start++] = value;
		return array;
	}
	/**
	* Checks if `value` is a valid array-like index.
	*
	* @private
	* @param {*} value The value to check.
	* @param {number} [length=MAX_SAFE_INTEGER] The upper bounds of a valid index.
	* @returns {boolean} Returns `true` if `value` is a valid index, else `false`.
	*/
	function isIndex(value, length) {
		length = length == null ? MAX_SAFE_INTEGER : length;
		return !!length && (typeof value == "number" || reIsUint.test(value)) && value > -1 && value % 1 == 0 && value < length;
	}
	/**
	* Checks if the given arguments are from an iteratee call.
	*
	* @private
	* @param {*} value The potential iteratee value argument.
	* @param {*} index The potential iteratee index or key argument.
	* @param {*} object The potential iteratee object argument.
	* @returns {boolean} Returns `true` if the arguments are from an iteratee call,
	*  else `false`.
	*/
	function isIterateeCall(value, index, object) {
		if (!isObject(object)) return false;
		var type = typeof index;
		if (type == "number" ? isArrayLike(object) && isIndex(index, object.length) : type == "string" && index in object) return eq(object[index], value);
		return false;
	}
	/**
	* Fills elements of `array` with `value` from `start` up to, but not
	* including, `end`.
	*
	* **Note:** This method mutates `array`.
	*
	* @static
	* @memberOf _
	* @since 3.2.0
	* @category Array
	* @param {Array} array The array to fill.
	* @param {*} value The value to fill `array` with.
	* @param {number} [start=0] The start position.
	* @param {number} [end=array.length] The end position.
	* @returns {Array} Returns `array`.
	* @example
	*
	* var array = [1, 2, 3];
	*
	* _.fill(array, 'a');
	* console.log(array);
	* // => ['a', 'a', 'a']
	*
	* _.fill(Array(3), 2);
	* // => [2, 2, 2]
	*
	* _.fill([4, 6, 8, 10], '*', 1, 3);
	* // => [4, '*', '*', 10]
	*/
	function fill(array, value, start, end) {
		var length = array ? array.length : 0;
		if (!length) return [];
		if (start && typeof start != "number" && isIterateeCall(array, value, start)) {
			start = 0;
			end = length;
		}
		return baseFill(array, value, start, end);
	}
	/**
	* Performs a
	* [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
	* comparison between two values to determine if they are equivalent.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to compare.
	* @param {*} other The other value to compare.
	* @returns {boolean} Returns `true` if the values are equivalent, else `false`.
	* @example
	*
	* var object = { 'a': 1 };
	* var other = { 'a': 1 };
	*
	* _.eq(object, object);
	* // => true
	*
	* _.eq(object, other);
	* // => false
	*
	* _.eq('a', 'a');
	* // => true
	*
	* _.eq('a', Object('a'));
	* // => false
	*
	* _.eq(NaN, NaN);
	* // => true
	*/
	function eq(value, other) {
		return value === other || value !== value && other !== other;
	}
	/**
	* Checks if `value` is array-like. A value is considered array-like if it's
	* not a function and has a `value.length` that's an integer greater than or
	* equal to `0` and less than or equal to `Number.MAX_SAFE_INTEGER`.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is array-like, else `false`.
	* @example
	*
	* _.isArrayLike([1, 2, 3]);
	* // => true
	*
	* _.isArrayLike(document.body.children);
	* // => true
	*
	* _.isArrayLike('abc');
	* // => true
	*
	* _.isArrayLike(_.noop);
	* // => false
	*/
	function isArrayLike(value) {
		return value != null && isLength(value.length) && !isFunction(value);
	}
	/**
	* Checks if `value` is classified as a `Function` object.
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a function, else `false`.
	* @example
	*
	* _.isFunction(_);
	* // => true
	*
	* _.isFunction(/abc/);
	* // => false
	*/
	function isFunction(value) {
		var tag = isObject(value) ? objectToString.call(value) : "";
		return tag == funcTag || tag == genTag;
	}
	/**
	* Checks if `value` is a valid array-like length.
	*
	* **Note:** This method is loosely based on
	* [`ToLength`](http://ecma-international.org/ecma-262/7.0/#sec-tolength).
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a valid length, else `false`.
	* @example
	*
	* _.isLength(3);
	* // => true
	*
	* _.isLength(Number.MIN_VALUE);
	* // => false
	*
	* _.isLength(Infinity);
	* // => false
	*
	* _.isLength('3');
	* // => false
	*/
	function isLength(value) {
		return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
	}
	/**
	* Checks if `value` is the
	* [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
	* of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is an object, else `false`.
	* @example
	*
	* _.isObject({});
	* // => true
	*
	* _.isObject([1, 2, 3]);
	* // => true
	*
	* _.isObject(_.noop);
	* // => true
	*
	* _.isObject(null);
	* // => false
	*/
	function isObject(value) {
		var type = typeof value;
		return !!value && (type == "object" || type == "function");
	}
	/**
	* Checks if `value` is object-like. A value is object-like if it's not `null`
	* and has a `typeof` result of "object".
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is object-like, else `false`.
	* @example
	*
	* _.isObjectLike({});
	* // => true
	*
	* _.isObjectLike([1, 2, 3]);
	* // => true
	*
	* _.isObjectLike(_.noop);
	* // => false
	*
	* _.isObjectLike(null);
	* // => false
	*/
	function isObjectLike(value) {
		return !!value && typeof value == "object";
	}
	/**
	* Checks if `value` is classified as a `Symbol` primitive or object.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
	* @example
	*
	* _.isSymbol(Symbol.iterator);
	* // => true
	*
	* _.isSymbol('abc');
	* // => false
	*/
	function isSymbol(value) {
		return typeof value == "symbol" || isObjectLike(value) && objectToString.call(value) == symbolTag;
	}
	/**
	* Converts `value` to a finite number.
	*
	* @static
	* @memberOf _
	* @since 4.12.0
	* @category Lang
	* @param {*} value The value to convert.
	* @returns {number} Returns the converted number.
	* @example
	*
	* _.toFinite(3.2);
	* // => 3.2
	*
	* _.toFinite(Number.MIN_VALUE);
	* // => 5e-324
	*
	* _.toFinite(Infinity);
	* // => 1.7976931348623157e+308
	*
	* _.toFinite('3.2');
	* // => 3.2
	*/
	function toFinite(value) {
		if (!value) return value === 0 ? value : 0;
		value = toNumber(value);
		if (value === INFINITY || value === -Infinity) return (value < 0 ? -1 : 1) * MAX_INTEGER;
		return value === value ? value : 0;
	}
	/**
	* Converts `value` to an integer.
	*
	* **Note:** This method is loosely based on
	* [`ToInteger`](http://www.ecma-international.org/ecma-262/7.0/#sec-tointeger).
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to convert.
	* @returns {number} Returns the converted integer.
	* @example
	*
	* _.toInteger(3.2);
	* // => 3
	*
	* _.toInteger(Number.MIN_VALUE);
	* // => 0
	*
	* _.toInteger(Infinity);
	* // => 1.7976931348623157e+308
	*
	* _.toInteger('3.2');
	* // => 3
	*/
	function toInteger(value) {
		var result = toFinite(value), remainder = result % 1;
		return result === result ? remainder ? result - remainder : result : 0;
	}
	/**
	* Converts `value` to an integer suitable for use as the length of an
	* array-like object.
	*
	* **Note:** This method is based on
	* [`ToLength`](http://ecma-international.org/ecma-262/7.0/#sec-tolength).
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to convert.
	* @returns {number} Returns the converted integer.
	* @example
	*
	* _.toLength(3.2);
	* // => 3
	*
	* _.toLength(Number.MIN_VALUE);
	* // => 0
	*
	* _.toLength(Infinity);
	* // => 4294967295
	*
	* _.toLength('3.2');
	* // => 3
	*/
	function toLength(value) {
		return value ? baseClamp(toInteger(value), 0, MAX_ARRAY_LENGTH) : 0;
	}
	/**
	* Converts `value` to a number.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to process.
	* @returns {number} Returns the number.
	* @example
	*
	* _.toNumber(3.2);
	* // => 3.2
	*
	* _.toNumber(Number.MIN_VALUE);
	* // => 5e-324
	*
	* _.toNumber(Infinity);
	* // => Infinity
	*
	* _.toNumber('3.2');
	* // => 3.2
	*/
	function toNumber(value) {
		if (typeof value == "number") return value;
		if (isSymbol(value)) return NAN;
		if (isObject(value)) {
			var other = typeof value.valueOf == "function" ? value.valueOf() : value;
			value = isObject(other) ? other + "" : other;
		}
		if (typeof value != "string") return value === 0 ? value : +value;
		value = value.replace(reTrim, "");
		var isBinary = reIsBinary.test(value);
		return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
	}
	module.exports = fill;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-plotter@4.2.8_gerber-parser@4.2.7/node_modules/gerber-plotter/lib/path-graph.js
var require_path_graph = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var fill = require_lodash_fill();
	var find = function(collection, condition) {
		var element;
		var i = 0;
		for (; i < collection.length; i++) {
			element = collection[i];
			if (condition(element)) return element;
		}
	};
	var findClosest = function(points, position, fillGaps) {
		return points.reduce(function(prev, point) {
			var d = distance(position, point.position);
			if (d < fillGaps && d < prev.distance) return {
				point,
				distance: d
			};
			return prev;
		}, {
			point: void 0,
			distance: Infinity
		}).point;
	};
	var distance = function(point, target) {
		return Math.sqrt(Math.pow(point[0] - target[0], 2) + Math.pow(point[1] - target[1], 2));
	};
	var pointsEqual = function(point, target) {
		return point[0] === target[0] && point[1] === target[1];
	};
	var lineSegmentsEqual = function(segment, target) {
		return segment.type === "line" && (pointsEqual(segment.start, target.start) && pointsEqual(segment.end, target.end) || pointsEqual(segment.start, target.end) && pointsEqual(segment.end, target.start));
	};
	var reverseSegment = function(segment) {
		var reversed = {
			type: segment.type,
			start: segment.end,
			end: segment.start
		};
		if (segment.type === "arc") {
			reversed.center = segment.center;
			reversed.radius = segment.radius;
			reversed.sweep = segment.sweep;
			reversed.dir = segment.dir === "cw" ? "ccw" : "cw";
		}
		return reversed;
	};
	var PathGraph = function(optimize, fillGaps) {
		this._edges = [];
		this._optimize = optimize;
		this._fillGaps = fillGaps;
		this.length = 0;
	};
	PathGraph.prototype.add = function(newSeg) {
		var edge = {
			segment: newSeg,
			start: newSeg.start,
			end: newSeg.end
		};
		this._edges.push(edge);
		this.length++;
	};
	PathGraph.prototype._fillGapsAndOptimize = function() {
		var newSegs = this._edges.map(function(x) {
			return x.segment;
		});
		this._edges = [];
		this.length = 0;
		var points = newSegs.reduce(function(prev, seg) {
			return prev.concat([{
				position: seg.start,
				edges: []
			}, {
				position: seg.end,
				edges: []
			}]);
		}, []);
		var len = newSegs.length;
		for (var i = 0; i < len; i++) {
			var newSeg = newSegs[i];
			var start;
			var end;
			var fillGaps = this._fillGaps;
			var startIndex = i * 2;
			var endIndex = startIndex + 1;
			var otherPoints = points.slice(0, startIndex).concat(points.slice(endIndex + 1));
			start = findClosest(otherPoints, newSeg.start, fillGaps);
			end = findClosest(otherPoints, newSeg.end, fillGaps);
			if (!start) start = {
				position: newSeg.start,
				edges: []
			};
			else if (fillGaps) newSeg.start = start.position;
			if (!end) end = {
				position: newSeg.end,
				edges: []
			};
			else if (fillGaps) newSeg.end = end.position;
			if (!find(this._edges, function(edge) {
				return lineSegmentsEqual(edge.segment, newSeg);
			})) {
				var newEdgeIndex = this._edges.length;
				var edge = {
					segment: newSeg,
					start,
					end
				};
				points[startIndex].edges.push(newEdgeIndex);
				points[startIndex].position = edge.start.position;
				points[endIndex].edges.push(newEdgeIndex);
				points[endIndex].position = edge.end.position;
				this._edges.push(edge);
				this.length++;
			}
		}
		this._edges.forEach(function(edge) {
			points.forEach(function(point) {
				if (pointsEqual(point.position, edge.start.position)) edge.start.edges = edge.start.edges.concat(point.edges);
				if (pointsEqual(point.position, edge.end.position)) edge.end.edges = edge.end.edges.concat(point.edges);
			});
		});
	};
	PathGraph.prototype.traverse = function() {
		if (!this._optimize) return this._edges.map(function(edge) {
			return edge.segment;
		});
		this._fillGapsAndOptimize();
		var walked = fill(Array(this._edges.length), false);
		var discovered = [];
		var result = [];
		var current;
		var currentEdge;
		var currentEnd;
		var currentSegment;
		var lastEnd = { position: [] };
		while (result.length < this._edges.length) {
			current = walked.indexOf(false);
			discovered.push(current);
			while (discovered.length) {
				current = discovered.pop();
				if (!walked[current]) {
					walked[current] = true;
					currentEdge = this._edges[current];
					currentEnd = currentEdge.end;
					if (pointsEqual(lastEnd.position, currentEnd.position)) {
						currentSegment = reverseSegment(currentEdge.segment);
						lastEnd = currentEdge.start;
					} else {
						currentSegment = currentEdge.segment;
						lastEnd = currentEdge.end;
					}
					lastEnd.edges.reverse().forEach(function(seg) {
						if (!walked[seg]) discovered.push(seg);
					});
					result.push(currentSegment);
				}
			}
		}
		return result;
	};
	module.exports = PathGraph;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-plotter@4.2.8_gerber-parser@4.2.7/node_modules/gerber-plotter/lib/_warning.js
var require__warning = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var warning = function(message, line) {
		return {
			message,
			line
		};
	};
	module.exports = warning;
}));
//#endregion
//#region ../../node_modules/.pnpm/lodash.isfunction@3.0.9/node_modules/lodash.isfunction/index.js
var require_lodash_isfunction = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Lodash (Custom Build) <https://lodash.com/>
	* Build: `lodash modularize exports="npm" -o ./`
	* Copyright JS Foundation and other contributors <https://js.foundation/>
	* Released under MIT license <https://lodash.com/license>
	* Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
	* Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
	*/
	/** `Object#toString` result references. */
	var asyncTag = "[object AsyncFunction]";
	var funcTag = "[object Function]";
	var genTag = "[object GeneratorFunction]";
	var nullTag = "[object Null]";
	var proxyTag = "[object Proxy]";
	var undefinedTag = "[object Undefined]";
	/** Detect free variable `global` from Node.js. */
	var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
	/** Detect free variable `self`. */
	var freeSelf = typeof self == "object" && self && self.Object === Object && self;
	/** Used as a reference to the global object. */
	var root = freeGlobal || freeSelf || Function("return this")();
	/** Used for built-in method references. */
	var objectProto = Object.prototype;
	/** Used to check objects for own properties. */
	var hasOwnProperty = objectProto.hasOwnProperty;
	/**
	* Used to resolve the
	* [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
	* of values.
	*/
	var nativeObjectToString = objectProto.toString;
	/** Built-in value references. */
	var Symbol = root.Symbol;
	var symToStringTag = Symbol ? Symbol.toStringTag : void 0;
	/**
	* The base implementation of `getTag` without fallbacks for buggy environments.
	*
	* @private
	* @param {*} value The value to query.
	* @returns {string} Returns the `toStringTag`.
	*/
	function baseGetTag(value) {
		if (value == null) return value === void 0 ? undefinedTag : nullTag;
		return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
	}
	/**
	* A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
	*
	* @private
	* @param {*} value The value to query.
	* @returns {string} Returns the raw `toStringTag`.
	*/
	function getRawTag(value) {
		var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
		try {
			value[symToStringTag] = void 0;
			var unmasked = true;
		} catch (e) {}
		var result = nativeObjectToString.call(value);
		if (unmasked) {
			if (isOwn) value[symToStringTag] = tag;
			else delete value[symToStringTag];
		}
		return result;
	}
	/**
	* Converts `value` to a string using `Object.prototype.toString`.
	*
	* @private
	* @param {*} value The value to convert.
	* @returns {string} Returns the converted string.
	*/
	function objectToString(value) {
		return nativeObjectToString.call(value);
	}
	/**
	* Checks if `value` is classified as a `Function` object.
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a function, else `false`.
	* @example
	*
	* _.isFunction(_);
	* // => true
	*
	* _.isFunction(/abc/);
	* // => false
	*/
	function isFunction(value) {
		if (!isObject(value)) return false;
		var tag = baseGetTag(value);
		return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
	}
	/**
	* Checks if `value` is the
	* [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
	* of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is an object, else `false`.
	* @example
	*
	* _.isObject({});
	* // => true
	*
	* _.isObject([1, 2, 3]);
	* // => true
	*
	* _.isObject(_.noop);
	* // => true
	*
	* _.isObject(null);
	* // => false
	*/
	function isObject(value) {
		var type = typeof value;
		return value != null && (type == "object" || type == "function");
	}
	module.exports = isFunction;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-plotter@4.2.8_gerber-parser@4.2.7/node_modules/gerber-plotter/lib/_box.js
var require__box = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var newBox = function() {
		return [
			Infinity,
			Infinity,
			-Infinity,
			-Infinity
		];
	};
	var add = function(box, target) {
		return [
			Math.min(box[0], target[0]),
			Math.min(box[1], target[1]),
			Math.max(box[2], target[2]),
			Math.max(box[3], target[3])
		];
	};
	var addPoint = function(box, point) {
		return [
			Math.min(box[0], point[0]),
			Math.min(box[1], point[1]),
			Math.max(box[2], point[0]),
			Math.max(box[3], point[1])
		];
	};
	var addCircle = function(box, r, cx, cy) {
		return [
			Math.min(box[0], cx - r),
			Math.min(box[1], cy - r),
			Math.max(box[2], cx + r),
			Math.max(box[3], cy + r)
		];
	};
	var translate = function(box, delta) {
		var dx = delta[0];
		var dy = delta[1];
		return [
			box[0] + dx,
			box[1] + dy,
			box[2] + dx,
			box[3] + dy
		];
	};
	var repeat = function(box, repeat) {
		return add(box, translate(box, repeat));
	};
	module.exports = {
		new: newBox,
		add,
		addPoint,
		addCircle,
		translate,
		repeat
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-plotter@4.2.8_gerber-parser@4.2.7/node_modules/gerber-plotter/lib/_pad-shape.js
var require__pad_shape = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var isFunction = require_lodash_isfunction();
	var isFinite = require_lodash_isfinite();
	var boundingBox = require__box();
	var roundToPrecision = function(number) {
		var rounded = Math.round(number * 1e8) / 1e8;
		if (rounded === 0) return 0;
		return rounded;
	};
	var degreesToRadians = function(degrees) {
		return degrees * Math.PI / 180;
	};
	var rotatePointAboutOrigin = function(point, rot) {
		rot = degreesToRadians(rot);
		var sin = Math.sin(rot);
		var cos = Math.cos(rot);
		var x = point[0];
		var y = point[1];
		return [roundToPrecision(x * cos - y * sin), roundToPrecision(x * sin + y * cos)];
	};
	var circle = function(dia, cx, cy, rot) {
		var r = dia / 2;
		cx = cx || 0;
		cy = cy || 0;
		if (rot && (cx || cy)) {
			var rotatedCenter = rotatePointAboutOrigin([cx, cy], rot);
			cx = rotatedCenter[0];
			cy = rotatedCenter[1];
		}
		return {
			shape: {
				type: "circle",
				cx,
				cy,
				r: dia / 2
			},
			box: boundingBox.addCircle(boundingBox.new(), r, cx, cy)
		};
	};
	var vect = function(x1, y1, x2, y2, width, rot) {
		if (rot) {
			var start = rotatePointAboutOrigin([x1, y1], rot);
			var end = rotatePointAboutOrigin([x2, y2], rot);
			x1 = start[0];
			y1 = start[1];
			x2 = end[0];
			y2 = end[1];
		}
		var m = (y2 - y1) / (x2 - x1);
		var hWidth = width / 2;
		var sin = hWidth;
		var cos = hWidth;
		if (isFinite(m)) {
			sin *= m / Math.sqrt(1 + Math.pow(m, 2));
			cos *= 1 / Math.sqrt(1 + Math.pow(m, 2));
		} else cos = 0;
		var points = [];
		points.push([roundToPrecision(x1 + sin), roundToPrecision(y1 - cos)]);
		points.push([roundToPrecision(x2 + sin), roundToPrecision(y2 - cos)]);
		points.push([roundToPrecision(x2 - sin), roundToPrecision(y2 + cos)]);
		points.push([roundToPrecision(x1 - sin), roundToPrecision(y1 + cos)]);
		var box = points.reduce(function(result, p) {
			return boundingBox.addPoint(result, p);
		}, boundingBox.new());
		return {
			shape: {
				type: "poly",
				points
			},
			box
		};
	};
	var rect = function(width, height, r, cx, cy, rot) {
		cx = cx || 0;
		cy = cy || 0;
		r = r || 0;
		rot = rot || 0;
		var hWidth = width / 2;
		var hHeight = height / 2;
		if (rot) {
			var x1 = cx - hWidth;
			var x2 = cx + hWidth;
			return vect(x1, cy, x2, cy, height, rot);
		}
		return {
			shape: {
				type: "rect",
				cx,
				cy,
				r,
				width,
				height
			},
			box: [
				-hWidth + cx,
				-hHeight + cy,
				hWidth + cx,
				hHeight + cy
			]
		};
	};
	var outlinePolygon = function(flatPoints, rot) {
		var points = [];
		var box = boundingBox.new();
		var point;
		for (var i = 0; i < flatPoints.length - 2; i += 2) {
			point = [flatPoints[i], flatPoints[i + 1]];
			if (rot) point = rotatePointAboutOrigin(point, rot);
			points.push(point);
			box = boundingBox.addPoint(box, point);
		}
		return {
			shape: {
				type: "poly",
				points
			},
			box
		};
	};
	var regularPolygon = function(dia, nPoints, rot, cx, cy) {
		cx = cx || 0;
		cy = cy || 0;
		var points = [];
		var box = boundingBox.new();
		var r = dia / 2;
		var offset = rot * Math.PI / 180;
		var step = 2 * Math.PI / nPoints;
		var theta;
		var x;
		var y;
		for (var n = 0; n < nPoints; n++) {
			theta = step * n + offset;
			x = cx + roundToPrecision(r * Math.cos(theta));
			y = cy + roundToPrecision(r * Math.sin(theta));
			box = boundingBox.addPoint(box, [x, y]);
			points.push([x, y]);
		}
		return {
			shape: {
				type: "poly",
				points
			},
			box
		};
	};
	var ring = function(cx, cy, r, width) {
		return {
			type: "ring",
			cx,
			cy,
			r,
			width
		};
	};
	var moire = function(dia, ringThx, ringGap, maxRings, crossThx, crossLen, cx, cy, rot) {
		var r = dia / 2;
		var shape = [];
		var box = boundingBox.addCircle(boundingBox.new(), r, cx, cy);
		var halfThx = ringThx / 2;
		var gapAndHalfThx = ringGap + halfThx;
		while (r > ringThx && shape.length < maxRings) {
			r -= halfThx;
			shape.push(ring(cx, cy, roundToPrecision(r), ringThx));
			r -= gapAndHalfThx;
		}
		if (r > 0 && shape.length < maxRings) shape.push(circle(roundToPrecision(2 * r), cx, cy).shape);
		var horCross = rect(crossLen, crossThx, 0, cx, cy, rot);
		var verCross = rect(crossThx, crossLen, 0, cx, cy, rot);
		shape.push(horCross.shape);
		shape.push(verCross.shape);
		box = boundingBox.add(box, horCross.box);
		box = boundingBox.add(box, verCross.box);
		return {
			shape,
			box
		};
	};
	var thermal = function(cx, cy, outerDia, innerDia, gap, rot) {
		var side = roundToPrecision((outerDia - gap) / 2);
		var offset = roundToPrecision((outerDia + gap) / 4);
		var width = roundToPrecision((outerDia - innerDia) / 2);
		var r = roundToPrecision((outerDia - width) / 2);
		var box = boundingBox.addCircle(boundingBox.new(), outerDia / 2, cx, cy);
		return {
			shape: {
				type: "clip",
				shape: [
					rect(side, side, 0, cx + offset, cy + offset, rot).shape,
					rect(side, side, 0, cx - offset, cy + offset, rot).shape,
					rect(side, side, 0, cx - offset, cy - offset, rot).shape,
					rect(side, side, 0, cx + offset, cy - offset, rot).shape
				],
				clip: ring(cx, cy, r, width)
			},
			box
		};
	};
	var runMacro = function(mods, blocks) {
		var emptyMacro = {
			shape: [],
			box: boundingBox.new()
		};
		var exposure = 1;
		blocks = blocks || [];
		return blocks.reduce(function(result, block) {
			var shapeAndBox;
			if (block.type !== "variable" && block.type !== "comment") block = Object.keys(block).reduce(function(result, key) {
				var value = block[key];
				result[key] = resolveValue(value);
				return result;
				function resolveValue(v) {
					if (Array.isArray(v)) return v.map(resolveValue);
					else if (isFunction(v)) return v(mods);
					else return v;
				}
			}, {});
			if (block.exp != null && block.exp !== exposure) {
				result.shape.push({
					type: "layer",
					polarity: block.exp === 1 ? "dark" : "clear",
					box: result.box.slice(0)
				});
				exposure = block.exp;
			}
			switch (block.type) {
				case "circle":
					shapeAndBox = circle(block.dia, block.cx, block.cy, block.rot);
					break;
				case "vect":
					shapeAndBox = vect(block.x1, block.y1, block.x2, block.y2, block.width, block.rot);
					break;
				case "rect":
					shapeAndBox = rect(block.width, block.height, 0, block.cx, block.cy, block.rot);
					break;
				case "rectLL":
					var hHeight = block.height / 2;
					var hWidth = block.width / 2;
					var cx = block.x + hWidth;
					var cy = block.y + hHeight;
					shapeAndBox = rect(block.width, block.height, 0, cx, cy, block.rot);
					break;
				case "outline":
					shapeAndBox = outlinePolygon(block.points, block.rot);
					break;
				case "poly":
					shapeAndBox = regularPolygon(block.dia, block.vertices, block.rot, block.cx, block.cy);
					break;
				case "moire":
					shapeAndBox = moire(block.dia, block.ringThx, block.ringGap, block.maxRings, block.crossThx, block.crossLen, block.cx, block.cy, block.rot);
					break;
				case "thermal":
					shapeAndBox = thermal(block.cx, block.cy, block.outerDia, block.innerDia, block.gap, block.rot);
					break;
				case "variable":
					mods = block.set(mods);
					return result;
				default: return result;
			}
			result.shape = result.shape.concat(shapeAndBox.shape);
			if (exposure === 1) result.box = boundingBox.add(result.box, shapeAndBox.box);
			return result;
		}, emptyMacro);
	};
	module.exports = function padShape(tool, macros) {
		var shape = [];
		var box = boundingBox.new();
		var toolShape = tool.shape;
		var params = tool.params;
		var holeShape;
		var shapeAndBox;
		if (toolShape === "circle") shapeAndBox = circle(params[0]);
		else if (toolShape === "rect") shapeAndBox = rect(params[0], params[1]);
		else if (toolShape === "obround") shapeAndBox = rect(params[0], params[1], Math.min(params[0], params[1]) / 2);
		else if (toolShape === "poly") shapeAndBox = regularPolygon(params[0], params[1], params[2]);
		else return runMacro(params.reduce(function(result, val, index) {
			result["$" + (index + 1)] = val;
			return result;
		}, {}), macros[toolShape]);
		shape.push(shapeAndBox.shape);
		box = boundingBox.add(box, shapeAndBox.box);
		if (tool.hole.length) {
			holeShape = tool.hole.length === 1 ? circle(tool.hole[0]).shape : rect(tool.hole[0], tool.hole[1]).shape;
			shape.push({
				type: "layer",
				polarity: "clear",
				box
			}, holeShape);
		}
		return {
			shape,
			box
		};
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-plotter@4.2.8_gerber-parser@4.2.7/node_modules/gerber-plotter/lib/_operate.js
var require__operate = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var boundingBox = require__box();
	var HALF_PI = Math.PI / 2;
	var PI = Math.PI;
	var TWO_PI = Math.PI * 2;
	var THREE_HALF_PI = 3 * Math.PI / 2;
	var flash = function(coord, tool, region, plotter) {
		if (region) {
			plotter._warn("flash in region ignored");
			return boundingBox.new();
		}
		if (!tool) {
			plotter._warn("flash with unknown tool ignored");
			return boundingBox.new();
		}
		if (!tool.flashed) {
			tool.flashed = true;
			plotter.push({
				type: "shape",
				tool: tool.code,
				shape: tool.pad
			});
		}
		plotter.push({
			type: "pad",
			tool: tool.code,
			x: coord[0],
			y: coord[1]
		});
		return boundingBox.translate(tool.box, coord);
	};
	var findCenterAndAngles = function(start, end, mode, arc, centers) {
		var thetaStart;
		var thetaEnd;
		var sweep;
		var candidate;
		var center;
		while (center == null && centers.length > 0) {
			candidate = centers.pop();
			thetaStart = Math.atan2(start[1] - candidate[1], start[0] - candidate[0]);
			thetaEnd = Math.atan2(end[1] - candidate[1], end[0] - candidate[0]);
			if (mode === "cw") thetaStart = thetaStart >= thetaEnd ? thetaStart : thetaStart + TWO_PI;
			else thetaEnd = thetaEnd >= thetaStart ? thetaEnd : thetaEnd + TWO_PI;
			sweep = Math.abs(thetaStart - thetaEnd);
			if (arc === "s") {
				if (sweep <= HALF_PI) center = candidate;
			} else center = candidate;
		}
		if (center == null) return;
		thetaStart = thetaStart >= 0 ? thetaStart : thetaStart + TWO_PI;
		thetaStart = thetaStart < TWO_PI ? thetaStart : thetaStart - TWO_PI;
		thetaEnd = thetaEnd >= 0 ? thetaEnd : thetaEnd + TWO_PI;
		thetaEnd = thetaEnd < TWO_PI ? thetaEnd : thetaEnd - TWO_PI;
		return {
			center,
			sweep,
			start: start.concat(thetaStart),
			end: end.concat(thetaEnd)
		};
	};
	var arcBox = function(cenAndAngles, r, region, tool, dir) {
		var startPoint = cenAndAngles.start;
		var endPoint = cenAndAngles.end;
		var center = cenAndAngles.center;
		var sweep = cenAndAngles.sweep;
		var start;
		var end;
		if (dir === "cw") {
			start = endPoint[2];
			end = startPoint[2];
		} else {
			start = startPoint[2];
			end = endPoint[2];
		}
		var points = [startPoint, endPoint];
		if (start > end || sweep === TWO_PI) points.push([center[0] + r, center[1]]);
		start = start >= HALF_PI ? start - HALF_PI : start + THREE_HALF_PI;
		end = end >= HALF_PI ? end - HALF_PI : end + THREE_HALF_PI;
		if (start > end || sweep === TWO_PI) points.push([center[0], center[1] + r]);
		start = start >= HALF_PI ? start - HALF_PI : start + THREE_HALF_PI;
		end = end >= HALF_PI ? end - HALF_PI : end + THREE_HALF_PI;
		if (start > end || sweep === TWO_PI) points.push([center[0] - r, center[1]]);
		start = start >= HALF_PI ? start - HALF_PI : start + THREE_HALF_PI;
		end = end >= HALF_PI ? end - HALF_PI : end + THREE_HALF_PI;
		if (start > end || sweep === TWO_PI) points.push([center[0], center[1] - r]);
		return points.reduce(function(result, m) {
			if (!region) {
				var mBox = boundingBox.translate(tool.box, m);
				return boundingBox.add(result, mBox);
			}
			return boundingBox.addPoint(result, m);
		}, boundingBox.new());
	};
	var roundToZero = function(number, epsilon) {
		return number >= epsilon ? number : 0;
	};
	var arcCenterFromRadius = function(start, end, mode, epsilon, radius) {
		var sign = mode === "ccw" ? 1 : -1;
		var xAve = (start[0] + end[0]) / 2;
		var yAve = (start[1] + end[1]) / 2;
		var deltaX = end[0] - start[1];
		var deltaY = end[1] - start[1];
		var distance = Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
		var halfDistance = distance / 2;
		var squareDifference = Math.sqrt(Math.pow(radius, 2) - Math.pow(halfDistance, 2));
		var xOffset = -sign * deltaY * squareDifference / distance;
		var yOffset = sign * deltaX * squareDifference / distance;
		return [[roundToZero(xAve + xOffset, epsilon), roundToZero(yAve + yOffset, epsilon)]];
	};
	var drawArc = function(start, end, offset, tool, mode, arc, region, epsilon, pathGraph, plotter) {
		var r = offset[2] || Math.sqrt(Math.pow(offset[0], 2) + Math.pow(offset[1], 2));
		var candidates = [];
		var xCandidates = [];
		var yCandidates = [];
		if (offset[0] && arc === "s") xCandidates.push(start[0] + offset[0], start[0] - offset[0]);
		else xCandidates.push(start[0] + offset[0]);
		if (offset[1] && arc === "s") yCandidates.push(start[1] + offset[1], start[1] - offset[1]);
		else yCandidates.push(start[1] + offset[1]);
		for (var i = 0; i < xCandidates.length; i++) for (var j = 0; j < yCandidates.length; j++) candidates.push([xCandidates[i], yCandidates[j]]);
		var validCenters;
		if (offset[2]) {
			arc = "m";
			validCenters = arcCenterFromRadius(start, end, mode, epsilon, offset[2]);
		} else if (arc === "s") validCenters = candidates.filter(function(c) {
			var startDist = Math.sqrt(Math.pow(c[0] - start[0], 2) + Math.pow(c[1] - start[1], 2));
			var endDist = Math.sqrt(Math.pow(c[0] - end[0], 2) + Math.pow(c[1] - end[1], 2));
			return Math.abs(startDist - r) <= epsilon && Math.abs(endDist - r) <= epsilon;
		});
		else validCenters = candidates;
		var cenAndAngles = findCenterAndAngles(start, end, mode, arc, validCenters);
		if (arc === "m" && start[0] === end[0] && start[1] === end[1]) cenAndAngles.sweep = TWO_PI;
		var box = boundingBox.new();
		if (cenAndAngles != null) {
			pathGraph.add({
				type: "arc",
				start: cenAndAngles.start,
				end: cenAndAngles.end,
				center: cenAndAngles.center,
				sweep: cenAndAngles.sweep,
				radius: r,
				dir: mode
			});
			box = arcBox(cenAndAngles, r, region, tool, mode);
		} else plotter._warn("skipping impossible arc");
		return box;
	};
	var drawLine = function(start, end, tool, region, pathGraph) {
		pathGraph.add({
			type: "line",
			start,
			end
		});
		if (!region) {
			var startBox = boundingBox.translate(tool.box, start);
			var endBox = boundingBox.translate(tool.box, end);
			return boundingBox.add(startBox, endBox);
		}
		var box = boundingBox.new();
		box = boundingBox.addPoint(box, start);
		box = boundingBox.addPoint(box, end);
		return box;
	};
	var interpolateRect = function(start, end, tool, pathGraph, plotter) {
		var hWidth = tool.trace[0] / 2;
		var hHeight = tool.trace[1] / 2;
		var theta = Math.atan2(end[1] - start[1], end[0] - start[0]);
		var sXMin = start[0] - hWidth;
		var sXMax = start[0] + hWidth;
		var sYMin = start[1] - hHeight;
		var sYMax = start[1] + hHeight;
		var eXMin = end[0] - hWidth;
		var eXMax = end[0] + hWidth;
		var eYMin = end[1] - hHeight;
		var eYMax = end[1] + hHeight;
		var points = [];
		if (start[0] === end[0] && start[1] === end[1]) points.push([sXMin, sYMin], [sXMax, sYMin], [sXMax, sYMax], [sXMin, sYMax]);
		else if (theta >= 0 && theta < HALF_PI) points.push([sXMin, sYMin], [sXMax, sYMin], [eXMax, eYMin], [eXMax, eYMax], [eXMin, eYMax], [sXMin, sYMax]);
		else if (theta >= HALF_PI && theta <= PI) points.push([sXMax, sYMin], [sXMax, sYMax], [eXMax, eYMax], [eXMin, eYMax], [eXMin, eYMin], [sXMin, sYMin]);
		else if (theta >= -PI && theta < -HALF_PI) points.push([sXMax, sYMax], [sXMin, sYMax], [eXMin, eYMax], [eXMin, eYMin], [eXMax, eYMin], [sXMax, sYMin]);
		else points.push([sXMin, sYMax], [sXMin, sYMin], [eXMin, eYMin], [eXMax, eYMin], [eXMax, eYMax], [sXMax, sYMax]);
		points.forEach(function(p, i) {
			var j = i < points.length - 1 ? i + 1 : 0;
			pathGraph.add({
				type: "line",
				start: p,
				end: points[j]
			});
		});
		plotter._finishPath();
		return boundingBox.add(boundingBox.translate(tool.box, start), boundingBox.translate(tool.box, end));
	};
	var interpolate = function(start, end, offset, tool, mode, arc, region, epsilon, pathGraph, plotter) {
		var strokableTool = region || tool && tool.trace.length > 0;
		var arcableTool = region || tool && tool.trace.length === 1;
		var toolCode = tool ? tool.code : "[NO TOOL SET]";
		if (!strokableTool) {
			plotter._warn("tool " + toolCode + " is not strokable; ignoring interpolate");
			return boundingBox.new();
		}
		if (mode === "i") {
			if (region || tool.trace.length === 1) return drawLine(start, end, tool, region, pathGraph);
			return interpolateRect(start, end, tool, pathGraph, plotter);
		}
		if (!arcableTool) {
			plotter._warn("cannot draw arc with non-circular tool " + toolCode + "; ignoring interpolate");
			return boundingBox.new();
		}
		return drawArc(start, end, offset, tool, mode, arc, region, epsilon, pathGraph, plotter);
	};
	var operate = function(type, coord, start, tool, mode, arc, region, pathGraph, epsilon, plotter) {
		var end = [coord.x != null ? coord.x : start[0], coord.y != null ? coord.y : start[1]];
		var offset = [
			coord.i != null ? coord.i : 0,
			coord.j != null ? coord.j : 0,
			coord.a
		];
		var box;
		switch (type) {
			case "flash":
				box = flash(end, tool, region, plotter);
				break;
			case "int":
				box = interpolate(start, end, offset, tool, mode, arc, region, epsilon, pathGraph, plotter);
				break;
			default: box = boundingBox.new();
		}
		return {
			pos: end,
			box
		};
	};
	module.exports = operate;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-plotter@4.2.8_gerber-parser@4.2.7/node_modules/gerber-plotter/lib/plotter.js
var require_plotter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Transform = require_readable().Transform;
	var inherits = require_inherits();
	var PathGraph = require_path_graph();
	var warning = require__warning();
	var padShape = require__pad_shape();
	var operate = require__operate();
	var boundingBox = require__box();
	var MAX_GAP = 11e-5;
	var isFormatKey = function(key) {
		return key === "units" || key === "backupUnits" || key === "nota" || key === "backupNota";
	};
	var Plotter = function(units, backupUnits, nota, backupNota, optimizePaths, plotAsOutline) {
		Transform.call(this, {
			readableObjectMode: true,
			writableObjectMode: true
		});
		this.format = {
			units,
			backupUnits: backupUnits || "in",
			nota,
			backupNota: backupNota || "A"
		};
		this._formatLock = {
			units: units != null,
			backupUnits: backupUnits != null,
			nota: nota != null,
			backupNota: backupNota != null
		};
		this._plotAsOutline = plotAsOutline === true ? MAX_GAP : plotAsOutline;
		if ((units || this.format.backupUnits) === "in") this._plotAsOutline = this._plotAsOutline / 25.4;
		this._optimizePaths = optimizePaths || plotAsOutline;
		this._line = 0;
		this._done = false;
		this._tool = null;
		this._outTool = null;
		this._tools = {};
		this._macros = {};
		this._pos = [0, 0];
		this._box = boundingBox.new();
		this._mode = null;
		this._arc = null;
		this._region = false;
		this._path = new PathGraph(this._optimizePaths, this._plotAsOutline);
		this._epsilon = null;
		this._lastOp = null;
		this._stepRep = [];
	};
	inherits(Plotter, Transform);
	Plotter.prototype._finishPath = function(doNotOptimize) {
		var path = this._path.traverse();
		this._path = new PathGraph(!doNotOptimize && this._optimizePaths, this._plotAsOutline);
		if (path.length) {
			var tool = !this._plotAsOutline ? this._tool : this._outTool;
			if (!this._region && tool.trace.length === 1) this.push({
				type: "stroke",
				width: tool.trace[0],
				path
			});
			else this.push({
				type: "fill",
				path
			});
		}
	};
	Plotter.prototype._warn = function(message) {
		this.emit("warning", warning(message, this._line));
	};
	Plotter.prototype._checkFormat = function() {
		if (!this.format.units) {
			this.format.units = this.format.backupUnits;
			this._warn("units not set; using backup units: " + this.format.units);
		}
		if (!this.format.nota) {
			this.format.nota = this.format.backupNota;
			this._warn("notation not set; using backup notation: " + this.format.nota);
		}
	};
	Plotter.prototype._updateBox = function(box) {
		var stepRepLen = this._stepRep.length;
		if (!stepRepLen) this._box = boundingBox.add(this._box, box);
		else {
			var repeatBox = boundingBox.repeat(box, this._stepRep[stepRepLen - 1]);
			this._box = boundingBox.add(this._box, repeatBox);
		}
	};
	Plotter.prototype._transform = function(chunk, encoding, done) {
		var type = chunk.type;
		this._line = chunk.line;
		if (this._done) {
			this._warn("ignoring extra command recieved after done command");
			return done();
		}
		if (type === "op") {
			this._checkFormat();
			var op = chunk.op;
			var coord = chunk.coord;
			if (this.nota === "I") {
				var _this = this;
				coord = Object.keys(coord).reduce(function(result, key) {
					var value = coord[key];
					if (key === "x") result[key] = _this._pos[0] + value;
					else if (key === "y") result[key] = _this._pos[1] + value;
					else result[key] = value;
					return result;
				}, {});
			}
			if (op === "last") {
				this._warn("modal operation commands are deprecated");
				op = this._lastOp;
			}
			if (op === "int") {
				if (this._mode == null) {
					this._warn("no interpolation mode specified; assuming linear");
					this._mode = "i";
				}
				if (this._arc == null && this._mode.slice(-2) === "cw" && !coord.a) {
					this._warn("quadrant mode unspecified; assuming single quadrant");
					this._arc = "s";
				}
			}
			if (this._plotAsOutline) this._outTool = this._tool;
			var result = operate(op, coord, this._pos, this._tool, this._mode, this._arc, this._region || this._plotAsOutline, this._path, this._epsilon, this);
			this._lastOp = op;
			this._pos = result.pos;
			this._updateBox(result.box);
		} else if (type === "set") {
			var prop = chunk.prop;
			var value = chunk.value;
			if (prop === "region") {
				this._finishPath(value);
				this._region = value;
			} else if (isFormatKey(prop) && !this._formatLock[prop]) {
				this.format[prop] = value;
				if (prop === "units" || prop === "nota") this._formatLock[prop] = true;
			} else if (prop === "tool") {
				if (this._region) this._warn("cannot change tool while region mode is on");
				else if (!this._tools[value]) this._warn("tool " + value + " is not defined");
				else if (!this._outTool) {
					this._finishPath();
					this._tool = this._tools[value];
				}
			} else this["_" + prop] = value;
		} else if (type === "tool") {
			var code = chunk.code;
			var toolDef = chunk.tool;
			if (this._tools[code]) this._warn("tool " + code + " is already defined; overwriting definition");
			var shapeAndBox = padShape(toolDef, this._macros);
			var tool = {
				code,
				trace: [],
				pad: shapeAndBox.shape,
				flashed: false,
				box: shapeAndBox.box
			};
			if (toolDef.shape === "circle" || toolDef.shape === "rect") {
				if (toolDef.hole.length === 0) tool.trace = toolDef.params;
			}
			if (!this._outTool) {
				this._finishPath();
				this._tools[code] = tool;
				this._tool = tool;
			}
		} else if (type === "macro") this._macros[chunk.name] = chunk.blocks;
		else if (type === "level") {
			var level = chunk.level;
			var levelValue = chunk.value;
			this._finishPath();
			if (level === "polarity") this.push({
				type: "polarity",
				polarity: levelValue === "C" ? "clear" : "dark",
				box: this._box.slice(0)
			});
			else {
				var offsets = [];
				if (levelValue.x > 1 || levelValue.y > 1) for (var x = 0; x < levelValue.x; x++) for (var y = 0; y < levelValue.y; y++) offsets.push([x * levelValue.i, y * levelValue.j]);
				this._stepRep = offsets;
				this.push({
					type: "repeat",
					offsets: this._stepRep.slice(0),
					box: this._box.slice(0)
				});
			}
		} else if (type === "done") this._done = true;
		return done();
	};
	Plotter.prototype._flush = function(done) {
		this._finishPath();
		this.push({
			type: "size",
			box: this._box,
			units: this.format.units
		});
		done();
	};
	module.exports = Plotter;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-plotter@4.2.8_gerber-parser@4.2.7/node_modules/gerber-plotter/index.js
var require_gerber_plotter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Plotter = require_plotter();
	var verifyNota = function(nota) {
		if (nota === "A" || nota === "I") return nota;
		throw new Error("notation must be \"in\" or \"mm\"");
	};
	var verifyUnits = function(units) {
		if (units === "in" || units === "mm") return units;
		throw new Error("units must be \"in\" or \"mm\"");
	};
	module.exports = function plotterFactory(options) {
		options = options || {};
		return new Plotter(options.units ? verifyUnits(options.units) : null, options.backupUnits ? verifyUnits(options.backupUnits) : null, options.nota ? verifyNota(options.nota) : null, options.backupNota ? verifyNota(options.backupNota) : null, options.optimizePaths, options.plotAsOutline);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/escape-html@1.0.3/node_modules/escape-html/index.js
/*!
* escape-html
* Copyright(c) 2012-2013 TJ Holowaychuk
* Copyright(c) 2015 Andreas Lubbe
* Copyright(c) 2015 Tiancheng "Timothy" Gu
* MIT Licensed
*/
var require_escape_html = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Module variables.
	* @private
	*/
	var matchHtmlRegExp = /["'&<>]/;
	/**
	* Module exports.
	* @public
	*/
	module.exports = escapeHtml;
	/**
	* Escape special characters in the given string of html.
	*
	* @param  {string} string The string to escape for inserting into HTML
	* @return {string}
	* @public
	*/
	function escapeHtml(string) {
		var str = "" + string;
		var match = matchHtmlRegExp.exec(str);
		if (!match) return str;
		var escape;
		var html = "";
		var index = 0;
		var lastIndex = 0;
		for (index = match.index; index < str.length; index++) {
			switch (str.charCodeAt(index)) {
				case 34:
					escape = "&quot;";
					break;
				case 38:
					escape = "&amp;";
					break;
				case 39:
					escape = "&#39;";
					break;
				case 60:
					escape = "&lt;";
					break;
				case 62:
					escape = "&gt;";
					break;
				default: continue;
			}
			if (lastIndex !== index) html += str.substring(lastIndex, index);
			lastIndex = index + 1;
			html += escape;
		}
		return lastIndex !== index ? html + str.substring(lastIndex, index) : html;
	}
}));
//#endregion
//#region ../../node_modules/.pnpm/xml-element-string@1.0.0/node_modules/xml-element-string/index.js
var require_xml_element_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var escapeHtml = require_escape_html();
	module.exports = function createXmlString(tag, attributes, children) {
		attributes = attributes || {};
		children = children || [];
		var start = "<" + escapeHtml(tag);
		var middle = Object.keys(attributes).reduce(function(result, key) {
			var value = attributes[key];
			return result + (value != null ? " " + escapeHtml(key) + "=\"" + escapeHtml(value) + "\"" : "");
		}, "");
		var end = children.length ? ">" + children.join("") + "</" + tag + ">" : "/>";
		return start + middle + end;
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-to-svg@4.2.8/node_modules/gerber-to-svg/lib/_util.js
var require__util = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var shift = function(number) {
		return Math.round(1e10 * number) / 1e7;
	};
	var boundingRect = function(box, fill, element) {
		return element("rect", {
			x: shift(box[0]),
			y: shift(box[1]),
			width: shift(box[2] - box[0]),
			height: shift(box[3] - box[1]),
			fill
		});
	};
	var maskLayer = function(maskId, layer, element) {
		return element("g", { mask: "url(#" + maskId + ")" }, layer);
	};
	var createMask = function(maskId, box, children, element) {
		children = [boundingRect(box, "#fff", element)].concat(children);
		return element("mask", {
			id: maskId,
			fill: "#000",
			stroke: "#000"
		}, [element("g", {}, children)]);
	};
	module.exports = {
		shift,
		maskLayer,
		createMask
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-to-svg@4.2.8/node_modules/gerber-to-svg/lib/_reduce-shape.js
var require__reduce_shape = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var util = require__util();
	var shift = util.shift;
	var createMask = util.createMask;
	var maskLayer = util.maskLayer;
	var element = function(tag, attr, children) {
		return {
			tag,
			attr,
			children: children || []
		};
	};
	var circle = function(cx, cy, r, width) {
		var attr = {
			cx: shift(cx),
			cy: shift(cy),
			r: shift(r)
		};
		if (width != null) {
			attr["stroke-width"] = shift(width);
			attr.fill = "none";
		}
		return element("circle", attr);
	};
	var rect = function(cx, cy, r, width, height) {
		var attr = {
			x: shift(cx - width / 2),
			y: shift(cy - height / 2),
			width: shift(width),
			height: shift(height)
		};
		if (r) {
			attr.rx = shift(r);
			attr.ry = shift(r);
		}
		return element("rect", attr);
	};
	var poly = function(points) {
		return element("polygon", { points: points.map(function(point) {
			return point.map(shift).join(",");
		}).join(" ") });
	};
	var clip = function(maskIdPrefix, index, shapes, ring, createElement) {
		var maskId = maskIdPrefix + "mask-" + index;
		var maskUrl = "url(#" + maskId + ")";
		var circleNode = circle(ring.cx, ring.cy, ring.r, ring.width);
		var mask = createElement("mask", {
			id: maskId,
			stroke: "#fff"
		}, [createElement(circleNode.tag, circleNode.attr)]);
		var groupChildren = shapes.map(function(shape) {
			var node = shape.type === "rect" ? rect(shape.cx, shape.cy, shape.r, shape.width, shape.height) : poly(shape.points);
			return createElement(node.tag, node.attr);
		});
		return {
			mask,
			layer: element("g", { mask: maskUrl }, groupChildren)
		};
	};
	module.exports = function reduceShapeArray(prefix, code, shapeArray, createElement) {
		var id = prefix + "_pad-" + code;
		var maskIdPrefix = id + "_";
		var image = shapeArray.reduce(function(result, shape, index) {
			var svg;
			switch (shape.type) {
				case "circle":
					svg = circle(shape.cx, shape.cy, shape.r);
					break;
				case "ring":
					svg = circle(shape.cx, shape.cy, shape.r, shape.width);
					break;
				case "rect":
					svg = rect(shape.cx, shape.cy, shape.r, shape.width, shape.height);
					break;
				case "poly":
					svg = poly(shape.points);
					break;
				case "clip":
					var clipNodes = clip(maskIdPrefix, index, shape.shape, shape.clip, createElement);
					result.masks.push(clipNodes.mask);
					svg = clipNodes.layer;
					break;
				case "layer":
					result.count++;
					result.last = shape.polarity;
					if (shape.polarity === "clear") {
						var nextMaskId = maskIdPrefix + result.count;
						result.maskId = nextMaskId;
						result.maskBox = shape.box.slice(0);
						result.maskChildren = [];
						result.layers = [maskLayer(nextMaskId, result.layers, createElement)];
					} else {
						var mask = createMask(result.maskId, result.maskBox, result.maskChildren, createElement);
						result.masks.push(mask);
					}
			}
			if (svg) {
				if (shapeArray.length === 1) svg.attr.id = id;
				var svgElement = createElement(svg.tag, svg.attr, svg.children);
				if (result.last === "dark") result.layers.push(svgElement);
				else result.maskChildren.push(svgElement);
			}
			return result;
		}, {
			count: 0,
			last: "dark",
			layers: [],
			maskId: "",
			maskBox: [],
			maskChildren: [],
			masks: []
		});
		if (image.last === "clear") image.masks.push(createMask(image.maskId, image.maskBox, image.maskChildren, createElement));
		if (shapeArray.length > 1) image.layers = createElement("g", { id }, image.layers);
		return image.masks.concat(image.layers);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-to-svg@4.2.8/node_modules/gerber-to-svg/lib/_flash-pad.js
var require__flash_pad = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var shift = require__util().shift;
	module.exports = function flashPad(prefix, tool, x, y, element) {
		return element("use", {
			"xlink:href": "#" + prefix + "_pad-" + tool,
			x: shift(x),
			y: shift(y)
		});
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-to-svg@4.2.8/node_modules/gerber-to-svg/lib/_create-path.js
var require__create_path = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var shift = require__util().shift;
	var pointsEqual = function(point, target) {
		return point[0] === target[0] && point[1] === target[1];
	};
	var move = function(start) {
		return "M " + shift(start[0]) + " " + shift(start[1]);
	};
	var line = function(lastCmd, end) {
		return (lastCmd === "L" || lastCmd === "M" ? "" : "L ") + shift(end[0]) + " " + shift(end[1]);
	};
	var arc = function(lastCmd, radius, sweep, dir, end, center) {
		if (sweep === 0) return line(lastCmd, end);
		if (sweep === 2 * Math.PI) {
			var half = [2 * center[0] - end[0], 2 * center[1] - end[1]];
			var arc1 = arc(lastCmd, radius, Math.PI, dir, half, center);
			var arc2 = arc("A", radius, Math.PI, dir, end, center);
			return arc1 + " " + arc2;
		}
		var result = lastCmd === "A" ? "" : "A ";
		radius = shift(radius);
		result += radius + " " + radius + " 0 ";
		result += sweep > Math.PI ? "1 " : "0 ";
		result += dir === "ccw" ? "1 " : "0 ";
		result += shift(end[0]) + " " + shift(end[1]);
		return result;
	};
	var reduceSegments = function(result, segment) {
		var type = segment.type;
		var start = segment.start;
		var end = segment.end;
		if (!pointsEqual(result.last, start)) {
			result.data += (result.data ? " " : "") + move(start);
			result.lastCmd = "M";
		}
		result.data += " ";
		if (type === "line") {
			result.data += line(result.lastCmd, end);
			result.lastCmd = "L";
		} else {
			result.data += arc(result.lastCmd, segment.radius, segment.sweep, segment.dir, end, segment.center);
			result.lastCmd = "A";
		}
		result.last = end;
		return result;
	};
	module.exports = function createPath(segments, width, element) {
		var attr = { d: segments.reduce(reduceSegments, {
			last: [],
			data: ""
		}).data };
		if (width != null) {
			attr.fill = "none";
			attr["stroke-width"] = shift(width);
		}
		return element("path", attr);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-to-svg@4.2.8/node_modules/gerber-to-svg/render.js
var require_render = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var xmlElementString = require_xml_element_string();
	module.exports = function(converter, attr, createElement) {
		var element = createElement || xmlElementString;
		var attributes = {
			version: "1.1",
			xmlns: "http://www.w3.org/2000/svg",
			"xmlns:xlink": "http://www.w3.org/1999/xlink",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"stroke-width": "0",
			"fill-rule": "evenodd",
			width: converter.width + converter.units,
			height: converter.height + converter.units,
			viewBox: converter.viewBox.join(" ")
		};
		if (typeof attr === "string") attr = { id: attr };
		Object.keys(attr || {}).forEach(function(key) {
			var value = attr[key];
			if (value != null) attributes[key] = value;
		});
		var children = [];
		if (converter.layer.length) {
			if (converter.defs.length) children.push(element("defs", {}, converter.defs));
			var transform = "translate(0," + (converter.viewBox[3] + 2 * converter.viewBox[1]) + ") scale(1,-1)";
			children.push(element("g", {
				transform,
				fill: "currentColor",
				stroke: "currentColor"
			}, converter.layer));
		}
		return element("svg", attributes, children);
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-to-svg@4.2.8/node_modules/gerber-to-svg/lib/plotter-to-svg.js
var require_plotter_to_svg = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Transform = require_readable().Transform;
	var inherits = require_inherits();
	var isFinite = require_lodash_isfinite();
	var reduceShapeArray = require__reduce_shape();
	var flashPad = require__flash_pad();
	var createPath = require__create_path();
	var util = require__util();
	var render = require_render();
	var shift = util.shift;
	var maskLayer = util.maskLayer;
	var createMask = util.createMask;
	var BLOCK_MODE_OFF = 0;
	var BLOCK_MODE_DARK = 1;
	var BLOCK_MODE_CLEAR = 2;
	var PlotterToSvg = function(id, attributes, createElement, objectMode) {
		Transform.call(this, {
			writableObjectMode: true,
			readableObjectMode: objectMode
		});
		this.id = id;
		this.attributes = attributes;
		this.defs = [];
		this.layer = [];
		this.viewBox = [
			0,
			0,
			0,
			0
		];
		this.width = 0;
		this.height = 0;
		this.units = "";
		this._maskId = "";
		this._maskBox = [];
		this._mask = [];
		this._blockMode = false;
		this._blockBox = [];
		this._block = [];
		this._blockCount = 0;
		this._blockLayerCount = 0;
		this._offsets = [];
		this._clearCount = 0;
		this._lastLayer = 0;
		this._blockCount = 0;
		this._blockCount = 0;
		this._element = createElement;
	};
	inherits(PlotterToSvg, Transform);
	PlotterToSvg.prototype._transform = function(chunk, encoding, done) {
		switch (chunk.type) {
			case "shape":
				this.defs = this.defs.concat(reduceShapeArray(this.id, chunk.tool, chunk.shape, this._element));
				break;
			case "pad":
				this._draw(flashPad(this.id, chunk.tool, chunk.x, chunk.y, this._element));
				break;
			case "fill":
				this._draw(createPath(chunk.path, null, this._element));
				break;
			case "stroke":
				this._draw(createPath(chunk.path, chunk.width, this._element));
				break;
			case "polarity":
				this._handleNewPolarity(chunk.polarity, chunk.box);
				break;
			case "repeat":
				this._handleNewRepeat(chunk.offsets, chunk.box);
				break;
			case "size": this._handleSize(chunk.box, chunk.units);
		}
		done();
	};
	PlotterToSvg.prototype._flush = function(done) {
		this._handleNewRepeat([]);
		this.push(render(this, this.attributes, this._element));
		done();
	};
	PlotterToSvg.prototype._finishBlockLayer = function() {
		if (this._block.length) {
			this._blockLayerCount++;
			var blockLayerId = this.id + "_block-" + this._blockCount + "-" + this._blockLayerCount;
			this.defs.push(this._element("g", { id: blockLayerId }, this._block));
			this._block = [];
		}
	};
	PlotterToSvg.prototype._finishClearLayer = function() {
		if (this._maskId) {
			this.defs.push(createMask(this._maskId, this._maskBox, this._mask, this._element));
			this._maskId = "";
			this._maskBox = [];
			this._mask = [];
			return true;
		}
		return false;
	};
	PlotterToSvg.prototype._handleNewPolarity = function(polarity, box) {
		if (this._blockMode) {
			if (this._blockLayerCount === 0 && !this._block.length) this._blockMode = polarity === "dark" ? BLOCK_MODE_DARK : BLOCK_MODE_CLEAR;
			return this._finishBlockLayer();
		}
		this._clearCount = polarity === "clear" ? this._clearCount + 1 : this._clearCount;
		var maskId = this.id + "_clear-" + this._clearCount;
		if (polarity === "clear") {
			this.layer = [maskLayer(maskId, this.layer, this._element)];
			this._maskId = maskId;
			this._maskBox = box.slice(0);
		} else this._finishClearLayer(box);
	};
	PlotterToSvg.prototype._handleNewRepeat = function(offsets, box) {
		var endOfBlock = offsets.length === 0;
		var wasClear = this._finishClearLayer();
		this._finishBlockLayer();
		var layer = this.layer;
		var element = this._element;
		var blockMode = this._blockMode;
		var blockLayers = this._blockLayerCount;
		var blockIdStart = this.id + "_block-" + this._blockCount + "-";
		this._offsets.forEach(function(offset) {
			for (var i = blockMode; i <= blockLayers; i += 2) layer.push(element("use", {
				"xlink:href": "#" + blockIdStart + i,
				x: shift(offset[0]),
				y: shift(offset[1])
			}));
		});
		if (blockLayers > 2 - blockMode) {
			var maskId = blockIdStart + "clear";
			this.layer = [maskLayer(maskId, layer, this._element)];
			this._maskId = maskId;
			this._maskBox = this._blockBox.slice(0);
			this._mask = this._offsets.reduce(function(result, offset) {
				var isDark;
				for (var i = 1; i <= blockLayers; i++) {
					isDark = blockMode === BLOCK_MODE_DARK ? i % 2 === 1 : i % 2 === 0;
					var attr = {
						"xlink:href": "#" + blockIdStart + i,
						x: shift(offset[0]),
						y: shift(offset[1])
					};
					if (isDark) {
						attr.fill = "#fff";
						attr.stroke = "#fff";
					}
					result.push(element("use", attr));
				}
				return result;
			}, []);
			wasClear = this._finishClearLayer();
		}
		this._offsets = offsets;
		if (!endOfBlock) {
			this._blockMode = !wasClear ? BLOCK_MODE_DARK : BLOCK_MODE_CLEAR;
			this._blockCount++;
			this._blockLayerCount = 0;
			this._blockBox = box.every(isFinite) ? box : [
				0,
				0,
				0,
				0
			];
		} else this._blockMode = BLOCK_MODE_OFF;
	};
	PlotterToSvg.prototype._handleSize = function(box, units) {
		if (box.every(isFinite)) {
			var x = shift(box[0]);
			var y = shift(box[1]);
			var width = shift(box[2] - box[0]);
			var height = shift(box[3] - box[1]);
			this.viewBox = [
				x,
				y,
				width,
				height
			];
			this.width = width / 1e3;
			this.height = height / 1e3;
			this.units = units;
		}
	};
	PlotterToSvg.prototype._draw = function(object) {
		if (!this._blockMode) {
			if (!this._maskId) this.layer.push(object);
			else this._mask.push(object);
		} else this._block.push(object);
	};
	module.exports = PlotterToSvg;
}));
//#endregion
//#region ../../node_modules/.pnpm/gerber-to-svg@4.2.8/node_modules/gerber-to-svg/clone.js
var require_clone = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var KEYS = [
		"id",
		"attributes",
		"defs",
		"layer",
		"viewBox",
		"width",
		"height",
		"units"
	];
	module.exports = function cloneConverter(converter) {
		return KEYS.reduce(function(result, key) {
			if (converter[key] != null) result[key] = converter[key];
			return result;
		}, {});
	};
}));
//#endregion
//#region ../../node_modules/.pnpm/fflate@0.8.3/node_modules/fflate/esm/index.mjs
var import_gerber_to_svg = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var xid = require_xml_id();
	var gerberParser = require_gerber_parser();
	var gerberPlotter = require_gerber_plotter();
	var xmlElementString = require_xml_element_string();
	var PlotterToSvg = require_plotter_to_svg();
	var render = require_render();
	var clone = require_clone();
	var parseOptions = function(options) {
		if (typeof options === "string") options = { id: options };
		else if (!options) options = {};
		return {
			id: xid.ensure(options.id),
			attributes: options.attributes || {},
			createElement: options.createElement || xmlElementString,
			objectMode: options.objectMode == null ? false : options.objectMode,
			parser: {
				places: options.places,
				zero: options.zero,
				filetype: options.filetype
			},
			plotter: {
				units: options.units,
				backupUnits: options.backupUnits,
				nota: options.nota,
				backupNota: options.backupNota,
				optimizePaths: options.optimizePaths,
				plotAsOutline: options.plotAsOutline
			}
		};
	};
	module.exports = function gerberConverterFactory(gerber, inputOpts, done) {
		if (typeof inputOpts === "function") {
			done = inputOpts;
			inputOpts = null;
		}
		var opts = parseOptions(inputOpts);
		var callbackMode = done != null;
		var converter = new PlotterToSvg(opts.id, opts.attributes, opts.createElement, opts.objectMode);
		var parser = gerberParser(opts.parser);
		var plotter = gerberPlotter(opts.plotter);
		converter.parser = parser;
		converter.plotter = plotter;
		parser.on("warning", function handleParserWarning(w) {
			converter.emit("warning", w);
		});
		plotter.on("warning", function handlePlotterWarning(w) {
			converter.emit("warning", w);
		});
		parser.once("error", function handleParserError(e) {
			converter.emit("error", e);
		});
		plotter.once("error", function handlePlotterError(e) {
			converter.emit("error", e);
		});
		parser.once("end", function() {
			converter.filetype = parser.format.filetype;
		});
		if (gerber.pipe) {
			gerber.setEncoding("utf8");
			gerber.pipe(parser);
		} else process.nextTick(function writeStringToParser() {
			parser.write(gerber);
			parser.end();
		});
		parser.pipe(plotter).pipe(converter);
		if (callbackMode) {
			var result = "";
			var finishConversion = function() {
				return done(null, result);
			};
			converter.on("readable", function collectStreamData() {
				var data;
				do {
					data = converter.read() || "";
					result += data;
				} while (data);
			});
			converter.once("end", finishConversion);
			converter.once("error", function(error) {
				converter.removeListener("end", finishConversion);
				return done(error);
			});
		}
		return converter;
	};
	module.exports.render = render;
	module.exports.clone = clone;
})))(), 1);
var require$1 = createRequire$1("/");
var _a;
try {
	_a = require$1("worker_threads"), _a.Worker, _a.isMarkedAsUntransferable;
} catch (e) {}
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]);
var fdeb = new u8([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]);
var clim = new u8([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]);
var freb = function(eb, start) {
	var b = new u16(31);
	for (var i = 0; i < 31; ++i) b[i] = start += 1 << eb[i - 1];
	var r = new i32(b[30]);
	for (var i = 1; i < 30; ++i) for (var j = b[i]; j < b[i + 1]; ++j) r[j] = j - b[i] << 5 | i;
	return {
		b,
		r
	};
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
_b.r;
var rev = new u16(32768);
for (var i = 0; i < 32768; ++i) {
	var x = (i & 43690) >> 1 | (i & 21845) << 1;
	x = (x & 52428) >> 2 | (x & 13107) << 2;
	x = (x & 61680) >> 4 | (x & 3855) << 4;
	rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var hMap = (function(cd, mb, r) {
	var s = cd.length;
	var i = 0;
	var l = new u16(mb);
	for (; i < s; ++i) if (cd[i]) ++l[cd[i] - 1];
	var le = new u16(mb);
	for (i = 1; i < mb; ++i) le[i] = le[i - 1] + l[i - 1] << 1;
	var co;
	if (r) {
		co = new u16(1 << mb);
		var rvb = 15 - mb;
		for (i = 0; i < s; ++i) if (cd[i]) {
			var sv = i << 4 | cd[i];
			var r_1 = mb - cd[i];
			var v = le[cd[i] - 1]++ << r_1;
			for (var m = v | (1 << r_1) - 1; v <= m; ++v) co[rev[v] >> rvb] = sv;
		}
	} else {
		co = new u16(s);
		for (i = 0; i < s; ++i) if (cd[i]) co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
	}
	return co;
});
var flt = new u8(288);
for (var i = 0; i < 144; ++i) flt[i] = 8;
for (var i = 144; i < 256; ++i) flt[i] = 9;
for (var i = 256; i < 280; ++i) flt[i] = 7;
for (var i = 280; i < 288; ++i) flt[i] = 8;
var fdt = new u8(32);
for (var i = 0; i < 32; ++i) fdt[i] = 5;
var flrm = /*#__PURE__*/ hMap(flt, 9, 1);
var fdrm = /*#__PURE__*/ hMap(fdt, 5, 1);
var max = function(a) {
	var m = a[0];
	for (var i = 1; i < a.length; ++i) if (a[i] > m) m = a[i];
	return m;
};
var bits = function(d, p, m) {
	var o = p / 8 | 0;
	return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
	var o = p / 8 | 0;
	return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
	return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
	if (s == null || s < 0) s = 0;
	if (e == null || e > v.length) e = v.length;
	return new u8(v.subarray(s, e));
};
var ec = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
];
var err = function(ind, msg, nt) {
	var e = new Error(msg || ec[ind]);
	e.code = ind;
	if (Error.captureStackTrace) Error.captureStackTrace(e, err);
	if (!nt) throw e;
	return e;
};
var inflt = function(dat, st, buf, dict) {
	var sl = dat.length, dl = dict ? dict.length : 0;
	if (!sl || st.f && !st.l) return buf || new u8(0);
	var noBuf = !buf;
	var resize = noBuf || st.i != 2;
	var noSt = st.i;
	if (noBuf) buf = new u8(sl * 3);
	var cbuf = function(l) {
		var bl = buf.length;
		if (l > bl) {
			var nbuf = new u8(Math.max(bl * 2, l));
			nbuf.set(buf);
			buf = nbuf;
		}
	};
	var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
	var tbts = sl * 8;
	do {
		if (!lm) {
			final = bits(dat, pos, 1);
			var type = bits(dat, pos + 1, 3);
			pos += 3;
			if (!type) {
				var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
				if (t > sl) {
					if (noSt) err(0);
					break;
				}
				if (resize) cbuf(bt + l);
				buf.set(dat.subarray(s, t), bt);
				st.b = bt += l, st.p = pos = t * 8, st.f = final;
				continue;
			} else if (type == 1) lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
			else if (type == 2) {
				var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
				var tl = hLit + bits(dat, pos + 5, 31) + 1;
				pos += 14;
				var ldt = new u8(tl);
				var clt = new u8(19);
				for (var i = 0; i < hcLen; ++i) clt[clim[i]] = bits(dat, pos + i * 3, 7);
				pos += hcLen * 3;
				var clb = max(clt), clbmsk = (1 << clb) - 1;
				var clm = hMap(clt, clb, 1);
				for (var i = 0; i < tl;) {
					var r = clm[bits(dat, pos, clbmsk)];
					pos += r & 15;
					var s = r >> 4;
					if (s < 16) ldt[i++] = s;
					else {
						var c = 0, n = 0;
						if (s == 16) n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
						else if (s == 17) n = 3 + bits(dat, pos, 7), pos += 3;
						else if (s == 18) n = 11 + bits(dat, pos, 127), pos += 7;
						while (n--) ldt[i++] = c;
					}
				}
				var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
				lbt = max(lt);
				dbt = max(dt);
				lm = hMap(lt, lbt, 1);
				dm = hMap(dt, dbt, 1);
			} else err(1);
			if (pos > tbts) {
				if (noSt) err(0);
				break;
			}
		}
		if (resize) cbuf(bt + 131072);
		var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
		var lpos = pos;
		for (;; lpos = pos) {
			var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
			pos += c & 15;
			if (pos > tbts) {
				if (noSt) err(0);
				break;
			}
			if (!c) err(2);
			if (sym < 256) buf[bt++] = sym;
			else if (sym == 256) {
				lpos = pos, lm = null;
				break;
			} else {
				var add = sym - 254;
				if (sym > 264) {
					var i = sym - 257, b = fleb[i];
					add = bits(dat, pos, (1 << b) - 1) + fl[i];
					pos += b;
				}
				var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
				if (!d) err(3);
				pos += d & 15;
				var dt = fd[dsym];
				if (dsym > 3) {
					var b = fdeb[dsym];
					dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
				}
				if (pos > tbts) {
					if (noSt) err(0);
					break;
				}
				if (resize) cbuf(bt + 131072);
				var end = bt + add;
				if (bt < dt) {
					var shift = dl - dt, dend = Math.min(dt, end);
					if (shift + bt < 0) err(3);
					for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
				}
				for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
			}
		}
		st.l = lm, st.p = lpos, st.b = bt, st.f = final;
		if (lm) final = 1, st.m = lbt, st.d = dm, st.n = dbt;
	} while (!final);
	return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /*#__PURE__*/ new u8(0);
var b2 = function(d, b) {
	return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
	return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
	return b4(d, b) + b4(d, b + 4) * 4294967296;
};
function inflateSync(data, opts) {
	return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /*#__PURE__*/ new TextDecoder();
try {
	td.decode(et, { stream: true });
} catch (e) {}
var dutf8 = function(d) {
	for (var r = "", i = 0;;) {
		var c = d[i++];
		var eb = (c > 127) + (c > 223) + (c > 239);
		if (i + eb > d.length) return {
			s: r,
			r: slc(d, i - 1)
		};
		if (!eb) r += String.fromCharCode(c);
		else if (eb == 3) c = ((c & 15) << 18 | (d[i++] & 63) << 12 | (d[i++] & 63) << 6 | d[i++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
		else if (eb & 1) r += String.fromCharCode((c & 31) << 6 | d[i++] & 63);
		else r += String.fromCharCode((c & 15) << 12 | (d[i++] & 63) << 6 | d[i++] & 63);
	}
};
/**
* Converts a Uint8Array to a string
* @param dat The data to decode to string
* @param latin1 Whether or not to interpret the data as Latin-1. This should
*               not need to be true unless encoding to binary string.
* @returns The original UTF-8/Latin-1 string
*/
function strFromU8(dat, latin1) {
	if (latin1) {
		var r = "";
		for (var i = 0; i < dat.length; i += 16384) r += String.fromCharCode.apply(null, dat.subarray(i, i + 16384));
		return r;
	} else if (td) return td.decode(dat);
	else {
		var _a = dutf8(dat), s = _a.s, r = _a.r;
		if (r.length) err(8);
		return s;
	}
}
var slzh = function(d, b) {
	return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var zh = function(d, b, z) {
	var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
	var _a = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a[0], su = _a[1], off = _a[2];
	return [
		b2(d, b + 10),
		sc,
		su,
		fn,
		es + efl + b2(d, b + 32),
		off
	];
};
var z64hs = function(d, b, l, z, sc, su, off) {
	var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
	var nf = nsc + nsu + noff;
	if (z && nf) {
		for (; b + 4 < e; b += 4 + b2(d, b + 2)) if (b2(d, b) == 1) return [
			nsc ? b8(d, b + 4 + 8 * nsu) : sc,
			nsu ? b8(d, b + 4) : su,
			noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
			1
		];
		if (z < 2) err(13);
	}
	return [
		sc,
		su,
		off,
		0
	];
};
/**
* Synchronously decompresses a ZIP archive. Prefer using `unzip` for better
* performance with more than one file.
* @param data The raw compressed ZIP file
* @param opts The ZIP extraction options
* @returns The decompressed files
*/
function unzipSync(data, opts) {
	var files = {};
	var e = data.length - 22;
	for (; b4(data, e) != 101010256; --e) if (!e || data.length - e > 65558) err(13);
	var c = b2(data, e + 8);
	if (!c) return {};
	var o = b4(data, e + 16);
	var z = b4(data, e - 20) == 117853008;
	if (z) {
		var ze = b4(data, e - 12);
		z = b4(data, ze) == 101075792;
		if (z) {
			c = b4(data, ze + 32);
			o = b4(data, ze + 48);
		}
	}
	var fltr = opts && opts.filter;
	for (var i = 0; i < c; ++i) {
		var _a = zh(data, o, z), c_2 = _a[0], sc = _a[1], su = _a[2], fn = _a[3], no = _a[4], off = _a[5], b = slzh(data, off);
		o = no;
		if (!fltr || fltr({
			name: fn,
			size: sc,
			originalSize: su,
			compression: c_2
		})) {
			if (!c_2) files[fn] = slc(data, b, b + sc);
			else if (c_2 == 8) files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
			else err(14, "unknown compression type " + c_2);
		}
	}
	return files;
}
//#endregion
//#region ../hardware-artifacts/src/bom.ts
/** RFC4180-style CSV reader: quoted fields, doubled quotes, CRLF rows. */
function parseCsv(text) {
	const rows = [];
	let row = [];
	let field = "";
	let quoted = false;
	const source = text.replace(/^\uFEFF/u, "");
	for (let index = 0; index < source.length; index += 1) {
		const char = source[index];
		if (quoted) {
			if (char === "\"") {
				if (source[index + 1] === "\"") {
					field += "\"";
					index += 1;
				} else quoted = false;
			} else field += char;
			continue;
		}
		if (char === "\"") quoted = true;
		else if (char === ",") {
			row.push(field);
			field = "";
		} else if (char === "\r") continue;
		else if (char === "\n") {
			row.push(field);
			rows.push(row);
			row = [];
			field = "";
		} else field += char;
	}
	if (field !== "" || row.length > 0) {
		row.push(field);
		rows.push(row);
	}
	return rows.filter((cells) => cells.some((cell) => cell.trim() !== ""));
}
/**
* Group KiCad's per-reference BOM rows.
*
* Identity is every column except the reference and quantity columns, so a
* different MPN or a DNP flag always produces a separate line; ordering follows
* the first reference seen, which keeps the table stable between reads.
*
* Column names follow `kicad-cli sch export bom`'s default field set, which is
* `Refs,Value,Footprint,Qty,DNP`; a customized `--fields` header may spell the
* same columns out in full, and a grouped export may pack several references
* into one cell, so both spellings and both shapes are accepted.
*/
function groupBomRows(table) {
	const [header, ...body] = table;
	if (header === void 0) return [];
	const columns = header.map((cell) => cell.trim());
	const find = (...aliases) => columns.findIndex((cell) => aliases.some((alias) => alias.test(cell)));
	const referenceIndex = find(/^refs?$/iu, /^references?$/iu);
	const quantityIndex = find(/^qty$/iu, /^quantity$/iu);
	const valueIndex = find(/^value$/iu);
	const footprintIndex = find(/^footprint$/iu);
	const dnpIndex = find(/^dnp$/iu);
	const groups = /* @__PURE__ */ new Map();
	for (const cells of body) {
		const references = referenceIndex === -1 ? [] : (cells[referenceIndex] ?? "").split(/[,;\s]+/u).map((reference) => reference.trim()).filter((reference) => reference !== "");
		if (references.length === 0) continue;
		const fields = {};
		columns.forEach((column, index) => {
			if (index === referenceIndex || index === quantityIndex || index === valueIndex || index === footprintIndex || index === dnpIndex) return;
			const text = (cells[index] ?? "").trim();
			if (text !== "") fields[column] = text;
		});
		const dnpText = dnpIndex === -1 ? "" : (cells[dnpIndex] ?? "").trim();
		const dnp = /^(1|true|yes|dnp|x)$/iu.test(dnpText);
		const identity = JSON.stringify([
			valueIndex === -1 ? "" : (cells[valueIndex] ?? "").trim(),
			footprintIndex === -1 ? "" : (cells[footprintIndex] ?? "").trim(),
			dnp,
			Object.fromEntries(Object.entries(fields).sort(([a], [b]) => a.localeCompare(b)))
		]);
		const group = groups.get(identity) ?? {
			references: [],
			fields,
			dnp
		};
		group.references.push(...references);
		groups.set(identity, group);
	}
	return [...groups.entries()].map(([identity, group]) => {
		const [value, footprint, dnp] = JSON.parse(identity);
		return {
			references: group.references,
			quantity: group.references.length,
			value,
			footprint,
			dnp,
			fields: group.fields
		};
	});
}
Object.freeze({
	pcb: "/openapi/api/hqpcb/External/fileQuote",
	smt: "/openapi/pcba/saveDfmTmpOrder"
});
function tokenize(text) {
	const tokens = [];
	let index = 0;
	while (index < text.length) {
		const char = text[index];
		if (char === "(" || char === ")") {
			tokens.push(char);
			index += 1;
			continue;
		}
		if (char === "\"") {
			let value = "";
			index += 1;
			while (index < text.length) {
				const current = text[index];
				if (current === "\\") {
					value += text[index + 1] ?? "";
					index += 2;
					continue;
				}
				if (current === "\"") {
					index += 1;
					break;
				}
				value += current;
				index += 1;
			}
			tokens.push(`\u0000${value}`);
			continue;
		}
		if (/\s/u.test(char ?? "")) {
			index += 1;
			continue;
		}
		let end = index;
		while (end < text.length && !/[\s()]/u.test(text[end] ?? "")) end += 1;
		tokens.push(text.slice(index, end));
		index = end;
	}
	return tokens;
}
function atom(token) {
	return token.startsWith("\0") ? token.slice(1) : token;
}
/** Parse a KiCad s-expression document into nested arrays. */
function parseSexpr(text) {
	const root = [];
	const stack = [root];
	for (const token of tokenize(text)) {
		if (token === "(") {
			const node = [];
			stack[stack.length - 1]?.push(node);
			stack.push(node);
			continue;
		}
		if (token === ")") {
			if (stack.length > 1) stack.pop();
			continue;
		}
		stack[stack.length - 1]?.push(atom(token));
	}
	return root;
}
function head(node) {
	return Array.isArray(node) && typeof node[0] === "string" ? node[0] : void 0;
}
function isNode(value) {
	return Array.isArray(value);
}
function child$1(node, name) {
	return node.find((entry) => isNode(entry) && head(entry) === name);
}
function numberAt(node, index) {
	const value = node?.[index];
	return typeof value === "number" ? value : typeof value === "string" ? Number(value) : void 0;
}
/** Every `(head x y)` point under one graphic item. */
function pointsOf(node) {
	const points = [];
	const visit = (entry) => {
		if (!isNode(entry)) return;
		const name = head(entry);
		if (name === "start" || name === "end" || name === "mid" || name === "center" || name === "at" || name === "xy") {
			const x = numberAt(entry, 1);
			const y = numberAt(entry, 2);
			if (x !== void 0 && y !== void 0 && Number.isFinite(x) && Number.isFinite(y)) points.push({
				x,
				y
			});
		}
		for (const inner of entry) visit(inner);
	};
	visit(node);
	return points;
}
/** The layers/node children of the document root. */
function rootOf(tree) {
	return tree.find((node) => isNode(node) && head(node) === "kicad_pcb");
}
function isEdgeCuts(node) {
	const layer = child$1(node, "layer");
	return layer !== void 0 && layer[1] === "Edge.Cuts";
}
/** Snap a copper thickness in mm to the ounce weights the order form offers. */
function snapOz(thicknessMm, allowed) {
	const oz = thicknessMm * 1e3 / 34.7;
	let best = allowed[0] ?? 1;
	for (const candidate of allowed) if (Math.abs(oz - candidate) < Math.abs(oz - best)) best = candidate;
	return best;
}
/**
* Derive the fabrication facts the order form needs from a saved board.
*
* Only values the file actually carries are returned; the caller keeps the
* reference defaults for anything missing instead of inventing a measurement.
*/
function readBoardFacts(text) {
	const root = rootOf(parseSexpr(text));
	if (root === void 0) throw new Error("not a kicad_pcb document");
	const copperLayers = (child$1(root, "layers") ?? []).filter((entry) => isNode(entry) && typeof entry[1] === "string" && entry[1].endsWith(".Cu"));
	const layers = copperLayers.length;
	const copperAliases = {};
	for (const entry of copperLayers) {
		const canonical = entry[1];
		const display = entry[3];
		if (typeof canonical !== "string" || typeof display !== "string") continue;
		if (display === canonical || display.trim() === "") continue;
		copperAliases[display] = canonical.replace(/\./gu, "_");
	}
	const thicknessMm = numberAt(child$1(child$1(root, "general") ?? [], "thickness"), 1) ?? 1.6;
	let minX = Number.POSITIVE_INFINITY;
	let minY = Number.POSITIVE_INFINITY;
	let maxX = Number.NEGATIVE_INFINITY;
	let maxY = Number.NEGATIVE_INFINITY;
	let minTrackMm;
	let minViaDrillMm;
	let smdPads = 0;
	let allPads = 0;
	for (const node of root) {
		if (!isNode(node)) continue;
		const name = head(node);
		if (name === void 0) continue;
		if (name.startsWith("gr_") && isEdgeCuts(node)) {
			for (const point of pointsOf(node)) {
				minX = Math.min(minX, point.x);
				minY = Math.min(minY, point.y);
				maxX = Math.max(maxX, point.x);
				maxY = Math.max(maxY, point.y);
			}
			continue;
		}
		if (name === "footprint") {
			const pads = node.filter((entry) => isNode(entry) && head(entry) === "pad").length;
			allPads += pads;
			if ((child$1(node, "attr") ?? []).some((entry) => entry === "smd")) smdPads += pads;
			continue;
		}
		if (name === "segment" || name === "arc") {
			const width = numberAt(child$1(node, "width"), 1);
			if (width !== void 0 && width > 0) minTrackMm = Math.min(minTrackMm ?? width, width);
			continue;
		}
		if (name === "via") {
			const drill = numberAt(child$1(node, "drill"), 1);
			if (drill !== void 0 && drill > 0) minViaDrillMm = Math.min(minViaDrillMm ?? drill, drill);
		}
	}
	const widthMm = Number.isFinite(minX) ? maxX - minX : 0;
	const heightMm = Number.isFinite(minY) ? maxY - minY : 0;
	const stackup = child$1(child$1(root, "setup") ?? [], "stackup");
	let outerThickness;
	let innerThickness;
	for (const entry of stackup ?? []) {
		if (!isNode(entry) || head(entry) !== "layer") continue;
		const name = typeof entry[1] === "string" ? entry[1] : "";
		if (child$1(entry, "type")?.[1] !== "copper") continue;
		const thickness = numberAt(child$1(entry, "thickness"), 1);
		if (thickness === void 0 || thickness <= 0) continue;
		if (name === "F.Cu" || name === "B.Cu") outerThickness = Math.max(outerThickness ?? 0, thickness);
		else if (name.endsWith(".Cu")) innerThickness = Math.max(innerThickness ?? 0, thickness);
	}
	return {
		layers: layers > 0 ? layers : 2,
		widthMm,
		heightMm,
		thicknessMm,
		...minTrackMm === void 0 ? {} : { minTrackMm },
		...minViaDrillMm === void 0 ? {} : { minViaDrillMm },
		...outerThickness === void 0 ? {} : { outerOz: snapOz(outerThickness, [
			1,
			2,
			3,
			4
		]) },
		...innerThickness === void 0 ? {} : { innerOz: snapOz(innerThickness, [
			.5,
			1,
			2,
			3,
			4
		]) },
		...allPads === 0 ? {} : { padCount: smdPads > 0 ? smdPads : allPads },
		...Object.keys(copperAliases).length === 0 ? {} : { copperAliases }
	};
}
const THICKNESS_TIERS = Object.freeze({
	1: [
		.6,
		.8,
		1,
		1.2,
		1.6,
		2
	],
	2: [
		.6,
		.8,
		1,
		1.2,
		1.6,
		2
	],
	4: [
		.6,
		.8,
		1,
		1.2,
		1.6,
		2
	],
	6: [
		.8,
		1,
		1.2,
		1.6,
		2,
		2.5
	],
	8: [
		1,
		1.2,
		1.6,
		2,
		2.5
	],
	10: [
		1.2,
		1.6,
		2,
		2.5
	],
	12: [
		1.6,
		2,
		2.5
	],
	14: [
		1.6,
		2,
		2.5,
		3
	],
	16: [
		2,
		2.5,
		3
	],
	18: [
		2,
		2.5,
		3,
		3.2
	],
	20: [
		2,
		2.5,
		3,
		3.2
	]
});
const TRACE_TIERS = [
	4,
	5,
	6,
	8,
	10
];
/** Snap a board thickness onto the tier list for its layer count. */
function snapThickness(layers, thicknessMm) {
	const tiers = THICKNESS_TIERS[layers] ?? THICKNESS_TIERS[20] ?? [1.6];
	for (const nominal of tiers) if (thicknessMm >= nominal * .9 && thicknessMm <= nominal * 1.1) return nominal.toFixed(1);
	for (const nominal of tiers) if (nominal >= thicknessMm) return nominal.toFixed(1);
	return (tiers[tiers.length - 1] ?? 3.2).toFixed(1);
}
/** Snap a measured minimum trace/space (mm) onto the mil tier list. */
function snapTraceTier(minTrackMm) {
	if (minTrackMm === void 0 || !Number.isFinite(minTrackMm) || minTrackMm <= 0) return "6";
	const mils = minTrackMm / .0254;
	for (const tier of TRACE_TIERS) if (mils <= tier + 1e-9) return String(tier);
	return String(TRACE_TIERS[TRACE_TIERS.length - 1]);
}
/** Snap a measured hole (mm) onto the drill tiers the form accepts. */
function snapHoleTier(minHoleMm, thicknessMm) {
	const all = thicknessMm <= 1.2 ? [
		"0.15",
		"0.2",
		"0.25",
		"0.3"
	] : [
		"0.2",
		"0.25",
		"0.3"
	];
	if (minHoleMm === void 0 || !Number.isFinite(minHoleMm) || minHoleMm <= 0) return all[0] ?? "0.3";
	const first = Number(all[0]);
	const last = Number(all[all.length - 1]);
	if (minHoleMm <= first) return all[0] ?? "0.3";
	if (minHoleMm >= last) return all[all.length - 1] ?? "0.3";
	for (const tier of all) if (minHoleMm <= Number(tier) + 1e-9) return tier;
	return all[all.length - 1] ?? "0.3";
}
/**
* The PCB order form exactly as the reference client posts it.
*
* Every field of `PCB_FORM` is present, including empty optionals, because the
* endpoint validates the full base/process/special/personalized blocks. Only
* geometry and process ability are derived from the board; everything else
* keeps the reference default rather than inventing a preference.
*/
function pcbOrderForm(facts, overrides = {}) {
	const thickness = overrides.thicknessMm ?? facts.thicknessMm;
	return {
		blayer: String(facts.layers),
		blength: (facts.heightMm / 10).toFixed(2),
		bwidth: (facts.widthMm / 10).toFixed(2),
		bcount: String(overrides.quantity ?? 5),
		sidedirection: "无",
		plate_type: "FR-4",
		units: "1",
		layoutx: "0",
		layouty: "0",
		sidewidth: "0",
		testpoint: "0",
		pbnum: "1",
		board_tg: facts.layers >= 4 ? "TG150" : "",
		bheight: snapThickness(facts.layers, thickness),
		copper: String(facts.outerOz ?? 1),
		lineweight: snapTraceTier(facts.minTrackMm),
		vias: snapHoleTier(facts.minViaDrillMm, thickness),
		color: overrides.solderMaskColor ?? "绿色",
		charcolor: "白色",
		cover: "过孔盖油",
		spray: overrides.surfaceFinish ?? "无铅喷锡",
		insidecopper: String(facts.innerOz ?? (facts.layers >= 4 ? .5 : 0)),
		impendance: "0",
		bankong: "0",
		blind: "0",
		via_in_pad: "无",
		beveledge: "0",
		pressing: "",
		baobian: "0",
		bga: "",
		zknum: "",
		test: "Sample Test Free",
		shipment_report: "0",
		slice_report: "0",
		report_type: "0",
		review_file: "0",
		has_period: "2",
		period_format: "",
		film_report: "0",
		pcb_note: "",
		cross_board: "1",
		paper: "1",
		user_stamp: "1",
		hq_pack: "1",
		service: "",
		region_id: "cn",
		country: "CN",
		express: "",
		type: ""
	};
}
//#endregion
//#region src/price.mjs
const pcbFees = "testfee plate clc gch bgafee impendancefee pin copperfee colorfee sprayfee extraurgentfee viasfee bankongfee utilizationfee discountfee boardfee difficultyfee coverfee blindfee pressingfee cjfee pthfee viainpadfee reportfee populerfee paperfee userstampfee acceptancefee crossfee invoicefee insurancefee zkfee cutfee luocao luocheng".split(" ");
const priceUrls = {
	pcb: "https://www.eda.cn/openapi/api/hqpcb/public/ajax_valuation",
	smt: "https://www.eda.cn/openapi/api/smt-hqchip/smtservice/app/price/pricing"
};
const child = (node, key) => node.find((entry) => Array.isArray(entry) && entry[0] === key);
function quoteForm(kind, source, quantity) {
	const facts = readBoardFacts(source);
	if (!(facts.widthMm > 0 && facts.heightMm > 0)) throw new Error("请先在 Edge.Cuts 层绘制板框。");
	const board = pcbOrderForm(facts, { quantity });
	if (kind === "pcb") return {
		...board,
		service: "pcb",
		region_id: "211",
		country: "211",
		express: "顺丰快递",
		address: "广东省深圳市"
	};
	const root = parseSexpr(source)[0];
	let smd = 0, through = 0;
	const sides = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set();
	for (const fp of root.filter((node) => Array.isArray(node) && node[0] === "footprint")) {
		const attr = child(fp, "attr") || [];
		if (attr.includes("dnp") || attr.includes("exclude_from_pos_files") || attr.includes("board_only")) continue;
		const mounted = fp.filter((node) => Array.isArray(node) && node[0] === "pad" && node[1] !== "").filter((p) => p[2] === "smd" || p[2] === "thru_hole");
		if (!mounted.length) continue;
		smd += mounted.filter((p) => p[2] === "smd").length;
		through += mounted.filter((p) => p[2] === "thru_hole").length;
		if (mounted.some((p) => p[2] === "smd")) sides.add(child(fp, "layer")?.[1]);
		const value = fp.find((n) => Array.isArray(n) && n[0] === "property" && n[1] === "Value")?.[2] ?? fp.find((n) => Array.isArray(n) && n[0] === "fp_text" && n[1] === "value")?.[2];
		materials.add(JSON.stringify([fp[1], value]));
	}
	if (!materials.size) throw new Error("板上没有可计价的贴装器件。");
	return {
		add_plat_form: 5,
		application_sphere: "1",
		is_pcb_soft_board: "0",
		custom_pcb_ban: "1",
		number: String(quantity),
		single_or_double_technique: sides.size > 1 ? "2" : "1",
		pcb_ban_height: board.blength,
		pcb_ban_width: board.bwidth,
		bom_purchase: "2",
		bom_material_type_number: String(materials.size),
		patch_pad_number: String(smd),
		is_plug: through ? "1" : "0",
		plug_number: String(through),
		steel_type: "0",
		is_steel_follow_delivery: "0",
		solder_paste_type: "0",
		is_assembly_weld: "0",
		is_layout_cleaning: "0",
		is_material_baking: "0",
		is_welding_wire: "0",
		is_test: "0",
		is_assemble: "0",
		is_program_burning: "0",
		need_split: "0",
		is_increase_tinning: "0",
		need_conformal_coating: "0",
		is_first_confirm: "0",
		packing_type: "0",
		x_ray_number: "1",
		x_ray_unit_number: "1",
		patch_file_name: "",
		bom_file_name: "",
		pcb_file_name: ""
	};
}
function amount(value) {
	if (typeof value !== "number" && !(typeof value === "string" && value.trim())) return void 0;
	const n = Number(value);
	return Number.isFinite(n) ? n : void 0;
}
function quoteTotal(kind, body) {
	let total;
	if (kind === "pcb") {
		const record = body?.data?.list?.pcb ?? (body?.suggest && body);
		if (record) {
			const fees = pcbFees.map((key) => amount(record[key])).filter((n) => n !== void 0);
			if (fees.length) total = fees.reduce((a, b) => a + b, 0);
		}
	} else if (body?.suc === true || body?.suc === 1) {
		const values = body.body || {};
		const net = amount(values.smt_goods_fee_no_tax), tax = amount(values.smt_goods_fee_tax);
		total = net !== void 0 && tax !== void 0 ? net + tax : amount(values.total);
	}
	if (!(total > 0)) throw new Error(body?.msg || body?.message || "华秋暂未返回有效金额。");
	return Math.round(total * 100) / 100;
}
async function quoteBoard(kind, text, quantity, signal) {
	const form = quoteForm(kind, text, quantity);
	const pcb = kind === "pcb";
	const res = await fetch(priceUrls[kind], {
		method: "POST",
		signal,
		headers: { "content-type": pcb ? "application/x-www-form-urlencoded" : "application/json" },
		body: pcb ? new URLSearchParams(form) : JSON.stringify(form)
	});
	if (!res.ok) throw new Error("华秋计价服务 HTTP " + res.status);
	return {
		total: quoteTotal(kind, await res.json()),
		currency: "CNY"
	};
}
//#endregion
//#region src/navigation.mjs
const TOOL = "hardware_open_workbench";
const MODES = [
	"design",
	"mechanical",
	"review",
	"manufacture"
];
function validRequest(value) {
	return !!value && MODES.includes(value.view) && (value.designTool === void 0 || value.view === "design" && [
		"schematic",
		"pcb",
		"3d"
	].includes(value.designTool)) && (value.action === void 0 || ["open", "suggest"].includes(value.action)) && [
		value.path,
		value.project,
		value.reference
	].every((s) => s === void 0 || typeof s === "string" && s.trim() && s.length <= 4096) && (value.path === void 0 || /\.kicad_(pcb|sch)$/i.test(value.path)) && (value.project === void 0 || /\.kicad_pro$/i.test(value.project));
}
//#endregion
//#region src/tool.mjs
const name = "@huaqiu/dsh-engineering-workbench";
const inject = ["tools"];
function apply$1(ctx) {
	ctx.effect(() => ctx.tools.register({
		name: TOOL,
		description: "Open the engineering workbench in the current conversation’s right pane. Use only when the user asks to open, show, compare or locate an engineering artifact. Choose design for a schematic/PCB, mechanical for enclosure or part models, review for side-by-side, manufacture for BOM. Never use for general questions. This is navigation only and does not place orders. Supply the project when multiple KiCad projects exist.",
		parameters: {
			type: "object",
			additionalProperties: false,
			required: ["view"],
			properties: {
				view: {
					type: "string",
					enum: MODES
				},
				action: {
					type: "string",
					enum: ["open", "suggest"],
					description: "open when explicitly requested; suggest displays a button that the engineer can choose."
				},
				path: {
					type: "string",
					description: "Exact board or sheet path in this workspace, if known."
				},
				project: {
					type: "string",
					description: "Exact KiCad project file, if known."
				},
				reference: {
					type: "string",
					description: "Component reference to inspect or select, such as J1."
				}
			}
		},
		output: {
			schema: {},
			render: (_args, value) => [{
				type: "text",
				text: JSON.stringify(value)
			}]
		},
		async execute(args) {
			if (!validRequest(args)) throw new Error("请选择有效视图和 KiCad 工程文件。");
			return {
				...args,
				requestId: randomUUID(),
				issuedAt: Date.now()
			};
		}
	}), "workbench navigation tool");
}
//#endregion
//#region src/bom-snapshot.ts
const object = (x) => typeof x === "object" && x !== null && !Array.isArray(x);
const optionalNumber = (x) => x == null || typeof x === "number" && Number.isFinite(x);
const optionalString = (x) => x == null || typeof x === "string";
function candidate(x) {
	return object(x) && typeof x.mpn === "string" && typeof x.manufacturerId === "string" && optionalString(x.manufacturer) && optionalString(x.package) && optionalString(x.huaqiuPn) && Array.isArray(x.offers) && x.offers.every((o) => object(o) && optionalString(o.vendor) && optionalString(o.sku) && optionalNumber(o.stock) && optionalNumber(o.moq) && Array.isArray(o.priceBreaks) && o.priceBreaks.every((t) => object(t) && optionalNumber(t.breakMin) && optionalNumber(t.breakMax) && object(t.prices) && optionalNumber(t.prices.rmb) && optionalNumber(t.prices.cny)));
}
function validSnapshot(x) {
	if (!object(x) || x.schema !== 1 || typeof x.quantity !== "number" || !Number.isInteger(x.quantity) || x.quantity < 1 || x.quantity > 1e5 || typeof x.queriedAt !== "string" || typeof x.boardKey !== "string" || !object(x.quotes) || typeof x.quotes.pcb !== "string" || typeof x.quotes.smt !== "string" || !Array.isArray(x.lines)) return false;
	return x.lines.every((line) => {
		if (!object(line) || !object(line.row)) return false;
		const r = line.row;
		return Array.isArray(r.references) && r.references.every((v) => typeof v === "string") && typeof r.value === "string" && typeof r.footprint === "string" && typeof r.dnp === "boolean" && typeof r.quantity === "number" && Number.isSafeInteger(r.quantity) && object(r.fields) && Object.values(r.fields).every((v) => typeof v === "string") && optionalString(line.error) && (line.candidates === void 0 || Array.isArray(line.candidates) && line.candidates.every(candidate) && typeof line.selection === "number" && Number.isInteger(line.selection) && line.selection >= -1 && line.selection < line.candidates.length);
	});
}
//#endregion
//#region src/manufacturing-host.mjs
const run = promisify(execFile);
const route = "/api/v1/engineering-workbench/manufacture";
const isLayer = (name) => /\.(gbr|ger|g[bt][clmops]|gko|gm\d+|g\d+|drl|xln)$/i.test(name);
const fields = [
	"MPN",
	"Mpn",
	"Manufacturer Part Number",
	"型号",
	"制造商料号",
	"Manufacturer",
	"品牌",
	"Huaqiu PN",
	"华秋料号"
];
const pendingSaves = /* @__PURE__ */ new Map();
async function readSavedBom(file) {
	let info;
	try {
		info = await lstat(file);
	} catch (e) {
		if (e.code === "ENOENT") return null;
		throw e;
	}
	if (!info.isFile() || info.size > 25165824) throw new Error("BOM 保存文件无效或过大。");
	const saved = JSON.parse(await readFile(file, "utf8"));
	if (!validSnapshot(saved) || typeof saved.version !== "string" || typeof saved.savedAt !== "string") throw new Error("BOM 保存文件格式无效。");
	return saved;
}
async function saveBom(file, snapshot, expectedVersion) {
	if (!validSnapshot(snapshot)) throw new Error("BOM 数据格式无效，请刷新并重试。");
	const key = process.platform === "win32" ? file.toLowerCase() : file;
	const write = (pendingSaves.get(key) ?? Promise.resolve()).catch(() => {}).then(async () => {
		if (((await readSavedBom(file))?.version ?? null) !== expectedVersion) throw new Error("此 BOM 已在其他窗口更新，请重新打开后再保存。");
		const version = randomUUID(), savedAt = (/* @__PURE__ */ new Date()).toISOString();
		const temp = file + "." + version + ".tmp";
		try {
			await writeFile(temp, JSON.stringify({
				...snapshot,
				version,
				savedAt
			}), "utf8");
			await rename(temp, file);
		} finally {
			await rm(temp, { force: true });
		}
		return {
			version,
			savedAt
		};
	});
	pendingSaves.set(key, write);
	try {
		return await write;
	} finally {
		if (pendingSaves.get(key) === write) pendingSaves.delete(key);
	}
}
async function exportText(service, source, kind, signal) {
	const cli = service.installations().kicad?.cli;
	if (!cli) throw new Error("请在「设置 → 硬件工程」配置 KiCad。");
	const directory = await mkdtemp(join(tmpdir(), "huaqiu-workbench-"));
	try {
		const output = join(directory, "export.csv");
		const args = kind === "bom" ? [
			"sch",
			"export",
			"bom",
			"--fields",
			[
				"Reference",
				"Value",
				"Footprint",
				"QUANTITY",
				"DNP",
				...fields
			].join(","),
			"--labels",
			[
				"Refs",
				"Value",
				"Footprint",
				"Qty",
				"DNP",
				...fields
			].join(",")
		] : [
			"pcb",
			"export",
			"pos",
			"--format",
			"csv",
			"--units",
			"mm",
			"--side",
			"both"
		];
		await run(cli, [
			...args,
			"--output",
			output,
			source.path
		], {
			windowsHide: true,
			signal,
			timeout: 9e4
		});
		const text = await readFile(output, "utf8");
		return kind === "bom" ? { rows: groupBomRows(parseCsv(text)) } : { text };
	} finally {
		await rm(directory, {
			recursive: true,
			force: true
		});
	}
}
async function searchOffers(tools, query, signal) {
	const find = tools.get("search_hqsch_parts");
	const supply = tools.get("get_hqsch_supply_chain");
	if (!find || !supply) throw new Error("请启用华秋器件搜索插件。");
	const candidates = ((await find.execute({
		query,
		page_size: 6,
		require_eda_model: false
	}, { signal })).items || []).filter((p) => p.manufacturer?.id && p.mpn);
	if (!candidates.length) return { candidates: [] };
	signal.throwIfAborted();
	const offers = await supply.execute({ parts: candidates.map((p) => ({
		manufacturer_id: p.manufacturer.id,
		mpn: p.mpn
	})) }, { signal });
	return { candidates: candidates.map((p) => ({
		mpn: p.mpn,
		manufacturer: p.manufacturer.name,
		manufacturerId: p.manufacturer.id,
		package: p.package,
		huaqiuPn: p.huaqiuPn,
		offers: offers.filter((o) => o.manufacturerId === p.manufacturer.id && o.mpn.toUpperCase() === p.mpn.toUpperCase()).map((o) => ({
			vendor: o.vendorName || o.vendor,
			sku: o.sku,
			stock: o.stock,
			moq: o.moq,
			priceBreaks: o.priceBreaks
		}))
	})) };
}
async function renderLayer(text) {
	const warnings = /* @__PURE__ */ new Set();
	return {
		svg: await new Promise((resolve, reject) => {
			(0, import_gerber_to_svg.default)(text, { attributes: { color: "#9ee4bd" } }, (error, svg) => error ? reject(error) : resolve(svg)).on("warning", (warning) => {
				if (warnings.size < 3) warnings.add(warning.message || String(warning));
			});
		}),
		warnings: [...warnings]
	};
}
async function manufacture(ctx, input, signal) {
	const { operation, path, quantity } = input;
	if (operation === "local-gerber") {
		if (typeof input.text !== "string" || !input.text.trim() || Buffer.byteLength(input.text) > 16777216) throw new Error("Gerber 文件为空或超过 16 MiB。");
		return renderLayer(input.text);
	}
	if (operation === "parts") {
		if (typeof input.query !== "string" || !input.query.trim() || input.query.length > 200) throw new Error("无效的器件查询。");
		return searchOffers(ctx.tools, input.query, signal);
	}
	const hardware = ctx.get("hardwareArtifacts");
	if (!hardware) throw new Error("请启用硬件工程插件。");
	if (typeof path !== "string" || path.length > 4096) throw new Error("请选择工程文件。");
	if (operation === "layers" || operation === "gerber") {
		const pkg = await hardware.fabricate({
			boardPath: path,
			signal
		});
		const layers = pkg.archive.files.filter((f) => isLayer(f.name));
		if (operation === "layers") return { layers };
		const layer = layers.find((f) => f.name === input.layer);
		if (!layer || layer.bytes > 33554432) throw new Error("图层不存在或超出 32 MiB 预览上限。");
		const files = unzipSync(pkg.archiveData, { filter: (f) => f.name === layer.name });
		return renderLayer(new TextDecoder().decode(files[layer.name]));
	}
	const source = await hardware.readSource({
		artifactPath: path,
		signal
	});
	if (source.kind === "schematic" && (operation === "bom" || operation === "save-bom")) {
		const file = source.path + ".hq-bom.json";
		if (operation === "save-bom") return saveBom(file, input.snapshot, input.version);
		let saved = null, warning = "";
		try {
			saved = await readSavedBom(file);
		} catch (e) {
			warning = "无法读取已保存的 BOM。" + e.message;
		}
		try {
			return {
				...await exportText(hardware, source, "bom", signal),
				saved,
				warning
			};
		} catch (e) {
			if (!saved || signal.aborted) throw e;
			return {
				rows: saved.lines.map((l) => l.row),
				saved,
				warning: "无法重新生成原理图 BOM，当前显示上次保存的版本。" + e.message
			};
		}
	}
	if (source.kind !== "pcb") throw new Error("请选择 PCB 文件。");
	if (operation === "positions") return exportText(hardware, source, "positions", signal);
	if (["pcb", "smt"].includes(operation) && Number.isSafeInteger(quantity) && quantity >= 1 && quantity <= 1e5) return quoteBoard(operation, source.text, quantity, signal);
	throw new Error("制造请求参数无效。");
}
function apply(ctx) {
	apply$1(ctx);
	ctx.inject(["webServer"], (scope) => scope.effect(() => scope.webServer.register({
		kind: "exact",
		path: route,
		async handler(req, res) {
			if (req.method !== "POST" || !req.headers["content-type"]?.startsWith("application/json")) {
				res.writeHead(405);
				res.end();
				return;
			}
			res.setHeader("Content-Type", "application/json; charset=utf-8");
			res.setHeader("Cache-Control", "no-store");
			const ctrl = new AbortController();
			res.on("close", () => ctrl.abort());
			try {
				req.setEncoding("utf8");
				let body = "";
				for await (const chunk of req) {
					body += chunk;
					if (body.length > 20971520) throw new Error("请求过大。");
				}
				const data = await manufacture(ctx, JSON.parse(body), AbortSignal.any([ctrl.signal, AbortSignal.timeout(1e5)]));
				res.end(JSON.stringify(data));
			} catch (error) {
				if (res.destroyed) return;
				res.statusCode = 400;
				res.end(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }));
			}
		}
	}), "manufacturing preview and quotes"));
}
//#endregion
export { apply, inject, manufacture, name, saveBom, searchOffers };
